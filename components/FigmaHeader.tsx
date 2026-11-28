"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useLearning } from "@/components/LearningProvider";
import { getSubjectsForClass } from "@/lib/curriculum";
import { StreetAudioController } from "@/components/StreetAudioController";

export function FigmaHeader({
  backHref,
  backLabel,
}: {
  backHref?: string;
  backLabel?: string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { learner, saveLearner } = useLearning();
  const [searchQuery, setSearchQuery] = useState("");
  const [focused, setFocused] = useState(false);

  const classLevel = learner?.classLevel || Number(learner?.grade) || 6;
  const board = learner?.board || "CBSE";
  const subjects = useMemo(
    () => getSubjectsForClass(classLevel, board),
    [classLevel, board]
  );

  // PAIN POINT 2 — DIRECT TOPIC DISCOVERY:
  // Even before typing, focusing the search bar surfaces quick-jump topics with 1-click "Revise Now"
  const discoveryItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const items: {
      label: string;
      sub: string;
      stoneHref: string;
      reviseHref: string;
    }[] = [];

    for (const s of subjects) {
      for (const ch of s.chapters) {
        for (const c of ch.concepts) {
          const matchesQuery =
            !q ||
            c.title.toLowerCase().includes(q) ||
            c.summary.toLowerCase().includes(q) ||
            s.name.toLowerCase().includes(q) ||
            s.houseName.toLowerCase().includes(q) ||
            ch.title.toLowerCase().includes(q);

          if (matchesQuery) {
            items.push({
              label: c.title,
              sub: `${s.houseName.replace(/^The\s+/i, "")} (${s.name}) • ${ch.title}`,
              stoneHref: `/subjects/${s.slug}?concept=${c.id}`,
              reviseHref: `/saa-boo-three?subject=${s.slug}&concept=${c.id}&from=${pathname || "/hub"}`,
            });
          }
        }
      }
    }
    return items.slice(0, 7);
  }, [searchQuery, subjects, pathname]);

  const onSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (discoveryItems.length > 0) {
      router.push(discoveryItems[0].reviseHref);
      setFocused(false);
      return;
    }
    router.push("/subjects");
    setFocused(false);
  };

  const handleGradeChange = (newGrade: string) => {
    if (!learner) return;
    saveLearner({
      ...learner,
      grade: newGrade,
      classLevel: Number(newGrade),
    });
  };

  const handleBoardChange = (newBoard: string) => {
    if (!learner) return;
    saveLearner({
      ...learner,
      board: newBoard,
    });
  };

  return (
    <header className="ls-header">
      {/* Left: Integrated Figma Search Pill with Home Icon + Back Link + Class/Board Context */}
      <div className="ls-header-left">
        {backHref && (
          <Link
            href={backHref}
            className="ls-btn ls-btn-ghost ls-btn-sm"
            style={{ gap: 4, padding: "0 12px" }}
          >
            <span style={{ fontSize: 16, lineHeight: 1 }}>‹</span>{" "}
            {backLabel || "Back"}
          </Link>
        )}

        {/* PAIN POINT 2: Direct Topic Discovery & 1-Click Revision Search (Integrated Home Icon inside Search Pill as in Figma) */}
        <div style={{ position: "relative", width: "100%", maxWidth: 380 }}>
          <form onSubmit={onSearchSubmit}>
            <div className={`ls-search-pill ${focused ? "is-focused" : ""}`}>
              <Link
                href={learner ? "/hub" : "/"}
                title="Learning Street Home"
                className="ls-search-home-btn"
              >
                <img
                  src="/figma/home-icon.svg"
                  alt="Home"
                  style={{ width: 19, height: 19, display: "block" }}
                />
              </Link>

              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#7a7f87"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ flexShrink: 0 }}
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>

              <input
                type="search"
                value={searchQuery}
                onFocus={() => setFocused(true)}
                onBlur={() => setTimeout(() => setFocused(false), 200)}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Search Class ${classLevel} ${board} topics...`}
                aria-label="Direct topic discovery search"
              />
            </div>
          </form>

          {focused && discoveryItems.length > 0 && (
            <div className="ls-search-dropdown">
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "4px 8px 6px",
                  borderBottom: "1px solid #eef0f4",
                  marginBottom: 4,
                }}
              >
                <span className="ls-eyebrow" style={{ fontSize: 10 }}>
                  ⚡ DIRECT TOPIC DISCOVERY • CLASS {classLevel} {board}
                </span>
                <span
                  style={{
                    fontSize: 10,
                    color: "var(--ls-mint-ink)",
                    fontWeight: 700,
                  }}
                >
                  1-Click Revise
                </span>
              </div>

              {discoveryItems.map((m, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 8,
                    padding: "7px 8px",
                    borderRadius: 10,
                    borderBottom:
                      i < discoveryItems.length - 1
                        ? "1px solid #f5f6f9"
                        : "none",
                  }}
                >
                  <Link
                    href={m.stoneHref}
                    style={{
                      flex: 1,
                      textDecoration: "none",
                      color: "var(--ls-ink)",
                    }}
                  >
                    <strong
                      style={{
                        display: "block",
                        fontSize: 12.5,
                        fontWeight: 700,
                      }}
                    >
                      {m.label}
                    </strong>
                    <span style={{ fontSize: 11, color: "var(--ls-muted)" }}>
                      {m.sub}
                    </span>
                  </Link>

                  <Link
                    href={m.reviseHref}
                    className="ls-btn ls-btn-primary ls-btn-sm"
                    style={{ minHeight: 28, padding: "0 10px", fontSize: 11 }}
                  >
                    ⚡ Revise →
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* PAIN POINTS 4 & 5: Persistent Class-Level & Board Curriculum Context Pill */}
        {learner && (
          <div
            className="ls-context-pill"
            title="Active Class & Board Syllabus (Remains visible across all revision screens)"
          >
            <select
              aria-label="Select Class Level"
              value={String(classLevel)}
              onChange={(e) => handleGradeChange(e.target.value)}
            >
              <option value="5">Class 5</option>
              <option value="6">Class 6</option>
              <option value="10">Class 10</option>
              <option value="12">Class 12 (Senior)</option>
            </select>
            <span style={{ color: "var(--ls-mint-ink)", opacity: 0.4 }}>•</span>
            <select
              aria-label="Select Curriculum Board"
              value={board.toUpperCase() === "ICSE" ? "ICSE" : "CBSE"}
              onChange={(e) => handleBoardChange(e.target.value)}
            >
              <option value="CBSE">CBSE (NCERT)</option>
              <option value="ICSE">
                {classLevel >= 11 ? "ISC / ICSE (CISCE)" : "ICSE (CISCE)"}
              </option>
            </select>
          </div>
        )}
      </div>

      {/* Right: Top Audio Mixer + Figma Navigation Links, Prominent Pill Buttons & Resident Profile */}
      <div className="ls-header-right">
        <StreetAudioController />

        <Link
          href="/saa-boo-three"
          className={`ls-nav-link ${pathname === "/saa-boo-three" ? "is-active" : ""}`}
        >
          Saa-Boo-Three
        </Link>

        <Link
          href="/mental-ability"
          className={`ls-nav-link ${pathname === "/mental-ability" ? "is-active" : ""}`}
        >
          Mental Ability
        </Link>

        <Link
          href="/ai-screen"
          className={`ls-nav-link ${pathname === "/ai-screen" ? "is-active" : ""}`}
        >
          AI Aunty
        </Link>

        {/* Figma Progress Pill Button */}
        <Link
          href="/progress"
          className={`ls-nav-pill ${pathname === "/progress" ? "is-active" : ""}`}
        >
          <span aria-hidden="true">🗼</span> Progress
        </Link>

        {/* Figma Subjects Pill Button */}
        <Link
          href="/subjects"
          className={`ls-nav-pill ${pathname?.startsWith("/subjects") ? "is-active" : ""}`}
        >
          Subjects
        </Link>

        {/* Vertical Divider */}
        <div
          style={{
            width: 1,
            height: 26,
            backgroundColor: "var(--ls-line)",
            margin: "0 2px",
          }}
        />

        {/* User Profile Chip */}
        <Link href="/profile" className="ls-profile-chip">
          <span className="ls-profile-avatar">
            {(learner?.name || "J").charAt(0).toUpperCase()}
          </span>
          <span>{learner?.name || "Jia Arun"}</span>
          <span style={{ fontSize: 11, color: "var(--ls-muted)" }}>⌄</span>
        </Link>
      </div>
    </header>
  );
}

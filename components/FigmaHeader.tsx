"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useLearning } from "@/components/LearningProvider";
import { getSubjectsForClass } from "@/lib/curriculum";
import { StreetAudioController } from "@/components/StreetAudioController";
import { BoltIcon, HomeIcon, SearchIcon } from "@/components/StreetIcons";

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
              stoneHref: `/subjects/${s.slug}?concept=${c.id}&stage=1`,
              reviseHref: `/subjects/${s.slug}?concept=${c.id}&stage=1`,
            });
          }
        }
      }
    }
    return items.slice(0, 7);
  }, [searchQuery, subjects]);

  const onSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (discoveryItems.length > 0) {
      router.push(discoveryItems[0].reviseHref);
      setFocused(false);
      return;
    }
    // Keep dropdown open so empty search recovery ("Couldn't find that topic?") is shown
    if (searchQuery.trim().length > 0) {
      setFocused(true);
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
      {/* Left: Standalone Home Icon Button + Search Pill aligned left */}
      <div className="ls-header-left" style={{ gap: 10 }}>
        <Link
          href={learner ? "/hub" : "/"}
          title="Learning Street Home"
          aria-label="Learning Street Home"
          style={{
            width: 38,
            height: 38,
            borderRadius: 999,
            border: "1.5px solid rgba(22, 75, 131, 0.26)",
            backgroundColor: "#FDFCF8",
            color: "var(--ls-royal)",
            display: "grid",
            placeItems: "center",
            flexShrink: 0,
            textDecoration: "none",
          }}
        >
          <HomeIcon size={17} />
        </Link>

        {/* Direct Topic Discovery & 1-Click Revision Search */}
        <div style={{ position: "relative", flex: "1 1 200px", minWidth: 160, maxWidth: 310 }}>
          <form onSubmit={onSearchSubmit}>
            <div className={`ls-search-pill ${focused ? "is-focused" : ""}`}>
              <SearchIcon size={15} strokeWidth={2.2} style={{ color: "var(--ls-muted)", flexShrink: 0, marginLeft: 4 }} />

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
                <span
                  className="ls-eyebrow"
                  style={{ fontSize: 10, display: "inline-flex", alignItems: "center", gap: 5 }}
                >
                  <BoltIcon size={11} />
                  DIRECT TOPIC DISCOVERY • CLASS {classLevel} {board}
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
                    style={{ minHeight: 28, padding: "0 10px", fontSize: 11, gap: 4 }}
                  >
                    <BoltIcon size={11} /> Revise →
                  </Link>
                </div>
              ))}
            </div>
          )}

          {focused && searchQuery.trim().length > 0 && discoveryItems.length === 0 && (
            <div className="ls-search-dropdown" role="status" aria-live="polite">
              <div style={{ padding: "8px 10px 6px" }}>
                <span
                  className="ls-eyebrow"
                  style={{ fontSize: 10, color: "var(--ls-ochre-ink)", display: "block", marginBottom: 4 }}
                >
                  NO EXACT TOPIC MATCH FOR &ldquo;{searchQuery.trim()}&rdquo;
                </span>
                <strong style={{ display: "block", fontSize: 15, color: "var(--ls-royal)", marginBottom: 4 }}>
                  Couldn&apos;t find that topic?
                </strong>
                <p style={{ margin: "0 0 10px", fontSize: 12.5, color: "var(--ls-ink-secondary)", lineHeight: 1.45 }}>
                  Try a simpler keyword like &ldquo;Angles&rdquo;, &ldquo;Roots&rdquo;, &ldquo;Tense&rdquo;, or browse a subject house below.
                </p>

                <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 10 }}>
                  {subjects.slice(0, 4).map((s) => {
                    const firstC = s.chapters[0]?.concepts[0];
                    if (!firstC) return null;
                    return (
                      <Link
                        key={firstC.id}
                        href={`/subjects/${s.slug}?concept=${firstC.id}&stage=1`}
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => setFocused(false)}
                        style={{
                          fontSize: 11.5,
                          fontWeight: 700,
                          color: "var(--ls-royal)",
                          padding: "4px 9px",
                          borderRadius: 999,
                          backgroundColor: "rgba(22, 75, 131, 0.08)",
                          textDecoration: "none",
                        }}
                      >
                        {firstC.title}
                      </Link>
                    );
                  })}
                </div>

                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    gap: 10,
                    paddingTop: 8,
                    borderTop: "1px solid #eef0f4",
                  }}
                >
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => setSearchQuery("")}
                    className="ls-btn ls-btn-secondary ls-btn-sm"
                    style={{ minHeight: 28, padding: "0 10px", fontSize: 11.5 }}
                  >
                    Clear search
                  </button>
                  <Link
                    href="/subjects"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => setFocused(false)}
                    style={{ fontSize: 12, fontWeight: 700, color: "var(--ls-royal)", textDecoration: "none" }}
                  >
                    Browse Subject Houses
                  </Link>
                  <Link
                    href="/hub"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => setFocused(false)}
                    style={{ fontSize: 12, fontWeight: 700, color: "var(--ls-ink-secondary)", textDecoration: "none" }}
                  >
                    Back to the Street
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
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
          Progress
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

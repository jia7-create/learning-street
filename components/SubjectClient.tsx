"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { StreetShell } from "@/components/StreetShell";
import {
  FigmaHouseArt,
  FigmaSubjectMotifBadge,
  StreetResidentSvg,
} from "@/components/FigmaArt";
import { useLearning } from "@/components/LearningProvider";
import { getSubject, getSubjectById } from "@/lib/curriculum";
import { getConceptStatusDetail } from "@/lib/revision-engine";
import { ConceptStoneExperience } from "@/components/ConceptStoneExperience";
import { games } from "@/lib/games";
import { ctaMap } from "@/lib/cta-map";
import { EditorialSectionHeader } from "@/components/EditorialPrimitives";
import {
  GeometricDivider,
  OrnamentalSectionEdge,
  SubjectPrintStamp,
} from "@/components/IndianPatterns";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  BoltIcon,
  ChatIcon,
  EditorialStar,
  FootstepsIcon,
} from "@/components/StreetIcons";

const HOUSE_HERO_TINTS: Record<
  string,
  { bg: string; border: string; badgeClass: string; outfit: string }
> = {
  biology: {
    bg: "#eef9f1",
    border: "#ccecd7",
    badgeClass: "ls-badge-mint",
    outfit: "#16a34a",
  },
  maths: {
    bg: "#eef2fc",
    border: "#d5e0f7",
    badgeClass: "ls-badge-blue",
    outfit: "#2563eb",
  },
  english: {
    bg: "#fdf0f4",
    border: "#f7d4df",
    badgeClass: "ls-badge-pink",
    outfit: "#e11d48",
  },
  history: {
    bg: "#fef8e4",
    border: "#f5e3ab",
    badgeClass: "ls-badge-yellow",
    outfit: "#d97706",
  },
};

export default function SubjectClient({ slug }: { slug: string }) {
  const { learner, attempts, progress } = useLearning();
  const classLevel = learner?.classLevel || Number(learner?.grade) || 6;
  const board = learner?.board || "CBSE";

  const matchedSubject = useMemo(
    () => getSubjectById(classLevel, slug, board),
    [classLevel, slug, board]
  );

  const subject = useMemo(
    () => matchedSubject || getSubjectById(classLevel, "biology", board)!,
    [matchedSubject, classLevel, board]
  );

  const curriculumSubject = useMemo(
    () =>
      getSubject(subject.slug, String(classLevel), board) ||
      getSubject("science", String(classLevel), board)!,
    [subject.slug, classLevel, board]
  );

  const [selectedChapterIdx, setSelectedChapterIdx] = useState(0);
  const activeChapter =
    subject.chapters[selectedChapterIdx] || subject.chapters[0];

  const [selectedStoneIdx, setSelectedStoneIdx] = useState(0);
  const [isHopping, setIsHopping] = useState(false);
  const [progressTab, setProgressTab] = useState<"revised" | "materials">(
    "revised"
  );
  const [resumeRequested, setResumeRequested] = useState(false);
  const [restartRequested, setRestartRequested] = useState(false);

  const activeConcept =
    activeChapter.concepts[selectedStoneIdx] || activeChapter.concepts[0];

  // Support deep-linking via ?concept=<id>, ?resume=1, or ?restart=1
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const conceptParam = params.get("concept");
    setResumeRequested(params.get("resume") === "1");
    setRestartRequested(params.get("restart") === "1");
    if (!conceptParam) return;
    subject.chapters.forEach((ch, cIdx) => {
      const sIdx = ch.concepts.findIndex((c) => c.id === conceptParam);
      if (sIdx !== -1) {
        setSelectedChapterIdx(cIdx);
        setSelectedStoneIdx(sIdx);
      }
    });
  }, [subject]);

  const allConcepts = useMemo(
    () => subject.chapters.flatMap((ch) => ch.concepts),
    [subject]
  );

  const conceptStatusMap = useMemo(() => {
    const map = new Map<string, ReturnType<typeof getConceptStatusDetail>>();
    for (const c of allConcepts) {
      map.set(c.id, getConceptStatusDetail(c.id, attempts, progress.masteredConcepts));
    }
    return map;
  }, [allConcepts, attempts, progress.masteredConcepts]);

  const suggestedNextConcept = useMemo(() => {
    const needsPractice = allConcepts.find(
      (c) => conceptStatusMap.get(c.id)?.status === "needs_practice"
    );
    if (needsPractice) return needsPractice;
    const unrevised = allConcepts.find(
      (c) => conceptStatusMap.get(c.id)?.status !== "revised"
    );
    return unrevised || allConcepts[0];
  }, [allConcepts, conceptStatusMap]);

  const needsPracticeCount = useMemo(
    () =>
      allConcepts.filter(
        (c) => conceptStatusMap.get(c.id)?.status === "needs_practice"
      ).length,
    [allConcepts, conceptStatusMap]
  );
  const masteredCount = useMemo(
    () =>
      allConcepts.filter((c) => progress.masteredConcepts.includes(c.id))
        .length,
    [allConcepts, progress.masteredConcepts]
  );
  const masteryPct =
    allConcepts.length > 0
      ? Math.round((masteredCount / allConcepts.length) * 100)
      : 0;
  const remainingCount = Math.max(0, allConcepts.length - masteredCount);

  const stones = activeChapter.concepts.slice(0, 6);
  const heroTheme = HOUSE_HERO_TINTS[subject.id] || HOUSE_HERO_TINTS.maths;

  const handleSelectStone = (idx: number) => {
    if (idx === selectedStoneIdx) return;
    setResumeRequested(false);
    setRestartRequested(false);
    setSelectedStoneIdx(idx);
    setIsHopping(true);
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("ls-ambient-cue", { detail: { cue: "hop" } })
      );
    }
    window.setTimeout(() => setIsHopping(false), 500);
  };

  if (!matchedSubject) {
    return (
      <StreetShell fullBleed bg="var(--ls-cream)" backHref="/hub" backLabel="Back to the Street">
        <section className="ls-container" style={{ paddingBlock: "clamp(48px, 7vw, 88px)", maxWidth: 680 }}>
          <h1 className="ls-h1" style={{ color: "var(--ls-royal)", marginTop: 0, marginBottom: 12 }}>
            We couldn&apos;t find &ldquo;{slug}&rdquo; on this street.
          </h1>
          <p className="ls-body" style={{ color: "var(--ls-ink-secondary)", marginBottom: 24 }}>
            The house address may have changed or isn&apos;t part of your Class {classLevel} {board} street yet.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            <Link href="/subjects" className="ls-btn ls-btn-primary">
              Browse Subject Houses <ArrowRightIcon size={15} />
            </Link>
            <Link href="/hub" className="ls-btn ls-btn-secondary">
              Back to the Street
            </Link>
          </div>
        </section>
      </StreetShell>
    );
  }

  return (
    <StreetShell
      fullBleed
      bg="var(--ls-cream)"
      backHref="/hub"
      backLabel="Back to the Street"
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "clamp(32px, 4.5vw, 52px)" }}>
        {/* ============================================================
            1. EDGE-TO-EDGE ROYAL BLUE SUBJECT HOUSE HERO BAND
            ============================================================ */}
        <div>
          <section
            className="ls-band-royal-spread"
            style={{ padding: "clamp(32px, 4.2vw, 56px) 0" }}
          >
          <div
            className="ls-container ls-hero-split"
            style={{
              display: "grid",
              gridTemplateColumns: "minmax(0, 1.3fr) minmax(240px, 0.7fr)",
              gap: "clamp(24px, 4vw, 56px)",
              alignItems: "center",
            }}
          >
            <div>
              {/* Contextual Universal Breadcrumb: Study Street -> House -> Concept */}
              <nav
                aria-label="Breadcrumb"
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 12,
                  fontWeight: 700,
                  color: "rgba(246, 244, 236, 0.84)",
                  marginBottom: 10,
                }}
              >
                <Link href="/hub" style={{ color: "#F6F4EC", textDecoration: "none" }}>
                  Study Street
                </Link>
                <span aria-hidden="true">→</span>
                <span>{subject.houseName}</span>
                {activeConcept && (
                  <>
                    <span aria-hidden="true">→</span>
                    <span style={{ color: "#D2B979" }}>{activeConcept.title}</span>
                  </>
                )}
              </nav>

              <h1
                className="ls-h1"
                style={{
                  color: "var(--ls-cream)",
                  marginTop: 0,
                  marginBottom: 12,
                }}
              >
                {subject.houseName}
              </h1>

              <p
                style={{
                  margin: "0 0 14px",
                  maxWidth: 620,
                  fontSize: 15,
                  lineHeight: 1.58,
                  color: "rgba(255, 248, 220, 0.9)",
                }}
              >
                {subject.description}
              </p>

              {/* House Progress & Suggested Next Concept Summary */}
              <div
                style={{
                  marginBottom: 20,
                  paddingLeft: 12,
                  borderLeft: "2px solid #B98B55",
                  fontSize: 13,
                  color: "rgba(246, 244, 236, 0.92)",
                }}
              >
                <span>
                  {masteredCount}/{allConcepts.length} revised
                  {needsPracticeCount > 0 ? ` • ${needsPracticeCount} need practice` : ""}
                  {suggestedNextConcept ? ` • Suggested next: ${suggestedNextConcept.title}` : ""}
                </span>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 18 }}>
                <button
                  type="button"
                  onClick={() => {
                    if (suggestedNextConcept) {
                      const idx = activeChapter.concepts.findIndex(
                        (c) => c.id === suggestedNextConcept.id
                      );
                      if (idx !== -1) handleSelectStone(idx);
                    }
                    document
                      .getElementById("concept-stone-revision")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="ls-btn"
                  style={{
                    backgroundColor: "var(--ls-cream)",
                    color: "var(--ls-royal)",
                    borderColor: "var(--ls-cream)",
                  }}
                >
                  <span>
                    Let&apos;s Revise! {(suggestedNextConcept || activeConcept)?.title}
                  </span>
                  <ArrowRightIcon size={15} />
                </button>

                <Link
                  href={`/ai-screen?q=${encodeURIComponent(
                    `Explain ${activeConcept?.title}`
                  )}`}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    color: "var(--ls-cream)",
                    fontSize: 14,
                    fontWeight: 700,
                    textDecoration: "none",
                  }}
                >
                  <ChatIcon size={14} /> Ask AI Aunty
                </Link>
              </div>
            </div>

            {/* Right: Integrated Subject House Over Cream Arch Silhouette */}
            <div
              className="ls-float-slow"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  width: 260,
                  height: 210,
                  borderRadius: "130px 130px 24px 24px",
                  backgroundColor: "var(--ls-cream)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: 16,
                }}
              >
                <FigmaHouseArt subjectId={subject.id} />
              </div>
            </div>
          </div>
          </section>
          <OrnamentalSectionEdge variant="scallop-stamp" />
        </div>

        {/* ============================================================
            2. OPEN CONNECTED POWERLINE TOWER PROGRESSION ON CREAM
            ============================================================ */}
        <section className="ls-container">
          <div style={{ padding: "8px 0 12px" }}>
            <EditorialSectionHeader
              numeral="01"
              kicker="Concept Powerline"
              title={`${masteryPct}% ${subject.name} revised`}
              action={
                <div style={{ display: "flex", gap: 18 }}>
                  <button
                    type="button"
                    onClick={() => setProgressTab("revised")}
                    style={{
                      padding: "4px 2px",
                      border: "none",
                      borderBottom:
                        progressTab === "revised"
                          ? "2px solid var(--ls-royal)"
                          : "2px solid transparent",
                      background: "transparent",
                      color:
                        progressTab === "revised"
                          ? "var(--ls-royal)"
                          : "var(--ls-muted)",
                      fontSize: 14,
                      fontWeight: 700,
                      cursor: "pointer",
                    }}
                  >
                    Powerline View
                  </button>
                  <button
                    type="button"
                    onClick={() => setProgressTab("materials")}
                    style={{
                      padding: "4px 2px",
                      border: "none",
                      borderBottom:
                        progressTab === "materials"
                          ? "2px solid var(--ls-royal)"
                          : "2px solid transparent",
                      background: "transparent",
                      color:
                        progressTab === "materials"
                          ? "var(--ls-royal)"
                          : "var(--ls-muted)",
                      fontSize: 14,
                      fontWeight: 700,
                      cursor: "pointer",
                    }}
                  >
                    Your Materials
                  </button>
                </div>
              }
            />

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
              marginBottom: 16,
            }}
          >
            <span
              style={{
                fontSize: 13.5,
                fontWeight: 600,
                color: "var(--ls-ink)",
              }}
            >
              {remainingCount}{" "}
              {remainingCount === 1 ? "concept" : "concepts"} remaining
              <span
                style={{
                  marginLeft: 10,
                  fontSize: 12,
                  color: "var(--ls-muted)",
                  fontWeight: 500,
                }}
              >
                ({masteredCount} of {allConcepts.length} towers lit — click any
                tower or complete a concept to light the powerline!)
              </span>
            </span>

            {subject.chapters.length > 1 && (
              <div style={{ display: "flex", gap: 6 }}>
                {subject.chapters.map((ch, idx) => (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => {
                      setSelectedChapterIdx(idx);
                      setSelectedStoneIdx(0);
                    }}
                    className={`ls-btn ls-btn-sm ${
                      idx === selectedChapterIdx
                        ? "ls-btn-primary"
                        : "ls-btn-ghost"
                    }`}
                  >
                    Ch {ch.number}: {ch.title}
                  </button>
                ))}
              </div>
            )}
          </div>

          {progressTab === "revised" ? (
            /* Horizontal Connected Cell-Phone / Powerline Towers Row */
            <div
              className="ls-powerline-grid"
              style={{
                position: "relative",
                display: "grid",
                gridTemplateColumns: `repeat(${stones.length}, minmax(0, 1fr))`,
                gap: 8,
                alignItems: "start",
                paddingTop: 6,
              }}
            >
              {stones.map((st, idx) => {
                const isLit = progress.masteredConcepts.includes(st.id);
                const isSelected = selectedStoneIdx === idx;
                const prevLit =
                  idx > 0 &&
                  progress.masteredConcepts.includes(stones[idx - 1].id);
                const segmentEnergized = prevLit && isLit;
                const segmentPartial = prevLit || isLit;

                return (
                  <div
                    key={st.id}
                    onClick={() => handleSelectStone(idx)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ")
                        handleSelectStone(idx);
                    }}
                    style={{
                      position: "relative",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      textAlign: "center",
                      cursor: "pointer",
                      padding: "4px 6px",
                    }}
                    title={`${st.title} — ${
                      isLit
                        ? "Tower Lit (Mastered!)"
                        : "Click to select this concept"
                    }`}
                  >
                    {/* Double Horizontal Powerline Wires Connecting from Previous Tower to This Tower */}
                    {idx > 0 && (
                      <svg
                        viewBox="0 0 100 20"
                        preserveAspectRatio="none"
                        style={{
                          position: "absolute",
                          top: 16,
                          left: "-50%",
                          width: "100%",
                          height: 16,
                          zIndex: 1,
                          pointerEvents: "none",
                        }}
                      >
                        {/* Upper Power Cable */}
                        <line
                          x1="8"
                          y1="4"
                          x2="92"
                          y2="4"
                          stroke={
                            segmentEnergized
                              ? "#16a34a"
                              : segmentPartial
                                ? "#0f1014"
                                : "#cbd5e1"
                          }
                          strokeWidth={segmentEnergized ? "2.4" : "1.6"}
                        />
                        {/* Lower Power Cable */}
                        <line
                          x1="8"
                          y1="11"
                          x2="92"
                          y2="11"
                          stroke={
                            segmentEnergized
                              ? "#16a34a"
                              : segmentPartial
                                ? "#0f1014"
                                : "#cbd5e1"
                          }
                          strokeWidth={segmentEnergized ? "2.2" : "1.5"}
                        />
                        {/* Animated Signal Pulse Along Lit Wires */}
                        {segmentEnergized && (
                          <line
                            x1="8"
                            y1="4"
                            x2="92"
                            y2="4"
                            stroke="#facc15"
                            strokeWidth="2.5"
                            className="ls-powerline-wire-lit"
                          />
                        )}
                      </svg>
                    )}

                    {/* Cell-Phone / Powerline Lattice Tower SVG */}
                    <div
                      style={{
                        position: "relative",
                        zIndex: 2,
                        width: 44,
                        height: 46,
                        borderRadius: 12,
                        backgroundColor: isLit
                          ? "#dcfce7"
                          : isSelected
                            ? "var(--ls-blue)"
                            : "#ffffff",
                        border: isSelected
                          ? "2px solid var(--ls-ink)"
                          : isLit
                            ? "1.5px solid #16a34a"
                            : "1px solid #e2e8f0",
                        boxShadow: isLit
                          ? "0 0 16px rgba(22, 163, 74, 0.28)"
                          : "none",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        marginBottom: 8,
                        transition: "all 0.2s ease",
                      }}
                    >
                      <svg
                        width="32"
                        height="36"
                        viewBox="0 0 36 40"
                        fill="none"
                        aria-hidden="true"
                      >
                        {/* Glowing Signal Waves & Top Beacon When Concept Is Finished */}
                        {isLit && (
                          <>
                            <circle
                              cx="18"
                              cy="5"
                              r="4.5"
                              fill="#22c55e"
                              className="ls-tower-beacon-pulse"
                            />
                            <path
                              d="M9 9 C6 6, 6 3, 9 1 M27 9 C30 6, 30 3, 27 1"
                              stroke="#16a34a"
                              strokeWidth="1.6"
                              strokeLinecap="round"
                            />
                          </>
                        )}
                        {/* Tower Apex & Cross-Arms */}
                        <path
                          d="M18 4 L12 36 M18 4 L24 36"
                          stroke={isLit ? "#15803d" : "#111214"}
                          strokeWidth="2.1"
                          strokeLinecap="round"
                        />
                        {/* Upper & Lower Crossbars (Matching Figma Tower Icon) */}
                        <path
                          d="M6 15 L18 10 L30 15 Z"
                          stroke={isLit ? "#15803d" : "#111214"}
                          strokeWidth="1.9"
                          strokeLinejoin="round"
                          fill={isLit ? "#bbf7d0" : "none"}
                        />
                        <path
                          d="M8 22 L18 17 L28 22 Z"
                          stroke={isLit ? "#15803d" : "#111214"}
                          strokeWidth="1.8"
                          strokeLinejoin="round"
                        />
                        {/* Lattice X Bracing */}
                        <path
                          d="M14 23 L22 31 M22 23 L14 31 M10 36 H26"
                          stroke={isLit ? "#15803d" : "#111214"}
                          strokeWidth="1.7"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>

                    {/* Concept Name Under Each Tower */}
                    <span
                      style={{
                        fontSize: 12.5,
                        fontWeight: isSelected || isLit ? 800 : 600,
                        color: isLit
                          ? "#14532d"
                          : isSelected
                            ? "var(--ls-ink)"
                            : "var(--ls-ink-secondary)",
                        lineHeight: 1.25,
                        maxWidth: 135,
                      }}
                    >
                      {st.title}
                    </span>

                    <span
                      style={{
                        marginTop: 2,
                        fontSize: 10,
                        fontWeight: 700,
                        color: isLit ? "var(--ls-mint-strong)" : "var(--ls-muted)",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 3,
                      }}
                    >
                      {isLit ? (
                        <>
                          <BoltIcon size={10} /> Tower Lit
                        </>
                      ) : isSelected ? (
                        "● Standing Here"
                      ) : (
                        `Stone ${idx + 1}`
                      )}
                    </span>
                  </div>
                );
              })}
            </div>
          ) : (
            /* "Your materials" Tab: Open Editorial Concept Sheet */
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
                borderTop: "1px solid rgba(7, 80, 170, 0.14)",
                marginTop: 12,
              }}
            >
              {stones.map((st, idx) => {
                const isLit = progress.masteredConcepts.includes(st.id);
                return (
                  <div
                    key={st.id}
                    onClick={() => {
                      handleSelectStone(idx);
                      setProgressTab("revised");
                    }}
                    style={{
                      padding: "16px 14px",
                      borderBottom: "1px solid rgba(7, 80, 170, 0.14)",
                      cursor: "pointer",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        fontSize: 11,
                        fontWeight: 800,
                        color: isLit ? "var(--ls-mint-strong)" : "var(--ls-muted)",
                        marginBottom: 4,
                      }}
                    >
                      <span>STONE {idx + 1}</span>
                      <span>{isLit ? "✓ LIT" : "TO REVISE"}</span>
                    </div>
                    <strong style={{ display: "block", fontSize: 14, color: "var(--ls-royal)" }}>
                      {st.title}
                    </strong>
                    <p
                      style={{
                        margin: "4px 0 0",
                        fontSize: 12.5,
                        color: "var(--ls-ink-secondary)",
                        lineHeight: 1.45,
                      }}
                    >
                      {st.summary}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
            <div style={{ marginTop: 22 }}>
              <GeometricDivider />
            </div>
          </div>
        </section>

        {/* ============================================================
            3. HOPSCOTCH CONCEPT COURT (LEFT) + OPEN CONCEPT EDITORIAL PANE (RIGHT)
            ============================================================ */}
        <section
          className="ls-container ls-editorial-split"
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1.15fr) minmax(0, 0.85fr)",
            gap: "clamp(24px, 3.5vw, 48px)",
            alignItems: "start",
          }}
        >
          {/* Left: Realistic Street Playground Hopscotch Court with Your Moving Character */}
          <div>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
                marginBottom: 14,
              }}
            >
              <div style={{ display: "inline-flex", alignItems: "center", gap: 9 }}>
                <SubjectPrintStamp subjectId={subject.id} size={22} />
                <h2 className="ls-h2" style={{ fontSize: 24, marginTop: 0 }}>
                  Hopscotch Concept Court
                </h2>
              </div>

              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 12,
                  fontWeight: 800,
                  color: "var(--ls-royal)",
                }}
              >
                <FootstepsIcon size={14} /> Stone {selectedStoneIdx + 1}:{" "}
                {activeConcept?.title}
              </span>
            </div>

            {/* Warm Carved Indian Sandstone & Watercolour Chalk Hopscotch Court */}
            <div
              className="ls-hopscotch-court"
              style={{
                position: "relative",
                display: "grid",
                gridTemplateColumns: "auto 1fr 1fr 1fr 1.1fr 1.25fr",
                gap: 11,
                alignItems: "center",
                padding: "38px 22px 28px",
                borderRadius: 26,
                background:
                  "radial-gradient(circle at 22% 25%, rgba(255, 252, 244, 0.85) 0%, rgba(244, 234, 214, 0.4) 52%, transparent 100%), linear-gradient(155deg, #F6EFE1 0%, #ECE0C8 54%, #E6D7BC 100%)",
                border: "1.5px solid rgba(185, 139, 85, 0.42)",
                boxShadow:
                  "inset 0 1px 0 rgba(255, 253, 248, 0.85), inset 0 -3px 10px rgba(122, 92, 56, 0.08), 0 8px 22px rgba(74, 54, 34, 0.06)",
              }}
            >
              {/* Subtle Watercolour Wash & Hand-Chalked Courtyard Hopping Arcs */}
              <svg
                viewBox="0 0 600 130"
                preserveAspectRatio="none"
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  pointerEvents: "none",
                  borderRadius: "inherit",
                }}
              >
                {/* Soft watercolour pigment clouds on sandstone */}
                <ellipse cx="120" cy="34" rx="95" ry="36" fill="rgba(218, 184, 136, 0.14)" />
                <ellipse cx="360" cy="98" rx="130" ry="34" fill="rgba(198, 148, 108, 0.11)" />
                <ellipse cx="510" cy="36" rx="80" ry="30" fill="rgba(226, 192, 134, 0.14)" />
                {/* Inner chalk courtyard frame */}
                <rect
                  x="7"
                  y="7"
                  width="586"
                  height="116"
                  rx="20"
                  fill="none"
                  stroke="rgba(253, 250, 242, 0.72)"
                  strokeWidth="1.4"
                  strokeDasharray="8 5"
                />
                {/* Terracotta & indigo chalk trajectory arcs */}
                <path
                  d="M 45 68 Q 115 24, 175 68 T 305 68 Q 370 28, 425 42 M 305 68 Q 370 102, 425 88 M 445 68 Q 500 68, 548 68"
                  fill="none"
                  stroke="rgba(40, 53, 88, 0.24)"
                  strokeWidth="2"
                  strokeDasharray="5 5"
                  strokeLinecap="round"
                />
              </svg>

              {/* Start Sandstone Threshold Stone (Lineless Editorial Footprints — Zero Emoji) */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 6,
                  paddingRight: 4,
                  zIndex: 1,
                }}
                title="Start here and hop from Stone 1 to 6!"
              >
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 12,
                    background: "linear-gradient(150deg, #FBF7EE 0%, #EFE4CE 100%)",
                    border: "1.5px solid rgba(176, 136, 88, 0.55)",
                    boxShadow: "0 3px 0 #C8B28E, 0 5px 10px rgba(74, 54, 34, 0.08)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#283558",
                  }}
                >
                  <FootstepsIcon size={17} />
                </div>
                <span
                  style={{
                    fontSize: 9.5,
                    fontWeight: 800,
                    letterSpacing: "0.1em",
                    color: "#5C4938",
                  }}
                >
                  START
                </span>
              </div>

              {/* Stones 1, 2, 3 */}
              {[0, 1, 2].map((idx) =>
                stones[idx] ? (
                  <FigmaHopscotchTile
                    key={stones[idx].id}
                    stoneNumber={idx + 1}
                    title={stones[idx].title}
                    selected={selectedStoneIdx === idx}
                    mastered={progress.masteredConcepts.includes(stones[idx].id)}
                    isHopping={isHopping && selectedStoneIdx === idx}
                    outfitColor={heroTheme.outfit}
                    onClick={() => handleSelectStone(idx)}
                  />
                ) : null
              )}

              {/* Stones 4 & 5 Stacked (Double-Foot Hop) */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                  zIndex: 1,
                }}
              >
                {[3, 4].map((idx) =>
                  stones[idx] ? (
                    <FigmaHopscotchTile
                      key={stones[idx].id}
                      stoneNumber={idx + 1}
                      title={stones[idx].title}
                      selected={selectedStoneIdx === idx}
                      mastered={progress.masteredConcepts.includes(
                        stones[idx].id
                      )}
                      isHopping={isHopping && selectedStoneIdx === idx}
                      outfitColor={heroTheme.outfit}
                      onClick={() => handleSelectStone(idx)}
                      compact
                    />
                  ) : null
                )}
              </div>

              {/* Stone 6: Rounded Right Semi-Circle HOME Apex */}
              {stones[5] && (
                <FigmaHopscotchTile
                  stoneNumber={6}
                  title={stones[5].title}
                  selected={selectedStoneIdx === 5}
                  mastered={progress.masteredConcepts.includes(stones[5].id)}
                  isHopping={isHopping && selectedStoneIdx === 5}
                  outfitColor={heroTheme.outfit}
                  onClick={() => handleSelectStone(5)}
                  isApex
                />
              )}
            </div>

            {/* Step-by-Step Hop Controls + Concept Pills Below Court */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 10,
                marginTop: 14,
              }}
            >
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {stones.map((st, idx) => {
                  const isSel = selectedStoneIdx === idx;
                  const detail = conceptStatusMap.get(st.id);
                  const status = detail?.status || "not_explored";
                  const isSuggested = suggestedNextConcept?.id === st.id && status !== "revised";
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => handleSelectStone(idx)}
                      style={{
                        padding: "6px 12px",
                        borderRadius: 999,
                        border: isSel
                          ? "1.5px solid var(--ls-royal)"
                          : status === "needs_practice"
                            ? "1.5px solid var(--ls-ochre)"
                            : "1px solid var(--ls-line)",
                        backgroundColor: isSel
                          ? "var(--ls-royal)"
                          : status === "revised"
                            ? "rgba(168, 185, 160, 0.34)"
                            : status === "needs_practice"
                              ? "rgba(185, 139, 85, 0.16)"
                              : "#ffffff",
                        fontSize: 12,
                        fontWeight: 700,
                        color: isSel ? "var(--ls-cream)" : "var(--ls-ink)",
                        cursor: "pointer",
                        transition: "all 0.15s ease",
                      }}
                    >
                      {idx + 1}. {st.title}
                      {status === "revised"
                        ? " ✓"
                        : status === "needs_practice"
                          ? " • Practice"
                          : isSuggested
                            ? " • Next"
                            : ""}
                    </button>
                  );
                })}
              </div>

              <div style={{ display: "flex", gap: 6 }}>
                <button
                  type="button"
                  disabled={selectedStoneIdx <= 0}
                  onClick={() =>
                    handleSelectStone(Math.max(0, selectedStoneIdx - 1))
                  }
                  className="ls-btn ls-btn-ghost ls-btn-sm"
                >
                  ← Hop Back
                </button>
                <button
                  type="button"
                  disabled={selectedStoneIdx >= stones.length - 1}
                  onClick={() =>
                    handleSelectStone(
                      Math.min(stones.length - 1, selectedStoneIdx + 1)
                    )
                  }
                  className="ls-btn ls-btn-secondary ls-btn-sm"
                >
                  Hop Next Stone →
                </button>
              </div>
            </div>
          </div>

          {/* Right: Open 6-Stage Concept Stone Revision Flow + Street Game Practice Links */}
          {activeConcept && (
            <div
              id="concept-stone-revision"
              className="ls-editorial-pane-right"
              style={{
                paddingLeft: 26,
                borderLeft: "1.5px solid rgba(22, 75, 131, 0.22)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 18,
              }}
            >
              <div>
                <h3 className="ls-h2" style={{ marginBottom: 12 }}>
                  {activeConcept.title}
                </h3>

                <ConceptStoneExperience
                  subjectView={subject}
                  curriculumSubject={curriculumSubject}
                  conceptView={activeConcept}
                  curriculumConcept={
                    curriculumSubject.concepts.find((c) => c.id === activeConcept.id) ||
                    curriculumSubject.concepts[selectedStoneIdx] ||
                    curriculumSubject.concepts[0]
                  }
                  nextConceptView={stones[selectedStoneIdx + 1]}
                  resumeRequested={resumeRequested}
                  restartRequested={restartRequested}
                  onSelectNextConcept={() => {
                    if (selectedStoneIdx + 1 < stones.length) {
                      handleSelectStone(selectedStoneIdx + 1);
                    }
                  }}
                />
              </div>

              {/* Optional Direct Street Game Practice Links & Back Navigation */}
              <div
                style={{
                  paddingTop: 12,
                  borderTop: "1px solid rgba(22, 75, 131, 0.14)",
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "8px 12px",
                }}
              >
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "6px 12px" }}>
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 800,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: "var(--ls-muted)",
                    }}
                  >
                    Street games:
                  </span>
                  {games.map((g) => (
                    <Link
                      key={g.slug}
                      href={ctaMap.gameIntro(
                        g.slug,
                        subject.slug,
                        activeConcept.id
                      )}
                      style={{
                        fontSize: 12.5,
                        fontWeight: 700,
                        color: "var(--ls-royal)",
                        textDecoration: "none",
                      }}
                    >
                      {g.name}
                    </Link>
                  ))}
                </div>

                <Link
                  href="/hub"
                  style={{
                    fontSize: 12.5,
                    fontWeight: 700,
                    color: "var(--ls-ink-secondary)",
                    textDecoration: "none",
                  }}
                >
                  Back to the Street
                </Link>
              </div>
            </div>
          )}
        </section>
      </div>
    </StreetShell>
  );
}

const HOPSCOTCH_STONE_PALETTE: Record<
  number,
  {
    bg: string;
    activeBg: string;
    edge: string;
    activeEdge: string;
    accent: string;
    badgeBg: string;
    washTint: string;
  }
> = {
  1: {
    // Warm Terracotta-Coral Gouache Wash
    bg: "linear-gradient(150deg, #F7E5DC 0%, #EED2C3 100%)",
    activeBg: "linear-gradient(150deg, #F3D4C5 0%, #E8BFA9 100%)",
    edge: "#C98D76",
    activeEdge: "#283558",
    accent: "#B85339",
    badgeBg: "#FDF9F5",
    washTint: "rgba(226, 110, 76, 0.14)",
  },
  2: {
    // Warm Marigold-Ochre Sandstone Wash
    bg: "linear-gradient(150deg, #F8EED6 0%, #EFE0BA 100%)",
    activeBg: "linear-gradient(150deg, #F4E2B8 0%, #E8CE96 100%)",
    edge: "#C4A15E",
    activeEdge: "#283558",
    accent: "#9A6B21",
    badgeBg: "#FDFBF4",
    washTint: "rgba(218, 156, 62, 0.15)",
  },
  3: {
    // Dusty Indigo-Slate Wash
    bg: "linear-gradient(150deg, #E6ECF4 0%, #D5E0EE 100%)",
    activeBg: "linear-gradient(150deg, #D5E0EE 0%, #C0D0E5 100%)",
    edge: "#849AB6",
    activeEdge: "#283558",
    accent: "#283558",
    badgeBg: "#F9FBFE",
    washTint: "rgba(43, 57, 94, 0.11)",
  },
  4: {
    // Muted Rose-Coral Gouache Wash
    bg: "linear-gradient(150deg, #F5E3E0 0%, #EACFCB 100%)",
    activeBg: "linear-gradient(150deg, #EED0CB 0%, #E1B9B3 100%)",
    edge: "#BC8A83",
    activeEdge: "#283558",
    accent: "#9C4B44",
    badgeBg: "#FDF9F8",
    washTint: "rgba(196, 108, 98, 0.13)",
  },
  5: {
    // Muted Botanical Sage Wash
    bg: "linear-gradient(150deg, #E5EEE1 0%, #D4E2CE 100%)",
    activeBg: "linear-gradient(150deg, #D6E4CF 0%, #C2D6B8 100%)",
    edge: "#87A37E",
    activeEdge: "#283558",
    accent: "#486B41",
    badgeBg: "#F9FCF8",
    washTint: "rgba(88, 128, 82, 0.13)",
  },
  6: {
    // Golden Heritage Sandstone Crown Wash (HOME • 6)
    bg: "linear-gradient(150deg, #F6E7C2 0%, #EBD19B 100%)",
    activeBg: "linear-gradient(150deg, #F1DCAA 0%, #E3C27E 100%)",
    edge: "#BE964E",
    activeEdge: "#283558",
    accent: "#7D5618",
    badgeBg: "#FDFBF3",
    washTint: "rgba(204, 146, 54, 0.16)",
  },
};

/**
 * Lineless Image-2 flat-gouache Indian editorial schoolchild hopping on the active stone,
 * paired with a hand-painted terracotta hopscotch marker disc (thippi). Zero dark comic outlines.
 */
function EditorialHopscotchPlayerSvg() {
  return (
    <svg
      viewBox="0 0 54 68"
      style={{ width: "100%", height: "100%", overflow: "visible", display: "block" }}
      aria-hidden="true"
    >
      {/* Soft ground contact shadow under feet & terracotta thippi marker */}
      <ellipse cx="24" cy="62.5" rx="11" ry="3.2" fill="rgba(58, 42, 30, 0.22)" />
      {/* Hand-chalked terracotta clay thippi (hopscotch marker stone) beside right foot */}
      <ellipse cx="42" cy="61.5" rx="5.5" ry="3.2" fill="rgba(58, 42, 30, 0.18)" />
      <ellipse cx="42" cy="60.3" rx="5.2" ry="2.8" fill="#D96B4B" />
      <ellipse cx="42" cy="59.8" rx="3.4" ry="1.6" fill="none" stroke="#F8F1E3" strokeWidth="0.9" />

      {/* Natural 1:6 Indian schoolgirl legs & brown chappal sandals (lineless flat-gouache) */}
      <path d="M19.5 44 L18.5 59.5 L21.8 59.5 L22.6 44 Z" fill="#C4885E" />
      <path d="M25.4 44 L26.5 59.5 L29.8 59.5 L28.5 44 Z" fill="#B87C53" />
      {/* Chappal sandals */}
      <ellipse cx="20" cy="60.5" rx="3.1" ry="1.6" fill="#6E442C" />
      <ellipse cx="28.2" cy="60.5" rx="3.1" ry="1.6" fill="#6E442C" />

      {/* Pinstriped Deep Indigo-Navy Pleated School Skirt (Image-2 textile reference) */}
      <path d="M16.5 31.5 L31.5 31.5 L34.5 45.5 L13.5 45.5 Z" fill="#283558" />
      <g stroke="rgba(182, 198, 232, 0.42)" strokeWidth="0.7">
        <line x1="18.2" y1="32.2" x2="16.4" y2="45" />
        <line x1="21.2" y1="32.2" x2="20.2" y2="45" />
        <line x1="24.0" y1="32.2" x2="24.0" y2="45" />
        <line x1="26.8" y1="32.2" x2="27.8" y2="45" />
        <line x1="29.8" y1="32.2" x2="31.6" y2="45" />
      </g>

      {/* Graceful arms poised slightly outward for hopscotch balance */}
      <path d="M17 19.5 L10.5 30.5 L13.2 31.8 L18.5 22.5 Z" fill="#C4885E" />
      <path d="M31 19.5 L37.5 30.5 L34.8 31.8 L29.5 22.5 Z" fill="#B87C53" />

      {/* Crisp Coral-Vermilion Cotton Kurta / Top with Ivory Trim (Image-2 reference) */}
      <path d="M17.2 18 C17.2 16.8 30.8 16.8 30.8 18 L32 32.5 L16 32.5 Z" fill="#E86C4A" />
      {/* Short sleeves */}
      <path d="M17.4 18 L13.8 24.2 L16.8 25.5 L18.8 20.5 Z" fill="#E86C4A" />
      <path d="M30.6 18 L34.2 24.2 L31.2 25.5 L29.2 20.5 Z" fill="#DC6040" />
      {/* Delicate ivory neckline & hem border */}
      <path d="M22 17.6 L24 21.5 L26 17.6" fill="none" stroke="#F6EFE2" strokeWidth="1.1" strokeLinecap="round" />
      <line x1="16.3" y1="31.4" x2="31.7" y2="31.4" stroke="#F6EFE2" strokeWidth="1.1" />

      {/* Jet-Black Twin Oiled Braids & Coral Hair Ribbons/Flowers (Image-2 reference) */}
      <path d="M18.8 12.5 C16.5 16 15.8 20 16.2 23.5 C17.5 23.5 18.4 19.5 19.6 14 Z" fill="#1A1B20" />
      <path d="M29.2 12.5 C31.5 16 32.2 20 31.8 23.5 C30.5 23.5 29.6 19.5 28.4 14 Z" fill="#1A1B20" />
      <circle cx="16.4" cy="22.8" r="1.5" fill="#E86C4A" />
      <circle cx="31.6" cy="22.8" r="1.5" fill="#E86C4A" />

      {/* Neck & Natural Proportion Head (lineless warm skin + minimalist Image-2 smiling eye-slits) */}
      <rect x="22.4" y="14.2" width="3.2" height="3.8" rx="1.2" fill="#B87C53" />
      <ellipse cx="24" cy="10.2" rx="5.2" ry="5.8" fill="#C68A60" />
      {/* Jet-black parted hair crown */}
      <path d="M18.6 10.2 C18.4 5.2 21.2 3.6 24 3.6 C26.8 3.6 29.6 5.2 29.4 10.2 C28.1 7.8 26.2 6.8 24 7.1 C21.8 6.8 19.9 7.8 18.6 10.2 Z" fill="#1A1B20" />
      {/* Minimalist Image-2 dark eye-arcs & warm smile (zero white cartoon sclera!) */}
      <path d="M21.1 9.8 Q22.1 9.1 23.0 9.8" fill="none" stroke="#1E1B1C" strokeWidth="0.95" strokeLinecap="round" />
      <path d="M25.0 9.8 Q25.9 9.1 26.9 9.8" fill="none" stroke="#1E1B1C" strokeWidth="0.95" strokeLinecap="round" />
      <path d="M22.5 12.4 Q24 13.5 25.5 12.4" fill="none" stroke="#8C3D32" strokeWidth="0.95" strokeLinecap="round" />
    </svg>
  );
}

function FigmaHopscotchTile({
  stoneNumber,
  title,
  selected,
  mastered,
  isHopping = false,
  compact = false,
  isApex = false,
  onClick,
}: {
  stoneNumber: number;
  title: string;
  selected: boolean;
  mastered: boolean;
  isHopping?: boolean;
  outfitColor?: string;
  compact?: boolean;
  isApex?: boolean;
  onClick: () => void;
}) {
  const palette =
    HOPSCOTCH_STONE_PALETTE[stoneNumber] || HOPSCOTCH_STONE_PALETTE[1];
  const bgGradient = mastered
    ? "linear-gradient(150deg, #E3EFE2 0%, #CFE2CD 100%)"
    : selected
      ? palette.activeBg
      : palette.bg;
  const slabEdge = selected
    ? palette.activeEdge
    : mastered
      ? "#6C9268"
      : palette.edge;

  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        position: "relative",
        zIndex: selected ? 4 : 1,
        height: isApex ? 194 : compact ? 92 : 124,
        padding: compact ? "8px 10px" : "10px 10px",
        borderRadius: isApex ? "18px 999px 999px 18px" : 16,
        border: selected
          ? `2px solid ${palette.activeEdge}`
          : `1.5px solid ${slabEdge}`,
        background: bgGradient,
        boxShadow: selected
          ? `0 5px 0 ${palette.activeEdge}, 0 12px 22px rgba(40, 53, 88, 0.16)`
          : `0 4px 0 ${slabEdge}, 0 6px 14px rgba(74, 54, 34, 0.07)`,
        transform: selected ? "translateY(-4px)" : "translateY(0)",
        color: "#1E2942",
        cursor: "pointer",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        gap: compact ? 3 : 5,
        overflow: "visible",
        transition:
          "transform 0.18s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.18s ease, background 0.15s ease",
      }}
    >
      {/* Soft Watercolour Pigment Cloud & Hand-Chalked Inner Stone Rim (No Wireframe X!) */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          borderRadius: "inherit",
          overflow: "hidden",
        }}
      >
        <ellipse cx="28" cy="24" rx="42" ry="30" fill="rgba(255, 252, 244, 0.36)" />
        <ellipse cx="76" cy="78" rx="44" ry="32" fill={palette.washTint} />
        {!isApex && (
          <rect
            x="5.5"
            y="5.5"
            width="89"
            height="89"
            rx="11"
            fill="none"
            stroke="rgba(253, 250, 243, 0.72)"
            strokeWidth="1.4"
          />
        )}
      </svg>

      {/* Lineless Image-2 Flat-Gouache Indian Schoolchild Standing on the Active Stone */}
      {selected && (
        <div
          className={isHopping ? "ls-hopscotch-avatar-hopping" : ""}
          style={{
            position: "absolute",
            top: compact ? -34 : -40,
            right: isApex ? 18 : 6,
            width: 44,
            height: 54,
            zIndex: 8,
            pointerEvents: "none",
          }}
          title="You are standing on this Hopscotch stone!"
        >
          <EditorialHopscotchPlayerSvg />
        </div>
      )}

      {mastered && !selected && (
        <span
          style={{
            position: "absolute",
            top: 6,
            right: isApex ? 18 : 7,
            color: "#436B3E",
            display: "inline-flex",
            alignItems: "center",
          }}
          title="Concept Mastered & Powerline Tower Lit!"
        >
          <EditorialStar size={13} />
        </span>
      )}

      {isApex && (
        <span
          style={{
            position: "relative",
            fontSize: 9,
            fontWeight: 800,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            padding: "2.5px 9px",
            borderRadius: 999,
            backgroundColor: "#FDFBF3",
            border: `1.2px solid ${slabEdge}`,
            color: "#6B4A16",
          }}
        >
          HOME • 6
        </span>
      )}

      {/* Carved Sandstone Chalk Number Medallion */}
      {!isApex && (
        <span
          style={{
            position: "relative",
            width: compact ? 23 : 28,
            height: compact ? 23 : 28,
            borderRadius: "50%",
            backgroundColor: mastered ? "#EDF6EC" : palette.badgeBg,
            border: `1.4px solid ${selected ? "#283558" : slabEdge}`,
            color: selected ? "#283558" : palette.accent,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: compact ? 12 : 14.5,
            fontWeight: 800,
            lineHeight: 1,
            flexShrink: 0,
          }}
        >
          {stoneNumber}
        </span>
      )}

      <span
        style={{
          position: "relative",
          fontSize: compact ? 11.5 : 12,
          fontWeight: 700,
          lineHeight: 1.24,
          color: "#1E2942",
          display: "-webkit-box",
          WebkitLineClamp: 2,
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
          padding: "0 3px",
        }}
      >
        {title}
      </span>
    </button>
  );
}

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
import { getSubjectById } from "@/lib/curriculum";
import { games } from "@/lib/games";
import { ctaMap } from "@/lib/cta-map";
import { EditorialSectionHeader } from "@/components/EditorialPrimitives";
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
  const { learner, progress, markConceptMastered } = useLearning();
  const classLevel = learner?.classLevel || Number(learner?.grade) || 6;
  const board = learner?.board || "CBSE";

  const subject = useMemo(
    () =>
      getSubjectById(classLevel, slug, board) ||
      getSubjectById(classLevel, "biology", board)!,
    [classLevel, slug, board]
  );

  const [selectedChapterIdx, setSelectedChapterIdx] = useState(0);
  const activeChapter =
    subject.chapters[selectedChapterIdx] || subject.chapters[0];

  const [selectedStoneIdx, setSelectedStoneIdx] = useState(0);
  const [isHopping, setIsHopping] = useState(false);
  const [progressTab, setProgressTab] = useState<"revised" | "materials">(
    "revised"
  );

  const activeConcept =
    activeChapter.concepts[selectedStoneIdx] || activeChapter.concepts[0];

  // Support deep-linking to a specific concept via ?concept=<id> from the header search bar
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const conceptParam = params.get("concept");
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

  const reviseHref = activeConcept
    ? `/saa-boo-three?subject=${subject.slug}&concept=${activeConcept.id}&from=/subjects/${subject.slug}`
    : `/saa-boo-three?subject=${subject.slug}&from=/subjects/${subject.slug}`;

  const stones = activeChapter.concepts.slice(0, 6);
  const heroTheme = HOUSE_HERO_TINTS[subject.id] || HOUSE_HERO_TINTS.maths;

  const handleSelectStone = (idx: number) => {
    if (idx === selectedStoneIdx) return;
    setSelectedStoneIdx(idx);
    setIsHopping(true);
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("ls-ambient-cue", { detail: { cue: "hop" } })
      );
    }
    window.setTimeout(() => setIsHopping(false), 500);
  };

  const handleMasterConcept = (conceptId: string) => {
    markConceptMastered(conceptId, 15);
    setIsHopping(true);
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("ls-ambient-cue", { detail: { cue: "chime" } })
      );
    }
    window.setTimeout(() => setIsHopping(false), 550);
  };

  return (
    <StreetShell
      fullBleed
      bg="var(--ls-cream)"
      backHref="/hub"
      backLabel="Back to Study Street"
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "clamp(32px, 4.5vw, 52px)" }}>
        {/* ============================================================
            1. EDGE-TO-EDGE ROYAL BLUE SUBJECT HOUSE HERO BAND
            ============================================================ */}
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
              <span
                className="ls-ed-kicker"
                style={{ color: "rgba(255, 248, 220, 0.9)", marginBottom: 10 }}
              >
                <EditorialStar size={12} /> {subject.name.toUpperCase()} • CLASS{" "}
                {classLevel} •{" "}
                {board === "ICSE"
                  ? classLevel >= 11
                    ? "ISC (CISCE)"
                    : "ICSE (CISCE)"
                  : "CBSE (NCERT)"}
              </span>

              <h1
                className="ls-h1"
                style={{
                  color: "var(--ls-cream)",
                  marginTop: 8,
                  marginBottom: 12,
                }}
              >
                {subject.houseName}
              </h1>

              <p
                style={{
                  margin: "0 0 22px",
                  maxWidth: 620,
                  fontSize: 15,
                  lineHeight: 1.58,
                  color: "rgba(255, 248, 220, 0.9)",
                }}
              >
                {subject.description}
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 18 }}>
                <Link
                  href={reviseHref}
                  className="ls-btn"
                  style={{
                    backgroundColor: "var(--ls-cream)",
                    color: "var(--ls-royal)",
                    borderColor: "var(--ls-cream)",
                  }}
                >
                  <span>
                    Let&apos;s Revise &ldquo;{activeConcept?.title}&rdquo;
                  </span>
                  <ArrowRightIcon size={15} />
                </Link>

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
                    textDecoration: "underline",
                    textUnderlineOffset: 5,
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

        {/* ============================================================
            2. OPEN CONNECTED POWERLINE TOWER PROGRESSION ON CREAM
            ============================================================ */}
        <section className="ls-container">
          <div
            style={{
              padding: "8px 0 28px",
              borderBottom: "1.5px solid rgba(7, 80, 170, 0.18)",
            }}
          >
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
              <div>
                <span className="ls-ed-kicker">
                  CHAPTER {activeChapter.number} —{" "}
                  {activeChapter.title.toUpperCase()}
                </span>
                <h2 className="ls-h2" style={{ fontSize: 24, marginTop: 4 }}>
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

            {/* Realistic Street Asphalt / Sidewalk Chalk Hopscotch Court */}
            <div
              className="ls-hopscotch-court"
              style={{
                position: "relative",
                display: "grid",
                gridTemplateColumns: "auto 1fr 1fr 1fr 1.1fr 1.25fr",
                gap: 10,
                alignItems: "center",
                padding: "36px 20px 26px",
                borderRadius: 28,
                background:
                  "radial-gradient(circle at 50% 45%, #edf1f7 0%, #e2e7f0 100%)",
                border: "2.5px dashed #94a3b8",
                boxShadow:
                  "inset 0 3px 14px rgba(15, 23, 42, 0.06), 0 8px 24px rgba(15, 23, 42, 0.04)",
              }}
            >
              {/* Decorative Chalk Jump Trajectory Arcs Across the Court */}
              <svg
                viewBox="0 0 600 130"
                preserveAspectRatio="none"
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  pointerEvents: "none",
                  opacity: 0.55,
                }}
              >
                <path
                  d="M 45 68 Q 115 22, 175 68 T 305 68 Q 370 26, 425 42 M 305 68 Q 370 104, 425 88 M 445 68 Q 500 68, 548 68"
                  fill="none"
                  stroke="#475569"
                  strokeWidth="2.4"
                  strokeDasharray="6 5"
                  strokeLinecap="round"
                />
              </svg>

              {/* Start Chalk Footprint Zone */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 4,
                  paddingRight: 4,
                  zIndex: 1,
                }}
                title="Start here and hop from Stone 1 to 6!"
              >
                <div
                  style={{
                    display: "flex",
                    gap: 3,
                    padding: "7px 8px",
                    borderRadius: 12,
                    backgroundColor: "#ffffff",
                    border: "2px solid #0d0e11",
                    boxShadow: "0 3px 0 #0d0e11",
                  }}
                >
                  <span style={{ fontSize: 14, lineHeight: 1 }}>👟</span>
                </div>
                <span
                  style={{
                    fontSize: 9.5,
                    fontWeight: 800,
                    letterSpacing: "0.08em",
                    color: "#334155",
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
                  const isDone = progress.masteredConcepts.includes(st.id);
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => handleSelectStone(idx)}
                      style={{
                        padding: "6px 12px",
                        borderRadius: 999,
                        border: isSel
                          ? "1.5px solid var(--ls-ink)"
                          : "1px solid var(--ls-line)",
                        backgroundColor: isSel
                          ? "var(--ls-blue)"
                          : isDone
                            ? "var(--ls-mint)"
                            : "#ffffff",
                        fontSize: 12,
                        fontWeight: 700,
                        color: "var(--ls-ink)",
                        cursor: "pointer",
                        transition: "all 0.15s ease",
                      }}
                    >
                      {idx + 1}. {st.title} {isDone ? "⚡" : ""}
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

          {/* Right: Open Editorial Concept Study Pane + Game Launchers */}
          {activeConcept && (
            <div
              className="ls-editorial-pane-right"
              style={{
                paddingLeft: 26,
                borderLeft: "1.5px solid rgba(7, 80, 170, 0.22)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 18,
              }}
            >
              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 10,
                    marginBottom: 10,
                  }}
                >
                  <span className="ls-ed-kicker">
                    STONE {activeConcept.stoneNumber} OF {stones.length} •{" "}
                    {activeChapter.title}
                  </span>

                  <button
                    type="button"
                    onClick={() => handleMasterConcept(activeConcept.id)}
                    className="ls-btn ls-btn-sm"
                    style={{
                      minHeight: 32,
                      padding: "0 14px",
                      borderRadius: 999,
                      border: "1.5px solid var(--ls-ink)",
                      backgroundColor: progress.masteredConcepts.includes(
                        activeConcept.id
                      )
                        ? "var(--ls-mint)"
                        : "#ffffff",
                      color: progress.masteredConcepts.includes(
                        activeConcept.id
                      )
                        ? "var(--ls-mint-ink)"
                        : "var(--ls-ink)",
                    }}
                  >
                    {progress.masteredConcepts.includes(activeConcept.id)
                      ? "Tower Lit ✓"
                      : "Light Tower"}
                  </button>
                </div>

                <h3 className="ls-h2" style={{ marginBottom: 8 }}>
                  {activeConcept.title}
                </h3>

                <p
                  className="ls-body"
                  style={{
                    marginBottom: 14,
                    fontSize: 14,
                    color: "var(--ls-ink)",
                  }}
                >
                  {activeConcept.summary}
                </p>

                {/* Key Takeaway & Street Watch-Out Tip (Editorial Left-Rule Callouts, No Nested Boxes) */}
                {activeConcept.keyFacts?.length > 1 && (
                  <div
                    style={{
                      padding: "4px 0 4px 14px",
                      borderLeft: "2.5px solid var(--ls-royal)",
                      marginBottom: 12,
                      fontSize: 13,
                      color: "var(--ls-ink-secondary)",
                      lineHeight: 1.5,
                    }}
                  >
                    <strong style={{ color: "var(--ls-royal)" }}>
                      Key takeaway:{" "}
                    </strong>
                    {activeConcept.keyFacts[1] || activeConcept.keyFacts[0]}
                  </div>
                )}

                {activeConcept.keyFacts?.[2] && (
                  <div
                    style={{
                      padding: "4px 0 4px 14px",
                      borderLeft: "2.5px solid var(--ls-orange)",
                      color: "var(--ls-ink)",
                      fontSize: 13,
                      lineHeight: 1.5,
                    }}
                  >
                    <strong style={{ color: "var(--ls-orange)" }}>
                      Street tip:{" "}
                    </strong>
                    {activeConcept.keyFacts[2]}
                  </div>
                )}
              </div>

              {/* Primary Revision Action + Ask AI Aunty */}
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
                  <Link
                    href={reviseHref}
                    className="ls-btn ls-btn-primary"
                    style={{ flex: 1, justifyContent: "space-between", minWidth: 200 }}
                  >
                    <span>Revise &ldquo;{activeConcept.title}&rdquo;</span>
                    <ArrowRightIcon size={15} />
                  </Link>

                  <Link
                    href={`/ai-screen?q=${encodeURIComponent(
                      `Explain ${activeConcept.title}`
                    )}`}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                      fontSize: 13.5,
                      fontWeight: 700,
                      color: "var(--ls-pink-deep)",
                      textDecoration: "underline",
                      textUnderlineOffset: 4,
                    }}
                  >
                    <ChatIcon size={14} /> Ask AI Aunty
                  </Link>
                </div>

                {/* Quick Direct Game Links for This Concept */}
                <div
                  style={{
                    paddingTop: 12,
                    borderTop: "1px solid rgba(7, 80, 170, 0.14)",
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    gap: "6px 12px",
                  }}
                >
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 800,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: "var(--ls-muted)",
                    }}
                  >
                    Direct games:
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
                        textDecoration: "underline",
                        textUnderlineOffset: 3,
                      }}
                    >
                      {g.name}
                    </Link>
                  ))}
                </div>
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
  { bg: string; activeBg: string; accent: string; badgeBg: string }
> = {
  1: {
    bg: "#FFE4D6",
    activeBg: "#FFD0B8",
    accent: "#EA580C",
    badgeBg: "#FFF7ED",
  },
  2: {
    bg: "#FEF3C7",
    activeBg: "#FDE68A",
    accent: "#D97706",
    badgeBg: "#FFFBEB",
  },
  3: {
    bg: "#DCEBFA",
    activeBg: "#BFDBFE",
    accent: "#2563EB",
    badgeBg: "#EFF6FF",
  },
  4: {
    bg: "#FCE7F3",
    activeBg: "#FBCFE8",
    accent: "#DB2777",
    badgeBg: "#FDF2F8",
  },
  5: {
    bg: "#E0E7FF",
    activeBg: "#C7D2FE",
    accent: "#4F46E5",
    badgeBg: "#EEF2FF",
  },
  6: {
    bg: "#FDE68A",
    activeBg: "#FCD34D",
    accent: "#B45309",
    badgeBg: "#FFFBEB",
  },
};

function FigmaHopscotchTile({
  stoneNumber,
  title,
  selected,
  mastered,
  isHopping = false,
  outfitColor = "#e85d8a",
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
  const bgColor = mastered
    ? "#CCFBF1"
    : selected
      ? palette.activeBg
      : palette.bg;

  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        position: "relative",
        zIndex: selected ? 4 : 1,
        height: isApex ? 192 : compact ? 92 : 124,
        padding: compact ? "8px 10px" : "10px 10px",
        borderRadius: isApex ? "20px 999px 999px 20px" : 18,
        border: selected ? "3px solid #0d0e11" : "2px solid #0d0e11",
        backgroundColor: bgColor,
        boxShadow: selected
          ? "0 7px 0 #0d0e11, 0 12px 24px rgba(15, 23, 42, 0.16)"
          : "0 4px 0 rgba(13, 14, 17, 0.85)",
        transform: selected ? "translateY(-4px)" : "translateY(0)",
        color: "#0d0e11",
        cursor: "pointer",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        gap: compact ? 3 : 5,
        overflow: "visible",
        transition:
          "transform 0.18s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.18s ease, background-color 0.15s ease",
      }}
    >
      {/* Subtle Geometric Chalk Diagonal Lines & Chalk Border Texture */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          opacity: 0.2,
          borderRadius: "inherit",
          overflow: "hidden",
        }}
      >
        <line
          x1="0"
          y1="0"
          x2="100"
          y2="100"
          stroke={palette.accent}
          strokeWidth="2.2"
        />
        <line
          x1="100"
          y1="0"
          x2="0"
          y2="100"
          stroke={palette.accent}
          strokeWidth="2.2"
        />
      </svg>

      {/* REALISTIC HOPSCOTCH PLAYER CHARACTER STANDING / HOPPING ON THE ACTIVE STONE */}
      {selected && (
        <div
          className={isHopping ? "ls-hopscotch-avatar-hopping" : ""}
          style={{
            position: "absolute",
            top: compact ? -28 : -34,
            right: isApex ? 16 : 6,
            width: 44,
            height: 48,
            zIndex: 8,
            pointerEvents: "none",
          }}
          title="You are standing on this Hopscotch stone!"
        >
          <svg
            viewBox="-22 -56 44 64"
            style={{ width: "100%", height: "100%", overflow: "visible" }}
          >
            {/* Tossed Hopscotch Pebble Sitting Next to Player's Foot */}
            <ellipse
              cx="12"
              cy="-1"
              rx="4.8"
              ry="3"
              fill="#334155"
              stroke="#ffffff"
              strokeWidth="1.2"
            />
            <StreetResidentSvg
              scale={0.92}
              kind="child"
              outfitColor={outfitColor}
              pantsColor="#1e293b"
            />
          </svg>
        </div>
      )}

      {mastered && !selected && (
        <span
          style={{
            position: "absolute",
            top: 5,
            right: isApex ? 18 : 6,
            fontSize: 12,
            fontWeight: 800,
            color: "#0f766e",
          }}
          title="Concept Mastered & Powerline Tower Lit!"
        >
          ⚡★
        </span>
      )}

      {isApex && (
        <span
          style={{
            fontSize: 9,
            fontWeight: 800,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            padding: "2px 7px",
            borderRadius: 999,
            backgroundColor: "rgba(255,255,255,0.78)",
            border: "1px solid #0d0e11",
            color: "#0d0e11",
          }}
        >
          HOME • 6
        </span>
      )}

      {/* Chalk Number Medallion */}
      {!isApex && (
        <span
          style={{
            width: compact ? 22 : 28,
            height: compact ? 22 : 28,
            borderRadius: "50%",
            backgroundColor: mastered ? "#99f6e4" : palette.badgeBg,
            border: "1.5px solid #0d0e11",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: compact ? 12 : 15,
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
          lineHeight: 1.2,
          display: "-webkit-box",
          WebkitLineClamp: 2,
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
          padding: "0 2px",
        }}
      >
        {title}
      </span>
    </button>
  );
}

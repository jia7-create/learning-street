"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { StreetShell } from "@/components/StreetShell";
import { FigmaHouseArt, FigmaSubjectMotifBadge } from "@/components/FigmaArt";
import { useLearning } from "@/components/LearningProvider";
import { getSubjectById } from "@/lib/curriculum";
import { games } from "@/lib/games";
import { ctaMap } from "@/lib/cta-map";

const HOUSE_HERO_TINTS: Record<
  string,
  { bg: string; border: string; badgeClass: string }
> = {
  biology: {
    bg: "#eef9f1",
    border: "#ccecd7",
    badgeClass: "ls-badge-mint",
  },
  maths: {
    bg: "#eef2fc",
    border: "#d5e0f7",
    badgeClass: "ls-badge-blue",
  },
  english: {
    bg: "#fdf0f4",
    border: "#f7d4df",
    badgeClass: "ls-badge-pink",
  },
  history: {
    bg: "#fef8e4",
    border: "#f5e3ab",
    badgeClass: "ls-badge-yellow",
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

  return (
    <StreetShell
      bg="#ffffff"
      backHref="/hub"
      backLabel="Back to Study Street"
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        {/* ============================================================
            TOP SECTION: FIGMA PASTEL SUBJECT HOUSE HERO + POWERLINE PROGRESS
            ============================================================ */}
        <section
          style={{
            display: "grid",
            gridTemplateColumns: "1.28fr 0.72fr",
            gap: 28,
            alignItems: "center",
            padding: "24px 28px",
            borderRadius: 28,
            backgroundColor: heroTheme.bg,
            border: `1px solid ${heroTheme.border}`,
          }}
        >
          {/* Left: Subject Identity + Syllabus Context + Powerline Mastery Strip */}
          <div>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: 8,
                marginBottom: 10,
              }}
            >
              <span className={`ls-badge ${heroTheme.badgeClass}`}>
                ✦ {subject.name} • Class {classLevel} •{" "}
                {board === "ICSE"
                  ? classLevel >= 11
                    ? "ISC (CISCE)"
                    : "ICSE (CISCE)"
                  : "CBSE (NCERT)"}
              </span>

              <FigmaSubjectMotifBadge subjectId={subject.id} />
            </div>

            <h1 className="ls-h1" style={{ marginBottom: 8 }}>
              {subject.houseName}
            </h1>

            <p
              className="ls-body"
              style={{
                marginBottom: 18,
                maxWidth: 640,
                fontSize: 14.5,
              }}
            >
              {subject.description}
            </p>

            {/* Current Progress & Active Chapter Strip */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: 18,
                padding: "14px 18px",
                borderRadius: 18,
                backgroundColor: "rgba(255, 255, 255, 0.88)",
                border: "1px solid rgba(15, 16, 20, 0.08)",
              }}
            >
              <div>
                <strong
                  style={{
                    display: "block",
                    fontSize: 16,
                    fontWeight: 800,
                    color: "var(--ls-ink)",
                  }}
                >
                  {masteryPct}% Mastered
                </strong>
                <span style={{ fontSize: 12, color: "var(--ls-muted)" }}>
                  {masteredCount} of {allConcepts.length} stones lit (
                  {remainingCount} left)
                </span>
              </div>

              <div
                style={{
                  width: 1,
                  height: 30,
                  backgroundColor: "var(--ls-line)",
                }}
              />

              <div>
                <span className="ls-eyebrow" style={{ fontSize: 10 }}>
                  ACTIVE CHAPTER
                </span>
                <strong
                  style={{
                    display: "block",
                    fontSize: 14,
                    color: "var(--ls-ink)",
                    marginTop: 2,
                  }}
                >
                  Ch {activeChapter.number} — {activeChapter.title}
                </strong>
              </div>

              <div style={{ marginLeft: "auto" }}>
                <Link href={reviseHref} className="ls-btn ls-btn-primary">
                  <span>Let&apos;s Revise!</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Right: Figma Subject House + Telephone Pylon Artwork */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1.25fr 0.75fr",
              alignItems: "center",
              gap: 12,
              height: 195,
            }}
          >
            <div style={{ height: "100%" }}>
              <FigmaHouseArt subjectId={subject.id} />
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: "12px",
                borderRadius: 20,
                backgroundColor: "rgba(255, 255, 255, 0.72)",
              }}
            >
              <img
                src="/figma/assets/individual-subject-house-img-1.png"
                alt="Telephone Powerline"
                style={{ width: 92, height: 92, objectFit: "contain" }}
              />
              <span
                style={{
                  fontSize: 11.5,
                  fontWeight: 700,
                  color: "var(--ls-ink)",
                  marginTop: 4,
                }}
              >
                🗼 {masteredCount}/{allConcepts.length} Stones Lit
              </span>
            </div>
          </div>
        </section>

        {/* ============================================================
            BOTTOM SECTION: CHAPTERS + LIVELY HOPSCOTCH COURT (LEFT)
            + SELECTED CONCEPT STUDY CARD & GAME LAUNCHERS (RIGHT)
            ============================================================ */}
        <section
          style={{
            display: "grid",
            gridTemplateColumns: "1.12fr 0.88fr",
            gap: 28,
            alignItems: "start",
          }}
        >
          {/* Left: Chapter Switcher + Lively Hopscotch 1-6 Court (Preserved 100%) */}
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
                <span className="ls-eyebrow">
                  CHAPTER {activeChapter.number} —{" "}
                  {activeChapter.title.toUpperCase()}
                </span>
                <h2 className="ls-h2" style={{ fontSize: 22, marginTop: 3 }}>
                  Hopscotch Concept Stones
                </h2>
              </div>

              {subject.chapters.length > 1 && (
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {subject.chapters.map((ch, idx) => {
                    const active = idx === selectedChapterIdx;
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => {
                          setSelectedChapterIdx(idx);
                          setSelectedStoneIdx(0);
                        }}
                        className={`ls-btn ls-btn-sm ${
                          active ? "ls-btn-primary" : "ls-btn-ghost"
                        }`}
                      >
                        Ch {ch.number}: {ch.title}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Lively Street Playground Hopscotch Court (1 -> 2 -> 3 -> [4 stacked over 5] -> 6 Semi-Circle HOME Dome) */}
            <div
              style={{
                position: "relative",
                display: "grid",
                gridTemplateColumns: "auto 1fr 1fr 1fr 1.08fr 1.2fr",
                gap: 8,
                alignItems: "center",
                padding: "22px 18px",
                borderRadius: 24,
                background:
                  "linear-gradient(135deg, #f4f6fa 0%, #eef2f8 100%)",
                border: "2px dashed #cbd2e1",
                boxShadow: "inset 0 2px 10px rgba(15, 23, 42, 0.03)",
              }}
            >
              {/* Decorative Dashed Hop Trajectory Line Across the Court */}
              <svg
                viewBox="0 0 600 120"
                preserveAspectRatio="none"
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  pointerEvents: "none",
                  opacity: 0.45,
                }}
              >
                <path
                  d="M 45 60 Q 115 20, 175 60 T 305 60 Q 370 25, 425 40 M 305 60 Q 370 95, 425 80 M 445 60 Q 500 60, 545 60"
                  fill="none"
                  stroke="#64748b"
                  strokeWidth="2.2"
                  strokeDasharray="5 5"
                  strokeLinecap="round"
                />
              </svg>

              {/* Start Footprint Marker */}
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
                title="Hop from Stone 1 to 6!"
              >
                <div
                  style={{
                    display: "flex",
                    gap: 3,
                    padding: "6px 7px",
                    borderRadius: 12,
                    backgroundColor: "#ffffff",
                    border: "1.5px solid #0d0e11",
                    boxShadow: "0 3px 0 #0d0e11",
                  }}
                >
                  <span style={{ fontSize: 13, lineHeight: 1 }}>👟</span>
                </div>
                <span
                  style={{
                    fontSize: 9,
                    fontWeight: 800,
                    letterSpacing: "0.08em",
                    color: "#475569",
                  }}
                >
                  HOP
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
                    onClick={() => setSelectedStoneIdx(idx)}
                  />
                ) : null
              )}

              {/* Stones 4 & 5 Stacked (Double-Foot Hop) */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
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
                      onClick={() => setSelectedStoneIdx(idx)}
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
                  onClick={() => setSelectedStoneIdx(5)}
                  isApex
                />
              )}
            </div>

            {/* Compact Concept Pills Below Court for Instant Scanning */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 8,
                marginTop: 14,
              }}
            >
              {stones.map((st, idx) => {
                const isSel = selectedStoneIdx === idx;
                const isDone = progress.masteredConcepts.includes(st.id);
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setSelectedStoneIdx(idx)}
                    style={{
                      padding: "7px 13px",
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
                    Stone {idx + 1}: {st.title} {isDone ? "✓" : ""}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Selected Concept Study Card + Direct Street Game Launchers */}
          {activeConcept && (
            <div
              className="ls-card"
              style={{
                backgroundColor: "var(--ls-surface-muted)",
                border: "1px solid var(--ls-line)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 16,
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
                  <span className="ls-badge ls-badge-blue">
                    STONE {activeConcept.stoneNumber} OF {stones.length} •{" "}
                    {activeChapter.title}
                  </span>

                  <button
                    type="button"
                    onClick={() => markConceptMastered(activeConcept.id, 15)}
                    className={`ls-btn ls-btn-sm ${
                      progress.masteredConcepts.includes(activeConcept.id)
                        ? "ls-btn-secondary"
                        : "ls-btn-ghost"
                    }`}
                    style={{
                      minHeight: 30,
                      padding: "0 12px",
                      borderRadius: 999,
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
                      ? "✓ Mastered (+15 XP)"
                      : "Mark Mastered"}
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

                {/* Key Takeaway & Street Watch-Out Tip */}
                {activeConcept.keyFacts?.length > 1 && (
                  <div
                    style={{
                      padding: "12px 16px",
                      borderRadius: 16,
                      backgroundColor: "#ffffff",
                      border: "1px solid var(--ls-line)",
                      marginBottom: 10,
                      fontSize: 12.5,
                      color: "var(--ls-ink-secondary)",
                      lineHeight: 1.45,
                    }}
                  >
                    <strong style={{ color: "var(--ls-ink)" }}>
                      📌 Key takeaway:{" "}
                    </strong>
                    {activeConcept.keyFacts[1] || activeConcept.keyFacts[0]}
                  </div>
                )}

                {activeConcept.keyFacts?.[2] && (
                  <div
                    style={{
                      padding: "10px 14px",
                      borderRadius: 14,
                      backgroundColor: "var(--ls-yellow-soft)",
                      color: "var(--ls-yellow-ink)",
                      fontSize: 12.5,
                      lineHeight: 1.45,
                    }}
                  >
                    <strong>💡 Street Tip: </strong>
                    {activeConcept.keyFacts[2]}
                  </div>
                )}
              </div>

              {/* Primary Revision Action + Ask AI Aunty */}
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <Link
                    href={reviseHref}
                    className="ls-btn ls-btn-primary"
                    style={{ flex: 1, justifyContent: "space-between" }}
                  >
                    <span>Revise &ldquo;{activeConcept.title}&rdquo;</span>
                    <span aria-hidden="true">→</span>
                  </Link>

                  <Link
                    href={`/ai-screen?q=${encodeURIComponent(
                      `Explain ${activeConcept.title}`
                    )}`}
                    className="ls-btn ls-btn-pink"
                  >
                    👩‍🏫 Ask AI Aunty
                  </Link>
                </div>

                {/* Quick Direct Game Launchers for This Concept */}
                <div
                  style={{
                    paddingTop: 10,
                    borderTop: "1px solid var(--ls-line)",
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      color: "var(--ls-muted)",
                      marginRight: 4,
                    }}
                  >
                    Jump straight into a game:
                  </span>
                  {games.map((g) => (
                    <Link
                      key={g.slug}
                      href={ctaMap.gameIntro(
                        g.slug,
                        subject.slug,
                        activeConcept.id
                      )}
                      className="ls-btn ls-btn-ghost ls-btn-sm"
                      style={{
                        minHeight: 28,
                        padding: "0 10px",
                        fontSize: 11,
                        borderRadius: 999,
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
  compact = false,
  isApex = false,
  onClick,
}: {
  stoneNumber: number;
  title: string;
  selected: boolean;
  mastered: boolean;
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
        zIndex: 1,
        height: isApex ? 182 : compact ? 87 : 116,
        padding: compact ? "8px 10px" : "10px 10px",
        borderRadius: isApex ? "18px 999px 999px 18px" : 16,
        border: selected ? "2.5px solid #0d0e11" : "2px solid #0d0e11",
        backgroundColor: bgColor,
        boxShadow: selected
          ? "0 5px 0 #0d0e11"
          : "0 3px 0 rgba(13, 14, 17, 0.85)",
        transform: selected ? "translateY(-2px)" : "translateY(0)",
        color: "#0d0e11",
        cursor: "pointer",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        gap: compact ? 3 : 5,
        overflow: "hidden",
        transition:
          "transform 0.15s ease, box-shadow 0.15s ease, background-color 0.15s ease",
      }}
    >
      {/* Subtle Geometric Chalk Diagonal Lines (Inspired by Street Hopscotch Art) */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          opacity: 0.18,
        }}
      >
        <line
          x1="0"
          y1="0"
          x2="100"
          y2="100"
          stroke={palette.accent}
          strokeWidth="2"
        />
        <line
          x1="100"
          y1="0"
          x2="0"
          y2="100"
          stroke={palette.accent}
          strokeWidth="2"
        />
      </svg>

      {/* Active Hopscotch Marker / Mastered Star */}
      {selected && (
        <span
          style={{
            position: "absolute",
            top: 5,
            right: isApex ? 18 : 6,
            fontSize: 11,
            lineHeight: 1,
          }}
          title="You are standing on this stone"
        >
          👟
        </span>
      )}
      {mastered && !selected && (
        <span
          style={{
            position: "absolute",
            top: 5,
            right: isApex ? 18 : 6,
            fontSize: 11,
            fontWeight: 800,
            color: "#0f766e",
          }}
        >
          ★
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
            backgroundColor: "rgba(255,255,255,0.75)",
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

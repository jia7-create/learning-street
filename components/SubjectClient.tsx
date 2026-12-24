"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { StreetShell } from "@/components/StreetShell";
import { FigmaHouseArt } from "@/components/FigmaArt";
import { useLearning } from "@/components/LearningProvider";
import { getSubject, getSubjectById } from "@/lib/curriculum";
import { getConceptStatusDetail } from "@/lib/revision-engine";
import { ConceptStoneExperience } from "@/components/ConceptStoneExperience";
import { StreetHopscotchCourt } from "@/components/HopscotchCourt";
import { getSubjectAccentTheme } from "@/components/StreetIllustrations";
import { EditorialSectionHeader } from "@/components/EditorialPrimitives";
import {
  GeometricDivider,
  OrnamentalSectionEdge,
  SubjectPrintStamp,
} from "@/components/IndianPatterns";
import {
  ArrowRightIcon,
  BoltIcon,
  ChatIcon,
  FootstepsIcon,
} from "@/components/StreetIcons";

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
      map.set(
        c.id,
        getConceptStatusDetail(c.id, attempts, progress.masteredConcepts)
      );
    }
    return map;
  }, [allConcepts, attempts, progress.masteredConcepts]);

  const suggestedNextConcept = useMemo(() => {
    const needsPractice = allConcepts.find(
      (c) => conceptStatusMap.get(c.id)?.status === "needs_practice"
    );
    if (needsPractice) return needsPractice;
    const unrevised = allConcepts.find(
      (c) =>
        !progress.masteredConcepts.includes(c.id) &&
        conceptStatusMap.get(c.id)?.status !== "revised"
    );
    return unrevised || allConcepts[0];
  }, [allConcepts, conceptStatusMap, progress.masteredConcepts]);

  const needsPracticeCount = useMemo(
    () =>
      allConcepts.filter(
        (c) => conceptStatusMap.get(c.id)?.status === "needs_practice"
      ).length,
    [allConcepts, conceptStatusMap]
  );
  const masteredCount = useMemo(
    () =>
      allConcepts.filter(
        (c) =>
          progress.masteredConcepts.includes(c.id) ||
          conceptStatusMap.get(c.id)?.status === "revised"
      ).length,
    [allConcepts, progress.masteredConcepts, conceptStatusMap]
  );
  const masteryPct =
    allConcepts.length > 0
      ? Math.round((masteredCount / allConcepts.length) * 100)
      : 0;
  const remainingCount = Math.max(0, allConcepts.length - masteredCount);

  const stones = activeChapter.concepts;
  const accentTheme = getSubjectAccentTheme(subject.id);

  // Clamp selectedStoneIdx safely whenever chapter, subject, or course changes
  useEffect(() => {
    if (selectedStoneIdx >= stones.length && stones.length > 0) {
      setSelectedStoneIdx(0);
    }
  }, [selectedStoneIdx, stones.length]);

  const handleSelectChapter = (chIdx: number) => {
    if (chIdx === selectedChapterIdx) return;
    setResumeRequested(false);
    setRestartRequested(false);
    setSelectedChapterIdx(chIdx);
    setSelectedStoneIdx(0);
  };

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
      <StreetShell
        fullBleed
        bg="var(--ls-cream)"
        backHref="/hub"
        backLabel="Back to the Street"
      >
        <section
          className="ls-container"
          style={{ paddingBlock: "clamp(48px, 7vw, 88px)", maxWidth: 680 }}
        >
          <h1
            className="ls-h1"
            style={{ color: "var(--ls-royal)", marginTop: 0, marginBottom: 12 }}
          >
            We couldn&apos;t find &ldquo;{slug}&rdquo; on this street.
          </h1>
          <p
            className="ls-body"
            style={{ color: "var(--ls-ink-secondary)", marginBottom: 24 }}
          >
            The house address may have changed or isn&apos;t part of your Class{" "}
            {classLevel} {board} street yet.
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
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "clamp(28px, 3.8vw, 44px)",
        }}
      >
        {/* ============================================================
            1. EDGE-TO-EDGE ROYAL BLUE SUBJECT HOUSE HERO BAND
            ============================================================ */}
        <div data-ls-scroll-section className="ls-motion-hero-recede">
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
                    margin: "0 0 22px",
                    maxWidth: 620,
                    fontSize: 15,
                    lineHeight: 1.58,
                    color: "rgba(255, 248, 220, 0.9)",
                  }}
                >
                  {subject.description}
                </p>

                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    gap: 18,
                  }}
                >
                  <button
                    type="button"
                    onClick={() => {
                      if (suggestedNextConcept) {
                        subject.chapters.forEach((ch, cIdx) => {
                          const sIdx = ch.concepts.findIndex(
                            (c) => c.id === suggestedNextConcept.id
                          );
                          if (sIdx !== -1) {
                            if (cIdx !== selectedChapterIdx) {
                              setSelectedChapterIdx(cIdx);
                            }
                            handleSelectStone(sIdx);
                          }
                        });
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
                      Let&apos;s Revise!{" "}
                      {(suggestedNextConcept || activeConcept)?.title}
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
                  data-ls-reveal="art"
                  style={{
                    width: 260,
                    height: 210,
                    borderRadius: "130px 130px 24px 24px",
                    backgroundColor: "var(--ls-cream)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: 16,
                    borderBottom: `4px solid ${accentTheme.stoneCompleted}`,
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
            2. OPEN CONNECTED POWERLINE / CELL-TOWER PROGRESSION ON CREAM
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
                          ? `2.5px solid ${accentTheme.stoneCompleted}`
                          : "2.5px solid transparent",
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
                          ? `2.5px solid ${accentTheme.stoneCompleted}`
                          : "2.5px solid transparent",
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
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
                marginTop: 14,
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
                    fontSize: 12.5,
                    color: "var(--ls-muted)",
                    fontWeight: 500,
                  }}
                >
                  ({masteredCount} of {allConcepts.length} towers lit — click any
                  tower or complete a concept to light the powerline!)
                </span>
              </span>

              {subject.chapters.length > 1 && (
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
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
                  const isLit =
                    progress.masteredConcepts.includes(st.id) ||
                    conceptStatusMap.get(st.id)?.status === "revised";
                  const isSelected = selectedStoneIdx === idx;
                  const prevLit =
                    idx > 0 &&
                    (progress.masteredConcepts.includes(stones[idx - 1].id) ||
                      conceptStatusMap.get(stones[idx - 1].id)?.status ===
                        "revised");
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
                          color: isLit
                            ? "var(--ls-mint-strong)"
                            : "var(--ls-muted)",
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
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
                  borderTop: "1px solid rgba(7, 80, 170, 0.14)",
                  marginTop: 12,
                }}
              >
                {stones.map((st, idx) => {
                  const isDone =
                    progress.masteredConcepts.includes(st.id) ||
                    conceptStatusMap.get(st.id)?.status === "revised";
                  return (
                    <div
                      key={st.id}
                      onClick={() => {
                        handleSelectStone(idx);
                        setProgressTab("revised");
                      }}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          handleSelectStone(idx);
                          setProgressTab("revised");
                        }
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
                          color: isDone ? accentTheme.ink : "var(--ls-muted)",
                          marginBottom: 4,
                        }}
                      >
                        <span>STONE {idx + 1}</span>
                        <span>{isDone ? "✓ LIT" : "TO REVISE"}</span>
                      </div>
                      <strong
                        style={{
                          display: "block",
                          fontSize: 14,
                          color: "var(--ls-royal)",
                        }}
                      >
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
            3. SIGNATURE HOPSCOTCH CONCEPT COURT (LEFT) + REVISION PANE (RIGHT)
            ============================================================ */}
        <section
          data-ls-scroll-section
          className="ls-container ls-editorial-split ls-motion-section-takeover"
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1.16fr) minmax(0, 0.84fr)",
            gap: "clamp(24px, 3.5vw, 48px)",
            alignItems: "start",
          }}
        >
          {/* Left: Illustrated Street Hopscotch Courtyard */}
          <div>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
                marginBottom: 12,
              }}
            >
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 9,
                }}
              >
                <SubjectPrintStamp subjectId={subject.id} size={22} />
                <h2 className="ls-h2" style={{ fontSize: 24, marginTop: 0 }}>
                  Neighbourhood Hopscotch Court
                </h2>
              </div>

              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 12,
                  fontWeight: 800,
                  color: accentTheme.ink,
                }}
              >
                <FootstepsIcon size={14} /> Stone {selectedStoneIdx + 1} of{" "}
                {stones.length}
              </span>
            </div>

            {/* Multi-Chapter Hopscotch Court Switcher (renders whenever a course has >1 chapter/court) */}
            {subject.chapters.length > 1 && (
              <div
                role="tablist"
                aria-label="Chapter Hopscotch Courts"
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  gap: 8,
                  marginBottom: 12,
                }}
              >
                {subject.chapters.map((ch, cIdx) => {
                  const isActiveCh = cIdx === selectedChapterIdx;
                  const chDoneCount = ch.concepts.filter(
                    (c) =>
                      progress.masteredConcepts.includes(c.id) ||
                      conceptStatusMap.get(c.id)?.status === "revised"
                  ).length;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      role="tab"
                      aria-selected={isActiveCh}
                      onClick={() => handleSelectChapter(cIdx)}
                      style={{
                        padding: "5px 12px",
                        borderRadius: 999,
                        border: isActiveCh
                          ? `1.6px solid ${accentTheme.stoneEdge}`
                          : "1.2px dashed rgba(116, 93, 66, 0.45)",
                        backgroundColor: isActiveCh
                          ? accentTheme.tintBg
                          : "transparent",
                        color: isActiveCh ? accentTheme.ink : "var(--ls-muted)",
                        fontSize: 11.5,
                        fontWeight: 800,
                        cursor: "pointer",
                      }}
                    >
                      Court {ch.number}: {ch.concepts.length} Stones ({chDoneCount}/
                      {ch.concepts.length} ✓)
                    </button>
                  );
                })}
              </div>
            )}

            <StreetHopscotchCourt
              subjectId={subject.id}
              stones={stones}
              selectedStoneIdx={selectedStoneIdx}
              masteredConcepts={progress.masteredConcepts}
              conceptStatusMap={conceptStatusMap}
              suggestedNextConceptId={suggestedNextConcept?.id}
              isHopping={isHopping}
              onSelectStone={handleSelectStone}
            />

            {/* Step-by-Step Hop Controls + Coordinated Concept Stone Chips Below Court */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 10,
                marginTop: 16,
              }}
            >
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {stones.map((st, idx) => {
                  const isSel = selectedStoneIdx === idx;
                  const detail = conceptStatusMap.get(st.id);
                  const isDone =
                    progress.masteredConcepts.includes(st.id) ||
                    detail?.status === "revised";
                  const status = detail?.status || "not_explored";
                  const isSuggested =
                    suggestedNextConcept?.id === st.id && !isDone;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => handleSelectStone(idx)}
                      style={{
                        padding: "6px 12px",
                        borderRadius: 999,
                        border: isSel
                          ? "1.5px solid #1E2D4D"
                          : isDone
                            ? `1.5px solid ${accentTheme.stoneEdge}`
                            : status === "needs_practice"
                              ? "1.5px solid var(--ls-ochre)"
                              : "1px solid rgba(116, 93, 66, 0.28)",
                        backgroundColor: isSel
                          ? "#1E2D4D"
                          : isDone
                            ? accentTheme.tintBg
                            : status === "needs_practice"
                              ? "rgba(185, 139, 85, 0.16)"
                              : "#FBF8F0",
                        fontSize: 12,
                        fontWeight: 700,
                        color: isSel
                          ? "#FCF9F2"
                          : isDone
                            ? accentTheme.ink
                            : "var(--ls-ink)",
                        cursor: "pointer",
                        transition: "all 0.15s ease",
                      }}
                    >
                      {idx + 1}. {st.title}
                      {isDone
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
              data-ls-reveal="rise"
              className="ls-editorial-pane-right"
              style={{
                paddingLeft: 26,
                borderLeft: `2px solid ${accentTheme.stoneCompleted}`,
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
                    curriculumSubject.concepts.find(
                      (c) => c.id === activeConcept.id
                    ) ||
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
            </div>
          )}
        </section>
      </div>
    </StreetShell>
  );
}

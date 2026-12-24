"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { StreetShell } from "@/components/StreetShell";
import {
  FigmaHouseArt,
  FigmaSubjectMotifBadge,
} from "@/components/FigmaArt";
import {
  MiniSubjectHopscotchStrip,
  ProgressHeroHopscotchArt,
} from "@/components/HopscotchCourt";
import { getSubjectAccentTheme } from "@/components/StreetIllustrations";
import { useLearning } from "@/components/LearningProvider";
import { getSubjectsForClass } from "@/lib/curriculum";
import {
  computeRevisionRecommendation,
  readStoneSession,
  type StoneSession,
} from "@/lib/revision-engine";
import { readStudySession, type StudySession } from "@/lib/study-session";
import { EditorialSectionHeader } from "@/components/EditorialPrimitives";
import {
  GeometricDivider,
  OrganicBlockStamp,
  OrnamentalSectionEdge,
  PixelWeaveBorder,
  SubjectPrintStamp,
} from "@/components/IndianPatterns";
import { ArrowRightIcon, BoltIcon, EditorialStar } from "@/components/StreetIcons";

const HOUSE_SPOT_CLASSES: Record<string, string> = {
  biology: "ls-house-spot-biology",
  maths: "ls-house-spot-maths",
  english: "ls-house-spot-english",
  history: "ls-house-spot-history",
};

export default function Progress() {
  const { learner, attempts, progress, ready } = useLearning();
  const [activeStudySession, setActiveStudySession] =
    useState<StudySession | null>(null);
  const [activeStoneSession, setActiveStoneSession] =
    useState<StoneSession | null>(null);

  useEffect(() => {
    setActiveStudySession(readStudySession());
    setActiveStoneSession(readStoneSession());
  }, [ready, attempts.length]);
  const classLevel = learner?.classLevel || Number(learner?.grade) || 6;
  const board = learner?.board || "CBSE";
  const allSubjects = useMemo(
    () => getSubjectsForClass(classLevel, board),
    [classLevel, board]
  );

  const enrolledIds = useMemo(() => {
    if (learner?.enrolledSubjects?.length) return learner.enrolledSubjects;
    return ["maths", "biology", "english"];
  }, [learner]);

  const enrolledSubjects = useMemo(
    () => allSubjects.filter((s) => enrolledIds.includes(s.id)),
    [allSubjects, enrolledIds]
  );

  const totalConcepts = enrolledSubjects.reduce(
    (acc, s) => acc + s.chapters.reduce((a, ch) => a + ch.concepts.length, 0),
    0
  );
  const masteredCount = enrolledSubjects.reduce(
    (acc, s) =>
      acc +
      s.chapters.reduce(
        (a, ch) =>
          a +
          ch.concepts.filter((c) => progress.masteredConcepts.includes(c.id))
            .length,
        0
      ),
    0
  );
  const hasHistory =
    attempts.length > 0 ||
    progress.masteredConcepts.length > 0 ||
    progress.totalQuestions > 0;
  const overallMasteryPct =
    totalConcepts > 0 ? Math.round((masteredCount / totalConcepts) * 100) : 0;
  const overallAccuracy =
    progress.totalQuestions > 0
      ? `${Math.round((progress.correctAnswers / progress.totalQuestions) * 100)}%`
      : "—";

  const recommendation = useMemo(
    () =>
      computeRevisionRecommendation({
        subjects: allSubjects,
        enrolledIds,
        attempts,
        manualMastered: progress.masteredConcepts,
        studySession: activeStudySession,
        stoneSession: activeStoneSession,
      }),
    [
      allSubjects,
      enrolledIds,
      attempts,
      progress.masteredConcepts,
      activeStudySession,
      activeStoneSession,
    ]
  );

  // SECTION 3 — WHAT NEXT? (keeps fallback compatibility)
  const whatNext = useMemo(() => {
    for (const s of enrolledSubjects) {
      for (const ch of s.chapters) {
        for (const c of ch.concepts) {
          if (!progress.masteredConcepts.includes(c.id)) {
            return { subject: s, chapter: ch, concept: c, allDone: false };
          }
        }
      }
    }
    const fallback = enrolledSubjects[0] || allSubjects[0];
    return {
      subject: fallback,
      chapter: fallback.chapters[0],
      concept: fallback.chapters[0].concepts[0],
      allDone: true,
    };
  }, [enrolledSubjects, allSubjects, progress.masteredConcepts]);

  if (!ready) {
    return (
      <StreetShell fullBleed bg="var(--ls-cream)" backHref="/hub" backLabel="Back to the Street">
        <div className="ls-container" style={{ padding: "48px 0", fontSize: 15, color: "#666" }}>
          Loading your street progress…
        </div>
      </StreetShell>
    );
  }

  return (
    <StreetShell fullBleed bg="var(--ls-cream)" backHref="/hub" backLabel="Back to the Street">
      <div style={{ display: "flex", flexDirection: "column", gap: "clamp(36px, 4.8vw, 56px)" }}>
        {/* ============================================================
            SECTION 1 — FULL-BLEED ROYAL BLUE NEIGHBOURHOOD PROGRESS HERO
            ============================================================ */}
        <div data-ls-scroll-section className="ls-motion-hero-recede">
          <section
            className="ls-band-royal-spread"
            style={{ padding: "clamp(32px, 4.2vw, 52px) 0" }}
          >
          <div
            className="ls-container ls-hero-split"
            style={{
              display: "grid",
              gridTemplateColumns: "minmax(0, 1.32fr) minmax(240px, 0.68fr)",
              gap: "clamp(24px, 4vw, 52px)",
              alignItems: "center",
            }}
          >
            <div>
              <h1
                className="ls-h1"
                style={{
                  color: "var(--ls-cream)",
                  marginTop: 0,
                  marginBottom: 10,
                }}
              >
                {hasHistory
                  ? `${overallMasteryPct}% Overall Mastery (${masteredCount} of ${totalConcepts} Stones)`
                  : "Your revision journey starts here."}
              </h1>

              <p
                style={{
                  margin: "0 0 24px",
                  color: "rgba(255, 248, 220, 0.88)",
                  maxWidth: 620,
                  fontSize: 15,
                  lineHeight: 1.55,
                }}
              >
                {hasHistory ? (
                  <>
                    <strong style={{ color: "var(--ls-cream)" }}>
                      What this number means:
                    </strong>{" "}
                    You&apos;ve revised {masteredCount} of {totalConcepts} Class{" "}
                    {classLevel} {board} concept stones. {recommendation.reason}
                  </>
                ) : (
                  <>
                    Step inside any Subject House to revise your first concept stone.
                    Your accuracy, XP, and hopscotch stones appear here once you complete your first quick check.
                  </>
                )}
              </p>

              {/* Empty state CTAs OR 4 Open Editorial Metrics */}
              {!hasHistory ? (
                <div style={{ display: "flex", flexWrap: "wrap", gap: 14, alignItems: "center" }}>
                  <Link
                    href={recommendation.href}
                    className="ls-btn"
                    style={{
                      backgroundColor: "var(--ls-cream)",
                      color: "var(--ls-royal)",
                      borderColor: "var(--ls-cream)",
                    }}
                  >
                    <span>Start revising ({recommendation.subject.houseName})</span>
                    <ArrowRightIcon size={15} />
                  </Link>
                  <Link
                    href="/subjects"
                    style={{
                      color: "var(--ls-cream)",
                      fontSize: 14,
                      fontWeight: 700,
                      textDecoration: "none",
                    }}
                  >
                    Choose a subject
                  </Link>
                  <Link
                    href="/hub"
                    style={{
                      color: "rgba(246, 244, 236, 0.88)",
                      fontSize: 14,
                      fontWeight: 600,
                      textDecoration: "none",
                    }}
                  >
                    Explore the street
                  </Link>
                </div>
              ) : (
              <div
                className="ls-metric-4"
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
                  borderTop: "1px solid rgba(255, 248, 220, 0.28)",
                  paddingTop: 16,
                }}
              >
                <div style={{ paddingRight: 12, borderRight: "1px solid rgba(255, 248, 220, 0.2)" }}>
                  <span className="ls-ed-kicker" style={{ fontSize: 10, color: "rgba(255, 248, 220, 0.72)" }}>
                    TOTAL XP
                  </span>
                  <strong
                    style={{
                      display: "block",
                      fontFamily: "var(--ls-font-display)",
                      fontSize: 26,
                      color: "var(--ls-cream)",
                      marginTop: 4,
                    }}
                  >
                    {progress.xp} XP
                  </strong>
                </div>

                <div style={{ padding: "0 14px", borderRight: "1px solid rgba(255, 248, 220, 0.2)" }}>
                  <span className="ls-ed-kicker" style={{ fontSize: 10, color: "rgba(255, 248, 220, 0.72)" }}>
                    STREET STREAK
                  </span>
                  <strong
                    style={{
                      display: "block",
                      fontFamily: "var(--ls-font-display)",
                      fontSize: 26,
                      color: "var(--ls-cream)",
                      marginTop: 4,
                    }}
                  >
                    {progress.streak} {progress.streak === 1 ? "day" : "days"}
                  </strong>
                </div>

                <div style={{ padding: "0 14px", borderRight: "1px solid rgba(255, 248, 220, 0.2)" }}>
                  <span className="ls-ed-kicker" style={{ fontSize: 10, color: "rgba(255, 248, 220, 0.72)" }}>
                    ACCURACY ({progress.correctAnswers}/{progress.totalQuestions})
                  </span>
                  <strong
                    style={{
                      display: "block",
                      fontFamily: "var(--ls-font-display)",
                      fontSize: 26,
                      color: "var(--ls-cream)",
                      marginTop: 4,
                    }}
                  >
                    {overallAccuracy}
                  </strong>
                </div>

                <div style={{ paddingLeft: 14 }}>
                  <span className="ls-ed-kicker" style={{ fontSize: 10, color: "rgba(255, 248, 220, 0.72)" }}>
                    STONES LIT
                  </span>
                  <strong
                    style={{
                      display: "block",
                      fontFamily: "var(--ls-font-display)",
                      fontSize: 26,
                      color: "var(--ls-cream)",
                      marginTop: 4,
                    }}
                  >
                    {masteredCount} / {totalConcepts}
                  </strong>
                </div>
              </div>
              )}
            </div>

            {/* Right: Signature Neighbourhood Hopscotch Artwork in Cream Arch */}
            <div style={{ display: "flex", justifyContent: "center" }}>
              <div
                data-ls-reveal="art"
                style={{
                  width: 268,
                  height: 212,
                  borderRadius: "134px 134px 26px 26px",
                  backgroundColor: "var(--ls-cream)",
                  padding: "10px 12px 6px",
                  overflow: "hidden",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <ProgressHeroHopscotchArt />
              </div>
            </div>
          </div>
          </section>
          <OrnamentalSectionEdge variant="scallop-stamp" />
        </div>

        {/* ============================================================
            BOTTOM SPREAD ON CREAM: SUBJECT PROGRESS + WHAT NEXT
            ============================================================ */}
        <section
          data-ls-scroll-section
          className="ls-container ls-editorial-split ls-motion-section-takeover"
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1.32fr) minmax(0, 0.68fr)",
            gap: "clamp(28px, 4vw, 48px)",
            alignItems: "start",
          }}
        >
          {/* SECTION 2 — OPEN SUBJECT HOUSE PROGRESS COLUMNS */}
          <div>
            <div style={{ marginBottom: 18 }}>
              <EditorialSectionHeader
                numeral="02"
                kicker="House-By-House Mastery"
                title="Subject Progress"
              />
            </div>

            <PixelWeaveBorder opacity={0.4} style={{ marginBottom: 4 }} />
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              }}
            >
              {enrolledSubjects.map((s, idx) => {
                const concepts = s.chapters.flatMap((ch) => ch.concepts);
                const done = concepts.filter((c) =>
                  progress.masteredConcepts.includes(c.id)
                ).length;
                const pct =
                  concepts.length > 0
                    ? Math.round((done / concepts.length) * 100)
                    : 0;
                const nextConcept =
                  concepts.find(
                    (c) => !progress.masteredConcepts.includes(c.id)
                  ) || concepts[0];
                const spotClass =
                  HOUSE_SPOT_CLASSES[s.id] || "ls-house-spot-maths";

                return (
                  <div
                    key={s.id}
                    className={`ls-house-spot ${spotClass}`}
                    style={{ cursor: "default", padding: "22px 18px" }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 6,
                        marginBottom: 8,
                      }}
                    >
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 6,
                          fontFamily: "var(--ls-font-display)",
                          fontSize: 20,
                          color: "rgba(7, 80, 170, 0.35)",
                        }}
                      >
                        <span>{String(idx + 1).padStart(2, "0")}</span>
                        <SubjectPrintStamp subjectId={s.id} size={17} />
                      </span>
                      <FigmaSubjectMotifBadge subjectId={s.id} />
                    </div>

                    <Link
                      href={`/subjects/${s.slug}`}
                      style={{
                        height: 125,
                        display: "block",
                        textDecoration: "none",
                        margin: "6px 0 10px",
                      }}
                    >
                      <FigmaHouseArt subjectId={s.id} />
                    </Link>

                    <div>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "baseline",
                          marginBottom: 6,
                        }}
                      >
                        <strong className="ls-h3" style={{ fontSize: 19 }}>
                          {s.houseName}
                        </strong>
                        <span
                          style={{
                            fontSize: 12,
                            fontWeight: 800,
                            color: getSubjectAccentTheme(s.id).ink,
                          }}
                        >
                          {pct}%
                        </span>
                      </div>

                      <MiniSubjectHopscotchStrip
                        subjectId={s.id}
                        subjectSlug={s.slug}
                        concepts={concepts}
                        masteredConcepts={progress.masteredConcepts}
                        nextConceptId={nextConcept?.id}
                      />

                      <span
                        style={{
                          display: "block",
                          fontSize: 12,
                          color: "var(--ls-ink-secondary)",
                          marginBottom: 12,
                          lineHeight: 1.45,
                        }}
                      >
                        {done} of {concepts.length} hopscotch stones completed •{" "}
                        <strong style={{ color: "var(--ls-ink)" }}>
                          Up next: {nextConcept?.title}
                        </strong>
                      </span>

                      <Link
                        href={`/saa-boo-three?subject=${s.slug}&concept=${nextConcept?.id}&from=/progress`}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          width: "100%",
                          paddingTop: 10,
                          borderTop: "1px solid rgba(7, 80, 170, 0.14)",
                          fontSize: 13,
                          fontWeight: 800,
                          color: "var(--ls-royal)",
                          textDecoration: "none",
                        }}
                      >
                        <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                          <BoltIcon size={12} /> Revise {nextConcept?.title}
                        </span>
                        <ArrowRightIcon size={14} />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* SECTION 3 — AT-A-GLANCE RADIAL SUBJECT PROGRESS INFOGRAPHIC */}
          <div
            data-ls-reveal="art"
            className="ls-editorial-pane-right"
            style={{
              paddingLeft: 24,
              borderLeft: "1.5px solid rgba(7, 80, 170, 0.22)",
              display: "flex",
              flexDirection: "column",
              gap: 14,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 10,
              }}
            >
              <div>
                <span className="ls-ed-kicker" style={{ fontSize: 10, color: "var(--ls-royal)" }}>
                  AT-A-GLANCE MASTERY
                </span>
                <h2 className="ls-h2" style={{ fontSize: 23, marginTop: 2, marginBottom: 0 }}>
                  All Subjects Radial View
                </h2>
              </div>
              <OrganicBlockStamp size={36} opacity={0.22} />
            </div>

            <SubjectRadialPetalChart
              subjects={enrolledSubjects}
              masteredConcepts={progress.masteredConcepts}
            />
          </div>
        </section>

        {/* ============================================================
            SECTION 4 — WHAT NEXT & RECENT ACTIVITY (MOVED BELOW)
            ============================================================ */}
        <section data-ls-reveal="rise" className="ls-container">
          <GeometricDivider />
          <div
            className="ls-editorial-split"
            style={{
              marginTop: 28,
              display: "grid",
              gridTemplateColumns:
                progress.recentActivity.length > 0
                  ? "minmax(0, 1.1fr) minmax(0, 0.9fr)"
                  : "minmax(0, 1fr)",
              gap: "clamp(24px, 4vw, 48px)",
              alignItems: "start",
            }}
          >
            <div>
              <span className="ls-ed-kicker" style={{ fontSize: 10, color: "var(--ls-royal)" }}>
                RECOMMENDED NEXT STEP
              </span>
              <h2 className="ls-h2" style={{ fontSize: 24, marginTop: 4, marginBottom: 8 }}>
                What Next? — {recommendation.headline}
              </h2>
              <p className="ls-body" style={{ fontSize: 14, marginBottom: 18, maxWidth: 560 }}>
                {recommendation.reason}
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 16 }}>
                <Link href={recommendation.href} className="ls-btn ls-btn-primary">
                  <span>
                    {recommendation.ctaLabel} — {recommendation.concept.title}
                  </span>
                  <ArrowRightIcon size={15} />
                </Link>

                <Link
                  href={recommendation.secondaryHref}
                  style={{
                    fontSize: 13.5,
                    fontWeight: 700,
                    color: "var(--ls-royal)",
                    textDecoration: "none",
                  }}
                >
                  {recommendation.secondaryLabel} →
                </Link>

                {whatNext.allDone && (
                  <Link
                    href="/hub"
                    style={{
                      fontSize: 13,
                      fontWeight: 600,
                      color: "var(--ls-ink-secondary)",
                      textDecoration: "none",
                    }}
                  >
                    Back to the Street
                  </Link>
                )}
              </div>
            </div>

            {progress.recentActivity.length > 0 && (
              <div
                className="ls-editorial-pane-right"
                style={{
                  paddingLeft: 24,
                  borderLeft: "1.5px solid rgba(7, 80, 170, 0.22)",
                }}
              >
                <span className="ls-ed-kicker" style={{ fontSize: 10, color: "var(--ls-muted)" }}>
                  RECENT ACTIVITY
                </span>
                <div style={{ display: "flex", flexDirection: "column", marginTop: 6 }}>
                  {progress.recentActivity.slice(0, 4).map((act) => (
                    <div
                      key={act.id}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "9px 0",
                        borderBottom: "1px solid rgba(7, 80, 170, 0.12)",
                        fontSize: 13,
                        color: "var(--ls-ink)",
                      }}
                    >
                      <span style={{ fontWeight: 600 }}>{act.title}</span>
                      <span
                        style={{
                          fontWeight: 800,
                          color: act.score.includes("✓")
                            ? "var(--ls-mint-strong)"
                            : "var(--ls-pink-deep)",
                        }}
                      >
                        {act.score}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </StreetShell>
  );
}

function getPetalPalette(subjectId: string, subjectName: string) {
  const theme = getSubjectAccentTheme(subjectId);
  const shortLabel =
    subjectId === "computer-science"
      ? "Computing"
      : subjectId === "economics"
        ? "Economics"
        : subjectId === "maths"
          ? "Maths"
          : subjectId === "biology"
            ? "Biology"
            : subjectId === "history"
              ? "History"
              : subjectName;
  return {
    track: theme.tintBg,
    fill: theme.stoneCompleted,
    textDark: theme.ink,
    textLight: "#FDFCF8",
    short: shortLabel,
  };
}

function buildRoundedPetalPath(
  cx: number,
  cy: number,
  rInner: number,
  rOuter: number,
  startDeg: number,
  endDeg: number,
  cornerR: number = 14
) {
  const rad = (deg: number) => ((deg - 90) * Math.PI) / 180;
  const pt = (r: number, deg: number) => {
    const a = rad(deg);
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  };

  const cr = Math.min(cornerR, (rOuter - rInner) * 0.35);
  const dAngOuter = (cr / rOuter) * (180 / Math.PI);
  const dAngInner = (cr / Math.max(rInner, 16)) * (180 / Math.PI);

  const [iStartX, iStartY] = pt(rInner, startDeg + dAngInner);
  const [iLeftX, iLeftY] = pt(rInner + cr, startDeg);
  const [oLeftX, oLeftY] = pt(rOuter - cr, startDeg);
  const [oStartX, oStartY] = pt(rOuter, startDeg + dAngOuter);

  const [oEndX, oEndY] = pt(rOuter, endDeg - dAngOuter);
  const [oRightX, oRightY] = pt(rOuter - cr, endDeg);
  const [iRightX, iRightY] = pt(rInner + cr, endDeg);
  const [iEndX, iEndY] = pt(rInner, endDeg - dAngInner);

  const [cOLX, cOLY] = pt(rOuter, startDeg);
  const [cORX, cORY] = pt(rOuter, endDeg);
  const [cIRX, cIRY] = pt(rInner, endDeg);
  const [cILX, cILY] = pt(rInner, startDeg);

  return [
    `M ${iLeftX.toFixed(2)} ${iLeftY.toFixed(2)}`,
    `L ${oLeftX.toFixed(2)} ${oLeftY.toFixed(2)}`,
    `Q ${cOLX.toFixed(2)} ${cOLY.toFixed(2)} ${oStartX.toFixed(2)} ${oStartY.toFixed(2)}`,
    `A ${rOuter} ${rOuter} 0 0 1 ${oEndX.toFixed(2)} ${oEndY.toFixed(2)}`,
    `Q ${cORX.toFixed(2)} ${cORY.toFixed(2)} ${oRightX.toFixed(2)} ${oRightY.toFixed(2)}`,
    `L ${iRightX.toFixed(2)} ${iRightY.toFixed(2)}`,
    `Q ${cIRX.toFixed(2)} ${cIRY.toFixed(2)} ${iEndX.toFixed(2)} ${iEndY.toFixed(2)}`,
    `A ${rInner} ${rInner} 0 0 0 ${iStartX.toFixed(2)} ${iStartY.toFixed(2)}`,
    `Q ${cILX.toFixed(2)} ${cILY.toFixed(2)} ${iLeftX.toFixed(2)} ${iLeftY.toFixed(2)}`,
    "Z",
  ].join(" ");
}

function SubjectRadialPetalChart({
  subjects,
  masteredConcepts,
}: {
  subjects: ReturnType<typeof getSubjectsForClass>;
  masteredConcepts: string[];
}) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const cx = 170;
  const cy = 170;
  const rInner = 24;
  const rMax = 148;
  const n = Math.max(1, subjects.length);
  const gapDeg = n >= 6 ? 5 : 7;
  const sectorDeg = 360 / n;

  const activeSubject = subjects.find((s) => s.id === hoveredId) || null;
  const activeConcepts = activeSubject
    ? activeSubject.chapters.flatMap((ch) => ch.concepts)
    : [];
  const activeDone = activeSubject
    ? Math.min(
        activeConcepts.length,
        activeConcepts.filter((c) => masteredConcepts.includes(c.id)).length
      )
    : 0;
  const activePct =
    activeConcepts.length > 0
      ? Math.min(100, Math.round((activeDone / activeConcepts.length) * 100))
      : 0;

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
      <div style={{ width: "100%", maxWidth: 340 }}>
        <svg
          viewBox="0 0 340 340"
          style={{ width: "100%", height: "auto", display: "block", overflow: "visible" }}
          role="img"
          aria-label="Radial segmented mastery infographic across Biology, Mathematics, English, and History"
        >
          {subjects.map((s, idx) => {
            const concepts = s.chapters.flatMap((ch) => ch.concepts);
            const done = Math.min(
              concepts.length,
              concepts.filter((c) => masteredConcepts.includes(c.id)).length
            );
            const total = concepts.length;
            const ratio = total > 0 ? Math.min(1, done / total) : 0;
            const pct = Math.min(100, Math.round(ratio * 100));
            const palette = getPetalPalette(s.id, s.name);
            const isHovered = hoveredId === s.id;

            const startDeg = idx * sectorDeg + gapDeg / 2;
            const endDeg = (idx + 1) * sectorDeg - gapDeg / 2;
            const midDeg = (startDeg + endDeg) / 2;
            const midRad = ((midDeg - 90) * Math.PI) / 180;

            const rFill =
              done === 0
                ? 0
                : rInner + 26 + (rMax - rInner - 26) * Math.max(0.18, ratio);

            const labelR = 92;
            const lx = cx + labelR * Math.cos(midRad);
            const ly = cy + labelR * Math.sin(midRad);
            const useLightText = pct >= 48;

            return (
              <Link key={s.id} href={`/subjects/${s.slug}`}>
                <g
                  onMouseEnter={() => setHoveredId(s.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  style={{
                    cursor: "pointer",
                    transformOrigin: `${cx}px ${cy}px`,
                    transform: isHovered ? "scale(1.03)" : "scale(1)",
                    transition: "transform 0.2s cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                >
                  {/* Lighter tonal outer petal for incomplete capacity */}
                  <path
                    d={buildRoundedPetalPath(cx, cy, rInner, rMax, startDeg, endDeg, 16)}
                    fill={palette.track}
                    stroke={isHovered ? palette.fill : "rgba(37, 45, 53, 0.08)"}
                    strokeWidth={isHovered ? 1.8 : 1}
                  />
                  {/* Richer muted inner petal scaled by actual mastery */}
                  {rFill > 0 && (
                    <path
                      d={buildRoundedPetalPath(cx, cy, rInner, rFill, startDeg, endDeg, 14)}
                      fill={palette.fill}
                      style={{ transition: "all 0.35s ease" }}
                    />
                  )}
                  <text
                    x={lx}
                    y={ly - 4}
                    textAnchor="middle"
                    fontSize="17"
                    fontWeight="800"
                    fill={useLightText ? palette.textLight : palette.textDark}
                    fontFamily="var(--ls-font-display)"
                  >
                    {pct}%
                  </text>
                  <text
                    x={lx}
                    y={ly + 13}
                    textAnchor="middle"
                    fontSize="10.5"
                    fontWeight="700"
                    fill={useLightText ? "rgba(253, 252, 248, 0.92)" : palette.textDark}
                  >
                    {palette.short}
                  </text>
                </g>
              </Link>
            );
          })}
        </svg>
      </div>

      <div
        style={{
          fontSize: 12.5,
          fontWeight: 600,
          color: activeSubject ? "var(--ls-royal)" : "var(--ls-ink-secondary)",
          textAlign: "center",
          minHeight: 20,
        }}
      >
        {activeSubject
          ? `${activeSubject.houseName}: ${activeDone} of ${activeConcepts.length} concepts (${activePct}%) — Click to enter`
          : "Tap any subject petal to open its house"}
      </div>
    </div>
  );
}

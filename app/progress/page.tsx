"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { StreetShell } from "@/components/StreetShell";
import {
  FigmaSnakeLadderArt,
  FigmaHouseArt,
  FigmaSubjectMotifBadge,
} from "@/components/FigmaArt";
import { useLearning } from "@/components/LearningProvider";
import { getSubjectsForClass } from "@/lib/curriculum";
import { EditorialSectionHeader } from "@/components/EditorialPrimitives";
import { ArrowRightIcon, BoltIcon, EditorialStar } from "@/components/StreetIcons";

const HOUSE_SPOT_CLASSES: Record<string, string> = {
  biology: "ls-house-spot-biology",
  maths: "ls-house-spot-maths",
  english: "ls-house-spot-english",
  history: "ls-house-spot-history",
};

export default function Progress() {
  const { learner, progress } = useLearning();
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
  const overallMasteryPct =
    totalConcepts > 0 ? Math.round((masteredCount / totalConcepts) * 100) : 0;
  const overallAccuracy =
    progress.totalQuestions > 0
      ? Math.round((progress.correctAnswers / progress.totalQuestions) * 100)
      : 100;

  // SECTION 3 — WHAT NEXT?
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

  return (
    <StreetShell fullBleed bg="var(--ls-cream)" backHref="/hub" backLabel="Back to Study Street">
      <div style={{ display: "flex", flexDirection: "column", gap: "clamp(36px, 4.8vw, 56px)" }}>
        {/* ============================================================
            SECTION 1 — FULL-BLEED ROYAL BLUE NEIGHBOURHOOD PROGRESS HERO
            ============================================================ */}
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
              <span
                className="ls-ed-kicker"
                style={{ color: "rgba(255, 248, 220, 0.9)", marginBottom: 10 }}
              >
                <EditorialStar size={11} /> {(learner?.name || "JIA ARUN").toUpperCase()}&apos;S LEARNING
                PROGRESS • CLASS {classLevel} •{" "}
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
                  marginBottom: 10,
                }}
              >
                {overallMasteryPct}% Overall Mastery ({masteredCount} of{" "}
                {totalConcepts} Stones)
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
                <strong style={{ color: "var(--ls-cream)" }}>
                  What this number means:
                </strong>{" "}
                You&apos;ve lit up {masteredCount} of {totalConcepts} Class{" "}
                {classLevel} {board} hopscotch stones.{" "}
                {whatNext.allDone
                  ? "All current stones are complete—play a Hard round to lock in retention!"
                  : `Your immediate next step is "${whatNext.concept.title}" in ${whatNext.subject.houseName}.`}
              </p>

              {/* 4 Open Editorial Metrics Separated Only by Thin Hairline Rules */}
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
                    {progress.streak} days
                  </strong>
                </div>

                <div style={{ padding: "0 14px", borderRight: "1px solid rgba(255, 248, 220, 0.2)" }}>
                  <span className="ls-ed-kicker" style={{ fontSize: 10, color: "rgba(255, 248, 220, 0.72)" }}>
                    ACCURACY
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
                    {overallAccuracy}%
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
            </div>

            {/* Right: Snake & Ladder Artwork in Cream Arch */}
            <div style={{ display: "flex", justifyContent: "center" }}>
              <div
                style={{
                  width: 260,
                  height: 205,
                  borderRadius: "130px 130px 24px 24px",
                  backgroundColor: "var(--ls-cream)",
                  padding: 16,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <FigmaSnakeLadderArt />
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            BOTTOM SPREAD ON CREAM: SUBJECT PROGRESS + WHAT NEXT
            ============================================================ */}
        <section
          className="ls-container ls-editorial-split"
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

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                borderTop: "1.5px solid rgba(7, 80, 170, 0.22)",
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
                          fontFamily: "var(--ls-font-display)",
                          fontSize: 20,
                          color: "rgba(7, 80, 170, 0.35)",
                        }}
                      >
                        0{idx + 1}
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
                        <span style={{ fontSize: 12, fontWeight: 800, color: "var(--ls-royal)" }}>
                          {pct}%
                        </span>
                      </div>

                      <div
                        style={{
                          height: 3,
                          backgroundColor: "rgba(7, 80, 170, 0.14)",
                          overflow: "hidden",
                          marginBottom: 10,
                        }}
                      >
                        <div
                          style={{
                            width: `${Math.max(pct, 4)}%`,
                            height: "100%",
                            backgroundColor: "var(--ls-royal)",
                          }}
                        />
                      </div>

                      <span
                        style={{
                          display: "block",
                          fontSize: 12,
                          color: "var(--ls-ink-secondary)",
                          marginBottom: 12,
                          lineHeight: 1.45,
                        }}
                      >
                        {done} of {concepts.length} stones lit •{" "}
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

          {/* SECTION 3 — OPEN EDITORIAL WHAT NEXT & HISTORY COLUMN */}
          <div
            className="ls-editorial-pane-right"
            style={{
              paddingLeft: 24,
              borderLeft: "1.5px solid rgba(7, 80, 170, 0.22)",
              display: "flex",
              flexDirection: "column",
              gap: 18,
            }}
          >
            <div>
              <span className="ls-ed-kicker">RECOMMENDED NEXT STEP</span>
              <h2 className="ls-h2" style={{ fontSize: 24, marginTop: 4 }}>
                What Next?
              </h2>
            </div>

            <div>
              <span className="ls-ed-kicker" style={{ color: "var(--ls-mint-strong)", marginBottom: 6 }}>
                <EditorialStar size={11} /> CONTINUE LEARNING
              </span>

              <h3 className="ls-h3" style={{ fontSize: 21, marginBottom: 6 }}>
                {whatNext.subject.name} — {whatNext.concept.title}
              </h3>

              <p className="ls-body" style={{ fontSize: 13.5, marginBottom: 16 }}>
                {whatNext.allDone
                  ? "You have mastered every stone in this house! Play a quick round to keep your streak strong."
                  : `Next unmastered hopscotch stone in ${whatNext.subject.houseName} (${whatNext.chapter.title}).`}
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <Link
                  href={`/saa-boo-three?subject=${whatNext.subject.slug}&concept=${whatNext.concept.id}&from=/progress`}
                  className="ls-btn ls-btn-primary"
                  style={{ width: "100%", justifyContent: "space-between" }}
                >
                  <span>Continue Revision ({whatNext.concept.title})</span>
                  <ArrowRightIcon size={15} />
                </Link>

                <Link
                  href={`/subjects/${whatNext.subject.slug}?concept=${whatNext.concept.id}`}
                  style={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: "var(--ls-royal)",
                    textDecoration: "underline",
                    paddingTop: 4,
                  }}
                >
                  Open in {whatNext.subject.houseName} →
                </Link>
              </div>
            </div>

            {progress.recentActivity.length > 0 && (
              <div
                style={{
                  paddingTop: 16,
                  borderTop: "1px solid rgba(7, 80, 170, 0.16)",
                }}
              >
                <span
                  className="ls-ed-kicker"
                  style={{ fontSize: 10, marginBottom: 10, display: "block" }}
                >
                  RECENT STREET GAME &amp; SESSION HISTORY
                </span>
                <div style={{ display: "flex", flexDirection: "column" }}>
                  {progress.recentActivity.slice(0, 4).map((act) => (
                    <div
                      key={act.id}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "9px 0",
                        borderBottom: "1px solid rgba(7, 80, 170, 0.12)",
                        fontSize: 12.5,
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

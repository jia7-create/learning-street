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
    <StreetShell bg="#ffffff" backHref="/hub" backLabel="Back to Study Street">
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        {/* ============================================================
            SECTION 1 — OVERALL NEIGHBOURHOOD PROGRESS BANNER
            (Figma Periwinkle Banner + Snake & Ladder Street Illustration)
            ============================================================ */}
        <section
          style={{
            display: "grid",
            gridTemplateColumns: "1.28fr 0.72fr",
            gap: 26,
            alignItems: "center",
            padding: "26px 30px",
            borderRadius: 28,
            backgroundColor: "var(--ls-blue)",
          }}
        >
          <div>
            <span className="ls-badge ls-badge-mint" style={{ marginBottom: 10 }}>
              ✦ {(learner?.name || "JIA ARUN").toUpperCase()}&apos;S LEARNING
              PROGRESS • CLASS {classLevel} •{" "}
              {board === "ICSE"
                ? classLevel >= 11
                  ? "ISC (CISCE)"
                  : "ICSE (CISCE)"
                : "CBSE (NCERT)"}
            </span>

            <h1 className="ls-h1" style={{ marginBottom: 8 }}>
              {overallMasteryPct}% Overall Mastery ({masteredCount} of{" "}
              {totalConcepts} Stones)
            </h1>

            <p
              className="ls-body"
              style={{
                marginBottom: 18,
                color: "var(--ls-ink-secondary)",
                maxWidth: 620,
                fontSize: 14.5,
              }}
            >
              <strong style={{ color: "var(--ls-ink)" }}>
                What this number means:
              </strong>{" "}
              You&apos;ve lit up {masteredCount} of {totalConcepts} Class{" "}
              {classLevel} {board} hopscotch stones.{" "}
              {whatNext.allDone
                ? "All current stones are complete—play a Hard round to lock in retention!"
                : `Your immediate next step is "${whatNext.concept.title}" in ${whatNext.subject.houseName}.`}
            </p>

            {/* 4 Key Progress Metrics */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
                gap: 12,
              }}
            >
              <div
                style={{
                  padding: "12px 16px",
                  borderRadius: 16,
                  backgroundColor: "rgba(255, 255, 255, 0.92)",
                  boxShadow: "var(--ls-shadow-xs)",
                }}
              >
                <span className="ls-eyebrow" style={{ fontSize: 10 }}>
                  TOTAL XP
                </span>
                <strong
                  style={{
                    display: "block",
                    fontSize: 21,
                    fontWeight: 800,
                    color: "var(--ls-ink)",
                    marginTop: 4,
                  }}
                >
                  {progress.xp} XP
                </strong>
              </div>

              <div
                style={{
                  padding: "12px 16px",
                  borderRadius: 16,
                  backgroundColor: "rgba(255, 255, 255, 0.92)",
                  boxShadow: "var(--ls-shadow-xs)",
                }}
              >
                <span className="ls-eyebrow" style={{ fontSize: 10 }}>
                  STREET STREAK
                </span>
                <strong
                  style={{
                    display: "block",
                    fontSize: 21,
                    fontWeight: 800,
                    color: "var(--ls-ink)",
                    marginTop: 4,
                  }}
                >
                  {progress.streak} days
                </strong>
              </div>

              <div
                style={{
                  padding: "12px 16px",
                  borderRadius: 16,
                  backgroundColor: "rgba(255, 255, 255, 0.92)",
                  boxShadow: "var(--ls-shadow-xs)",
                }}
              >
                <span className="ls-eyebrow" style={{ fontSize: 10 }}>
                  ACCURACY
                </span>
                <strong
                  style={{
                    display: "block",
                    fontSize: 21,
                    fontWeight: 800,
                    color: "var(--ls-ink)",
                    marginTop: 4,
                  }}
                >
                  {overallAccuracy}%
                </strong>
              </div>

              <div
                style={{
                  padding: "12px 16px",
                  borderRadius: 16,
                  backgroundColor: "rgba(255, 255, 255, 0.92)",
                  boxShadow: "var(--ls-shadow-xs)",
                }}
              >
                <span className="ls-eyebrow" style={{ fontSize: 10 }}>
                  STONES LIT
                </span>
                <strong
                  style={{
                    display: "block",
                    fontSize: 21,
                    fontWeight: 800,
                    color: "var(--ls-ink)",
                    marginTop: 4,
                  }}
                >
                  {masteredCount} / {totalConcepts}
                </strong>
              </div>
            </div>
          </div>

          {/* Right: Figma Snake & Ladder Street Illustration */}
          <div
            style={{
              height: 205,
              borderRadius: 22,
              backgroundColor: "rgba(255, 255, 255, 0.72)",
              padding: 12,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <FigmaSnakeLadderArt />
          </div>
        </section>

        {/* ============================================================
            BOTTOM ROW: SECTION 2 (SUBJECT HOUSES PROGRESS) +
            SECTION 3 (WHAT NEXT? & RECENT ACTIVITY)
            ============================================================ */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.32fr 0.68fr",
            gap: 24,
            alignItems: "start",
          }}
        >
          {/* SECTION 2 — SUBJECT PROGRESS (Figma Pastel House Cards) */}
          <section>
            <div style={{ marginBottom: 14 }}>
              <span className="ls-eyebrow">HOUSE-BY-HOUSE MASTERY</span>
              <h2 className="ls-h2" style={{ fontSize: 22, marginTop: 3 }}>
                Subject Progress
              </h2>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: 16,
              }}
            >
              {enrolledSubjects.map((s) => {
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
                    style={{
                      border: "1px solid rgba(15, 16, 20, 0.06)",
                      cursor: "default",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 6,
                        marginBottom: 6,
                      }}
                    >
                      <span
                        style={{
                          fontSize: 10.5,
                          fontWeight: 800,
                          textTransform: "uppercase",
                          letterSpacing: "0.06em",
                          color: "var(--ls-ink-secondary)",
                        }}
                      >
                        {s.name} • {pct}%
                      </span>
                      <FigmaSubjectMotifBadge subjectId={s.id} />
                    </div>

                    <Link
                      href={`/subjects/${s.slug}`}
                      style={{
                        height: 120,
                        display: "block",
                        textDecoration: "none",
                        margin: "4px 0 8px",
                      }}
                    >
                      <FigmaHouseArt subjectId={s.id} />
                    </Link>

                    <div>
                      <strong
                        style={{
                          display: "block",
                          fontSize: 18,
                          fontWeight: 700,
                          color: "var(--ls-ink)",
                          marginBottom: 6,
                        }}
                      >
                        {s.houseName}
                      </strong>

                      <div
                        style={{
                          height: 6,
                          borderRadius: 999,
                          backgroundColor: "rgba(255, 255, 255, 0.8)",
                          overflow: "hidden",
                          marginBottom: 8,
                        }}
                      >
                        <div
                          style={{
                            width: `${Math.max(pct, 5)}%`,
                            height: "100%",
                            backgroundColor: "var(--ls-ink)",
                            borderRadius: 999,
                          }}
                        />
                      </div>

                      <span
                        style={{
                          display: "block",
                          fontSize: 12,
                          color: "var(--ls-ink-secondary)",
                          marginBottom: 12,
                          lineHeight: 1.4,
                        }}
                      >
                        {done} of {concepts.length} stones lit •{" "}
                        <strong style={{ color: "var(--ls-ink)" }}>
                          Up next: {nextConcept?.title}
                        </strong>
                      </span>

                      <Link
                        href={`/saa-boo-three?subject=${s.slug}&concept=${nextConcept?.id}&from=/progress`}
                        className="ls-btn ls-btn-primary ls-btn-sm"
                        style={{
                          width: "100%",
                          justifyContent: "space-between",
                        }}
                      >
                        <span>⚡ Revise {nextConcept?.title}</span>
                        <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* SECTION 3 — WHAT NEXT? & RECENT ACTIVITY */}
          <section>
            <div style={{ marginBottom: 14 }}>
              <span className="ls-eyebrow">RECOMMENDED NEXT STEP</span>
              <h2 className="ls-h2" style={{ fontSize: 22, marginTop: 3 }}>
                What Next?
              </h2>
            </div>

            <div
              className="ls-card"
              style={{
                backgroundColor: "var(--ls-surface-muted)",
                padding: "22px 24px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 16,
              }}
            >
              <div>
                <span className="ls-badge ls-badge-mint" style={{ marginBottom: 10 }}>
                  ✦ CONTINUE LEARNING
                </span>

                <h3 className="ls-h3" style={{ fontSize: 20, marginBottom: 6 }}>
                  {whatNext.subject.name} — {whatNext.concept.title}
                </h3>

                <p className="ls-body" style={{ fontSize: 13.5 }}>
                  {whatNext.allDone
                    ? "You have mastered every stone in this house! Play a quick round to keep your streak strong."
                    : `Next unmastered hopscotch stone in ${whatNext.subject.houseName} (${whatNext.chapter.title}).`}
                </p>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <Link
                  href={`/saa-boo-three?subject=${whatNext.subject.slug}&concept=${whatNext.concept.id}&from=/progress`}
                  className="ls-btn ls-btn-primary"
                  style={{ width: "100%", justifyContent: "space-between" }}
                >
                  <span>Continue Revision ({whatNext.concept.title})</span>
                  <span aria-hidden="true">→</span>
                </Link>

                <Link
                  href={`/subjects/${whatNext.subject.slug}?concept=${whatNext.concept.id}`}
                  className="ls-btn ls-btn-ghost ls-btn-sm"
                  style={{ width: "100%" }}
                >
                  Open in {whatNext.subject.houseName}
                </Link>
              </div>

              {progress.recentActivity.length > 0 && (
                <div
                  style={{
                    paddingTop: 14,
                    borderTop: "1px solid var(--ls-line)",
                  }}
                >
                  <span
                    className="ls-eyebrow"
                    style={{ fontSize: 10, marginBottom: 10 }}
                  >
                    RECENT STREET GAME &amp; SESSION HISTORY
                  </span>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 8,
                    }}
                  >
                    {progress.recentActivity.slice(0, 4).map((act) => (
                      <div
                        key={act.id}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          padding: "8px 12px",
                          borderRadius: 12,
                          backgroundColor: "#ffffff",
                          border: "1px solid var(--ls-line)",
                          fontSize: 12.5,
                          color: "var(--ls-ink)",
                        }}
                      >
                        <span style={{ fontWeight: 600 }}>{act.title}</span>
                        <span
                          className={`ls-badge ${
                            act.score.includes("✓")
                              ? "ls-badge-mint"
                              : "ls-badge-yellow"
                          }`}
                          style={{ borderRadius: 999 }}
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
      </div>
    </StreetShell>
  );
}

"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useMemo, useState } from "react";
import { StreetShell } from "@/components/StreetShell";
import { FigmaGameArt, FigmaAiAuntyArt } from "@/components/FigmaArt";
import { useLearning } from "@/components/LearningProvider";
import { formatBoardCourseLabel, getSubject } from "@/lib/curriculum";
import {
  readStudySession,
  saveStudySession,
  type StudySession,
} from "@/lib/study-session";
import { games, getDifficultyConfig } from "@/lib/games";
import { ctaMap } from "@/lib/cta-map";
import { ArrowRightIcon, ChatIcon, EditorialStar } from "@/components/StreetIcons";
import {
  getSubjectAccentTheme,
  StreetFeedbackIllustration,
} from "@/components/StreetIllustrations";
import { OrnamentalSectionEdge } from "@/components/IndianPatterns";

export default function GameResultClient({
  game,
  subjectSlug,
  conceptId,
  score,
  total,
  difficulty = "simple",
}: {
  game: string;
  subjectSlug: string;
  conceptId: string;
  score: number;
  total: number;
  difficulty?: string;
}) {
  const router = useRouter();
  const { learner } = useLearning();
  const [sessionData, setSessionData] = useState<StudySession | null>(null);

  useEffect(() => {
    const saved = readStudySession();
    if (saved) {
      const completed = { ...saved, status: "complete" as const };
      saveStudySession(completed);
      setSessionData(completed);
    }
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("ls-ambient-cue", { detail: { cue: "chime" } })
      );
    }
  }, []);

  const subject =
    getSubject(
      sessionData?.subjectSlug || subjectSlug,
      learner?.grade,
      learner?.board
    ) || getSubject("science", learner?.grade, learner?.board)!;
  const gameConfig =
    games.find((item) => item.slug === (sessionData?.selectedGame || game)) ||
    games[0];
  const diffCfg = getDifficultyConfig(
    sessionData?.difficultyMode || difficulty
  );

  // Compute all metrics strictly from actual session roundResults (with URL fallback if opened directly)
  const roundResults = sessionData?.roundResults || [];
  const hasRecordedRounds = roundResults.length > 0;

  const attemptedCount = hasRecordedRounds ? roundResults.length : total;
  const correctCount = hasRecordedRounds
    ? roundResults.filter((r) => r.correct).length
    : score;
  const incorrectCount = Math.max(0, attemptedCount - correctCount);
  const accuracyPct =
    attemptedCount > 0 ? Math.round((correctCount / attemptedCount) * 100) : 0;

  const xpEarned =
    sessionData?.xpEarned !== undefined
      ? sessionData.xpEarned
      : correctCount * diffCfg.xpPerCorrect;

  const stonesEarned =
    sessionData?.stonesEarned !== undefined
      ? sessionData.stonesEarned
      : correctCount > 0
        ? Math.max(1, Math.floor(correctCount / 2))
        : 0;

  const elapsedSec = sessionData?.elapsedSeconds || attemptedCount * 14;
  const formattedTime = useMemo(() => {
    const mins = Math.floor(elapsedSec / 60);
    const secs = elapsedSec % 60;
    if (mins === 0)
      return `${secs}s (${diffCfg.durationLabel} ${diffCfg.label})`;
    return `${mins}m ${secs}s (${diffCfg.durationLabel} ${diffCfg.label})`;
  }, [elapsedSec, diffCfg.durationLabel, diffCfg.label]);

  // Aggregate wrong concepts from actual session data
  const weakConcepts = useMemo(() => {
    if (hasRecordedRounds) {
      const map = new Map<
        string,
        {
          conceptId: string;
          conceptTitle: string;
          mistakes: number;
          missedPrompts: string[];
          misconception: string;
        }
      >();
      for (const r of roundResults) {
        if (!r.correct) {
          const existing = map.get(r.conceptId);
          if (existing) {
            existing.mistakes += 1;
            if (!existing.missedPrompts.includes(r.prompt)) {
              existing.missedPrompts.push(r.prompt);
            }
          } else {
            map.set(r.conceptId, {
              conceptId: r.conceptId,
              conceptTitle: r.conceptTitle,
              mistakes: 1,
              missedPrompts: [r.prompt],
              misconception: r.misconception,
            });
          }
        }
      }
      return Array.from(map.values());
    }

    if (incorrectCount > 0) {
      const fallbackConcept =
        subject.concepts.find((c) => c.id === conceptId) ||
        subject.concepts[0];
      return [
        {
          conceptId: fallbackConcept.id,
          conceptTitle: fallbackConcept.title,
          mistakes: incorrectCount,
          missedPrompts: [fallbackConcept.question.prompt],
          misconception: fallbackConcept.misconception,
        },
      ];
    }
    return [];
  }, [
    hasRecordedRounds,
    roundResults,
    incorrectCount,
    subject.concepts,
    conceptId,
  ]);

  function handlePlayAgain() {
    const current = readStudySession();
    if (current) {
      saveStudySession({
        ...current,
        roundResults: [],
        status: "playing",
      });
    }
    router.push(
      ctaMap.startGame(gameConfig.slug, subject.slug, conceptId, diffCfg.mode)
    );
  }

  function handleReviseWithAiAunty() {
    const weakNames = weakConcepts.map((w) => w.conceptTitle).join(", ");
    const queryParam = weakNames
      ? `?from=game-result&concepts=${encodeURIComponent(weakNames)}`
      : `?from=game-result&subject=${encodeURIComponent(subject.slug)}`;
    router.push(`/ai-screen${queryParam}`);
  }

  const classLevel = learner?.classLevel || Number(learner?.grade) || 6;
  const board = learner?.board || "CBSE";

  return (
    <StreetShell
      fullBleed
      bg="var(--ls-cream)"
      backHref={`/subjects/${subject.slug}`}
      backLabel={`Back to ${subject.house}`}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "clamp(32px, 4.5vw, 52px)" }}>
        {/* ============================================================
            TOP REVISION SUMMARY SPREAD (FULL-BLEED ROYAL BLUE + ANIMATED EDGE)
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
              <span
                className="ls-ed-kicker"
                style={{ color: "rgba(255, 248, 220, 0.9)", marginBottom: 10 }}
              >
                <EditorialStar size={11} /> GAME COMPLETE • CLASS {classLevel} •{" "}
                {formatBoardCourseLabel(board, Number(classLevel))} •{" "}
                {gameConfig.name} • {subject.house}
              </span>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  marginTop: 8,
                  marginBottom: 10,
                }}
              >
                <StreetFeedbackIllustration kind="game-complete" size={50} />
                <h1
                  className="ls-h1"
                  style={{ color: "var(--ls-cream)", margin: 0 }}
                >
                  {accuracyPct}% Session Accuracy ({correctCount} /{" "}
                  {attemptedCount} Correct)
                </h1>
              </div>

              <p
                style={{
                  margin: "0 0 24px",
                  color: "rgba(255, 248, 220, 0.88)",
                  maxWidth: 640,
                  fontSize: 15,
                  lineHeight: 1.55,
                }}
              >
                {weakConcepts.length === 0
                  ? `Spotless street run in ${gameConfig.name}! Every concept you practised was answered accurately and saved to your Learning Street neighbourhood progress.`
                  : `You completed ${attemptedCount} street tasks in ${gameConfig.name}. We spotted ${weakConcepts.length} ${
                      weakConcepts.length === 1 ? "concept" : "concepts"
                    } that would benefit from a quick step-by-step chat with AI Aunty.`}
              </p>

              {/* 4 Open Revision Summary Stats on Royal Blue */}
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
                    SCORE &amp; ACCURACY
                  </span>
                  <strong
                    style={{
                      display: "block",
                      fontFamily: "var(--ls-font-display)",
                      fontSize: 22,
                      color: "var(--ls-cream)",
                      marginTop: 4,
                    }}
                  >
                    {correctCount}/{attemptedCount} ({accuracyPct}%)
                  </strong>
                </div>

                <div style={{ padding: "0 14px", borderRight: "1px solid rgba(255, 248, 220, 0.2)" }}>
                  <span className="ls-ed-kicker" style={{ fontSize: 10, color: "rgba(255, 248, 220, 0.72)" }}>
                    CORRECT / MISSED
                  </span>
                  <strong
                    style={{
                      display: "block",
                      fontFamily: "var(--ls-font-display)",
                      fontSize: 22,
                      color: "var(--ls-cream)",
                      marginTop: 4,
                    }}
                  >
                    <span style={{ color: "#C6D7C2" }}>{correctCount} ✓</span> •{" "}
                    <span style={{ color: "#E6CFCB" }}>{incorrectCount} ✕</span>
                  </strong>
                </div>

                <div style={{ padding: "0 14px", borderRight: "1px solid rgba(255, 248, 220, 0.2)" }}>
                  <span className="ls-ed-kicker" style={{ fontSize: 10, color: "rgba(255, 248, 220, 0.72)" }}>
                    REWARDS EARNED
                  </span>
                  <strong
                    style={{
                      display: "block",
                      fontFamily: "var(--ls-font-display)",
                      fontSize: 22,
                      color: "var(--ls-cream)",
                      marginTop: 4,
                    }}
                  >
                    +{xpEarned} XP • {stonesEarned} Stones
                  </strong>
                </div>

                <div style={{ paddingLeft: 14 }}>
                  <span className="ls-ed-kicker" style={{ fontSize: 10, color: "rgba(255, 248, 220, 0.72)" }}>
                    TIME &amp; MODE
                  </span>
                  <strong
                    style={{
                      display: "block",
                      fontSize: 15,
                      fontWeight: 800,
                      color: "var(--ls-cream)",
                      marginTop: 6,
                    }}
                  >
                    {formattedTime}
                  </strong>
                </div>
              </div>
            </div>

            <div style={{ display: "flex", justifyContent: "center" }}>
              <div
                data-ls-reveal="art"
                style={{
                  width: 245,
                  height: 195,
                  borderRadius: "125px 125px 24px 24px",
                  backgroundColor: "var(--ls-cream)",
                  padding: 16,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderBottom: `4px solid ${getSubjectAccentTheme(subject.slug).stoneCompleted}`,
                }}
              >
                <FigmaGameArt gameSlug={gameConfig.slug} />
              </div>
            </div>
          </div>
          </section>
          <OrnamentalSectionEdge variant="scallop-stamp" />
        </div>

        {/* ============================================================
            BOTTOM SPREAD ON CREAM: "THINGS TO REVISE" + AI AUNTY HANDOFF
            ============================================================ */}
        <div
          data-ls-scroll-section
          className="ls-container ls-editorial-split ls-motion-section-takeover"
          style={{
            display: "grid",
            gridTemplateColumns: "1.22fr 0.78fr",
            gap: "clamp(28px, 4vw, 48px)",
            alignItems: "start",
          }}
        >
          {/* Left: Things to Revise / Needs More Practice (Open Rows) */}
          <section>
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                justifyContent: "space-between",
                marginBottom: 14,
                paddingBottom: 12,
                borderBottom: "1.5px solid rgba(7, 80, 170, 0.22)",
              }}
            >
              <div>
                <span
                  className="ls-ed-kicker"
                  style={{
                    color:
                      weakConcepts.length > 0
                        ? "var(--ls-pink-deep)"
                        : "var(--ls-mint-strong)",
                  }}
                >
                  {weakConcepts.length > 0
                    ? "NEEDS MORE PRACTICE"
                    : "ALL CONCEPTS ACCURATE"}
                </span>
                <h2 className="ls-h2" style={{ fontSize: 26, marginTop: 4 }}>
                  Things to revise
                </h2>
              </div>

              <span className="ls-caption" style={{ fontWeight: 700, color: "var(--ls-royal)" }}>
                {weakConcepts.length}{" "}
                {weakConcepts.length === 1
                  ? "concept flagged"
                  : "concepts flagged"}
              </span>
            </div>

            {weakConcepts.length > 0 ? (
              <div style={{ display: "flex", flexDirection: "column" }}>
                {weakConcepts.map((item) => (
                  <div
                    key={item.conceptId}
                    style={{
                      padding: "16px 0",
                      borderBottom: "1px solid rgba(7, 80, 170, 0.14)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 16,
                    }}
                  >
                    <div>
                      <strong
                        style={{
                          display: "block",
                          fontSize: 17,
                          color: "var(--ls-royal)",
                          marginBottom: 4,
                        }}
                      >
                        {item.conceptTitle}
                      </strong>
                      <span
                        style={{
                          display: "block",
                          fontSize: 13,
                          color: "var(--ls-ink-secondary)",
                          lineHeight: 1.45,
                        }}
                      >
                        <strong>Watch out:</strong> {item.misconception}
                      </span>
                    </div>

                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                        flexShrink: 0,
                      }}
                    >
                      <span
                        style={{
                          fontSize: 12,
                          fontWeight: 800,
                          color: "var(--ls-pink-deep)",
                        }}
                      >
                        {item.mistakes}{" "}
                        {item.mistakes === 1 ? "mistake" : "mistakes"}
                      </span>

                      <Link
                        href={`/ai-screen?from=game-result&concepts=${encodeURIComponent(
                          item.conceptTitle
                        )}`}
                        style={{
                          fontSize: 13,
                          fontWeight: 700,
                          color: "var(--ls-royal)",
                          textDecoration: "underline",
                        }}
                      >
                        Ask AI Aunty →
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div
                style={{
                  padding: "10px 0 10px 16px",
                  borderLeft: "3px solid var(--ls-mint-strong)",
                  color: "var(--ls-ink)",
                }}
              >
                <strong
                  style={{
                    display: "block",
                    fontSize: 17,
                    color: "var(--ls-mint-strong)",
                    marginBottom: 4,
                  }}
                >
                  ✓ Zero mistakes in this session!
                </strong>
                <p style={{ margin: 0, fontSize: 14, lineHeight: 1.55, color: "var(--ls-ink-secondary)" }}>
                  You answered every task accurately. You can still visit AI
                  Aunty for deeper real-world analogies in{" "}
                  <strong>{subject.name}</strong> or hop to the next concept
                  stone.
                </p>
              </div>
            )}
          </section>

          {/* Right: Open AI Aunty Handoff Column */}
          <section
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
                display: "grid",
                gridTemplateColumns: "1fr 84px",
                gap: 12,
                alignItems: "center",
              }}
            >
              <div>
                <span
                  className="ls-ed-kicker"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 5,
                    color:
                      weakConcepts.length > 0
                        ? "var(--ls-pink-deep)"
                        : "var(--ls-royal)",
                  }}
                >
                  <ChatIcon size={12} /> NEXT STEPS ON STUDY STREET
                </span>

                <h3
                  className="ls-h2"
                  style={{ marginTop: 4, fontSize: 22 }}
                >
                  {weakConcepts.length > 0
                    ? `Fix your ${weakConcepts.length} weak ${
                        weakConcepts.length === 1 ? "concept" : "concepts"
                      } with AI Aunty`
                    : "Keep your street streak going!"}
                </h3>
              </div>

              <div style={{ width: 84, height: 68 }}>
                <FigmaAiAuntyArt />
              </div>
            </div>

            <p
              style={{
                margin: 0,
                fontSize: 13.5,
                lineHeight: 1.55,
                color: "var(--ls-ink-secondary)",
              }}
            >
              AI Aunty already has your session results and missed questions
              ready so you don&apos;t have to explain what went wrong.
            </p>

            {/* Primary CTA: [Revise with AI Aunty →] */}
            <button
              type="button"
              onClick={handleReviseWithAiAunty}
              className="ls-btn ls-btn-primary"
              style={{
                width: "100%",
                justifyContent: "space-between",
                minHeight: 48,
              }}
            >
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                <ChatIcon size={15} /> Revise with AI Aunty
              </span>
              <ArrowRightIcon size={15} />
            </button>

            <button
              type="button"
              onClick={handlePlayAgain}
              className="ls-btn ls-btn-secondary"
              style={{ width: "100%", minHeight: 46 }}
            >
              Play {gameConfig.name} Again
            </button>

            <Link
              href="/hub"
              style={{
                textAlign: "center",
                fontSize: 13.5,
                fontWeight: 700,
                color: "var(--ls-royal)",
                textDecoration: "underline",
                paddingTop: 4,
              }}
            >
              Back to Study Street
            </Link>
          </section>
        </div>
      </div>
    </StreetShell>
  );
}

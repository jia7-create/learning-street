"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useMemo, useState } from "react";
import { StreetShell } from "@/components/StreetShell";
import { FigmaGameArt, FigmaAiAuntyArt } from "@/components/FigmaArt";
import { useLearning } from "@/components/LearningProvider";
import { getSubject } from "@/lib/curriculum";
import {
  readStudySession,
  saveStudySession,
  type StudySession,
} from "@/lib/study-session";
import { games, getDifficultyConfig } from "@/lib/games";
import { ctaMap } from "@/lib/cta-map";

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
      bg="#ffffff"
      backHref={`/subjects/${subject.slug}`}
      backLabel={`Back to ${subject.house}`}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        {/* ============================================================
            TOP REVISION SUMMARY BANNER (FIGMA PERIWINKLE CELEBRATION)
            ============================================================ */}
        <section
          style={{
            display: "grid",
            gridTemplateColumns: "1.32fr 0.68fr",
            gap: 26,
            alignItems: "center",
            padding: "26px 30px",
            borderRadius: 28,
            backgroundColor: "var(--ls-blue)",
          }}
        >
          <div>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 8,
                marginBottom: 10,
              }}
            >
              <span className="ls-badge ls-badge-mint">
                ✦ GAME COMPLETE • REVISION SUMMARY
              </span>
              <span
                className="ls-badge"
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.88)",
                  color: "var(--ls-ink)",
                }}
              >
                Class {classLevel} •{" "}
                {board === "ICSE"
                  ? classLevel >= 11
                    ? "ISC (CISCE)"
                    : "ICSE (CISCE)"
                  : "CBSE (NCERT)"}{" "}
                • {gameConfig.name} • {subject.house}
              </span>
            </div>

            <h1 className="ls-h1" style={{ marginBottom: 8 }}>
              {accuracyPct}% Session Accuracy ({correctCount} / {attemptedCount}{" "}
              Correct)
            </h1>

            <p
              className="ls-body"
              style={{
                marginBottom: 18,
                color: "var(--ls-ink-secondary)",
                maxWidth: 640,
                fontSize: 14.5,
              }}
            >
              {weakConcepts.length === 0
                ? `Spotless street run in ${gameConfig.name}! Every concept you practised was answered accurately and saved to your Learning Street neighbourhood progress.`
                : `You completed ${attemptedCount} street tasks in ${gameConfig.name}. We spotted ${weakConcepts.length} ${
                    weakConcepts.length === 1 ? "concept" : "concepts"
                  } that would benefit from a quick step-by-step chat with AI Aunty.`}
            </p>

            {/* 4 Key Revision Summary Metric Tiles */}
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
                  SCORE &amp; ACCURACY
                </span>
                <strong
                  style={{
                    display: "block",
                    fontSize: 20,
                    fontWeight: 800,
                    color: "var(--ls-ink)",
                    marginTop: 4,
                  }}
                >
                  {correctCount}/{attemptedCount} ({accuracyPct}%)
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
                  CORRECT / MISSED
                </span>
                <strong
                  style={{
                    display: "block",
                    fontSize: 20,
                    fontWeight: 800,
                    color: "var(--ls-ink)",
                    marginTop: 4,
                  }}
                >
                  <span style={{ color: "#15803d" }}>{correctCount} ✓</span> •{" "}
                  <span style={{ color: "#e03131" }}>{incorrectCount} ✕</span>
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
                  REWARDS EARNED
                </span>
                <strong
                  style={{
                    display: "block",
                    fontSize: 20,
                    fontWeight: 800,
                    color: "var(--ls-ink)",
                    marginTop: 4,
                  }}
                >
                  +{xpEarned} XP • {stonesEarned} Stones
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
                  TIME &amp; MODE
                </span>
                <strong
                  style={{
                    display: "block",
                    fontSize: 15,
                    fontWeight: 800,
                    color: "var(--ls-ink)",
                    marginTop: 6,
                  }}
                >
                  {formattedTime}
                </strong>
              </div>
            </div>
          </div>

          <div
            style={{
              height: 190,
              borderRadius: 22,
              backgroundColor: "rgba(255, 255, 255, 0.82)",
              padding: 16,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <FigmaGameArt gameSlug={gameConfig.slug} />
          </div>
        </section>

        {/* ============================================================
            BOTTOM ROW: "THINGS TO REVISE" + AI AUNTY CHARACTER HANDOFF
            ============================================================ */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.22fr 0.78fr",
            gap: 24,
            alignItems: "start",
          }}
        >
          {/* Left: Things to Revise / Needs More Practice */}
          <section
            className="ls-card"
            style={{
              backgroundColor: "var(--ls-surface-muted)",
              padding: "22px 26px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 14,
              }}
            >
              <div>
                <span
                  className={`ls-badge ${
                    weakConcepts.length > 0 ? "ls-badge-pink" : "ls-badge-mint"
                  }`}
                  style={{ marginBottom: 6 }}
                >
                  {weakConcepts.length > 0
                    ? "NEEDS MORE PRACTICE"
                    : "ALL CONCEPTS ACCURATE"}
                </span>
                <h2 className="ls-h2" style={{ fontSize: 22 }}>
                  Things to revise
                </h2>
              </div>

              <span className="ls-caption" style={{ fontWeight: 700 }}>
                {weakConcepts.length}{" "}
                {weakConcepts.length === 1
                  ? "concept flagged"
                  : "concepts flagged"}
              </span>
            </div>

            {weakConcepts.length > 0 ? (
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {weakConcepts.map((item) => (
                  <div
                    key={item.conceptId}
                    style={{
                      padding: "16px 18px",
                      borderRadius: 18,
                      backgroundColor: "#ffffff",
                      border: "1px solid var(--ls-line)",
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
                          fontSize: 16,
                          color: "var(--ls-ink)",
                          marginBottom: 4,
                        }}
                      >
                        {item.conceptTitle}
                      </strong>
                      <span
                        style={{
                          display: "block",
                          fontSize: 12.5,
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
                        gap: 8,
                        flexShrink: 0,
                      }}
                    >
                      <span
                        className="ls-badge ls-badge-pink"
                        style={{ borderRadius: 999, padding: "6px 12px" }}
                      >
                        {item.mistakes}{" "}
                        {item.mistakes === 1 ? "mistake" : "mistakes"}
                      </span>

                      <Link
                        href={`/ai-screen?from=game-result&concepts=${encodeURIComponent(
                          item.conceptTitle
                        )}`}
                        className="ls-btn ls-btn-ghost ls-btn-sm"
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
                  padding: "18px 20px",
                  borderRadius: 18,
                  backgroundColor: "var(--ls-mint)",
                  color: "var(--ls-mint-ink)",
                }}
              >
                <strong
                  style={{
                    display: "block",
                    fontSize: 16,
                    marginBottom: 4,
                  }}
                >
                  ✓ Zero mistakes in this session!
                </strong>
                <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.5 }}>
                  You answered every task accurately. You can still visit AI
                  Aunty for deeper real-world analogies in{" "}
                  <strong>{subject.name}</strong> or hop to the next concept
                  stone.
                </p>
              </div>
            )}
          </section>

          {/* Right: Character-Led AI Aunty Handoff & Next Actions */}
          <section
            style={{
              padding: "22px 26px",
              borderRadius: 24,
              backgroundColor:
                weakConcepts.length > 0
                  ? "var(--ls-pink-soft)"
                  : "var(--ls-surface-muted)",
              border:
                weakConcepts.length > 0
                  ? "1px solid #f7cdd8"
                  : "1px solid var(--ls-line)",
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
                  className="ls-eyebrow"
                  style={{
                    color:
                      weakConcepts.length > 0
                        ? "var(--ls-pink-ink)"
                        : "var(--ls-muted)",
                  }}
                >
                  👩‍🏫 NEXT STEPS ON STUDY STREET
                </span>

                <h3
                  className="ls-h3"
                  style={{ marginTop: 4, fontSize: 19 }}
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
                fontSize: 13,
                lineHeight: 1.5,
                color:
                  weakConcepts.length > 0
                    ? "var(--ls-pink-ink)"
                    : "var(--ls-ink-secondary)",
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
              <span>👩‍🏫 Revise with AI Aunty</span>
              <span aria-hidden="true">→</span>
            </button>

            {/* Secondary CTA: [Play Again] */}
            <button
              type="button"
              onClick={handlePlayAgain}
              className="ls-btn ls-btn-secondary"
              style={{ width: "100%", minHeight: 46 }}
            >
              Play {gameConfig.name} Again
            </button>

            {/* Tertiary CTA: [Back to Study Street] */}
            <Link
              href="/hub"
              className="ls-btn ls-btn-ghost"
              style={{ width: "100%", minHeight: 46 }}
            >
              Back to Study Street
            </Link>
          </section>
        </div>
      </div>
    </StreetShell>
  );
}

"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { StreetShell } from "@/components/StreetShell";
import { FigmaGameArt } from "@/components/FigmaArt";
import { useLearning } from "@/components/LearningProvider";
import { getSubject } from "@/lib/curriculum";
import { ctaMap } from "@/lib/cta-map";
import {
  DIFFICULTY_SESSIONS,
  games,
  getDifficultyConfig,
  type DifficultyMode,
} from "@/lib/games";
import {
  readStudySession,
  saveStudySession,
  selectGameForSession,
  type StudySession,
} from "@/lib/study-session";

const instructions: Record<string, string> = {
  "catch-catch":
    "Runners sprint across Learning Street carrying possible answers — catch the runner with the correct concept before they cross the finish line!",
  "cops-robbers":
    "Your correct answer dispatches the street police to intercept the sneaky misconception robber before they escape!",
  "simon-says":
    "Listen carefully to Simon's street command — perform the action ONLY when the command starts with 'Simon says' and matches the rule!",
  king:
    "Step forward along the street progression path with every correct answer to reach the throne and be crowned King of the Street!",
  "hide-seek":
    "Concepts are hiding behind houses, trees, walls, and street buses — search the right hiding spot to uncover the answer!",
};

export default function GameIntroClient({
  game,
  subject,
  concept,
}: {
  game: string;
  subject: string;
  concept: string;
}) {
  const router = useRouter();
  const { learner, ready } = useLearning();
  const config = games.find((item) => item.slug === game) || games[0];
  const [selectedMode, setSelectedMode] = useState<DifficultyMode>("simple");

  const currentSubject =
    getSubject(subject, learner?.grade, learner?.board) ||
    getSubject("science", learner?.grade, learner?.board)!;
  const currentConcept =
    currentSubject.concepts.find((c) => c.id === concept) ||
    currentSubject.concepts[0];

  useEffect(() => {
    if (!ready) return;
    const session = readStudySession();
    const classLvl = Number(learner?.classLevel || learner?.grade || 6);
    if (session?.difficultyMode) {
      setSelectedMode(session.difficultyMode);
    } else if (classLvl >= 12) {
      setSelectedMode("hard");
    } else if (classLvl >= 10) {
      setSelectedMode("intermediate");
    }
    if (session) {
      saveStudySession({
        ...session,
        selectedGame: game,
        subjectSlug: subject,
        conceptId: concept,
        status: "intro",
      });
    }
  }, [ready, game, subject, concept, learner]);

  const activeDiff = getDifficultyConfig(selectedMode);

  function startGame() {
    const session = readStudySession();
    const diffCfg = getDifficultyConfig(selectedMode);
    const updated: StudySession = {
      ...(session || {
        id: `${Date.now()}`,
        studentName: learner?.name || "Learner",
        subjectSlug: subject,
        conceptId: concept,
        selectedGame: game,
        startedAt: new Date().toISOString(),
        status: "playing",
      }),
      selectedGame: game,
      subjectSlug: subject,
      conceptId: concept,
      difficultyMode: selectedMode,
      sessionLengthMinutes: diffCfg.durationMinutes,
      totalPlannedQuestions: diffCfg.questionCount,
      roundResults: [],
      startedAt: new Date().toISOString(),
      status: "playing",
    };
    saveStudySession(updated);
    router.push(ctaMap.startGame(game, subject, concept, selectedMode));
  }

  function chooseDifferentGame() {
    const session = readStudySession();
    if (!session) {
      router.push("/saa-boo-three");
      return;
    }
    const next = selectGameForSession(session, game);
    saveStudySession(next);
    router.push(
      ctaMap.gameIntro(
        next.selectedGame || "catch-catch",
        next.subjectSlug,
        next.conceptId
      )
    );
  }

  const classLevel = learner?.classLevel || Number(learner?.grade) || 6;
  const board = learner?.board || "CBSE";

  return (
    <StreetShell
      bg="#ffffff"
      backHref={`/saa-boo-three?subject=${subject}&concept=${concept}`}
      backLabel="Back to Saa-Boo-Three"
    >
      <div
        style={{
          flex: 1,
          display: "grid",
          gridTemplateColumns: "1.22fr 0.78fr",
          gap: 32,
          alignItems: "center",
          padding: "8px 0",
        }}
      >
        {/* Left: Figma "It's [Game]!" Briefing + 3 Difficulty Session Cards + Start CTA */}
        <div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: 8,
              marginBottom: 12,
            }}
          >
            <span className="ls-badge ls-badge-mint">
              ✦ Class {classLevel} •{" "}
              {board === "ICSE"
                ? classLevel >= 11
                  ? "ISC (CISCE)"
                  : "ICSE (CISCE)"
                : "CBSE (NCERT)"}{" "}
              • {currentSubject.house} • {currentConcept?.title}
            </span>

            <span
              className="ls-badge"
              style={{
                backgroundColor: config.accentBg,
                color: "var(--ls-ink)",
              }}
            >
              {config.badgeText}
            </span>

            {Number(classLevel) >= 10 && (
              <span
                className="ls-badge"
                style={{
                  backgroundColor: "var(--ls-ink)",
                  color: "#ffffff",
                }}
              >
                ⚡ Senior Class {classLevel} Challenge Scaling Active
              </span>
            )}
          </div>

          <h1 className="ls-display" style={{ marginBottom: 10 }}>
            It’s <span className="ls-display-accent">{config.name}</span>!
          </h1>

          <p
            className="ls-body"
            style={{
              marginBottom: 22,
              maxWidth: 580,
              fontSize: 15.5,
              fontWeight: 500,
            }}
          >
            {instructions[config.slug] || config.purpose}
          </p>

          {/* Difficulty / Session Selection ("How do you want to play?") */}
          <div style={{ marginBottom: 22 }}>
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                justifyContent: "space-between",
                marginBottom: 12,
              }}
            >
              <h2 className="ls-h3" style={{ fontSize: 19 }}>
                How do you want to play?
              </h2>
              <span className="ls-caption" style={{ fontSize: 12 }}>
                Select pace &amp; session length
              </span>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                gap: 14,
              }}
            >
              {DIFFICULTY_SESSIONS.map((opt) => {
                const isSelected = selectedMode === opt.mode;
                return (
                  <button
                    key={opt.mode}
                    type="button"
                    onClick={() => setSelectedMode(opt.mode)}
                    style={{
                      padding: "18px 18px",
                      borderRadius: 22,
                      border: isSelected
                        ? "2.5px solid var(--ls-ink)"
                        : "1px solid var(--ls-line)",
                      backgroundColor: isSelected
                        ? opt.accentBg
                        : "var(--ls-surface-muted)",
                      color: "var(--ls-ink)",
                      textAlign: "left",
                      cursor: "pointer",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      gap: 10,
                      transition:
                        "transform 0.18s var(--ls-ease), box-shadow 0.18s var(--ls-ease)",
                      transform: isSelected
                        ? "translateY(-2px)"
                        : "translateY(0)",
                      boxShadow: isSelected
                        ? "var(--ls-shadow-md)"
                        : "none",
                    }}
                  >
                    <div>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          marginBottom: 8,
                        }}
                      >
                        <span
                          style={{
                            fontSize: 11,
                            fontWeight: 800,
                            letterSpacing: "0.08em",
                            color: "var(--ls-ink)",
                          }}
                        >
                          {opt.label}
                        </span>
                        <span
                          style={{
                            width: 20,
                            height: 20,
                            borderRadius: "50%",
                            border: "1.5px solid var(--ls-ink)",
                            backgroundColor: isSelected
                              ? "var(--ls-ink)"
                              : "#ffffff",
                            color: "#ffffff",
                            fontSize: 11,
                            fontWeight: 800,
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          {isSelected ? "✓" : ""}
                        </span>
                      </div>

                      <div
                        style={{
                          fontSize: 28,
                          fontWeight: 800,
                          letterSpacing: "-0.03em",
                          color: "var(--ls-ink)",
                          marginBottom: 4,
                        }}
                      >
                        {opt.durationLabel}
                      </div>

                      <p
                        style={{
                          margin: "0 0 8px",
                          fontSize: 12.5,
                          fontWeight: 600,
                          lineHeight: 1.4,
                          color: "var(--ls-ink-secondary)",
                        }}
                      >
                        {opt.description}
                      </p>
                    </div>

                    <div
                      style={{
                        paddingTop: 10,
                        borderTop: "1px solid rgba(15, 16, 20, 0.1)",
                        fontSize: 11.5,
                        fontWeight: 700,
                        color: "var(--ls-ink)",
                        display: "flex",
                        justifyContent: "space-between",
                      }}
                    >
                      <span>{opt.questionCount} tasks</span>
                      <span>+{opt.xpPerCorrect} XP / task</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Session Summary Strip + Primary Action Buttons */}
          <div
            style={{
              display: "inline-flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: 14,
              padding: "10px 16px",
              borderRadius: 12,
              backgroundColor: "var(--ls-surface-muted)",
              border: "1px solid var(--ls-line)",
              fontSize: 13,
              fontWeight: 700,
              color: "var(--ls-ink-secondary)",
              marginBottom: 18,
            }}
          >
            <span>◴ {activeDiff.durationLabel} session</span>
            <span style={{ color: "#cfd4dc" }}>|</span>
            <span>🎯 {activeDiff.questionCount} street tasks</span>
            <span style={{ color: "#cfd4dc" }}>|</span>
            <span style={{ color: "var(--ls-mint-ink)" }}>
              ⚡ Up to +{activeDiff.questionCount * activeDiff.xpPerCorrect} XP
            </span>
          </div>

          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <button
              type="button"
              onClick={startGame}
              className="ls-btn ls-btn-primary ls-btn-lg"
              style={{ minWidth: 230, justifyContent: "space-between" }}
            >
              <span>Start {config.name}</span>
              <span aria-hidden="true">→</span>
            </button>

            <button
              type="button"
              onClick={chooseDifferentGame}
              className="ls-btn ls-btn-secondary ls-btn-lg"
            >
              ✋ Flip your hand again
            </button>
          </div>
        </div>

        {/* Right: Game Illustration Showcase + Active Concept Brief Card */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          <div
            style={{
              width: "100%",
              height: 245,
              borderRadius: 28,
              backgroundColor: config.accentBg,
              padding: 20,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "var(--ls-shadow-xs)",
            }}
          >
            <FigmaGameArt gameSlug={config.slug} />
          </div>

          {/* Active Topic Briefing Card */}
          <div
            className="ls-card"
            style={{
              padding: "18px 20px",
              backgroundColor: "var(--ls-surface-muted)",
              display: "flex",
              flexDirection: "column",
              gap: 10,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <img
                src="/figma/hands-all.svg"
                alt="Saa-Boo-Three hands"
                style={{ width: 64, height: 64, objectFit: "contain" }}
              />
              <div>
                <span className="ls-eyebrow" style={{ fontSize: 10 }}>
                  TODAY&apos;S REVISION CONCEPT
                </span>
                <strong
                  style={{
                    display: "block",
                    fontSize: 16,
                    color: "var(--ls-ink)",
                    marginTop: 2,
                  }}
                >
                  {currentConcept?.title} ({currentSubject.name})
                </strong>
                <span style={{ fontSize: 12, color: "var(--ls-muted)" }}>
                  {currentSubject.chapter}
                </span>
              </div>
            </div>

            {currentConcept?.explanation && (
              <p
                style={{
                  margin: 0,
                  padding: "10px 12px",
                  borderRadius: 12,
                  backgroundColor: "#ffffff",
                  border: "1px solid var(--ls-line)",
                  fontSize: 12.5,
                  lineHeight: 1.45,
                  color: "var(--ls-ink-secondary)",
                }}
              >
                <strong style={{ color: "var(--ls-ink)" }}>Quick recap: </strong>
                {currentConcept.explanation}
              </p>
            )}

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                fontSize: 12,
              }}
            >
              <Link
                href={`/subjects/${currentSubject.slug}?concept=${currentConcept?.id}`}
                style={{
                  fontWeight: 700,
                  color: "var(--ls-blue-strong)",
                  textDecoration: "none",
                }}
              >
                ← View Hopscotch Notes
              </Link>

              <Link
                href={`/ai-screen?q=${encodeURIComponent(
                  `Explain ${currentConcept?.title}`
                )}`}
                style={{
                  fontWeight: 700,
                  color: "var(--ls-pink-ink)",
                  textDecoration: "none",
                }}
              >
                👩‍🏫 Ask AI Aunty first →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </StreetShell>
  );
}

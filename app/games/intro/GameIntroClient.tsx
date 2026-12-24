"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { StreetShell } from "@/components/StreetShell";
import { FigmaGameArt } from "@/components/FigmaArt";
import { useLearning } from "@/components/LearningProvider";
import { formatBoardCourseLabel, getSubject } from "@/lib/curriculum";
import { getSubjectAccentTheme } from "@/components/StreetIllustrations";
import { OrnamentalSectionEdge } from "@/components/IndianPatterns";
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
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  BoltIcon,
  ChatIcon,
  ClockIcon,
  EditorialStar,
  HandIcon,
  TargetIcon,
} from "@/components/StreetIcons";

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
      fullBleed
      bg="var(--ls-cream)"
      backHref={`/saa-boo-three?subject=${subject}&concept=${concept}`}
      backLabel="Back to Saa-Boo-Three"
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "clamp(32px, 4.2vw, 48px)" }}>
        {/* Full-Bleed Royal Blue Game Briefing Hero + Animated Geometric Edge */}
        <div data-ls-scroll-section className="ls-motion-hero-recede">
          <section
            className="ls-band-royal-spread"
            style={{ padding: "clamp(32px, 4vw, 52px) 0" }}
          >
          <div
            className="ls-container ls-hero-split"
            style={{
              display: "grid",
              gridTemplateColumns: "minmax(0, 1.28fr) minmax(240px, 0.72fr)",
              gap: "clamp(24px, 4vw, 56px)",
              alignItems: "center",
            }}
          >
            <div>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  gap: 12,
                  marginBottom: 12,
                }}
              >
                <span
                  className="ls-ed-kicker"
                  style={{ color: "rgba(255, 248, 220, 0.92)" }}
                >
                  <EditorialStar size={11} /> Class {classLevel} •{" "}
                  {formatBoardCourseLabel(board, Number(classLevel))} •{" "}
                  {currentSubject.house} • {currentConcept?.title}
                </span>

                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 800,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "#E6CFCB",
                  }}
                >
                  {config.badgeText}
                </span>

                {Number(classLevel) >= 10 && (
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 4,
                      fontSize: 11,
                      fontWeight: 700,
                      color: "var(--ls-yellow)",
                    }}
                  >
                    <BoltIcon size={11} /> Senior Class {classLevel} Scaling
                  </span>
                )}
              </div>

              <h1
                className="ls-display"
                style={{ color: "var(--ls-cream)", marginBottom: 12 }}
              >
                It&apos;s <span style={{ color: "#E2D1A7" }}>{config.name}</span>!
              </h1>

              <p
                style={{
                  margin: 0,
                  maxWidth: 590,
                  fontSize: 15.5,
                  lineHeight: 1.58,
                  color: "rgba(255, 248, 220, 0.9)",
                }}
              >
                {instructions[config.slug] || config.purpose}
              </p>
            </div>

            {/* Game Showcase in Organic Cream Arch */}
            <div style={{ display: "flex", justifyContent: "center" }}>
              <div
                data-ls-reveal="art"
                style={{
                  width: 260,
                  height: 205,
                  borderRadius: "130px 130px 24px 24px",
                  backgroundColor: "var(--ls-cream)",
                  padding: 18,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderBottom: `4px solid ${getSubjectAccentTheme(currentSubject.slug).stoneCompleted}`,
                }}
              >
                <FigmaGameArt gameSlug={config.slug} />
              </div>
            </div>
          </div>
          </section>
          <OrnamentalSectionEdge variant="scallop-stamp" />
        </div>

        {/* Open Warm Cream Workspace: Difficulty Pace + Concept Recap */}
        <section
          data-ls-scroll-section
          className="ls-container ls-editorial-split ls-motion-section-takeover"
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1.25fr) minmax(240px, 0.75fr)",
            gap: "clamp(28px, 4vw, 56px)",
            alignItems: "start",
          }}
        >
          {/* Left: Difficulty Selection & Launch */}
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                justifyContent: "space-between",
                marginBottom: 14,
                paddingBottom: 10,
                borderBottom: "1px solid rgba(7, 80, 170, 0.16)",
              }}
            >
              <h2 className="ls-h2" style={{ fontSize: 22 }}>
                How do you want to play?
              </h2>
              <span className="ls-caption" style={{ fontSize: 12 }}>
                Select pace &amp; session length
              </span>
            </div>

            <div
              className="ls-grid-3"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                gap: 14,
                marginBottom: 22,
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
                      padding: "16px 14px",
                      borderRadius: 12,
                      border: isSelected
                        ? "2px solid var(--ls-royal)"
                        : "1px solid rgba(7, 80, 170, 0.22)",
                      backgroundColor: isSelected
                        ? "var(--ls-royal)"
                        : "transparent",
                      color: isSelected ? "var(--ls-cream)" : "var(--ls-ink)",
                      textAlign: "left",
                      cursor: "pointer",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      gap: 10,
                      transition: "all 0.18s var(--ls-ease)",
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
                            opacity: 0.9,
                          }}
                        >
                          {opt.label}
                        </span>
                        <span
                          style={{
                            width: 18,
                            height: 18,
                            borderRadius: "50%",
                            border: isSelected
                              ? "1.5px solid var(--ls-cream)"
                              : "1.5px solid var(--ls-royal)",
                            backgroundColor: isSelected
                              ? "var(--ls-cream)"
                              : "transparent",
                            color: "var(--ls-royal)",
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
                          fontFamily: "var(--ls-font-display)",
                          fontSize: 28,
                          marginBottom: 4,
                        }}
                      >
                        {opt.durationLabel}
                      </div>

                      <p
                        style={{
                          margin: "0 0 8px",
                          fontSize: 12.5,
                          lineHeight: 1.4,
                          opacity: isSelected ? 0.88 : 0.78,
                        }}
                      >
                        {opt.description}
                      </p>
                    </div>

                    <div
                      style={{
                        paddingTop: 10,
                        borderTop: isSelected
                          ? "1px solid rgba(255, 248, 220, 0.24)"
                          : "1px solid rgba(7, 80, 170, 0.14)",
                        fontSize: 11.5,
                        fontWeight: 700,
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

            {/* Clean Inline Session Specs (Zero Pill Box) */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "8px 18px",
                padding: "12px 0",
                borderTop: "1px solid rgba(7, 80, 170, 0.16)",
                borderBottom: "1px solid rgba(7, 80, 170, 0.16)",
                fontSize: 13.5,
                fontWeight: 700,
                color: "var(--ls-royal)",
                marginBottom: 22,
              }}
            >
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                <ClockIcon size={14} /> {activeDiff.durationLabel} session
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                <TargetIcon size={14} /> {activeDiff.questionCount} street tasks
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  color: "var(--ls-mint-strong)",
                }}
              >
                <BoltIcon size={14} /> Up to +
                {activeDiff.questionCount * activeDiff.xpPerCorrect} XP
              </span>
            </div>

            <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center" }}>
              <button
                type="button"
                onClick={startGame}
                className="ls-btn ls-btn-primary ls-btn-lg"
                style={{ minWidth: 230, justifyContent: "space-between" }}
              >
                <span>Start {config.name}</span>
                <ArrowRightIcon size={16} />
              </button>

              <button
                type="button"
                onClick={chooseDifferentGame}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 7,
                  background: "transparent",
                  border: "none",
                  borderBottom: "1.5px solid var(--ls-royal)",
                  padding: "8px 2px",
                  fontSize: 14,
                  fontWeight: 700,
                  color: "var(--ls-royal)",
                  cursor: "pointer",
                }}
              >
                <HandIcon size={15} /> Flip your hand again
              </button>
            </div>
          </div>

          {/* Right: Open Editorial Topic Brief */}
          <div
            className="ls-editorial-pane-right"
            style={{
              paddingLeft: 24,
              borderLeft: "1.5px solid rgba(7, 80, 170, 0.22)",
              display: "flex",
              flexDirection: "column",
              gap: 14,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <img
                src="/figma/hands-all.svg"
                alt="Saa-Boo-Three hands"
                style={{
                  width: 58,
                  height: 58,
                  objectFit: "contain",
                  mixBlendMode: "multiply",
                }}
              />
              <div>
                <span className="ls-ed-kicker">TODAY&apos;S REVISION CONCEPT</span>
                <strong
                  style={{
                    display: "block",
                    fontSize: 18,
                    color: "var(--ls-royal)",
                    marginTop: 2,
                  }}
                >
                  {currentConcept?.title} ({currentSubject.name})
                </strong>
                <span style={{ fontSize: 12.5, color: "var(--ls-muted)" }}>
                  {currentSubject.chapter}
                </span>
              </div>
            </div>

            {currentConcept?.explanation && (
              <p
                style={{
                  margin: 0,
                  padding: "6px 0 6px 14px",
                  borderLeft: "2.5px solid var(--ls-royal)",
                  fontSize: 13.5,
                  lineHeight: 1.55,
                  color: "var(--ls-ink-secondary)",
                }}
              >
                <strong style={{ color: "var(--ls-royal)" }}>Quick recap: </strong>
                {currentConcept.explanation}
              </p>
            )}

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 12,
                paddingTop: 12,
                borderTop: "1px solid rgba(7, 80, 170, 0.14)",
                fontSize: 12.5,
              }}
            >
              <Link
                href={`/subjects/${currentSubject.slug}?concept=${currentConcept?.id}`}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 5,
                  fontWeight: 700,
                  color: "var(--ls-royal)",
                  textDecoration: "underline",
                }}
              >
                <ArrowLeftIcon size={12} /> View Hopscotch Notes
              </Link>

              <Link
                href={`/ai-screen?q=${encodeURIComponent(
                  `Explain ${currentConcept?.title}`
                )}`}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 5,
                  fontWeight: 700,
                  color: "var(--ls-pink-deep)",
                  textDecoration: "underline",
                }}
              >
                <ChatIcon size={13} /> Ask AI Aunty first →
              </Link>
            </div>
          </div>
        </section>
      </div>
    </StreetShell>
  );
}

"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { StreetShell } from "@/components/StreetShell";
import { FigmaGameArt } from "@/components/FigmaArt";
import { useLearning } from "@/components/LearningProvider";
import { getSubject } from "@/lib/curriculum";
import { games } from "@/lib/games";
import {
  createStudySession,
  readStudySession,
  saveStudySession,
  selectGameForSession,
} from "@/lib/study-session";
import { ctaMap } from "@/lib/cta-map";

const SUBJECT_SWITCH_OPTIONS = [
  { slug: "science", label: "🌿 Biology House" },
  { slug: "mathematics", label: "📐 Maths House" },
  { slug: "english", label: "📖 English House" },
  { slug: "social-science", label: "🏛️ History House" },
];

export default function SaaBooThree() {
  const router = useRouter();
  const { learner, attempts, ready } = useLearning();
  const [studyMode, setStudyMode] = useState<"solo" | "friends">("friends");
  const [flipping, setFlipping] = useState(false);
  const [chant, setChant] = useState<string | null>(null);
  const [stepHand, setStepHand] = useState<number>(0);
  const [backPath, setBackPath] = useState<string>("/hub");
  const [subjectSlug, setSubjectSlug] = useState<string>("science");
  const [conceptId, setConceptId] = useState<string>("roots");
  const [tossedGame, setTossedGame] = useState<string | null>(null);

  useEffect(() => {
    if (!ready) return;
    const params = new URLSearchParams(window.location.search);
    const subjectParam = params.get("subject") || undefined;
    const conceptParam = params.get("concept") || undefined;
    const previousPath = params.get("from") || "/hub";
    setBackPath(previousPath);

    const existing = readStudySession();
    const session = subjectParam
      ? createStudySession(
          learner,
          attempts,
          subjectParam,
          conceptParam,
          previousPath
        )
      : existing || createStudySession(learner, attempts);

    setSubjectSlug(session.subjectSlug || "science");
    setConceptId(session.conceptId || "roots");
    saveStudySession(session);
  }, [ready, learner, attempts]);

  const currentSubject =
    getSubject(subjectSlug, learner?.grade, learner?.board) ||
    getSubject("science", learner?.grade, learner?.board)!;
  const currentConcept =
    currentSubject.concepts.find((c) => c.id === conceptId) ||
    currentSubject.concepts[0];

  function handleSwitchSubject(newSlug: string) {
    const nextSubj =
      getSubject(newSlug, learner?.grade, learner?.board) || currentSubject;
    const firstConcept = nextSubj.concepts[0]?.id || "roots";
    setSubjectSlug(nextSubj.slug);
    setConceptId(firstConcept);
  }

  function handleChooseGame(gameSlug: string) {
    const session =
      readStudySession() ||
      createStudySession(learner, attempts, subjectSlug, conceptId, backPath);
    saveStudySession({
      ...session,
      selectedGame: gameSlug,
      subjectSlug: currentSubject.slug,
      conceptId: currentConcept?.id || conceptId,
      studyMode,
      status: "intro",
    });
    router.push(
      ctaMap.gameIntro(
        gameSlug,
        currentSubject.slug,
        currentConcept?.id || conceptId
      )
    );
  }

  function handleFlip() {
    if (flipping) return;
    setFlipping(true);
    setStepHand(1);
    setChant("Saa...");

    setTimeout(() => {
      setStepHand(2);
      setChant("Boo...");
    }, 450);

    setTimeout(() => {
      setStepHand(3);
      setChant("Three! ✋🤚");
    }, 900);

    setTimeout(() => {
      setStepHand(0);
      setFlipping(false);
      const session =
        readStudySession() ||
        createStudySession(learner, attempts, subjectSlug, conceptId, backPath);
      const selected = selectGameForSession(session, tossedGame || undefined);
      const picked = selected.selectedGame || "catch-catch";
      const gameObj = games.find((g) => g.slug === picked) || games[0];
      setTossedGame(picked);
      setChant(`Tossed: ${gameObj.name}!`);
      saveStudySession({
        ...selected,
        selectedGame: picked,
        studyMode,
      });
    }, 1350);
  }

  const handSvgSrc =
    stepHand === 1
      ? "/figma/hand-1.svg"
      : stepHand === 2
        ? "/figma/hand-2.svg"
        : stepHand === 3
          ? "/figma/hand-3.svg"
          : "/figma/hands-all.svg";

  const classLevel = learner?.classLevel || Number(learner?.grade) || 6;
  const board = learner?.board || "CBSE";

  return (
    <StreetShell bg="#ffffff" backHref={backPath} backLabel="Back to Street">
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        {/* ============================================================
            STAGE 1 — FIGMA SAA-BOO-THREE HAND TOSS & TOPIC SWITCHER
            ============================================================ */}
        <section
          style={{
            display: "grid",
            gridTemplateColumns: "1.28fr 0.72fr",
            gap: 28,
            alignItems: "center",
            padding: "24px 28px",
            borderRadius: 28,
            backgroundColor: "var(--ls-blue-soft)",
            border: "1px solid #d8e2f7",
          }}
        >
          <div>
            {/* Top Context Bar: Solo/Friends Mode + Active Class/Board/House Badge */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: 8,
                marginBottom: 14,
              }}
            >
              <div
                style={{
                  display: "inline-flex",
                  padding: 3,
                  borderRadius: 12,
                  backgroundColor: "#ffffff",
                  border: "1px solid var(--ls-line)",
                  gap: 4,
                }}
              >
                <button
                  type="button"
                  onClick={() => setStudyMode("solo")}
                  style={{
                    padding: "6px 13px",
                    borderRadius: 9,
                    border: "none",
                    backgroundColor:
                      studyMode === "solo" ? "var(--ls-ink)" : "transparent",
                    color:
                      studyMode === "solo"
                        ? "#ffffff"
                        : "var(--ls-ink-secondary)",
                    fontSize: 12,
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  Study by yourself
                </button>

                <button
                  type="button"
                  onClick={() => setStudyMode("friends")}
                  style={{
                    padding: "6px 13px",
                    borderRadius: 9,
                    border: "none",
                    backgroundColor:
                      studyMode === "friends" ? "var(--ls-ink)" : "transparent",
                    color:
                      studyMode === "friends"
                        ? "#ffffff"
                        : "var(--ls-ink-secondary)",
                    fontSize: 12,
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  Study with friends
                </button>
              </div>

              <span className="ls-badge ls-badge-mint">
                ✦ Class {classLevel} •{" "}
                {board === "ICSE"
                  ? classLevel >= 11
                    ? "ISC (CISCE)"
                    : "ICSE (CISCE)"
                  : "CBSE (NCERT)"}{" "}
                • {currentSubject.house} • {currentConcept?.title}
              </span>
            </div>

            <h1 className="ls-h1" style={{ marginBottom: 8 }}>
              Saa, Boo, Three! — Choose Your Street Game
            </h1>

            <p
              className="ls-body"
              style={{
                marginBottom: 18,
                maxWidth: 580,
                fontSize: 14,
              }}
            >
              Flip your hand on <strong>&ldquo;Saa, Boo, Three!&rdquo;</strong>{" "}
              to toss a surprise street game, or pick any of the 5 neighbourhood
              games below to revise <strong>{currentConcept?.title}</strong> (
              {currentSubject.name}).
            </p>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 12,
                alignItems: "center",
              }}
            >
              <button
                type="button"
                onClick={handleFlip}
                disabled={flipping}
                className="ls-btn ls-btn-primary"
                style={{ minHeight: 50, padding: "0 24px", fontSize: 14.5 }}
              >
                <span>
                  {flipping
                    ? chant || "Flipping hands..."
                    : "✋ Flip Your Hand (Saa-Boo-Three Toss)"}
                </span>
              </button>

              {tossedGame && !flipping && (
                <button
                  type="button"
                  onClick={() => handleChooseGame(tossedGame)}
                  className="ls-btn ls-btn-pink"
                  style={{
                    minHeight: 50,
                    padding: "0 22px",
                    fontSize: 14.5,
                    border: "1.5px solid var(--ls-ink)",
                  }}
                >
                  <span>
                    ★ Play {games.find((g) => g.slug === tossedGame)?.name}
                  </span>
                  <span aria-hidden="true">→</span>
                </button>
              )}
            </div>
          </div>

          {/* Right: Interactive Figma Hand-Toss Stage */}
          <div
            onClick={handleFlip}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") handleFlip();
            }}
            title="Click to flip your hand!"
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              height: 225,
              padding: 18,
              borderRadius: 24,
              backgroundColor: "#ffffff",
              border: "1.5px solid rgba(15, 16, 20, 0.08)",
              boxShadow: "var(--ls-shadow-sm)",
              position: "relative",
            }}
          >
            <img
              src={handSvgSrc}
              alt="Kids flipping hands in Saa-Boo-Three"
              style={{
                height: "82%",
                maxWidth: 260,
                objectFit: "contain",
                transform: flipping
                  ? "scale(1.08) rotate(-3deg)"
                  : "scale(1)",
                transition: "transform 0.25s ease",
              }}
            />
            <span
              style={{
                marginTop: 8,
                padding: "5px 14px",
                borderRadius: 999,
                backgroundColor: chant
                  ? "var(--ls-ink)"
                  : "var(--ls-pink-soft)",
                color: chant ? "#ffffff" : "var(--ls-pink-ink)",
                fontSize: 12,
                fontWeight: 700,
              }}
            >
              {chant || "Tap hands to chant Saa, Boo, Three!"}
            </span>
          </div>
        </section>

        {/* ============================================================
            STAGE 2 — THE 5 DISTINCT LEARNING STREET GAMES (PASTEL CARDS)
            ============================================================ */}
        <section>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-end",
              justifyContent: "space-between",
              gap: 12,
              marginBottom: 14,
            }}
          >
            <div>
              <span className="ls-eyebrow">
                5 DISTINCT PLAYGROUND MECHANICS • NOT A STATIC QUIZ
              </span>
              <h2 className="ls-h2" style={{ fontSize: 22, marginTop: 3 }}>
                Or pick a street game directly
              </h2>
            </div>
            <span className="ls-caption" style={{ fontWeight: 600 }}>
              Next step: Choose session difficulty (10 / 15 / 20 mins) →
            </span>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(215px, 1fr))",
              gap: 16,
            }}
          >
            {games.map((g, idx) => {
              const isTossed = tossedGame === g.slug;
              return (
                <div
                  key={g.slug}
                  onClick={() => handleChooseGame(g.slug)}
                  style={{
                    borderRadius: 24,
                    padding: 18,
                    backgroundColor: g.accentBg,
                    border: isTossed
                      ? "2.5px solid var(--ls-ink)"
                      : "1px solid rgba(15, 16, 20, 0.08)",
                    boxShadow: isTossed
                      ? "0 14px 32px rgba(15, 16, 20, 0.14)"
                      : "var(--ls-shadow-xs)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: 12,
                    cursor: "pointer",
                    transition:
                      "transform 0.2s var(--ls-ease), box-shadow 0.2s var(--ls-ease)",
                  }}
                >
                  <div>
                    {/* Top Row: Game Number + Mechanic Badge */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 6,
                        marginBottom: 10,
                      }}
                    >
                      <span
                        style={{
                          fontSize: 10.5,
                          fontWeight: 800,
                          letterSpacing: "0.08em",
                          color: "var(--ls-ink-secondary)",
                        }}
                      >
                        0{idx + 1}
                      </span>
                      <span
                        style={{
                          padding: "3px 9px",
                          borderRadius: 999,
                          backgroundColor: isTossed
                            ? "var(--ls-ink)"
                            : "rgba(255, 255, 255, 0.88)",
                          color: isTossed ? "#ffffff" : "var(--ls-ink)",
                          fontSize: 9.5,
                          fontWeight: 800,
                          letterSpacing: "0.05em",
                        }}
                      >
                        {isTossed ? "★ TOSSED FOR YOU" : g.badgeText}
                      </span>
                    </div>

                    {/* Crisp Illustration Frame */}
                    <div
                      style={{
                        height: 122,
                        borderRadius: 16,
                        backgroundColor: "rgba(255, 255, 255, 0.88)",
                        padding: 8,
                        marginBottom: 12,
                        overflow: "hidden",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <FigmaGameArt gameSlug={g.slug} />
                    </div>

                    <h3
                      style={{
                        margin: "0 0 6px",
                        fontSize: 19,
                        fontWeight: 700,
                        letterSpacing: "-0.02em",
                        color: "var(--ls-ink)",
                      }}
                    >
                      {g.name}
                    </h3>

                    <p
                      style={{
                        margin: 0,
                        fontSize: 12.5,
                        lineHeight: 1.45,
                        color: "var(--ls-ink-secondary)",
                      }}
                    >
                      {g.purpose}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleChooseGame(g.slug);
                    }}
                    className="ls-btn ls-btn-primary ls-btn-sm"
                    style={{
                      width: "100%",
                      justifyContent: "space-between",
                      minHeight: 40,
                    }}
                  >
                    <span>Play {g.name}</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </StreetShell>
  );
}

"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { StreetShell } from "@/components/StreetShell";
import { FigmaGameArt, SaaBooThreeHandsArt } from "@/components/FigmaArt";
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
import { EditorialSectionHeader } from "@/components/EditorialPrimitives";
import {
  OrnamentalSectionEdge,
  StreetGamePrintMark,
} from "@/components/IndianPatterns";
import {
  ArrowRightIcon,
  EditorialStar,
  HandIcon,
} from "@/components/StreetIcons";

const SUBJECT_SWITCH_OPTIONS = [
  { slug: "science", label: "Biology House" },
  { slug: "mathematics", label: "Maths House" },
  { slug: "english", label: "English House" },
  { slug: "social-science", label: "History House" },
];

export default function SaaBooThree() {
  const router = useRouter();
  const { learner, attempts, ready } = useLearning();
  const [studyMode, setStudyMode] = useState<"solo" | "friends">("friends");
  const [flipping, setFlipping] = useState(false);
  const [chant, setChant] = useState<string | null>(null);
  const [stepHand, setStepHand] = useState<number>(0);
  const [palms, setPalms] = useState<("up" | "down")[]>(["up", "down", "up"]);
  const [oddIdx, setOddIdx] = useState<number | null>(null);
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
    const odd = Math.floor(Math.random() * 3);
    const majorityUp = Math.random() > 0.5;
    const nextPalms: ("up" | "down")[] = [0, 1, 2].map((i) =>
      i === odd ? (majorityUp ? "down" : "up") : majorityUp ? "up" : "down"
    );
    setPalms(nextPalms);
    setOddIdx(null);
    setFlipping(true);
    setStepHand(1);
    setChant("Saa...");

    setTimeout(() => {
      setStepHand(2);
      setChant("Boo...");
    }, 460);

    setTimeout(() => {
      setStepHand(3);
      setChant("Three!");
    }, 920);

    setTimeout(() => {
      setStepHand(4);
      setOddIdx(odd);
      setChant("Groups split!");
    }, 1360);

    setTimeout(() => {
      setStepHand(0);
      setOddIdx(null);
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
    }, 2100);
  }

  const classLevel = learner?.classLevel || Number(learner?.grade) || 6;
  const board = learner?.board || "CBSE";

  return (
    <StreetShell fullBleed bg="var(--ls-cream)" backHref={backPath} backLabel="Back to Street">
      <div style={{ display: "flex", flexDirection: "column", gap: "clamp(36px, 4.8vw, 58px)" }}>
        {/* ============================================================
            STAGE 1 — FULL-BLEED ROYAL BLUE SAA-BOO-THREE HAND TOSS
            ============================================================ */}
        <div>
          <section
            className="ls-band-royal-spread"
            style={{ padding: "clamp(32px, 4.5vw, 56px) 0" }}
          >
          <div
            className="ls-container ls-hero-split"
            style={{
              display: "grid",
              gridTemplateColumns: "minmax(0, 1.25fr) minmax(260px, 0.75fr)",
              gap: "clamp(24px, 4vw, 56px)",
              alignItems: "center",
            }}
          >
            <div>
              {/* Top Context Row */}
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  gap: 14,
                  marginBottom: 14,
                }}
              >
                <div
                  style={{
                    display: "inline-flex",
                    borderBottom: "1px solid rgba(255, 248, 220, 0.35)",
                    gap: 14,
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setStudyMode("solo")}
                    style={{
                      padding: "4px 2px 6px",
                      border: "none",
                      borderBottom:
                        studyMode === "solo"
                          ? "2px solid var(--ls-cream)"
                          : "2px solid transparent",
                      background: "transparent",
                      color:
                        studyMode === "solo"
                          ? "var(--ls-cream)"
                          : "rgba(255, 248, 220, 0.68)",
                      fontSize: 12.5,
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
                      padding: "4px 2px 6px",
                      border: "none",
                      borderBottom:
                        studyMode === "friends"
                          ? "2px solid var(--ls-cream)"
                          : "2px solid transparent",
                      background: "transparent",
                      color:
                        studyMode === "friends"
                          ? "var(--ls-cream)"
                          : "rgba(255, 248, 220, 0.68)",
                      fontSize: 12.5,
                      fontWeight: 700,
                      cursor: "pointer",
                    }}
                  >
                    Study with friends
                  </button>
                </div>
              </div>

              <h1
                className="ls-h1"
                style={{
                  color: "var(--ls-cream)",
                  marginBottom: 10,
                }}
              >
                Saa, Boo, Three! — Choose Your Street Game
              </h1>

              <p
                style={{
                  margin: "0 0 22px",
                  maxWidth: 580,
                  fontSize: 15,
                  lineHeight: 1.58,
                  color: "rgba(255, 248, 220, 0.9)",
                }}
              >
                Flip your hand on <strong>&ldquo;Saa, Boo, Three!&rdquo;</strong>{" "}
                to toss a surprise street game, or pick any neighbourhood game
                below to revise <strong>{currentConcept?.title}</strong> (
                {currentSubject.name}).
              </p>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 14,
                  alignItems: "center",
                }}
              >
                <button
                  type="button"
                  onClick={handleFlip}
                  disabled={flipping}
                  className="ls-btn"
                  style={{
                    minHeight: 50,
                    padding: "0 24px",
                    fontSize: 14.5,
                    backgroundColor: "var(--ls-cream)",
                    color: "var(--ls-royal)",
                    borderColor: "var(--ls-cream)",
                  }}
                >
                  <HandIcon size={16} />
                  <span>
                    {flipping
                      ? chant || "Flipping hands..."
                      : "Flip Your Hand (Saa-Boo-Three Toss)"}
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
                      borderColor: "var(--ls-cream)",
                    }}
                  >
                    <span>
                      Play {games.find((g) => g.slug === tossedGame)?.name}
                    </span>
                    <ArrowRightIcon size={15} />
                  </button>
                )}
              </div>
            </div>

            {/* Right: Integrated Cream Hand-Toss Stage */}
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
                padding: "18px 20px 16px",
                borderRadius: "140px 140px 28px 28px",
                backgroundColor: "var(--ls-cream)",
                position: "relative",
              }}
            >
              <SaaBooThreeHandsArt
                step={stepHand}
                flipping={flipping}
                chant={chant}
                palms={palms}
                oddIdx={oddIdx}
              />
              <span
                style={{
                  marginTop: 10,
                  fontSize: 12.5,
                  fontWeight: 800,
                  color: chant ? "var(--ls-royal)" : "var(--ls-pink-deep)",
                  letterSpacing: "0.02em",
                }}
              >
                {chant || "Tap hands to chant Saa, Boo, Three!"}
              </span>
            </div>
          </div>
          </section>
          <OrnamentalSectionEdge variant="scallop-stamp" />
        </div>

        {/* ============================================================
            STAGE 2 — OPEN EDITORIAL STREET GAME INDEX ON WARM CREAM
            ============================================================ */}
        <section className="ls-container">
          <div style={{ marginBottom: 20 }}>
            <EditorialSectionHeader
              numeral="02"
              kicker="Choose A Street Game"
              title="Or pick a street game directly"
              action={
                <span className="ls-caption" style={{ fontWeight: 700, color: "var(--ls-royal)" }}>
                  Next: Choose difficulty (10 / 15 / 20 mins) →
                </span>
              }
            />
          </div>

          <div className="ls-games-row-5">
            {games.map((g, idx) => {
              const isTossed = tossedGame === g.slug;
              return (
                <div
                  key={g.slug}
                  role="button"
                  tabIndex={0}
                  onClick={() => handleChooseGame(g.slug)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleChooseGame(g.slug);
                    }
                  }}
                  className="ls-game-col"
                  style={{
                    backgroundColor: isTossed
                      ? "rgba(22, 75, 131, 0.06)"
                      : "transparent",
                    borderTop: isTossed
                      ? "3px solid var(--ls-ochre)"
                      : "3px solid transparent",
                  }}
                >
                  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 8,
                      }}
                    >
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          fontFamily: "var(--ls-font-display)",
                          fontSize: 30,
                          lineHeight: 1,
                          color: isTossed
                            ? "var(--ls-royal)"
                            : "rgba(22, 75, 131, 0.38)",
                        }}
                      >
                        <span>0{idx + 1}</span>
                      </span>
                      <span
                        style={{
                          fontSize: 9.5,
                          fontWeight: 800,
                          letterSpacing: "0.08em",
                          textTransform: "uppercase",
                          color: isTossed ? "var(--ls-ochre-ink)" : "var(--ls-royal)",
                          textAlign: "right",
                        }}
                      >
                        {isTossed ? "★ TOSSED" : g.badgeText}
                      </span>
                    </div>

                    {/* Open Transparent Game Illustration */}
                    <div
                      style={{
                        height: 196,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <FigmaGameArt gameSlug={g.slug} />
                    </div>

                    <div>
                      <h3 className="ls-h2" style={{ margin: "0 0 6px", fontSize: 19, lineHeight: 1.15 }}>
                        {g.name}
                      </h3>
                      <p
                        style={{
                          margin: 0,
                          fontSize: 12.5,
                          lineHeight: 1.48,
                          color: "var(--ls-ink-secondary)",
                        }}
                      >
                        {g.purpose}
                      </p>
                    </div>
                  </div>

                  {/* Action */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleChooseGame(g.slug);
                    }}
                    className={`${
                      isTossed ? "ls-btn ls-btn-primary" : "ls-btn ls-btn-secondary"
                    } ls-btn-sm`}
                    style={{
                      width: "100%",
                      justifyContent: "space-between",
                      padding: "0 12px",
                      gap: 6,
                      fontSize: 11.5,
                      minWidth: 0,
                      overflow: "hidden",
                    }}
                  >
                    <span
                      style={{
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      Play {g.name}
                    </span>
                    <ArrowRightIcon size={13} style={{ flexShrink: 0 }} />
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

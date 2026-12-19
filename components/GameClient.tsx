"use client";

import Link from "next/link";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  getDifficultyConfig,
  type DifficultyMode,
  type GameConfig,
} from "@/lib/games";
import { getSubject, hasGroundedContent, type Concept } from "@/lib/curriculum";
import { bestNextConcept } from "@/lib/progress";
import {
  readStudySession,
  saveStudySession,
  type SessionRoundRecord,
} from "@/lib/study-session";
import {
  FigmaHouseArt,
  FigmaRunnerSprite,
  FigmaSchoolBusArt,
  FigmaSuspectSprite,
} from "./FigmaArt";
import { useLearning } from "./LearningProvider";
import { ctaMap } from "@/lib/cta-map";

const SIMON_ACTIONS = ["JUMP", "CLAP", "TURN", "STOMP"] as const;

const OPTION_TINTS = [
  { bg: "#EAEFE7", border: "#7A9472", label: "#2C412A" }, // muted sage
  { bg: "#E6EDF3", border: "#6C89A3", label: "#164B83" }, // muted dusty blue
  { bg: "#F5EFE0", border: "#B98B55", label: "#57461A" }, // muted ochre
  { bg: "#F5E9E7", border: "#B07870", label: "#5E2B26" }, // muted dusty rose
];

function StudyStreetCrownIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 24"
      aria-hidden="true"
      style={{ display: "inline-block", verticalAlign: "middle" }}
    >
      <path
        d="M3 20 L1 7 L8 13 L14 3 L20 13 L27 7 L25 20 Z"
        fill="#D2AE68"
        stroke="#4E3E34"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="14" cy="3" r="2" fill="#C26C4A" stroke="#4E3E34" strokeWidth="1.2" />
      <circle cx="1.5" cy="7" r="1.6" fill="#91A9BD" stroke="#4E3E34" strokeWidth="1.1" />
      <circle cx="26.5" cy="7" r="1.6" fill="#C58F87" stroke="#4E3E34" strokeWidth="1.1" />
    </svg>
  );
}

function SimonSaysCharacterPose({
  pose,
}: {
  pose: "idle" | "JUMP" | "CLAP" | "TURN" | "STOMP" | "stumble";
}) {
  const isJump = pose === "JUMP";
  const isClap = pose === "CLAP";
  const isTurn = pose === "TURN";
  const isStomp = pose === "STOMP";
  const isStumble = pose === "stumble";

  return (
    <svg
      viewBox="0 0 110 124"
      width="110"
      height="120"
      aria-label={`Character performing ${pose}`}
      style={{ display: "block", overflow: "visible" }}
    >
      {/* Ground shadow */}
      <ellipse
        cx="55"
        cy="114"
        rx={isJump ? 14 : 22}
        ry={isJump ? 4 : 6}
        fill="rgba(44, 34, 30, 0.16)"
      />

      {/* Turn circular arc */}
      {isTurn && (
        <path
          d="M24 102 C18 112 92 112 86 102"
          fill="none"
          stroke="#164B83"
          strokeWidth="2.2"
          strokeDasharray="4 3"
          strokeLinecap="round"
        />
      )}

      {/* Stomp ground impact ticks */}
      {isStomp && (
        <g stroke="#C26C4A" strokeWidth="2.2" strokeLinecap="round">
          <line x1="64" y1="112" x2="72" y2="108" />
          <line x1="66" y1="116" x2="75" y2="117" />
          <line x1="42" y1="112" x2="34" y2="108" />
        </g>
      )}

      {/* Character group — Lineless Image-2 flat-gouache Indian editorial character */}
      <g
        transform={`translate(0, ${isJump ? -16 : 0}) rotate(${isStumble ? -14 : 0} 55 80)`}
        style={{ transition: "transform 0.28s cubic-bezier(0.34, 1.56, 0.64, 1)" }}
      >
        {/* Legs & chappal sandals (lineless warm brown skin) */}
        {isJump ? (
          <>
            <path d="M49 80 L41 94 L45 103" fill="none" stroke="#C4865C" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M61 80 L69 94 L65 103" fill="none" stroke="#B6784F" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" />
            <ellipse cx="45" cy="104.5" rx="3.8" ry="1.9" fill="#6E442C" />
            <ellipse cx="65" cy="104.5" rx="3.8" ry="1.9" fill="#6E442C" />
          </>
        ) : isStomp ? (
          <>
            <line x1="48.5" y1="80" x2="47.5" y2="109" stroke="#C4865C" strokeWidth="5.2" strokeLinecap="round" />
            <path d="M61.5 80 L73 91 L69.5 104" fill="none" stroke="#B6784F" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" />
            <ellipse cx="47" cy="110.5" rx="4" ry="1.9" fill="#6E442C" />
            <ellipse cx="70" cy="105.5" rx="4" ry="1.9" fill="#6E442C" />
          </>
        ) : (
          <>
            <line x1="48.5" y1="80" x2="47" y2="109" stroke="#C4865C" strokeWidth="5.2" strokeLinecap="round" />
            <line x1="61.5" y1="80" x2="63" y2="109" stroke="#B6784F" strokeWidth="5.2" strokeLinecap="round" />
            <ellipse cx="46.5" cy="110.5" rx="4" ry="1.9" fill="#6E442C" />
            <ellipse cx="63.5" cy="110.5" rx="4" ry="1.9" fill="#6E442C" />
          </>
        )}

        {/* Pinstriped Deep Indigo-Navy Pleated Skirt (Image-2 reference, zero black stroke) */}
        <path d="M43 66 L67 66 L71 84 L39 84 Z" fill="#283558" />
        <g stroke="rgba(196, 210, 240, 0.42)" strokeWidth="0.9">
          <line x1="46" y1="67" x2="43.5" y2="83" />
          <line x1="50.5" y1="67" x2="49.5" y2="83" />
          <line x1="55" y1="67" x2="55" y2="83" />
          <line x1="59.5" y1="67" x2="60.5" y2="83" />
          <line x1="64" y1="67" x2="66.5" y2="83" />
        </g>

        {/* Arms matching the exact pose */}
        {isJump ? (
          <>
            <line x1="43" y1="45" x2="28" y2="25" stroke="#C4865C" strokeWidth="4.8" strokeLinecap="round" />
            <line x1="67" y1="45" x2="82" y2="25" stroke="#B6784F" strokeWidth="4.8" strokeLinecap="round" />
          </>
        ) : isClap ? (
          <>
            <path d="M43 45 L48 58 L54 54" fill="none" stroke="#C4865C" strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M67 45 L62 58 L56 54" fill="none" stroke="#B6784F" strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round" />
            <g stroke="#E86C4A" strokeWidth="1.9" strokeLinecap="round">
              <line x1="55" y1="45" x2="55" y2="39" />
              <line x1="48" y1="48" x2="44" y2="43" />
              <line x1="62" y1="48" x2="66" y2="43" />
            </g>
          </>
        ) : isTurn ? (
          <>
            <line x1="43" y1="45" x2="29" y2="60" stroke="#C4865C" strokeWidth="4.8" strokeLinecap="round" />
            <line x1="67" y1="45" x2="81" y2="56" stroke="#B6784F" strokeWidth="4.8" strokeLinecap="round" />
          </>
        ) : (
          <>
            <line x1="43" y1="45" x2="35" y2="66" stroke="#C4865C" strokeWidth="4.8" strokeLinecap="round" />
            <line x1="67" y1="45" x2="75" y2="66" stroke="#B6784F" strokeWidth="4.8" strokeLinecap="round" />
          </>
        )}

        {/* Coral-Vermilion Cotton Kurta Top with Ivory Trim (Image-2 reference, lineless) */}
        <path d="M43 42 C43 40.5 67 40.5 67 42 L68.5 67 L41.5 67 Z" fill="#E86C4A" />
        <path d="M52 41.2 L55 46.5 L58 41.2" fill="none" stroke="#F6EFE2" strokeWidth="1.3" strokeLinecap="round" />
        <line x1="42" y1="65.5" x2="68" y2="65.5" stroke="#F6EFE2" strokeWidth="1.2" />

        {/* Twin Jet-Black Braids & Coral Ribbons + Natural-Proportioned Lineless Head */}
        <path d={`M${isTurn ? 50 : 47} 30 C${isTurn ? 46 : 43} 35 ${isTurn ? 45 : 42} 41 ${isTurn ? 46 : 43} 45 C${isTurn ? 48 : 45} 45 ${isTurn ? 49 : 46} 39 ${isTurn ? 51 : 48} 32 Z`} fill="#1A1B20" />
        <path d={`M${isTurn ? 66 : 63} 30 C${isTurn ? 70 : 67} 35 ${isTurn ? 71 : 68} 41 ${isTurn ? 70 : 67} 45 C${isTurn ? 68 : 65} 45 ${isTurn ? 67 : 64} 39 ${isTurn ? 65 : 62} 32 Z`} fill="#1A1B20" />
        <circle cx={isTurn ? 46.2 : 43.2} cy="44.5" r="2" fill="#DF9A3E" />
        <circle cx={isTurn ? 69.8 : 66.8} cy="44.5" r="2" fill="#DF9A3E" />

        <rect x={isTurn ? 56 : 52.5} y="36" width="5" height="6" rx="2" fill="#B6784F" />
        <ellipse cx={isTurn ? 58.5 : 55} cy="27.5" rx="8.6" ry="9.5" fill="#C4865C" />
        <path d={`M${isTurn ? 49.8 : 46.3} 27.5 C${isTurn ? 49.5 : 46} 19.5 ${isTurn ? 54 : 50.5} 17 ${isTurn ? 58.5 : 55} 17 C${isTurn ? 63 : 59.5} 17 ${isTurn ? 67.5 : 64} 19.5 ${isTurn ? 67.2 : 63.7} 27.5 C${isTurn ? 65 : 61.5} 23.5 ${isTurn ? 61.8 : 58.3} 22 ${isTurn ? 58.5 : 55} 22.5 C${isTurn ? 55.2 : 51.7} 22 ${isTurn ? 52 : 48.5} 23.5 ${isTurn ? 49.8 : 46.3} 27.5 Z`} fill="#1A1B20" />
        {/* Minimalist Image-2 dark eye-slit arcs & warm smile */}
        <path d={`M${isTurn ? 56.5 : 50.2} 27 Q${isTurn ? 58 : 51.8} 25.7 ${isTurn ? 59.5 : 53.4} 27`} fill="none" stroke="#1E1B1C" strokeWidth="1.3" strokeLinecap="round" />
        <path d={`M${isTurn ? 61.8 : 56.6} 27 Q${isTurn ? 63.3 : 58.2} 25.7 ${isTurn ? 64.8 : 59.8} 27`} fill="none" stroke="#1E1B1C" strokeWidth="1.3" strokeLinecap="round" />
        <path d={`M${isTurn ? 58.5 : 52.5} 31.5 Q${isTurn ? 60.8 : 55} 33.2 ${isTurn ? 63 : 57.5} 31.5`} fill="none" stroke="#8C3D32" strokeWidth="1.25" strokeLinecap="round" />
      </g>
    </svg>
  );
}
type SimonAction = (typeof SIMON_ACTIONS)[number];

type RoundTask = {
  roundNumber: number;
  concept: Concept;
  prompt: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  misconception: string;
  // Simon Says specific fields
  simonCommandText?: string;
  simonTargetAction?: SimonAction;
  simonHasPrefix?: boolean;
};

/**
 * Ensures every question has 4 distinct curriculum options
 */
function buildFourOptions(
  concept: Concept,
  allConcepts: Concept[],
  roundIndex: number
): string[] {
  const base = [...concept.question.options];
  for (const other of allConcepts) {
    if (base.length >= 4) break;
    const candidate = other.question.answer;
    if (candidate && !base.includes(candidate)) {
      base.push(candidate);
    }
  }
  const fallbacks = ["Cell wall", "Cytoplasm", "Chloroplast", "Vacuole"];
  for (const fb of fallbacks) {
    if (base.length >= 4) break;
    if (!base.includes(fb)) base.push(fb);
  }
  const four = base.slice(0, 4);
  // Deterministic rotation so the correct answer is not always first
  return four.map((_, idx) => four[(idx + roundIndex) % four.length]);
}

function buildRoundTask(
  mode: string,
  roundIndex: number,
  concept: Concept,
  allConcepts: Concept[]
): RoundTask {
  const q = concept.question;
  const fourOptions = buildFourOptions(concept, allConcepts, roundIndex);

  if (mode === "simon-says") {
    const action = SIMON_ACTIONS[roundIndex % SIMON_ACTIONS.length];
    // Alternate between "Simon says [ACTION]" and "[ACTION]" (without Simon says)
    const hasSimonPrefix = roundIndex % 3 !== 1;
    const commandText = hasSimonPrefix ? `Simon says ${action}` : `${action}`;

    return {
      roundNumber: roundIndex + 1,
      concept,
      prompt: commandText,
      options: [...SIMON_ACTIONS],
      correctAnswer: hasSimonPrefix ? action : "DO_NOT_ACT",
      explanation: hasSimonPrefix
        ? `Great reflexes! Because the instruction began with "Simon says ${action}", performing ${action} was right. (${concept.title}: ${concept.explanation})`
        : `Sharp attention! The instruction was just "${action}" without "Simon says", so holding still was correct! (${concept.title}: ${concept.explanation})`,
      misconception: concept.misconception,
      simonCommandText: commandText,
      simonTargetAction: action,
      simonHasPrefix: hasSimonPrefix,
    };
  }

  return {
    roundNumber: roundIndex + 1,
    concept,
    prompt: q.prompt,
    options: fourOptions,
    correctAnswer: q.answer,
    explanation: q.explanation,
    misconception: concept.misconception,
  };
}

export default function GameClient({
  config,
  subjectSlug = "science",
  conceptId = "",
  difficultyParam,
}: {
  config: GameConfig;
  subjectSlug?: string;
  conceptId?: string;
  difficultyParam?: string;
}) {
  const router = useRouter();
  const { learner, attempts, recordAttempt, markConceptMastered, ready } =
    useLearning();

  const [difficultyMode, setDifficultyMode] = useState<DifficultyMode>(
    (difficultyParam as DifficultyMode) || "simple"
  );

  useEffect(() => {
    if (difficultyParam) {
      setDifficultyMode(difficultyParam as DifficultyMode);
      return;
    }
    const saved = readStudySession();
    if (saved?.difficultyMode) {
      setDifficultyMode(saved.difficultyMode);
    }
  }, [difficultyParam]);

  const diffCfg = useMemo(
    () => getDifficultyConfig(difficultyMode),
    [difficultyMode]
  );

  const subject =
    getSubject(subjectSlug, learner?.grade, learner?.board) ||
    getSubject("science", learner?.grade, learner?.board)!;

  // Build ordered sequence of concepts for the session
  const orderedConcepts = useMemo(() => {
    const all = subject.concepts;
    const primary =
      all.find((c) => c.id === conceptId) ||
      bestNextConcept(all, attempts) ||
      all[0];
    const rest = all.filter((c) => c.id !== primary.id);
    const pool = [primary, ...rest];
    const list: Concept[] = [];
    for (let i = 0; i < diffCfg.questionCount; i++) {
      list.push(pool[i % pool.length]);
    }
    return list;
  }, [subject.concepts, conceptId, attempts, diffCfg.questionCount]);

  const [roundIdx, setRoundIdx] = useState(0);
  const [xpEarned, setXpEarned] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [feedback, setFeedback] = useState("");
  const [roundStartedAt, setRoundStartedAt] = useState<number>(Date.now());
  const sessionStartRef = useRef<number>(Date.now());
  const [sessionElapsedSec, setSessionElapsedSec] = useState(0);
  const [roundRecords, setRoundRecords] = useState<SessionRoundRecord[]>([]);
  const [showHintInBar, setShowHintInBar] = useState(false);
  const [gamePaused, setGamePaused] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [confirmRestart, setConfirmRestart] = useState(false);
  const [soundMuted, setSoundMuted] = useState(false);

  // Resume unfinished game session if ?resume=1 was passed from Scenario C
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    if (params.get("resume") !== "1") return;
    const saved = readStudySession();
    const savedRounds = saved?.roundResults || [];
    if (saved && saved.status === "playing" && savedRounds.length > 0) {
      const nextIdx = Math.min(orderedConcepts.length - 1, savedRounds.length);
      setRoundRecords(savedRounds);
      setRoundIdx(nextIdx);
      setXpEarned(saved.xpEarned || 0);
    }
  }, [orderedConcepts.length]);

  // ============================================================
  // GAME-SPECIFIC VISUAL MECHANIC STATES
  // ============================================================

  // 1. CATCH CATCH: 4 runners moving slowly across the screen (0..100%)
  const [runnerX, setRunnerX] = useState<number[]>([6, 14, 4, 11]);
  const [runnerCaughtState, setRunnerCaughtState] = useState<
    "running" | "caught" | "escaped"
  >("running");

  // 2. COPS & ROBBERS: Police & Robber positions on the street chase scene
  const [policePos, setPolicePos] = useState<number>(18);
  const [robberPos, setRobberPos] = useState<number>(52);
  const [chaseOutcome, setChaseOutcome] = useState<
    "chasing" | "caught" | "escaped"
  >("chasing");

  // 3. SIMON SAYS: Central character pose + beat timer for non-"Simon says" commands
  const [simonPose, setSimonPose] = useState<
    "idle" | "JUMP" | "CLAP" | "TURN" | "STOMP" | "stumble"
  >("idle");
  const [simonWaitProgress, setSimonWaitProgress] = useState<number>(0);

  // 4. KING: Learner progression steps toward the King's Throne (0..totalRounds)
  const [kingStep, setKingStep] = useState<number>(0);
  const [kingLastMove, setKingLastMove] = useState<
    "idle" | "forward" | "blocked"
  >("idle");

  // 5. HIDE & SEEK: Revealed hiding places & second-chance support on Simple mode
  const [openedSpots, setOpenedSpots] = useState<string[]>([]);
  const [hideSeekHintMsg, setHideSeekHintMsg] = useState<string | null>(null);
  const [hadWrongPeekThisRound, setHadWrongPeekThisRound] =
    useState<boolean>(false);

  const totalRounds = orderedConcepts.length;
  const currentConcept = orderedConcepts[roundIdx] || orderedConcepts[0];
  const mode = config.slug;

  const currentTask = useMemo(
    () =>
      buildRoundTask(mode, roundIdx, currentConcept, subject.concepts),
    [mode, roundIdx, currentConcept, subject.concepts]
  );

  // Session clock (pauses cleanly when gamePaused)
  useEffect(() => {
    if (gamePaused) return;
    const timer = setInterval(() => {
      setSessionElapsedSec((s) => s + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [gamePaused]);

  // Reset per-round states
  useEffect(() => {
    setRoundStartedAt(Date.now());
    setRunnerX([5, 13, 3, 10]);
    setRunnerCaughtState("running");
    setPolicePos(18);
    setRobberPos(50);
    setChaseOutcome("chasing");
    setSimonPose("idle");
    setSimonWaitProgress(0);
    setKingLastMove("idle");
    setOpenedSpots([]);
    setHideSeekHintMsg(null);
    setHadWrongPeekThisRound(false);
  }, [roundIdx]);

  // ============================================================
  // 1. CATCH CATCH ANIMATION LOOP (Slow, readable runner movement)
  // ============================================================
  useEffect(() => {
    if (mode !== "catch-catch" || selected || gamePaused) return;
    // Slow, comfortable speeds that scale gently with difficulty
    const baseSpeeds = [0.24, 0.19, 0.27, 0.21].map(
      (s) => s * diffCfg.paceMultiplier
    );
    const interval = setInterval(() => {
      setRunnerX((prev) =>
        prev.map((x, idx) => {
          const next = x + baseSpeeds[idx % baseSpeeds.length];
          // Loop gently from left if a runner reaches the far right edge
          return next > 72 ? 4 : next;
        })
      );
    }, 50);
    return () => clearInterval(interval);
  }, [mode, selected, gamePaused, diffCfg.paceMultiplier]);

  // ============================================================
  // 2. COPS & ROBBERS AMBIENT CHASE LOOP
  // ============================================================
  useEffect(() => {
    if (mode !== "cops-robbers" || selected || gamePaused) return;
    const interval = setInterval(() => {
      setRobberPos((r) => {
        const next = r + 0.12 * diffCfg.paceMultiplier;
        return next > 74 ? 48 : next;
      });
    }, 60);
    return () => clearInterval(interval);
  }, [mode, selected, gamePaused, diffCfg.paceMultiplier]);

  // ============================================================
  // 3. SIMON SAYS: MATCH CHARACTER DEMO POSE & AUTO-PASS TIMER
  // ============================================================
  useEffect(() => {
    if (mode !== "simon-says" || selected || gamePaused) return;
    if (currentTask.simonTargetAction) {
      const demoTimer = setTimeout(() => {
        setSimonPose(currentTask.simonTargetAction!);
      }, 220);
      return () => clearTimeout(demoTimer);
    }
  }, [mode, roundIdx, selected, gamePaused, currentTask.simonTargetAction]);

  useEffect(() => {
    if (mode !== "simon-says" || selected || gamePaused) return;
    if (currentTask.simonHasPrefix) return;

    // When instruction does NOT contain "Simon says", waiting 4.5s without pressing the action counts as passing!
    const totalWaitMs = Math.round(4500 / diffCfg.paceMultiplier);
    const stepMs = 100;
    let elapsed = 0;

    const interval = setInterval(() => {
      elapsed += stepMs;
      const pct = Math.min(100, Math.round((elapsed / totalWaitMs) * 100));
      setSimonWaitProgress(pct);
      if (elapsed >= totalWaitMs) {
        clearInterval(interval);
        handleCommitAnswer("DO_NOT_ACT");
      }
    }, stepMs);

    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    mode,
    roundIdx,
    selected,
    gamePaused,
    currentTask.simonHasPrefix,
    diffCfg.paceMultiplier,
  ]);

  if (!ready) {
    return <main className="page-loading">Setting up your street game…</main>;
  }

  if (!learner || !hasGroundedContent(learner, subject)) {
    return (
      <main className="empty-state">
        <h1>Choose your subject house first.</h1>
        <Link className="black-button" href="/hub">
          Back to Learning Street →
        </Link>
      </main>
    );
  }

  function handleRestartSession() {
    setRoundIdx(0);
    setXpEarned(0);
    setSelected(null);
    setFeedback("");
    setRoundRecords([]);
    setSessionElapsedSec(0);
    sessionStartRef.current = Date.now();
    setRoundStartedAt(Date.now());
    setRunnerX([5, 13, 3, 10]);
    setRunnerCaughtState("running");
    setPolicePos(18);
    setRobberPos(50);
    setChaseOutcome("chasing");
    setSimonPose("idle");
    setSimonWaitProgress(0);
    setKingStep(0);
    setKingLastMove("idle");
    setOpenedSpots([]);
    setHideSeekHintMsg(null);
    setHadWrongPeekThisRound(false);
    setConfirmRestart(false);
    setSettingsOpen(false);
    setGamePaused(false);
  }

  function toggleHidingSpot(option: string) {
    if (selected || gamePaused) return;
    setOpenedSpots((prev) =>
      prev.includes(option) ? prev.filter((o) => o !== option) : [...prev, option]
    );
  }

  function handleCommitAnswer(answer: string, forceIncorrect = false) {
    if (selected || gamePaused) return;
    setSelected(answer);

    const isCorrect = !forceIncorrect && answer === currentTask.correctAnswer;
    const responseTimeMs = Math.max(300, Date.now() - roundStartedAt);
    const difficultyNum =
      difficultyMode === "hard" ? 4 : difficultyMode === "intermediate" ? 2 : 1;

    // Update game-specific visual outcomes
    if (mode === "catch-catch") {
      setRunnerCaughtState(isCorrect ? "caught" : "escaped");
    } else if (mode === "cops-robbers") {
      if (isCorrect) {
        setChaseOutcome("caught");
        setPolicePos(robberPos - 4);
      } else {
        setChaseOutcome("escaped");
        setRobberPos(90);
      }
    } else if (mode === "simon-says") {
      if (isCorrect) {
        setSimonPose(
          answer === "DO_NOT_ACT"
            ? "idle"
            : (answer as "JUMP" | "CLAP" | "TURN" | "STOMP")
        );
      } else {
        setSimonPose("stumble");
      }
    } else if (mode === "king") {
      if (isCorrect) {
        setKingStep((s) => Math.min(totalRounds, s + 1));
        setKingLastMove("forward");
      } else {
        setKingStep((s) =>
          difficultyMode === "hard" ? Math.max(0, s - 1) : s
        );
        setKingLastMove("blocked");
      }
    }

    recordAttempt({
      subject: subject.name,
      conceptId: currentConcept.id,
      conceptTitle: currentConcept.title,
      game: config.slug,
      correct: isCorrect,
      responseTimeMs,
      difficulty: difficultyNum,
    });

    const newRecord: SessionRoundRecord = {
      round: roundIdx + 1,
      conceptId: currentConcept.id,
      conceptTitle: currentConcept.title,
      subjectName: subject.name,
      subjectSlug: subject.slug,
      prompt:
        mode === "simon-says"
          ? `${currentTask.prompt} (${currentConcept.title})`
          : currentTask.prompt,
      selectedAnswer:
        answer === "DO_NOT_ACT" ? "Held still (Did not perform)" : answer,
      correctAnswer:
        currentTask.correctAnswer === "DO_NOT_ACT"
          ? "Hold still (Simon didn't say!)"
          : currentTask.correctAnswer,
      correct: isCorrect,
      explanation: currentTask.explanation,
      misconception: currentTask.misconception,
      responseTimeMs,
    };

    const nextRecords = [...roundRecords, newRecord];
    setRoundRecords(nextRecords);

    if (isCorrect) {
      setXpEarned((x) => x + diffCfg.xpPerCorrect);
      setFeedback(currentTask.explanation);
    } else {
      setFeedback(
        `${currentTask.explanation} Note: ${currentTask.misconception}`
      );
    }

    const existingSession = readStudySession();
    if (existingSession) {
      saveStudySession({
        ...existingSession,
        roundResults: nextRecords,
        xpEarned: isCorrect ? xpEarned + diffCfg.xpPerCorrect : xpEarned,
      });
    }
  }

  function handleSearchHidingSpot(option: string) {
    if (selected || gamePaused) return;
    if (!openedSpots.includes(option)) {
      setOpenedSpots((prev) => [...prev, option]);
    }

    const isRightSpot = option === currentTask.correctAnswer;
    if (isRightSpot) {
      setHideSeekHintMsg(null);
      handleCommitAnswer(option, hadWrongPeekThisRound);
      return;
    }

    // Wrong hiding place selected!
    // On SIMPLE mode, give the user 1 opportunity to keep seeking while recording that they needed a retry
    if (difficultyMode === "simple" && !hadWrongPeekThisRound) {
      setHadWrongPeekThisRound(true);
      setHideSeekHintMsg(
        `Wrong hiding place! "${option}" was hiding here, not the answer. Try searching one more hiding spot!`
      );
      return;
    }

    setHideSeekHintMsg(null);
    handleCommitAnswer(option, true);
  }

  function handleNextRound() {
    if (roundIdx + 1 >= totalRounds) {
      const correctCount = roundRecords.filter((r) => r.correct).length;
      const totalElapsed = Math.max(
        1,
        Math.floor((Date.now() - sessionStartRef.current) / 1000)
      );

      const conceptIdsAttempted = Array.from(
        new Set(roundRecords.map((r) => r.conceptId))
      );
      let stonesCount = 0;
      for (const cid of conceptIdsAttempted) {
        const conceptRounds = roundRecords.filter((r) => r.conceptId === cid);
        if (
          conceptRounds.length > 0 &&
          conceptRounds.every((r) => r.correct)
        ) {
          stonesCount += 1;
          markConceptMastered(cid, 10);
        }
      }

      const existing = readStudySession();
      saveStudySession({
        ...(existing || {
          id: `${Date.now()}`,
          studentName: learner?.name || "Learner",
          subjectSlug: subject.slug,
          conceptId: currentConcept.id,
          selectedGame: config.slug,
          startedAt: new Date(sessionStartRef.current).toISOString(),
        }),
        selectedGame: config.slug,
        subjectSlug: subject.slug,
        conceptId: currentConcept.id,
        difficultyMode,
        sessionLengthMinutes: diffCfg.durationMinutes,
        totalPlannedQuestions: totalRounds,
        elapsedSeconds: totalElapsed,
        xpEarned,
        stonesEarned: stonesCount,
        roundResults: roundRecords,
        status: "complete",
      });

      router.push(
        ctaMap.gameResult(
          config.slug,
          subject.slug,
          currentConcept.id,
          correctCount,
          totalRounds,
          difficultyMode
        )
      );
      return;
    }

    setRoundIdx((r) => r + 1);
    setSelected(null);
    setFeedback("");
    setShowHintInBar(false);
  }

  const formatClock = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  const correctSoFar = roundRecords.filter((r) => r.correct).length;

  return (
    <main
      style={{
        height: "100vh",
        maxHeight: "100vh",
        overflow: "hidden",
        backgroundColor: "#ffffff",
        fontFamily: "'DM Sans', sans-serif",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* ============================================================
          TOP NAVIGATION / SESSION PROGRESS BAR (FIGMA DESIGN SYSTEM)
          ============================================================ */}
      <header
        style={{
          height: 58,
          borderBottom: "1px solid rgba(22, 75, 131, 0.14)",
          padding: "0 var(--ls-page-pad-x)",
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-end",
          gap: 14,
          backgroundColor: "var(--ls-cream)",
          flexShrink: 0,
        }}
      >
        <span
          style={{
            fontSize: 13.5,
            fontWeight: 800,
            color: "#164B83",
            fontVariantNumeric: "tabular-nums",
            backgroundColor: "#F7F4EC",
            padding: "6px 12px",
            borderRadius: 999,
            border: "1px solid rgba(22, 75, 131, 0.16)",
          }}
        >
          ◴ {formatClock(sessionElapsedSec)}
        </span>
        <button
          type="button"
          aria-label="Game Settings"
          title="Game Settings (Pause, Restart, Instructions, Sound)"
          onClick={() => {
            setSettingsOpen((o) => !o);
            setGamePaused(true);
            setConfirmRestart(false);
          }}
          style={{
            width: 36,
            height: 36,
            borderRadius: 999,
            border: "1.5px solid #164B83",
            backgroundColor: settingsOpen ? "#164B83" : "#FDFCF8",
            color: settingsOpen ? "#FDFCF8" : "#164B83",
            fontSize: 16,
            fontWeight: 800,
            cursor: "pointer",
            display: "grid",
            placeItems: "center",
          }}
        >
          ⚙
        </button>
      </header>

      {/* Compact Game Settings & Pause Modal */}
      {(settingsOpen || gamePaused) && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Game Settings"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 60,
            backgroundColor: "rgba(22, 34, 52, 0.36)",
            display: "grid",
            placeItems: "center",
            padding: 16,
          }}
        >
          <div
            style={{
              width: "min(380px, 100%)",
              backgroundColor: "#FFF8DC",
              border: "2px solid #164B83",
              borderRadius: 18,
              padding: "22px 24px",
              display: "flex",
              flexDirection: "column",
              gap: 12,
              boxShadow: "0 18px 40px rgba(15, 23, 42, 0.22)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h2 style={{ margin: 0, fontSize: 20, fontFamily: "var(--ls-font-display)", color: "#164B83" }}>
                {config.name} • Settings
              </h2>
              <button
                type="button"
                aria-label="Resume game"
                onClick={() => {
                  setSettingsOpen(false);
                  setGamePaused(false);
                  setConfirmRestart(false);
                }}
                style={{
                  border: "none",
                  background: "transparent",
                  fontSize: 18,
                  fontWeight: 800,
                  color: "#164B83",
                  cursor: "pointer",
                }}
              >
                ✕
              </button>
            </div>

            {showHintInBar && (
              <p style={{ margin: 0, fontSize: 13, lineHeight: 1.45, color: "#252D35", backgroundColor: "#F6F4EC", padding: "10px 12px", borderRadius: 10, border: "1px solid rgba(22,75,131,0.18)" }}>
                <strong>How to play:</strong> {config.purpose}
              </p>
            )}

            <button
              type="button"
              className="ls-btn"
              onClick={() => {
                setSettingsOpen(false);
                setGamePaused(false);
                setConfirmRestart(false);
              }}
              style={{ backgroundColor: "#164B83", color: "#FFF8DC", borderColor: "#164B83", justifyContent: "center" }}
            >
              ▶ Resume Game
            </button>

            <button
              type="button"
              className="ls-btn ls-btn-ghost"
              onClick={() => setShowHintInBar((v) => !v)}
              style={{ justifyContent: "center" }}
            >
              {showHintInBar ? "Hide Instructions" : "View Instructions"}
            </button>

            <button
              type="button"
              className="ls-btn ls-btn-ghost"
              onClick={() => {
                const next = !soundMuted;
                setSoundMuted(next);
                if (typeof window !== "undefined") {
                  window.dispatchEvent(new CustomEvent("ls-toggle-sound", { detail: { muted: next } }));
                }
              }}
              style={{ justifyContent: "center" }}
            >
              {soundMuted ? "🔇 Sound: Off (Tap to Unmute)" : "🔊 Sound: On (Tap to Mute)"}
            </button>

            {!confirmRestart ? (
              <button
                type="button"
                className="ls-btn ls-btn-ghost"
                onClick={() => setConfirmRestart(true)}
                style={{ justifyContent: "center", color: "#9C4238" }}
              >
                ↺ Restart Session
              </button>
            ) : (
              <div style={{ padding: "10px 12px", borderRadius: 10, backgroundColor: "#FCE7EB", display: "flex", flexDirection: "column", gap: 8 }}>
                <span style={{ fontSize: 12.5, fontWeight: 700, color: "#7A2020" }}>
                  Reset current round &amp; session score? Saved subject mastery stays safe.
                </span>
                <div style={{ display: "flex", gap: 8 }}>
                  <button
                    type="button"
                    className="ls-btn ls-btn-sm"
                    onClick={handleRestartSession}
                    style={{ flex: 1, backgroundColor: "#9C4238", color: "#fff", borderColor: "#9C4238", justifyContent: "center" }}
                  >
                    Yes, Restart
                  </button>
                  <button
                    type="button"
                    className="ls-btn ls-btn-ghost ls-btn-sm"
                    onClick={() => setConfirmRestart(false)}
                    style={{ flex: 1, justifyContent: "center" }}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            <Link
              href={`/subjects/${subject.slug}`}
              className="ls-btn ls-btn-ghost ls-btn-sm"
              style={{ justifyContent: "center" }}
            >
              ← Exit to {subject.house}
            </Link>
          </div>
        </div>
      )}

      {/* ============================================================
          MAIN STAGE CONTAINER (No Scrolling)
          ============================================================ */}
      <div
        style={{
          flex: 1,
          maxWidth: "100%",
          width: "100%",
          margin: 0,
          padding: "12px clamp(20px, 3vw, 40px) 16px",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: 10,
          overflow: "hidden",
        }}
      >
        {/* ==========================================================
            GAME 1: CATCH CATCH
            4 Playful Runner Characters moving slowly across the street
            ========================================================== */}
        {mode === "catch-catch" && (
          <>
            <div style={{ textAlign: "center", flexShrink: 0 }}>
              <h1
                style={{
                  margin: "0 auto",
                  maxWidth: 680,
                  padding: "10px 18px",
                  borderRadius: 12,
                  backgroundColor: "#F7F4EC",
                  borderLeft: "4px solid #164B83",
                  fontFamily: "var(--ls-font-display)",
                  fontSize: "clamp(20px, 2.2vw, 27px)",
                  fontWeight: 700,
                  color: "#164B83",
                }}
              >
                {currentTask.prompt}
              </h1>
            </div>

            {/* 4-Lane Street Running Environment */}
            <div
              style={{
                flex: 1,
                position: "relative",
                borderRadius: 24,
                backgroundColor: "#f7f9fc",
                border: "1px solid #e2e7f2",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-evenly",
                padding: "8px 24px",
              }}
            >
              {/* Street Finish / Escape Edge */}
              <div
                style={{
                  position: "absolute",
                  right: 22,
                  top: 10,
                  bottom: 10,
                  width: 26,
                  borderRadius: 8,
                  backgroundColor: "#fce7eb",
                  border: "1px dashed #e08b9d",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  writingMode: "vertical-rl",
                  fontSize: 10,
                  fontWeight: 800,
                  letterSpacing: "0.12em",
                  color: "#9c2b4c",
                }}
              >
                STREET EXIT 🏁
              </div>

              {currentTask.options.map((option, i) => {
                const isSelected = selected === option;
                const isCorrect =
                  !!selected && option === currentTask.correctAnswer;
                const isWrongSelected = isSelected && !isCorrect;

                // If user selected a wrong runner, that wrong runner escapes to the right edge (84%)!
                const rawPos = runnerX[i % runnerX.length] || 10;
                const displayLeft = isWrongSelected ? 82 : Math.min(rawPos, 70);
                const lanePills = ["#e4ebf8", "#e5f9ed", "#fce7eb", "#fff3b0"];

                return (
                  <div
                    key={option}
                    style={{
                      position: "relative",
                      height: 70,
                      borderBottom:
                        i < 3 ? "1px dashed rgba(13,14,17,0.08)" : "none",
                      display: "flex",
                      alignItems: "center",
                    }}
                  >
                    <span
                      style={{
                        fontSize: 10,
                        fontWeight: 800,
                        color: "#8c919c",
                        letterSpacing: "0.08em",
                      }}
                    >
                      LANE {i + 1}
                    </span>

                    <button
                      type="button"
                      disabled={!!selected}
                      onClick={() => handleCommitAnswer(option)}
                      style={{
                        position: "absolute",
                        left: `${displayLeft}%`,
                        transition: isWrongSelected
                          ? "left 0.45s cubic-bezier(0.22, 1, 0.36, 1)"
                          : "left 0.08s linear",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 12,
                        padding: "7px 18px 7px 10px",
                        borderRadius: 18,
                        border: isCorrect
                          ? "2.5px solid #2b8a3e"
                          : isWrongSelected
                            ? "2.5px solid #e03131"
                            : `1.5px solid ${OPTION_TINTS[i % OPTION_TINTS.length].border}`,
                        backgroundColor: isCorrect
                          ? "#e5f9ed"
                          : isWrongSelected
                            ? "#ffe3e3"
                            : OPTION_TINTS[i % OPTION_TINTS.length].bg,
                        color: "#252D35",
                        cursor: selected ? "default" : "pointer",
                        boxShadow: "0 6px 16px rgba(13, 14, 17, 0.08)",
                        zIndex: isSelected ? 5 : 2,
                      }}
                    >
                      <div
                        style={{
                          width: 42,
                          height: 50,
                          borderRadius: 12,
                          backgroundColor: "#ffffff",
                          padding: 2,
                          flexShrink: 0,
                        }}
                      >
                        <FigmaRunnerSprite index={i} />
                      </div>
                      <div style={{ textAlign: "left" }}>
                        <span
                          style={{
                            display: "block",
                            fontSize: 10,
                            fontWeight: 800,
                            letterSpacing: "0.06em",
                            color: isCorrect
                              ? "#14532d"
                              : isWrongSelected
                                ? "#c92a2a"
                                : "#555861",
                          }}
                        >
                          RUNNER {i + 1} →{" "}
                          {isCorrect
                            ? "CAUGHT! ✓"
                            : isWrongSelected && runnerCaughtState === "escaped"
                              ? "ESCAPED! 💨"
                              : "TAP TO CATCH"}
                        </span>
                        <strong style={{ fontSize: 15, fontWeight: 700 }}>
                          {option}
                        </strong>
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* ==========================================================
            GAME 2: COPS & ROBBERS
            Police chasing Robber on the street; correct answer catches
            the Robber, wrong answer lets the Robber escape!
            ========================================================== */}
        {mode === "cops-robbers" && (
          <>
            <div style={{ textAlign: "center", flexShrink: 0 }}>
              <h1
                style={{
                  margin: "0 auto",
                  maxWidth: 680,
                  padding: "10px 18px",
                  borderRadius: 12,
                  backgroundColor: "#F7F4EC",
                  borderLeft: "4px solid #164B83",
                  fontFamily: "var(--ls-font-display)",
                  fontSize: "clamp(20px, 2.2vw, 27px)",
                  fontWeight: 700,
                  color: "#164B83",
                }}
              >
                {currentTask.prompt}
              </h1>
            </div>

            <div
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                gap: 12,
              }}
            >
              {/* Interactive Police vs Robber Street Chase Scene */}
              <div
                style={{
                  height: 145,
                  borderRadius: 22,
                  backgroundColor:
                    chaseOutcome === "caught"
                      ? "#e5f9ed"
                      : chaseOutcome === "escaped"
                        ? "#ffe3e3"
                        : "#f7f9fc",
                  border: "1px solid #e2e7f2",
                  position: "relative",
                  overflow: "hidden",
                  padding: "12px 24px",
                  transition: "background-color 0.3s ease",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: 11,
                    fontWeight: 800,
                    color: "#555861",
                  }}
                >
                  <span>🚔 POLICE PATROL STATION</span>
                  <span>
                    {chaseOutcome === "caught"
                      ? "🎯 ROBBER CAUGHT BY POLICE!"
                      : chaseOutcome === "escaped"
                        ? "💨 WRONG ANSWER — ROBBER ESCAPED!"
                        : "STREET CHASE IN PROGRESS..."}
                  </span>
                  <span>🏃‍♂️ ROBBER GETAWAY ALLEY</span>
                </div>

                {/* Street Road Line */}
                <div
                  style={{
                    position: "absolute",
                    left: 24,
                    right: 24,
                    bottom: 26,
                    height: 4,
                    background:
                      "repeating-linear-gradient(to right, #cbd3e3 0 18px, transparent 18px 32px)",
                  }}
                />

                {/* Police Character */}
                <div
                  style={{
                    position: "absolute",
                    left: `${policePos}%`,
                    bottom: 18,
                    transition: "left 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "6px 12px",
                    borderRadius: 14,
                    backgroundColor: "#e4ebf8",
                    border: "2px solid #0d0e11",
                    zIndex: 3,
                  }}
                >
                  <div style={{ width: 42, height: 48 }}>
                    <FigmaSuspectSprite index={0} />
                  </div>
                  <div>
                    <span
                      style={{
                        display: "block",
                        fontSize: 9,
                        fontWeight: 800,
                        color: "#234bb5",
                      }}
                    >
                      👮 POLICE
                    </span>
                    <strong style={{ fontSize: 12, color: "#0d0e11" }}>
                      {chaseOutcome === "caught" ? "Gotcha! 🚔" : "In Pursuit!"}
                    </strong>
                  </div>
                </div>

                {/* Robber Character */}
                <div
                  style={{
                    position: "absolute",
                    left: `${robberPos}%`,
                    bottom: 18,
                    transition: "left 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "6px 12px",
                    borderRadius: 14,
                    backgroundColor:
                      chaseOutcome === "caught" ? "#e5f9ed" : "#fce7eb",
                    border: "2px solid #0d0e11",
                    zIndex: 2,
                  }}
                >
                  <div style={{ width: 42, height: 48 }}>
                    <FigmaRunnerSprite index={2} />
                  </div>
                  <div>
                    <span
                      style={{
                        display: "block",
                        fontSize: 9,
                        fontWeight: 800,
                        color: "#9c2b4c",
                      }}
                    >
                      🥷 ROBBER
                    </span>
                    <strong style={{ fontSize: 12, color: "#0d0e11" }}>
                      {chaseOutcome === "caught"
                        ? "Caught! 🛑"
                        : chaseOutcome === "escaped"
                          ? "Escaped! 💨"
                          : "Fleeing..."}
                    </strong>
                  </div>
                </div>
              </div>

              {/* 4 Street Checkpoints / Answers to direct the Police */}
              <div
                style={{
                  flex: 1,
                  display: "grid",
                  gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
                  gap: 12,
                }}
              >
                {currentTask.options.map((option, i) => {
                  const isSelected = selected === option;
                  const isCorrect =
                    !!selected && option === currentTask.correctAnswer;
                  const isWrong = isSelected && !isCorrect;
                  const checkpointLabels = [
                    " STREET CORNER A",
                    " MARKET GATE B",
                    " BANYAN LANE C",
                    " SCHOOL CROSSING D",
                  ];

                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={!!selected}
                      onClick={() => handleCommitAnswer(option)}
                      style={{
                        padding: 16,
                        borderRadius: 18,
                        border: isCorrect
                          ? "2.5px solid #2b8a3e"
                          : isWrong
                            ? "2.5px solid #e03131"
                            : `1.5px solid ${OPTION_TINTS[i % OPTION_TINTS.length].border}`,
                        backgroundColor: isCorrect
                          ? "#e5f9ed"
                          : isWrong
                            ? "#ffe3e3"
                            : OPTION_TINTS[i % OPTION_TINTS.length].bg,
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        textAlign: "left",
                        cursor: selected ? "default" : "pointer",
                      }}
                    >
                      <span
                        style={{
                          fontSize: 10,
                          fontWeight: 800,
                          color: "#6b7079",
                          letterSpacing: "0.06em",
                        }}
                      >
                        📍{checkpointLabels[i % checkpointLabels.length]}
                      </span>

                      <strong
                        style={{
                          fontSize: 17,
                          fontWeight: 700,
                          color: "#0d0e11",
                          margin: "8px 0",
                        }}
                      >
                        {option}
                      </strong>

                      <span
                        style={{
                          padding: "7px 10px",
                          borderRadius: 10,
                          backgroundColor: isCorrect
                            ? "#2b8a3e"
                            : isWrong
                              ? "#e03131"
                              : "#0d0e11",
                          color: "#ffffff",
                          fontSize: 11,
                          fontWeight: 700,
                          textAlign: "center",
                        }}
                      >
                        {isCorrect
                          ? "🚔 POLICE CAUGHT ROBBER!"
                          : isWrong
                            ? "💨 ROBBER ESCAPED!"
                            : "👮 Send Police Here →"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </>
        )}

        {/* ==========================================================
            GAME 3: SIMON SAYS
            Playful character in the centre surrounded by 4 actions:
            JUMP, CLAP, TURN, STOMP. Only act when "Simon says"!
            ========================================================== */}
        {mode === "simon-says" && (
          <>
            <div style={{ textAlign: "center", flexShrink: 0 }}>
              <h1
                style={{
                  margin: "0 auto 6px",
                  maxWidth: 620,
                  padding: "10px 18px",
                  borderRadius: 12,
                  backgroundColor: "#F7F4EC",
                  borderLeft: "4px solid #164B83",
                  fontFamily: "var(--ls-font-display)",
                  fontSize: "clamp(24px, 2.8vw, 34px)",
                  fontWeight: 700,
                  color: "#164B83",
                }}
              >
                &ldquo;{currentTask.simonCommandText}&rdquo;
              </h1>
              <span style={{ fontSize: 12, color: "#555861" }}>
                Revising <strong>{currentConcept.title}</strong>:{" "}
                {currentConcept.explanation}
              </span>
            </div>

            {/* Two-Column Split: All Options on Left, Character Visual on Right */}
            <div
              style={{
                flex: 1,
                borderRadius: 24,
                backgroundColor: "#F7F4EC",
                border: "1px solid rgba(22, 75, 131, 0.14)",
                padding: "18px 26px",
                display: "grid",
                gridTemplateColumns: "minmax(0, 1.08fr) minmax(0, 0.92fr)",
                gap: 22,
                alignItems: "stretch",
              }}
            >
              {/* Left Column: All Action Options + Hold Still */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                  justifyContent: "center",
                }}
              >
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 12,
                  }}
                >
                  {(["JUMP", "TURN", "CLAP", "STOMP"] as const).map((act, idx) => {
                    const isSelected = selected === act;
                    const isCorrect =
                      !!selected && act === currentTask.correctAnswer;
                    const isWrong = isSelected && !isCorrect;
                    const tint = OPTION_TINTS[idx];
                    return (
                      <button
                        key={act}
                        type="button"
                        disabled={!!selected}
                        onClick={() => handleCommitAnswer(act)}
                        style={{
                          padding: "20px 18px",
                          borderRadius: 18,
                          border: isCorrect
                            ? "2.5px solid #2b8a3e"
                            : isWrong
                              ? "2.5px solid #e03131"
                              : `1.5px solid ${tint.border}`,
                          backgroundColor: isCorrect
                            ? "#e5f9ed"
                            : isWrong
                              ? "#ffe3e3"
                              : tint.bg,
                          color: tint.label,
                          fontSize: 19,
                          fontWeight: 800,
                          cursor: selected ? "default" : "pointer",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                        }}
                      >
                        <span>{act}</span>
                        <span style={{ fontSize: 13 }}>Tap →</span>
                      </button>
                    );
                  })}
                </div>

                {/* Hold Still / Don't Act button for when "Simon says" is NOT in the prompt */}
                <button
                  type="button"
                  disabled={!!selected}
                  onClick={() => handleCommitAnswer("DO_NOT_ACT")}
                  style={{
                    width: "100%",
                    padding: "13px 16px",
                    borderRadius: 14,
                    border: "1.5px solid #164B83",
                    backgroundColor:
                      selected === "DO_NOT_ACT"
                        ? currentTask.correctAnswer === "DO_NOT_ACT"
                          ? "#e5f9ed"
                          : "#ffe3e3"
                        : "#164B83",
                    color: selected === "DO_NOT_ACT" ? "#0d0e11" : "#FDFCF8",
                    fontSize: 13,
                    fontWeight: 700,
                    cursor: selected ? "default" : "pointer",
                  }}
                >
                  Hold Still — Simon Didn&apos;t Say!
                  {!currentTask.simonHasPrefix &&
                    !selected &&
                    simonWaitProgress > 0 &&
                    ` (${100 - simonWaitProgress}%)`}
                </button>
              </div>

              {/* Right Column: Street Player Pose Visual */}
              <div
                style={{
                  height: "100%",
                  borderRadius: 22,
                  backgroundColor: "#ffffff",
                  border: "1.5px solid #dfe3ec",
                  padding: "18px 20px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 14,
                  textAlign: "center",
                }}
              >
                <span
                  style={{
                    padding: "5px 12px",
                    borderRadius: 999,
                    backgroundColor: "#f4f6fb",
                    fontSize: 10.5,
                    fontWeight: 800,
                    letterSpacing: "0.04em",
                    color: "#3d548f",
                  }}
                >
                  STREET PLAYER POSE: {simonPose.toUpperCase()}
                </span>

                <div style={{ width: 132, height: 144 }}>
                  <SimonSaysCharacterPose pose={simonPose} />
                </div>
              </div>
            </div>
          </>
        )}

        {/* ==========================================================
            GAME 4: KING
            Learner progresses step-by-step along the Street Path
            toward the King's Throne with each correct answer!
            ========================================================== */}
        {mode === "king" && (
          <>
            <div style={{ textAlign: "center", flexShrink: 0 }}>
              <h1
                style={{
                  margin: "0 auto",
                  maxWidth: 680,
                  padding: "10px 18px",
                  borderRadius: 12,
                  backgroundColor: "#F7F4EC",
                  borderLeft: "4px solid #164B83",
                  fontFamily: "var(--ls-font-display)",
                  fontSize: "clamp(20px, 2.2vw, 27px)",
                  fontWeight: 700,
                  color: "#164B83",
                }}
              >
                {currentTask.prompt}
              </h1>
            </div>

            <div
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                gap: 12,
              }}
            >
              {/* Visual Progression Track Toward Becoming the King */}
              <div
                style={{
                  height: 145,
                  borderRadius: 22,
                  backgroundColor: "#f7f9fc",
                  border: "1px solid #e2e7f2",
                  padding: "14px 26px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: 11,
                    fontWeight: 800,
                    color: "#555861",
                  }}
                >
                  <span>
                    🚶 YOUR PROGRESSION: STEP {kingStep} OF {totalRounds}
                  </span>
                  <span
                    style={{
                      color:
                        kingLastMove === "forward"
                          ? "#2b8a3e"
                          : kingLastMove === "blocked"
                            ? "#e03131"
                            : "#0d0e11",
                    }}
                  >
                    {kingLastMove === "forward"
                      ? "✓ STEPPED FORWARD TOWARD THE CROWN!"
                      : kingLastMove === "blocked"
                        ? "✕ STOPPED ON THIS STONE!"
                        : "Advance across every stone to reach the Crown!"}
                  </span>
                  <span>👑 GOAL: BECOME KING OF THE STREET</span>
                </div>

                {/* Stepping Stones from 0 to totalRounds */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: `repeat(${totalRounds + 1}, minmax(0, 1fr))`,
                    gap: 8,
                    alignItems: "end",
                  }}
                >
                  {Array.from({ length: totalRounds + 1 }).map((_, stepIdx) => {
                    const isLearnerHere = kingStep === stepIdx;
                    const isPassed = stepIdx < kingStep;
                    const isKingGoal = stepIdx === totalRounds;

                    return (
                      <div
                        key={stepIdx}
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: 4,
                        }}
                      >
                        {/* Learner Character or Crown Above the Stone */}
                        <div
                          style={{
                            height: 52,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          {isLearnerHere ? (
                            <div
                              style={{
                                width: 44,
                                height: 50,
                                transform: "translateY(-2px)",
                              }}
                            >
                              <FigmaRunnerSprite index={0} />
                            </div>
                          ) : isKingGoal ? (
                            <span style={{ fontSize: 28 }}>👑</span>
                          ) : null}
                        </div>

                        {/* Stone Block */}
                        <div
                          style={{
                            width: "100%",
                            padding: "8px 6px",
                            borderRadius: 10,
                            border: isLearnerHere
                              ? "2px solid #0d0e11"
                              : "1px solid #d5d9e2",
                            backgroundColor: isKingGoal
                              ? "#fff3b0"
                              : isLearnerHere
                                ? "#e4ebf8"
                                : isPassed
                                  ? "#e5f9ed"
                                  : "#ffffff",
                            textAlign: "center",
                            fontSize: 10,
                            fontWeight: 800,
                            color: "#0d0e11",
                          }}
                        >
                        <div
                          style={{
                            fontSize: 10,
                            fontWeight: 800,
                            color: isKingGoal ? "#57461A" : "#6b7079",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 4,
                          }}
                        >
                          {isKingGoal ? (
                            <>
                              <StudyStreetCrownIcon size={12} />
                              <span>KING</span>
                            </>
                          ) : stepIdx === 0 ? (
                            "START"
                          ) : (
                            `STEP ${stepIdx}`
                          )}
                        </div>
                      </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 4 Answer Choices That Drive the Learner's Movement */}
              <div
                style={{
                  flex: 1,
                  display: "grid",
                  gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
                  gap: 12,
                }}
              >
                {currentTask.options.map((option, i) => {
                  const isSelected = selected === option;
                  const isCorrect =
                    !!selected && option === currentTask.correctAnswer;
                  const isWrong = isSelected && !isCorrect;

                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={!!selected}
                      onClick={() => handleCommitAnswer(option)}
                      style={{
                        padding: 16,
                        borderRadius: 18,
                        border: isCorrect
                          ? "2.5px solid #2b8a3e"
                          : isWrong
                            ? "2.5px solid #e03131"
                            : `1.5px solid ${OPTION_TINTS[i % OPTION_TINTS.length].border}`,
                        backgroundColor: isCorrect
                          ? "#e5f9ed"
                          : isWrong
                            ? "#ffe3e3"
                            : OPTION_TINTS[i % OPTION_TINTS.length].bg,
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        textAlign: "left",
                        cursor: selected ? "default" : "pointer",
                      }}
                    >
                      <span
                        style={{
                          fontSize: 10,
                          fontWeight: 800,
                          color: "#6b7079",
                        }}
                      >
                        STEP CHOICE {i + 1}
                      </span>

                      <strong
                        style={{
                          fontSize: 17,
                          fontWeight: 700,
                          color: "#0d0e11",
                          margin: "8px 0",
                        }}
                      >
                        {option}
                      </strong>

                      <span
                        style={{
                          padding: "7px 10px",
                          borderRadius: 10,
                          backgroundColor: isCorrect
                            ? "#2b8a3e"
                            : isWrong
                              ? "#e03131"
                              : "#0d0e11",
                          color: "#ffffff",
                          fontSize: 11,
                          fontWeight: 700,
                          textAlign: "center",
                        }}
                      >
                        {isCorrect
                          ? "👑 MOVED FORWARD +1 STEP!"
                          : isWrong
                            ? "✕ BLOCKED!"
                            : "Step Forward with This →"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </>
        )}

        {/* ==========================================================
            GAME 5: HIDE & SEEK
            Concepts/answers are hiding around the Learning Street
            (behind a house, behind a tree, behind a wall, around a bus)
            ========================================================== */}
        {mode === "hide-seek" && (
          <>
            <div style={{ textAlign: "center", flexShrink: 0 }}>
              <h1
                style={{
                  margin: "0 auto",
                  maxWidth: 680,
                  padding: "10px 18px",
                  borderRadius: 12,
                  backgroundColor: "#F7F4EC",
                  borderLeft: "4px solid #164B83",
                  fontFamily: "var(--ls-font-display)",
                  fontSize: "clamp(20px, 2.2vw, 27px)",
                  fontWeight: 700,
                  color: "#164B83",
                }}
              >
                {currentTask.prompt}
              </h1>
              {hideSeekHintMsg && (
                <div
                  style={{
                    marginTop: 4,
                    fontSize: 12,
                    fontWeight: 700,
                    color: "#c92a2a",
                  }}
                >
                  {hideSeekHintMsg}
                </div>
              )}
            </div>

            {/* 4 Clean Editorial Hiding Place Flap Cards (No Illustrations or Icons) */}
            <div
              style={{
                flex: 1,
                borderRadius: 24,
                backgroundColor: "#F7F4EC",
                border: "1px solid rgba(22, 75, 131, 0.14)",
                padding: "18px 20px",
                display: "grid",
                gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
                gap: 14,
                alignItems: "stretch",
              }}
            >
              {currentTask.options.map((option, i) => {
                const hidingPlaces = [
                  { label: "Behind a House", badge: "HIDING PLACE 1" },
                  { label: "Behind a Tree", badge: "HIDING PLACE 2" },
                  { label: "Behind a Wall", badge: "HIDING PLACE 3" },
                  { label: "Around a Street Bus", badge: "HIDING PLACE 4" },
                ];
                const place = hidingPlaces[i % hidingPlaces.length];
                const tint = OPTION_TINTS[i % OPTION_TINTS.length];
                const isOpened =
                  openedSpots.includes(option) || !!selected;
                const isSelected = selected === option;
                const isCorrect =
                  !!selected && option === currentTask.correctAnswer;
                const isWrong = isSelected && !isCorrect;

                return (
                  <div
                    key={option}
                    role="button"
                    tabIndex={0}
                    aria-expanded={isOpened}
                    onClick={() => toggleHidingSpot(option)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        toggleHidingSpot(option);
                      }
                    }}
                    style={{
                      borderRadius: 20,
                      padding: 16,
                      backgroundColor: isCorrect
                        ? "#e5f9ed"
                        : isWrong
                          ? "#ffe3e3"
                          : tint.bg,
                      border: isCorrect
                        ? "2.5px solid #2b8a3e"
                        : isWrong
                          ? "2px solid #e03131"
                          : isOpened
                            ? "2px solid #164B83"
                            : `1.5px solid ${tint.border}`,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      cursor: selected ? "default" : "pointer",
                      position: "relative",
                      overflow: "hidden",
                      transform: isOpened && !selected ? "translateY(-4px)" : "none",
                      transition: "transform 0.24s ease, border-color 0.24s ease",
                    }}
                  >
                    {/* Hiding Place Tag */}
                    <div
                      style={{
                        padding: "6px 10px",
                        borderRadius: 10,
                        backgroundColor: "rgba(255, 255, 255, 0.72)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 6,
                      }}
                    >
                      <span
                        style={{
                          fontSize: 10,
                          fontWeight: 800,
                          color: tint.label,
                        }}
                      >
                        {place.badge}
                      </span>
                      <span
                        style={{
                          fontSize: 11,
                          fontWeight: 700,
                          color: "#555861",
                        }}
                      >
                        {place.label}
                      </span>
                    </div>

                    {/* Hidden Concept Revealed Only When Flap Is Opened */}
                    <div
                      style={{
                        flex: 1,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        padding: "14px 6px",
                        textAlign: "center",
                      }}
                    >
                      <div
                        style={{
                          padding: "14px 12px",
                          borderRadius: 12,
                          backgroundColor: isOpened ? "#FDFCF8" : "rgba(253, 252, 248, 0.65)",
                          border: isOpened ? "1.5px solid #164B83" : `1px dashed ${tint.border}`,
                          width: "100%",
                          transition: "all 0.24s ease",
                        }}
                      >
                        <span
                          style={{
                            display: "block",
                            fontSize: 9.5,
                            fontWeight: 800,
                            color: isOpened ? "#164B83" : tint.label,
                            marginBottom: 4,
                          }}
                        >
                          {isOpened ? "REVEALED (TAP CARD TO CLOSE):" : "TAP TO PEEK BEHIND:"}
                        </span>
                        <strong
                          style={{
                            fontSize: 16,
                            fontWeight: 700,
                            color: isOpened ? "#164B83" : "#555861",
                          }}
                        >
                          {isOpened ? option : "Hidden Concept"}
                        </strong>
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={!!selected || !isOpened}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSearchHidingSpot(option);
                      }}
                      style={{
                        width: "100%",
                        padding: "10px 12px",
                        borderRadius: 10,
                        border: "none",
                        backgroundColor: isCorrect
                          ? "#2b8a3e"
                          : isWrong
                            ? "#e03131"
                            : isOpened
                              ? "#164B83"
                              : "rgba(37, 45, 53, 0.14)",
                        color: isOpened || selected ? "#FDFCF8" : "#475569",
                        fontSize: 12,
                        fontWeight: 700,
                        cursor: selected || !isOpened ? "default" : "pointer",
                      }}
                    >
                      {isCorrect
                        ? "CONCEPT FOUND"
                        : isWrong
                          ? "WRONG HIDING PLACE"
                          : isOpened
                            ? "Pick This Answer →"
                            : `Peek ${place.label} First`}
                    </button>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* ============================================================
            IMMEDIATE FEEDBACK & NEXT QUESTION BAR (FIGMA DESIGN SYSTEM)
            ============================================================ */}
        <div
          style={{
            minHeight: 60,
            borderRadius: 18,
            padding: "10px 20px",
            backgroundColor: selected
              ? roundRecords[roundRecords.length - 1]?.correct
                ? "var(--ls-mint)"
                : "var(--ls-yellow-soft)"
              : "var(--ls-surface-muted)",
            border: selected
              ? roundRecords[roundRecords.length - 1]?.correct
                ? "1.5px solid #9be2b8"
                : "1.5px solid #f5d882"
              : "1px solid var(--ls-line)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
            flexShrink: 0,
          }}
        >
          {selected ? (
            <>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    backgroundColor: roundRecords[roundRecords.length - 1]
                      ?.correct
                      ? "#15803d"
                      : "#d9480f",
                    color: "#ffffff",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 15,
                    fontWeight: 800,
                    flexShrink: 0,
                  }}
                >
                  {roundRecords[roundRecords.length - 1]?.correct ? "✓" : "!"}
                </span>
                <div>
                  <strong
                    style={{
                      display: "block",
                      fontSize: 13.5,
                      color: "var(--ls-ink)",
                    }}
                  >
                    {roundRecords[roundRecords.length - 1]?.correct
                      ? `Correct! (+${diffCfg.xpPerCorrect} XP earned)`
                      : roundRecords.filter((r) => !r.correct).length >= 2
                        ? "Let's try a different approach."
                        : "Not quite! Let's look at that again."}
                  </strong>
                  <span
                    style={{
                      fontSize: 12.5,
                      color: "var(--ls-ink-secondary)",
                    }}
                  >
                    {feedback}
                  </span>
                  {showHintInBar && (
                    <span
                      style={{
                        display: "block",
                        marginTop: 4,
                        fontSize: 12,
                        fontWeight: 700,
                        color: "var(--ls-royal)",
                      }}
                    >
                      Hint: {currentConcept.misconception}
                    </span>
                  )}
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                {!roundRecords[roundRecords.length - 1]?.correct && (
                  <>
                    <button
                      type="button"
                      onClick={() => setShowHintInBar((v) => !v)}
                      className="ls-btn ls-btn-ghost ls-btn-sm"
                      style={{ minHeight: 36, padding: "0 12px", fontSize: 12 }}
                    >
                      {showHintInBar ? "Hide Hint" : "See a Hint"}
                    </button>
                    <Link
                      href={`/subjects/${subject.slug}?concept=${currentConcept.id}&stage=2`}
                      className="ls-btn ls-btn-secondary ls-btn-sm"
                      style={{ minHeight: 36, padding: "0 12px", fontSize: 12 }}
                    >
                      Review Concept
                    </Link>
                    {roundRecords.filter((r) => !r.correct).length >= 2 && (
                      <Link
                        href={`/ai-screen?q=${encodeURIComponent(`Help me understand ${currentConcept.title}`)}`}
                        className="ls-btn ls-btn-pink ls-btn-sm"
                        style={{ minHeight: 36, padding: "0 12px", fontSize: 12 }}
                      >
                        Ask AI Aunty
                      </Link>
                    )}
                  </>
                )}

                <button
                  type="button"
                  onClick={handleNextRound}
                  className="ls-btn ls-btn-primary ls-btn-sm"
                  style={{ minHeight: 40, padding: "0 20px", fontSize: 13 }}
                >
                  {roundIdx + 1 >= totalRounds
                    ? "Complete Game & View Summary →"
                    : "Next Question →"}
                </button>
              </div>
            </>
          ) : (
            <>
              <span
                style={{
                  fontSize: 12.5,
                  color: "var(--ls-ink-secondary)",
                }}
              >
                <strong style={{ color: "var(--ls-ink)" }}>
                  Street Game Rule:
                </strong>{" "}
                Every move directly affects the game on screen and updates your
                revision summary.
              </span>
              <Link
                href={`/ai-screen?q=${encodeURIComponent(
                  `Explain ${currentConcept.title}`
                )}`}
                className="ls-btn ls-btn-pink ls-btn-sm"
                style={{ minHeight: 32, padding: "0 14px", fontSize: 12 }}
              >
                👩‍🏫 Need a hint? Ask AI Aunty →
              </Link>
            </>
          )}
        </div>
      </div>
    </main>
  );
}

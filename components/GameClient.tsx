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
import { useLearning } from "./LearningProvider";
import { ctaMap } from "@/lib/cta-map";
import { SubjectPrintStamp } from "./IndianPatterns";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  BoltIcon,
  ChatIcon,
  ClockIcon,
  SlidersIcon,
  VolumeOffIcon,
  VolumeOnIcon,
} from "./StreetIcons";
import {
  CatchStreetChildSprite,
  getSubjectAccentTheme,
  HideSeekSpotIllustration,
  KingPlatformCrownSvg,
  KingPlayerCharacterSvg,
  SimonActionMotif,
  SimonLeaderSceneSvg,
  StreetCheckpointVignette,
  StreetFeedbackIllustration,
  StreetPoliceSprite,
  StreetRobberSprite,
} from "./StreetIllustrations";

const SIMON_ACTIONS = ["JUMP", "CLAP", "TURN", "STOMP"] as const;
type SimonAction = (typeof SIMON_ACTIONS)[number];

const STONE_SWATCHES = [
  { bg: "#ECEFE7", edge: "#7B9573", ink: "#2A3E28" }, // muted botanical sage
  { bg: "#E9EEF4", edge: "#6E89A3", ink: "#1B3D6B" }, // dusty slate indigo
  { bg: "#F4EDE0", edge: "#B88C54", ink: "#564118" }, // warm sandstone ochre
  { bg: "#F3E7E5", edge: "#AE7770", ink: "#5A2B27" }, // muted terracotta rose
];

const ROMAN_NUMERALS = ["I", "II", "III", "IV"];

type RoundTask = {
  roundNumber: number;
  concept: Concept;
  prompt: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  misconception: string;
  simonCommandText?: string;
  simonTargetAction?: SimonAction;
  simonHasPrefix?: boolean;
};

const SUBJECT_FALLBACK_DISTRACTORS: Record<string, string[]> = {
  science: ["Cell wall", "Cytoplasm", "Chloroplast", "Vacuole"],
  mathematics: ["0", "1", "180°", "Undefined"],
  english: ["Subordinate clause", "Metaphor", "Adverb", "Conjunction"],
  "social-science": ["Gram Sabha", "Inscriptions", "Preamble", "Federalism"],
  physics: ["Newton (N)", "Ohm (Ω)", "Joule (J)", "Watt (W)"],
  chemistry: ["Covalent bond", "Distillation", "Neutralisation", "Alloy"],
  "computer-science": ["Boolean", "O(log n)", "Primary Key", "Compiler"],
  economics: ["Opportunity cost", "Tertiary sector", "RBI", "Kharif"],
};

/**
 * Ensures every question has 4 distinct curriculum options tailored to the active subject
 */
function buildFourOptions(
  concept: Concept,
  allConcepts: Concept[],
  roundIndex: number,
  subjectSlug = "science"
): string[] {
  const base = [...concept.question.options];
  for (const other of allConcepts) {
    if (base.length >= 4) break;
    const candidate = other.question.answer;
    if (candidate && !base.includes(candidate)) {
      base.push(candidate);
    }
  }
  const fallbacks =
    SUBJECT_FALLBACK_DISTRACTORS[subjectSlug] ||
    SUBJECT_FALLBACK_DISTRACTORS.science;
  for (const fb of fallbacks) {
    if (base.length >= 4) break;
    if (!base.includes(fb)) base.push(fb);
  }
  const four = base.slice(0, 4);
  return four.map((_, idx) => four[(idx + roundIndex) % four.length]);
}

function buildRoundTask(
  mode: string,
  roundIndex: number,
  concept: Concept,
  allConcepts: Concept[],
  subjectSlug = "science"
): RoundTask {
  const q = concept.question;
  const fourOptions = buildFourOptions(
    concept,
    allConcepts,
    roundIndex,
    subjectSlug
  );

  if (mode === "simon-says") {
    const action = SIMON_ACTIONS[roundIndex % SIMON_ACTIONS.length];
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

  const subjectTheme = getSubjectAccentTheme(subject.slug);

  // Build ordered sequence of concepts for the session
  const orderedConcepts = useMemo(() => {
    const all = subject.concepts;
    if (!all.length) return [];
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
  const [justRestarted, setJustRestarted] = useState(false);

  // Resume unfinished game session if ?resume=1 was passed
  useEffect(() => {
    if (typeof window === "undefined" || !orderedConcepts.length) return;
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
  // GAME-SPECIFIC VISUAL MECHANIC STATES (100% PRESERVED)
  // ============================================================

  // 1. CATCH CATCH: 4 runners moving across the neighbourhood lane
  const [runnerX, setRunnerX] = useState<number[]>([6, 14, 4, 11]);
  const [runnerCaughtState, setRunnerCaughtState] = useState<
    "running" | "caught" | "escaped"
  >("running");

  // 2. COPS & ROBBERS: Police & Robber positions on the street chase scene
  const [policePos, setPolicePos] = useState<number>(16);
  const [robberPos, setRobberPos] = useState<number>(50);
  const [chaseOutcome, setChaseOutcome] = useState<
    "chasing" | "caught" | "escaped"
  >("chasing");

  // 3. SIMON SAYS: Game leader pose + beat timer for non-"Simon says" commands
  const [simonPose, setSimonPose] = useState<
    "idle" | "JUMP" | "CLAP" | "TURN" | "STOMP" | "stumble"
  >("idle");
  const [simonWaitProgress, setSimonWaitProgress] = useState<number>(0);

  // 4. KING: Learner progression steps toward the King's Chabutra (0..totalRounds)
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
      currentConcept
        ? buildRoundTask(
            mode,
            roundIdx,
            currentConcept,
            subject.concepts,
            subject.slug
          )
        : null,
    [mode, roundIdx, currentConcept, subject.concepts, subject.slug]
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
    setPolicePos(16);
    setRobberPos(48);
    setChaseOutcome("chasing");
    setSimonPose("idle");
    setSimonWaitProgress(0);
    setKingLastMove("idle");
    setOpenedSpots([]);
    setHideSeekHintMsg(null);
    setHadWrongPeekThisRound(false);
  }, [roundIdx]);

  // 1. CATCH CATCH ANIMATION LOOP (Playful organic movement, respects reduced motion)
  useEffect(() => {
    if (mode !== "catch-catch" || selected || gamePaused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setRunnerX([14, 28, 19, 34]);
      return;
    }
    const baseSpeeds = [0.23, 0.18, 0.26, 0.2].map(
      (s) => s * diffCfg.paceMultiplier
    );
    const interval = setInterval(() => {
      setRunnerX((prev) =>
        prev.map((x, idx) => {
          const next = x + baseSpeeds[idx % baseSpeeds.length];
          return next > 68 ? 4 : next;
        })
      );
    }, 50);
    return () => clearInterval(interval);
  }, [mode, selected, gamePaused, diffCfg.paceMultiplier]);

  // 2. COPS & ROBBERS AMBIENT CHASE LOOP
  useEffect(() => {
    if (mode !== "cops-robbers" || selected || gamePaused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const interval = setInterval(() => {
      setRobberPos((r) => {
        const next = r + 0.12 * diffCfg.paceMultiplier;
        return next > 72 ? 46 : next;
      });
    }, 60);
    return () => clearInterval(interval);
  }, [mode, selected, gamePaused, diffCfg.paceMultiplier]);

  // 3. SIMON SAYS: MATCH GAME LEADER DEMO POSE & AUTO-PASS TIMER
  useEffect(() => {
    if (mode !== "simon-says" || selected || gamePaused || !currentTask) return;
    if (currentTask.simonTargetAction) {
      const demoTimer = setTimeout(() => {
        setSimonPose(currentTask.simonTargetAction!);
      }, 200);
      return () => clearTimeout(demoTimer);
    }
  }, [mode, roundIdx, selected, gamePaused, currentTask]);

  useEffect(() => {
    if (mode !== "simon-says" || selected || gamePaused || !currentTask) return;
    if (currentTask.simonHasPrefix) return;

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
    currentTask?.simonHasPrefix,
    diffCfg.paceMultiplier,
  ]);

  if (!ready) {
    return (
      <main
        className="page-loading"
        style={{ backgroundColor: "var(--ls-bg)", color: "var(--ls-royal)" }}
      >
        Setting up your neighbourhood street game…
      </main>
    );
  }

  // "No more questions available" / empty curriculum state with illustrated feedback
  if (!hasGroundedContent(learner, subject) || !currentTask) {
    return (
      <main
        className="empty-state"
        style={{
          backgroundColor: "var(--ls-bg)",
          gap: 16,
          fontFamily: "var(--ls-font-sans)",
        }}
      >
        <StreetFeedbackIllustration kind="no-questions" size={76} />
        <h1 className="ls-h1" style={{ maxWidth: 540 }}>
          No more questions available in this house right now.
        </h1>
        <p className="ls-body" style={{ maxWidth: 460 }}>
          Step back onto Study Street to pick an active subject house and begin
          revising its hopscotch concept stones.
        </p>
        <Link className="ls-btn ls-btn-primary" href="/hub">
          <span>Back to Learning Street</span>
          <ArrowRightIcon size={15} />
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
    setPolicePos(16);
    setRobberPos(48);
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
    setJustRestarted(true);
    window.setTimeout(() => setJustRestarted(false), 2600);
  }

  function toggleHidingSpot(option: string) {
    if (selected || gamePaused) return;
    setOpenedSpots((prev) =>
      prev.includes(option)
        ? prev.filter((o) => o !== option)
        : [...prev, option]
    );
  }

  function handleCommitAnswer(answer: string, forceIncorrect = false) {
    if (selected || gamePaused || !currentTask) return;
    setSelected(answer);
    setJustRestarted(false);

    const isCorrect = !forceIncorrect && answer === currentTask.correctAnswer;
    const responseTimeMs = Math.max(300, Date.now() - roundStartedAt);
    const difficultyNum =
      difficultyMode === "hard" ? 4 : difficultyMode === "intermediate" ? 2 : 1;

    if (mode === "catch-catch") {
      setRunnerCaughtState(isCorrect ? "caught" : "escaped");
    } else if (mode === "cops-robbers") {
      if (isCorrect) {
        setChaseOutcome("caught");
        setPolicePos(Math.max(18, robberPos - 9));
      } else {
        setChaseOutcome("escaped");
        setRobberPos(86);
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
    if (selected || gamePaused || !currentTask) return;
    if (!openedSpots.includes(option)) {
      setOpenedSpots((prev) => [...prev, option]);
    }

    const isRightSpot = option === currentTask.correctAnswer;
    if (isRightSpot) {
      setHideSeekHintMsg(null);
      handleCommitAnswer(option, hadWrongPeekThisRound);
      return;
    }

    if (difficultyMode === "simple" && !hadWrongPeekThisRound) {
      setHadWrongPeekThisRound(true);
      setHideSeekHintMsg(
        `"${option}" was hiding behind this spot, not the answer — peek behind one more hiding place!`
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
  const lastRecord = roundRecords[roundRecords.length - 1];
  const isLastRound = roundIdx + 1 >= totalRounds;

  return (
    <main className="ls-game-viewport">
      {/* ============================================================
          PART 5 — STANDARDISED NEIGHBOURHOOD GAMEPLAY TOP BAR
          (Exit, Subject Stamp, Question Stones Indicator, Score, Clock, Settings)
          ============================================================ */}
      <header className="ls-game-header">
        <div className="ls-game-header-left">
          <Link
            href={`/subjects/${subject.slug}?concept=${currentConcept.id}`}
            className="ls-game-exit-link"
            title={`Exit to ${subject.house}`}
          >
            <ArrowLeftIcon size={15} />
            <span className="ls-hide-mobile">{subject.house}</span>
          </Link>

          <span className="ls-game-header-sep" aria-hidden="true" />

          <div className="ls-game-title-cluster">
            <SubjectPrintStamp subjectId={subject.slug} size={19} />
            <span className="ls-game-numeral">{config.number}</span>
            <strong className="ls-game-name">{config.name}</strong>
          </div>
        </div>

        {/* Center: Standardised Chalk Stone Question Indicator */}
        <div
          className="ls-game-progress-cluster"
          aria-label={`Question ${roundIdx + 1} of ${totalRounds}`}
        >
          <span className="ls-game-q-label">
            Task {roundIdx + 1}/{totalRounds}
          </span>
          <div className="ls-game-stone-pips" aria-hidden="true">
            {Array.from({ length: totalRounds }).map((_, i) => {
              const rec = roundRecords[i];
              const isCurrentPip = i === roundIdx;
              return (
                <span
                  key={i}
                  style={{
                    width: isCurrentPip ? 16 : 9,
                    height: 9,
                    borderRadius: 4,
                    backgroundColor: rec
                      ? rec.correct
                        ? "#688B61"
                        : "#C28B3B"
                      : isCurrentPip
                        ? "#164B83"
                        : "#DFD3BC",
                    border: isCurrentPip
                      ? "1.5px solid #164B83"
                      : "1px solid rgba(92, 71, 56, 0.3)",
                    transition: "all 0.2s ease",
                  }}
                />
              );
            })}
          </div>
        </div>

        {/* Right: Score, Clock, Quick Restart & Settings */}
        <div className="ls-game-header-right">
          <span className="ls-game-stat-chip" title="Session XP & accuracy">
            <BoltIcon size={13} color={subjectTheme.stoneEdge} />
            <span>
              +{xpEarned} XP{" "}
              <small style={{ opacity: 0.72 }}>
                ({correctSoFar}/{roundRecords.length})
              </small>
            </span>
          </span>

          <span className="ls-game-stat-chip ls-hide-xs" title="Elapsed time">
            <ClockIcon size={13} />
            <span style={{ fontVariantNumeric: "tabular-nums" }}>
              {formatClock(sessionElapsedSec)}
            </span>
          </span>

          <button
            type="button"
            aria-label="Game Settings and Pause"
            title="Pause, Restart, Instructions & Sound"
            onClick={() => {
              setSettingsOpen((o) => !o);
              setGamePaused(true);
              setConfirmRestart(false);
            }}
            className={`ls-game-icon-btn ${settingsOpen ? "is-active" : ""}`}
          >
            <SlidersIcon size={15} />
          </button>
        </div>
      </header>

      {/* ============================================================
          PAUSE & SETTINGS MODAL WITH ILLUSTRATED FEEDBACK VIGNETTES
          ============================================================ */}
      {(settingsOpen || gamePaused) && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Game Settings"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 60,
            backgroundColor: "rgba(26, 32, 44, 0.38)",
            display: "grid",
            placeItems: "center",
            padding: 16,
          }}
        >
          <div
            style={{
              width: "min(400px, 100%)",
              backgroundColor: "#FAF6EC",
              border: "2px solid #164B83",
              borderRadius: 20,
              padding: "22px 24px",
              display: "flex",
              flexDirection: "column",
              gap: 12,
              boxShadow: "0 18px 40px rgba(24, 32, 48, 0.22)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 12,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <StreetFeedbackIllustration
                  kind={confirmRestart ? "restarted" : "paused"}
                  size={44}
                />
                <div>
                  <span
                    className="ls-ed-kicker"
                    style={{ fontSize: 10, color: "var(--ls-muted)" }}
                  >
                    {confirmRestart ? "WIPE SLATE FRESH" : "GAME PAUSED"}
                  </span>
                  <h2
                    style={{
                      margin: 0,
                      fontSize: 21,
                      fontFamily: "var(--ls-font-display)",
                      color: "#164B83",
                    }}
                  >
                    {config.name}
                  </h2>
                </div>
              </div>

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
              <p
                style={{
                  margin: 0,
                  fontSize: 13,
                  lineHeight: 1.48,
                  color: "#252D35",
                  backgroundColor: "#F2EBDD",
                  padding: "10px 12px",
                  borderRadius: 12,
                  border: "1px solid rgba(92, 71, 56, 0.24)",
                }}
              >
                <strong>How to play:</strong> {config.purpose}
              </p>
            )}

            <button
              type="button"
              className="ls-btn ls-btn-primary"
              onClick={() => {
                setSettingsOpen(false);
                setGamePaused(false);
                setConfirmRestart(false);
              }}
              style={{ justifyContent: "center" }}
            >
              Resume Street Game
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
                  window.dispatchEvent(
                    new CustomEvent("ls-toggle-sound", {
                      detail: { muted: next },
                    })
                  );
                }
              }}
              style={{ justifyContent: "center", gap: 8 }}
            >
              {soundMuted ? (
                <>
                  <VolumeOffIcon size={15} />
                  <span>Street Sound: Off (Tap to Unmute)</span>
                </>
              ) : (
                <>
                  <VolumeOnIcon size={15} />
                  <span>Street Sound: On (Tap to Mute)</span>
                </>
              )}
            </button>

            {!confirmRestart ? (
              <button
                type="button"
                className="ls-btn ls-btn-ghost"
                onClick={() => setConfirmRestart(true)}
                style={{ justifyContent: "center", color: "#8C4328" }}
              >
                Restart Session
              </button>
            ) : (
              <div
                style={{
                  padding: "11px 13px",
                  borderRadius: 12,
                  backgroundColor: "#F3E2D9",
                  border: "1px solid rgba(140, 67, 40, 0.3)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                }}
              >
                <span
                  style={{ fontSize: 12.5, fontWeight: 700, color: "#6E2E18" }}
                >
                  Wipe current round &amp; session score clean? Saved house
                  progress stays safe.
                </span>
                <div style={{ display: "flex", gap: 8 }}>
                  <button
                    type="button"
                    className="ls-btn ls-btn-sm"
                    onClick={handleRestartSession}
                    style={{
                      flex: 1,
                      backgroundColor: "#964B2E",
                      color: "#FAF6EC",
                      borderColor: "#964B2E",
                      justifyContent: "center",
                    }}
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
              <ArrowLeftIcon size={14} />
              <span>Exit to {subject.house}</span>
            </Link>
          </div>
        </div>
      )}

      {/* ============================================================
          MAIN NEIGHBOURHOOD STREET GAME STAGE
          ============================================================ */}
      <div className="ls-game-main-stage">
        {/* Standardised Open Editorial Instruction & Question Prompt */}
        <div className="ls-game-prompt-block">
          <span className="ls-game-prompt-kicker">
            {subject.name} • {currentConcept.title} • {diffCfg.label}
          </span>

          {mode === "simon-says" ? (
            <>
              <h1 className="ls-game-prompt-heading is-simon">
                &ldquo;{currentTask.simonCommandText}&rdquo;
              </h1>
              <p className="ls-game-prompt-sub">
                Concept check — <strong>{currentConcept.title}:</strong>{" "}
                {currentConcept.explanation}
              </p>
            </>
          ) : (
            <h1 className="ls-game-prompt-heading">{currentTask.prompt}</h1>
          )}

          {mode === "hide-seek" && hideSeekHintMsg && (
            <p
              style={{
                margin: "4px auto 0",
                fontSize: 12.5,
                fontWeight: 700,
                color: "#8C4328",
              }}
            >
              {hideSeekHintMsg}
            </p>
          )}
        </div>

        {/* ==========================================================
            GAME 1: CATCH CATCH
            Illustrated Indian street scene with 4 distinct schoolchildren
            moving organically with dust trails & gentle perspective scale
            ========================================================== */}
        {mode === "catch-catch" && (
          <div className="ls-street-canvas ls-catch-scene">
            {/* Illustrated Neighbourhood Street Backdrop: Compound Wall, Neem Branch, Pots & Gully Post */}
            <svg
              viewBox="0 0 960 360"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="ls-scene-bg-svg"
            >
              {/* Warm morning sky/wall band along top of street */}
              <rect x="0" y="0" width="960" height="58" fill="#EFE4CE" />
              <rect x="0" y="54" width="960" height="6" fill="#C9B391" />
              {/* Diagonal soft wall shadow onto earth lane */}
              <polygon
                points="0,60 960,60 945,78 0,82"
                fill="rgba(74, 54, 36, 0.065)"
              />

              {/* Hanging neem foliage in top-left & terracotta pots along wall */}
              <g opacity="0.88">
                <circle cx="52" cy="14" r="32" fill="#789B70" />
                <circle cx="92" cy="10" r="26" fill="#63865C" />
                <circle cx="128" cy="6" r="20" fill="#89AC80" />
              </g>
              {[230, 560, 770].map((px, idx) => (
                <g key={px} transform={`translate(${px}, 54) scale(0.9)`}>
                  <polygon
                    points="-8,-12 8,-12 5.5,0 -5.5,0"
                    fill="#C8684B"
                    stroke="#4E3829"
                    strokeWidth="1"
                  />
                  <ellipse
                    cx="-4"
                    cy="-16"
                    rx="5"
                    ry="3"
                    transform="rotate(-22 -4 -16)"
                    fill="#587D52"
                  />
                  <ellipse
                    cx="4"
                    cy="-15.5"
                    rx="5"
                    ry="3"
                    transform="rotate(22 4 -15.5)"
                    fill="#6C9264"
                  />
                  <circle
                    cx="0"
                    cy="-18"
                    r="2.2"
                    fill={idx % 2 === 0 ? "#E4A646" : "#DE6D4B"}
                  />
                </g>
              ))}

              {/* Subtle hand-chalked footpath stripes & courtyard stone seams */}
              {[136, 212, 288].map((ly) => (
                <line
                  key={ly}
                  x1="28"
                  y1={ly}
                  x2="890"
                  y2={ly - 6}
                  stroke="rgba(104, 82, 56, 0.16)"
                  strokeWidth="1.4"
                  strokeDasharray="12 10"
                />
              ))}

              {/* Right-side Wooden Gully Corner Boundary Post & Cloth Pennants (replaces pink box) */}
              <g transform="translate(918, 44)">
                <line
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="304"
                  stroke="#7D5438"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <circle cx="0" cy="0" r="5" fill="#D9A248" stroke="#423329" strokeWidth="1.2" />
                {[38, 114, 190, 264].map((py, idx) => (
                  <polygon
                    key={py}
                    points={`0,${py} -16,${py + 7} 0,${py + 14}`}
                    fill={idx % 2 === 0 ? "#CE6A4B" : "#D9A248"}
                    opacity="0.82"
                  />
                ))}
              </g>
            </svg>

            {/* Wooden Gully Corner Sign */}
            <div className="ls-catch-corner-sign" aria-hidden="true">
              GULLY CORNER
            </div>

            {/* 4 Staggered Street Runners with Depth Scale & Dust Trails */}
            <div className="ls-catch-lanes">
              {currentTask.options.map((option, i) => {
                const isSelected = selected === option;
                const isCorrect =
                  !!selected && option === currentTask.correctAnswer;
                const isWrongSelected = isSelected && !isCorrect;
                const swatch = STONE_SWATCHES[i % STONE_SWATCHES.length];

                const rawPos = runnerX[i % runnerX.length] || 10;
                const displayLeft = isWrongSelected ? 78 : Math.min(rawPos, 68);
                // Perspective depth: top lane slightly smaller, foreground lane larger + recedes gently as runner moves away!
                const laneBaseScale = 0.92 + i * 0.035;
                const perspectiveScale = Math.max(
                  0.86,
                  laneBaseScale - (displayLeft / 100) * 0.09
                );
                const slightSlopeY = -(displayLeft * 0.09);

                const spriteState = isCorrect
                  ? "caught"
                  : isWrongSelected
                    ? "escaped"
                    : "running";

                return (
                  <div key={option} className="ls-catch-lane-row">
                    <button
                      type="button"
                      disabled={!!selected}
                      onClick={() => handleCommitAnswer(option)}
                      className={`ls-catch-runner-target ${
                        isCorrect
                          ? "is-correct"
                          : isWrongSelected
                            ? "is-wrong"
                            : ""
                      }`}
                      style={{
                        left: `${displayLeft}%`,
                        transform: `translateY(${slightSlopeY.toFixed(
                          1
                        )}px) scale(${perspectiveScale.toFixed(3)})`,
                        transition: isWrongSelected
                          ? "left 0.45s cubic-bezier(0.22, 1, 0.36, 1)"
                          : "left 0.08s linear",
                        zIndex: isSelected ? 8 : i + 2,
                      }}
                    >
                      {/* Illustrated Schoolchild Sprite */}
                      <div className="ls-catch-sprite-box">
                        <CatchStreetChildSprite
                          variant={i}
                          state={spriteState}
                        />
                      </div>

                      {/* Hand-Crafted Parchment / Chalk Slate Answer Banner Carried Beside Runner */}
                      <div
                        className="ls-catch-slate"
                        style={{
                          backgroundColor: isCorrect
                            ? "#DFEBD9"
                            : isWrongSelected
                              ? "#F4E0D6"
                              : "#FBF8F0",
                          borderColor: isCorrect
                            ? "#4D6F47"
                            : isWrongSelected
                              ? "#A84E32"
                              : swatch.edge,
                        }}
                      >
                        <span
                          className="ls-catch-slate-tag"
                          style={{
                            color: isCorrect
                              ? "#2F542A"
                              : isWrongSelected
                                ? "#8C3B22"
                                : swatch.ink,
                          }}
                        >
                          {isCorrect
                            ? "Caught ✓"
                            : isWrongSelected && runnerCaughtState === "escaped"
                              ? "Ran off!"
                              : `Child ${i + 1} • Tap to catch`}
                        </span>
                        <strong className="ls-catch-slate-answer">
                          {option}
                        </strong>
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ==========================================================
            GAME 2: COPS & ROBBERS
            Neighbourhood street chase scene with Hawaldar police character,
            bicycle, kirana house, chai stall & 4 illustrated street corners
            ========================================================== */}
        {mode === "cops-robbers" && (
          <div className="ls-chase-layout">
            {/* Upper Stage: Miniature Indian Neighbourhood Chase Diorama */}
            <div
              className={`ls-street-canvas ls-chase-diorama ${
                chaseOutcome === "caught"
                  ? "is-caught"
                  : chaseOutcome === "escaped"
                    ? "is-escaped"
                    : ""
              }`}
            >
              {/* Neighbourhood Buildings, Bicycle, Tree & Getaway Arch Backdrop */}
              <svg
                viewBox="0 0 920 155"
                preserveAspectRatio="xMidYMax slice"
                aria-hidden="true"
                className="ls-scene-bg-svg"
              >
                {/* Sky / distant terrace */}
                <rect x="0" y="0" width="920" height="98" fill="#F4ECDA" />

                {/* Left: Little Lime-Washed Neighbourhood Kirana / Chowki Corner */}
                <g transform="translate(26, 20)">
                  <rect
                    x="0"
                    y="16"
                    width="108"
                    height="64"
                    rx="3"
                    fill="#EFE2C8"
                    stroke="#5C4738"
                    strokeWidth="1.3"
                  />
                  <polygon
                    points="-6,16 114,16 106,4 2,4"
                    fill="#C96A4B"
                    stroke="#5C4738"
                    strokeWidth="1.2"
                  />
                  <rect
                    x="16"
                    y="32"
                    width="24"
                    height="26"
                    rx="2"
                    fill="#8BA6B9"
                    stroke="#5C4738"
                    strokeWidth="1.1"
                  />
                  <rect
                    x="56"
                    y="34"
                    width="32"
                    height="46"
                    rx="2"
                    fill="#7D5438"
                    stroke="#422B1B"
                    strokeWidth="1.1"
                  />
                </g>

                {/* Courtyard Neem Tree & Parked Bicycle in Midground */}
                <g transform="translate(268, 22)" opacity="0.9">
                  <rect x="20" y="38" width="9" height="42" fill="#7D5438" />
                  <circle cx="14" cy="28" r="19" fill="#6D9165" />
                  <circle cx="34" cy="30" r="18" fill="#5A7D53" />
                  <circle cx="24" cy="17" r="20" fill="#7FA277" />
                </g>
                <g transform="translate(332, 74)" opacity="0.82">
                  <circle cx="0" cy="16" r="8.5" fill="none" stroke="#283558" strokeWidth="1.6" />
                  <circle cx="26" cy="16" r="8.5" fill="none" stroke="#283558" strokeWidth="1.6" />
                  <path
                    d="M0 16 L11 16 L19 5 L6 5 Z M19 5 L26 16"
                    stroke="#B85C3E"
                    strokeWidth="1.7"
                    fill="none"
                  />
                </g>

                {/* Small Striped Chai Stall & Streetlamp */}
                <g transform="translate(565, 34)" opacity="0.9">
                  <line x1="8" y1="16" x2="8" y2="64" stroke="#6E472E" strokeWidth="2.4" />
                  <line x1="74" y1="16" x2="74" y2="64" stroke="#6E472E" strokeWidth="2.4" />
                  <polygon points="2,18 12,4 70,4 80,18" fill="#D99B3E" stroke="#5C4738" strokeWidth="1.1" />
                  <rect x="6" y="42" width="70" height="22" rx="2" fill="#E3D1B2" stroke="#5C4738" strokeWidth="1.1" />
                </g>

                {/* Right: Narrow Sandstone Getaway Gully Archway */}
                <g transform="translate(808, 16)">
                  <path
                    d="M0 82 V12 H88 V82 H66 V38 C66 24, 22 24, 22 38 V82 Z"
                    fill="#DFCCB0"
                    stroke="#5C4738"
                    strokeWidth="1.3"
                  />
                </g>

                {/* Sandstone Street Road & Hand-Chalked Centre Dashes */}
                <rect x="0" y="98" width="920" height="57" fill="#E8DAC0" />
                <line x1="0" y1="98" x2="920" y2="98" stroke="#B8A282" strokeWidth="1.5" />
                <line
                  x1="28"
                  y1="128"
                  x2="892"
                  y2="128"
                  stroke="#FAF6EC"
                  strokeWidth="2.2"
                  strokeDasharray="16 12"
                  strokeLinecap="round"
                />
              </svg>

              {/* Subtle Status Banner on Top of Street Scene */}
              <div className="ls-chase-status-strip">
                <span>CHOWKI CORNER</span>
                <strong
                  style={{
                    color:
                      chaseOutcome === "caught"
                        ? "#2E5429"
                        : chaseOutcome === "escaped"
                          ? "#8C3B22"
                          : "#164B83",
                  }}
                >
                  {chaseOutcome === "caught"
                    ? "Intercepted! The hawaldar caught the trickster."
                    : chaseOutcome === "escaped"
                      ? "Wrong corner — the trickster slipped down the gully!"
                      : "Direct the neighbourhood police to the right street corner"}
                </strong>
                <span>NARROW GULLY</span>
              </div>

              {/* Illustrated Neighbourhood Police Character */}
              <div
                className="ls-chase-actor"
                style={{
                  left: `${policePos}%`,
                  zIndex: 4,
                }}
              >
                <div style={{ width: 62, height: 74 }}>
                  <StreetPoliceSprite outcome={chaseOutcome} />
                </div>
                <span className="ls-chase-actor-tag is-police">
                  {chaseOutcome === "caught" ? "Intercepted!" : "Hawaldar"}
                </span>
              </div>

              {/* Illustrated Misconception Runner Character */}
              <div
                className="ls-chase-actor"
                style={{
                  left: `${robberPos}%`,
                  zIndex: 3,
                }}
              >
                <div style={{ width: 60, height: 72 }}>
                  <StreetRobberSprite outcome={chaseOutcome} />
                </div>
                <span className="ls-chase-actor-tag is-robber">
                  {chaseOutcome === "caught"
                    ? "Stopped"
                    : chaseOutcome === "escaped"
                      ? "Slipped past"
                      : "Running"}
                </span>
              </div>
            </div>

            {/* Lower Stage: 4 Illustrated Street Corner Checkpoints */}
            <div className="ls-game-grid-4">
              {currentTask.options.map((option, i) => {
                const isSelected = selected === option;
                const isCorrect =
                  !!selected && option === currentTask.correctAnswer;
                const isWrong = isSelected && !isCorrect;
                const swatch = STONE_SWATCHES[i % STONE_SWATCHES.length];
                const cornerNames = [
                  "Banyan Corner",
                  "Market Gate",
                  "Cycle & Chai Stand",
                  "School Crossing",
                ];

                return (
                  <button
                    key={option}
                    type="button"
                    disabled={!!selected}
                    onClick={() => handleCommitAnswer(option)}
                    className={`ls-street-choice-tile ${
                      isCorrect ? "is-correct" : isWrong ? "is-wrong" : ""
                    }`}
                    style={{
                      backgroundColor: isCorrect
                        ? "#E0ECD9"
                        : isWrong
                          ? "#F4E2D8"
                          : "#FBF8F0",
                      borderColor: isCorrect
                        ? "#4D6F47"
                        : isWrong
                          ? "#A84E32"
                          : swatch.edge,
                    }}
                  >
                    <div style={{ width: "100%" }}>
                      <StreetCheckpointVignette index={i} />
                      <span
                        className="ls-choice-kicker"
                        style={{ color: swatch.ink, marginTop: 4 }}
                      >
                        {cornerNames[i % cornerNames.length]}
                      </span>
                    </div>

                    <strong className="ls-choice-answer">{option}</strong>

                    <span
                      className="ls-choice-cta"
                      style={{
                        backgroundColor: isCorrect
                          ? "#4D6F47"
                          : isWrong
                            ? "#9E4B31"
                            : swatch.bg,
                        color: isCorrect || isWrong ? "#FAF6EC" : swatch.ink,
                        borderColor: isCorrect
                          ? "#4D6F47"
                          : isWrong
                            ? "#9E4B31"
                            : swatch.edge,
                      }}
                    >
                      {isCorrect
                        ? "Caught at this corner ✓"
                        : isWrong
                          ? "Empty corner"
                          : "Send Hawaldar here →"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ==========================================================
            GAME 3: SIMON SAYS
            Consistent illustrated Game Leader ("Didi") on courtyard chabutra
            demonstrating exact body poses matching the written instruction
            ========================================================== */}
        {mode === "simon-says" && (
          <div className="ls-street-canvas ls-simon-stage">
            {/* Left Column: 4 Illustrated Action Stones + Hold Still Sandstone Bar */}
            <div className="ls-simon-controls">
              <div className="ls-simon-grid-2x2">
                {(["JUMP", "TURN", "CLAP", "STOMP"] as const).map(
                  (act, idx) => {
                    const isSelected = selected === act;
                    const isCorrect =
                      !!selected && act === currentTask.correctAnswer;
                    const isWrong = isSelected && !isCorrect;
                    const swatch = STONE_SWATCHES[idx];

                    return (
                      <button
                        key={act}
                        type="button"
                        disabled={!!selected}
                        onClick={() => handleCommitAnswer(act)}
                        className={`ls-simon-action-tile ${
                          isCorrect ? "is-correct" : isWrong ? "is-wrong" : ""
                        }`}
                        style={{
                          backgroundColor: isCorrect
                            ? "#E0ECD9"
                            : isWrong
                              ? "#F4E2D8"
                              : swatch.bg,
                          borderColor: isCorrect
                            ? "#4D6F47"
                            : isWrong
                              ? "#A84E32"
                              : swatch.edge,
                          color: isCorrect
                            ? "#2A4726"
                            : isWrong
                              ? "#7C3019"
                              : swatch.ink,
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 10,
                          }}
                        >
                          <SimonActionMotif action={act} />
                          <span style={{ fontSize: 19, fontWeight: 800 }}>
                            {act}
                          </span>
                        </div>
                        <span style={{ fontSize: 12, fontWeight: 700, opacity: 0.82 }}>
                          {isCorrect ? "Matched ✓" : "Perform →"}
                        </span>
                      </button>
                    );
                  }
                )}
              </div>

              {/* Tactile Sandstone "Hold Still — Simon Didn't Say!" Control */}
              <button
                type="button"
                disabled={!!selected}
                onClick={() => handleCommitAnswer("DO_NOT_ACT")}
                className="ls-simon-hold-btn"
                style={{
                  backgroundColor:
                    selected === "DO_NOT_ACT"
                      ? currentTask.correctAnswer === "DO_NOT_ACT"
                        ? "#4D6F47"
                        : "#9E4B31"
                      : "#164B83",
                }}
              >
                {/* Subtle progress fill bar when waiting out a non-Simon command */}
                {!currentTask.simonHasPrefix &&
                  !selected &&
                  simonWaitProgress > 0 && (
                    <span
                      aria-hidden="true"
                      style={{
                        position: "absolute",
                        left: 0,
                        top: 0,
                        bottom: 0,
                        width: `${simonWaitProgress}%`,
                        backgroundColor: "rgba(250, 246, 236, 0.16)",
                        transition: "width 0.1s linear",
                      }}
                    />
                  )}
                <span style={{ position: "relative", zIndex: 1 }}>
                  Hold Still — Simon Didn&apos;t Say!
                  {!currentTask.simonHasPrefix &&
                    !selected &&
                    simonWaitProgress > 0 &&
                    ` (${100 - simonWaitProgress}%)`}
                </span>
              </button>
            </div>

            {/* Right Column: Courtyard Chabutra & Consistent Game Leader Character */}
            <div className="ls-simon-leader-card">
              <div className="ls-simon-speech-pill">
                <span>LEADER POSE: {simonPose.toUpperCase()}</span>
              </div>

              <div style={{ width: "100%", maxWidth: 235, flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <SimonLeaderSceneSvg
                  pose={simonPose}
                  hasPrefix={currentTask.simonHasPrefix}
                />
              </div>
            </div>
          </div>
        )}

        {/* ==========================================================
            GAME 4: KING
            Traditional street-play stepping stones leading up to a raised
            Chabutra platform, RAJA signboard, marigold garland & street crown
            ========================================================== */}
        {mode === "king" && (
          <div className="ls-chase-layout">
            {/* Upper Stage: Illustrated Courtyard Path to the King's Chabutra */}
            <div className="ls-street-canvas ls-king-courtyard">
              <div className="ls-chase-status-strip">
                <span>
                  COURTYARD PATH: STONE {kingStep} OF {totalRounds}
                </span>
                <strong
                  style={{
                    color:
                      kingLastMove === "forward"
                        ? "#2E5429"
                        : kingLastMove === "blocked"
                          ? "#8C3B22"
                          : "#164B83",
                  }}
                >
                  {kingLastMove === "forward"
                    ? "Stepped forward toward the Raja Chabutra!"
                    : kingLastMove === "blocked"
                      ? "Paused on this stone — try the next question!"
                      : "Conquer each stone to climb onto the King's platform"}
                </strong>
                <span>RAJA CHABUTRA</span>
              </div>

              <div
                className="ls-king-stones-track"
                style={{
                  gridTemplateColumns: `repeat(${totalRounds + 1}, minmax(0, 1fr))`,
                }}
              >
                {Array.from({ length: totalRounds + 1 }).map((_, stepIdx) => {
                  const isLearnerHere = kingStep === stepIdx;
                  const isPassed = stepIdx < kingStep;
                  const isKingGoal = stepIdx === totalRounds;

                  return (
                    <div key={stepIdx} className="ls-king-step-col">
                      {/* Character or Raja Crown + Signboard above the stone */}
                      <div className="ls-king-actor-slot">
                        {isLearnerHere ? (
                          <div style={{ width: 46, height: 60 }}>
                            <KingPlayerCharacterSvg
                              crowned={isKingGoal}
                              moveState={kingLastMove}
                            />
                          </div>
                        ) : isKingGoal ? (
                          <KingPlatformCrownSvg active={kingStep >= totalRounds} />
                        ) : null}
                      </div>

                      {/* Carved Irregular Courtyard Stepping Stone / Raised Chabutra */}
                      <div
                        className={`ls-king-stone-slab ${
                          isKingGoal ? "is-throne" : ""
                        } ${isLearnerHere ? "is-here" : ""} ${
                          isPassed ? "is-passed" : ""
                        }`}
                        style={{
                          height: isKingGoal ? 46 : 36 + (stepIdx % 2) * 3,
                          backgroundColor: isKingGoal
                            ? "#F3E2B8"
                            : isLearnerHere
                              ? "#E4ECF5"
                              : isPassed
                                ? "#DCEAD7"
                                : "#EFE5D1",
                          borderColor: isKingGoal
                            ? "#966B22"
                            : isLearnerHere
                              ? "#164B83"
                              : isPassed
                                ? "#55784E"
                                : "#B8A282",
                        }}
                      >
                        <span>
                          {isKingGoal
                            ? "KING"
                            : stepIdx === 0
                              ? "START"
                              : `STONE ${stepIdx}`}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Lower Stage: 4 Carved Sandstone Stepping-Stone Choices */}
            <div className="ls-game-grid-4">
              {currentTask.options.map((option, i) => {
                const isSelected = selected === option;
                const isCorrect =
                  !!selected && option === currentTask.correctAnswer;
                const isWrong = isSelected && !isCorrect;
                const swatch = STONE_SWATCHES[i % STONE_SWATCHES.length];

                return (
                  <button
                    key={option}
                    type="button"
                    disabled={!!selected}
                    onClick={() => handleCommitAnswer(option)}
                    className={`ls-street-choice-tile ${
                      isCorrect ? "is-correct" : isWrong ? "is-wrong" : ""
                    }`}
                    style={{
                      backgroundColor: isCorrect
                        ? "#E0ECD9"
                        : isWrong
                          ? "#F4E2D8"
                          : "#FBF8F0",
                      borderColor: isCorrect
                        ? "#4D6F47"
                        : isWrong
                          ? "#A84E32"
                          : swatch.edge,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        width: "100%",
                      }}
                    >
                      <span
                        className="ls-choice-kicker"
                        style={{ color: swatch.ink }}
                      >
                        STEPPING STONE {ROMAN_NUMERALS[i]}
                      </span>
                      <span
                        style={{
                          width: 24,
                          height: 24,
                          borderRadius: "50%",
                          backgroundColor: swatch.bg,
                          border: `1.2px solid ${swatch.edge}`,
                          color: swatch.ink,
                          fontSize: 11,
                          fontWeight: 800,
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        {ROMAN_NUMERALS[i]}
                      </span>
                    </div>

                    <strong className="ls-choice-answer">{option}</strong>

                    <span
                      className="ls-choice-cta"
                      style={{
                        backgroundColor: isCorrect
                          ? "#4D6F47"
                          : isWrong
                            ? "#9E4B31"
                            : swatch.bg,
                        color: isCorrect || isWrong ? "#FAF6EC" : swatch.ink,
                        borderColor: isCorrect
                          ? "#4D6F47"
                          : isWrong
                            ? "#9E4B31"
                            : swatch.edge,
                      }}
                    >
                      {isCorrect
                        ? "Stepped forward +1 ✓"
                        : isWrong
                          ? "Stone blocked"
                          : "Step onto this stone →"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ==========================================================
            GAME 5: HIDE & SEEK
            Miniature illustrated neighbourhood hiding spots (Haveli Door,
            Banyan Tree, Chai Stall Curtain, School Bus) that physically
            open/close to reveal their contents!
            ========================================================== */}
        {mode === "hide-seek" && (
          <div className="ls-street-canvas ls-hideseek-courtyard">
            <div className="ls-game-grid-4" style={{ height: "100%" }}>
              {currentTask.options.map((option, i) => {
                const hidingPlaces = [
                  { label: "Haveli Shutter Door", hint: "Tap door to open" },
                  { label: "Courtyard Banyan Tree", hint: "Tap branches to peek" },
                  { label: "Chai Stall Curtain", hint: "Tap cloth to lift" },
                  { label: "Yellow School Bus", hint: "Tap bus to slide open" },
                ];
                const place = hidingPlaces[i % hidingPlaces.length];
                const swatch = STONE_SWATCHES[i % STONE_SWATCHES.length];
                const isOpened = openedSpots.includes(option) || !!selected;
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
                    aria-label={`${place.label} — ${
                      isOpened ? `Revealed: ${option}` : place.hint
                    }`}
                    onClick={() => toggleHidingSpot(option)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        toggleHidingSpot(option);
                      }
                    }}
                    className={`ls-hideseek-spot-card ${
                      isOpened ? "is-opened" : ""
                    } ${isCorrect ? "is-correct" : isWrong ? "is-wrong" : ""}`}
                    style={{
                      backgroundColor: isCorrect
                        ? "#E0ECD9"
                        : isWrong
                          ? "#F4E2D8"
                          : swatch.bg,
                      borderColor: isCorrect
                        ? "#4D6F47"
                        : isWrong
                          ? "#A84E32"
                          : isOpened
                            ? "#164B83"
                            : swatch.edge,
                    }}
                  >
                    {/* Header Label */}
                    <div className="ls-hideseek-spot-head">
                      <span style={{ color: swatch.ink, fontWeight: 800 }}>
                        {place.label}
                      </span>
                      <small style={{ color: "#5C4B3B", fontWeight: 700 }}>
                        {isOpened ? "Opened" : "Tap to peek"}
                      </small>
                    </div>

                    {/* Interactive Illustrated Hiding Object That Physically Swings/Slides/Rolls Open */}
                    <HideSeekSpotIllustration
                      spotIndex={i}
                      isOpen={isOpened}
                      optionText={option}
                      isCorrect={isCorrect}
                      isWrong={isWrong}
                    />

                    {/* Commit Answer Button */}
                    <button
                      type="button"
                      disabled={!!selected || !isOpened}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSearchHidingSpot(option);
                      }}
                      className="ls-choice-cta"
                      style={{
                        width: "100%",
                        backgroundColor: isCorrect
                          ? "#4D6F47"
                          : isWrong
                            ? "#9E4B31"
                            : isOpened
                              ? "#164B83"
                              : "rgba(66, 51, 41, 0.1)",
                        color:
                          isOpened || selected
                            ? "#FAF6EC"
                            : "rgba(44, 38, 32, 0.65)",
                        borderColor: isOpened ? "#164B83" : "transparent",
                        cursor: selected || !isOpened ? "default" : "pointer",
                      }}
                    >
                      {isCorrect
                        ? "Found the right concept ✓"
                        : isWrong
                          ? "Not hiding here"
                          : isOpened
                            ? "Found it! Pick this answer →"
                            : place.hint}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ============================================================
            PART 5 — STANDARDISED ILLUSTRATED FEEDBACK & NEXT TASK BAR
            ============================================================ */}
        <div
          className="ls-game-feedback-bar"
          style={{
            backgroundColor: selected
              ? lastRecord?.correct
                ? "#E5EFE1"
                : "#F5EBDD"
              : "#F2ECE0",
            borderColor: selected
              ? lastRecord?.correct
                ? "#7E9E77"
                : "#C79C5E"
              : "rgba(116, 93, 66, 0.28)",
          }}
        >
          {selected ? (
            <>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <StreetFeedbackIllustration
                  kind={
                    lastRecord?.correct
                      ? isLastRound
                        ? "round-complete"
                        : "correct"
                      : "incorrect"
                  }
                  size={44}
                />
                <div>
                  <strong
                    style={{
                      display: "block",
                      fontSize: 13.5,
                      color: "var(--ls-ink)",
                    }}
                  >
                    {lastRecord?.correct
                      ? isLastRound
                        ? `Final street task complete! (+${diffCfg.xpPerCorrect} XP)`
                        : `Well spotted! (+${diffCfg.xpPerCorrect} XP earned)`
                      : roundRecords.filter((r) => !r.correct).length >= 2
                        ? "Let's steady our footing and look closely."
                        : "Almost! Let's look at why."}
                  </strong>
                  <span
                    style={{
                      fontSize: 12.5,
                      color: "var(--ls-ink-secondary)",
                      lineHeight: 1.4,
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
                      Street Note: {currentConcept.misconception}
                    </span>
                  )}
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  flexWrap: "wrap",
                }}
              >
                {!lastRecord?.correct && (
                  <>
                    <button
                      type="button"
                      onClick={() => setShowHintInBar((v) => !v)}
                      className="ls-btn ls-btn-ghost ls-btn-sm"
                      style={{ minHeight: 36, padding: "0 12px", fontSize: 12 }}
                    >
                      {showHintInBar ? "Hide Note" : "See a Hint"}
                    </button>
                    <Link
                      href={`/subjects/${subject.slug}?concept=${currentConcept.id}&stage=2`}
                      className="ls-btn ls-btn-secondary ls-btn-sm"
                      style={{ minHeight: 36, padding: "0 12px", fontSize: 12 }}
                    >
                      Review Stone
                    </Link>
                    {roundRecords.filter((r) => !r.correct).length >= 2 && (
                      <Link
                        href={`/ai-screen?q=${encodeURIComponent(
                          `Help me understand ${currentConcept.title}`
                        )}`}
                        className="ls-btn ls-btn-pink ls-btn-sm"
                        style={{
                          minHeight: 36,
                          padding: "0 12px",
                          fontSize: 12,
                        }}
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
                  <span>
                    {isLastRound
                      ? "Complete Game & View Summary"
                      : "Next Street Task"}
                  </span>
                  <ArrowRightIcon size={14} />
                </button>
              </div>
            </>
          ) : (
            <>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                {justRestarted && (
                  <StreetFeedbackIllustration kind="restarted" size={34} />
                )}
                <span
                  style={{
                    fontSize: 12.5,
                    color: "var(--ls-ink-secondary)",
                  }}
                >
                  {justRestarted ? (
                    <strong style={{ color: "var(--ls-royal)" }}>
                      Chalk slate wiped fresh — ready from Task 1!
                    </strong>
                  ) : (
                    <>
                      <strong style={{ color: "var(--ls-ink)" }}>
                        On the street:
                      </strong>{" "}
                      {config.purpose}
                    </>
                  )}
                </span>
              </div>

              <Link
                href={`/ai-screen?q=${encodeURIComponent(
                  `Explain ${currentConcept.title}`
                )}`}
                className="ls-btn ls-btn-ghost ls-btn-sm"
                style={{
                  minHeight: 34,
                  padding: "0 14px",
                  fontSize: 12,
                  gap: 6,
                }}
              >
                <ChatIcon size={13} />
                <span>Ask AI Aunty for a clue</span>
              </Link>
            </>
          )}
        </div>
      </div>
    </main>
  );
}

import type {
  ConceptStoneView,
  SubjectHouseView,
} from "./curriculum";
import { masteryFor, type Attempt, type Learner } from "./progress";
import { readStudySession, type StudySession } from "./study-session";

export type ConceptStatus =
  | "not_explored"
  | "attempted"
  | "practising"
  | "needs_practice"
  | "revised";

export type ConceptProgressDetail = {
  conceptId: string;
  status: ConceptStatus;
  statusLabel: string;
  attemptCount: number;
  correctCount: number;
  incorrectCount: number;
  accuracyPct: number;
  masteryScore: number;
  lastAttemptAt?: string;
};

export type StoneSession = {
  subjectSlug: string;
  conceptId: string;
  conceptTitle: string;
  subjectName: string;
  stage: number; // 1..6
  recallAnswer?: string;
  recallRevealed?: boolean;
  interactiveExplored?: boolean;
  practiceCorrect?: boolean;
  checkScore?: number;
  checkTotal?: number;
  wrongCount?: number;
  updatedAt: string;
};

export const STONE_SESSION_KEY = "learning-street-stone-session-v1";

export function readStoneSession(): StoneSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STONE_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoneSession;
    if (!parsed?.conceptId || !parsed?.subjectSlug) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function saveStoneSession(session: StoneSession): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STONE_SESSION_KEY, JSON.stringify(session));
  } catch {
    // ignore storage errors
  }
}

export function clearStoneSession(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(STONE_SESSION_KEY);
  } catch {
    // ignore storage errors
  }
}

/**
 * Pure qualifying-mastery predicate:
 * Never marks a concept revised purely from 1 lucky or wrong attempt.
 */
export function isConceptMastered(
  conceptId: string,
  attempts: Attempt[],
  manualMastered: string[]
): boolean {
  if (manualMastered.includes(conceptId)) return true;
  const own = attempts.filter((a) => a.conceptId === conceptId);
  if (own.length < 2) return false;
  const correctCount = own.filter((a) => a.correct).length;
  const accuracy = correctCount / own.length;
  return accuracy >= 0.7 && masteryFor(conceptId, attempts) >= 65;
}

/**
 * Real activity streak computed strictly from distinct local calendar days in attempts/manual activity.
 * Returns 0 when there is zero recorded revision history.
 */
export function computeRealStreakDays(
  attempts: Attempt[],
  manualMastered: string[]
): number {
  if (attempts.length === 0) {
    return manualMastered.length > 0 ? 1 : 0;
  }
  const dayKeys = new Set<string>();
  for (const a of attempts) {
    if (!a.timestamp) continue;
    const d = new Date(a.timestamp);
    if (Number.isNaN(d.getTime())) continue;
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(
      2,
      "0"
    )}-${String(d.getDate()).padStart(2, "0")}`;
    dayKeys.add(key);
  }
  if (dayKeys.size === 0) return 1;

  const sortedDays = Array.from(dayKeys).sort().reverse();
  const today = new Date();
  const todayKey = `${today.getFullYear()}-${String(
    today.getMonth() + 1
  ).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  const yesterday = new Date(today.getTime() - 86400000);
  const yesterdayKey = `${yesterday.getFullYear()}-${String(
    yesterday.getMonth() + 1
  ).padStart(2, "0")}-${String(yesterday.getDate()).padStart(2, "0")}`;

  // Count consecutive days from most recent active day if it is today or yesterday; otherwise active days count starts at 1 for last active cluster
  let anchorTime = new Date(`${sortedDays[0]}T00:00:00`).getTime();
  if (sortedDays[0] !== todayKey && sortedDays[0] !== yesterdayKey) {
    return 1;
  }
  let streak = 1;
  for (let i = 1; i < sortedDays.length; i++) {
    const t = new Date(`${sortedDays[i]}T00:00:00`).getTime();
    if (Math.round((anchorTime - t) / 86400000) === 1) {
      streak += 1;
      anchorTime = t;
    } else {
      break;
    }
  }
  return streak;
}

export function getConceptStatusDetail(
  conceptId: string,
  attempts: Attempt[],
  manualMastered: string[]
): ConceptProgressDetail {
  const own = attempts.filter((a) => a.conceptId === conceptId);
  const attemptCount = own.length;
  const correctCount = own.filter((a) => a.correct).length;
  const incorrectCount = attemptCount - correctCount;
  const accuracyPct =
    attemptCount > 0 ? Math.round((correctCount / attemptCount) * 100) : 0;
  const masteryScore = masteryFor(conceptId, attempts);
  const latest = own[0];
  const isManual = manualMastered.includes(conceptId);

  if (attemptCount === 0 && !isManual) {
    return {
      conceptId,
      status: "not_explored",
      statusLabel: "Not explored",
      attemptCount: 0,
      correctCount: 0,
      incorrectCount: 0,
      accuracyPct: 0,
      masteryScore: 0,
    };
  }

  if (isManual && (attemptCount === 0 || accuracyPct >= 60)) {
    return {
      conceptId,
      status: "revised",
      statusLabel: "Revised",
      attemptCount,
      correctCount,
      incorrectCount,
      accuracyPct: attemptCount > 0 ? accuracyPct : 100,
      masteryScore: Math.max(85, masteryScore),
      lastAttemptAt: latest?.timestamp,
    };
  }

  // Flag needs_practice if accuracy < 65% or most recent attempt was wrong
  if (incorrectCount > 0 && (accuracyPct < 65 || (latest && !latest.correct))) {
    return {
      conceptId,
      status: "needs_practice",
      statusLabel: "Needs more practice",
      attemptCount,
      correctCount,
      incorrectCount,
      accuracyPct,
      masteryScore,
      lastAttemptAt: latest?.timestamp,
    };
  }

  if (isConceptMastered(conceptId, attempts, manualMastered)) {
    return {
      conceptId,
      status: "revised",
      statusLabel: "Revised",
      attemptCount,
      correctCount,
      incorrectCount,
      accuracyPct,
      masteryScore,
      lastAttemptAt: latest?.timestamp,
    };
  }

  if (attemptCount >= 2) {
    return {
      conceptId,
      status: "practising",
      statusLabel: "Practising",
      attemptCount,
      correctCount,
      incorrectCount,
      accuracyPct,
      masteryScore,
      lastAttemptAt: latest?.timestamp,
    };
  }

  return {
    conceptId,
    status: "attempted",
    statusLabel: "Attempted",
    attemptCount,
    correctCount,
    incorrectCount,
    accuracyPct,
    masteryScore,
    lastAttemptAt: latest?.timestamp,
  };
}

export type RevisionScenario =
  | "first_time"
  | "returning"
  | "resume"
  | "needs_practice"
  | "all_complete";

export type RevisionRecommendation = {
  scenario: RevisionScenario;
  ctaLabel: string;
  kicker: string;
  headline: string;
  reason: string;
  subject: SubjectHouseView;
  concept: ConceptStoneView;
  href: string;
  restartHref?: string;
  secondaryHref: string;
  secondaryLabel: string;
  lastLeftOffLabel?: string;
  weakConceptsCount: number;
};

/**
 * Computes the student's live Let's Revise recommendation across Scenarios A-E
 * strictly from saved attempts, manualMastered, unfinished sessions, and enrolled subjects.
 */
export function computeRevisionRecommendation(params: {
  subjects: SubjectHouseView[];
  enrolledIds: string[];
  attempts: Attempt[];
  manualMastered: string[];
  studySession?: StudySession | null;
  stoneSession?: StoneSession | null;
}): RevisionRecommendation {
  const {
    subjects,
    enrolledIds,
    attempts,
    manualMastered,
    studySession = null,
    stoneSession = null,
  } = params;

  const enrolled = subjects.filter((s) => enrolledIds.includes(s.id));
  const pool = enrolled.length > 0 ? enrolled : subjects;
  const firstSubject = pool[0] || subjects[0];
  const firstConcept = firstSubject.chapters[0].concepts[0];

  const flatEntries: Array<{
    subject: SubjectHouseView;
    concept: ConceptStoneView;
    detail: ConceptProgressDetail;
  }> = [];

  for (const s of pool) {
    for (const ch of s.chapters) {
      for (const c of ch.concepts) {
        flatEntries.push({
          subject: s,
          concept: c,
          detail: getConceptStatusDetail(c.id, attempts, manualMastered),
        });
      }
    }
  }

  const weakEntries = flatEntries.filter(
    (e) => e.detail.status === "needs_practice"
  );

  // SCENARIO C: Unfinished Concept Stone or Unfinished Street Game session
  if (stoneSession && stoneSession.stage >= 1 && stoneSession.stage < 6) {
    const matchedEntry =
      flatEntries.find((e) => e.concept.id === stoneSession.conceptId) || {
        subject:
          subjects.find((s) => s.slug === stoneSession.subjectSlug) ||
          firstSubject,
        concept: firstConcept,
      };
    return {
      scenario: "resume",
      ctaLabel: "Resume Revision",
      kicker: "UNFINISHED SESSION",
      headline: `Pick up ${matchedEntry.concept.title} at Stage ${stoneSession.stage} of 6`,
      reason: `You paused inside ${matchedEntry.subject.houseName} on Stage ${stoneSession.stage}. Your recall progress is saved.`,
      subject: matchedEntry.subject,
      concept: matchedEntry.concept,
      href: `/subjects/${matchedEntry.subject.slug}?concept=${matchedEntry.concept.id}&resume=1`,
      restartHref: `/subjects/${matchedEntry.subject.slug}?concept=${matchedEntry.concept.id}&restart=1`,
      secondaryHref: `/subjects/${matchedEntry.subject.slug}`,
      secondaryLabel: `Open ${matchedEntry.subject.houseName}`,
      lastLeftOffLabel: `Paused: ${matchedEntry.subject.houseName} • ${matchedEntry.concept.title} (Stage ${stoneSession.stage}/6)`,
      weakConceptsCount: weakEntries.length,
    };
  }

  if (
    studySession &&
    (studySession.status === "playing" || studySession.status === "intro") &&
    studySession.selectedGame &&
    (studySession.roundResults?.length || 0) < (studySession.totalPlannedQuestions || 4)
  ) {
    const matchedSubject =
      subjects.find((s) => s.slug === studySession.subjectSlug) || firstSubject;
    const matchedConcept =
      matchedSubject.chapters
        .flatMap((ch) => ch.concepts)
        .find((c) => c.id === studySession.conceptId) ||
      matchedSubject.chapters[0].concepts[0];
    const doneRounds = studySession.roundResults?.length || 0;
    const totalRounds = studySession.totalPlannedQuestions || 4;
    const resumeHref =
      studySession.status === "playing"
        ? `/games/${studySession.selectedGame}?subject=${matchedSubject.slug}&concept=${matchedConcept.id}&difficulty=${studySession.difficultyMode}&resume=1`
        : `/games/intro?game=${studySession.selectedGame}&subject=${matchedSubject.slug}&concept=${matchedConcept.id}`;

    return {
      scenario: "resume",
      ctaLabel: "Resume Revision",
      kicker: "UNFINISHED STREET GAME",
      headline: `Continue ${matchedConcept.title} (${doneRounds}/${totalRounds} rounds)`,
      reason: `You left an unfinished round in ${matchedSubject.houseName}. Resume cleanly or restart the concept stone.`,
      subject: matchedSubject,
      concept: matchedConcept,
      href: resumeHref,
      restartHref: `/subjects/${matchedSubject.slug}?concept=${matchedConcept.id}&restart=1`,
      secondaryHref: `/subjects/${matchedSubject.slug}?concept=${matchedConcept.id}`,
      secondaryLabel: `Revise Concept Stone`,
      lastLeftOffLabel: `Paused: ${matchedConcept.title} • ${doneRounds}/${totalRounds} game rounds`,
      weakConceptsCount: weakEntries.length,
    };
  }

  // SCENARIO A: First-time visitor (no recorded attempts & no manual completions)
  if (attempts.length === 0 && manualMastered.length === 0) {
    return {
      scenario: "first_time",
      ctaLabel: "Let's Revise!",
      kicker: "START HERE",
      headline: "Choose a house and open your first concept stone",
      reason: `Begin with ${firstSubject.houseName} — quick recall, an interactive visual, and a 2-minute check.`,
      subject: firstSubject,
      concept: firstConcept,
      href: `/subjects/${firstSubject.slug}?concept=${firstConcept.id}&stage=1`,
      secondaryHref: "/subjects",
      secondaryLabel: "Browse all houses",
      weakConceptsCount: 0,
    };
  }

  // Latest attempt summary for "where you left off"
  const latestAttempt = attempts[0];
  const lastEntry = latestAttempt
    ? flatEntries.find((e) => e.concept.id === latestAttempt.conceptId)
    : undefined;
  const lastLeftOffLabel = lastEntry
    ? `Last revised: ${lastEntry.subject.houseName} • ${lastEntry.concept.title}`
    : undefined;

  // SCENARIO D: Student needs more practice (missed/weak concepts exist)
  if (weakEntries.length > 0) {
    const worst = [...weakEntries].sort(
      (a, b) => a.detail.accuracyPct - b.detail.accuracyPct
    )[0];
    return {
      scenario: "needs_practice",
      ctaLabel: "Let's Revise!",
      kicker: "NEEDS MORE PRACTICE",
      headline: `Revisit ${worst.concept.title} in ${worst.subject.houseName}`,
      reason: `Recommended because ${worst.detail.incorrectCount} missed answer${
        worst.detail.incorrectCount > 1 ? "s" : ""
      } put ${worst.concept.title} at ${worst.detail.accuracyPct}% accuracy.`,
      subject: worst.subject,
      concept: worst.concept,
      href: `/subjects/${worst.subject.slug}?concept=${worst.concept.id}&stage=1`,
      secondaryHref: `/ai-screen?q=${encodeURIComponent(
        `Help me understand ${worst.concept.title}`
      )}`,
      secondaryLabel: "Ask AI Aunty first",
      lastLeftOffLabel,
      weakConceptsCount: weakEntries.length,
    };
  }

  // SCENARIO B: Returning student — next unrevised concept stone
  const nextUnrevised = flatEntries.find(
    (e) => e.detail.status !== "revised"
  );
  if (nextUnrevised) {
    const verb =
      nextUnrevised.detail.status === "practising" ||
      nextUnrevised.detail.status === "attempted"
        ? "Continue"
        : "Up next";
    return {
      scenario: "returning",
      ctaLabel: "Let's Revise!",
      kicker: "RECOMMENDED NEXT",
      headline: `${verb}: ${nextUnrevised.concept.title}`,
      reason: `${nextUnrevised.subject.houseName} • Stone ${nextUnrevised.concept.stoneNumber} — ${nextUnrevised.concept.summary}`,
      subject: nextUnrevised.subject,
      concept: nextUnrevised.concept,
      href: `/subjects/${nextUnrevised.subject.slug}?concept=${nextUnrevised.concept.id}&stage=1`,
      secondaryHref: `/saa-boo-three?subject=${nextUnrevised.subject.slug}&concept=${nextUnrevised.concept.id}&from=/hub`,
      secondaryLabel: "Play a street game",
      lastLeftOffLabel,
      weakConceptsCount: 0,
    };
  }

  // SCENARIO E: All available concepts revised — zero dead ends!
  const lowestAccuracy =
    [...flatEntries].sort(
      (a, b) => a.detail.accuracyPct - b.detail.accuracyPct
    )[0] || flatEntries[0];

  const unexploredHouse = subjects.find((s) => !enrolledIds.includes(s.id));

  return {
    scenario: "all_complete",
    ctaLabel: "Let's Revise!",
    kicker: "ALL HOUSE STONES REVISED",
    headline: unexploredHouse
      ? `Every active stone revised — visit ${unexploredHouse.houseName} or sharpen ${lowestAccuracy.concept.title}`
      : `All stones revised! Challenge ${lowestAccuracy.concept.title} in a street game`,
    reason: `You've revised all ${flatEntries.length} stones in your active houses. Keep recall sharp with a timed street game or explore another subject.`,
    subject: lowestAccuracy.subject,
    concept: lowestAccuracy.concept,
    href: `/saa-boo-three?subject=${lowestAccuracy.subject.slug}&concept=${lowestAccuracy.concept.id}&from=/hub`,
    secondaryHref: "/subjects",
    secondaryLabel: unexploredHouse
      ? `Explore ${unexploredHouse.houseName}`
      : "Revisit any house",
    lastLeftOffLabel,
    weakConceptsCount: 0,
  };
}

/**
 * Helper to find which enrolled house or concept matches an optional Learner profile.
 */
export function resolveEnrolledSubjectIds(learner: Learner | null): string[] {
  if (learner?.enrolledSubjects?.length) return learner.enrolledSubjects;
  return ["maths", "biology", "english"];
}

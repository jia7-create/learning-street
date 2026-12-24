"use client";

import React, { useId } from "react";

/**
 * LEARNING STREET — SHARED ILLUSTRATIVE VISUAL LANGUAGE
 *
 * Establishes one art-directed Indian neighbourhood illustration system across
 * all street games, feedback states, and the Hopscotch progress courtyard:
 *  - Slightly imperfect hand-drawn outlines & chalk markings
 *  - Subtle paper/gouache grain & warm sandstone textures
 *  - Warm, earthy, desaturated neighbourhood palette
 *  - Coordinated subject colour identities (Biology green, Maths terracotta,
 *    English muted rose, History warm ochre)
 *  - Distinctive Indian schoolchildren, game leader & neighbourhood hawaldar silhouettes
 */

export type SubjectThemeKey =
  | "biology"
  | "maths"
  | "english"
  | "history"
  | "physics"
  | "chemistry"
  | "computer-science"
  | "economics";

export type SubjectAccentTheme = {
  id: SubjectThemeKey;
  label: string;
  /** Rich muted stone fill for completed hopscotch stones */
  stoneCompleted: string;
  stoneCompletedGradient: string;
  /** Deeper bevel/edge shade */
  stoneEdge: string;
  /** Soft gouache wash tint */
  tintBg: string;
  /** Chalk highlight / star colour */
  chalkStar: string;
  /** High-contrast editorial ink on tinted stone */
  ink: string;
  /** Track colour for miniature progress visuals */
  track: string;
};

export const SUBJECT_ACCENT_THEMES: Record<SubjectThemeKey, SubjectAccentTheme> =
  {
    biology: {
      id: "biology",
      label: "Muted Botanical Green",
      stoneCompleted: "#688B61",
      stoneCompletedGradient:
        "linear-gradient(152deg, #7A9D73 0%, #5F8258 100%)",
      stoneEdge: "#44623E",
      tintBg: "#E4EDE1",
      chalkStar: "#F6F4E8",
      ink: "#243921",
      track: "#DCE6D8",
    },
    maths: {
      id: "maths",
      label: "Dusty Terracotta",
      stoneCompleted: "#C26E4D",
      stoneCompletedGradient:
        "linear-gradient(152deg, #CF7E5E 0%, #B45F3F 100%)",
      stoneEdge: "#8C4328",
      tintBg: "#F3E1D8",
      chalkStar: "#FBF5EA",
      ink: "#562614",
      track: "#EFE0D6",
    },
    english: {
      id: "english",
      label: "Muted Rose",
      stoneCompleted: "#B87276",
      stoneCompletedGradient:
        "linear-gradient(152deg, #C68387 0%, #A76266 100%)",
      stoneEdge: "#82464A",
      tintBg: "#F3E2E3",
      chalkStar: "#FBF6F4",
      ink: "#522528",
      track: "#EFE0E1",
    },
    history: {
      id: "history",
      label: "Warm Ochre",
      stoneCompleted: "#C29240",
      stoneCompletedGradient:
        "linear-gradient(152deg, #D1A353 0%, #AF8030 100%)",
      stoneEdge: "#875F1B",
      tintBg: "#F5EAD1",
      chalkStar: "#FCF8EE",
      ink: "#4F370D",
      track: "#EFE5CE",
    },
    physics: {
      id: "physics",
      label: "Dusty Slate Indigo",
      stoneCompleted: "#5B7896",
      stoneCompletedGradient:
        "linear-gradient(152deg, #6C89A8 0%, #4E6A87 100%)",
      stoneEdge: "#364E68",
      tintBg: "#E2EAF2",
      chalkStar: "#F7FAFD",
      ink: "#1E344B",
      track: "#D8E2EC",
    },
    chemistry: {
      id: "chemistry",
      label: "Earthy Plum Terracotta",
      stoneCompleted: "#9B6978",
      stoneCompletedGradient:
        "linear-gradient(152deg, #AC7988 0%, #8B5A68 100%)",
      stoneEdge: "#683F4C",
      tintBg: "#EFE3E7",
      chalkStar: "#FBF6F8",
      ink: "#462530",
      track: "#E8D9DE",
    },
    "computer-science": {
      id: "computer-science",
      label: "Muted Peacock Teal",
      stoneCompleted: "#4F7E7B",
      stoneCompletedGradient:
        "linear-gradient(152deg, #608F8C 0%, #426E6B 100%)",
      stoneEdge: "#2D5250",
      tintBg: "#E0ECEB",
      chalkStar: "#F5FBF9",
      ink: "#1B3937",
      track: "#D5E5E3",
    },
    economics: {
      id: "economics",
      label: "Warm Olive Amber",
      stoneCompleted: "#8E7F47",
      stoneCompletedGradient:
        "linear-gradient(152deg, #9F9057 0%, #7D6F3A 100%)",
      stoneEdge: "#5D5126",
      tintBg: "#EFEBD9",
      chalkStar: "#FCF9EE",
      ink: "#3E3515",
      track: "#E6E0C9",
    },
  };

const THEME_KEYS: SubjectThemeKey[] = [
  "biology",
  "maths",
  "english",
  "history",
  "physics",
  "chemistry",
  "computer-science",
  "economics",
];

export function getSubjectAccentTheme(
  subjectIdOrSlug?: string
): SubjectAccentTheme {
  const s = (subjectIdOrSlug || "").toLowerCase().trim();
  if (s === "biology" || s === "science" || s === "evs")
    return SUBJECT_ACCENT_THEMES.biology;
  if (s === "maths" || s === "mathematics" || s === "math")
    return SUBJECT_ACCENT_THEMES.maths;
  if (s === "english" || s === "literature" || s === "language")
    return SUBJECT_ACCENT_THEMES.english;
  if (
    s === "history" ||
    s === "social-science" ||
    s === "social" ||
    s === "civics"
  )
    return SUBJECT_ACCENT_THEMES.history;
  if (s === "physics") return SUBJECT_ACCENT_THEMES.physics;
  if (s === "chemistry") return SUBJECT_ACCENT_THEMES.chemistry;
  if (
    s === "computer-science" ||
    s === "computers" ||
    s === "cs" ||
    s === "coding"
  )
    return SUBJECT_ACCENT_THEMES["computer-science"];
  if (
    s === "economics" ||
    s === "geography" ||
    s === "commerce" ||
    s === "economics-geography"
  )
    return SUBJECT_ACCENT_THEMES.economics;

  if (!s) return SUBJECT_ACCENT_THEMES.biology;
  // Deterministic fallback for any custom course slug
  let hash = 0;
  for (let i = 0; i < s.length; i++) {
    hash = (hash * 31 + s.charCodeAt(i)) >>> 0;
  }
  return SUBJECT_ACCENT_THEMES[THEME_KEYS[hash % THEME_KEYS.length]];
}

/**
 * Shared SVG <defs> for paper grain, hand-drawn chalk jitter, and textile patterns.
 * Safe to embed inside individual SVG scenes using a scoped prefix.
 */
export function StreetSvgDefs({ prefix }: { prefix: string }) {
  return (
    <defs>
      {/* Subtle fibrous paper & gouache pigment grain */}
      <filter id={`${prefix}-grain`} x="-6%" y="-6%" width="112%" height="112%">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.045"
          numOctaves="3"
          seed="9"
          result="noise"
        />
        <feColorMatrix
          type="matrix"
          values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.07 0"
          in="noise"
          result="softNoise"
        />
        <feComposite in="softNoise" in2="SourceAlpha" operator="in" result="clipped" />
        <feBlend in="SourceGraphic" in2="clipped" mode="multiply" />
      </filter>

      {/* Slightly imperfect hand-drawn outline filter */}
      <filter id={`${prefix}-hand`} x="-8%" y="-8%" width="116%" height="116%">
        <feTurbulence
          type="turbulence"
          baseFrequency="0.035"
          numOctaves="2"
          seed="5"
          result="turb"
        />
        <feDisplacementMap
          in="SourceGraphic"
          in2="turb"
          scale="1.15"
          xChannelSelector="R"
          yChannelSelector="G"
        />
      </filter>

      {/* Traditional Indian textile fills */}
      <pattern id={`${prefix}-polka`} width="7" height="7" patternUnits="userSpaceOnUse">
        <rect width="7" height="7" fill="#F4EFE3" />
        <circle cx="2" cy="2" r="0.85" fill="#283558" opacity="0.72" />
        <circle cx="5.5" cy="5.5" r="0.85" fill="#283558" opacity="0.72" />
      </pattern>

      <pattern id={`${prefix}-stripe`} width="5" height="5" patternUnits="userSpaceOnUse">
        <rect width="5" height="5" fill="#283558" />
        <line x1="2.5" y1="0" x2="2.5" y2="5" stroke="#576D9E" strokeWidth="1.05" opacity="0.6" />
      </pattern>

      <pattern id={`${prefix}-gamcha`} width="6" height="6" patternUnits="userSpaceOnUse">
        <rect width="6" height="6" fill="#D97454" />
        <line x1="0" y1="3" x2="6" y2="3" stroke="#F6EFE2" strokeWidth="1" opacity="0.65" />
        <line x1="3" y1="0" x2="3" y2="6" stroke="#8C3626" strokeWidth="0.9" opacity="0.5" />
      </pattern>

      <linearGradient id={`${prefix}-sand-a`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#F6EFE0" />
        <stop offset="65%" stopColor="#EDE0C6" />
        <stop offset="100%" stopColor="#E2D1B1" />
      </linearGradient>

      <linearGradient id={`${prefix}-sand-b`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#F2E9D4" />
        <stop offset="100%" stopColor="#E4D5B5" />
      </linearGradient>
    </defs>
  );
}

/* ============================================================================
   PART 5 — CONSISTENT EXPRESSIVE FEEDBACK ILLUSTRATIONS (7 STATES, ZERO EMOJI)
   States:
     1. "correct"        — Clay thippi on chalk star with sprouting marigold
     2. "incorrect"      — Tilted thippi beside chalk line & swaying neem sprig
     3. "round-complete" — Chalk footsteps & ringing neighbourhood brass bell
     4. "paused"         — Resting chappals & steaming kulhad chai on verandah step
     5. "restarted"      — Wooden slate duster wiping chalk clean + fresh chalk stick
     6. "game-complete"  — Marigold toran & chalk crown medallion on chabutra stone
     7. "no-questions"   — Quiet evening street lantern & tied stack of notebooks
   ============================================================================ */

export type FeedbackIllustrationKind =
  | "correct"
  | "incorrect"
  | "round-complete"
  | "paused"
  | "restarted"
  | "game-complete"
  | "no-questions";

export function StreetFeedbackIllustration({
  kind,
  size = 46,
  className = "",
}: {
  kind: FeedbackIllustrationKind;
  size?: number;
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 56 56"
      fill="none"
      aria-hidden="true"
      className={`ls-feedback-art ls-feedback-art-${kind} ${className}`.trim()}
      style={{ flexShrink: 0, display: "block", overflow: "visible" }}
    >
      <StreetSvgDefs prefix={`fb-${uid}`} />

      {kind === "correct" && (
        <g filter={`url(#fb-${uid}-grain)`}>
          {/* Warm botanical stone disc */}
          <path
            d="M10 15 C14 8, 42 7, 46 15 C51 25, 49 41, 43 46 C34 51, 16 50, 10 44 C5 37, 6 22, 10 15 Z"
            fill="#DCE9D7"
            stroke="#4D6F47"
            strokeWidth="1.7"
          />
          {/* Inner hand-chalked dashed ring */}
          <circle
            cx="28"
            cy="28"
            r="15.5"
            stroke="#FAF6EC"
            strokeWidth="1.4"
            strokeDasharray="4 3"
          />
          {/* Terracotta thippi + crisp hand-drawn tick */}
          <ellipse cx="28" cy="34" rx="9" ry="3.5" fill="rgba(58,42,30,0.14)" />
          <path
            d="M19.5 28.5 L25.2 34.5 L37.5 20.5"
            stroke="#2E5429"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Small celebratory marigold/chalk star at top-right */}
          <g className="ls-micro-pop" transform="translate(43, 12)">
            <path
              d="M0 -5.5 L1.5 -1.5 L5.5 0 L1.5 1.5 L0 5.5 L-1.5 1.5 L-5.5 0 L-1.5 -1.5 Z"
              fill="#D99B3E"
              stroke="#4A3728"
              strokeWidth="1"
            />
          </g>
        </g>
      )}

      {kind === "incorrect" && (
        <g filter={`url(#fb-${uid}-grain)`}>
          {/* Warm ochre-sandstone slate */}
          <path
            d="M10 14 C16 8, 41 9, 46 15 C50 23, 49 41, 44 46 C36 50, 17 50, 11 45 C6 39, 6 21, 10 14 Z"
            fill="#F4E7CF"
            stroke="#A57738"
            strokeWidth="1.7"
          />
          {/* Chalk boundary line that the thippi hopped just beside */}
          <path
            d="M14 35 Q28 32 42 36"
            stroke="#FAF6EC"
            strokeWidth="2"
            strokeDasharray="4 3"
            strokeLinecap="round"
          />
          {/* Tilted terracotta thippi stone + gentle hop arc */}
          <path
            d="M16 25 Q23 14 31 25"
            stroke="#8C5828"
            strokeWidth="1.6"
            strokeDasharray="2.5 2.5"
            strokeLinecap="round"
          />
          <g transform="translate(33, 28) rotate(-14)">
            <ellipse cx="0" cy="2" rx="7.5" ry="3.6" fill="rgba(58,42,30,0.18)" />
            <ellipse cx="0" cy="0" rx="7.2" ry="3.5" fill="#C96D4B" stroke="#4A3728" strokeWidth="1.3" />
            <ellipse cx="0" cy="-0.4" rx="4.2" ry="1.7" stroke="#FAF6EC" strokeWidth="0.9" />
          </g>
          {/* Little sprouting botanical leaf — encouraging "try again" */}
          <path
            d="M19 34 C17 28, 13 27, 13 27 C13 27, 14 32, 19 34 Z"
            fill="#6C8E65"
            stroke="#4A3728"
            strokeWidth="1"
          />
        </g>
      )}

      {kind === "round-complete" && (
        <g filter={`url(#fb-${uid}-grain)`}>
          <path
            d="M11 14 C17 9, 40 9, 45 14 C50 21, 50 39, 44 45 C37 50, 18 50, 11 45 C6 39, 6 20, 11 14 Z"
            fill="#E7EDF4"
            stroke="#283558"
            strokeWidth="1.6"
          />
          {/* Small ringing Indian school/temple brass bell */}
          <path
            d="M21 33 C21 24, 23 18, 28 18 C33 18, 35 24, 35 33 L38 36 H18 L21 33 Z"
            fill="#D9A448"
            stroke="#4A3728"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="28" cy="15.5" r="2.2" stroke="#4A3728" strokeWidth="1.4" />
          <circle cx="28" cy="38.5" r="2.5" fill="#B85C3E" stroke="#4A3728" strokeWidth="1.2" />
          <path d="M14 23 Q12 27 14 31 M42 23 Q44 27 42 31" stroke="#283558" strokeWidth="1.4" strokeLinecap="round" />
        </g>
      )}

      {kind === "paused" && (
        <g filter={`url(#fb-${uid}-grain)`}>
          {/* Verandah sandstone step */}
          <path d="M7 38 L49 38 L46 46 L10 46 Z" fill="#DFCBB0" stroke="#5C4738" strokeWidth="1.4" />
          <path d="M9 33 L47 33 L49 38 L7 38 Z" fill="#F2E7D3" stroke="#5C4738" strokeWidth="1.4" />
          {/* Clay kulhad chai cup with gentle rising steam */}
          <path d="M33 23 L35 35 H41 L43 23 Z" fill="#C96F4C" stroke="#4E3A2D" strokeWidth="1.4" strokeLinejoin="round" />
          <ellipse cx="38" cy="23" rx="5" ry="1.8" fill="#E6B98A" stroke="#4E3A2D" strokeWidth="1.2" />
          <path d="M36.5 18 Q35 14 37.5 11 M40.5 19 Q39.5 15 41.5 12" stroke="#8C7A68" strokeWidth="1.3" strokeLinecap="round" />
          {/* Resting pair of small chappals */}
          <g transform="translate(19, 35) rotate(-10)">
            <ellipse cx="0" cy="0" rx="5.5" ry="2.7" fill="#7D4E32" stroke="#422B1D" strokeWidth="1.1" />
            <path d="M-2 -1.6 Q0 0.6 2.5 -1.4" stroke="#DF9B46" strokeWidth="1.1" fill="none" />
          </g>
          <g transform="translate(26, 36.5) rotate(8)">
            <ellipse cx="0" cy="0" rx="5.5" ry="2.7" fill="#7D4E32" stroke="#422B1D" strokeWidth="1.1" />
            <path d="M-2 -1.6 Q0 0.6 2.5 -1.4" stroke="#DF9B46" strokeWidth="1.1" fill="none" />
          </g>
        </g>
      )}

      {kind === "restarted" && (
        <g filter={`url(#fb-${uid}-grain)`}>
          {/* Chalk slate */}
          <rect x="8" y="13" width="40" height="30" rx="6" fill="#35425E" stroke="#5C4534" strokeWidth="2.2" />
          {/* Wiped clean arc + fresh chalk start line */}
          <path d="M14 31 Q26 19 39 28" stroke="rgba(250, 246, 236, 0.35)" strokeWidth="6" strokeLinecap="round" />
          {/* Wooden duster & white chalk stick */}
          <g transform="translate(35, 34) rotate(-22)">
            <rect x="-7" y="-4" width="14" height="7" rx="1.8" fill="#C68B53" stroke="#422E20" strokeWidth="1.3" />
            <rect x="-7" y="1" width="14" height="2.6" fill="#6E5A4F" />
          </g>
          <rect x="14" y="34" width="11" height="3.4" rx="1.4" transform="rotate(12 14 34)" fill="#FAF6EC" stroke="#422E20" strokeWidth="0.9" />
        </g>
      )}

      {kind === "game-complete" && (
        <g filter={`url(#fb-${uid}-grain)`}>
          {/* Chabutra sandstone arch */}
          <path d="M9 45 V22 C9 12, 47 12, 47 22 V45 Z" fill="#F4EAD4" stroke="#5C4738" strokeWidth="1.6" />
          {/* Marigold toran garland hung across top */}
          <path d="M11 21 Q19 27 28 21 Q37 27 45 21" stroke="#587D52" strokeWidth="1.8" fill="none" />
          <circle cx="19" cy="24.5" r="2.6" fill="#E49E3C" stroke="#4E3A2D" strokeWidth="0.9" />
          <circle cx="28" cy="22.5" r="2.8" fill="#D86846" stroke="#4E3A2D" strokeWidth="0.9" />
          <circle cx="37" cy="24.5" r="2.6" fill="#E49E3C" stroke="#4E3A2D" strokeWidth="0.9" />
          {/* Celebratory street crown / star */}
          <path
            d="M19 39 L17.5 29.5 L23.5 34 L28 27 L32.5 34 L38.5 29.5 L37 39 Z"
            fill="#DAB054"
            stroke="#4E3A2D"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </g>
      )}

      {kind === "no-questions" && (
        <g filter={`url(#fb-${uid}-grain)`}>
          {/* Stack of tied notebooks & warm street lantern */}
          <rect x="10" y="34" width="24" height="6" rx="1.5" fill="#D67A5A" stroke="#4A3728" strokeWidth="1.3" />
          <rect x="12" y="28" width="22" height="6" rx="1.5" fill="#E8DFC8" stroke="#4A3728" strokeWidth="1.3" />
          <line x1="22" y1="28" x2="22" y2="40" stroke="#283558" strokeWidth="1.5" />
          {/* Hanging warm lantern */}
          <line x1="41" y1="10" x2="41" y2="17" stroke="#4A3728" strokeWidth="1.4" />
          <circle cx="41" cy="24" r="9" fill="rgba(235, 185, 92, 0.25)" />
          <path d="M36 17 H46 L44.5 31 H37.5 Z" fill="#F6E2A2" stroke="#4A3728" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M35 17 H47 M36.5 31 H45.5" stroke="#4A3728" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}

/* ============================================================================
   PART 2 — DISTINCTIVE CHARACTER & ENVIRONMENT SPRITES FOR THE 5 STREET GAMES
   ============================================================================ */

const SCHOOLCHILD_OUTFITS = [
  {
    skin: "#C6885E",
    skinShade: "#AF7149",
    hair: "#1B1C22",
    top: "#F3EDE0",
    pattern: "polka" as const,
    bottom: "#283558",
    bag: "#CE6A4B",
    ribbon: "#DF9A3E",
    hasBraids: false,
    hasSkirt: false,
  },
  {
    skin: "#B77951",
    skinShade: "#9F633E",
    hair: "#1B1C22",
    top: "#DE6D4B",
    pattern: "solid" as const,
    bottom: "#283558",
    bag: "#D89A44",
    ribbon: "#F2EFE6",
    hasBraids: true,
    hasSkirt: true,
  },
  {
    skin: "#CA8E64",
    skinShade: "#B3774F",
    hair: "#1B1C22",
    top: "#5F8359",
    pattern: "solid" as const,
    bottom: "#C69A5B",
    bag: "#283558",
    ribbon: "#DE6D4B",
    hasBraids: false,
    hasSkirt: false,
  },
  {
    skin: "#A16542",
    skinShade: "#8A5232",
    hair: "#1B1C22",
    top: "#DF9F46",
    pattern: "stripe" as const,
    bottom: "#8F4A44",
    bag: "#5A7D54",
    ribbon: "#DF9F46",
    hasBraids: true,
    hasSkirt: true,
  },
];

/**
 * 1. CATCH CATCH — Distinct Indian schoolchild runner with 4 varied movement poses,
 *    hand-drawn ink accents, dust trail puffs, and celebratory catch pose.
 */
export function CatchStreetChildSprite({
  variant = 0,
  state = "running",
}: {
  variant?: number;
  state?: "running" | "caught" | "escaped";
}) {
  const uid = useId().replace(/:/g, "");
  const o = SCHOOLCHILD_OUTFITS[variant % SCHOOLCHILD_OUTFITS.length];
  const poseIdx = variant % 4;
  const isCaught = state === "caught";

  // Subtle variations in limb stride per character so they never move robotically
  const frontKneeY = poseIdx === 0 ? 82 : poseIdx === 1 ? 78 : poseIdx === 2 ? 84 : 80;
  const backFootX = poseIdx === 0 ? 15 : poseIdx === 1 ? 11 : poseIdx === 2 ? 18 : 13;
  const torsoTilt = isCaught ? 0 : poseIdx === 1 ? 9 : poseIdx === 2 ? 5 : 7;

  const topFill =
    o.pattern === "polka"
      ? `url(#cc-${uid}-polka)`
      : o.pattern === "stripe"
        ? `url(#cc-${uid}-stripe)`
        : o.top;

  return (
    <svg
      viewBox="0 0 92 112"
      style={{ width: "100%", height: "100%", display: "block", overflow: "visible" }}
      aria-hidden="true"
    >
      <StreetSvgDefs prefix={`cc-${uid}`} />

      {/* Ground shadow */}
      <ellipse
        cx="50"
        cy="104"
        rx={isCaught ? 18 : 22}
        ry="4"
        fill="rgba(58, 42, 30, 0.2)"
      />

      {/* Dust trail puffs & motion wisps behind chappals while moving */}
      {!isCaught && (
        <g className="ls-dust-trail" opacity="0.82">
          <ellipse cx="14" cy="99" rx="6.5" ry="4" fill="#E5D6BC" />
          <ellipse cx="6" cy="96" rx="4.5" ry="3" fill="#EFE4CE" />
          <ellipse cx="21" cy="102" rx="4" ry="2.4" fill="#DECBA9" />
          <path
            d="M4 66 Q12 64 19 67 M7 77 Q15 76 22 78"
            stroke="rgba(66, 51, 41, 0.28)"
            strokeWidth="1.4"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      )}

      {/* Celebratory chalk burst & star when caught! */}
      {isCaught && (
        <g className="ls-micro-pop">
          <circle
            cx="50"
            cy="56"
            r="36"
            fill="none"
            stroke="#688B61"
            strokeWidth="1.8"
            strokeDasharray="5 4"
          />
          <path
            d="M78 20 L80 25 L85 27 L80 29 L78 34 L76 29 L71 27 L76 25 Z"
            fill="#D99B3E"
            stroke="#423329"
            strokeWidth="1"
          />
          <path
            d="M20 26 L21.5 29.5 L25 31 L21.5 32.5 L20 36 L18.5 32.5 L15 31 L18.5 29.5 Z"
            fill="#CE6A4B"
          />
        </g>
      )}

      <g
        filter={`url(#cc-${uid}-grain)`}
        transform={`rotate(${torsoTilt} 50 64)`}
        style={{ transition: "transform 0.26s ease" }}
      >
        {/* Back arm & back leg */}
        {isCaught ? (
          <>
            <path d="M40 44 L27 28" stroke={o.skinShade} strokeWidth="5.2" strokeLinecap="round" />
            <path d="M45 70 L42 99" stroke={o.skinShade} strokeWidth="5.6" strokeLinecap="round" />
            <ellipse cx="41" cy="101" rx="4.4" ry="2.1" fill="#6A412A" />
          </>
        ) : (
          <>
            <path
              d="M42 45 L28 56 L22 66"
              stroke={o.skinShade}
              strokeWidth="5.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <path
              d={`M46 68 L33 84 L${backFootX} 89`}
              stroke={o.skinShade}
              strokeWidth="5.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <ellipse
              cx={backFootX - 1.5}
              cy="90"
              rx="4.4"
              ry="2.2"
              transform={`rotate(-22 ${backFootX - 1.5} 90)`}
              fill="#6A412A"
            />
          </>
        )}

        {/* Front leg */}
        {isCaught ? (
          <>
            <path d="M55 70 L58 99" stroke={o.skin} strokeWidth="5.6" strokeLinecap="round" />
            <ellipse cx="59" cy="101" rx="4.4" ry="2.1" fill="#6A412A" />
          </>
        ) : (
          <>
            <path
              d={`M52 68 L64 ${frontKneeY} L68 98`}
              stroke={o.skin}
              strokeWidth="5.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <ellipse cx="70" cy="99.5" rx="4.6" ry="2.2" fill="#6A412A" />
          </>
        )}

        {/* Pleated school skirt or shorts with subtle hand-inked hem */}
        {o.hasSkirt ? (
          <g>
            <path
              d="M36 62 L59 62 L64 79 L31 79 Z"
              fill={o.bottom}
              stroke="#3B2E26"
              strokeWidth="1.1"
              strokeLinejoin="round"
            />
            <path
              d="M41 63 L38 78 M47.5 63 L47.5 78 M54 63 L57 78"
              stroke="rgba(246, 241, 230, 0.38)"
              strokeWidth="0.95"
            />
          </g>
        ) : (
          <path
            d="M37 62 L58 62 L61 78 L51 78 L48 71 L44 78 L34 78 Z"
            fill={o.bottom}
            stroke="#3B2E26"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
        )}

        {/* Bouncing canvas school satchel */}
        <g transform="rotate(10 31 52)">
          <rect
            x="24"
            y="42"
            width="13"
            height="19"
            rx="3.5"
            fill={o.bag}
            stroke="#3B2E26"
            strokeWidth="1.1"
          />
          <path d="M25 49 H36" stroke="#FAF6EC" strokeWidth="1" opacity="0.7" />
        </g>

        {/* Cotton kurta / shirt */}
        <path
          d="M37 38 C40 36, 54 36, 57 39 L59 64 L35 64 Z"
          fill={topFill}
          stroke="#3B2E26"
          strokeWidth="1.15"
          strokeLinejoin="round"
        />

        {/* Front arm */}
        {isCaught ? (
          <path d="M56 43 L70 27" stroke={o.skin} strokeWidth="5.2" strokeLinecap="round" />
        ) : (
          <path
            d="M55 43 L70 37 L76 41"
            stroke={o.skin}
            strokeWidth="5.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        )}

        {/* Flying oiled braid with ribbon */}
        {o.hasBraids && (
          <g>
            <path
              d="M45 26 C37 29, 30 35, 27 42 C30 43, 36 38, 46 30 Z"
              fill={o.hair}
            />
            <circle cx="27.5" cy="41.5" r="2.3" fill={o.ribbon} stroke="#3B2E26" strokeWidth="0.8" />
          </g>
        )}

        {/* Head & warm hand-drawn expression */}
        <rect x="48" y="32" width="5" height="6" rx="2" fill={o.skinShade} />
        <ellipse
          cx="52"
          cy="24.5"
          rx="8.8"
          ry="9.5"
          fill={o.skin}
          stroke="#3B2E26"
          strokeWidth="1.1"
        />
        <path
          d="M43 24 C43 14, 51.5 12, 58.5 16.5 C60.5 18, 61.3 20.5, 61 23 C56.5 18.5, 49.5 18.5, 43 24 Z"
          fill={o.hair}
        />
        <path d="M54.2 23.8 Q56.2 22.4 58 23.8" stroke="#1E1B1C" strokeWidth="1.35" strokeLinecap="round" fill="none" />
        <path d="M54.4 28.8 Q56.8 30.6 59 28.8" stroke="#8C3D32" strokeWidth="1.3" strokeLinecap="round" fill="none" />
      </g>
    </svg>
  );
}

/**
 * 2. COPS & ROBBERS — Recognisable Indian Neighbourhood Police Hawaldar
 *    (Warm khaki uniform, peaked khaki cap with navy band, moustache, silver whistle & dust puffs)
 */
export function StreetPoliceSprite({
  outcome = "chasing",
}: {
  outcome?: "chasing" | "caught" | "escaped";
}) {
  const uid = useId().replace(/:/g, "");
  const isCaught = outcome === "caught";

  return (
    <svg
      viewBox="0 0 96 112"
      style={{ width: "100%", height: "100%", display: "block", overflow: "visible" }}
      aria-hidden="true"
    >
      <StreetSvgDefs prefix={`cop-${uid}`} />
      <ellipse cx="48" cy="105" rx="22" ry="4.2" fill="rgba(58, 42, 30, 0.22)" />

      {/* Motion dust puffs behind boots */}
      {outcome === "chasing" && (
        <g className="ls-dust-trail" opacity="0.8">
          <ellipse cx="14" cy="100" rx="6" ry="3.8" fill="#E4D4B8" />
          <ellipse cx="6" cy="97" rx="4.2" ry="2.8" fill="#EFE3CC" />
        </g>
      )}

      {/* Whistle sound ticks */}
      <g stroke="#164B83" strokeWidth="1.6" strokeLinecap="round">
        <line x1="68" y1="24" x2="74" y2="20" />
        <line x1="70" y1="29" x2="77" y2="28" />
      </g>

      <g
        filter={`url(#cop-${uid}-grain)`}
        transform={isCaught ? "rotate(0 48 65)" : "rotate(6 48 65)"}
      >
        {/* Back arm & striding khaki trousers */}
        <path d="M39 43 L25 55 L20 64" stroke="#A66D48" strokeWidth="5.4" strokeLinecap="round" fill="none" />
        {isCaught ? (
          <>
            <path d="M43 66 L41 99" stroke="#B39362" strokeWidth="7" strokeLinecap="round" />
            <path d="M54 66 L57 99" stroke="#C5A673" strokeWidth="7" strokeLinecap="round" />
            <ellipse cx="41" cy="102" rx="5" ry="2.5" fill="#3B281E" />
            <ellipse cx="58" cy="102" rx="5" ry="2.5" fill="#3B281E" />
          </>
        ) : (
          <>
            <path d="M44 67 L30 84 L18 91" stroke="#B39362" strokeWidth="6.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <ellipse cx="16.5" cy="92" rx="5" ry="2.5" transform="rotate(-24 16.5 92)" fill="#3B281E" />
            <path d="M53 67 L65 82 L69 99" stroke="#C5A673" strokeWidth="6.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <ellipse cx="71" cy="101" rx="5.2" ry="2.5" fill="#3B281E" />
          </>
        )}

        {/* Crisp Khaki Police Tunic Shirt, Belt & Red/Navy Shoulder Epaulettes */}
        <path
          d="M35 37 C39 34, 56 34, 59 38 L61 68 L34 68 Z"
          fill="#CBB07E"
          stroke="#423329"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        {/* Leather belt & brass buckle */}
        <rect x="34.5" y="61" width="26" height="4.2" fill="#5E3C26" />
        <rect x="46" y="60.5" width="4.5" height="5.2" rx="0.8" fill="#DFAD4C" stroke="#423329" strokeWidth="0.8" />
        {/* Pocket flaps & whistle lanyard */}
        <rect x="39" y="45" width="6.5" height="6" rx="1" fill="#B99C6B" stroke="#423329" strokeWidth="0.9" />
        <path d="M48 38 Q56 45 53 50" stroke="#93272C" strokeWidth="1.3" fill="none" />
        {/* Epaulette */}
        <rect x="43" y="35" width="8" height="2.6" rx="1" fill="#283558" />

        {/* Reaching front arm holding bamboo baton / whistle gesture */}
        <path
          d={isCaught ? "M56 42 L72 30" : "M56 42 L71 37 L77 33"}
          stroke="#BC7F56"
          strokeWidth="5.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />

        {/* Head, Friendly Moustache & Peaked Khaki Police Cap */}
        <rect x="45.5" y="30.5" width="5.5" height="6" rx="2" fill="#A66D48" />
        <ellipse cx="49.5" cy="23.5" rx="8.8" ry="9.4" fill="#BC7F56" stroke="#423329" strokeWidth="1.15" />
        {/* Neat moustache & determined eyes */}
        <path d="M51.5 23 Q53.5 21.6 55.4 23" stroke="#1E1B1C" strokeWidth="1.4" strokeLinecap="round" fill="none" />
        <path d="M50 27.4 Q53.5 25.8 57.2 27.6" stroke="#231D1A" strokeWidth="2.1" strokeLinecap="round" fill="none" />
        {/* Silver whistle at lips */}
        <rect x="57.5" y="27" width="5.2" height="2.6" rx="1.2" fill="#CBD5E1" stroke="#334155" strokeWidth="0.9" />
        {/* Peaked Khaki Hawaldar Cap with Navy Band & Brass Badge */}
        <path
          d="M38 17.5 C39 10, 58 10, 60 17.5 Z"
          fill="#CBB07E"
          stroke="#423329"
          strokeWidth="1.2"
        />
        <rect x="38.5" y="16" width="21" height="3.2" rx="1" fill="#283558" />
        <path d="M54 17.5 L65 19.5 L57 20.5 Z" fill="#3B281E" />
        <circle cx="53.5" cy="14.2" r="1.6" fill="#DFAD4C" />
      </g>
    </svg>
  );
}

/**
 * 2B. COPS & ROBBERS — Playful Street Trickster / Misconception Runner
 *     (Carrying a tied cloth potli sack of mixed-up clues, gamcha scarf & dust trail)
 */
export function StreetRobberSprite({
  outcome = "chasing",
}: {
  outcome?: "chasing" | "caught" | "escaped";
}) {
  const uid = useId().replace(/:/g, "");
  const isCaught = outcome === "caught";

  return (
    <svg
      viewBox="0 0 96 112"
      style={{ width: "100%", height: "100%", display: "block", overflow: "visible" }}
      aria-hidden="true"
    >
      <StreetSvgDefs prefix={`rob-${uid}`} />
      <ellipse cx="48" cy="105" rx="20" ry="4" fill="rgba(58, 42, 30, 0.2)" />

      {!isCaught && (
        <g className="ls-dust-trail" opacity="0.82">
          <ellipse cx="14" cy="100" rx="6.5" ry="3.8" fill="#E4D4B8" />
          <ellipse cx="22" cy="102" rx="4" ry="2.4" fill="#D8C4A3" />
        </g>
      )}

      <g
        filter={`url(#rob-${uid}-grain)`}
        transform={isCaught ? "rotate(-2 48 68)" : "rotate(9 48 68)"}
      >
        {/* Tied cloth potli bundle slung over back shoulder */}
        <g transform="translate(26, 42) rotate(-14)">
          <circle cx="0" cy="4" r="10.5" fill="#EDE1C8" stroke="#423329" strokeWidth="1.2" />
          <path d="M-4 -5 L0 -10 L4 -5 Z" fill="#EDE1C8" stroke="#423329" strokeWidth="1.1" />
          <path d="M-3.5 -5 H3.5" stroke="#93272C" strokeWidth="1.6" />
          <text x="0" y="7.5" textAnchor="middle" fontSize="10" fontWeight="800" fill="#8C4E46">?</text>
        </g>

        {/* Legs */}
        {isCaught ? (
          <>
            <path d="M44 68 L42 99" stroke="#A66D48" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M53 68 L56 99" stroke="#BE825A" strokeWidth="5.5" strokeLinecap="round" />
            <ellipse cx="42" cy="101" rx="4.5" ry="2.1" fill="#5E3A24" />
            <ellipse cx="56" cy="101" rx="4.5" ry="2.1" fill="#5E3A24" />
          </>
        ) : (
          <>
            <path d="M44 68 L31 84 L17 89" stroke="#A66D48" strokeWidth="5.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <ellipse cx="15.5" cy="90" rx="4.4" ry="2.2" transform="rotate(-20 15.5 90)" fill="#5E3A24" />
            <path d="M53 68 L65 81 L70 98" stroke="#BE825A" strokeWidth="5.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <ellipse cx="72" cy="99.5" rx="4.6" ry="2.2" fill="#5E3A24" />
          </>
        )}

        {/* Shorts & striped shirt + fluttering gamcha scarf */}
        <path d="M37 63 L58 63 L60 79 L50 79 L48 72 L44 79 L35 79 Z" fill="#465268" stroke="#3B2E26" strokeWidth="1.1" />
        <path d="M38 39 C41 36, 55 36, 58 39 L59 64 L36 64 Z" fill={`url(#rob-${uid}-stripe)`} stroke="#3B2E26" strokeWidth="1.15" />
        {/* Gamcha scarf */}
        <path d="M39 38 C30 39, 24 35, 19 38 C23 43, 31 43, 42 41 Z" fill={`url(#rob-${uid}-gamcha)`} stroke="#3B2E26" strokeWidth="0.9" />

        {/* Arms */}
        <path
          d={isCaught ? "M56 43 L64 56" : "M56 43 L70 38 L75 43"}
          stroke="#BE825A"
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
        />

        {/* Head glancing playfully over shoulder */}
        <rect x="46" y="32" width="5" height="6" rx="2" fill="#A66D48" />
        <ellipse cx="50" cy="24.5" rx="8.6" ry="9.3" fill="#BE825A" stroke="#3B2E26" strokeWidth="1.1" />
        <path d="M41.5 24 C41.5 14, 50 12, 57 16.5 C59 18, 59.5 20.5, 59 23 C54.5 18.5, 48 18.5, 41.5 24 Z" fill="#1B1C22" />
        <path d="M52 24 Q54 22.8 55.8 24" stroke="#1E1B1C" strokeWidth="1.35" strokeLinecap="round" fill="none" />
        <path
          d={isCaught ? "M52 29.5 Q54.2 28.2 56.5 29.5" : "M52.2 28.5 Q54.5 30.2 56.8 28.5"}
          stroke="#8C3D32"
          strokeWidth="1.3"
          strokeLinecap="round"
          fill="none"
        />
      </g>
    </svg>
  );
}

/**
 * 2C. COPS & ROBBERS — 4 Miniature Street Corner Checkpoint Vignettes
 *     0: Banyan Corner Post, 1: Market Gate Arch, 2: Chai & Bicycle Stand, 3: School Crossing Pillar
 */
export function StreetCheckpointVignette({ index }: { index: number }) {
  const v = index % 4;
  return (
    <svg
      viewBox="0 0 120 44"
      style={{ width: "100%", height: 42, display: "block", overflow: "visible" }}
      aria-hidden="true"
    >
      {/* Ground sandstone kerb */}
      <line x1="6" y1="40" x2="114" y2="40" stroke="rgba(66, 51, 41, 0.28)" strokeWidth="1.5" strokeLinecap="round" />

      {v === 0 && (
        <g>
          {/* Banyan tree corner & wooden street signpost */}
          <path d="M22 40 V19 H27 V40 Z" fill="#7D5438" stroke="#423329" strokeWidth="1.1" />
          <circle cx="18" cy="14" r="9" fill="#6D9165" stroke="#423329" strokeWidth="1.1" />
          <circle cx="29" cy="15" r="8.5" fill="#5A7D53" stroke="#423329" strokeWidth="1.1" />
          <circle cx="24" cy="9" r="8" fill="#7EA176" stroke="#423329" strokeWidth="1.1" />
          {/* Street corner milestone */}
          <path d="M78 40 V25 C78 21, 88 21, 88 25 V40 Z" fill="#F4EFE2" stroke="#423329" strokeWidth="1.2" />
          <path d="M78 27 H88" stroke="#283558" strokeWidth="3.5" />
        </g>
      )}

      {v === 1 && (
        <g>
          {/* Market gate sandstone arch & striped awning */}
          <path d="M24 40 V14 H62 V40 H53 V23 C53 18, 33 18, 33 23 V40 Z" fill="#E8D3B3" stroke="#423329" strokeWidth="1.2" />
          <path d="M21 14 L25 8 H61 L65 14 Z" fill="#C96A4B" stroke="#423329" strokeWidth="1.1" />
          {/* Clay pot beside gate */}
          <polygon points="75,31 85,31 83,40 77,40" fill="#C8684B" stroke="#423329" strokeWidth="1" />
          <circle cx="80" cy="27" r="4" fill="#688B61" />
        </g>
      )}

      {v === 2 && (
        <g>
          {/* Parked street bicycle & small wooden bench */}
          <circle cx="28" cy="32" r="7.5" fill="none" stroke="#283558" strokeWidth="1.7" />
          <circle cx="52" cy="32" r="7.5" fill="none" stroke="#283558" strokeWidth="1.7" />
          <path d="M28 32 L38 32 L45 22 L33 22 Z M45 22 L52 32 M45 22 L48 17 H53" stroke="#C26E4D" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          {/* Chai stall umbrella */}
          <line x1="84" y1="16" x2="84" y2="40" stroke="#5C4534" strokeWidth="1.5" />
          <path d="M68 18 Q84 7 100 18 Z" fill="#D89B42" stroke="#423329" strokeWidth="1.1" />
        </g>
      )}

      {v === 3 && (
        <g>
          {/* School crossing pillar & chalk zebra stripes + iron gate */}
          <rect x="20" y="13" width="9" height="27" rx="1.5" fill="#EDE0C6" stroke="#423329" strokeWidth="1.2" />
          <circle cx="24.5" cy="10" r="3.2" fill="#D49B42" stroke="#423329" strokeWidth="1.1" />
          <path d="M29 20 H54 V37 H29" stroke="#283558" strokeWidth="1.3" fill="none" />
          <line x1="37" y1="20" x2="37" y2="37" stroke="#283558" strokeWidth="1.1" />
          <line x1="45" y1="20" x2="45" y2="37" stroke="#283558" strokeWidth="1.1" />
          {/* Chalk crossing bars */}
          <rect x="68" y="35" width="11" height="3" rx="1" fill="#FAF6EC" stroke="#8C7B68" strokeWidth="0.7" />
          <rect x="84" y="35" width="11" height="3" rx="1" fill="#FAF6EC" stroke="#8C7B68" strokeWidth="0.7" />
        </g>
      )}
    </svg>
  );
}

/**
 * 3. SIMON SAYS — Consistent Illustrated Street Game Leader ("Didi" on Courtyard Chabutra)
 *    Communicates every action directly through clear body poses & subtle movement indicators:
 *    - idle, JUMP, CLAP, TURN, STOMP, stumble
 */
export function SimonLeaderSceneSvg({
  pose,
  hasPrefix,
}: {
  pose: "idle" | "JUMP" | "CLAP" | "TURN" | "STOMP" | "stumble";
  hasPrefix?: boolean;
}) {
  const uid = useId().replace(/:/g, "");
  const isJump = pose === "JUMP";
  const isClap = pose === "CLAP";
  const isTurn = pose === "TURN";
  const isStomp = pose === "STOMP";
  const isStumble = pose === "stumble";

  return (
    <svg
      viewBox="0 0 210 196"
      style={{ width: "100%", height: "100%", maxHeight: 220, display: "block", overflow: "visible" }}
      role="img"
      aria-label={`Street game leader demonstrating ${pose}`}
    >
      <StreetSvgDefs prefix={`sim-${uid}`} />

      {/* Festive Street Cloth Bunting Overhead */}
      <g opacity="0.88">
        <path d="M14 16 Q105 32 196 16" stroke="#5C4738" strokeWidth="1.2" fill="none" />
        {[
          { x: 34, y: 20, c: "#CE6A4B" },
          { x: 68, y: 24, c: "#D9A248" },
          { x: 105, y: 25, c: "#688B61" },
          { x: 142, y: 24, c: "#283558" },
          { x: 176, y: 20, c: "#B87276" },
        ].map((b, idx) => (
          <polygon
            key={idx}
            points={`${b.x - 7},${b.y} ${b.x + 7},${b.y} ${b.x},${b.y + 13}`}
            fill={b.c}
            stroke="#423329"
            strokeWidth="0.9"
          />
        ))}
      </g>

      {/* Raised Neighbourhood Sandstone Chabutra Platform & Potted Marigold */}
      <g filter={`url(#sim-${uid}-grain)`}>
        <ellipse cx="105" cy="182" rx="78" ry="10" fill="rgba(58, 42, 30, 0.13)" />
        {/* Chabutra front & top sandstone slabs */}
        <polygon
          points="36,162 174,162 182,177 28,177"
          fill="#D7C3A0"
          stroke="#5C4738"
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
        <polygon
          points="44,148 166,148 174,162 36,162"
          fill={`url(#sim-${uid}-sand-a)`}
          stroke="#5C4738"
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
        {/* Hand-chalked leader circle on chabutra */}
        <ellipse
          cx="105"
          cy="155"
          rx="38"
          ry="5.2"
          fill="none"
          stroke="#FAF6EC"
          strokeWidth="1.6"
          strokeDasharray="6 4"
        />

        {/* Small terracotta plant pot beside platform */}
        <g transform="translate(30, 173) scale(0.88)">
          <ellipse cx="0" cy="3" rx="9" ry="3.2" fill="rgba(58,42,30,0.18)" />
          <polygon points="-7,-11 7,-11 5,2 -5,2" fill="#C8684B" stroke="#423329" strokeWidth="1.1" />
          <ellipse cx="-4.5" cy="-15" rx="5" ry="3" transform="rotate(-22 -4.5 -15)" fill="#587D52" />
          <ellipse cx="4.5" cy="-14.5" rx="5" ry="3" transform="rotate(22 4.5 -14.5)" fill="#6C9264" />
          <circle cx="0" cy="-18" r="2.2" fill="#E6A946" />
        </g>
      </g>

      {/* Pose-specific hand-drawn motion indicators */}
      {isJump && (
        <g stroke="#283558" strokeWidth="1.7" strokeLinecap="round" fill="none" opacity="0.72">
          <path d="M84 150 Q80 138 84 128" strokeDasharray="3 3" />
          <path d="M126 150 Q130 138 126 128" strokeDasharray="3 3" />
        </g>
      )}
      {isTurn && (
        <path
          d="M66 146 C54 158, 156 158, 144 145"
          fill="none"
          stroke="#164B83"
          strokeWidth="2"
          strokeDasharray="5 3"
          strokeLinecap="round"
        />
      )}
      {isStomp && (
        <g stroke="#C26E4D" strokeWidth="2.2" strokeLinecap="round">
          <line x1="118" y1="152" x2="128" y2="146" />
          <line x1="121" y1="156" x2="133" y2="156" />
          <ellipse cx="122" cy="156" rx="7" ry="2.8" fill="#E6D5B8" stroke="none" />
        </g>
      )}

      {/* Character Shadow on Chabutra */}
      <ellipse
        cx="105"
        cy="155"
        rx={isJump ? 14 : 23}
        ry={isJump ? 3.2 : 5.2}
        fill="rgba(44, 34, 28, 0.2)"
      />

      {/* Consistent Game Leader Character ("Didi") */}
      <g
        className={pose === "idle" ? "ls-leader-idle" : ""}
        filter={`url(#sim-${uid}-grain)`}
        transform={`translate(50, ${isJump ? 20 : 38}) rotate(${isStumble ? -11 : 0} 55 88)`}
        style={{ transition: "transform 0.28s cubic-bezier(0.34, 1.45, 0.64, 1)" }}
      >
        {/* Legs & Chappals */}
        {isJump ? (
          <>
            <path d="M48 84 L38 98 L44 108" fill="none" stroke="#C4865C" strokeWidth="5.4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M62 84 L72 98 L66 108" fill="none" stroke="#B4764D" strokeWidth="5.4" strokeLinecap="round" strokeLinejoin="round" />
            <ellipse cx="44" cy="109.5" rx="4.2" ry="2" fill="#6A412A" />
            <ellipse cx="66" cy="109.5" rx="4.2" ry="2" fill="#6A412A" />
          </>
        ) : isStomp ? (
          <>
            <line x1="47.5" y1="84" x2="46.5" y2="114" stroke="#C4865C" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M62 84 L75 94 L70 109" fill="none" stroke="#B4764D" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
            <ellipse cx="46" cy="115.5" rx="4.4" ry="2.1" fill="#6A412A" />
            <ellipse cx="70.5" cy="110.5" rx="4.4" ry="2.1" fill="#6A412A" />
          </>
        ) : (
          <>
            <line x1="48" y1="84" x2="46.5" y2="114" stroke="#C4865C" strokeWidth="5.5" strokeLinecap="round" />
            <line x1="62" y1="84" x2="63.5" y2="114" stroke="#B4764D" strokeWidth="5.5" strokeLinecap="round" />
            <ellipse cx="46" cy="115.5" rx="4.4" ry="2.1" fill="#6A412A" />
            <ellipse cx="64" cy="115.5" rx="4.4" ry="2.1" fill="#6A412A" />
          </>
        )}

        {/* Indigo Pleated Skirt with Hand-Stitched Block-Print Border */}
        <path
          d={isTurn ? "M42 66 L68 66 L76 89 L35 88 Z" : "M42 66 L68 66 L73 89 L37 89 Z"}
          fill="#283558"
          stroke="#3B2E26"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <line x1="39" y1="85.5" x2="71" y2="85.5" stroke="#DFAD52" strokeWidth="1.4" strokeDasharray="3 2" />
        <g stroke="rgba(216, 226, 248, 0.4)" strokeWidth="0.9">
          <line x1="46" y1="68" x2="43" y2="84" />
          <line x1="51.5" y1="68" x2="50.5" y2="84" />
          <line x1="58.5" y1="68" x2="59.5" y2="84" />
          <line x1="64" y1="68" x2="67" y2="84" />
        </g>

        {/* Kurta Torso & Woven Dupatta Sash */}
        <path
          d="M42 40 C43 38, 67 38, 68 40 L70 68 L40 68 Z"
          fill="#D96B49"
          stroke="#3B2E26"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        {/* Mustard ochre dupatta draped across shoulder */}
        <path
          d="M43 40 L52 40 L67 66 L58 66 Z"
          fill="#E4AC4F"
          opacity="0.9"
        />
        <path d="M51.5 39.5 L55 45.5 L58.5 39.5" fill="none" stroke="#FAF6EC" strokeWidth="1.3" strokeLinecap="round" />

        {/* Expressive Arms Corresponding to Exact Pose */}
        {isJump ? (
          /* Hands raised high overhead */
          <>
            <path d="M42 43 L26 20" stroke="#C4865C" strokeWidth="5.2" strokeLinecap="round" />
            <path d="M68 43 L84 20" stroke="#B4764D" strokeWidth="5.2" strokeLinecap="round" />
            <circle cx="25" cy="19" r="3" fill="#C4865C" />
            <circle cx="85" cy="19" r="3" fill="#B4764D" />
          </>
        ) : isClap ? (
          /* Hands clapping together in front with radiating clap arcs */
          <>
            <path d="M42 43 L46 57 L53.5 52" fill="none" stroke="#C4865C" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M68 43 L64 57 L56.5 52" fill="none" stroke="#B4764D" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" />
            <g stroke="#283558" strokeWidth="1.9" strokeLinecap="round">
              <line x1="55" y1="43" x2="55" y2="36" />
              <line x1="47" y1="46" x2="42" y2="41" />
              <line x1="63" y1="46" x2="68" y2="41" />
            </g>
          </>
        ) : isTurn ? (
          /* Wide sweeping arms mid-turn */
          <>
            <path d="M42 43 L24 52" stroke="#C4865C" strokeWidth="5.2" strokeLinecap="round" />
            <path d="M68 43 L87 48" stroke="#B4764D" strokeWidth="5.2" strokeLinecap="round" />
          </>
        ) : isStomp ? (
          /* Hands on hips / balanced power stomp */
          <>
            <path d="M42 43 L32 54 L41 62" fill="none" stroke="#C4865C" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M68 43 L79 52 L69 61" fill="none" stroke="#B4764D" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          </>
        ) : isStumble ? (
          /* Hand touching head in playful "Simon didn't say!" realization */
          <>
            <path d="M42 43 L30 30 L43 18" fill="none" stroke="#C4865C" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M68 43 L78 58" stroke="#B4764D" strokeWidth="5" strokeLinecap="round" />
          </>
        ) : (
          /* Calm leader waiting stance */
          <>
            <path d="M42 43 L35 64" stroke="#C4865C" strokeWidth="5" strokeLinecap="round" />
            <path d="M68 43 L75 64" stroke="#B4764D" strokeWidth="5" strokeLinecap="round" />
          </>
        )}

        {/* Braids, Head, Bindi & Expressive Smile */}
        <path
          d={`M${isTurn ? 50 : 46} 29 C${isTurn ? 44 : 41} 35, ${isTurn ? 43 : 40} 42, ${isTurn ? 45 : 42} 46 C${isTurn ? 47 : 44} 46, ${isTurn ? 49 : 46} 40, ${isTurn ? 51 : 48} 32 Z`}
          fill="#1B1C22"
        />
        <path
          d={`M${isTurn ? 67 : 64} 29 C${isTurn ? 73 : 69} 35, ${isTurn ? 74 : 70} 42, ${isTurn ? 72 : 68} 46 C${isTurn ? 70 : 66} 46, ${isTurn ? 68 : 64} 40, ${isTurn ? 66 : 62} 32 Z`}
          fill="#1B1C22"
        />
        <circle cx={isTurn ? 45 : 42} cy="45.5" r="2.2" fill="#E4AC4F" />
        <circle cx={isTurn ? 72 : 68} cy="45.5" r="2.2" fill="#E4AC4F" />

        <rect x={isTurn ? 56 : 52.5} y="34.5" width="5" height="6" rx="2" fill="#B4764D" />
        <ellipse
          cx={isTurn ? 58.5 : 55}
          cy="25.5"
          rx="9"
          ry="9.8"
          fill="#C4865C"
          stroke="#3B2E26"
          strokeWidth="1.15"
        />
        <path
          d={`M${isTurn ? 49.5 : 46} 25.5 C${isTurn ? 49 : 45.5} 17, ${isTurn ? 54 : 50.5} 14.5, ${isTurn ? 58.5 : 55} 14.5 C${isTurn ? 63 : 59.5} 14.5, ${isTurn ? 68 : 64.5} 17, ${isTurn ? 67.5 : 64} 25.5 C${isTurn ? 65 : 61.5} 21.2, ${isTurn ? 62 : 58.5} 19.8, ${isTurn ? 58.5 : 55} 20.2 C${isTurn ? 55 : 51.5} 19.8, ${isTurn ? 52 : 48.5} 21.2, ${isTurn ? 49.5 : 46} 25.5 Z`}
          fill="#1B1C22"
        />
        {/* Small red bindi & warm expression */}
        <circle cx={isTurn ? 60.5 : 55} cy="22.8" r="1.05" fill="#93272C" />
        <path d={`M${isTurn ? 56.2 : 50} 25.2 Q${isTurn ? 57.8 : 51.7} 23.8 ${isTurn ? 59.4 : 53.4} 25.2`} fill="none" stroke="#1E1B1C" strokeWidth="1.35" strokeLinecap="round" />
        <path d={`M${isTurn ? 61.8 : 56.6} 25.2 Q${isTurn ? 63.4 : 58.3} 23.8 ${isTurn ? 65 : 60} 25.2`} fill="none" stroke="#1E1B1C" strokeWidth="1.35" strokeLinecap="round" />
        <path d={`M${isTurn ? 58.2 : 52.3} 30 Q${isTurn ? 60.6 : 55} 32 ${isTurn ? 63 : 57.7} 30`} fill="none" stroke="#8C3D32" strokeWidth="1.3" strokeLinecap="round" />
      </g>

      {/* Subtle chalk note on the chabutra base reminding rule */}
      <text
        x="105"
        y="173"
        textAnchor="middle"
        fontSize="8.8"
        fontWeight="800"
        letterSpacing="0.1em"
        fill={hasPrefix ? "#283558" : "#8C4328"}
      >
        {hasPrefix ? "SIMON SAYS — MATCH THE ACTION" : "WATCH CAREFULLY — SIMON DIDN'T SAY"}
      </text>
    </svg>
  );
}

/**
 * Small hand-drawn movement glyph for the 4 Simon Says action buttons
 */
export function SimonActionMotif({ action }: { action: "JUMP" | "CLAP" | "TURN" | "STOMP" }) {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      {action === "JUMP" && (
        <>
          <path d="M8 21 Q14 7 20 21" stroke="currentColor" strokeWidth="1.8" strokeDasharray="2.5 2.5" strokeLinecap="round" />
          <path d="M14 17 V7 M10 11 L14 7 L18 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {action === "CLAP" && (
        <>
          <path d="M8 19 L12 12 L14 15 L16 12 L20 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M14 8 V5 M9 9.5 L7 7.5 M19 9.5 L21 7.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </>
      )}
      {action === "TURN" && (
        <>
          <path d="M7 15 A7 5 0 1 1 19 18.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M19 14.5 L19.5 19 L15 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {action === "STOMP" && (
        <>
          <path d="M14 6 V17 M10 13 L14 17 L18 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M7 21 H21 M9 23.5 L6 25 M19 23.5 L22 25" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

/**
 * 4. KING — Illustrated Neighbourhood Chabutra Throne, Signboard & Crowned/Stepping Child
 */
export function KingPlayerCharacterSvg({
  crowned = false,
  moveState = "idle",
}: {
  crowned?: boolean;
  moveState?: "idle" | "forward" | "blocked";
}) {
  return (
    <svg
      viewBox="0 0 58 76"
      style={{ width: "100%", height: "100%", display: "block", overflow: "visible" }}
      aria-hidden="true"
    >
      <ellipse cx="29" cy="70" rx="13" ry="3.6" fill="rgba(58, 42, 30, 0.22)" />

      {/* Chalk dust puff if blocked */}
      {moveState === "blocked" && (
        <g opacity="0.85">
          <ellipse cx="14" cy="68" rx="5" ry="2.8" fill="#E6D5B8" />
          <ellipse cx="44" cy="68" rx="5" ry="2.8" fill="#E6D5B8" />
        </g>
      )}

      <g
        transform={
          moveState === "forward"
            ? "translate(0, -6)"
            : moveState === "blocked"
              ? "rotate(-6 29 50)"
              : undefined
        }
        style={{ transition: "transform 0.28s cubic-bezier(0.34, 1.56, 0.64, 1)" }}
      >
        {/* Legs & chappals */}
        <path d="M24.5 50 L23.5 67" stroke="#C4885E" strokeWidth="4.6" strokeLinecap="round" />
        <path d="M33.5 50 L34.5 67" stroke="#B4774E" strokeWidth="4.6" strokeLinecap="round" />
        <ellipse cx="23" cy="68.5" rx="3.5" ry="1.8" fill="#6A412A" />
        <ellipse cx="35" cy="68.5" rx="3.5" ry="1.8" fill="#6A412A" />

        {/* Indigo shorts/skirt & ochre-terracotta kurta */}
        <path d="M20 40 L38 40 L40 52 L18 52 Z" fill="#283558" stroke="#3B2E26" strokeWidth="1" />
        <path d="M21 24 C23 22, 35 22, 37 24 L39 41 L19 41 Z" fill="#DF9E44" stroke="#3B2E26" strokeWidth="1.05" />

        {/* Arms */}
        {crowned || moveState === "forward" ? (
          <>
            <path d="M21 27 L12 16" stroke="#C4885E" strokeWidth="4.2" strokeLinecap="round" />
            <path d="M37 27 L46 16" stroke="#B4774E" strokeWidth="4.2" strokeLinecap="round" />
          </>
        ) : (
          <>
            <path d="M21 27 L15 39" stroke="#C4885E" strokeWidth="4.2" strokeLinecap="round" />
            <path d="M37 27 L43 39" stroke="#B4774E" strokeWidth="4.2" strokeLinecap="round" />
          </>
        )}

        {/* Head */}
        <rect x="27" y="19.5" width="4" height="5" rx="1.5" fill="#B4774E" />
        <ellipse cx="29" cy="14.5" rx="6.4" ry="7" fill="#C4885E" stroke="#3B2E26" strokeWidth="1" />
        <path d="M22.6 14.5 C22.5 8.5, 26 6.8, 29 6.8 C32 6.8, 35.5 8.5, 35.4 14.5 C33.5 11.5, 31.2 10.5, 29 10.8 C26.8 10.5, 24.5 11.5, 22.6 14.5 Z" fill="#1B1C22" />
        <path d="M25.8 14.2 Q26.9 13.3 28 14.2 M30 14.2 Q31.1 13.3 32.2 14.2" stroke="#1E1B1C" strokeWidth="1.1" strokeLinecap="round" fill="none" />
        <path d="M27 17.5 Q29 19 31 17.5" stroke="#8C3D32" strokeWidth="1.1" strokeLinecap="round" fill="none" />

        {/* Brass street-play crown if on King's platform */}
        {crowned && (
          <path
            d="M21 8.5 L19.5 1.5 L25 5 L29 0 L33 5 L38.5 1.5 L37 8.5 Z"
            fill="#DFAD4C"
            stroke="#423329"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
        )}
      </g>
    </svg>
  );
}

export function KingPlatformCrownSvg({ active = false }: { active?: boolean }) {
  return (
    <svg
      viewBox="0 0 72 60"
      style={{ width: 58, height: 48, display: "block", overflow: "visible" }}
      aria-hidden="true"
    >
      {/* Wooden hand-painted RAJA signboard behind crown */}
      <line x1="56" y1="12" x2="56" y2="54" stroke="#6E4930" strokeWidth="2.4" strokeLinecap="round" />
      <g transform="rotate(5 56 18)">
        <rect x="39" y="8" width="32" height="15" rx="3" fill="#F5E9CE" stroke="#4E3829" strokeWidth="1.3" />
        <text x="55" y="18.5" textAnchor="middle" fontSize="8" fontWeight="800" letterSpacing="0.08em" fill="#8C4328">
          RAJA
        </text>
      </g>
      {/* Illustrated street crown on cushion */}
      <ellipse cx="27" cy="52" rx="18" ry="4.5" fill="rgba(58, 42, 30, 0.18)" />
      <rect x="12" y="45" width="30" height="7" rx="3.5" fill="#B85C44" stroke="#4E3829" strokeWidth="1.2" />
      <path
        d="M14 45 L11 27 L20 35 L27 21 L34 35 L43 27 L40 45 Z"
        fill={active ? "#E8B954" : "#DAB054"}
        stroke="#4E3829"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="27" cy="20.5" r="2.5" fill="#C26E4D" stroke="#4E3829" strokeWidth="1" />
      <circle cx="11" cy="26.5" r="2.1" fill="#688B61" stroke="#4E3829" strokeWidth="1" />
      <circle cx="43" cy="26.5" r="2.1" fill="#283558" stroke="#4E3829" strokeWidth="1" />
    </svg>
  );
}

/**
 * 5. HIDE & SEEK — 4 Miniature Illustrated Neighbourhood Hiding Objects with Physical Open/Close Mechanics
 *    & Subtle Character Peeking Clues:
 *    0: Haveli Teakwood Shutter Door (kurta hem & tiny fingers peeking at latch; wooden doors swing open!)
 *    1: Courtyard Banyan Tree & Terracotta Pots (braided ribbon & satchel strap peeking; leafy bough slides aside!)
 *    2: Chai & Sweet Stall Striped Curtain (little brown chappals peeking under cloth; block-print curtain rolls up!)
 *    3: Yellow Neighbourhood School Bus Window/Door (bobbing hair crown peeking over sill; bus folding door slides open!)
 */
export function HideSeekSpotIllustration({
  spotIndex,
  isOpen,
  optionText,
  isCorrect,
  isWrong,
}: {
  spotIndex: number;
  isOpen: boolean;
  optionText: string;
  isCorrect?: boolean;
  isWrong?: boolean;
}) {
  const uid = useId().replace(/:/g, "");
  const idx = spotIndex % 4;

  return (
    <div
      className={`ls-hideseek-diorama ${isOpen ? "is-open" : "is-closed"}`}
      style={{
        position: "relative",
        width: "100%",
        flex: 1,
        minHeight: 168,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        perspective: "650px",
      }}
    >
      {/* LAYER A: Interior / Behind-Object Revealed Concept Plaque */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "88%",
          minHeight: 96,
          padding: "12px 12px",
          borderRadius: 14,
          backgroundColor: isCorrect
            ? "#E2EFE0"
            : isWrong
              ? "#F5E4DA"
              : "#FBF8F0",
          border: isCorrect
            ? "2px solid #4D6F47"
            : isWrong
              ? "2px solid #B45F3F"
              : "1.5px solid rgba(40, 53, 88, 0.32)",
          boxShadow: "inset 0 2px 8px rgba(58, 42, 30, 0.08)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          gap: 5,
          opacity: isOpen ? 1 : 0.15,
          transform: isOpen ? "scale(1)" : "scale(0.94)",
          transition:
            "opacity 0.28s cubic-bezier(0.22, 1, 0.36, 1), transform 0.28s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        {/* Little peeking schoolchild face smiling above the revealed concept! */}
        <svg width="38" height="26" viewBox="0 0 44 30" aria-hidden="true">
          <ellipse cx="22" cy="19" rx="10" ry="10" fill="#C4865C" stroke="#3B2E26" strokeWidth="1.1" />
          <path d="M12 18 C12 9, 20 7, 29 10 C31 12, 32 15, 32 18 C27 13, 18 13, 12 18 Z" fill="#1B1C22" />
          <path d="M17.5 18 Q19 16.6 20.5 18 M23.5 18 Q25 16.6 26.5 18" stroke="#1E1B1C" strokeWidth="1.2" strokeLinecap="round" fill="none" />
          <path d="M19.5 22.5 Q22 24.5 24.5 22.5" stroke="#8C3D32" strokeWidth="1.2" strokeLinecap="round" fill="none" />
        </svg>

        <span
          style={{
            fontSize: 9.5,
            fontWeight: 800,
            letterSpacing: "0.09em",
            textTransform: "uppercase",
            color: isCorrect ? "#34572F" : isWrong ? "#8C3B22" : "#5E4B3C",
          }}
        >
          {isCorrect ? "HIDING HERE ✓" : isWrong ? "WRONG SPOT" : "HIDING INSIDE:"}
        </span>

        <strong
          style={{
            fontSize: "clamp(14px, 1.3vw, 16.5px)",
            fontWeight: 700,
            lineHeight: 1.25,
            color: "#1E2942",
            wordBreak: "break-word",
          }}
        >
          {optionText}
        </strong>
      </div>

      {/* LAYER B: Physical Foreground Architectural Cover Object That Flaps / Swings / Slides Open */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 3,
          pointerEvents: "none",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transformOrigin:
            idx === 0
              ? "left center"
              : idx === 1
                ? "right bottom"
                : idx === 2
                  ? "center top"
                  : "left center",
          transform: isOpen
            ? idx === 0
              ? "rotateY(-76deg) translateX(-8px)"
              : idx === 1
                ? "translateX(76%) rotate(12deg)"
                : idx === 2
                  ? "scaleY(0.16) translateY(-48px)"
                  : "translateX(-78%)"
            : "none",
          opacity: isOpen ? 0.26 : 1,
          transition:
            "transform 0.36s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.32s ease",
        }}
      >
        <svg
          viewBox="0 0 180 165"
          style={{ width: "100%", height: "100%", maxHeight: 176, display: "block", overflow: "visible" }}
        >
          <StreetSvgDefs prefix={`hs-${uid}`} />

          {/* Ground contact shadow */}
          <ellipse cx="90" cy="154" rx="66" ry="7" fill="rgba(58, 42, 30, 0.16)" />

          {idx === 0 && (
            /* SPOT 1: Haveli Carved Wooden Doorway & Lime-Washed Arch + Peeking Kurta Hem & Fingers */
            <g filter={`url(#hs-${uid}-grain)`}>
              {/* Lime-washed sandstone doorframe & marigold toran */}
              <rect x="30" y="16" width="120" height="136" rx="10" fill="#EFE3CA" stroke="#5C4738" strokeWidth="1.6" />
              <path d="M30 28 H150" stroke="#C86D4C" strokeWidth="5" />
              {/* Subtle marigold string */}
              <path d="M38 30 Q64 39 90 30 Q116 39 142 30" stroke="#587D52" strokeWidth="1.6" fill="none" />
              <circle cx="64" cy="35" r="3" fill="#E3A13E" />
              <circle cx="90" cy="32" r="3.2" fill="#D46546" />
              <circle cx="116" cy="35" r="3" fill="#E3A13E" />

              {/* Carved Teakwood Double Doors */}
              <rect x="44" y="38" width="45" height="110" rx="3" fill="#8B5E3C" stroke="#422B1B" strokeWidth="1.5" />
              <rect x="91" y="38" width="45" height="110" rx="3" fill="#7D5233" stroke="#422B1B" strokeWidth="1.5" />
              <rect x="51" y="48" width="31" height="38" rx="2" fill="#9A6B47" stroke="#422B1B" strokeWidth="1" />
              <rect x="98" y="48" width="31" height="38" rx="2" fill="#8B5E3C" stroke="#422B1B" strokeWidth="1" />
              <rect x="51" y="96" width="31" height="38" rx="2" fill="#9A6B47" stroke="#422B1B" strokeWidth="1" />
              <rect x="98" y="96" width="31" height="38" rx="2" fill="#8B5E3C" stroke="#422B1B" strokeWidth="1" />
              {/* Brass ring knockers */}
              <circle cx="82" cy="92" r="3.5" fill="none" stroke="#E2B254" strokeWidth="1.8" />
              <circle cx="98" cy="92" r="3.5" fill="none" stroke="#E2B254" strokeWidth="1.8" />

              {/* PEEKING CHARACTER CLUE: Little coral kurta hem & chappal toe peeking under door gap + tiny fingers! */}
              <g className="ls-hideseek-clue">
                <path d="M92 146 L108 146 L105 153 L89 153 Z" fill="#DE6D4B" stroke="#422B1B" strokeWidth="1" />
                <ellipse cx="99" cy="154" rx="5.5" ry="2.4" fill="#6A412A" />
                <ellipse cx="90" cy="76" rx="2.6" ry="3.8" fill="#C4865C" stroke="#422B1B" strokeWidth="0.9" />
              </g>
            </g>
          )}

          {idx === 1 && (
            /* SPOT 2: Courtyard Banyan Tree Trunk, Lush Canopy & Terracotta Pots + Peeking Braid & Satchel */
            <g filter={`url(#hs-${uid}-grain)`}>
              {/* PEEKING CHARACTER CLUE: Braided pigtail with coral ribbon & ochre satchel peeking from right side of trunk! */}
              <g className="ls-hideseek-clue">
                <rect x="108" y="102" width="16" height="22" rx="4" transform="rotate(14 116 113)" fill="#D89A44" stroke="#423329" strokeWidth="1.1" />
                <path d="M107 86 C117 87, 125 93, 128 99 C124 101, 116 96, 106 91 Z" fill="#1B1C22" />
                <circle cx="128" cy="99" r="2.8" fill="#DE6D4B" stroke="#423329" strokeWidth="0.9" />
              </g>

              {/* Banyan trunk & aerial roots */}
              <path d="M74 152 C77 122, 78 96, 74 74 H104 C101 98, 103 124, 108 152 Z" fill="#7D5338" stroke="#422B1B" strokeWidth="1.5" />
              <path d="M66 78 Q65 108 62 134 M113 80 Q114 108 117 132" stroke="#6E472E" strokeWidth="2.2" strokeLinecap="round" fill="none" />

              {/* Layered botanical banyan canopy */}
              <circle cx="58" cy="64" r="28" fill="#6D9165" stroke="#3F563B" strokeWidth="1.3" />
              <circle cx="120" cy="66" r="27" fill="#587C51" stroke="#3F563B" strokeWidth="1.3" />
              <circle cx="89" cy="44" r="32" fill="#7DA175" stroke="#3F563B" strokeWidth="1.3" />
              <circle cx="90" cy="74" r="25" fill="#63875C" />
              {/* Terracotta pot at tree base */}
              <polygon points="44,132 62,132 59,151 47,151" fill="#C8684B" stroke="#422B1B" strokeWidth="1.2" />
              <rect x="42" y="129" width="22" height="4" rx="1.5" fill="#DA795B" stroke="#422B1B" strokeWidth="1" />
            </g>
          )}

          {idx === 2 && (
            /* SPOT 3: Neighbourhood Chai & Sweet Stall with Draped Block-Print Counter Cloth + Peeking Chappals! */
            <g filter={`url(#hs-${uid}-grain)`}>
              {/* Wooden stall posts & striped awning roof */}
              <line x1="34" y1="42" x2="34" y2="148" stroke="#6E472E" strokeWidth="3.5" strokeLinecap="round" />
              <line x1="146" y1="42" x2="146" y2="148" stroke="#6E472E" strokeWidth="3.5" strokeLinecap="round" />
              <polygon points="24,44 38,22 142,22 156,44" fill="#CE6A4B" stroke="#422B1B" strokeWidth="1.4" strokeLinejoin="round" />
              <polygon points="52,44 60,22 82,22 78,44" fill="#F6EFE0" />
              <polygon points="98,44 100,22 122,22 128,44" fill="#F6EFE0" />

              {/* Counter shelf with brass chai kettle & glass jar */}
              <rect x="30" y="76" width="120" height="7" rx="2" fill="#9A6B47" stroke="#422B1B" strokeWidth="1.3" />
              <path d="M52 76 L55 60 H69 L72 76 Z" fill="#D9A448" stroke="#422B1B" strokeWidth="1.2" />
              <path d="M72 65 L80 60" stroke="#D9A448" strokeWidth="2.4" strokeLinecap="round" />
              <rect x="108" y="58" width="16" height="18" rx="3" fill="#DCE8EC" stroke="#422B1B" strokeWidth="1.1" />
              <circle cx="113" cy="69" r="2.2" fill="#D89A44" />
              <circle cx="119" cy="70" r="2.2" fill="#CE6A4B" />

              {/* Draped block-print counter curtain hiding someone behind it */}
              <path
                d="M34 83 H146 L144 140 Q130 144 116 139 Q103 144 90 139 Q77 144 64 139 Q49 144 36 140 Z"
                fill="#E8D8BC"
                stroke="#422B1B"
                strokeWidth="1.35"
              />
              <line x1="36" y1="131" x2="144" y2="131" stroke="#93272C" strokeWidth="2" strokeDasharray="5 3" />

              {/* PEEKING CHARACTER CLUE: Two little brown chappal sandals & ankles peeking out beneath the stall curtain! */}
              <g className="ls-hideseek-clue">
                <line x1="82" y1="140" x2="82" y2="150" stroke="#C4865C" strokeWidth="4.8" strokeLinecap="round" />
                <line x1="98" y1="140" x2="98" y2="150" stroke="#B4764D" strokeWidth="4.8" strokeLinecap="round" />
                <ellipse cx="80" cy="152" rx="5.5" ry="2.4" fill="#6A412A" />
                <ellipse cx="100" cy="152" rx="5.5" ry="2.4" fill="#6A412A" />
              </g>
            </g>
          )}

          {idx === 3 && (
            /* SPOT 4: Warm Ochre-Yellow Neighbourhood School Bus Side & Folding Door + Peeking Eyes/Hair Crown! */
            <g filter={`url(#hs-${uid}-grain)`}>
              {/* Bus body in warm muted marigold-ochre */}
              <rect x="24" y="34" width="132" height="106" rx="16" fill="#E3B152" stroke="#423329" strokeWidth="1.6" />
              {/* Navy school stripe */}
              <rect x="25" y="92" width="130" height="13" fill="#283558" />
              <text x="74" y="101.5" textAnchor="middle" fontSize="7.5" fontWeight="800" letterSpacing="0.14em" fill="#FAF6EC">
                STUDY STREET
              </text>

              {/* Bus windows */}
              <rect x="36" y="48" width="36" height="34" rx="6" fill="#DCE7EE" stroke="#423329" strokeWidth="1.3" />
              <rect x="78" y="48" width="34" height="34" rx="6" fill="#DCE7EE" stroke="#423329" strokeWidth="1.3" />

              {/* PEEKING CHARACTER CLUE: Little child's hair crown & curious eyes peeking just above the window sill! */}
              <g className="ls-hideseek-clue">
                <ellipse cx="54" cy="79" rx="8.5" ry="7" fill="#C4865C" />
                <path d="M45.5 78 C46 70, 54 68, 61.5 72 C62.5 74, 62.5 76, 62 78 C58 74, 50 74, 45.5 78 Z" fill="#1B1C22" />
                <circle cx="51" cy="78" r="1.1" fill="#1E1B1C" />
                <circle cx="57" cy="78" r="1.1" fill="#1E1B1C" />
              </g>

              {/* Folding bus entry door */}
              <rect x="118" y="48" width="26" height="82" rx="5" fill="#F2E6CE" stroke="#423329" strokeWidth="1.3" />
              <line x1="131" y1="48" x2="131" y2="130" stroke="#423329" strokeWidth="1.1" />
              <rect x="121" y="54" width="8" height="28" rx="2" fill="#DCE7EE" stroke="#423329" strokeWidth="0.9" />
              <rect x="133" y="54" width="8" height="28" rx="2" fill="#DCE7EE" stroke="#423329" strokeWidth="0.9" />

              {/* Bus wheels */}
              <circle cx="54" cy="140" r="13" fill="#2E343E" stroke="#1E2229" strokeWidth="1.5" />
              <circle cx="54" cy="140" r="6" fill="#D7C7AC" />
              <circle cx="126" cy="140" r="13" fill="#2E343E" stroke="#1E2229" strokeWidth="1.5" />
              <circle cx="126" cy="140" r="6" fill="#D7C7AC" />
            </g>
          )}
        </svg>
      </div>
    </div>
  );
}

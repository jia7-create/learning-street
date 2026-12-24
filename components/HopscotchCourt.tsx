"use client";

import React, { useId, useState } from "react";
import Link from "next/link";
import type { ConceptStoneView } from "@/lib/curriculum";
import type { ConceptProgressDetail } from "@/lib/revision-engine";
import {
  getSubjectAccentTheme,
  StreetSvgDefs,
  type SubjectAccentTheme,
} from "./StreetIllustrations";
import { FootstepsIcon } from "./StreetIcons";

/**
 * Illustrated schoolchild & painted clay thippi marker standing on the active hopscotch stone.
 * Styled in Learning Street's warm flat-gouache & slightly imperfect hand-inked editorial language.
 */
export function HopscotchPlayerFigureSvg({
  accentColor = "#CE6A4B",
}: {
  accentColor?: string;
}) {
  return (
    <svg
      viewBox="0 0 56 70"
      style={{ width: "100%", height: "100%", overflow: "visible", display: "block" }}
      aria-hidden="true"
    >
      {/* Ground contact shadow & clay thippi disc */}
      <ellipse cx="24" cy="64" rx="12" ry="3.4" fill="rgba(58, 42, 30, 0.24)" />
      <g transform="translate(43, 62)">
        <ellipse cx="0" cy="1.6" rx="6" ry="3.2" fill="rgba(58, 42, 30, 0.2)" />
        <ellipse
          cx="0"
          cy="0"
          rx="5.6"
          ry="3"
          fill={accentColor}
          stroke="#423329"
          strokeWidth="1.1"
        />
        <ellipse cx="0" cy="-0.4" rx="3.4" ry="1.5" fill="none" stroke="#FAF6EC" strokeWidth="0.9" />
      </g>

      {/* Subtle waiting weight-shift animation wrapper */}
      <g className="ls-hop-player-idle">
        {/* Legs & chappals (one foot poised slightly for hopscotch!) */}
        <path d="M20.5 45 L19.5 61" stroke="#C4885E" strokeWidth="4.2" strokeLinecap="round" />
        <path d="M27 45 L30.5 55 L28 60.5" fill="none" stroke="#B67A51" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="19.5" cy="62.2" rx="3.4" ry="1.7" fill="#6A412A" />
        <ellipse cx="28.5" cy="61.2" rx="3.2" ry="1.6" transform="rotate(-14 28.5 61.2)" fill="#6A412A" />

        {/* Indigo pinstriped pleated skirt */}
        <path
          d="M16.5 32 L31.5 32 L35 46 L13.5 46 Z"
          fill="#283558"
          stroke="#3B2E26"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <g stroke="rgba(216, 226, 248, 0.42)" strokeWidth="0.75">
          <line x1="18.5" y1="33" x2="16.5" y2="45" />
          <line x1="21.5" y1="33" x2="20.5" y2="45" />
          <line x1="24.2" y1="33" x2="24.2" y2="45" />
          <line x1="27" y1="33" x2="28" y2="45" />
          <line x1="30" y1="33" x2="32" y2="45" />
        </g>

        {/* Balanced arms */}
        <path d="M17 20 L10 30.5" stroke="#C4885E" strokeWidth="3.8" strokeLinecap="round" />
        <path d="M31 20 L38 29.5" stroke="#B67A51" strokeWidth="3.8" strokeLinecap="round" />

        {/* Cotton kurta top synced gently with subject or coral-terracotta */}
        <path
          d="M17.2 18.2 C18 16.8, 30 16.8, 30.8 18.2 L32 33 L16 33 Z"
          fill="#E26D4B"
          stroke="#3B2E26"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <path d="M22 17.8 L24 21.6 L26 17.8" fill="none" stroke="#FAF6EC" strokeWidth="1.05" strokeLinecap="round" />
        <line x1="16.5" y1="31.5" x2="31.5" y2="31.5" stroke="#FAF6EC" strokeWidth="1" />

        {/* Twin oiled braids with ribbons */}
        <path d="M18.8 12.8 C16.4 16.2, 15.6 20.2, 16.1 23.8 C17.5 23.8, 18.4 19.8, 19.6 14.2 Z" fill="#1B1C22" />
        <path d="M29.2 12.8 C31.6 16.2, 32.4 20.2, 31.9 23.8 C30.5 23.8, 29.6 19.8, 28.4 14.2 Z" fill="#1B1C22" />
        <circle cx="16.2" cy="23.2" r="1.6" fill="#E4A646" />
        <circle cx="31.8" cy="23.2" r="1.6" fill="#E4A646" />

        {/* Head & warm smile */}
        <rect x="22.4" y="14.2" width="3.2" height="3.8" rx="1.2" fill="#B67A51" />
        <ellipse cx="24" cy="10.2" rx="5.3" ry="5.9" fill="#C68A60" stroke="#3B2E26" strokeWidth="0.95" />
        <path
          d="M18.6 10.2 C18.4 5.2, 21.2 3.6, 24 3.6 C26.8 3.6, 29.6 5.2, 29.4 10.2 C28.1 7.8, 26.2 6.8, 24 7.1 C21.8 6.8, 19.9 7.8, 18.6 10.2 Z"
          fill="#1B1C22"
        />
        <path d="M21.1 9.8 Q22.1 9.1 23 9.8 M25 9.8 Q25.9 9.1 26.9 9.8" fill="none" stroke="#1E1B1C" strokeWidth="0.95" strokeLinecap="round" />
        <path d="M22.5 12.5 Q24 13.7 25.5 12.5" fill="none" stroke="#8C3D32" strokeWidth="0.95" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/**
 * Hand-drawn chalk star + tick medallion for completed hopscotch stones
 */
function ChalkCompletionMark({ starColor = "#FAF6EC" }: { starColor?: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <path
        d="M11 1.8 L13.1 7.4 L19 8.2 L14.5 12.1 L15.8 18 L11 14.9 L6.2 18 L7.5 12.1 L3 8.2 L8.9 7.4 Z"
        fill={starColor}
        fillOpacity="0.24"
        stroke={starColor}
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M7.6 11.4 L10 13.8 L14.8 8.6"
        stroke={starColor}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// Slight organic hand-cut rotations & border-radii per stone so stones feel chalked by hand on real slabs
const REGULAR_STONE_IRREGULARITY = [
  { rot: -0.9, radius: "18px 15px 17px 14px", chalkPath: "M7,9 Q50,6 93,9 Q95,50 92,92 Q50,95 8,91 Q5,50 7,9 Z" },
  { rot: 0.75, radius: "15px 19px 14px 18px", chalkPath: "M8,8 Q51,10 92,7 Q94,51 93,92 Q48,94 7,92 Q6,48 8,8 Z" },
  { rot: -0.65, radius: "17px 14px 19px 15px", chalkPath: "M7,8 Q49,6 92,9 Q95,49 91,92 Q51,94 8,91 Q6,51 7,8 Z" },
  { rot: -0.8, radius: "16px 14px 15px 18px", chalkPath: "M8,9 Q50,7 92,9 Q94,50 92,91 Q50,93 8,91 Q6,50 8,9 Z" },
  { rot: 0.85, radius: "14px 18px 17px 15px", chalkPath: "M7,8 Q50,10 93,8 Q94,50 92,92 Q50,94 8,91 Q5,50 7,8 Z" },
];

const APEX_STONE_IRREGULARITY = {
  rot: 0.4,
  radius: "20px 110px 110px 20px",
  chalkPath: "M8,8 L54,8 C80,8 94,27 94,50 C94,73 80,92 54,92 L8,92 Z",
};

type HopscotchSlot =
  | { type: "single"; indices: [number] }
  | { type: "pair"; indices: [number, number] }
  | { type: "apex"; indices: [number] };

function buildHopscotchSlots(count: number): HopscotchSlot[] {
  if (count <= 0) return [];
  if (count === 1) return [{ type: "apex", indices: [0] }];

  const apexIdx = count - 1;
  const bodyCount = count - 1;
  const slots: HopscotchSlot[] = [];

  if (bodyCount <= 3) {
    for (let i = 0; i < bodyCount; i++) {
      slots.push({ type: "single", indices: [i] });
    }
  } else if (bodyCount === 4) {
    slots.push({ type: "single", indices: [0] });
    slots.push({ type: "single", indices: [1] });
    slots.push({ type: "pair", indices: [2, 3] });
  } else {
    slots.push({ type: "single", indices: [0] });
    slots.push({ type: "single", indices: [1] });
    slots.push({ type: "single", indices: [2] });
    let idx = 3;
    while (idx < bodyCount) {
      if (idx + 1 < bodyCount) {
        slots.push({ type: "pair", indices: [idx, idx + 1] });
        idx += 2;
      } else {
        slots.push({ type: "single", indices: [idx] });
        idx += 1;
      }
    }
  }

  slots.push({ type: "apex", indices: [apexIdx] });
  return slots;
}

type VisualStoneState = "completed" | "current" | "upcoming";

function StreetHopscotchStone({
  stone,
  index,
  visualState,
  needsPractice,
  selected,
  isSuggestedNext,
  isHopping,
  theme,
  compact = false,
  isApex = false,
  onHover,
  onClick,
}: {
  stone: ConceptStoneView;
  index: number;
  visualState: VisualStoneState;
  needsPractice: boolean;
  selected: boolean;
  isSuggestedNext: boolean;
  isHopping: boolean;
  theme: SubjectAccentTheme;
  compact?: boolean;
  isApex?: boolean;
  onHover: (stone: ConceptStoneView | null, stateLabel?: string) => void;
  onClick: () => void;
}) {
  const irr = isApex
    ? APEX_STONE_IRREGULARITY
    : REGULAR_STONE_IRREGULARITY[index % REGULAR_STONE_IRREGULARITY.length];
  const isCompleted = visualState === "completed";
  const isCurrent = visualState === "current";

  const statusLabel = isCompleted
    ? "Completed stone"
    : isSuggestedNext
      ? "Current stone — Next to revise"
      : needsPractice
        ? "Needs practice"
        : "Upcoming stone";

  // Distinct 3-state visual styling
  const background = isCompleted
    ? theme.stoneCompletedGradient
    : isCurrent
      ? `linear-gradient(150deg, #FFFDF7 0%, ${theme.tintBg} 100%)`
      : "linear-gradient(152deg, #F3EBDC 0%, #E7DAC0 100%)";

  const borderColor = isCompleted
    ? theme.stoneEdge
    : isCurrent
      ? "#1E2D4D"
      : "rgba(116, 93, 66, 0.45)";

  const slabShadow = selected || isCurrent
    ? `0 6px 0 ${isCompleted ? theme.stoneEdge : "#1E2D4D"}, 0 14px 24px rgba(40, 34, 24, 0.18)`
    : isCompleted
      ? `0 4.5px 0 ${theme.stoneEdge}, 0 8px 16px rgba(44, 34, 24, 0.12)`
      : "0 3.5px 0 #C4B193, 0 5px 10px rgba(74, 54, 34, 0.06)";

  const textColor = isCompleted ? "#FCF9F2" : "#1E2942";

  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={() => onHover(stone, statusLabel)}
      onMouseLeave={() => onHover(null)}
      onFocus={() => onHover(stone, statusLabel)}
      onBlur={() => onHover(null)}
      aria-pressed={selected}
      aria-label={`Stone ${index + 1}: ${stone.title} (${statusLabel})`}
      className={`ls-hop-stone-btn ${isCompleted ? "is-completed" : ""} ${
        isCurrent ? "is-current" : ""
      } ${selected ? "is-selected" : ""} ${isApex ? "is-apex" : ""}`}
      style={{
        position: "relative",
        zIndex: selected ? 6 : isCurrent ? 4 : 2,
        height: isApex ? 204 : compact ? 98 : 134,
        width: "100%",
        padding: compact ? "8px 10px" : "11px 10px",
        borderRadius: irr.radius,
        border: `${selected || isCurrent ? "2.2px" : "1.6px"} solid ${borderColor}`,
        background,
        boxShadow: slabShadow,
        color: textColor,
        cursor: "pointer",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        gap: compact ? 3 : 5,
        overflow: "visible",
        "--ls-stone-rot": `${irr.rot}deg`,
      } as React.CSSProperties}
    >
      {/* Hand-drawn chalk inner outline & stone surface texture */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          borderRadius: "inherit",
          overflow: "hidden",
        }}
      >
        {/* Subtle stone grain blotches */}
        <ellipse
          cx="26"
          cy="22"
          rx="38"
          ry="26"
          fill={isCompleted ? "rgba(255, 250, 238, 0.14)" : "rgba(255, 252, 244, 0.42)"}
        />
        <ellipse
          cx="76"
          cy="80"
          rx="42"
          ry="28"
          fill={isCompleted ? "rgba(30, 20, 12, 0.12)" : "rgba(176, 138, 92, 0.11)"}
        />

        {/* Hand-chalked slightly irregular inner border */}
        <path
          d={irr.chalkPath}
          fill="none"
          stroke={
            isCompleted
              ? "rgba(252, 248, 238, 0.72)"
              : isCurrent
                ? theme.stoneCompleted
                : "rgba(253, 250, 242, 0.85)"
          }
          strokeWidth={isCurrent ? "2.1" : "1.6"}
          strokeDasharray={isCompleted ? "none" : "8 4"}
          strokeLinecap="round"
        />

        {/* Celebratory tiny chalk corner dots on completed stones */}
        {isCompleted && (
          <g fill={theme.chalkStar} opacity="0.72">
            <circle cx="15" cy="16" r="1.6" />
            <circle cx="15" cy="84" r="1.4" />
          </g>
        )}
      </svg>

      {/* Schoolchild character & clay thippi standing on the selected stone */}
      {selected && (
        <div
          className={isHopping ? "ls-hopscotch-avatar-hopping" : ""}
          style={{
            position: "absolute",
            top: compact ? -38 : -44,
            right: isApex ? 18 : 4,
            width: 46,
            height: 58,
            zIndex: 9,
            pointerEvents: "none",
          }}
        >
          <HopscotchPlayerFigureSvg accentColor={theme.stoneCompleted} />
        </div>
      )}

      {/* Celebratory chalk star & tick badge on Completed stones */}
      {isCompleted && (
        <span
          className="ls-chalk-star-badge"
          style={{
            position: "absolute",
            top: 5,
            right: isApex ? 18 : 6,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
          }}
          title="Concept revised & stone completed"
        >
          <ChalkCompletionMark starColor={theme.chalkStar} />
        </span>
      )}

      {/* Current / Next-to-Revise stone indicator pill */}
      {!isCompleted && isSuggestedNext && (
        <span
          style={{
            position: "absolute",
            top: -10,
            left: "50%",
            transform: "translateX(-50%)",
            padding: "2px 8px",
            borderRadius: 999,
            backgroundColor: "#1E2D4D",
            border: "1px solid #FAF6EC",
            color: "#FAF6EC",
            fontSize: 8.5,
            fontWeight: 800,
            letterSpacing: "0.09em",
            textTransform: "uppercase",
            whiteSpace: "nowrap",
            boxShadow: "0 3px 8px rgba(24, 34, 56, 0.2)",
            zIndex: 7,
          }}
        >
          NEXT STONE
        </span>
      )}

      {/* Subtle warm ochre chalk practice ring when needs_practice */}
      {!isCompleted && needsPractice && !isSuggestedNext && (
        <span
          style={{
            position: "absolute",
            top: 6,
            right: isApex ? 18 : 7,
            width: 9,
            height: 9,
            borderRadius: "50%",
            backgroundColor: "#C28B3B",
            border: "1.5px solid #FAF6EC",
          }}
          title="Needs more practice"
        />
      )}

      {/* Apex SKY / HOME chhatri chalk header */}
      {isApex && (
        <span
          style={{
            position: "relative",
            fontSize: 9,
            fontWeight: 800,
            letterSpacing: "0.11em",
            textTransform: "uppercase",
            padding: "2px 9px",
            borderRadius: 999,
            backgroundColor: isCompleted ? "rgba(252, 248, 238, 0.2)" : "#FBF8F0",
            border: `1.2px solid ${
              isCompleted ? "rgba(252, 248, 238, 0.65)" : borderColor
            }`,
            color: isCompleted ? "#FCF9F2" : theme.ink,
          }}
        >
          SKY • {index + 1}
        </span>
      )}

      {/* Hand-chalked stone numeral medallion */}
      {!isApex && (
        <span
          style={{
            position: "relative",
            width: compact ? 23 : 28,
            height: compact ? 23 : 28,
            borderRadius: "50%",
            backgroundColor: isCompleted
              ? "rgba(252, 248, 238, 0.2)"
              : isCurrent
                ? "#1E2D4D"
                : "rgba(253, 250, 242, 0.78)",
            border: `1.4px solid ${
              isCompleted
                ? "rgba(252, 248, 238, 0.78)"
                : isCurrent
                  ? "#1E2D4D"
                  : "rgba(116, 93, 66, 0.48)"
            }`,
            color: isCompleted || isCurrent ? "#FCF9F2" : "#4E3E30",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "var(--ls-font-display)",
            fontSize: compact ? 13 : 15.5,
            fontWeight: 700,
            lineHeight: 1,
            flexShrink: 0,
          }}
        >
          {index + 1}
        </span>
      )}

      {/* Concept Title */}
      <span
        style={{
          position: "relative",
          fontSize: compact ? 11.2 : 12,
          fontWeight: isCompleted || isCurrent || selected ? 800 : 700,
          lineHeight: 1.24,
          color: textColor,
          display: "-webkit-box",
          WebkitLineClamp: 2,
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
          padding: "0 3px",
          textShadow: isCompleted ? "0 1px 2px rgba(28, 20, 14, 0.22)" : "none",
        }}
      >
        {stone.title}
      </span>
    </button>
  );
}

/**
 * PART 3 & PART 4 — SIGNATURE LEARNING STREET HOPSCOTCH COURTYARD
 * Renders an authentic Indian street hopscotch court physically embedded on a
 * neighbourhood sandstone pavement with chalk markings, potted tulsi/marigold,
 * compound kerb shadow, three distinct stone states, hover slate readout, and
 * full desktop/tablet/mobile responsiveness.
 */
export function StreetHopscotchCourt({
  subjectId,
  stones,
  selectedStoneIdx,
  masteredConcepts,
  conceptStatusMap,
  suggestedNextConceptId,
  isHopping,
  onSelectStone,
}: {
  subjectId: string;
  stones: ConceptStoneView[];
  selectedStoneIdx: number;
  masteredConcepts: string[];
  conceptStatusMap: Map<string, ConceptProgressDetail>;
  suggestedNextConceptId?: string;
  isHopping: boolean;
  onSelectStone: (idx: number) => void;
}) {
  const uid = useId().replace(/:/g, "");
  const theme = getSubjectAccentTheme(subjectId);
  const [hoveredInfo, setHoveredInfo] = useState<{
    stone: ConceptStoneView;
    label: string;
  } | null>(null);

  const activeStone = stones[selectedStoneIdx] || stones[0];

  const resolveVisualState = (stone: ConceptStoneView, idx: number): VisualStoneState => {
    const detail = conceptStatusMap.get(stone.id);
    if (masteredConcepts.includes(stone.id) || detail?.status === "revised") {
      return "completed";
    }
    if (stone.id === suggestedNextConceptId || idx === selectedStoneIdx) {
      return "current";
    }
    return "upcoming";
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {/* Clear 3-State Visual Key + Live Hover Concept Readout */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "8px 14px",
          minHeight: 28,
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "6px 14px",
            fontSize: 11.5,
            fontWeight: 700,
            color: "var(--ls-ink-secondary)",
          }}
        >
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <i
              aria-hidden="true"
              style={{
                width: 12,
                height: 12,
                borderRadius: 4,
                background: theme.stoneCompleted,
                border: `1.5px solid ${theme.stoneEdge}`,
                display: "inline-block",
              }}
            />
            Completed
          </span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <i
              aria-hidden="true"
              style={{
                width: 12,
                height: 12,
                borderRadius: 4,
                background: theme.tintBg,
                border: "2px solid #1E2D4D",
                display: "inline-block",
              }}
            />
            Current / Next
          </span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <i
              aria-hidden="true"
              style={{
                width: 12,
                height: 12,
                borderRadius: 4,
                background: "#EDE3CE",
                border: "1.4px dashed #8C7458",
                display: "inline-block",
              }}
            />
            Upcoming
          </span>
        </div>

        {/* Hover / Active Concept Chalk Readout */}
        <span
          aria-live="polite"
          style={{
            fontSize: 12,
            fontWeight: 700,
            color: hoveredInfo ? theme.ink : "var(--ls-royal)",
            backgroundColor: hoveredInfo ? theme.tintBg : "rgba(238, 230, 212, 0.55)",
            padding: "4px 11px",
            borderRadius: 999,
            border: `1px solid ${hoveredInfo ? theme.stoneCompleted : "rgba(116, 93, 66, 0.25)"}`,
            transition: "all 0.16s ease",
          }}
        >
          {hoveredInfo
            ? `Stone ${hoveredInfo.stone.stoneNumber}: ${hoveredInfo.stone.title} — ${hoveredInfo.label}`
            : `Standing on Stone ${selectedStoneIdx + 1}: ${activeStone?.title}`}
        </span>
      </div>

      {/* Open Hopscotch Court (No Outer Box or Background — Tiles, Girl & Plant Directly on Page) */}
      <div
        data-ls-scroll-section
        className="ls-street-hopscotch-pavement"
        style={{
          position: "relative",
          padding: "42px 6px 26px",
          background: "transparent",
          border: "none",
          boxShadow: "none",
          overflow: "visible",
        }}
      >
        {/* Subtle Hop Trajectory Arcs Behind the Stones */}
        <svg
          viewBox="0 0 680 250"
          preserveAspectRatio="none"
          aria-hidden="true"
          data-ls-reveal="texture"
          className="ls-hopscotch-arc-reveal"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            pointerEvents: "none",
            overflow: "visible",
          }}
        >
          <path
            d="M 56 132 Q 118 82, 182 132 T 318 132 Q 388 80, 456 92 M 318 132 Q 388 182, 456 172 M 488 132 Q 548 132, 602 132"
            fill="none"
            stroke={theme.stoneCompleted}
            strokeOpacity="0.34"
            strokeWidth="2.1"
            strokeDasharray="5 5"
            strokeLinecap="round"
          />
        </svg>

        {/* Unstretched Local Street Details: Potted Plant, Chalk Sticks & Neem Leaves */}
        <svg
          width="32"
          height="36"
          viewBox="-14 -24 28 32"
          aria-hidden="true"
          className="ls-hopscotch-parallax-prop"
          style={{
            position: "absolute",
            top: 4,
            left: 8,
            pointerEvents: "none",
            overflow: "visible",
          }}
        >
          <StreetSvgDefs prefix={`hc-${uid}`} />
          <g filter={`url(#hc-${uid}-grain)`}>
            <ellipse cx="0" cy="4" rx="11" ry="3.8" fill="rgba(58, 42, 30, 0.16)" />
            <polygon points="-8,-9 8,-9 5.5,3 -5.5,3" fill="#C8684B" stroke="#4E3829" strokeWidth="1" />
            <rect x="-9" y="-11.5" width="18" height="3" rx="1" fill="#DA795B" stroke="#4E3829" strokeWidth="0.9" />
            <ellipse cx="-5" cy="-15" rx="5.5" ry="3" transform="rotate(-24 -5 -15)" fill="#587D52" />
            <ellipse cx="5" cy="-14.5" rx="5.5" ry="3" transform="rotate(24 5 -14.5)" fill="#6C9264" />
            <circle cx="-2.5" cy="-17.5" r="2.1" fill="#E6A946" />
            <circle cx="3.2" cy="-16.5" r="1.9" fill="#DE6D4B" />
          </g>
        </svg>

        <svg
          width="44"
          height="18"
          viewBox="0 0 44 18"
          aria-hidden="true"
          className="ls-hopscotch-parallax-prop"
          style={{
            position: "absolute",
            bottom: 2,
            left: 52,
            pointerEvents: "none",
            overflow: "visible",
          }}
        >
          <g transform="translate(2, 8) rotate(-14)">
            <rect x="0" y="0" width="16" height="4" rx="1.6" fill="#FAF7EE" stroke="#8C7B68" strokeWidth="0.7" />
          </g>
          <g transform="translate(21, 9) rotate(19)">
            <rect x="0" y="0" width="13" height="3.8" rx="1.5" fill={theme.stoneCompleted} opacity="0.85" />
          </g>
        </svg>

        <svg
          width="30"
          height="18"
          viewBox="0 0 30 18"
          aria-hidden="true"
          className="ls-hopscotch-parallax-prop"
          style={{
            position: "absolute",
            bottom: 3,
            right: 12,
            pointerEvents: "none",
            overflow: "visible",
          }}
        >
          <g fill="#6D8E63" opacity="0.72">
            <ellipse cx="8" cy="11" rx="5.5" ry="2.2" transform="rotate(-26 8 11)" />
            <ellipse cx="21" cy="6" rx="4.8" ry="2" transform="rotate(18 21 6)" />
          </g>
        </svg>

        {/* Interactive Hopscotch Layout Grid (Dynamic for 1..N Stones across Any Subject/Course) */}
        {(() => {
          const slots = buildHopscotchSlots(stones.length);
          const dynamicCols = `auto ${slots
            .map((s) =>
              s.type === "apex" ? "1.24fr" : s.type === "pair" ? "1.12fr" : "1fr"
            )
            .join(" ")}`;

          return (
            <div
              className="ls-hopscotch-stones-layout"
              style={{ "--ls-hop-cols": dynamicCols } as React.CSSProperties}
            >
              {/* EARTH / START Threshold Stone */}
              <div
                data-ls-reveal="stone"
                style={{ "--ls-stone-order": 0 } as React.CSSProperties}
                className="ls-hopscotch-earth-start"
                title={`Earth / Start threshold — hop from Stone 1 to Stone ${stones.length}!`}
              >
                <div
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: "14px 12px 15px 13px",
                    background: "linear-gradient(150deg, #FBF7EE 0%, #ECE0C8 100%)",
                    border: "1.6px solid rgba(136, 104, 68, 0.55)",
                    boxShadow: "0 3.5px 0 #C3AE8B, 0 6px 12px rgba(74, 54, 34, 0.08)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#283558",
                    transform: "rotate(-1.5deg)",
                  }}
                >
                  <FootstepsIcon size={18} />
                </div>
                <span
                  style={{
                    fontSize: 9.5,
                    fontWeight: 800,
                    letterSpacing: "0.11em",
                    color: "#5C4938",
                  }}
                >
                  EARTH
                </span>
              </div>

              {slots.map((slot, slotIdx) => {
                if (slot.type === "pair") {
                  return (
                    <div
                      key={`pair-${slotIdx}`}
                      data-ls-reveal="stone"
                      style={{ "--ls-stone-order": slotIdx + 1 } as React.CSSProperties}
                      className="ls-hopscotch-pair-slot"
                    >
                      {slot.indices.map((idx) =>
                        stones[idx] ? (
                          <StreetHopscotchStone
                            key={stones[idx].id}
                            stone={stones[idx]}
                            index={idx}
                            visualState={resolveVisualState(stones[idx], idx)}
                            needsPractice={
                              conceptStatusMap.get(stones[idx].id)?.status ===
                              "needs_practice"
                            }
                            selected={selectedStoneIdx === idx}
                            isSuggestedNext={suggestedNextConceptId === stones[idx].id}
                            isHopping={isHopping && selectedStoneIdx === idx}
                            theme={theme}
                            compact
                            onHover={(st, lbl) =>
                              setHoveredInfo(
                                st && lbl ? { stone: st, label: lbl } : null
                              )
                            }
                            onClick={() => onSelectStone(idx)}
                          />
                        ) : null
                      )}
                    </div>
                  );
                }

                const idx = slot.indices[0];
                const st = stones[idx];
                if (!st) return null;
                const isApex = slot.type === "apex";

                return (
                  <div
                    key={st.id}
                    data-ls-reveal="stone"
                    style={{ "--ls-stone-order": slotIdx + 1 } as React.CSSProperties}
                    className={
                      isApex ? "ls-hopscotch-apex-slot" : "ls-hopscotch-single-slot"
                    }
                  >
                    <StreetHopscotchStone
                      stone={st}
                      index={idx}
                      visualState={resolveVisualState(st, idx)}
                      needsPractice={
                        conceptStatusMap.get(st.id)?.status === "needs_practice"
                      }
                      selected={selectedStoneIdx === idx}
                      isSuggestedNext={suggestedNextConceptId === st.id}
                      isHopping={isHopping && selectedStoneIdx === idx}
                      theme={theme}
                      isApex={isApex}
                      onHover={(s, lbl) =>
                        setHoveredInfo(s && lbl ? { stone: s, label: lbl } : null)
                      }
                      onClick={() => onSelectStone(idx)}
                    />
                  </div>
                );
              })}
            </div>
          );
        })()}
      </div>
    </div>
  );
}

/**
 * Miniature Clickable Subject Hopscotch Strip
 * Replaces generic thin 3px progress bars on /progress, /subjects, and /hub with
 * subject-coloured chalk hopscotch stones adapting cleanly to any stone count!
 */
export function MiniSubjectHopscotchStrip({
  subjectId,
  subjectSlug,
  concepts,
  masteredConcepts,
  nextConceptId,
}: {
  subjectId: string;
  subjectSlug: string;
  concepts: ConceptStoneView[];
  masteredConcepts: string[];
  nextConceptId?: string;
}) {
  const theme = getSubjectAccentTheme(subjectId);
  const displayStones = concepts.slice(0, 8);
  const slots = buildHopscotchSlots(displayStones.length);

  const renderMiniStone = (c: ConceptStoneView, idx: number, isPair = false, isApex = false) => {
    const done = masteredConcepts.includes(c.id);
    const isNext = !done && c.id === nextConceptId;

    return (
      <Link
        key={c.id}
        href={`/subjects/${subjectSlug}?concept=${c.id}&stage=1`}
        onClick={(e) => e.stopPropagation()}
        title={`Stone ${idx + 1}: ${c.title} (${
          done ? "Completed ✓" : isNext ? "Next to revise" : "Upcoming"
        })`}
        className="ls-mini-hop-stone"
        style={{
          flex: isPair ? undefined : 1,
          height: isPair ? 13 : 28,
          minWidth: isApex ? 28 : 22,
          borderRadius: isApex
            ? "5px 15px 15px 5px"
            : idx % 2 === 0
              ? "6px 5px 6px 5px"
              : "5px 6px 5px 6px",
          background: done
            ? theme.stoneCompletedGradient
            : isNext
              ? theme.tintBg
              : "#EFE6D4",
          border: done
            ? `1.3px solid ${theme.stoneEdge}`
            : isNext
              ? "1.6px solid #1E2D4D"
              : "1.2px dashed rgba(116, 93, 66, 0.45)",
          boxShadow: done
            ? `0 2px 0 ${theme.stoneEdge}`
            : isNext
              ? "0 2px 0 #1E2D4D"
              : "0 1.5px 0 #C9B79A",
          color: done ? "#FCF9F2" : "#1E2942",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: isPair ? 8.5 : 10,
          fontWeight: 800,
          textDecoration: "none",
          position: "relative",
        }}
      >
        {done ? "✓" : idx + 1}
      </Link>
    );
  };

  return (
    <div
      aria-label={`${subjectId} hopscotch stones`}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 5,
        padding: "2px 0",
        marginBottom: 12,
      }}
    >
      {slots.map((slot, sIdx) => {
        if (slot.type === "pair") {
          return (
            <div
              key={`mini-pair-${sIdx}`}
              style={{ display: "flex", flexDirection: "column", gap: 2.5, flex: 1 }}
            >
              {slot.indices.map((idx) =>
                displayStones[idx] ? renderMiniStone(displayStones[idx], idx, true, false) : null
              )}
            </div>
          );
        }
        const idx = slot.indices[0];
        const stone = displayStones[idx];
        return stone ? renderMiniStone(stone, idx, false, slot.type === "apex") : null;
      })}
    </div>
  );
}

/**
 * Isometric Neighbourhood Hopscotch Courtyard Vignette for /progress Hero Arch
 */
export function ProgressHeroHopscotchArt() {
  const uid = useId().replace(/:/g, "");
  return (
    <svg
      viewBox="0 0 260 205"
      style={{ width: "100%", height: "100%", display: "block" }}
      role="img"
      aria-label="Illustrated isometric Indian street hopscotch court with coloured chalk stones and clay thippi"
    >
      <StreetSvgDefs prefix={`ph-${uid}`} />
      <g filter={`url(#ph-${uid}-grain)`}>
        {/* Angled sandstone street pavement diamond */}
        <polygon points="130,24 244,96 130,186 16,96" fill={`url(#ph-${uid}-sand-a)`} stroke="#B89F7A" strokeWidth="1.2" />
        <polygon points="16,96 130,186 130,194 16,104" fill="#D5C29E" />
        <polygon points="244,96 130,186 130,194 244,104" fill="#C1AC86" />

        {/* Isometric Hopscotch Stones (1, 2, 3, [4|5], 6 Dome) */}
        {/* Stone 1: Completed Botanical Green */}
        <polygon points="74,116 96,103 116,116 94,129" fill="#688B61" stroke="#FAF6EC" strokeWidth="1.5" />
        <text x="95" y="119" textAnchor="middle" fontSize="8" fontWeight="800" fill="#FAF6EC">✓</text>

        {/* Stone 2: Completed Dusty Terracotta */}
        <polygon points="96,103 118,90 138,103 116,116" fill="#C26E4D" stroke="#FAF6EC" strokeWidth="1.5" />
        <text x="117" y="106" textAnchor="middle" fontSize="8" fontWeight="800" fill="#FAF6EC">✓</text>

        {/* Stone 3: Current Raised Warm Ochre with Clay Thippi */}
        <polygon points="118,90 140,77 160,90 138,103" fill="#F5EAD1" stroke="#1E2D4D" strokeWidth="1.8" />
        <ellipse cx="141" cy="89" rx="5" ry="2.8" fill="#C26E4D" stroke="#423329" strokeWidth="0.9" />

        {/* Double Stones 4 & 5: Muted Rose & Sandstone */}
        <polygon points="129,71 149,59 165,69 145,81" fill="#B87276" stroke="#FAF6EC" strokeWidth="1.4" />
        <polygon points="149,83 169,71 185,81 165,93" fill="#EFE4CE" stroke="#FAF6EC" strokeWidth="1.4" strokeDasharray="3 2" />

        {/* Stone 6: Arched SKY / HOME Apex */}
        <path d="M167,58 C184,48 202,59 191,73 L185,78 L163,64 Z" fill="#E6D5B4" stroke="#FAF6EC" strokeWidth="1.5" strokeDasharray="4 2" />

        {/* Potted marigold & schoolchild hopping beside court */}
        <g transform="translate(52, 92) scale(0.9)">
          <ellipse cx="0" cy="3" rx="9" ry="3.2" fill="rgba(58,42,30,0.18)" />
          <polygon points="-7,-11 7,-11 5,2 -5,2" fill="#C8684B" />
          <ellipse cx="-4" cy="-15" rx="5" ry="3" transform="rotate(-22 -4 -15)" fill="#587D52" />
          <ellipse cx="4" cy="-14.5" rx="5" ry="3" transform="rotate(22 4 -14.5)" fill="#6C9264" />
          <circle cx="0" cy="-17.5" r="2.2" fill="#E6A946" />
        </g>

        <g transform="translate(106, 46) scale(0.92)">
          <HopscotchPlayerFigureSvg accentColor="#C26E4D" />
        </g>
      </g>
    </svg>
  );
}

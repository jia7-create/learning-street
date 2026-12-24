"use client";

import React, { useId } from "react";

/**
 * STUDY STREET — ORIGINAL INDIAN GEOMETRIC & BLOCK-PRINT PATTERN LIBRARY
 *
 * Combines:
 *  - Reference 01: Stepped pixel-woven diamond clusters, 4-petal cross symmetry,
 *    double-rail vertical weave lines, muted Indian madder red (#93272C),
 *    earthy walnut brown (#5E432C), and woven sand cream (#EAE0CA).
 *  - Reference 02: Handmade woodblock-printed organic rosettes with keyhole
 *    cutouts, stepped terrace silhouettes with punched dots, and dusty slate
 *    blue (#61798E) + deep umber ink on warm fibrous paper.
 *
 * All components are pure decorative SVGs (aria-hidden, pointer-events: none).
 */

/* --------------------------------------------------------------------------
   1. REPEATING GEOMETRIC FLOWER MOTIF (Block-Print 4-Petal Rosette — Ref 02)
   -------------------------------------------------------------------------- */
export function BlockPrintFlower({
  size = 44,
  color = "var(--ls-earth-brown, #5E432C)",
  accentColor = "var(--ls-indian-red, #93272C)",
  opacity = 1,
  className = "",
  style,
}: {
  size?: number;
  color?: string;
  accentColor?: string;
  opacity?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  return null;
  const maskId = useId().replace(/:/g, "");
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`ls-motif-flower ${className}`.trim()}
      style={{
        opacity,
        pointerEvents: "none",
        userSelect: "none",
        flexShrink: 0,
        ...style,
      }}
    >
      <defs>
        <mask id={`bp-rosette-${maskId}`}>
          <rect width="64" height="64" fill="white" />
          {/* Central 4-pointed curved diamond negative cutout */}
          <path
            d="M32 20 C34 27 37 30 44 32 C37 34 34 37 32 44 C30 37 27 34 20 32 C27 30 30 27 32 20 Z"
            fill="black"
          />
          {/* 4 Diagonal keyhole slots in the petals (Reference 02 signature detail) */}
          <path
            d="M17 17 L23 23 M47 17 L41 23 M17 47 L23 41 M47 47 L41 41"
            stroke="black"
            strokeWidth="4.4"
            strokeLinecap="round"
          />
          <circle cx="17" cy="17" r="2.8" fill="black" />
          <circle cx="47" cy="17" r="2.8" fill="black" />
          <circle cx="17" cy="47" r="2.8" fill="black" />
          <circle cx="47" cy="47" r="2.8" fill="black" />
        </mask>
      </defs>

      <g mask={`url(#bp-rosette-${maskId})`}>
        {/* Top-Left Scalloped Block-Print Petal */}
        <path
          d="M10 6 H23 C26 6 28 8 28 11 V24 C28 27 26 28 24 28 H11 C8 28 6 26 6 23 V10 C6 8 8 6 10 6 Z"
          fill={color}
        />
        {/* Top-Right Scalloped Block-Print Petal */}
        <path
          d="M41 6 H54 C56 6 58 8 58 10 V23 C58 26 56 28 53 28 H40 C38 28 36 27 36 24 V11 C36 8 38 6 41 6 Z"
          fill={color}
        />
        {/* Bottom-Left Scalloped Block-Print Petal */}
        <path
          d="M11 36 H24 C26 36 28 37 28 40 V53 C28 56 26 58 23 58 H10 C8 58 6 56 6 54 V41 C6 38 8 36 11 36 Z"
          fill={color}
        />
        {/* Bottom-Right Scalloped Block-Print Petal */}
        <path
          d="M40 36 H53 C56 36 58 38 58 41 V54 C58 56 56 58 54 58 H41 C38 58 36 56 36 53 V40 C36 37 38 36 40 36 Z"
          fill={color}
        />
      </g>

      {/* Center inner stamp pip + 4 cardinal ink registration dots */}
      <path d="M32 27.5 L36.5 32 L32 36.5 L27.5 32 Z" fill={accentColor} />
      <circle cx="32" cy="4.2" r="2.2" fill={color} />
      <circle cx="32" cy="59.8" r="2.2" fill={color} />
      <circle cx="4.2" cy="32" r="2.2" fill={color} />
      <circle cx="59.8" cy="32" r="2.2" fill={color} />
    </svg>
  );
}

/* --------------------------------------------------------------------------
   2. DIAMOND-BASED ORNAMENTAL MOTIF (Stepped Pixel Textile Cluster — Ref 01)
   -------------------------------------------------------------------------- */
export function DiamondTextileMotif({
  size = 36,
  redColor = "var(--ls-indian-red, #93272C)",
  brownColor = "var(--ls-earth-brown, #5E432C)",
  sandColor = "var(--ls-ochre, #B98B55)",
  opacity = 1,
  className = "",
  style,
}: {
  size?: number;
  redColor?: string;
  brownColor?: string;
  sandColor?: string;
  opacity?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  return null;
  // Renders a crisp pixel-stepped 4-diamond Indian weave medallion on a 15x15 pixel grid
  const u = 3; // 15 * 3 = 45 viewBox
  const redPixels: Array<[number, number]> = [
    // Top diamond
    [7, 1],
    [6, 2], [8, 2],
    [5, 3], [7, 3], [9, 3],
    [6, 4], [8, 4],
    [7, 5],
    // Bottom diamond
    [7, 9],
    [6, 10], [8, 10],
    [5, 11], [7, 11], [9, 11],
    [6, 12], [8, 12],
    [7, 13],
    // Left diamond
    [3, 5],
    [2, 6], [4, 6],
    [1, 7], [3, 7], [5, 7],
    [2, 8], [4, 8],
    [3, 9],
    // Right diamond
    [11, 5],
    [10, 6], [12, 6],
    [9, 7], [11, 7], [13, 7],
    [10, 8], [12, 8],
    [11, 9],
  ];

  const sandPixels: Array<[number, number]> = [
    [7, 7],
    [6, 6], [8, 6], [6, 8], [8, 8],
    // Corner scroll brackets
    [2, 2], [3, 2], [2, 3],
    [11, 2], [12, 2], [12, 3],
    [2, 11], [2, 12], [3, 12],
    [12, 11], [11, 12], [12, 12],
  ];

  const brownPixels: Array<[number, number]> = [
    [7, 0], [7, 14], [0, 7], [14, 7],
  ];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 45 45"
      fill="none"
      aria-hidden="true"
      className={`ls-motif-diamond ${className}`.trim()}
      style={{
        opacity,
        pointerEvents: "none",
        userSelect: "none",
        flexShrink: 0,
        ...style,
      }}
    >
      {sandPixels.map(([x, y], idx) => (
        <rect
          key={`s-${idx}`}
          x={x * u}
          y={y * u}
          width={u - 0.25}
          height={u - 0.25}
          fill={sandColor}
          opacity={0.72}
        />
      ))}
      {redPixels.map(([x, y], idx) => (
        <rect
          key={`r-${idx}`}
          x={x * u}
          y={y * u}
          width={u - 0.25}
          height={u - 0.25}
          fill={redColor}
        />
      ))}
      {brownPixels.map(([x, y], idx) => (
        <rect
          key={`b-${idx}`}
          x={x * u}
          y={y * u}
          width={u - 0.25}
          height={u - 0.25}
          fill={brownColor}
        />
      ))}
    </svg>
  );
}

/* --------------------------------------------------------------------------
   3. SUBTLE PIXEL-LIKE BORDER (Animated Double-Rail Woven Indian Trim — Ref 01)
      Phase-staggered 6-tile period (6 × 48px = 288px) repeated 12× (3456px)
      for a mathematically seamless horizontal weave drift & diamond-knot pulse.
   -------------------------------------------------------------------------- */
const WEAVE_TILE_COUNT = 72; // 72 * 48 = 3456px (12 full 6-tile wave periods)
const WEAVE_INDICES = Array.from({ length: WEAVE_TILE_COUNT }, (_, i) => i);

export function PixelWeaveBorder({
  color = "var(--ls-earth-brown, #5E432C)",
  accentColor = "var(--ls-indian-red, #93272C)",
  opacity = 0.46,
  className = "",
  style,
}: {
  color?: string;
  accentColor?: string;
  opacity?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      aria-hidden="true"
      data-ls-reveal="texture"
      className={`ls-pixel-weave-border ${className}`.trim()}
      style={{
        width: "100%",
        height: 11,
        opacity,
        pointerEvents: "none",
        userSelect: "none",
        overflow: "hidden",
        ...style,
      }}
    >
      <div className="ls-weave-drift-track">
        <svg
          width="3456"
          height="11"
          viewBox="0 0 3456 11"
          style={{ display: "block", flexShrink: 0 }}
        >
          {WEAVE_INDICES.map((i) => {
            const phase = i % 6;
            return (
              <g key={i} transform={`translate(${i * 48}, 1)`}>
                {/* Top & bottom stepped pixel rails with subtle alternating breath */}
                <g className={`ls-weave-rail ls-phase-${phase}`}>
                  <rect x="0" y="1" width="10" height="2" fill={color} />
                  <rect x="12" y="1" width="10" height="2" fill={color} />
                  <rect x="34" y="1" width="10" height="2" fill={color} />

                  <rect x="0" y="6" width="10" height="2" fill={color} />
                  <rect x="12" y="6" width="10" height="2" fill={color} />
                  <rect x="34" y="6" width="10" height="2" fill={color} />

                  {/* Woven middle bridge stitches */}
                  <rect x="10" y="3.5" width="2" height="2" fill={color} opacity="0.65" />
                  <rect x="44" y="3.5" width="2" height="2" fill={color} opacity="0.65" />
                </g>

                {/* Stepped Indian red diamond knot at x=28 with staggered ripple & micro-turn */}
                <g
                  className={`ls-weave-knot ls-phase-${phase}`}
                  style={{ transformOrigin: "28px 4.5px" }}
                >
                  <rect x="27" y="0.5" width="2" height="2" fill={accentColor} />
                  <rect x="25" y="3.5" width="2" height="2" fill={accentColor} />
                  <rect x="29" y="3.5" width="2" height="2" fill={accentColor} />
                  <rect x="27" y="6.5" width="2" height="2" fill={accentColor} />
                </g>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   4. SMALL GEOMETRIC DIVIDER (Editorial Rule + Diamond & Block-Print Pips)
   -------------------------------------------------------------------------- */
export function GeometricDivider({
  onDark = false,
  compact = false,
  className = "",
  style,
}: {
  onDark?: boolean;
  compact?: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
  return null;
  const lineCol = onDark
    ? "rgba(246, 244, 236, 0.24)"
    : "rgba(94, 67, 44, 0.22)";
  const redCol = onDark ? "#DFBA8D" : "var(--ls-indian-red, #93272C)";
  const brownCol = onDark
    ? "rgba(246, 244, 236, 0.72)"
    : "var(--ls-earth-brown, #5E432C)";

  return (
    <div
      aria-hidden="true"
      className={`ls-geometric-divider ${className}`.trim()}
      style={{
        display: "flex",
        alignItems: "center",
        gap: compact ? 10 : 14,
        width: "100%",
        pointerEvents: "none",
        userSelect: "none",
        ...style,
      }}
    >
      <div style={{ flex: 1, height: 1, backgroundColor: lineCol }} />
      <svg width={compact ? 54 : 68} height="14" viewBox="0 0 68 14" fill="none">
        {/* Left pixel pip & small diamond */}
        <rect x="2" y="6" width="2.4" height="2.4" fill={brownCol} opacity="0.65" />
        <path d="M14 3.5 L17.5 7 L14 10.5 L10.5 7 Z" fill={brownCol} opacity="0.78" />
        {/* Central 4-petal block-print diamond star */}
        <path
          d="M34 1 L37 5.2 L41.2 7 L37 8.8 L34 13 L31 8.8 L26.8 7 L31 5.2 Z"
          fill={redCol}
        />
        <circle cx="34" cy="7" r="1.5" fill={onDark ? "#164B83" : "#F6F4EC"} />
        {/* Right small diamond & pixel pip */}
        <path d="M54 3.5 L57.5 7 L54 10.5 L50.5 7 Z" fill={brownCol} opacity="0.78" />
        <rect x="63.6" y="6" width="2.4" height="2.4" fill={brownCol} opacity="0.65" />
      </svg>
      <div style={{ flex: 1, height: 1, backgroundColor: lineCol }} />
    </div>
  );
}

/* --------------------------------------------------------------------------
   5. ORGANIC BLOCK-PRINT-INSPIRED SHAPE (Stepped Stamp with Punches — Ref 02)
   -------------------------------------------------------------------------- */
export function OrganicBlockStamp({
  size = 58,
  color = "var(--ls-dusty-blue, #61798E)",
  secondaryColor = "var(--ls-earth-brown, #5E432C)",
  opacity = 0.22,
  className = "",
  style,
}: {
  size?: number;
  color?: string;
  secondaryColor?: string;
  opacity?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  return null;
  const maskId = useId().replace(/:/g, "");
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 72 72"
      fill="none"
      aria-hidden="true"
      className={`ls-organic-stamp ${className}`.trim()}
      style={{
        opacity,
        pointerEvents: "none",
        userSelect: "none",
        flexShrink: 0,
        ...style,
      }}
    >
      <defs>
        <mask id={`obs-${maskId}`}>
          <rect width="72" height="72" fill="white" />
          {/* Circular block-print ink punches (Reference 02 motif) */}
          <circle cx="26" cy="48" r="4.2" fill="black" />
          <circle cx="40" cy="40" r="4.2" fill="black" />
          <circle cx="48" cy="26" r="3.8" fill="black" />
          <circle cx="48" cy="50" r="3.6" fill="black" />
        </mask>
      </defs>

      {/* Stepped organic block-print silhouette */}
      <path
        mask={`url(#obs-${maskId})`}
        d="M12 22 C12 19.8 13.8 18 16 18 C18.2 18 20 19.8 20 22 V38 C20 40.2 21.8 42 24 42 H30 C32.2 42 34 40.2 34 38 V32 C34 29.8 35.8 28 38 28 H42 C44.2 28 46 26.2 46 24 V16 C46 13.8 47.8 12 50 12 H56 C58.2 12 60 13.8 60 16 V54 C60 57.3 57.3 60 54 60 H44 C41.8 60 40 58.2 40 56 V52 C40 49.8 38.2 48 36 48 C33.8 48 32 49.8 32 52 V56 C32 58.2 30.2 60 28 60 H18 C14.7 60 12 57.3 12 54 V22 Z"
        fill={color}
      />

      {/* Companion 4-point block-print crosslet star */}
      <path
        d="M23 10 C24.2 14.5 25.5 15.8 30 17 C25.5 18.2 24.2 19.5 23 24 C21.8 19.5 20.5 18.2 16 17 C20.5 15.8 21.8 14.5 23 10 Z"
        fill={secondaryColor}
      />
      <circle cx="23" cy="17" r="2" fill="#F6F4EC" />
    </svg>
  );
}

/* --------------------------------------------------------------------------
   6. LIVING ANIMATED GEOMETRIC SECTION EDGES & ORGANIC TRANSITIONS
      Phase-staggered 6-tile wave period (6 × 96px = 576px) repeated 6× (3456px)
      so every tile ripples in a gentle horizontal travelling wave while the
      whole ornamental textile drifts seamlessly (-576px loop) with zero reset:
        - Stepped haveli merlon silhouette: slow ±1.35px travelling sine ripple
        - Central cream diamond punch: independent ±1.6px float, opacity breath,
          and occasional restrained 14° micro-rotation around its exact center
        - Sand-ochre dots: alternating counter-phase sway & warm shimmer
        - Indian-red pixel stitch: secondary follow-through settle & micro-turn
   -------------------------------------------------------------------------- */
const EDGE_TILE_COUNT = 36; // 36 * 96 = 3456px (6 exact repeats of 576px 6-tile wave period)
const EDGE_INDICES = Array.from({ length: EDGE_TILE_COUNT }, (_, i) => i);

export function OrnamentalSectionEdge({
  variant = "scallop-stamp",
  fill = "var(--ls-royal, #164B83)",
  bg = "var(--ls-cream, #FDFCF8)",
  className = "",
  style,
}: {
  variant?: "scallop-stamp" | "terrace-top";
  fill?: string;
  bg?: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  if (variant === "terrace-top") {
    return (
      <div
        aria-hidden="true"
        className={`ls-section-edge ls-section-edge-top ${className}`.trim()}
        style={{
          position: "relative",
          width: "100%",
          height: 28,
          backgroundColor: bg,
          overflow: "hidden",
          pointerEvents: "none",
          userSelect: "none",
          lineHeight: 0,
          marginBottom: -2,
          zIndex: 3,
          ...style,
        }}
      >
        <div className="ls-edge-drift-track ls-edge-drift-reverse">
          <svg
            width="3456"
            height="28"
            viewBox="0 0 3456 28"
            style={{ display: "block", flexShrink: 0, overflow: "visible" }}
          >
            {/* Solid bottom anchor band preventing any subpixel seam during upward wave crests */}
            <rect x="0" y="25.5" width="3456" height="6" fill={fill} />

            {EDGE_INDICES.map((i) => {
              const phase = i % 6;
              return (
                <g key={i} transform={`translate(${i * 96}, 0)`}>
                  {/* Muted Indian red pixel stitch above terrace — independent secondary follow-through */}
                  <rect
                    className={`ls-edge-stitch ls-edge-stitch-top ls-phase-${phase}`}
                    x="46.9"
                    y="2"
                    width="2.2"
                    height="2.2"
                    fill="#93272C"
                    style={{ transformOrigin: "48px 3.1px" }}
                  />

                  {/* Stepped haveli merlon + inner block-print punches moving in a gentle travelling ripple */}
                  <g className={`ls-edge-tile-wave ls-phase-${phase}`}>
                    <path
                      d="M-0.4 33 V16 H18 V11 H34 V7 H62 V11 H78 V16 H96.4 V33 Z"
                      fill={fill}
                    />
                    <path
                      className={`ls-edge-diamond ls-phase-${phase}`}
                      d="M48 12 L51.5 15.5 L48 19 L44.5 15.5 Z"
                      fill={bg}
                      style={{ transformOrigin: "48px 15.5px" }}
                    />
                    <circle
                      className={`ls-edge-dot-l ls-phase-${phase}`}
                      cx="24"
                      cy="19"
                      r="1.8"
                      fill="#DFBA8D"
                    />
                    <circle
                      className={`ls-edge-dot-r ls-phase-${phase}`}
                      cx="72"
                      cy="19"
                      r="1.8"
                      fill="#DFBA8D"
                    />
                  </g>
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    );
  }

  // Bottom transition ("scallop-stamp"):
  // Inverted stepped Indian haveli terrace edge descending cleanly from Royal Blue into Warm Cream
  return (
    <div
      aria-hidden="true"
      className={`ls-section-edge ls-section-edge-bottom ${className}`.trim()}
      style={{
        position: "relative",
        width: "100%",
        height: 28,
        backgroundColor: bg,
        overflow: "hidden",
        pointerEvents: "none",
        userSelect: "none",
        lineHeight: 0,
        marginTop: -2,
        zIndex: 3,
        ...style,
      }}
    >
      <div className="ls-edge-drift-track">
        <svg
          width="3456"
          height="28"
          viewBox="0 0 3456 28"
          style={{ display: "block", flexShrink: 0, overflow: "visible" }}
        >
          {/* Solid top anchor band preventing any subpixel seam during downward wave troughs */}
          <rect x="0" y="-4" width="3456" height="6.5" fill={fill} />

          {EDGE_INDICES.map((i) => {
            const phase = i % 6;
            return (
              <g key={i} transform={`translate(${i * 96}, 0)`}>
                {/* Stepped haveli merlon + inner motifs rippling in a calm horizontal travelling wave */}
                <g className={`ls-edge-tile-wave ls-phase-${phase}`}>
                  <path
                    d="M-0.4 -5 H96.4 V11 H78 V16 H62 V20 H34 V16 H18 V11 H-0.4 Z"
                    fill={fill}
                  />
                  <path
                    className={`ls-edge-diamond ls-phase-${phase}`}
                    d="M48 8 L51.5 11.5 L48 15 L44.5 11.5 Z"
                    fill={bg}
                    style={{ transformOrigin: "48px 11.5px" }}
                  />
                  <circle
                    className={`ls-edge-dot-l ls-phase-${phase}`}
                    cx="24"
                    cy="8"
                    r="1.8"
                    fill="#DFBA8D"
                  />
                  <circle
                    className={`ls-edge-dot-r ls-phase-${phase}`}
                    cx="72"
                    cy="8"
                    r="1.8"
                    fill="#DFBA8D"
                  />
                </g>

                {/* Muted Indian red pixel stitch below merlon — secondary follow-through & subtle micro-turn */}
                <rect
                  className={`ls-edge-stitch ls-phase-${phase}`}
                  x="46.9"
                  y="22.8"
                  width="2.2"
                  height="2.2"
                  fill="#93272C"
                  style={{ transformOrigin: "48px 23.9px" }}
                />
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

/**
 * Vertical hand-printed selvedge border strip (Reference 02 left vertical border!)
 * Bridges the Deep Blue intro column and the Warm Ivory street canvas on /hub.
 */
export function VerticalBlockSelvedge({
  className = "",
}: {
  className?: string;
}) {
  return null;
  const patId = useId().replace(/:/g, "");
  return (
    <div
      aria-hidden="true"
      className={`ls-vertical-selvedge ${className}`.trim()}
      style={{
        position: "absolute",
        top: 0,
        bottom: 0,
        right: -13,
        width: 26,
        zIndex: 4,
        pointerEvents: "none",
        userSelect: "none",
      }}
    >
      <svg width="26" height="100%">
        <defs>
          <pattern
            id={`vs-${patId}`}
            x="0"
            y="0"
            width="26"
            height="64"
            patternUnits="userSpaceOnUse"
          >
            {/* Organic scalloped royal-blue edge extending onto warm ivory */}
            <path
              d="M0 0 H14 C14 7 21 9 21 16 C21 23 14 25 14 32 C14 39 21 41 21 48 C21 55 14 57 14 64 H0 Z"
              fill="var(--ls-royal, #164B83)"
            />
            {/* Hand-stamped dusty-blue & sand-ochre block motifs along the selvedge */}
            <path
              d="M9 12 L13 16 L9 20 L5 16 Z"
              fill="#DFBA8D"
              opacity="0.55"
            />
            <circle cx="9" cy="32" r="2.2" fill="#F6F4EC" opacity="0.5" />
            <path
              d="M9 44 L13 48 L9 52 L5 48 Z"
              fill="#DFBA8D"
              opacity="0.55"
            />
            {/* Tiny earthy brown registration dots on the ivory side */}
            <circle cx="22.5" cy="32" r="1.4" fill="#93272C" opacity="0.48" />
          </pattern>
        </defs>
        <rect width="26" height="100%" fill={`url(#vs-${patId})`} />
      </svg>
    </div>
  );
}

/* --------------------------------------------------------------------------
   7. SUBJECT-SPECIFIC & STREET-GAME MINIATURE PRINT STAMPS (Part 5)
   -------------------------------------------------------------------------- */
export function SubjectPrintStamp({
  subjectId,
  size = 24,
  opacity = 0.72,
}: {
  subjectId: string;
  size?: number;
  opacity?: number;
}) {
  const s = subjectId.toLowerCase();

  // Biology: Botanical 4-leaf geometric block-print sprig
  if (s === "biology" || s === "science") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 28 28"
        fill="none"
        aria-hidden="true"
        style={{ opacity, pointerEvents: "none", flexShrink: 0 }}
      >
        <path
          d="M14 3 C17.5 7 17.5 11 14 13.5 C10.5 11 10.5 7 14 3 Z"
          fill="#4F6F4B"
        />
        <path
          d="M14 25 C17.5 21 17.5 17 14 14.5 C10.5 17 10.5 21 14 25 Z"
          fill="#4F6F4B"
        />
        <path
          d="M3 14 C7 10.5 11 10.5 13.5 14 C11 17.5 7 17.5 3 14 Z"
          fill="#6E8B67"
        />
        <path
          d="M25 14 C21 10.5 17 10.5 14.5 14 C17 17.5 21 17.5 25 14 Z"
          fill="#6E8B67"
        />
        <circle cx="14" cy="14" r="2" fill="#93272C" />
      </svg>
    );
  }

  // Maths: Nested geometric diamond & pixel cross tessellation
  if (s === "maths" || s === "mathematics") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 28 28"
        fill="none"
        aria-hidden="true"
        style={{ opacity, pointerEvents: "none", flexShrink: 0 }}
      >
        <rect
          x="5"
          y="5"
          width="18"
          height="18"
          stroke="#164B83"
          strokeWidth="1.8"
        />
        <path d="M14 3 L25 14 L14 25 L3 14 Z" stroke="#B98B55" strokeWidth="1.8" />
        <rect x="11.5" y="11.5" width="5" height="5" fill="#164B83" />
      </svg>
    );
  }

  // English: Ornamental literary colophon / open book-petal flourish
  if (s === "english") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 28 28"
        fill="none"
        aria-hidden="true"
        style={{ opacity, pointerEvents: "none", flexShrink: 0 }}
      >
        <path
          d="M5 8 C9 8 12 10 14 13 C16 10 19 8 23 8 V20 C19 20 16 21.5 14 24 C12 21.5 9 20 5 20 V8 Z"
          stroke="#93272C"
          strokeWidth="1.9"
          fill="rgba(147, 39, 44, 0.1)"
        />
        <circle cx="14" cy="5" r="1.8" fill="#5E432C" />
        <circle cx="9.5" cy="14" r="1.3" fill="#93272C" />
        <circle cx="18.5" cy="14" r="1.3" fill="#93272C" />
      </svg>
    );
  }

  // Physics: Radial prism & wave block-print stamp
  if (s === "physics") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 28 28"
        fill="none"
        aria-hidden="true"
        style={{ opacity, pointerEvents: "none", flexShrink: 0 }}
      >
        <polygon
          points="14,3 25,22 3,22"
          stroke="#364E68"
          strokeWidth="1.8"
          fill="rgba(91, 120, 150, 0.14)"
        />
        <circle cx="14" cy="15.5" r="2.6" fill="#C26E4D" />
      </svg>
    );
  }

  // Chemistry: Hexagonal lattice ring block-print stamp
  if (s === "chemistry") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 28 28"
        fill="none"
        aria-hidden="true"
        style={{ opacity, pointerEvents: "none", flexShrink: 0 }}
      >
        <polygon
          points="14,3 23,8.5 23,19.5 14,25 5,19.5 5,8.5"
          stroke="#683F4C"
          strokeWidth="1.8"
          fill="rgba(155, 105, 120, 0.14)"
        />
        <circle cx="14" cy="14" r="3" fill="#9B6978" />
      </svg>
    );
  }

  // Computer Science: Woven binary logic grid stamp
  if (s === "computer-science" || s === "cs") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 28 28"
        fill="none"
        aria-hidden="true"
        style={{ opacity, pointerEvents: "none", flexShrink: 0 }}
      >
        <rect
          x="4.5"
          y="4.5"
          width="19"
          height="19"
          rx="3"
          stroke="#2D5250"
          strokeWidth="1.8"
          fill="rgba(79, 126, 123, 0.12)"
        />
        <rect x="9" y="9" width="4" height="4" fill="#2D5250" />
        <rect x="15" y="15" width="4" height="4" fill="#2D5250" />
        <circle cx="17" cy="11" r="1.8" fill="#C26E4D" />
        <circle cx="11" cy="17" r="1.8" fill="#C26E4D" />
      </svg>
    );
  }

  // Economics & Geography: Compass wheel & coin block-print stamp
  if (s === "economics" || s === "geography") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 28 28"
        fill="none"
        aria-hidden="true"
        style={{ opacity, pointerEvents: "none", flexShrink: 0 }}
      >
        <circle
          cx="14"
          cy="14"
          r="10"
          stroke="#5D5126"
          strokeWidth="1.8"
          fill="rgba(142, 127, 71, 0.14)"
        />
        <path d="M14 6 L17 14 L14 22 L11 14 Z" fill="#8E7F47" />
        <circle cx="14" cy="14" r="1.8" fill="#5D5126" />
      </svg>
    );
  }

  // History: Heritage stepped jali lattice & chhatri diamond
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      style={{ opacity, pointerEvents: "none", flexShrink: 0 }}
    >
      <path
        d="M14 2 L19 7 H22 V10 L26 14 L22 18 V21 H19 L14 26 L9 21 H6 V18 L2 14 L6 10 V7 H9 L14 2 Z"
        stroke="#5E432C"
        strokeWidth="1.7"
        fill="rgba(185, 139, 85, 0.15)"
      />
      <path d="M14 9 L19 14 L14 19 L9 14 Z" fill="#B98B55" />
      <circle cx="14" cy="14" r="1.7" fill="#5E432C" />
    </svg>
  );
}

/**
 * Small hand-printed geometric game symbol for each of the 5 street games
 */
export function StreetGamePrintMark({
  index,
  active = false,
}: {
  index: number;
  active?: boolean;
}) {
  const main = active ? "var(--ls-indian-red, #93272C)" : "var(--ls-earth-brown, #5E432C)";
  const sub = "var(--ls-ochre, #B98B55)";
  const variant = index % 5;

  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      style={{ opacity: active ? 0.92 : 0.62, pointerEvents: "none", flexShrink: 0 }}
    >
      {variant === 0 && (
        <>
          <path d="M10 2 L18 10 L10 18 L2 10 Z" stroke={main} strokeWidth="1.8" />
          <circle cx="10" cy="10" r="2.5" fill={sub} />
        </>
      )}
      {variant === 1 && (
        <>
          <rect x="3" y="3" width="6" height="6" rx="1.5" fill={main} />
          <rect x="11" y="11" width="6" height="6" rx="1.5" fill={main} />
          <circle cx="14" cy="6" r="2" fill={sub} />
          <circle cx="6" cy="14" r="2" fill={sub} />
        </>
      )}
      {variant === 2 && (
        <>
          <circle cx="10" cy="10" r="3" fill={main} />
          <circle cx="10" cy="3" r="1.6" fill={sub} />
          <circle cx="10" cy="17" r="1.6" fill={sub} />
          <circle cx="3" cy="10" r="1.6" fill={sub} />
          <circle cx="17" cy="10" r="1.6" fill={sub} />
        </>
      )}
      {variant === 3 && (
        <>
          <path d="M3 15 L5 7 L10 11 L15 7 L17 15 Z" fill={sub} stroke={main} strokeWidth="1.5" />
          <circle cx="10" cy="4.5" r="1.5" fill={main} />
        </>
      )}
      {variant === 4 && (
        <>
          <rect x="3" y="3" width="14" height="14" rx="3" stroke={main} strokeWidth="1.7" />
          <path d="M10 6 L14 10 L10 14 L6 10 Z" fill={sub} />
        </>
      )}
    </svg>
  );
}

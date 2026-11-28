"use client";

import React from "react";

/**
 * Renders clean cropped illustrations extracted from the Figma files
 * without importing the giant 4680x5880 wireframe canvases or baked-in wireframe text.
 */

export type HouseVariant = "biology" | "maths" | "english" | "history";

const HOUSE_CROP_CONFIG: Record<
  HouseVariant,
  {
    /** viewBox into the 1200x1697 all-subjects-img-0.png illustration */
    viewBox: string;
    tint?: string;
  }
> = {
  // Top blue/red roof house ("CHIM COIN")
  biology: {
    viewBox: "215 110 640 535",
  },
  // Middle orange roof house ("IKSHA STORE")
  maths: {
    viewBox: "75 435 615 545",
  },
  // Bottom blue/yellow house ("ALAMAN")
  english: {
    viewBox: "560 675 520 475",
  },
  // Top house with a warm heritage filter for History
  history: {
    viewBox: "215 110 640 535",
    tint: "sepia(0.28) saturate(1.25) hue-rotate(-12deg)",
  },
};

export function FigmaHouseArt({
  subjectId,
  className = "",
  style,
}: {
  subjectId: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const variant: HouseVariant =
    subjectId === "maths" || subjectId === "mathematics"
      ? "maths"
      : subjectId === "english"
        ? "english"
        : subjectId === "history" || subjectId === "social-science"
          ? "history"
          : "biology";

  // Clean single-house viewBox (the standalone house in the Figma illustration)
  // so only ONE house appears per card, with ONE minimal subject icon on its roof.
  const singleHouseViewBox = "560 675 510 470";
  const houseTint =
    variant === "biology"
      ? "hue-rotate(25deg) saturate(1.08)"
      : variant === "maths"
        ? "hue-rotate(-14deg) saturate(1.12)"
        : variant === "history"
          ? "sepia(0.28) saturate(1.2) hue-rotate(-10deg)"
          : undefined;

  return (
    <svg
      viewBox={singleHouseViewBox}
      className={className}
      style={{
        width: "100%",
        height: "100%",
        display: "block",
        overflow: "hidden",
        ...style,
      }}
      aria-label={`${subjectId} house illustration`}
    >
      <defs>
        <clipPath id={`house-clip-${variant}`}>
          <rect x="560" y="675" width="510" height="470" rx="24" />
        </clipPath>
        <filter id={`drop-${variant}`} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#0d0e11" floodOpacity="0.14" />
        </filter>
      </defs>

      <g clipPath={`url(#house-clip-${variant})`}>
        {/* Single Figma Isometric House */}
        <image
          href="/figma/assets/all-subjects-img-0.png"
          width="1200"
          height="1697"
          style={{ filter: houseTint }}
        />

        {/* ONE Clean Minimal Subject SVG Icon Integrated on the House Roof */}
        {variant === "biology" && (
          <g transform="translate(725, 690)" filter={`url(#drop-${variant})`}>
            <circle cx="38" cy="38" r="34" fill="#ecfdf5" stroke="#15803d" strokeWidth="3.5" />
            <path
              d="M38 58 V30 M38 34 C38 20 50 14 60 14 C60 26 50 34 38 34 Z M38 42 C38 28 26 22 16 22 C16 34 26 42 38 42 Z"
              fill="#4ade80"
              stroke="#14532d"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        )}

        {variant === "maths" && (
          <g transform="translate(710, 692)" filter={`url(#drop-${variant})`}>
            <rect
              x="0"
              y="0"
              width="116"
              height="52"
              rx="16"
              fill="#fff7ed"
              stroke="#c2410c"
              strokeWidth="3.5"
            />
            {/* Plus (+) */}
            <path
              d="M28 16 V36 M18 26 H38"
              stroke="#ea580c"
              strokeWidth="5"
              strokeLinecap="round"
            />
            {/* Minus (−) */}
            <path
              d="M52 26 H68"
              stroke="#2563eb"
              strokeWidth="5"
              strokeLinecap="round"
            />
            {/* Multiply (×) */}
            <path
              d="M84 18 L100 34 M100 18 L84 34"
              stroke="#16a34a"
              strokeWidth="5"
              strokeLinecap="round"
            />
          </g>
        )}

        {variant === "english" && (
          <g transform="translate(712, 692)" filter={`url(#drop-${variant})`}>
            <rect
              x="0"
              y="0"
              width="112"
              height="52"
              rx="16"
              fill="#fdf2f8"
              stroke="#9d174d"
              strokeWidth="3.5"
            />
            <text
              x="16"
              y="40"
              fontFamily="Georgia, serif"
              fontSize="40"
              fontWeight="900"
              fill="#be185d"
            >
              “ ”
            </text>
            <text
              x="68"
              y="38"
              fontFamily="'DM Sans', sans-serif"
              fontSize="30"
              fontWeight="800"
              fill="#1d4ed8"
            >
              ?!
            </text>
          </g>
        )}

        {variant === "history" && (
          <g transform="translate(725, 690)" filter={`url(#drop-${variant})`}>
            <circle cx="38" cy="38" r="34" fill="#fffbeb" stroke="#92400e" strokeWidth="3.5" />
            <polygon
              points="38,12 44,32 64,38 44,44 38,64 32,44 12,38 32,32"
              fill="#f59e0b"
              stroke="#78350f"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <circle cx="38" cy="38" r="5" fill="#fffbeb" stroke="#78350f" strokeWidth="2.5" />
          </g>
        )}
      </g>
    </svg>
  );
}

/**
 * Compact thematic motif badge to display above or alongside each Subject House card
 * (Addition/math symbols for Maths, Plant sprout for Biology, Punctuation for English, Compass/Scroll for History)
 */
export function FigmaSubjectMotifBadge({
  subjectId,
}: {
  subjectId: string;
}) {
  const variant: HouseVariant =
    subjectId === "maths" || subjectId === "mathematics"
      ? "maths"
      : subjectId === "english"
        ? "english"
        : subjectId === "history" || subjectId === "social-science"
          ? "history"
          : "biology";

  if (variant === "maths") {
    return (
      <span
        title="Maths House: Addition, Operations & Geometry"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          padding: "5px 11px",
          borderRadius: 10,
          backgroundColor: "#fff7ed",
          border: "1.5px solid #fdba74",
          color: "#9a3412",
          fontSize: 13,
          fontWeight: 800,
          letterSpacing: "0.06em",
          boxShadow: "0 2px 8px rgba(154, 52, 18, 0.08)",
        }}
      >
        <span style={{ color: "#ea580c", fontSize: 15 }}>+</span>
        <span style={{ color: "#2563eb", fontSize: 15 }}>−</span>
        <span style={{ color: "#16a34a", fontSize: 14 }}>×</span>
        <span style={{ color: "#9333ea", fontSize: 15 }}>÷</span>
      </span>
    );
  }

  if (variant === "english") {
    return (
      <span
        title="English House: Punctuation, Grammar & Stories"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 5,
          padding: "5px 11px",
          borderRadius: 10,
          backgroundColor: "#fdf2f8",
          border: "1.5px solid #f9a8d4",
          color: "#9d174d",
          fontSize: 13,
          fontWeight: 800,
          boxShadow: "0 2px 8px rgba(157, 23, 77, 0.08)",
        }}
      >
        <span style={{ fontFamily: "Georgia, serif", fontSize: 15 }}>“ ”</span>
        <span style={{ color: "#0d0e11" }}>!</span>
        <span style={{ color: "#1d4ed8" }}>?</span>
        <span style={{ color: "#be185d" }}>;</span>
      </span>
    );
  }

  if (variant === "history") {
    return (
      <span
        title="History House: Heritage, Scrolls & Directions"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 5,
          padding: "5px 11px",
          borderRadius: 10,
          backgroundColor: "#fffbeb",
          border: "1.5px solid #fcd34d",
          color: "#92400e",
          fontSize: 12,
          fontWeight: 800,
          boxShadow: "0 2px 8px rgba(146, 64, 14, 0.08)",
        }}
      >
        <span>📜</span>
        <span>🧭</span>
        <span>🏛️</span>
      </span>
    );
  }

  // Biology (Plant / Sprout / Leaf SVG motif)
  return (
    <span
      title="Biology House: Living Plants, Leaves & Cells"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        padding: "5px 11px",
        borderRadius: 10,
        backgroundColor: "#ecfdf5",
        border: "1.5px solid #86efac",
        color: "#14532d",
        fontSize: 12,
        fontWeight: 800,
        boxShadow: "0 2px 8px rgba(20, 83, 45, 0.08)",
      }}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 21V11M12 11C12 7 15.5 4 20 4C20 8.5 17 11 12 11ZM12 14C12 10 8.5 7 4 7C4 11.5 7 14 12 14Z"
          stroke="#15803d"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="#4ade80"
        />
      </svg>
      <span>🌱 🌿</span>
    </span>
  );
}

/**
 * Articulated SVG Indian Neighbourhood Resident Character
 * Used in Stage 3 (Aunties chatting, Uncle watering plants, Running child, Waving neighbour)
 * and Stage 7 (Interactive Learner Avatar hopping across the Subject House Hopscotch Court)
 */
export function StreetResidentSvg({
  id,
  className = "",
  x = 0,
  y = 0,
  scale = 1.25,
  flipped = false,
  kind = "aunty",
  outfitColor = "#2b9d8f",
  sareePalluColor = "#f7c948",
  pantsColor = "#2c3e50",
  skinColor = "#c98a5b",
  handProp,
}: {
  id?: string;
  className?: string;
  x?: number;
  y?: number;
  scale?: number;
  flipped?: boolean;
  kind?: "aunty" | "uncle" | "child";
  outfitColor?: string;
  sareePalluColor?: string;
  pantsColor?: string;
  skinColor?: string;
  handProp?: React.ReactNode;
}) {
  return (
    <g
      id={id}
      className={className}
      style={
        x !== 0 || y !== 0
          ? { transform: `translate(${x}px, ${y}px)` }
          : undefined
      }
    >
      {/* Ground Shadow */}
      <ellipse rx={11 * scale} ry={4 * scale} fill="rgba(15, 16, 20, 0.22)" />

      <g
        className="ls-char-flip"
        style={flipped ? { transform: "scaleX(-1)" } : undefined}
      >
        <g className="ls-char-body">
          <g transform={`scale(${scale})`}>
            {/* Left & Right Articulated Legs */}
            <g className="ls-char-leg-l">
              <rect
                x="-6"
                y="-12"
                width="5"
                height="12"
                rx="2"
                fill={kind === "aunty" ? outfitColor : pantsColor}
              />
            </g>
            <g className="ls-char-leg-r">
              <rect
                x="1"
                y="-12"
                width="5"
                height="12"
                rx="2"
                fill={kind === "aunty" ? outfitColor : pantsColor}
              />
            </g>

            {/* Torso / Traditional Saree or Kurta */}
            {kind === "aunty" ? (
              <>
                <path
                  d="M-9 -11 L9 -11 L7 -33 L-7 -33 Z"
                  fill={outfitColor}
                />
                <path
                  d="M-7 -33 L3 -11 L7 -11 L7 -33 Z"
                  fill={sareePalluColor}
                  opacity="0.82"
                />
              </>
            ) : (
              <rect
                x="-7"
                y="-33"
                width="14"
                height="22"
                rx="4"
                fill={outfitColor}
              />
            )}

            {/* Left & Right Articulated Arms */}
            <g className="ls-char-arm-l">
              <rect
                x="-11"
                y="-33"
                width="4"
                height="15"
                rx="2"
                fill={outfitColor}
              />
              <circle cx="-9" cy="-17" r="2.3" fill={skinColor} />
            </g>
            <g className="ls-char-arm-r">
              <rect
                x="7"
                y="-33"
                width="4"
                height="15"
                rx="2"
                fill={outfitColor}
              />
              <circle cx="9" cy="-17" r="2.3" fill={skinColor} />
              {handProp}
            </g>

            {/* Articulated Head */}
            <g className="ls-char-head">
              <circle cy="-40" r="6.5" fill={skinColor} />
              {kind === "aunty" ? (
                <>
                  <path
                    d="M-6.5 -40 a6.5 6.5 0 0 1 13 0 Z"
                    fill="#2b1a14"
                  />
                  {/* Hair Bun & Red Bindi */}
                  <circle cy="-48" r="3.6" fill="#2b1a14" />
                  <circle cy="-41.8" r="1.1" fill="#c0222b" />
                </>
              ) : kind === "uncle" ? (
                <>
                  <path
                    d="M-6.5 -40 a6.5 6.5 0 0 1 13 0 Z"
                    fill="#d8d8d8"
                  />
                  {/* Moustache */}
                  <path
                    d="M-3.8 -36.8 Q0 -35 3.8 -36.8"
                    stroke="#333333"
                    strokeWidth="1.3"
                    fill="none"
                  />
                </>
              ) : (
                <path
                  d="M-6.5 -40 a6.5 6.5 0 0 1 13 0 Z"
                  fill="#2b1a14"
                />
              )}
              <circle cx="-2.3" cy="-39.5" r="0.9" fill="#222222" />
              <circle cx="2.3" cy="-39.5" r="0.9" fill="#222222" />
            </g>
          </g>
        </g>
      </g>
    </g>
  );
}

/**
 * Full isometric Learning Street scene (3 houses + kites + Snake & Ladder + Checkers + Hopscotch + School Bus)
 * Stage 2, 3 & 4: Enriched with Living Neighbourhood Environmental Animations,
 * Ambient Human Residents, and the 9-Step Saboothree / Hopscotch Sequence
 */
export function FigmaStreetScene({
  className = "",
  style,
  viewBox = "55 55 1090 1560",
}: {
  className?: string;
  style?: React.CSSProperties;
  viewBox?: string;
}) {
  const [paused, setPaused] = React.useState(false);
  const [residentGreeting, setResidentGreeting] = React.useState<{
    x: number;
    y: number;
    text: string;
  } | null>(null);
  const hopKidRef = React.useRef<SVGGElement | null>(null);
  const hopStoneRef = React.useRef<SVGGElement | null>(null);
  const greetingTimerRef = React.useRef<number | null>(null);

  const triggerResidentInteraction = (x: number, y: number, text: string) => {
    setResidentGreeting({ x, y, text });
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("ls-ambient-cue", { detail: { cue: "wave" } })
      );
      if (greetingTimerRef.current) {
        window.clearTimeout(greetingTimerRef.current);
      }
      greetingTimerRef.current = window.setTimeout(() => {
        setResidentGreeting(null);
      }, 2800);
    }
  };

  React.useEffect(() => {
    const onVis = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  // STAGE 4: Continuous 9-Step Saboothree / Hopscotch Ambient Sequence
  // Aligned to the isometric chalk hopscotch court at (550..695, 1215..1300)
  React.useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let stoneAnim: Animation | null = null;

    // Isometric coordinates of the 7 hopscotch squares along the 30° court axis
    const REST_POS: [number, number] = [516, 1196];
    const START_POS: [number, number] = [548, 1214];
    const SQUARES: [number, number][] = [
      [572, 1228], // Square 1
      [594, 1241], // Square 2
      [616, 1254], // Square 3 (Stone target!)
      [642, 1269], // Square 4/5
      [666, 1283], // Square 6
      [690, 1297], // Square 7 (Turnaround apex)
    ];

    const sleep = (ms: number) =>
      new Promise<void>((resolve) => {
        const id = window.setTimeout(resolve, ms);
        if (cancelled) window.clearTimeout(id);
      });

    const emitCue = (cue: "stone" | "chime" | "hop") => {
      if (typeof window !== "undefined" && !document.hidden) {
        window.dispatchEvent(
          new CustomEvent("ls-ambient-cue", { detail: { cue } })
        );
      }
    };

    let currentPos: [number, number] = [...REST_POS];

    const moveKid = (
      target: [number, number],
      durationMs: number,
      mode: "idle" | "walk" | "hop"
    ) => {
      const kid = hopKidRef.current;
      if (!kid || cancelled) return sleep(durationMs);
      kid.style.setProperty("--ls-hop-dur", `${durationMs}ms`);
      kid.style.transform = `translate(${target[0]}px, ${target[1]}px)`;
      currentPos = [...target];
      kid.classList.toggle("is-walking", mode === "walk");
      kid.classList.toggle("is-one-foot", mode === "hop");
      return sleep(durationMs);
    };

    const setFacing = (dir: 1 | -1) => {
      const flipEl = hopKidRef.current?.querySelector(
        ".ls-char-flip"
      ) as SVGGElement | null;
      if (flipEl) {
        flipEl.style.transform = `scaleX(${dir})`;
      }
    };

    const hopToSquare = (sqIdx: number, durationMs = 430) => {
      const bodyEl = hopKidRef.current?.querySelector(
        ".ls-char-body"
      ) as SVGGElement | null;
      if (bodyEl && bodyEl.animate) {
        bodyEl.animate(
          [
            { transform: "translateY(0px)" },
            { transform: "translateY(-15px)" },
            { transform: "translateY(0px)" },
          ],
          { duration: durationMs, easing: "ease-out" }
        );
      }
      emitCue("hop");
      return moveKid(SQUARES[sqIdx], durationMs, "hop");
    };

    async function runHopscotchSequence() {
      const kid = hopKidRef.current;
      const stone = hopStoneRef.current;
      if (!kid || !stone || cancelled) return;

      if (stoneAnim) stoneAnim.cancel();
      // Face down-right along the 30° hopscotch grid
      setFacing(-1);

      // 1. Child approaches the hopscotch grid
      await moveKid(START_POS, 1250, "walk");
      if (cancelled) return;
      await moveKid(START_POS, 1, "idle");
      await sleep(320);

      // 2 & 3. Child throws a small stone -> Stone lands in Square 3 (index 2)
      const armR = kid.querySelector(".ls-char-arm-r") as SVGGElement | null;
      if (armR && armR.animate) {
        armR.animate(
          [
            { transform: "rotate(0deg)" },
            { transform: "rotate(-118deg)" },
            { transform: "rotate(0deg)" },
          ],
          { duration: 520, easing: "ease-in-out" }
        );
      }

      const handOrigin: [number, number] = [
        currentPos[0] + 10,
        currentPos[1] - 26,
      ];
      const stoneTarget = SQUARES[2]; // Square 3
      if (stone.animate) {
        stoneAnim = stone.animate(
          [
            {
              transform: `translate(${handOrigin[0]}px, ${handOrigin[1]}px)`,
              opacity: 1,
            },
            {
              transform: `translate(${(handOrigin[0] + stoneTarget[0]) / 2}px, ${
                Math.min(handOrigin[1], stoneTarget[1]) - 36
              }px)`,
              opacity: 1,
            },
            {
              transform: `translate(${stoneTarget[0]}px, ${stoneTarget[1]}px)`,
              opacity: 1,
            },
          ],
          { duration: 640, fill: "forwards", easing: "ease-in" }
        );
      }
      await sleep(640);
      if (cancelled) return;
      emitCue("stone");
      await sleep(380);

      // 4 & 5. Child hops on one foot: Sq 1 -> Sq 2 -> SKIPS Sq 3 (stone!) -> Sq 4/5 -> Sq 6 -> Sq 7
      await hopToSquare(0, 420);
      await hopToSquare(1, 420);
      await hopToSquare(3, 680); // Long hop skipping Square 3!
      await hopToSquare(4, 420);
      await hopToSquare(5, 420);
      if (cancelled) return;

      // 6. Child turns around at the apex of the court
      await moveKid(SQUARES[5], 1, "idle");
      await sleep(280);
      setFacing(1); // Turn to face up-left back toward start
      await sleep(360);

      // 7. Child returns through the grid to Square 4 (just before the stone in Square 3)
      await hopToSquare(4, 420);
      await hopToSquare(3, 420);
      if (cancelled) return;

      // 8. Child bends down and picks up the stone from Square 3
      const bodyEl = kid.querySelector(".ls-char-body") as SVGGElement | null;
      if (bodyEl && bodyEl.animate) {
        bodyEl.animate(
          [
            { transform: "scaleY(1)" },
            { transform: "scaleY(0.78) translateY(8px)" },
            { transform: "scaleY(1)" },
          ],
          { duration: 680, easing: "ease-in-out" }
        );
      }
      await sleep(340);
      if (stone.animate) {
        stoneAnim = stone.animate(
          [
            {
              transform: `translate(${stoneTarget[0]}px, ${stoneTarget[1]}px)`,
              opacity: 1,
            },
            {
              transform: `translate(${currentPos[0] - 8}px, ${
                currentPos[1] - 22
              }px)`,
              opacity: 0,
            },
          ],
          { duration: 340, fill: "forwards" }
        );
      }
      await sleep(420);
      if (cancelled) return;

      // Hop through Square 3 -> Square 2 -> Square 1 -> Back to start
      await hopToSquare(2, 420);
      await hopToSquare(1, 420);
      await hopToSquare(0, 420);
      await moveKid(START_POS, 460, "walk");
      if (cancelled) return;

      // 9. Child celebrates!
      setFacing(-1);
      if (armR && armR.animate) {
        armR.animate(
          [
            { transform: "rotate(0deg)" },
            { transform: "rotate(-162deg)" },
            { transform: "rotate(0deg)" },
          ],
          { duration: 880, easing: "ease-in-out" }
        );
      }
      if (bodyEl && bodyEl.animate) {
        bodyEl.animate(
          [
            { transform: "translateY(0px)" },
            { transform: "translateY(-16px)" },
            { transform: "translateY(0px)" },
            { transform: "translateY(-14px)" },
            { transform: "translateY(0px)" },
          ],
          { duration: 880, easing: "ease-out" }
        );
      }
      emitCue("chime");
      await sleep(980);
      if (cancelled) return;

      // Return to rest spot beside the court
      await moveKid(REST_POS, 850, "walk");
      await moveKid(REST_POS, 1, "idle");
    }

    moveKid(REST_POS, 0, "idle");

    (async () => {
      await sleep(1800);
      while (!cancelled) {
        if (document.hidden) {
          await sleep(1000);
          continue;
        }
        await runHopscotchSequence();
        await sleep(6500 + Math.random() * 5500);
      }
    })();

    return () => {
      cancelled = true;
      if (stoneAnim) stoneAnim.cancel();
    };
  }, []);

  return (
    <svg
      viewBox={viewBox}
      className={`ls-living-svg ${paused ? "ls-scene-paused" : ""} ${className}`}
      style={{ width: "100%", height: "100%", display: "block", ...style }}
      aria-label="Learning Street living isometric Indian neighbourhood"
    >
      <defs>
        <radialGradient id="ls-win-warm" cx="50%" cy="50%" r="65%">
          <stop offset="0%" stopColor="#fff3b0" stopOpacity="0.95" />
          <stop offset="65%" stopColor="#ffd166" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#f4a261" stopOpacity="0.1" />
        </radialGradient>
        <radialGradient id="ls-lamp-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffe57f" stopOpacity="0.9" />
          <stop offset="60%" stopColor="#ffd166" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#ffd166" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* LAYER 1: Original Isometric Learning Street Base Artwork */}
      <image
        href="/figma/assets/ai-screen-img-0.png"
        width="1200"
        height="1697"
      />

      {/* =================================================================
          LAYER 2 (STAGE 2): ENVIRONMENTAL ANIMATIONS
          ================================================================= */}

      {/* 2A. Drifting Sky Clouds */}
      <g className="ls-env-cloud" style={{ animationDelay: "-18s" }} opacity="0.78">
        <ellipse cx="140" cy="115" rx="68" ry="20" fill="#ffffff" />
        <ellipse cx="172" cy="102" rx="42" ry="18" fill="#ffffff" />
        <ellipse cx="110" cy="120" rx="36" ry="14" fill="#ffffff" />
      </g>
      <g
        className="ls-env-cloud ls-env-cloud-slow"
        style={{ animationDelay: "-75s" }}
        opacity="0.68"
      >
        <ellipse cx="220" cy="195" rx="82" ry="22" fill="#ffffff" />
        <ellipse cx="258" cy="180" rx="48" ry="20" fill="#ffffff" />
      </g>
      <g
        className="ls-env-cloud ls-env-cloud-fast"
        style={{ animationDelay: "-42s" }}
        opacity="0.72"
      >
        <ellipse cx="90" cy="270" rx="54" ry="15" fill="#ffffff" />
        <ellipse cx="118" cy="260" rx="32" ry="14" fill="#ffffff" />
      </g>

      {/* 2B. Swaying Tree Canopies & Rustling Potted Plants */}
      {/* Top-Left Neem/Banyan Tree Foliage Overlay (x: 215..365, y: 265..430) */}
      <g className="ls-env-tree" style={{ animationDelay: "-0.8s" }}>
        <circle cx="285" cy="335" r="46" fill="#7cb342" opacity="0.38" />
        <circle cx="248" cy="360" r="34" fill="#8bc34a" opacity="0.42" />
        <circle cx="322" cy="355" r="36" fill="#689f38" opacity="0.35" />
        <circle cx="275" cy="302" r="28" fill="#9ccc65" opacity="0.45" />
      </g>

      {/* Bottom-Right Courtyard Mango Tree Foliage Overlay (x: 885..1065, y: 720..955) */}
      <g
        className="ls-env-tree"
        style={{ animationDuration: "6.4s", animationDelay: "-2.6s" }}
      >
        <circle cx="968" cy="815" r="56" fill="#689f38" opacity="0.36" />
        <circle cx="922" cy="785" r="40" fill="#8bc34a" opacity="0.4" />
        <circle cx="1012" cy="842" r="44" fill="#7cb342" opacity="0.38" />
        <circle cx="955" cy="755" r="34" fill="#9ccc65" opacity="0.44" />
      </g>

      {/* Swaying Potted Plants Outside Shopfronts & Doorways */}
      <g className="ls-env-plant" style={{ animationDelay: "-0.4s" }}>
        <ellipse cx="718" cy="1084" rx="14" ry="9" fill="#43a047" opacity="0.7" />
        <path
          d="M718 1092 Q708 1074 700 1078 M718 1092 Q728 1072 735 1077 M718 1092 Q718 1070 718 1066"
          stroke="#2e7d32"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
      </g>
      <g
        className="ls-env-plant"
        style={{ animationDuration: "4.5s", animationDelay: "-1.9s" }}
      >
        <path
          d="M452 936 Q442 918 435 922 M452 936 Q462 918 469 922 M452 936 Q452 914 452 910"
          stroke="#388e3c"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
      </g>

      {/* 2C. Glowing Isometric Windows, Rotating Ceiling Fan & Breeze Curtains */}
      {/* Top House (CHIM COIN) Left & Right Upper Windows */}
      <polygon
        points="383,296 410,312 410,352 383,336"
        fill="url(#ls-win-warm)"
        className="ls-env-window"
        style={{ animationDelay: "-1.5s" }}
      />
      <polygon
        points="436,327 464,343 464,383 436,367"
        fill="url(#ls-win-warm)"
        className="ls-env-window"
        style={{ animationDelay: "-6.2s" }}
      />
      <polygon
        points="584,328 625,305 625,350 584,373"
        fill="url(#ls-win-warm)"
        className="ls-env-window"
        style={{ animationDelay: "-3.8s" }}
      />
      {/* Fluttering Curtain in Top House Window */}
      <polygon
        points="437,328 447,334 445,372 436,367"
        fill="#f48fb1"
        opacity="0.72"
        className="ls-env-curtain"
        style={{ animationDelay: "-0.9s" }}
      />

      {/* Middle House (IKSHA STORE) Upper Windows + Rotating Ceiling Fan + Curtains */}
      <polygon
        points="270,655 304,675 304,728 270,708"
        fill="url(#ls-win-warm)"
        className="ls-env-window"
        style={{ animationDuration: "15s", animationDelay: "-4.1s" }}
      />
      <polygon
        points="350,702 384,722 384,775 350,755"
        fill="url(#ls-win-warm)"
        className="ls-env-window"
        style={{ animationDuration: "12s", animationDelay: "-8.4s" }}
      />
      {/* Rotating Ceiling Fan Inside Middle House Window */}
      <g className="ls-env-fan" opacity="0.45">
        <line x1="358" y1="736" x2="376" y2="736" stroke="#5d4037" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="367" y1="727" x2="367" y2="745" stroke="#5d4037" strokeWidth="2.5" strokeLinecap="round" />
      </g>
      <polygon
        points="351,703 361,709 359,758 350,753"
        fill="#ffab91"
        opacity="0.76"
        className="ls-env-curtain"
        style={{ animationDelay: "-2.1s" }}
      />

      {/* Bottom House (ALAMAN) Upper Windows & Curtains */}
      <polygon
        points="655,890 692,912 692,962 655,940"
        fill="url(#ls-win-warm)"
        className="ls-env-window"
        style={{ animationDuration: "14s", animationDelay: "-2.3s" }}
      />
      <polygon
        points="734,908 762,892 762,934 734,950"
        fill="url(#ls-win-warm)"
        className="ls-env-window"
        style={{ animationDuration: "16s", animationDelay: "-9.7s" }}
      />
      <polygon
        points="656,891 667,897 665,944 655,939"
        fill="#f48fb1"
        opacity="0.78"
        className="ls-env-curtain"
        style={{ animationDelay: "-1.4s" }}
      />

      {/* Streetlamp Warm Evening Halos */}
      <circle
        cx="808"
        cy="238"
        r="24"
        fill="url(#ls-lamp-halo)"
        className="ls-env-lamp"
      />
      <circle
        cx="134"
        cy="610"
        r="24"
        fill="url(#ls-lamp-halo)"
        className="ls-env-lamp"
        style={{ animationDelay: "-2.3s" }}
      />

      {/* 2D. Rising Chai & Street Food Vendor Steam Wisps */}
      {/* Tea/Snack stall under right mango tree (x: 982, y: 905) */}
      {[0, 1.4, 2.8].map((delay, i) => (
        <circle
          key={`steam-a-${i}`}
          cx={982 + i * 3}
          cy={905}
          r="6"
          fill="#ffffff"
          className="ls-env-steam"
          style={{ animationDelay: `-${delay}s` }}
        />
      ))}
      {/* Bottom-left umbrella street vendor cart (x: 268, y: 1405) */}
      {[0.5, 2.0, 3.3].map((delay, i) => (
        <circle
          key={`steam-b-${i}`}
          cx={268 + i * 3}
          cy={1405}
          r="5.5"
          fill="#ffffff"
          className="ls-env-steam"
          style={{ animationDelay: `-${delay}s` }}
        />
      ))}

      {/* 2E. Flocking Birds Gliding Across the Neighbourhood Sky */}
      {[
        { delay: 0, yOffset: 110, dur: "30s" },
        { delay: 11, yOffset: 165, dur: "36s" },
        { delay: 21, yOffset: 85, dur: "33s" },
      ].map((b, idx) => (
        <g
          key={`bird-${idx}`}
          className="ls-env-bird"
          style={{
            animationDelay: `-${b.delay}s`,
            animationDuration: b.dur,
          }}
        >
          <g transform={`translate(0, ${b.yOffset})`}>
            <path
              d="M0 0 Q 7 -9 14 0 Q 21 -9 28 0"
              stroke="#3a2418"
              strokeWidth="2.4"
              strokeLinecap="round"
              fill="none"
              className="ls-env-bird-wing"
            />
            <path
              d="M24 12 Q 30 4 36 12 Q 42 4 48 12"
              stroke="#3a2418"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
              className="ls-env-bird-wing"
              style={{ animationDelay: "-0.22s" }}
            />
          </g>
        </g>
      ))}

      {/* =================================================================
          LAYER 3 (STAGE 3): AMBIENT NEIGHBOURHOOD RESIDENTS
          (Two Aunties Chatting, Uncle Watering Plants, Child Running,
           Passing Bicycle Rider, and Waving Doorway Neighbour)
          ================================================================= */}

      {/* 3A. Two Aunties Chatting Outside the Veranda (x: 495..538, y: 525..538) */}
      <g
        style={{ cursor: "pointer" }}
        onClick={() =>
          triggerResidentInteraction(
            515,
            458,
            "Namaste beta! Going to the Maths or Biology House?"
          )
        }
      >
        <StreetResidentSvg
          id="ls-aunty-chat-1"
          className="ls-char-talk"
          x={495}
          y={525}
          scale={1.32}
          kind="aunty"
          outfitColor="#2b9d8f"
          sareePalluColor="#f7c948"
        />
        <StreetResidentSvg
          id="ls-aunty-chat-2"
          className="ls-char-talk ls-char-b"
          x={534}
          y={536}
          scale={1.32}
          flipped
          kind="aunty"
          outfitColor="#8e44ad"
          sareePalluColor="#f7c948"
        />
      </g>

      {/* 3B. Uncle Watering Potted Plants Outside Lower House Doorstep (x: 682, y: 1094) */}
      <g className="ls-water-drops">
        {[0, 0.2, 0.4].map((d, i) => (
          <circle
            key={`water-drop-${i}`}
            cx={718 + i * 3}
            cy={1064}
            r="2.2"
            fill="#4fc3f7"
            style={{ animationDelay: `-${d}s` }}
          />
        ))}
      </g>
      <g
        style={{ cursor: "pointer" }}
        onClick={() =>
          triggerResidentInteraction(
            682,
            1026,
            "Watering the roots! Every strong concept starts at the roots."
          )
        }
      >
        <StreetResidentSvg
          id="ls-uncle-watering"
          className="ls-char-water"
          x={682}
          y={1094}
          scale={1.32}
          kind="uncle"
          outfitColor="#fff8e7"
          pantsColor="#d7ccc8"
          handProp={
            <>
              <rect
                x="7"
                y="-20"
                width="9"
                height="7"
                rx="1.5"
                fill="#4db6ac"
              />
              <path
                d="M16 -17 L22 -22"
                stroke="#4db6ac"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </>
          }
        />
      </g>

      {/* 3C. Child Running Along the 30° Street Pathway (Between Houses & Courtyard) */}
      <StreetResidentSvg
        id="ls-child-runner"
        className="ls-char-run ls-street-runner"
        scale={1.12}
        kind="child"
        outfitColor="#f2b705"
        pantsColor="#2c5aa0"
      />

      {/* 3D. Passing Bicycle Rider Along the 30° Lower Avenue + Waving Doorway Neighbour */}
      <g
        style={{ cursor: "pointer" }}
        onClick={() =>
          triggerResidentInteraction(
            634,
            386,
            "All the best with your street revision today!"
          )
        }
      >
        <StreetResidentSvg
          id="ls-neighbour-waving"
          className="ls-char-wave"
          x={634}
          y={452}
          scale={1.25}
          kind="aunty"
          outfitColor="#d84315"
          sareePalluColor="#ffe082"
        />
      </g>

      <g className="ls-street-bicycle">
        <g transform="scale(1.22) scaleX(-1)">
          <ellipse cx="0" cy="0" rx="18" ry="4.5" fill="rgba(15,16,20,0.2)" />
          {/* Rear & Front Spoked Wheels */}
          <g className="ls-bike-wheel">
            <circle
              cx="-13"
              cy="-8"
              r="8"
              fill="none"
              stroke="#2b2b2b"
              strokeWidth="2"
            />
            <path d="M-21 -8 H-5 M-13 -16 V0" stroke="#2b2b2b" strokeWidth="1.2" />
          </g>
          <g className="ls-bike-wheel">
            <circle
              cx="13"
              cy="-8"
              r="8"
              fill="none"
              stroke="#2b2b2b"
              strokeWidth="2"
            />
            <path d="M5 -8 H21 M13 -16 V0" stroke="#2b2b2b" strokeWidth="1.2" />
          </g>
          {/* Bicycle Frame */}
          <path
            d="M-13 -8 L-3 -20 L10 -20 L13 -8 M-3 -20 L0 -8 L-13 -8 M10 -20 L8 -26"
            stroke="#c0392b"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          {/* Cyclist */}
          <rect x="-6" y="-38" width="10" height="17" rx="4" fill="#2c5aa0" />
          <circle cx="-1" cy="-43" r="5.5" fill="#c98a5b" />
          <path d="M-6 -44 a5.5 5.5 0 0 1 11 0 Z" fill="#222222" />
        </g>
      </g>

      {/* =================================================================
          LAYER 4 (STAGE 4): ACTUAL SABOOTHREE / HOPSCOTCH 9-STEP SEQUENCE
          (Aligned directly onto the isometric chalk hopscotch grid)
          ================================================================= */}
      <g
        ref={hopStoneRef}
        className="ls-hop-stone"
        style={{ opacity: 0, transform: "translate(616px, 1254px)" }}
      >
        <ellipse rx="5" ry="3.4" fill="#374151" stroke="#ffffff" strokeWidth="1" />
      </g>

      <g
        ref={hopKidRef}
        className="ls-hop-kid"
        style={{ transform: "translate(516px, 1196px)" }}
      >
        <StreetResidentSvg
          id="ls-hopscotch-child"
          scale={1.08}
          flipped
          kind="child"
          outfitColor="#e85d8a"
          pantsColor="#2c3e50"
        />
      </g>

      {/* =================================================================
          LAYER 5 (STAGE 6): AI AUNTY CAFÉ CORNER PRESENCE & RESIDENT SPEECH BUBBLES
          (Right at the street café tables: x: 865, y: 1125)
          ================================================================= */}
      {/* Warm Chai Steam Rising from AI Aunty's Café Tables */}
      {[0.2, 1.8].map((delay, idx) => (
        <circle
          key={`cafe-steam-${idx}`}
          cx={815 + idx * 125}
          cy={1135}
          r="4.5"
          fill="#ffffff"
          className="ls-env-steam"
          style={{ animationDelay: `-${delay}s` }}
        />
      ))}

      {/* Subtle Welcoming Ring Around AI Aunty at Her Street Café Corner (x: 868, y: 1138) */}
      <ellipse
        cx="868"
        cy="1158"
        rx="34"
        ry="14"
        fill="none"
        stroke="#f48fb1"
        strokeWidth="3"
        strokeDasharray="6 4"
        className="ls-env-lamp"
      />

      {/* Contextual Resident Speech Bubble When a Neighbour Is Tapped */}
      {residentGreeting && (
        <g
          transform={`translate(${residentGreeting.x}, ${residentGreeting.y})`}
          style={{ pointerEvents: "none" }}
        >
          <rect
            x="-155"
            y="-34"
            width="310"
            height="32"
            rx="16"
            fill="#0f1014"
            stroke="#ffffff"
            strokeWidth="2"
          />
          <polygon points="-6,-2 6,-2 0,7" fill="#0f1014" />
          <text
            x="0"
            y="-14"
            textAnchor="middle"
            fill="#ffffff"
            fontFamily="'DM Sans', sans-serif"
            fontSize="13"
            fontWeight="700"
          >
            {residentGreeting.text}
          </text>
        </g>
      )}
    </svg>
  );
}

/**
 * Cropped Snake & Ladder + Kids jumping rope illustration from the Figma street
 */
export function FigmaSnakeLadderArt({
  className = "",
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="585 435 505 320"
      className={className}
      style={{ width: "100%", height: "100%", display: "block", ...style }}
      aria-label="Snake and Ladder street board"
    >
      <image
        href="/figma/assets/ai-screen-img-0.png"
        width="1200"
        height="1697"
      />
    </svg>
  );
}

/**
 * Cropped AI Aunty / Street Cafe tables illustration from the Figma street
 */
export function FigmaAiAuntyArt({
  className = "",
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="700 940 420 290"
      className={`ls-float-slow ${className}`}
      style={{ width: "100%", height: "100%", display: "block", ...style }}
      aria-label="AI Aunty neighborhood table"
    >
      <image
        href="/figma/assets/ai-screen-img-0.png"
        width="1200"
        height="1697"
      />
      {/* Rising Chai Steam at AI Aunty's Café Tables */}
      {[0.1, 1.5].map((delay, idx) => (
        <circle
          key={`aunty-crop-steam-${idx}`}
          cx={815 + idx * 125}
          cy={1135}
          r="5"
          fill="#ffffff"
          className="ls-env-steam"
          style={{ animationDelay: `-${delay}s` }}
        />
      ))}
    </svg>
  );
}

/**
 * Cropped Hopscotch & Checkers street play area
 */
export function FigmaHopscotchArt({
  className = "",
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="75 980 660 365"
      className={className}
      style={{ width: "100%", height: "100%", display: "block", ...style }}
      aria-label="Hopscotch and street games"
    >
      <image
        href="/figma/assets/ai-screen-img-0.png"
        width="1200"
        height="1697"
      />
    </svg>
  );
}

/**
 * Cropped School Bus & Ice Cream Cart from the Figma street
 */
export function FigmaSchoolBusArt({
  className = "",
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="165 1235 910 395"
      className={className}
      style={{ width: "100%", height: "100%", display: "block", ...style }}
      aria-label="School bus and street vendor"
    >
      <image
        href="/figma/assets/ai-screen-img-0.png"
        width="1200"
        height="1697"
      />
    </svg>
  );
}

/**
 * Dedicated Figma visual illustration for each of the 5 Learning Street games
 */
export function FigmaGameArt({
  gameSlug,
  className = "",
  style,
}: {
  gameSlug: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  if (gameSlug === "catch-catch") {
    return (
      <svg
        viewBox="15 15 360 275"
        className={className}
        style={{ width: "100%", height: "100%", display: "block", ...style }}
        aria-label="Catch Catch isometric runners illustration"
      >
        <image
          href="/figma/assets/desktop-19-img-0.png"
          width="626"
          height="469"
        />
      </svg>
    );
  }

  if (gameSlug === "cops-robbers") {
    return (
      <svg
        viewBox="30 25 920 455"
        className={className}
        style={{ width: "100%", height: "100%", display: "block", ...style }}
        aria-label="Cops and Robbers street chase illustration"
      >
        <image
          href="/figma/assets/simon-says-2-img-2.png"
          width="980"
          height="980"
        />
      </svg>
    );
  }

  if (gameSlug === "simon-says") {
    return (
      <svg
        viewBox="45 330 675 315"
        className={className}
        style={{ width: "100%", height: "100%", display: "block", ...style }}
        aria-label="Simon Says street action illustration"
      >
        <image
          href="/figma/assets/simon-says-2-img-1.png"
          width="762"
          height="980"
        />
      </svg>
    );
  }

  if (gameSlug === "king") {
    return (
      <svg
        viewBox="260 285 355 175"
        className={className}
        style={{ width: "100%", height: "100%", display: "block", ...style }}
        aria-label="King street pedestal and champion illustration"
      >
        <image
          href="/figma/assets/desktop-19-img-0.png"
          width="626"
          height="469"
        />
      </svg>
    );
  }

  // hide-seek (default)
  return (
    <svg
      viewBox="140 990 880 510"
      className={className}
      style={{ width: "100%", height: "100%", display: "block", ...style }}
      aria-label="Hide and Seek street hiding spots illustration"
    >
      <image
        href="/figma/assets/ai-screen-img-0.png"
        width="1200"
        height="1697"
      />
    </svg>
  );
}

/**
 * Individual isometric runner sprite cropped from /figma/assets/desktop-19-img-0.png
 */
const RUNNER_VIEWBOXES = [
  "205 15 95 130", // Runner A: sprinting right (orange vest)
  "265 150 95 135", // Runner B: sprinting right (blue hair)
  "85 150 95 135", // Runner C: sprinting left/right stride
  "365 315 85 140", // Runner D: marathon runner
];

export function FigmaRunnerSprite({
  index = 0,
  style,
}: {
  index?: number;
  style?: React.CSSProperties;
}) {
  const vb = RUNNER_VIEWBOXES[index % RUNNER_VIEWBOXES.length];
  return (
    <svg
      viewBox={vb}
      style={{ width: "100%", height: "100%", display: "block", ...style }}
      aria-hidden="true"
    >
      <image
        href="/figma/assets/desktop-19-img-0.png"
        width="626"
        height="469"
      />
    </svg>
  );
}

/**
 * Individual isometric scooter/bike/skateboard suspect sprite cropped from /figma/assets/simon-says-2-img-2.png
 */
const SUSPECT_VIEWBOXES = [
  "525 35 200 220", // Red scooter rider
  "555 265 165 215", // Skateboarder
  "535 500 195 220", // Yellow bicycle rider
  "790 35 160 220", // Kick scooter rider
];

export function FigmaSuspectSprite({
  index = 0,
  style,
}: {
  index?: number;
  style?: React.CSSProperties;
}) {
  const vb = SUSPECT_VIEWBOXES[index % SUSPECT_VIEWBOXES.length];
  return (
    <svg
      viewBox={vb}
      style={{ width: "100%", height: "100%", display: "block", ...style }}
      aria-hidden="true"
    >
      <image
        href="/figma/assets/simon-says-2-img-2.png"
        width="980"
        height="980"
      />
    </svg>
  );
}

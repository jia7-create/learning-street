"use client";

import React from "react";
import { SubjectIcon } from "@/components/StreetIcons";

/**
 * Renders clean cropped illustrations extracted from the Figma files
 * without importing the giant 4680x5880 wireframe canvases or baked-in wireframe text.
 */

export type HouseVariant =
  | "biology"
  | "maths"
  | "english"
  | "history"
  | "physics"
  | "chemistry"
  | "computer-science"
  | "economics";

const HOUSE_ASSET_MAP: Record<HouseVariant, { src: string; alt: string }> = {
  biology: {
    src: "/illustrations/biology-house.svg",
    alt: "Biology House — botanical conservatory and garden lab",
  },
  maths: {
    src: "/illustrations/maths-house.svg",
    alt: "Maths House — geometric workshop with abacus, ruler, and polyhedra",
  },
  english: {
    src: "/illustrations/english-house.svg",
    alt: "English House — neighbourhood library cottage with bookshelves and reading bench",
  },
  history: {
    src: "/illustrations/history-house.svg",
    alt: "History House — sandstone Indian heritage haveli museum with compass and globe",
  },
  physics: {
    src: "/illustrations/maths-house.svg",
    alt: "Physics House — neighbourhood optics, mechanics, and electricity workshop",
  },
  chemistry: {
    src: "/illustrations/biology-house.svg",
    alt: "Chemistry House — neighbourhood reactions and elements courtyard lab",
  },
  "computer-science": {
    src: "/illustrations/english-house.svg",
    alt: "Computer Science House — neighbourhood logic, algorithms, and coding studio",
  },
  economics: {
    src: "/illustrations/history-house.svg",
    alt: "Economics & Geography House — neighbourhood bazaar, maps, and trade haveli",
  },
};

function resolveHouseVariant(subjectId: string): HouseVariant {
  const s = (subjectId || "").toLowerCase();
  if (s === "maths" || s === "mathematics") return "maths";
  if (s === "english") return "english";
  if (s === "history" || s === "social-science") return "history";
  if (s === "physics") return "physics";
  if (s === "chemistry") return "chemistry";
  if (s === "computer-science" || s === "cs") return "computer-science";
  if (s === "economics" || s === "geography") return "economics";
  return "biology";
}

export function FigmaHouseArt({
  subjectId,
  className = "",
  style,
}: {
  subjectId: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const variant = resolveHouseVariant(subjectId);

  const asset = HOUSE_ASSET_MAP[variant];

  return (
    <div
      className={`ls-house-art-wrap ls-house-variant-${variant} ${className}`.trim()}
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        ...style,
      }}
    >
      <img
        src={asset.src}
        alt={asset.alt}
        className="ls-house-art"
        style={{
          width: "100%",
          height: "100%",
          objectFit: "contain",
          display: "block",
        }}
      />

      {/* Whisper-subtle atmospheric signs of life & warm hover window glow */}
      <svg
        viewBox="0 0 240 200"
        aria-hidden="true"
        className="ls-house-life-svg"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          overflow: "visible",
        }}
      >
        {/* Soft warm interior window glow on hover */}
        <g className="ls-house-window-glow">
          <ellipse cx="105" cy="96" rx="18" ry="14" fill="rgba(255, 212, 118, 0.28)" />
          <ellipse cx="142" cy="96" rx="18" ry="14" fill="rgba(255, 212, 118, 0.24)" />
        </g>

        {variant === "biology" && (
          <g>
            {/* Delicate drifting botanical butterfly above the conservatory */}
            <g className="ls-house-drift" style={{ animationDelay: "-1.2s" }}>
              <ellipse cx="158" cy="64" rx="3.1" ry="2.0" fill="#D8B06A" stroke="#3A2A22" strokeWidth="0.85" />
              <ellipse cx="163" cy="63.5" rx="3.1" ry="2.0" fill="#D8B06A" stroke="#3A2A22" strokeWidth="0.85" />
            </g>
          </g>
        )}

        {variant === "maths" && (
          <g>
            {/* Subtle hand-lettered math symbols drifting softly from the workshop */}
            <text className="ls-house-float-a" x="92" y="54" fontSize="9.5" fontWeight="700" fill="#4C7382" opacity="0.82" style={{ animationDelay: "-0.3s" }}>+ π</text>
            <text className="ls-house-float-b" x="150" y="50" fontSize="9" fontWeight="700" fill="#B27A42" opacity="0.82" style={{ animationDelay: "-1.8s" }}>△ ÷</text>
          </g>
        )}

        {variant === "english" && (
          <g>
            {/* Subtle drifting storybook letters & occasional parchment whisper */}
            <text className="ls-house-float-a" x="92" y="54" fontSize="9.5" fontWeight="700" fill="#765238" opacity="0.82" style={{ animationDelay: "-0.8s" }}>A b</text>
            <g className="ls-house-bubble" transform="translate(154, 48)" style={{ animationDelay: "-2.1s" }}>
              <rect x="-15" y="-8.5" width="30" height="14" rx="7" fill="#FBF5E6" stroke="#3A2A22" strokeWidth="1" />
              <text x="0" y="1.5" textAnchor="middle" fontSize="7" fontWeight="800" fill="#5A3E2B">Once…</text>
            </g>
          </g>
        )}

        {variant === "history" && (
          <g>
            {/* Gentle warm diya / courtyard lamp shimmer */}
            <g transform="translate(96, 128)">
              <ellipse className="ls-house-torch" cx="0" cy="0" rx="3.5" ry="4.5" fill="rgba(232, 166, 74, 0.45)" style={{ transformOrigin: "0px 0px", animationDelay: "-1.4s" }} />
            </g>
          </g>
        )}

        {variant === "physics" && (
          <g>
            <text className="ls-house-float-a" x="90" y="54" fontSize="9.5" fontWeight="700" fill="#364E68" opacity="0.85" style={{ animationDelay: "-0.5s" }}>F=ma</text>
            <text className="ls-house-float-b" x="150" y="50" fontSize="9" fontWeight="700" fill="#8C4328" opacity="0.85" style={{ animationDelay: "-1.9s" }}>λ Ω</text>
          </g>
        )}

        {variant === "chemistry" && (
          <g>
            <text className="ls-house-float-a" x="92" y="54" fontSize="9" fontWeight="700" fill="#683F4C" opacity="0.85" style={{ animationDelay: "-0.7s" }}>H₂O</text>
            <circle className="ls-house-float-b" cx="156" cy="52" r="3" fill="rgba(155, 105, 120, 0.55)" style={{ animationDelay: "-1.6s" }} />
          </g>
        )}

        {variant === "computer-science" && (
          <g>
            <text className="ls-house-float-a" x="90" y="54" fontSize="9" fontWeight="800" fill="#2D5250" opacity="0.86" style={{ animationDelay: "-0.4s" }}>{`{ }`}</text>
            <text className="ls-house-float-b" x="150" y="50" fontSize="9" fontWeight="800" fill="#364E68" opacity="0.84" style={{ animationDelay: "-1.7s" }}>01</text>
          </g>
        )}

        {variant === "economics" && (
          <g>
            <text className="ls-house-float-a" x="92" y="54" fontSize="9.5" fontWeight="800" fill="#5D5126" opacity="0.85" style={{ animationDelay: "-0.6s" }}>₹ %</text>
          </g>
        )}
      </svg>
    </div>
  );
}

/**
 * Compact thematic motif badge to display above or alongside each Subject House card
 */
export function FigmaSubjectMotifBadge({
  subjectId,
}: {
  subjectId: string;
}) {
  const variant = resolveHouseVariant(subjectId);

  if (variant === "maths") {
    return (
      <span
        title="Maths House: Addition, Operations & Geometry"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          color: "#8C4328",
          fontSize: 12,
          fontWeight: 700,
          letterSpacing: "0.06em",
        }}
      >
        <SubjectIcon subject="maths" size={14} />
        <span>+ − × ÷</span>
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
          gap: 6,
          color: "#82464A",
          fontSize: 12,
          fontWeight: 700,
          letterSpacing: "0.04em",
        }}
      >
        <SubjectIcon subject="english" size={14} />
        <span>Grammar &amp; Stories</span>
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
          gap: 6,
          color: "#875F1B",
          fontSize: 12,
          fontWeight: 700,
          letterSpacing: "0.04em",
        }}
      >
        <SubjectIcon subject="history" size={14} />
        <span>Heritage</span>
      </span>
    );
  }

  if (variant === "physics") {
    return (
      <span
        title="Physics House: Motion, Optics & Electricity"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          color: "#364E68",
          fontSize: 12,
          fontWeight: 700,
          letterSpacing: "0.04em",
        }}
      >
        <SubjectIcon subject="physics" size={14} />
        <span>Forces &amp; Light</span>
      </span>
    );
  }

  if (variant === "chemistry") {
    return (
      <span
        title="Chemistry House: Matter, Elements & Reactions"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          color: "#683F4C",
          fontSize: 12,
          fontWeight: 700,
          letterSpacing: "0.04em",
        }}
      >
        <SubjectIcon subject="chemistry" size={14} />
        <span>Atoms &amp; Bonds</span>
      </span>
    );
  }

  if (variant === "computer-science") {
    return (
      <span
        title="Computer Science House: Logic, Algorithms & Code"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          color: "#2D5250",
          fontSize: 12,
          fontWeight: 700,
          letterSpacing: "0.04em",
        }}
      >
        <SubjectIcon subject="computer-science" size={14} />
        <span>Logic &amp; Code</span>
      </span>
    );
  }

  if (variant === "economics") {
    return (
      <span
        title="Economics & Geography House: Markets, Resources & Maps"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          color: "#5D5126",
          fontSize: 12,
          fontWeight: 700,
          letterSpacing: "0.04em",
        }}
      >
        <SubjectIcon subject="economics" size={14} />
        <span>Trade &amp; Earth</span>
      </span>
    );
  }

  return (
    <span
      title="Biology House: Living Plants, Leaves & Cells"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        color: "#44623E",
        fontSize: 12,
        fontWeight: 700,
        letterSpacing: "0.04em",
      }}
    >
      <SubjectIcon subject="science" size={14} />
      <span>Botany &amp; Life</span>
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
export type StreetHotspot = {
  id: string;
  href: string;
  label: string;
  sub: string;
  points: string;
  labelX: number;
  labelY: number;
  targetX?: number;
  targetY?: number;
  anchor?: "start" | "middle" | "end";
  accent?: string;
  cue?: string;
};

export function FigmaStreetScene({
  className = "",
  style,
  viewBox = "55 55 1090 1560",
  heroCrop = false,
  hotspots,
  onNavigate,
}: {
  className?: string;
  style?: React.CSSProperties;
  viewBox?: string;
  heroCrop?: boolean;
  hotspots?: StreetHotspot[];
  onNavigate?: (href: string, cue?: string) => void;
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
      preserveAspectRatio="xMidYMid meet"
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

      {/* LAYER 1: Original Isometric Learning Street Base Artwork (transparent over Warm Ivory) */}
      <g className="ls-parallax-houses">
        <image
          href={heroCrop ? "/figma/assets/study-street-hero.png" : "/figma/assets/ai-screen-img-0.png"}
          width="1200"
          height={heroCrop ? "1272" : "1697"}
          style={{ mixBlendMode: "multiply" }}
        />
      </g>

      {/* =================================================================
          LAYER 2 (STAGE 2): ENVIRONMENTAL ANIMATIONS WITH DEPTH PARALLAX
          ================================================================= */}

      {/* 2A. Drifting Sky Clouds (Far Sky Parallax) */}
      <g className="ls-parallax-sky">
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
      </g>

      {/* 2B. Swaying Tree Canopies (Mid-Background Canopy Parallax) */}
      <g className="ls-parallax-trees">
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
      </g>

      {/* Swaying Potted Plants, Windows, Curtains, Streetlamps & Chai Steam (Locked to Houses Layer) */}
      <g className="ls-parallax-houses">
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
      </g>

      {/* 2E. Flocking Birds Gliding Across the Neighbourhood Sky */}
      <g className="ls-parallax-sky">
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
      </g>

      {/* =================================================================
          LAYER 3 (STAGE 3): AMBIENT NEIGHBOURHOOD RESIDENTS (Mid-Foreground Parallax)
          (Two Aunties Chatting, Uncle Watering Plants, Child Running,
           Passing Bicycle Rider, and Waving Doorway Neighbour)
          ================================================================= */}
      <g className="ls-parallax-residents">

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
        <g transform="scale(-1.22, 1.22)">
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
      </g>

      {/* Direct clickable house & AI Aunty illustrations with thin editorial leader lines (aligned 1:1 with Houses layer) */}
      <g className="ls-parallax-houses">
      {hotspots?.map((h) => {
        const anchor = h.anchor || "start";
        const lineStartX =
          anchor === "end" ? h.labelX - 6 : anchor === "start" ? h.labelX + 13 : h.labelX;
        const lineStartY = anchor === "middle" ? h.labelY + 30 : h.labelY + 8;
        return (
          <a
            key={h.id}
            href={h.href}
            className="ls-svg-hotspot"
            aria-label={`${h.label} — ${h.sub}`}
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault();
                onNavigate(h.href, h.cue);
              }
            }}
          >
            <title>{`${h.label} (${h.sub})`}</title>
            <polygon className="ls-svg-hotspot-poly" points={h.points} />
            {h.targetX !== undefined && h.targetY !== undefined && (
              <g style={{ pointerEvents: "none" }}>
                <line
                  x1={lineStartX}
                  y1={lineStartY}
                  x2={h.targetX}
                  y2={h.targetY}
                  stroke="#164B83"
                  strokeOpacity="0.48"
                  strokeWidth="1.6"
                  strokeDasharray="3 3"
                />
                <circle
                  cx={h.targetX}
                  cy={h.targetY}
                  r="4.2"
                  fill={h.accent || "#B98B55"}
                  stroke="#FAF8F2"
                  strokeWidth="1.5"
                />
              </g>
            )}
            <g transform={`translate(${h.labelX} ${h.labelY})`} style={{ pointerEvents: "none" }}>
              {anchor === "start" && (
                <circle cx="0" cy="-7" r="5" fill={h.accent || "#B98B55"} stroke="#252D35" strokeWidth="1.2" />
              )}
              <text
                className="ls-svg-hotspot-title"
                x={anchor === "start" ? 13 : 0}
                y="0"
                textAnchor={anchor}
              >
                {h.label}
              </text>
              <text
                className="ls-svg-hotspot-sub"
                x={anchor === "start" ? 13 : 0}
                y="22"
                textAnchor={anchor}
              >
                {h.sub}
              </text>
            </g>
          </a>
        );
      })}
      </g>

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
      viewBox="560 420 530 345"
      className={className}
      style={{ width: "100%", height: "100%", display: "block", ...style }}
      aria-label="Snake and Ladder street board"
    >
      <image
        href="/figma/assets/ai-screen-img-0.png"
        width="1200"
        height="1697"
        style={{ mixBlendMode: "multiply" }}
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
    <img
      src="/figma/assets/ai-aunty-cutout.png"
      alt="AI Aunty neighborhood table"
      className={`ls-float-slow ${className}`}
      style={{
        width: "100%",
        height: "100%",
        objectFit: "contain",
        display: "block",
        ...style,
      }}
    />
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
        style={{ mixBlendMode: "multiply" }}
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
        style={{ mixBlendMode: "multiply" }}
      />
    </svg>
  );
}

/**
 * Dedicated Figma visual illustration for each of the 5 Learning Street games
 */
const GAME_ASSET_MAP: Record<string, { src: string; alt: string }> = {
  "catch-catch": {
    src: "/illustrations/game-catch-catch.svg",
    alt: "Children playing Catch Catch chasing game on Study Street",
  },
  "cops-robbers": {
    src: "/illustrations/game-cops-and-robbers.svg",
    alt: "Children playing Cops & Robbers around a street corner",
  },
  "simon-says": {
    src: "/illustrations/game-simon-says.svg",
    alt: "Children listening and acting out Simon Says instructions",
  },
  king: {
    src: "/illustrations/game-king.svg",
    alt: "Child stepping along stone path toward the King crown throne",
  },
  "hide-seek": {
    src: "/illustrations/game-hide-and-seek.svg",
    alt: "Children hiding behind trees, walls, and school bus in Hide & Seek",
  },
};

export function FigmaGameArt({
  gameSlug,
  className = "",
  style,
}: {
  gameSlug: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const asset = GAME_ASSET_MAP[gameSlug] || GAME_ASSET_MAP["hide-seek"];
  return (
    <img
      src={asset.src}
      alt={asset.alt}
      className={`ls-game-art ${className}`.trim()}
      style={{
        width: "100%",
        height: "100%",
        objectFit: "contain",
        display: "block",
        ...style,
      }}
    />
  );
}

/**
 * Lineless Image-2 flat-gouache Indian editorial schoolchild runner sprites (zero dark comic outlines).
 */
const RUNNER_LOOKS = [
  { skin: "#C6885E", skinShade: "#B3744C", hair: "#1A1B20", top: "#F4EFE4", dots: true, bottom: "#283558", bag: "#E46C4A", braid: false, skirt: false },
  { skin: "#B67850", skinShade: "#A2653F", hair: "#1A1B20", top: "#E86C4A", dots: false, bottom: "#283558", bag: "#DF9A3E", braid: true, skirt: true },
  { skin: "#CA8E64", skinShade: "#B67A52", hair: "#1A1B20", top: "#283558", dots: false, bottom: "#DF9A3E", bag: "#5B8056", braid: false, skirt: false },
  { skin: "#9E6240", skinShade: "#8B5232", hair: "#1A1B20", top: "#F4EFE4", dots: true, bottom: "#E86C4A", bag: "#283558", braid: true, skirt: true },
];

export function FigmaRunnerSprite({
  index = 0,
  style,
}: {
  index?: number;
  style?: React.CSSProperties;
}) {
  const l = RUNNER_LOOKS[index % RUNNER_LOOKS.length];
  return (
    <svg
      viewBox="0 0 80 110"
      style={{ width: "100%", height: "100%", display: "block", ...style }}
      aria-hidden="true"
      fill="none"
    >
      {/* Subtle motion breeze lines & soft ground shadow */}
      <path d="M5 56h12M2 68h14" stroke="rgba(40, 53, 88, 0.24)" strokeWidth="1.6" strokeLinecap="round" />
      <ellipse cx="43" cy="104" rx="20" ry="3.4" fill="rgba(58, 42, 30, 0.18)" />

      {/* Back arm & back leg (lineless flat-gouache shaded skin) */}
      <path d="M35 45 L21 57 L16 68" stroke={l.skinShade} strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M40 68 L28 84 L16 88" stroke={l.skinShade} strokeWidth="5.8" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="14.5" cy="89" rx="4.2" ry="2.2" transform="rotate(-18 14.5 89)" fill="#6C432B" />

      {/* Front leg */}
      <path d="M45 68 L57 82 L61 98" stroke={l.skin} strokeWidth="5.8" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="63" cy="99.5" rx="4.5" ry="2.2" fill="#6C432B" />

      {/* Lineless shorts or pinstriped pleated skirt */}
      {l.skirt ? (
        <g>
          <path d="M28 62 L51 62 L56 79 L23 79 Z" fill={l.bottom} />
          <path d="M33 63 L30 78 M39 63 L39 78 M45 63 L48 78" stroke="rgba(244, 239, 228, 0.34)" strokeWidth="0.9" />
        </g>
      ) : (
        <path d="M29 62 L50 62 L54 78 L44 78 L41 71 L36 78 L26 78 Z" fill={l.bottom} />
      )}

      {/* Bouncing school satchel */}
      <rect x="17" y="42" width="13" height="20" rx="4" transform="rotate(11 23 52)" fill={l.bag} />

      {/* Lineless cotton kurta / shirt torso */}
      <path d="M29 38 C32 36 46 36 49 39 L51 64 L27 64 Z" fill={l.top} />
      {l.dots && (
        <g fill="#283558" opacity="0.72">
          <circle cx="34" cy="44" r="1.1" />
          <circle cx="42" cy="44" r="1.1" />
          <circle cx="38" cy="50" r="1.1" />
          <circle cx="45" cy="51" r="1.1" />
          <circle cx="33" cy="56" r="1.1" />
          <circle cx="41" cy="57" r="1.1" />
        </g>
      )}

      {/* Front reaching arm */}
      <path d="M47 43 L62 36 L68 40" stroke={l.skin} strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" />

      {/* Jet-black flying braid with coral ribbon */}
      {l.braid && (
        <g>
          <path d="M38 26 C30 29 24 35 21 42 C24 43 29 38 39 30 Z" fill={l.hair} />
          <circle cx="21.5" cy="41.5" r="2.2" fill="#E86C4A" />
        </g>
      )}

      {/* Natural-proportioned lineless head & minimalist Image-2 expression */}
      <rect x="41.5" y="32" width="5" height="6" rx="2" fill={l.skinShade} />
      <ellipse cx="45.5" cy="24.5" rx="8.8" ry="9.6" fill={l.skin} />
      <path d="M36.5 24 C36.5 14 45 12 52 16.5 C54 18 54.8 20.5 54.5 23 C50 18.5 43 18.5 36.5 24 Z" fill={l.hair} />
      <path d="M47.8 23.8 Q49.8 22.4 51.6 23.8" stroke="#1E1B1C" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M48.2 28.8 Q50.6 30.4 52.6 28.8" stroke="#8C3D32" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Lineless Image-2 flat-gouache Indian schoolchild pedalling a street bicycle.
 */
export function FigmaSuspectSprite({
  index = 0,
  style,
}: {
  index?: number;
  style?: React.CSSProperties;
}) {
  const l = RUNNER_LOOKS[(index + 1) % RUNNER_LOOKS.length];
  return (
    <svg
      viewBox="0 0 120 100"
      style={{ width: "100%", height: "100%", display: "block", ...style }}
      aria-hidden="true"
      fill="none"
    >
      <ellipse cx="62" cy="95" rx="46" ry="3.5" fill="rgba(58, 42, 30, 0.16)" />
      {/* Clean flat-gouache street bicycle */}
      <circle cx="30" cy="74" r="19" stroke="#283558" strokeWidth="3" />
      <circle cx="94" cy="74" r="19" stroke="#283558" strokeWidth="3" />
      <circle cx="30" cy="74" r="15.5" stroke="rgba(40, 53, 88, 0.22)" strokeWidth="1" strokeDasharray="3 3" />
      <circle cx="94" cy="74" r="15.5" stroke="rgba(40, 53, 88, 0.22)" strokeWidth="1" strokeDasharray="3 3" />
      <path d="M30 74 L54 74 L74 50 L42 50 L30 74 M74 50 L94 74 M74 50 L80 38 L91 38" stroke="#E86C4A" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="36" y="44.5" width="13" height="4" rx="2" fill="#283558" />

      {/* Rider leg, torso, satchel & reaching arm (lineless flat-gouache) */}
      <path d="M49 52 L57 63 L52 74" stroke={l.skin} strokeWidth="5.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M44 46 L59 46 L62 58 L43 58 Z" fill={l.bottom} />
      <rect x="34" y="25" width="12" height="19" rx="4" transform="rotate(14 40 34)" fill={l.bag} />
      <path d="M45 22 C48 20 59 21 61 24 L59 48 L42 47 Z" transform="rotate(10 52 35)" fill={l.top} />
      <path d="M60 28 L82 37" stroke={l.skin} strokeWidth="4.8" strokeLinecap="round" />

      {/* Natural-proportioned head & minimalist Image-2 expression */}
      <ellipse cx="63" cy="13.5" rx="8" ry="8.8" fill={l.skin} />
      <path d="M55 13 C55 4.5 63 3 69.5 7 C71 8.5 71.5 10.5 71 12.5 C67 8.5 60.5 8.5 55 13 Z" fill={l.hair} />
      <path d="M65 13 Q66.8 11.8 68.5 13" stroke="#1E1B1C" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M65.2 17.4 Q67.2 18.8 69 17.4" stroke="#8C3D32" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Storybook-illustrated 3-player Saa-Boo-Three street circle scene.
 * Uses the exact same hand-inked isometric paving & character sprites as Catch Catch & Simon Says,
 * with articulated tossing arms, speech bubbles, and group-split hops.
 */
export function SaaBooThreeHandsArt({
  step = 0,
  flipping = false,
  chant = null,
  palms = ["up", "down", "up"],
  oddIdx = null,
}: {
  step?: number;
  flipping?: boolean;
  chant?: string | null;
  palms?: ("up" | "down")[];
  oddIdx?: number | null;
}) {
  // Smooth, coordinated isometric arm toss angles anchored cleanly inside each child's sleeve
  const getArmAngle = (kidIndex: number) => {
    // 0: down at side; negative = swing up toward center-right (Kid 0); positive = swing up toward center-left (Kid 1 & 2)
    if (kidIndex === 0) {
      if (step === 1) return -86; // "Saa..." lift up
      if (step === 2) return -22; // "Boo..." beat dip
      if (step === 3 || step === 4) return -64; // "Three!" extended flat toss into circle
      return -10; // relaxed idle
    }
    if (kidIndex === 1) {
      if (step === 1) return 68;
      if (step === 2) return 14;
      if (step === 3 || step === 4) return 48;
      return 8;
    }
    if (step === 1) return 86;
    if (step === 2) return 22;
    if (step === 3 || step === 4) return 64;
    return 10;
  };

  const getBodyDip = (kidIndex: number) => {
    if (step === 1) return -3; // upward anticipation
    if (step === 2) return 3.5; // beat dip
    if (step === 3) return -1.5; // toss snap
    if (step === 4 && oddIdx === kidIndex) return -10; // "You're it!" bounce
    return 0;
  };

  const getSplitOffset = (kidIndex: number) => {
    if (step === 1 || step === 2 || step === 3) {
      return kidIndex === 0 ? 6 : kidIndex === 2 ? -6 : 0;
    }
    if (step === 4) {
      return palms[kidIndex] === "up" ? -14 : 14;
    }
    return 0;
  };

  const kid0FlipUp = step >= 3 ? palms[0] === "up" : true;
  const kid1FlipUp = step >= 3 ? palms[1] === "up" : false;
  const kid2FlipUp = step >= 3 ? palms[2] === "up" : true;

  return (
    <div
      role="img"
      aria-label="Three isometric Indian schoolchildren in flat-gouache watercolour style chanting and tossing hands in Saa-Boo-Three"
      className={`ls-sbt-scene ${flipping ? "is-chanting" : "is-idle"}`}
      style={{
        position: "relative",
        width: "100%",
        maxWidth: 320,
        aspectRatio: "272 / 216",
        userSelect: "none",
      }}
    >
      <svg
        viewBox="24 22 272 216"
        style={{ width: "100%", height: "100%", display: "block", overflow: "visible" }}
      >
        <defs>
          {/* Subtle tactile watercolour paper grain + soft wash gradients */}
          <filter id="sbt-wc-grain" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" seed="11" result="noise" />
            <feColorMatrix
              type="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.085 0"
              in="noise"
              result="softNoise"
            />
            <feComposite in="softNoise" in2="SourceAlpha" operator="in" result="clippedNoise" />
            <feBlend in="SourceGraphic" in2="clippedNoise" mode="multiply" />
          </filter>

          <pattern id="sbt-polka" width="7" height="7" patternUnits="userSpaceOnUse">
            <rect width="7" height="7" fill="#F4EFE3" />
            <circle cx="2" cy="2" r="0.85" fill="#283558" opacity="0.72" />
            <circle cx="5.5" cy="5.5" r="0.85" fill="#283558" opacity="0.72" />
          </pattern>

          <pattern id="sbt-pinstripe" width="5" height="5" patternUnits="userSpaceOnUse">
            <rect width="5" height="5" fill="#283558" />
            <line x1="2.5" y1="0" x2="2.5" y2="5" stroke="#4D6192" strokeWidth="1" opacity="0.55" />
          </pattern>

          <linearGradient id="sbt-tile-top" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5EEDC" />
            <stop offset="65%" stopColor="#EDE1C7" />
            <stop offset="100%" stopColor="#E4D4B4" />
          </linearGradient>
        </defs>

        {/* ============================================================
            1. LINELESS 3D ISOMETRIC SANDSTONE COURTYARD & CHALK CIRCLE
            ============================================================ */}
        <g filter="url(#sbt-wc-grain)">
          {/* Soft ambient ground shadow under paving */}
          <polygon points="160,118 292,184 160,236 28,184" fill="rgba(78, 56, 36, 0.08)" />

          {/* 3x3 Carved Isometric Sandstone Slabs (grid u,v in 0..2) */}
          {[
            [0, 0], [1, 0], [0, 1],
            [2, 0], [1, 1], [0, 2],
            [2, 1], [1, 2], [2, 2],
          ].map(([u, v]) => {
            const ox = 160 + (u - v) * 41;
            const oy = 114 + (u + v) * 20.5;
            const topPts = `${ox},${oy + 2} ${ox + 38},${oy + 21} ${ox},${oy + 40} ${ox - 38},${oy + 21}`;
            const leftPts = `${ox - 38},${oy + 21} ${ox},${oy + 40} ${ox},${oy + 46} ${ox - 38},${oy + 27}`;
            const rightPts = `${ox},${oy + 40} ${ox + 38},${oy + 21} ${ox + 38},${oy + 27} ${ox},${oy + 46}`;
            const altTint = (u + v) % 2 === 0 ? "url(#sbt-tile-top)" : "#EFE3C9";
            return (
              <g key={`${u}-${v}`}>
                <polygon points={leftPts} fill="#D5C29E" />
                <polygon points={rightPts} fill="#C2AD87" />
                <polygon points={topPts} fill={altTint} />
              </g>
            );
          })}

          {/* Subtle watercolour pigment blotches on sandstone */}
          <ellipse cx="132" cy="166" rx="28" ry="13" fill="rgba(210, 168, 112, 0.14)" />
          <ellipse cx="195" cy="176" rx="24" ry="11" fill="rgba(182, 140, 96, 0.11)" />

          {/* Hand-chalked Terracotta & Cream Playground Circle */}
          <ellipse
            cx="160"
            cy="174"
            rx="54"
            ry="27"
            fill="none"
            stroke="rgba(252, 248, 238, 0.78)"
            strokeWidth="4.5"
            strokeDasharray="10 4"
          />
          <ellipse
            cx="160"
            cy="174"
            rx="49"
            ry="24.5"
            fill="none"
            stroke="#D76A4B"
            strokeWidth="2.6"
            strokeDasharray="14 5"
            opacity="0.88"
          />
          {[0, 60, 120, 180, 240, 300].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            return (
              <circle
                key={deg}
                cx={160 + Math.cos(rad) * 41}
                cy={174 + Math.sin(rad) * 20.5}
                r="2.2"
                fill="#FDF9EE"
                opacity="0.85"
              />
            );
          })}

          {/* Tiny Indian courtyard grass sprigs at stone seams */}
          <path d="M120 198 Q117 190 114 193 M121 198 Q123 189 126 192" stroke="#64865B" strokeWidth="1.6" strokeLinecap="round" fill="none" />
          <path d="M204 156 Q202 149 199 151 M205 156 Q207 148 210 151" stroke="#64865B" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </g>

        {/* ============================================================
            2. CENTER CHILD — Girl in Coral Kurta & Indigo Hem (Back-Center)
            ============================================================ */}
        <g
          className="ls-sbt-kid ls-sbt-kid-2"
          style={{
            transform: `translate(${getSplitOffset(1)}px, ${getBodyDip(1)}px)`,
            transition: "transform 0.28s cubic-bezier(0.34, 1.56, 0.64, 1)",
          }}
        >
          <g filter="url(#sbt-wc-grain)">
            {/* Ground shadow */}
            <ellipse cx="160" cy="147" rx="18" ry="5.5" fill="rgba(58, 42, 30, 0.20)" />

            {/* Legs in ivory churidar + chappal sandals */}
            <path d="M153.5 118 L152.5 143 L156.5 143 L157.5 118 Z" fill="#F2EBD9" />
            <path d="M162.5 118 L163.5 143 L167.5 143 L166.5 118 Z" fill="#E7DEC9" />
            {/* Feet + chappal straps */}
            <ellipse cx="154.5" cy="144.5" rx="4.2" ry="2.2" fill="#8B5636" />
            <ellipse cx="165.5" cy="144.5" rx="4.2" ry="2.2" fill="#8B5636" />
            <path d="M152 143.8 Q154.5 142.2 157 143.8 M163 143.8 Q165.5 142.2 168 143.8" stroke="#D89844" strokeWidth="1.1" fill="none" />

            {/* Resting Left Arm (viewer-left) */}
            <path d="M148 73 L143 96 L145.5 112" stroke="#BE825A" strokeWidth="5" strokeLinecap="round" fill="none" />
            <ellipse cx="145.5" cy="113.5" rx="2.6" ry="3.2" fill="#BE825A" />

            {/* Coral-Vermilion Kurta with Contrasting Deep Indigo Hem (Image-2 style) */}
            <path d="M150 67 C150 64.5 170 64.5 170 67 L174.5 118 L145.5 118 Z" fill="#EB6E48" />
            <path d="M145.8 113.5 L174.2 113.5 L174.8 119.5 L145.2 119.5 Z" fill="#283558" />
            {/* Subtle ivory kurta neckline slit */}
            <path d="M157 65.5 L160 73 L163 65.5" fill="none" stroke="#F8F2E6" strokeWidth="1.4" strokeLinecap="round" />
            {/* Left sleeve */}
            <path d="M150 66.5 L143 85 L148.5 87 L151.5 72 Z" fill="#E36540" />

            {/* Curly Jet-Black Hair with Coral-Marigold Flowers */}
            <circle cx="151" cy="49" r="6" fill="#1A1B20" />
            <circle cx="169" cy="49" r="6" fill="#1A1B20" />
            <circle cx="149" cy="56" r="5" fill="#1A1B20" />
            <circle cx="171" cy="56" r="5" fill="#1A1B20" />
            <circle cx="151.5" cy="45.5" r="2.6" fill="#EB6E48" />
            <circle cx="168.5" cy="45.5" r="2.6" fill="#EB6E48" />
            <circle cx="151.5" cy="45.5" r="1.1" fill="#F2B954" />
            <circle cx="168.5" cy="45.5" r="1.1" fill="#F2B954" />

            {/* Neck & Natural 1:6 Head with Minimalist Editorial Expression */}
            <rect x="157.8" y="60.5" width="4.4" height="6" rx="1.8" fill="#B47750" />
            <ellipse cx="160" cy="53" rx="7.6" ry="8.8" fill="#C4885F" />
            <path d="M152.2 52.5 C152 44.5 156.2 42.5 160 42.5 C163.8 42.5 168 44.5 167.8 52.5 C165.5 48.2 162.8 46.8 160 47.2 C157.2 46.8 154.5 48.2 152.2 52.5 Z" fill="#1A1B20" />
            {/* Minimalist smiling eyes & warm terracotta smile */}
            <path d="M155.5 52.6 Q157.1 51.3 158.6 52.6" stroke="#1B191B" strokeWidth="1.25" strokeLinecap="round" fill="none" />
            <path d="M161.4 52.6 Q162.9 51.3 164.5 52.6" stroke="#1B191B" strokeWidth="1.25" strokeLinecap="round" fill="none" />
            <path d="M157.6 57.2 Q160 58.9 162.4 57.2" stroke="#8C3D32" strokeWidth="1.2" strokeLinecap="round" fill="none" />

            {/* Articulated Throwing Arm + Coral Sleeve Cuff (pivots smoothly from 170.5, 70) */}
            <g
              style={{
                transformOrigin: "170.5px 70px",
                transform: `rotate(${getArmAngle(1)}deg)`,
                transition: "transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1) 55ms",
              }}
            >
              <circle cx="170.5" cy="70" r="3" fill="#C4885F" />
              <path d="M170.5 70 L172 91 L170 107" stroke="#C4885F" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              {/* Coral 3/4 sleeve moving seamlessly at shoulder */}
              <path d="M167.5 67 L173.5 67 L175.5 85 L168.5 86 Z" fill="#D95D3A" />
              {/* Sculpted Hand (palm-up bright vs dorsal shaded) */}
              <g transform={`translate(169.5, 108) scale(1, ${kid1FlipUp ? 1 : 0.92})`}>
                <path
                  d="M-3 0 C-3.5 -2 -1 -3.5 1.5 -3 L5.5 -2 C6.8 -1.5 6.8 0 5.5 0.5 L6.2 1.8 C6.8 2.8 5.5 3.6 4.2 3 L-1.5 3.2 C-2.8 3 -3.2 1.5 -3 0 Z"
                  fill={kid1FlipUp ? "#E3B28C" : "#B0724B"}
                />
              </g>
            </g>

            {step === 4 && oddIdx === 1 && (
              <g transform="translate(160, 28)">
                <rect x="-28" y="-10" width="56" height="17" rx="8.5" fill="#EB6E48" />
                <text x="0" y="1.5" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#FDFCF8">
                  You&apos;re it!
                </text>
              </g>
            )}
          </g>
        </g>

        {/* ============================================================
            3. LEFT CHILD — Boy in Polka-Dot Ivory Shirt & Indigo Shorts
            ============================================================ */}
        <g
          className="ls-sbt-kid ls-sbt-kid-1"
          style={{
            transform: `translate(${getSplitOffset(0)}px, ${getBodyDip(0)}px)`,
            transition: "transform 0.28s cubic-bezier(0.34, 1.56, 0.64, 1)",
          }}
        >
          <g filter="url(#sbt-wc-grain)">
            <ellipse cx="96" cy="176" rx="18" ry="5.5" fill="rgba(58, 42, 30, 0.22)" />

            {/* Articulated Throwing Arm Behind Torso Rim (swings right into circle from 106, 97) */}
            <g
              style={{
                transformOrigin: "106px 97px",
                transform: `rotate(${getArmAngle(0)}deg)`,
                transition: "transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1) 0ms",
              }}
            >
              <circle cx="106" cy="97" r="3.2" fill="#B87D55" />
              <path d="M106 97 L107.5 117 L106.5 133" stroke="#C0845C" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              {/* Sculpted Hand (palm up light ivory-peach vs dorsal warm brown) */}
              <g transform="translate(106.5, 134)">
                <path
                  d="M-3 -0.5 C-3.5 -2.5 -1 -3.8 2 -3.2 L6.8 -2.2 C8 -1.8 7.8 -0.2 6.4 0.4 L7.2 1.8 C7.8 2.8 6.4 3.6 4.8 3 L-1.5 3.2 C-2.8 3 -3.2 1.5 -3 -0.5 Z"
                  fill={kid0FlipUp ? "#E4B48E" : "#B0734C"}
                />
                {kid0FlipUp && (
                  <path d="M-0.5 0.2 Q2 1.4 4.2 0.2" stroke="#9C603E" strokeWidth="0.9" fill="none" />
                )}
              </g>
            </g>

            {/* Legs + Ivory Socks + Canvas Sneakers */}
            <path d="M88.5 140 L87.5 166 L92 166 L93 140 Z" fill="#C48961" />
            <path d="M98.5 140 L100 166 L104.5 166 L103 140 Z" fill="#B57A53" />
            <rect x="87.2" y="162" width="5" height="7" rx="1" fill="#F2EBD9" />
            <rect x="99.8" y="162" width="5" height="7" rx="1" fill="#E8DFCA" />
            <ellipse cx="90.5" cy="171.5" rx="5.4" ry="2.8" fill="#8C7456" />
            <ellipse cx="104" cy="172.5" rx="5.6" ry="2.8" fill="#7A6449" />
            <path d="M86 172.5 Q90.5 174 95 172.5 M99 173.5 Q104 175 109 173.5" stroke="#F8F3E8" strokeWidth="1.3" fill="none" />

            {/* Deep Indigo Shorts (Image-2 palette) */}
            <path d="M85.5 123 L106.5 123 L108.5 142 L97.5 142 L95.5 133 L93.5 142 L83.5 142 Z" fill="#283558" />

            {/* Crisp Polka-Dot Ivory Collared Shirt */}
            <path d="M85 93 C88 90 104 90 107 93 L108.5 125 L83.5 125 Z" fill="url(#sbt-polka)" />
            {/* Collar + slight shadow side */}
            <path d="M91 91.5 L96 97 L101 91.5" fill="none" stroke="#283558" strokeWidth="1.3" opacity="0.55" />

            {/* Outer Left Arm resting naturally */}
            <path d="M85 94 L79 114 L81.5 132" stroke="#C48961" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M84.5 92 L78 108 L84.5 110 L87 96 Z" fill="url(#sbt-polka)" />
            <ellipse cx="81.5" cy="133.5" rx="2.6" ry="3.2" fill="#C48961" />

            {/* Neck & 3/4 Right-Facing Head */}
            <rect x="93" y="85.5" width="4.5" height="6" rx="1.8" fill="#B57A53" />
            <ellipse cx="96" cy="77.5" rx="7.8" ry="8.8" fill="#C48961" />
            {/* Jet-black tousled crop */}
            <path d="M87.8 77.5 C86.5 68 93 64.5 99.5 66.5 C104 68 105.5 72.5 103.8 76.5 C100.5 72.5 94 72 87.8 77.5 Z" fill="#1A1B20" />
            {/* Minimalist Image-2 profile features */}
            <path d="M97 76.8 Q98.6 75.5 100.2 76.8" stroke="#1B191B" strokeWidth="1.25" strokeLinecap="round" fill="none" />
            <path d="M97.2 81.5 Q99.6 83 101.6 81.4" stroke="#8C3D32" strokeWidth="1.2" strokeLinecap="round" fill="none" />

            {step === 4 && oddIdx === 0 && (
              <g transform="translate(96, 54)">
                <rect x="-28" y="-10" width="56" height="17" rx="8.5" fill="#EB6E48" />
                <text x="0" y="1.5" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#FDFCF8">
                  You&apos;re it!
                </text>
              </g>
            )}
          </g>
        </g>

        {/* ============================================================
            4. RIGHT CHILD — Boy in Indigo Pinstripe Shirt & Ochre Shorts
            ============================================================ */}
        <g
          className="ls-sbt-kid ls-sbt-kid-3"
          style={{
            transform: `translate(${getSplitOffset(2)}px, ${getBodyDip(2)}px)`,
            transition: "transform 0.28s cubic-bezier(0.34, 1.56, 0.64, 1)",
          }}
        >
          <g filter="url(#sbt-wc-grain)">
            <ellipse cx="224" cy="176" rx="18" ry="5.5" fill="rgba(58, 42, 30, 0.22)" />

            {/* Articulated Throwing Arm Behind Torso Rim (swings left into circle from 214, 97) */}
            <g
              style={{
                transformOrigin: "214px 97px",
                transform: `rotate(${getArmAngle(2)}deg)`,
                transition: "transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1) 110ms",
              }}
            >
              <circle cx="214" cy="97" r="3.2" fill="#BE845A" />
              <path d="M214 97 L212.5 117 L213.5 133" stroke="#C68D62" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              <g transform="translate(213.5, 134) scale(-1, 1)">
                <path
                  d="M-3 -0.5 C-3.5 -2.5 -1 -3.8 2 -3.2 L6.8 -2.2 C8 -1.8 7.8 -0.2 6.4 0.4 L7.2 1.8 C7.8 2.8 6.4 3.6 4.8 3 L-1.5 3.2 C-2.8 3 -3.2 1.5 -3 -0.5 Z"
                  fill={kid2FlipUp ? "#E7B992" : "#B57950"}
                />
                {kid2FlipUp && (
                  <path d="M-0.5 0.2 Q2 1.4 4.2 0.2" stroke="#9C603E" strokeWidth="0.9" fill="none" />
                )}
              </g>
            </g>

            {/* Legs + Brown Sandals */}
            <path d="M217 140 L215.5 167 L220 167 L221.5 140 Z" fill="#C68D62" />
            <path d="M227 140 L228.5 167 L233 167 L231.5 140 Z" fill="#B87E55" />
            <ellipse cx="216.5" cy="171.5" rx="5.2" ry="2.6" fill="#7D5034" />
            <ellipse cx="230.5" cy="172.5" rx="5.2" ry="2.6" fill="#6D442B" />

            {/* Warm Marigold-Ochre Shorts */}
            <path d="M213.5 123 L234.5 123 L236.5 142 L226 142 L224 133 L222 142 L211.5 142 Z" fill="#D89844" />

            {/* Pinstriped Deep Indigo-Navy Shirt */}
            <path d="M213 93 C216 90 232 90 235 93 L236.5 125 L211.5 125 Z" fill="url(#sbt-pinstripe)" />

            {/* Outer Right Arm resting naturally */}
            <path d="M235 94 L241 114 L238.5 132" stroke="#C68D62" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M235.5 92 L242 108 L235.5 110 L233 96 Z" fill="url(#sbt-pinstripe)" />
            <ellipse cx="238.5" cy="133.5" rx="2.6" ry="3.2" fill="#C68D62" />

            {/* Neck & 3/4 Left-Facing Head */}
            <rect x="222.5" y="85.5" width="4.5" height="6" rx="1.8" fill="#B87E55" />
            <ellipse cx="224" cy="77.5" rx="7.8" ry="8.8" fill="#CC9368" />
            <path d="M232.2 77.5 C233.5 68 227 64.5 220.5 66.5 C216 68 214.5 72.5 216.2 76.5 C219.5 72.5 226 72 232.2 77.5 Z" fill="#1A1B20" />
            <path d="M219.8 76.8 Q221.4 75.5 223 76.8" stroke="#1B191B" strokeWidth="1.25" strokeLinecap="round" fill="none" />
            <path d="M218.4 81.4 Q220.4 83 222.8 81.5" stroke="#8C3D32" strokeWidth="1.2" strokeLinecap="round" fill="none" />

            {step === 4 && oddIdx === 2 && (
              <g transform="translate(224, 54)">
                <rect x="-28" y="-10" width="56" height="17" rx="8.5" fill="#EB6E48" />
                <text x="0" y="1.5" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#FDFCF8">
                  You&apos;re it!
                </text>
              </g>
            )}
          </g>
        </g>

        {/* ============================================================
            5. CHANT SPEECH BUBBLE ("Saa..." -> "Boo..." -> "Three!")
            ============================================================ */}
        {step >= 1 && step <= 3 && chant && (
          <g className="ls-sbt-bubble" transform="translate(160, 20)">
            <rect x="-40" y="-14" width="80" height="24" rx="12" fill="#283558" />
            <polygon points="-4,9.5 4,9.5 0,15" fill="#283558" />
            <text
              x="0"
              y="2"
              textAnchor="middle"
              fontSize="12"
              fontWeight="800"
              fill="#FDFCF8"
              fontFamily="var(--ls-font-display)"
            >
              {chant}
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}

"use client";

import React from "react";

interface IconProps {
  size?: number;
  strokeWidth?: number;
  className?: string;
  color?: string;
  style?: React.CSSProperties;
}

const baseProps = (
  size = 18,
  strokeWidth = 2,
  color = "currentColor",
  style?: React.CSSProperties
) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: color,
  strokeWidth,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true as const,
  style: { flexShrink: 0, display: "inline-block", ...style } as React.CSSProperties,
});

/** Editorial 6-point star / asterisk matching reference artwork */
export function EditorialStar({
  size = 16,
  color = "currentColor",
  strokeWidth = 2.4,
}: {
  size?: number;
  color?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      style={{ flexShrink: 0, display: "inline-block" }}
    >
      <path
        d="M12 2.5V21.5M3.8 7.25L20.2 16.75M20.2 7.25L3.8 16.75"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HomeIcon({ size, strokeWidth, color }: IconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, color)}>
      <path d="M3 10.5L12 3l9 7.5" />
      <path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5" />
    </svg>
  );
}

export function SearchIcon({ size, strokeWidth, color, style }: IconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, color, style)}>
      <circle cx="11" cy="11" r="7.5" />
      <path d="m20.5 20.5-4.2-4.2" />
    </svg>
  );
}

export function VolumeOnIcon({ size, strokeWidth, color }: IconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, color)}>
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <path d="M15.5 8.5a5 5 0 0 1 0 7" />
      <path d="M18.5 5.5a9.5 9.5 0 0 1 0 13" />
    </svg>
  );
}

export function VolumeOffIcon({ size, strokeWidth, color }: IconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, color)}>
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <line x1="22" y1="9" x2="16" y2="15" />
      <line x1="16" y1="9" x2="22" y2="15" />
    </svg>
  );
}

export function SlidersIcon({ size, strokeWidth, color }: IconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, color)}>
      <line x1="4" y1="21" x2="4" y2="14" />
      <line x1="4" y1="10" x2="4" y2="3" />
      <line x1="12" y1="21" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12" y2="3" />
      <line x1="20" y1="21" x2="20" y2="16" />
      <line x1="20" y1="12" x2="20" y2="3" />
      <line x1="1" y1="14" x2="7" y2="14" />
      <line x1="9" y1="8" x2="15" y2="8" />
      <line x1="17" y1="16" x2="23" y2="16" />
    </svg>
  );
}

export function LeafIcon({ size, strokeWidth, color }: IconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, color)}>
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </svg>
  );
}

export function CompassIcon({ size, strokeWidth, color }: IconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, color)}>
      <circle cx="12" cy="12" r="9.5" />
      <polygon points="15.5 8.5 13.8 13.8 8.5 15.5 10.2 10.2 15.5 8.5" />
    </svg>
  );
}

export function BookOpenIcon({ size, strokeWidth, color }: IconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, color)}>
      <path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H11v17H4.5A2.5 2.5 0 0 0 2 22V5.5Z" />
      <path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H13v17h6.5a2.5 2.5 0 0 1 2.5 2V5.5Z" />
    </svg>
  );
}

export function MathOpsIcon({ size, strokeWidth, color }: IconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, color)}>
      <path d="M5 7h5M7.5 4.5v5" />
      <path d="M14.5 7h5" />
      <path d="M5.5 14.5l4 4M9.5 14.5l-4 4" />
      <path d="M14.5 16.5h5" />
      <circle cx="17" cy="13.5" r="0.7" fill="currentColor" stroke="none" />
      <circle cx="17" cy="19.5" r="0.7" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function LandmarkIcon({ size, strokeWidth, color }: IconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, color)}>
      <line x1="3" y1="21" x2="21" y2="21" />
      <line x1="6" y1="18" x2="6" y2="11" />
      <line x1="10" y1="18" x2="10" y2="11" />
      <line x1="14" y1="18" x2="14" y2="11" />
      <line x1="18" y1="18" x2="18" y2="11" />
      <polygon points="12 3 20 8 4 8 12 3" />
    </svg>
  );
}

export function HandIcon({ size, strokeWidth, color }: IconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, color)}>
      <path d="M18 11V6a2 2 0 0 0-4 0v4" />
      <path d="M14 10V4a2 2 0 0 0-4 0v6" />
      <path d="M10 10.5V6a2 2 0 0 0-4 0v8" />
      <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
    </svg>
  );
}

export function ChatIcon({ size, strokeWidth, color }: IconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, color)}>
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}

export function PuzzleIcon({ size, strokeWidth, color }: IconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, color)}>
      <path d="M19.4 13a2 2 0 0 1 0 3.4l-1.4.8V20a2 2 0 0 1-2 2h-3.6l-.8-1.4a2 2 0 0 0-3.4 0L7.4 22H4a2 2 0 0 1-2-2v-3.6l1.4-.8a2 2 0 0 0 0-3.4L2 11.4V8a2 2 0 0 1 2-2h3.4l.8-1.4a2 2 0 0 1 3.4 0l.8 1.4H16a2 2 0 0 1 2 2v3.4l1.4 1.6Z" />
    </svg>
  );
}

export function TargetIcon({ size, strokeWidth, color }: IconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, color)}>
      <circle cx="12" cy="12" r="9.5" />
      <circle cx="12" cy="12" r="5.5" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function ClockIcon({ size, strokeWidth, color }: IconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, color)}>
      <circle cx="12" cy="12" r="9.5" />
      <polyline points="12 7 12 12 15.5 14" />
    </svg>
  );
}

export function BoltIcon({ size, strokeWidth, color }: IconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, color)}>
      <polygon points="13 2 4 14 11 14 10 22 20 10 13 10 13 2" />
    </svg>
  );
}

export function TrophyIcon({ size, strokeWidth, color }: IconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, color)}>
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
      <path d="M4 22h16" />
      <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
      <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
      <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
    </svg>
  );
}

export function ArrowRightIcon({ size, strokeWidth, color, style }: IconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, color, style)}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export function ArrowLeftIcon({ size, strokeWidth, color, style }: IconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, color, style)}>
      <path d="M19 12H5" />
      <path d="m11 6-6 6 6 6" />
    </svg>
  );
}

export function ArrowDownIcon({ size, strokeWidth, color }: IconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, color)}>
      <path d="M12 5v14" />
      <path d="m6 13 6 6 6-6" />
    </svg>
  );
}

export function FootstepsIcon({ size, strokeWidth, color }: IconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, color)}>
      <path d="M8 14c-1.5 0-2.5-1.5-2.5-4S6.5 4 8.5 4 11 6.5 11 9s-1 5-3 5Z" />
      <path d="M7 17.5a1.5 1.5 0 0 0 3 0v-.5H7v.5Z" />
      <path d="M16 18c-1.5 0-2.5-1.5-2.5-4s1-6 3-6 2.5 2.5 2.5 5-1 5-3 5Z" />
      <path d="M14.5 20.5a1.5 1.5 0 0 0 3 0V20h-3v.5Z" />
    </svg>
  );
}

export function SubjectIcon({
  subjectId,
  subject,
  size = 18,
  strokeWidth = 2,
  color = "currentColor",
}: {
  subjectId?: string;
  subject?: string;
  size?: number;
  strokeWidth?: number;
  color?: string;
}) {
  const id = (subjectId ?? subject ?? "biology").toLowerCase();
  if (id === "maths" || id === "mathematics") {
    return <MathOpsIcon size={size} strokeWidth={strokeWidth} color={color} />;
  }
  if (id === "english") {
    return <BookOpenIcon size={size} strokeWidth={strokeWidth} color={color} />;
  }
  if (id === "history" || id === "social-science") {
    return <LandmarkIcon size={size} strokeWidth={strokeWidth} color={color} />;
  }
  if (id === "physics") {
    return <BoltIcon size={size} strokeWidth={strokeWidth} color={color} />;
  }
  if (id === "chemistry") {
    return <TargetIcon size={size} strokeWidth={strokeWidth} color={color} />;
  }
  if (id === "computer-science" || id === "cs") {
    return <PuzzleIcon size={size} strokeWidth={strokeWidth} color={color} />;
  }
  if (id === "economics" || id === "geography") {
    return <CompassIcon size={size} strokeWidth={strokeWidth} color={color} />;
  }
  return <LeafIcon size={size} strokeWidth={strokeWidth} color={color} />;
}

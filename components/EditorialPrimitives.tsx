"use client";

import React from "react";
import { DiamondTextileMotif } from "@/components/IndianPatterns";

/**
 * Editorial section header with bold display heading, small Indian pixel-diamond
 * ornament beside the oversized outlined section numeral, and warm stitched rule.
 */
export function EditorialSectionHeader({
  number,
  numeral,
  title,
  subtitle,
  action,
  onDark = false,
}: {
  number?: string;
  numeral?: string;
  kicker?: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  action?: React.ReactNode;
  onDark?: boolean;
}) {
  const displayNumber = number ?? numeral ?? "01";
  return (
    <div className={`ls-ed-header ${onDark ? "is-on-dark" : ""}`}>
      <div className="ls-ed-header-copy">
        <h2 className="ls-ed-title">{title}</h2>
        {subtitle && <p className="ls-ed-subtitle">{subtitle}</p>}
      </div>

      <div className="ls-ed-header-right">
        {action && <div className="ls-ed-header-action">{action}</div>}
        <div
          aria-hidden="true"
          style={{
            position: "relative",
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <DiamondTextileMotif
            size={24}
            opacity={onDark ? 0.72 : 0.68}
            redColor={onDark ? "#DFBA8D" : "var(--ls-indian-red)"}
            brownColor={onDark ? "#F6F4EC" : "var(--ls-earth-brown)"}
          />
          <span className="ls-outlined-num">{displayNumber}</span>
        </div>
      </div>
    </div>
  );
}

"use client";

import React from "react";
import { EditorialStar } from "@/components/StreetIcons";

/**
 * Editorial section header echoing the Royal Blue & Warm Cream art direction:
 * Small uppercase kicker with 6-point star motif, bold Baloo 2 heading,
 * and an oversized outlined numeral in the right margin.
 */
export function EditorialSectionHeader({
  number,
  numeral,
  kicker,
  title,
  subtitle,
  action,
  onDark = false,
}: {
  number?: string;
  numeral?: string;
  kicker: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  action?: React.ReactNode;
  onDark?: boolean;
}) {
  const displayNumber = number ?? numeral ?? "01";
  return (
    <div className={`ls-ed-header ${onDark ? "is-on-dark" : ""}`}>
      <div className="ls-ed-header-copy">
        <span className="ls-ed-kicker">
          <EditorialStar size={12} color={onDark ? "#B98B55" : "#B98B55"} />
          <span>{kicker}</span>
        </span>
        <h2 className="ls-ed-title">{title}</h2>
        {subtitle && <p className="ls-ed-subtitle">{subtitle}</p>}
      </div>

      <div className="ls-ed-header-right">
        {action && <div className="ls-ed-header-action">{action}</div>}
        <span className="ls-outlined-num" aria-hidden="true">
          {displayNumber}
        </span>
      </div>
    </div>
  );
}

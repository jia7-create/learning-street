"use client";

import React from "react";
import { FigmaHeader } from "@/components/FigmaHeader";

interface StreetShellProps {
  children: React.ReactNode;
  bg?: string;
  backHref?: string;
  backLabel?: string;
  hideNav?: boolean;
  fullBleed?: boolean;
  flushBottom?: boolean;
}

export function StreetShell({
  children,
  bg = "var(--ls-cream)",
  backHref,
  backLabel,
  hideNav = false,
  fullBleed = false,
  flushBottom = false,
}: StreetShellProps) {
  return (
    <div className="ls-shell" style={{ backgroundColor: bg }}>
      {!hideNav && <FigmaHeader backHref={backHref} backLabel={backLabel} />}

      <main
        className={fullBleed ? "ls-main ls-main-bleed" : "ls-main"}
        style={flushBottom ? { paddingBottom: 0 } : undefined}
      >
        {children}
      </main>
    </div>
  );
}

"use client";

import React from "react";
import { FigmaHeader } from "@/components/FigmaHeader";

interface StreetShellProps {
  children: React.ReactNode;
  bg?: string;
  backHref?: string;
  backLabel?: string;
  hideNav?: boolean;
}

export function StreetShell({
  children,
  bg = "#ffffff",
  backHref,
  backLabel,
  hideNav = false,
}: StreetShellProps) {
  return (
    <div className="ls-shell" style={{ backgroundColor: bg }}>
      {!hideNav && <FigmaHeader backHref={backHref} backLabel={backLabel} />}

      <main className="ls-main">
        {children}
      </main>
    </div>
  );
}

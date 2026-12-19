"use client";

import React from "react";
import Link from "next/link";
import { EditorialStar, ArrowRightIcon } from "@/components/StreetIcons";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main
      className="ls-shell"
      style={{
        minHeight: "100dvh",
        backgroundColor: "var(--ls-cream)",
        color: "var(--ls-ink)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "clamp(24px, 5vw, 60px)",
      }}
    >
      <div style={{ maxWidth: 560, width: "100%" }}>
        <h1 className="ls-h1" style={{ color: "var(--ls-royal)", marginTop: 0, marginBottom: 12 }}>
          Something paused on this street.
        </h1>
        <p className="ls-body" style={{ color: "var(--ls-ink-secondary)", marginBottom: 24 }}>
          {error?.message
            ? "Your saved revision progress is safe. Let's retry this screen or return to Study Street."
            : "Your saved revision progress is safe. Choose how you'd like to continue."}
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
          <button type="button" onClick={() => reset()} className="ls-btn ls-btn-primary">
            <span>Try Again</span>
            <ArrowRightIcon size={15} />
          </button>
          <Link href="/subjects" className="ls-btn ls-btn-secondary">
            Browse Subject Houses
          </Link>
          <Link href="/hub" className="ls-btn ls-btn-ghost">
            Back to the Street
          </Link>
        </div>
      </div>
    </main>
  );
}

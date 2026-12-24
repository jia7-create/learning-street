"use client";

import React from "react";
import Link from "next/link";
import { FigmaStreetScene } from "@/components/FigmaArt";
import { ArrowRightIcon } from "@/components/StreetIcons";
import { useLearning } from "@/components/LearningProvider";

export default function Welcome() {
  const { learner, ready } = useLearning();
  const isReturning = Boolean(ready && learner?.name);
  const firstName = learner?.name?.split(" ")[0] || "";
  return (
    <div
      className="ls-shell"
      style={{
        backgroundColor: "var(--ls-cream)",
        color: "var(--ls-ink)",
        minHeight: "100dvh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        overflowX: "clip",
      }}
    >
      {/* Minimal Editorial Masthead */}
      <header
        style={{
          width: "100%",
          borderBottom: "1px solid var(--ls-line)",
        }}
      >
        <div
          className="ls-container"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingBlock: 13,
            gap: 12,
          }}
        >
          <div style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
            <span
              style={{
                width: 30,
                height: 30,
                borderRadius: "50%",
                backgroundColor: "var(--ls-royal)",
                color: "var(--ls-cream)",
                display: "grid",
                placeItems: "center",
                fontSize: 11.5,
                fontWeight: 800,
                letterSpacing: "-0.02em",
              }}
            >
              LS
            </span>
            <span
              style={{
                fontWeight: 700,
                fontSize: 15,
                color: "var(--ls-royal)",
                letterSpacing: "-0.01em",
              }}
            >
              Learning Street
            </span>
          </div>

          <span
            className="ls-ed-kicker"
            style={{ color: "var(--ls-muted)", fontSize: 10.5 }}
          >
            Up to 10th Grade • CBSE, ICSE &amp; More
          </span>
        </div>
      </header>

      {/* Main Editorial Hero: Restrained Copy Left + Enlarged Living Neighbourhood Right (~58% Visual Area) */}
      <main
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          paddingBlock: "clamp(16px, 2.5vw, 32px)",
        }}
      >
        <div
          className="ls-container ls-editorial-split ls-welcome-grid"
          style={{
            maxWidth: 1520,
            display: "grid",
            gridTemplateColumns: "minmax(380px, 0.86fr) minmax(460px, 1.14fr)",
            gap: "clamp(20px, 3vw, 44px)",
            alignItems: "center",
          }}
        >
          {/* Left: Clean Headline, Concise Copy & Prominent Primary CTA */}
          <div
            className="ls-page-zoom"
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: 18,
              zIndex: 2,
            }}
          >
            <h1
              data-ls-reveal="heading"
              className="ls-display"
              style={{
                color: "var(--ls-royal)",
                fontSize: "clamp(1.75rem, 2.7vw, 2.7rem)",
                lineHeight: 1.12,
              }}
            >
              <span style={{ display: "block", whiteSpace: "nowrap" }}>
                Make revision feel like
              </span>
              <span style={{ display: "block", whiteSpace: "nowrap" }}>
                <span style={{ color: "var(--ls-ochre)" }}>coming back</span>{" "}
                to the street.
              </span>
            </h1>

            <p
              data-ls-reveal="body"
              className="ls-body"
              style={{
                fontSize: "clamp(15px, 1.15vw, 16.5px)",
                lineHeight: 1.65,
                maxWidth: 420,
                color: "var(--ls-ink-secondary)",
                paddingLeft: 14,
                borderLeft: "2px solid var(--ls-ochre)",
              }}
            >
              An illustrated neighbourhood where every school subject is a
              familiar house, concepts build step by step, and AI Aunty helps
              whenever you get stuck.
            </p>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: 12,
                paddingTop: 6,
                width: "100%",
              }}
            >
              {isReturning ? (
                <>
                  <Link
                    href="/hub"
                    className="ls-btn ls-btn-primary ls-btn-lg"
                    style={{
                      minWidth: "min(100%, 290px)",
                      justifyContent: "space-between",
                    }}
                  >
                    <span>Return to Study Street, {firstName}</span>
                    <ArrowRightIcon size={17} />
                  </Link>

                  <Link
                    href="/onboarding"
                    style={{
                      fontSize: 13.5,
                      fontWeight: 600,
                      color: "var(--ls-ink-secondary)",
                      textDecoration: "none",
                      padding: "4px 2px",
                    }}
                  >
                    Switch learner or edit class &amp; subjects
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    href="/onboarding"
                    className="ls-btn ls-btn-primary ls-btn-lg"
                    style={{
                      minWidth: "min(100%, 290px)",
                      justifyContent: "space-between",
                    }}
                  >
                    <span>Start your journey</span>
                    <ArrowRightIcon size={17} />
                  </Link>

                  <Link
                    href="/hub"
                    style={{
                      fontSize: 13.5,
                      fontWeight: 600,
                      color: "var(--ls-ink-secondary)",
                      textDecoration: "none",
                      padding: "4px 2px",
                    }}
                  >
                    Already have an account? Enter Study Street
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Right: Expansive Complete Neighbourhood Street Directly on Warm Ivory */}
          <div
            className="ls-welcome-street-wrap"
            style={{ position: "relative", transform: "translateX(26px)" }}
          >
            <div data-ls-reveal="art" style={{ width: "100%", height: "100%" }}>
              <FigmaStreetScene viewBox="65 65 1055 1510" />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

"use client";

import React from "react";
import Link from "next/link";
import { FigmaStreetScene } from "@/components/FigmaArt";
import { ArrowRightIcon, EditorialStar } from "@/components/StreetIcons";

export default function Welcome() {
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
            Classes 5–12 • CBSE &amp; ICSE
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
            maxWidth: 1440,
            display: "grid",
            gridTemplateColumns: "minmax(310px, 0.72fr) minmax(420px, 1.28fr)",
            gap: "clamp(20px, 3vw, 44px)",
            alignItems: "center",
          }}
        >
          {/* Left: Clean Headline, Concise Copy & Prominent Primary CTA */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: 18,
              zIndex: 2,
            }}
          >
            <span className="ls-ed-kicker">
              <EditorialStar size={11} color="#B98B55" /> STUDY STREET • NEIGHBOURHOOD LEARNING
            </span>

            <h1
              className="ls-display"
              style={{
                color: "var(--ls-royal)",
                fontSize: "clamp(2.35rem, 3.85vw, 3.65rem)",
                lineHeight: 1.05,
              }}
            >
              Make revision feel like{" "}
              <span
                style={{
                  textDecoration: "underline",
                  textDecorationColor: "var(--ls-ochre)",
                  textDecorationThickness: "3px",
                  textUnderlineOffset: "6px",
                }}
              >
                coming back
              </span>{" "}
              to the street.
            </h1>

            <p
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
                href="/onboarding"
                style={{
                  fontSize: 13.5,
                  fontWeight: 600,
                  color: "var(--ls-ink-secondary)",
                  textDecoration: "underline",
                  textDecorationColor: "var(--ls-ochre)",
                  textUnderlineOffset: 4,
                  padding: "4px 2px",
                }}
              >
                Already have an account? Log in
              </Link>
            </div>
          </div>

          {/* Right: Expansive Complete Neighbourhood Street Directly on Warm Ivory */}
          <div className="ls-welcome-street-wrap">
            <FigmaStreetScene viewBox="65 65 1055 1510" />
          </div>
        </div>
      </main>

      {/* Quiet Editorial Footer Rule */}
      <footer
        style={{
          width: "100%",
          borderTop: "1px solid var(--ls-line)",
        }}
      >
        <div
          className="ls-container"
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            gap: 10,
            paddingBlock: 12,
            fontSize: 10.5,
            fontWeight: 700,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "var(--ls-muted)",
          }}
        >
          <span>Study Street • Active Revision Platform</span>
          <span>Maths • Science • English • Social Science</span>
        </div>
      </footer>
    </div>
  );
}

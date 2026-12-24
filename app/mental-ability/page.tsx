"use client";

import React, { useState } from "react";
import Link from "next/link";
import { StreetShell } from "@/components/StreetShell";
import { useLearning } from "@/components/LearningProvider";
import { OrnamentalSectionEdge } from "@/components/IndianPatterns";
import { ArrowRightIcon, CompassIcon, EditorialStar } from "@/components/StreetIcons";

const RIDDLES = [
  {
    id: "ma-1",
    category: "NUMBER PATTERN",
    question:
      "The Hopscotch stones on Learning Street are numbered 2, 6, 12, 20, 30, __. Which number comes next?",
    options: ["38", "40", "42", "44"],
    correctIndex: 2,
    explanation:
      "The differences between stones are +4, +6, +8, +10, so the next step adds +12: 30 + 12 = 42.",
  },
  {
    id: "ma-2",
    category: "DIRECTION SENSE",
    question:
      "Aarav walks 40m North from the Maths House, turns right and walks 30m to the Biology House. How far is he straight-line from the Maths House?",
    options: ["50m", "60m", "70m", "45m"],
    correctIndex: 0,
    explanation:
      "By the 3-4-5 right triangle rule: √(40² + 30²) = 50m.",
  },
  {
    id: "ma-3",
    category: "ODD ONE OUT",
    question:
      "Three of these street shapes share a property. Which one is the Odd One Out?",
    options: ["Cube", "Sphere", "Square", "Cylinder"],
    correctIndex: 2,
    explanation:
      "Square is a flat 2D shape, whereas Cube, Sphere, and Cylinder are 3D solids.",
  },
];

export default function MentalAbilityPage() {
  const { recordGameResult } = useLearning();
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);

  const current = RIDDLES[idx];

  const handleSelect = (optIdx: number) => {
    if (selected !== null) return;
    setSelected(optIdx);
    if (optIdx === current.correctIndex) {
      recordGameResult({
        title: `Mental Ability: ${current.category}`,
        score: "1/1",
        xpEarned: 15,
        correct: 1,
        total: 1,
      });
    }
  };

  return (
    <StreetShell fullBleed bg="var(--ls-cream)" backHref="/hub" backLabel="Back to Study Street">
      <div style={{ display: "flex", flexDirection: "column", gap: "clamp(32px, 4.5vw, 52px)" }}>
        <div data-ls-scroll-section className="ls-motion-hero-recede">
          <section
            className="ls-band-royal-spread"
            style={{ padding: "clamp(28px, 4vw, 48px) 0" }}
          >
            <div
              className="ls-container"
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "flex-end",
                justifyContent: "space-between",
                gap: 20,
              }}
            >
              <div>
                <h1
                  className="ls-display"
                  style={{ color: "var(--ls-cream)", marginTop: 0 }}
                >
                  Mental <span style={{ color: "#E2D1A7" }}>Ability</span>
                </h1>
              </div>

              <div style={{ display: "inline-flex", gap: 10 }}>
                {RIDDLES.map((r, rIdx) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => {
                      setIdx(rIdx);
                      setSelected(null);
                    }}
                    style={{
                      padding: "8px 16px",
                      borderRadius: 999,
                      border: "1.5px solid var(--ls-cream)",
                      backgroundColor:
                        rIdx === idx ? "var(--ls-cream)" : "transparent",
                      color: rIdx === idx ? "var(--ls-royal)" : "var(--ls-cream)",
                      fontSize: 12.5,
                      fontWeight: 700,
                      cursor: "pointer",
                    }}
                  >
                    Riddle {rIdx + 1}
                  </button>
                ))}
              </div>
            </div>
          </section>
          <OrnamentalSectionEdge variant="scallop-stamp" />
        </div>

        {/* Open Warm Cream Riddle Arena + Street Cow Blended Directly on Cream */}
        <section
          className="ls-container ls-editorial-split"
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1.18fr) minmax(240px, 0.82fr)",
            gap: "clamp(28px, 4vw, 56px)",
            alignItems: "center",
          }}
        >
          <div>
            <p
              style={{
                margin: "0 0 20px",
                fontSize: 15.5,
                lineHeight: 1.55,
                color: "var(--ls-ink-secondary)",
                maxWidth: 540,
              }}
            >
              Quick logic puzzles, number patterns, and spatial direction riddles
              on Study Street. Solve each riddle to earn <strong>+15 XP</strong>!
            </p>

            {/* Open Question & Options (Only functional buttons framed, no outer riddle box) */}
            <div style={{ marginBottom: 24 }}>
              <p
                style={{
                  margin: "0 0 18px",
                  paddingTop: 18,
                  borderTop: "1.5px solid rgba(7, 80, 170, 0.22)",
                  fontSize: 19,
                  fontWeight: 700,
                  color: "var(--ls-royal)",
                  lineHeight: 1.45,
                }}
              >
                {current.question}
              </p>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 12,
                }}
              >
                {current.options.map((opt, i) => {
                  const isSelected = selected === i;
                  const isCorrect =
                    selected !== null && i === current.correctIndex;
                  const isWrong = isSelected && !isCorrect;

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={selected !== null}
                      onClick={() => handleSelect(i)}
                      style={{
                        padding: "14px 18px",
                        borderRadius: 12,
                        border: isCorrect
                          ? "2px solid #15803d"
                          : isWrong
                            ? "2px solid #b91c1c"
                            : "1.5px solid rgba(7, 80, 170, 0.24)",
                        backgroundColor: isCorrect
                          ? "var(--ls-mint)"
                          : isWrong
                            ? "var(--ls-pink-soft)"
                            : "#ffffff",
                        color: "var(--ls-ink)",
                        fontSize: 15,
                        fontWeight: 700,
                        textAlign: "left",
                        cursor: selected !== null ? "default" : "pointer",
                        transition: "transform 0.16s ease",
                      }}
                    >
                      {String.fromCharCode(65 + i)}. {opt}
                    </button>
                  );
                })}
              </div>

              {selected !== null && (
                <div
                  style={{
                    marginTop: 18,
                    padding: "12px 0 12px 16px",
                    borderLeft:
                      selected === current.correctIndex
                        ? "3px solid var(--ls-mint-strong)"
                        : "3px solid var(--ls-pink-deep)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 16,
                    fontSize: 14,
                    color: "var(--ls-ink)",
                  }}
                >
                  <div>
                    <strong
                      style={{
                        display: "block",
                        color:
                          selected === current.correctIndex
                            ? "var(--ls-mint-ink)"
                            : "var(--ls-pink-deep)",
                        marginBottom: 2,
                      }}
                    >
                      {selected === current.correctIndex
                        ? "✓ Spot on! (+15 XP earned)"
                        : "Not quite — here is how it works:"}
                    </strong>
                    <span>{current.explanation}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSelected(null);
                      setIdx((p) => (p + 1) % RIDDLES.length);
                    }}
                    className="ls-btn ls-btn-primary ls-btn-sm"
                  >
                    Next Riddle →
                  </button>
                </div>
              )}
            </div>

            <Link
              href="/saa-boo-three?subject=mathematics&from=/mental-ability"
              className="ls-btn ls-btn-primary ls-btn-lg"
            >
              <span>Let&apos;s Revise!</span>
              <ArrowRightIcon size={16} />
            </Link>
          </div>

          {/* Right: Wandering Isometric Street Cow Standing Directly on Warm Cream (Zero Container Box) */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 12,
            }}
          >
            <img
              src="/figma/assets/mental-ability-img-0.png"
              alt="Mental Ability Cow"
              style={{
                width: "100%",
                maxWidth: 340,
                maxHeight: 340,
                objectFit: "contain",
                mixBlendMode: "multiply",
              }}
            />
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                fontSize: 12.5,
                fontWeight: 800,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: "var(--ls-royal)",
              }}
            >
              <CompassIcon size={14} /> Study Street Brain Warm-Up
            </span>
          </div>
        </section>
      </div>
    </StreetShell>
  );
}

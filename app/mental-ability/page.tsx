"use client";

import React, { useState } from "react";
import Link from "next/link";
import { StreetShell } from "@/components/StreetShell";
import { useLearning } from "@/components/LearningProvider";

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
    <StreetShell bg="#ffffff" backHref="/hub" backLabel="Back to Study Street">
      {/* Matches Figma mental-ability.svg: Left interactive riddle + CTA, Right isometric Cow */}
      <div
        style={{
          flex: 1,
          display: "grid",
          gridTemplateColumns: "1.18fr 0.82fr",
          gap: 36,
          alignItems: "center",
          padding: "12px 0",
        }}
      >
        <div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: 8,
              marginBottom: 12,
            }}
          >
            <span className="ls-badge ls-badge-mint">
              ✦ MENTAL ABILITY • {current.category}
            </span>

            <div style={{ display: "inline-flex", gap: 6 }}>
              {RIDDLES.map((r, rIdx) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => {
                    setIdx(rIdx);
                    setSelected(null);
                  }}
                  className={`ls-btn ls-btn-sm ${
                    rIdx === idx ? "ls-btn-primary" : "ls-btn-ghost"
                  }`}
                  style={{ minHeight: 28, padding: "0 10px", fontSize: 11 }}
                >
                  Riddle {rIdx + 1}
                </button>
              ))}
            </div>
          </div>

          <h1 className="ls-display" style={{ marginBottom: 10 }}>
            Mental <span className="ls-display-accent">Ability</span>
          </h1>

          <p
            className="ls-body"
            style={{
              marginBottom: 22,
              maxWidth: 540,
            }}
          >
            Quick logic puzzles, number patterns, and spatial direction riddles
            on Study Street. Solve each riddle to earn <strong>+15 XP</strong>!
          </p>

          {/* Interactive Riddle Card */}
          <div
            className="ls-card"
            style={{
              backgroundColor: "var(--ls-blue-soft)",
              border: "1px solid #d8e2f7",
              marginBottom: 22,
            }}
          >
            <p
              style={{
                margin: "0 0 16px",
                fontSize: 17,
                fontWeight: 700,
                color: "var(--ls-ink)",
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
                      borderRadius: 14,
                      border: isCorrect
                        ? "2px solid #15803d"
                        : isWrong
                          ? "2px solid #b91c1c"
                          : "1.5px solid rgba(15, 16, 20, 0.12)",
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
                      boxShadow: "var(--ls-shadow-xs)",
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
                  marginTop: 16,
                  padding: "12px 16px",
                  borderRadius: 14,
                  backgroundColor: "#ffffff",
                  border: "1px solid var(--ls-line)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 14,
                  fontSize: 13.5,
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
                          : "var(--ls-pink-ink)",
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
            <span>Let’s Revise!</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        {/* Right: Figma Isometric Street Cow Illustration */}
        <div
          style={{
            padding: 28,
            borderRadius: 32,
            backgroundColor: "#f7faf4",
            border: "1px solid #e3eedb",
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
            }}
          />
          <span className="ls-badge ls-badge-mint">
            🐄 Study Street Brain Warm-Up
          </span>
        </div>
      </div>
    </StreetShell>
  );
}

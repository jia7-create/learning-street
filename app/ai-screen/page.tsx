"use client";

import React, { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { StreetShell } from "@/components/StreetShell";
import { FigmaAiAuntyArt } from "@/components/FigmaArt";
import { useLearning } from "@/components/LearningProvider";
import { getSubjectsForClass } from "@/lib/curriculum";
import { readStudySession, type SessionRoundRecord } from "@/lib/study-session";
import { ArrowRightIcon, ChatIcon, EditorialStar } from "@/components/StreetIcons";

interface ChatMessage {
  role: "aunty" | "student";
  text: string;
  relatedLink?: { label: string; href: string };
}

interface WeakConceptGroup {
  conceptId: string;
  conceptTitle: string;
  subjectSlug: string;
  subjectName: string;
  mistakes: number;
  wrongRounds: SessionRoundRecord[];
}

export default function AiScreenPage() {
  const { learner, attempts, markConceptMastered } = useLearning();
  const classLevel = learner?.classLevel || Number(learner?.grade) || 6;
  const board = learner?.board || "CBSE";
  const firstName = learner?.name?.split(" ")[0] || "beta";
  const allSubjects = useMemo(
    () => getSubjectsForClass(classLevel, board),
    [classLevel, board]
  );

  const allConcepts = useMemo(
    () =>
      allSubjects.flatMap((s) =>
        s.chapters.flatMap((ch) =>
          ch.concepts.map((c) => ({
            ...c,
            subjectId: s.id,
            subjectSlug: s.slug,
            subjectName: s.name,
            houseName: s.houseName,
            chapterTitle: ch.title,
          }))
        )
      ),
    [allSubjects]
  );

  const [weakConcepts, setWeakConcepts] = useState<WeakConceptGroup[]>([]);
  const [revisedIds, setRevisedIds] = useState<string[]>([]);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "aunty",
      text: `Yes ${firstName}, how can I help you today? Ask me about any concept from your Biology, Maths, English, or History House and I’ll explain it step-by-step.`,
    },
  ]);
  const [input, setInput] = useState("");
  const listRef = useRef<HTMLDivElement>(null);

  const reviseSingleWeakConcept = (group: WeakConceptGroup) => {
    const matched = allConcepts.find(
      (c) =>
        c.id === group.conceptId ||
        c.title.toLowerCase() === group.conceptTitle.toLowerCase()
    );
    const sampleWrong = group.wrongRounds[0];

    const breakdownLines = [
      `Let’s revise "${group.conceptTitle}" (${group.subjectName}) together, ${firstName}!`,
      sampleWrong
        ? `\n1. What tripped you up in the game:\nTask: "${sampleWrong.prompt}"\n• Your choice: "${sampleWrong.selectedAnswer}"\n• Correct answer: "${sampleWrong.correctAnswer}"`
        : "",
      matched
        ? `\n2. Core Concept Step-by-Step:\n• ${matched.keyFacts.join("\n• ")}`
        : sampleWrong
          ? `\n2. Explanation:\n${sampleWrong.explanation}\nWatch out for: ${sampleWrong.misconception}`
          : "",
    ]
      .filter(Boolean)
      .join("\n");

    setMessages((prev) => [
      ...prev,
      {
        role: "student",
        text: `Help me revise ${group.conceptTitle} (${group.mistakes} ${
          group.mistakes === 1 ? "mistake" : "mistakes"
        })`,
      },
      {
        role: "aunty",
        text: breakdownLines,
        relatedLink: {
          label: `Practise ${group.conceptTitle} in a Game →`,
          href: `/saa-boo-three?subject=${group.subjectSlug}&concept=${group.conceptId}&from=/ai-screen`,
        },
      },
    ]);

    if (!revisedIds.includes(group.conceptId)) {
      setRevisedIds((prev) => [...prev, group.conceptId]);
      markConceptMastered(group.conceptId, 5);
    }
  };

  const reviseAllWeakConcepts = (groups: WeakConceptGroup[]) => {
    if (!groups.length) return;
    const summaryBlocks = groups.map((g, idx) => {
      const matched = allConcepts.find((c) => c.id === g.conceptId);
      const sample = g.wrongRounds[0];
      return `${idx + 1}. ${g.conceptTitle} (${g.mistakes} ${
        g.mistakes === 1 ? "mistake" : "mistakes"
      }):\n• Key Idea: ${
        matched?.summary || sample?.explanation || "Review the core rule."
      }\n• Common Mix-up to Avoid: ${
        sample?.misconception || matched?.keyFacts[2] || ""
      }`;
    });

    setMessages((prev) => [
      ...prev,
      {
        role: "student",
        text: `Yes, please revise ${groups
          .map((g) => g.conceptTitle)
          .join(" and ")} with me!`,
      },
      {
        role: "aunty",
        text: `Here is your step-by-step revision guide for the concepts from your game session:\n\n${summaryBlocks.join(
          "\n\n"
        )}`,
        relatedLink: {
          label: `Play another round on ${groups[0].subjectName} →`,
          href: `/saa-boo-three?subject=${groups[0].subjectSlug}&concept=${groups[0].conceptId}&from=/ai-screen`,
        },
      },
    ]);

    groups.forEach((g) => markConceptMastered(g.conceptId, 5));
    setRevisedIds(groups.map((g) => g.conceptId));
  };

  const answerPrompt = (rawPrompt: string) => {
    const prompt = rawPrompt.trim();
    if (!prompt) return;

    const lower = prompt.toLowerCase();
    const matched = allConcepts.find(
      (c) =>
        lower.includes(c.title.toLowerCase()) ||
        c.title
          .toLowerCase()
          .split(/\s+/)
          .some((w) => w.length > 3 && lower.includes(w)) ||
        c.summary.toLowerCase().includes(lower)
    );

    let replyText = "";
    let relatedLink: { label: string; href: string } | undefined;

    if (matched) {
      replyText = `${matched.title} (${matched.houseName}):\n${matched.summary}\n\n• ${matched.keyFacts.join(
        "\n• "
      )}`;
      relatedLink = {
        label: `Revise ${matched.title} in a Game →`,
        href: `/saa-boo-three?subject=${matched.subjectSlug}&concept=${matched.id}&from=/ai-screen`,
      };
    } else if (lower.includes("mistake") || lower.includes("repeat")) {
      if (weakConcepts.length > 0) {
        reviseAllWeakConcepts(weakConcepts);
        return;
      }
      const pick = allConcepts[0];
      replyText = `Let’s review "${pick.title}" from ${pick.houseName}: ${
        pick.summary
      }\nRemember: ${pick.keyFacts[2] || pick.keyFacts[0]}`;
      relatedLink = {
        label: `Visit ${pick.houseName} →`,
        href: `/subjects/${pick.subjectSlug}`,
      };
    } else {
      const sampleList = allConcepts
        .slice(0, 6)
        .map((c) => c.title)
        .join(", ");
      replyText = `I can help explain any concept from your street houses — try asking about: ${sampleList}.`;
    }

    setMessages((prev) => [
      ...prev,
      { role: "student", text: prompt },
      { role: "aunty", text: replyText, relatedLink },
    ]);
  };

  // Load wrong answers from the latest study session or attempts automatically
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q");
    const session = readStudySession();
    const rounds = session?.roundResults || [];
    const wrongRounds = rounds.filter((r) => !r.correct);

    const groupedMap = new Map<string, WeakConceptGroup>();
    for (const r of wrongRounds) {
      const existing = groupedMap.get(r.conceptId);
      if (existing) {
        existing.mistakes += 1;
        existing.wrongRounds.push(r);
      } else {
        groupedMap.set(r.conceptId, {
          conceptId: r.conceptId,
          conceptTitle: r.conceptTitle,
          subjectSlug: r.subjectSlug || session?.subjectSlug || "science",
          subjectName: r.subjectName || "Science",
          mistakes: 1,
          wrongRounds: [r],
        });
      }
    }

    if (groupedMap.size === 0 && attempts.length > 0) {
      const failedAttempts = attempts.filter((a) => !a.correct).slice(0, 4);
      for (const a of failedAttempts) {
        const matched = allConcepts.find((c) => c.id === a.conceptId);
        const existing = groupedMap.get(a.conceptId);
        if (existing) {
          existing.mistakes += 1;
        } else {
          groupedMap.set(a.conceptId, {
            conceptId: a.conceptId,
            conceptTitle: a.conceptTitle,
            subjectSlug: matched?.subjectSlug || "science",
            subjectName: a.subject,
            mistakes: 1,
            wrongRounds: [],
          });
        }
      }
    }

    const groups = Array.from(groupedMap.values());
    setWeakConcepts(groups);

    if (groups.length > 0) {
      const namesList = groups.map((g) => g.conceptTitle).join(" and ");
      setMessages([
        {
          role: "aunty",
          text: `AI Aunty noticed you struggled with ${namesList}. Would you like to revise these concepts? Click a concept chip or "Revise All Weak Concepts" and I’ll walk you through what went wrong step-by-step!`,
        },
      ]);
    } else if (q) {
      answerPrompt(q);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allConcepts.length]);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    const q = input;
    setInput("");
    answerPrompt(q);
  };

  return (
    <StreetShell fullBleed bg="var(--ls-cream)" backHref="/hub" backLabel="Back to Study Street">
      <div style={{ display: "flex", flexDirection: "column", gap: "clamp(28px, 4vw, 44px)" }}>
        {/* ============================================================
            1. EDGE-TO-EDGE ROYAL BLUE AI AUNTY NEIGHBOURHOOD MENTOR SPREAD
            ============================================================ */}
        <section
          className="ls-band-royal-spread"
          style={{ padding: "clamp(28px, 4vw, 48px) 0" }}
        >
          <div
            className="ls-container ls-hero-split"
            style={{
              display: "grid",
              gridTemplateColumns:
                weakConcepts.length > 0 ? "1.05fr 0.95fr" : "1.2fr 0.8fr",
              gap: "clamp(24px, 4vw, 48px)",
              alignItems: "center",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 22, flexWrap: "wrap" }}>
              <div
                style={{
                  width: 146,
                  height: 120,
                  borderRadius: "80px 80px 20px 20px",
                  backgroundColor: "var(--ls-cream)",
                  padding: 8,
                  flexShrink: 0,
                }}
              >
                <FigmaAiAuntyArt />
              </div>
              <div>
                <span
                  className="ls-ed-kicker"
                  style={{ color: "#E6CFCB", marginBottom: 6 }}
                >
                  <EditorialStar size={11} /> NEIGHBOURHOOD MENTOR • CLASS{" "}
                  {classLevel} •{" "}
                  {board === "ICSE"
                    ? classLevel >= 11
                      ? "ISC (CISCE)"
                      : "ICSE (CISCE)"
                    : "CBSE (NCERT)"}
                </span>

                <h1
                  className="ls-h1"
                  style={{
                    color: "var(--ls-cream)",
                    marginTop: 6,
                    marginBottom: 8,
                  }}
                >
                  Ask AI Aunty
                </h1>
                <p
                  style={{
                    margin: 0,
                    fontSize: 14.5,
                    color: "rgba(255, 248, 220, 0.88)",
                    lineHeight: 1.55,
                    maxWidth: 460,
                  }}
                >
                  Warm, step-by-step explanations, street analogies, and guided
                  revision for any tricky concept.
                </p>
              </div>
            </div>

            {/* Automatic Weak Concepts Revision Queue (Populated from Game Session) */}
            {weakConcepts.length > 0 ? (
              <div
                style={{
                  paddingLeft: 24,
                  borderLeft: "1.5px solid rgba(255, 248, 220, 0.28)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 10,
                    marginBottom: 8,
                  }}
                >
                  <span className="ls-ed-kicker" style={{ color: "var(--ls-yellow)" }}>
                    ★ SESSION WRONG ANSWERS LOADED
                  </span>
                  <button
                    type="button"
                    onClick={() => reviseAllWeakConcepts(weakConcepts)}
                    className="ls-btn ls-btn-sm"
                    style={{
                      minHeight: 30,
                      padding: "0 14px",
                      backgroundColor: "var(--ls-cream)",
                      color: "var(--ls-royal)",
                      borderColor: "var(--ls-cream)",
                    }}
                  >
                    Revise All Weak Concepts →
                  </button>
                </div>

                <p
                  style={{
                    margin: "0 0 10px",
                    fontSize: 13.5,
                    color: "rgba(255, 248, 220, 0.92)",
                  }}
                >
                  AI Aunty noticed you struggled with{" "}
                  <strong>
                    {weakConcepts.map((w) => w.conceptTitle).join(" and ")}
                  </strong>
                  . Click below to revise (+5 XP each):
                </p>

                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {weakConcepts.map((w) => {
                    const isDone = revisedIds.includes(w.conceptId);
                    return (
                      <button
                        key={w.conceptId}
                        type="button"
                        onClick={() => reviseSingleWeakConcept(w)}
                        className="ls-btn ls-btn-sm"
                        style={{
                          minHeight: 32,
                          backgroundColor: isDone
                            ? "var(--ls-mint)"
                            : "rgba(255, 248, 220, 0.16)",
                          color: isDone ? "var(--ls-mint-ink)" : "var(--ls-cream)",
                          border: "1px solid rgba(255, 248, 220, 0.4)",
                        }}
                      >
                        {isDone ? "✓ " : "↻ "}
                        {w.conceptTitle} ({w.mistakes}{" "}
                        {w.mistakes === 1 ? "mistake" : "mistakes"}) →
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <span
                aria-hidden="true"
                className="ls-outlined-num"
                style={{
                  justifySelf: "end",
                  WebkitTextStroke: "1.5px rgba(255, 248, 220, 0.24)",
                }}
              >
                04
              </span>
            )}
          </div>
        </section>

        {/* ============================================================
            2. TWO-COLUMN CONVERSATION & UNBOXED DOUBT STARTERS ON CREAM
            ============================================================ */}
        <section
          className="ls-container ls-editorial-split"
          style={{
            display: "grid",
            gridTemplateColumns: "1.35fr 0.65fr",
            gap: "clamp(24px, 3.5vw, 44px)",
            alignItems: "start",
          }}
        >
          {/* Left: Functional Conversational Chat Container */}
          <div
            style={{
              backgroundColor: "#ffffff",
              borderRadius: 20,
              border: "1.5px solid var(--ls-royal-line)",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {/* Chat Header */}
            <div
              style={{
                padding: "14px 20px",
                backgroundColor: "var(--ls-cream-alt)",
                borderBottom: "1px solid rgba(7, 80, 170, 0.16)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: "50%",
                    backgroundColor: "var(--ls-royal)",
                    color: "var(--ls-cream)",
                    display: "grid",
                    placeItems: "center",
                  }}
                >
                  <ChatIcon size={16} />
                </span>
                <div>
                  <strong style={{ display: "block", fontSize: 14, color: "var(--ls-royal)" }}>
                    AI Study Aunty
                  </strong>
                  <span style={{ fontSize: 11.5, color: "var(--ls-muted)" }}>
                    Patient neighbourhood explanations • Class {classLevel}{" "}
                    {board}
                  </span>
                </div>
              </div>

              <span style={{ fontSize: 11.5, fontWeight: 700, color: "var(--ls-mint-strong)" }}>
                ● Ready to help
              </span>
            </div>

            {/* Messages Container */}
            <div
              ref={listRef}
              style={{
                maxHeight: 340,
                minHeight: 250,
                overflowY: "auto",
                padding: "18px 20px",
                display: "flex",
                flexDirection: "column",
                gap: 12,
                backgroundColor: "#ffffff",
              }}
            >
              {messages.map((m, i) => (
                <div
                  key={i}
                  style={{
                    alignSelf: m.role === "student" ? "flex-end" : "flex-start",
                    maxWidth: "86%",
                    padding: "14px 18px",
                    borderRadius:
                      m.role === "student"
                        ? "16px 16px 4px 16px"
                        : "16px 16px 16px 4px",
                    backgroundColor:
                      m.role === "student"
                        ? "var(--ls-royal)"
                        : "var(--ls-cream)",
                    color: m.role === "student" ? "var(--ls-cream)" : "var(--ls-ink)",
                    fontSize: 13.5,
                    lineHeight: 1.55,
                    whiteSpace: "pre-line",
                    border:
                      m.role === "student"
                        ? "none"
                        : "1px solid rgba(7, 80, 170, 0.14)",
                  }}
                >
                  <strong
                    style={{
                      display: "block",
                      fontSize: 11,
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                      marginBottom: 4,
                      opacity: 0.78,
                    }}
                  >
                    {m.role === "aunty" ? "AI Aunty" : firstName}
                  </strong>
                  <div>{m.text}</div>
                  {m.relatedLink && (
                    <Link
                      href={m.relatedLink.href}
                      className="ls-btn ls-btn-primary ls-btn-sm"
                      style={{ marginTop: 10 }}
                    >
                      {m.relatedLink.label}
                    </Link>
                  )}
                </div>
              ))}
            </div>

            {/* Bottom Prompt Input Bar */}
            <form
              onSubmit={handleSubmit}
              style={{
                padding: "12px 16px",
                backgroundColor: "var(--ls-cream-alt)",
                borderTop: "1px solid rgba(7, 80, 170, 0.16)",
                display: "flex",
                gap: 10,
              }}
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={`Ask AI Aunty any Class ${classLevel} ${board} question...`}
                className="ls-input"
                style={{ borderRadius: 999, paddingLeft: 18 }}
              />
              <button
                type="submit"
                className="ls-btn ls-btn-primary"
                style={{ borderRadius: 999, padding: "0 22px" }}
              >
                <span>Ask Aunty</span>
                <ArrowRightIcon size={14} />
              </button>
            </form>
          </div>

          {/* Right: Open Editorial Doubt Starters (Unboxed) */}
          <div
            className="ls-editorial-pane-right"
            style={{
              paddingLeft: 24,
              borderLeft: "1.5px solid rgba(7, 80, 170, 0.22)",
              display: "flex",
              flexDirection: "column",
              gap: 18,
            }}
          >
            <div>
              <span className="ls-ed-kicker">ONE-CLICK DOUBT STARTERS</span>
              <h2 className="ls-h2" style={{ marginTop: 4, fontSize: 24 }}>
                What should AI Aunty explain?
              </h2>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                borderTop: "1px solid rgba(7, 80, 170, 0.14)",
              }}
            >
              <button
                type="button"
                onClick={() =>
                  answerPrompt(
                    `Explain ${
                      weakConcepts[0]?.conceptTitle ||
                      allConcepts[0]?.title ||
                      "Roots"
                    } in more depth with examples`
                  )
                }
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 10,
                  width: "100%",
                  textAlign: "left",
                  padding: "14px 2px",
                  border: "none",
                  borderBottom: "1px solid rgba(7, 80, 170, 0.14)",
                  background: "transparent",
                  color: "var(--ls-ink)",
                  fontSize: 13.5,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                <span>
                  Explain{" "}
                  <strong style={{ color: "var(--ls-royal)" }}>
                    {weakConcepts[0]?.conceptTitle ||
                      allConcepts[0]?.title ||
                      "a concept"}
                  </strong>{" "}
                  with street examples
                </span>
                <ArrowRightIcon size={14} />
              </button>

              <button
                type="button"
                onClick={() => answerPrompt("Review my repeated mistakes")}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 10,
                  width: "100%",
                  textAlign: "left",
                  padding: "14px 2px",
                  border: "none",
                  borderBottom: "1px solid rgba(7, 80, 170, 0.14)",
                  background: "transparent",
                  color: "var(--ls-pink-deep)",
                  fontSize: 13.5,
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                <span>Review my repeated mistakes from today&apos;s session</span>
                <ArrowRightIcon size={14} />
              </button>
            </div>

            <div>
              <span
                className="ls-ed-kicker"
                style={{ fontSize: 10, marginBottom: 10, display: "block" }}
              >
                POPULAR TOPICS ON YOUR STREET
              </span>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 14px" }}>
                {allConcepts.slice(0, 8).map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => answerPrompt(`Explain ${c.title}`)}
                    style={{
                      background: "transparent",
                      border: "none",
                      borderBottom: "1px solid rgba(7, 80, 170, 0.35)",
                      padding: "2px 0",
                      fontSize: 13,
                      fontWeight: 700,
                      color: "var(--ls-royal)",
                      cursor: "pointer",
                    }}
                  >
                    {c.title}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </StreetShell>
  );
}

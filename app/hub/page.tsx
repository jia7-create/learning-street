"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { StreetShell } from "@/components/StreetShell";
import {
  FigmaStreetScene,
  FigmaHouseArt,
  FigmaSubjectMotifBadge,
  FigmaAiAuntyArt,
} from "@/components/FigmaArt";
import { useLearning } from "@/components/LearningProvider";
import { getSubjectsForClass } from "@/lib/curriculum";

const HOUSE_MAP_POSITIONS: Record<
  string,
  {
    top: string;
    left?: string;
    right?: string;
    pillBg: string;
    pillText: string;
    spotClass: string;
  }
> = {
  biology: {
    top: "12%",
    left: "18%",
    pillBg: "#dff7ea",
    pillText: "#14532d",
    spotClass: "ls-house-spot-biology",
  },
  maths: {
    top: "38%",
    left: "4%",
    pillBg: "#e3eaf8",
    pillText: "#1e293b",
    spotClass: "ls-house-spot-maths",
  },
  english: {
    top: "56%",
    right: "14%",
    pillBg: "#fde4ea",
    pillText: "#591629",
    spotClass: "ls-house-spot-english",
  },
  history: {
    top: "18%",
    right: "10%",
    pillBg: "#fef3c7",
    pillText: "#5c3c00",
    spotClass: "ls-house-spot-history",
  },
};

export default function Hub() {
  const router = useRouter();
  const { learner, progress, addSubjectHouse, saveLearner, ready } =
    useLearning();
  const [addHouseOpen, setAddHouseOpen] = useState(false);
  const [customSvgMap, setCustomSvgMap] = useState<Record<string, string>>(
    () => {
      if (typeof window !== "undefined") {
        try {
          const raw = localStorage.getItem("learning-street-custom-house-svgs");
          return raw ? JSON.parse(raw) : {};
        } catch {
          return {};
        }
      }
      return {};
    }
  );

  const classLevel = learner?.classLevel || Number(learner?.grade) || 6;
  const board = learner?.board || "CBSE";
  const firstName = learner?.name?.split(" ")[0] || "Jia";

  const allSubjects = useMemo(
    () => getSubjectsForClass(classLevel, board),
    [classLevel, board]
  );

  const enrolledIds = useMemo(() => {
    if (learner?.enrolledSubjects?.length) return learner.enrolledSubjects;
    return ["maths", "biology", "english"];
  }, [learner]);

  const enrolledSubjects = useMemo(
    () => allSubjects.filter((s) => enrolledIds.includes(s.id)),
    [allSubjects, enrolledIds]
  );

  const unbuiltSubjects = useMemo(
    () => allSubjects.filter((s) => !enrolledIds.includes(s.id)),
    [allSubjects, enrolledIds]
  );

  // Determine "What should I do next?" for Progress & Revision handoff
  const nextRecommendation = useMemo(() => {
    for (const s of enrolledSubjects) {
      const allC = s.chapters.flatMap((ch) => ch.concepts);
      const done = allC.filter((c) =>
        progress.masteredConcepts.includes(c.id)
      ).length;
      const pct = allC.length ? Math.round((done / allC.length) * 100) : 0;
      const nextConcept = allC.find(
        (c) => !progress.masteredConcepts.includes(c.id)
      );
      if (nextConcept) {
        return {
          subject: s,
          pct,
          nextConcept,
        };
      }
    }
    const fallback = enrolledSubjects[0] || allSubjects[0];
    return {
      subject: fallback,
      pct: 100,
      nextConcept: fallback.chapters[0].concepts[0],
    };
  }, [enrolledSubjects, allSubjects, progress.masteredConcepts]);

  const totalStreetConcepts = useMemo(
    () =>
      enrolledSubjects.reduce(
        (sum, s) =>
          sum + s.chapters.reduce((cSum, ch) => cSum + ch.concepts.length, 0),
        0
      ),
    [enrolledSubjects]
  );

  const totalStreetMastered = useMemo(
    () =>
      enrolledSubjects.reduce(
        (sum, s) =>
          sum +
          s.chapters.reduce(
            (cSum, ch) =>
              cSum +
              ch.concepts.filter((c) =>
                progress.masteredConcepts.includes(c.id)
              ).length,
            0
          ),
        0
      ),
    [enrolledSubjects, progress.masteredConcepts]
  );

  const overallStreetPct =
    totalStreetConcepts > 0
      ? Math.round((totalStreetMastered / totalStreetConcepts) * 100)
      : 0;

  const handleUploadCustomSvg = (subjectId: string, file: File | null) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || "");
      const next = { ...customSvgMap, [subjectId]: dataUrl };
      setCustomSvgMap(next);
      try {
        localStorage.setItem(
          "learning-street-custom-house-svgs",
          JSON.stringify(next)
        );
      } catch {
        // ignore storage quota errors
      }
    };
    reader.readAsDataURL(file);
  };

  if (!ready) {
    return (
      <StreetShell>
        <div style={{ padding: "40px 0", fontSize: 15, color: "#666" }}>
          Opening your street…
        </div>
      </StreetShell>
    );
  }

  const revisePrimaryHref = `/saa-boo-three?subject=${nextRecommendation.subject.slug}&concept=${nextRecommendation.nextConcept.id}&from=/hub`;

  return (
    <StreetShell bg="#ffffff">
      <div className="ls-hub-page">
        {/* ============================================================
            1. FIGMA NEIGHBOURHOOD HERO:
               Left Editorial Intro + Central/Right Isometric Street
            ============================================================ */}
        <section className="ls-hub-hero">
          {/* Left: Introductory Section ("Revision is a game on Study Street.") */}
          <div className="ls-hub-intro">
            <div className="ls-hub-context-row">
              <span className="ls-badge ls-badge-mint">
                ✦ {firstName.toUpperCase()}&apos;S NEIGHBOURHOOD • CLASS{" "}
                {classLevel} •{" "}
                {board === "ICSE"
                  ? classLevel >= 11
                    ? "ISC (CISCE)"
                    : "ICSE (CISCE)"
                  : "CBSE (NCERT)"}
              </span>
            </div>

            <h1 className="ls-hub-title">
              Revision is a{" "}
              <span className="ls-hub-title-pink">game</span> on Study Street.
            </h1>

            <p className="ls-hub-subtitle">
              Welcome back, <strong>{firstName}</strong>! Step inside your{" "}
              <strong>Maths</strong>, <strong>Biology</strong>,{" "}
              <strong>English</strong>, or <strong>History</strong> House, hop
              across concept stones, and play street games with AI Aunty right
              around the corner.
            </p>

            {/* Prominent "Let's Revise!" CTA + Browse Houses Action */}
            <div className="ls-hub-cta-row">
              <Link href={revisePrimaryHref} className="ls-hub-revise-btn">
                <span>Let&apos;s Revise!</span>
                <span aria-hidden="true" style={{ fontSize: 22 }}>
                  →
                </span>
              </Link>

              <Link
                href="/subjects"
                className="ls-btn ls-btn-secondary"
                style={{ minHeight: 60, padding: "0 22px", borderRadius: 16 }}
              >
                Explore All Houses
              </Link>
            </div>

            {/* Compact Progress Preview Connected to /progress & 1-Click Revision */}
            <div className="ls-hub-progress-preview">
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 10,
                }}
              >
                <span className="ls-eyebrow" style={{ color: "#2d4379" }}>
                  🗼 NEIGHBOURHOOD PROGRESS • {overallStreetPct}% MASTERED
                </span>
                <Link
                  href="/progress"
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: "var(--ls-blue-strong)",
                    textDecoration: "none",
                  }}
                >
                  Open Progress →
                </Link>
              </div>

              {/* Progress Bar */}
              <div
                style={{
                  height: 6,
                  borderRadius: 999,
                  backgroundColor: "#ffffff",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${Math.max(overallStreetPct, 6)}%`,
                    height: "100%",
                    backgroundColor: "var(--ls-pink)",
                    borderRadius: 999,
                  }}
                />
              </div>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 10,
                  fontSize: 12.5,
                  color: "var(--ls-ink-secondary)",
                }}
              >
                <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  <span>
                    <strong style={{ color: "var(--ls-ink)" }}>
                      {progress.xp} XP
                    </strong>
                  </span>
                  <span>•</span>
                  <span>
                    <strong style={{ color: "var(--ls-ink)" }}>
                      {progress.masteredConcepts.length}
                    </strong>{" "}
                    stones
                  </span>
                  <span>•</span>
                  <span>
                    <strong style={{ color: "var(--ls-ink)" }}>
                      {progress.streak}d
                    </strong>{" "}
                    streak
                  </span>
                </div>

                <Link
                  href={revisePrimaryHref}
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: "var(--ls-ink)",
                    textDecoration: "underline",
                  }}
                >
                  Up next: {nextRecommendation.nextConcept.title} →
                </Link>
              </div>
            </div>
          </div>

          {/* Central & Right: Large Colourful Isometric Neighbourhood with Interactive Labelled Houses */}
          <div className="ls-hub-street-stage">
            <div className="ls-hub-street-artwork">
              <FigmaStreetScene />
            </div>

            {/* Individual Labelled Houses Positioned Directly Across the Isometric Street */}
            {allSubjects.map((subj) => {
              const pos =
                HOUSE_MAP_POSITIONS[subj.id] || HOUSE_MAP_POSITIONS.maths;
              const isBuilt = enrolledIds.includes(subj.id);
              const concepts = subj.chapters.flatMap((c) => c.concepts);
              const done = concepts.filter((c) =>
                progress.masteredConcepts.includes(c.id)
              ).length;
              const pct =
                concepts.length > 0
                  ? Math.round((done / concepts.length) * 100)
                  : 0;

              return (
                <Link
                  key={subj.id}
                  href={`/subjects/${subj.slug}`}
                  className="ls-house-hotspot"
                  style={{
                    top: pos.top,
                    left: pos.left,
                    right: pos.right,
                    backgroundColor: pos.pillBg,
                    color: pos.pillText,
                    opacity: isBuilt ? 1 : 0.88,
                  }}
                  title={`Enter ${subj.houseName} (${subj.name})`}
                >
                  <div>
                    <span style={{ display: "block", lineHeight: 1.15 }}>
                      {subj.houseName.replace(/^The\s+/i, "")}
                    </span>
                    <span className="ls-house-hotspot-sub">
                      {subj.name} • {pct}% mastered
                    </span>
                  </div>
                  <span className="ls-house-hotspot-arrow" aria-hidden="true">
                    ›
                  </span>
                </Link>
              );
            })}

            {/* Prominent Floating "Let's Revise!" Anchor on the Street (Matching Figma Learners Hub) */}
            <Link
              href={revisePrimaryHref}
              className="ls-street-floating-revise"
            >
              <span>Let&apos;s Revise!</span>
              <span aria-hidden="true" style={{ fontSize: 22 }}>
                →
              </span>
            </Link>

            {/* Walking Cow Moving Through the Entire Street as the Mental Ability Character */}
            <Link
              href="/mental-ability"
              className="ls-walking-cow-link"
              title="Catch the wandering street cow for Mental Ability Riddles!"
            >
              <span className="ls-walking-cow-badge">
                <span>🐄 Mental Ability</span>
                <span aria-hidden="true">›</span>
              </span>
              <img
                src="/figma/assets/mental-ability-img-0.png"
                alt="Walking Mental Ability Cow on Study Street"
                className="ls-walking-cow-sprite"
              />
            </Link>

            {/* Quick Street Plot Customization Pill at Bottom-Left of the Isometric Canvas */}
            <button
              type="button"
              onClick={() => setAddHouseOpen(true)}
              className="ls-btn ls-btn-ghost ls-btn-sm"
              style={{
                position: "absolute",
                left: "3%",
                bottom: "3%",
                zIndex: 5,
                borderRadius: 999,
                boxShadow: "0 6px 18px rgba(15, 23, 42, 0.08)",
              }}
            >
              🏘️{" "}
              {unbuiltSubjects.length > 0
                ? `+ Build ${unbuiltSubjects[0].houseName}`
                : "Customize Street Houses"}
            </button>
          </div>
        </section>

        {/* ============================================================
            2. INTERACTIVE SUBJECT HOUSES ALONG THE STREET
               (Isometric House Illustration + Rooftop Motif + Next Stone)
            ============================================================ */}
        <section>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-end",
              justifyContent: "space-between",
              gap: 12,
              marginBottom: 16,
            }}
          >
            <div>
              <span className="ls-eyebrow">STEP INSIDE A HOUSE</span>
              <h2 className="ls-h2" style={{ marginTop: 4 }}>
                Your Subject Neighbourhood
              </h2>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              {unbuiltSubjects.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => addSubjectHouse(s.id)}
                  className="ls-btn ls-btn-ghost ls-btn-sm"
                >
                  + Build {s.houseName}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setAddHouseOpen(true)}
                className="ls-btn ls-btn-secondary ls-btn-sm"
              >
                Manage / Upload House SVG
              </button>
            </div>
          </div>

          <div className="ls-neighbourhood-strip">
            {allSubjects.map((subj) => {
              const isBuilt = enrolledIds.includes(subj.id);
              const concepts = subj.chapters.flatMap((c) => c.concepts);
              const done = concepts.filter((c) =>
                progress.masteredConcepts.includes(c.id)
              ).length;
              const pct =
                concepts.length > 0
                  ? Math.round((done / concepts.length) * 100)
                  : 0;
              const nextUnmastered =
                concepts.find(
                  (c) => !progress.masteredConcepts.includes(c.id)
                ) || concepts[0];
              const pos =
                HOUSE_MAP_POSITIONS[subj.id] || HOUSE_MAP_POSITIONS.maths;
              const customSvg = customSvgMap[subj.id];

              return (
                <div
                  key={subj.id}
                  onClick={() => router.push(`/subjects/${subj.slug}`)}
                  className={`ls-house-spot ${pos.spotClass}`}
                  style={{
                    opacity: isBuilt ? 1 : 0.78,
                    border: isBuilt
                      ? "1px solid rgba(15, 16, 20, 0.06)"
                      : "1.5px dashed #b9c0ce",
                  }}
                >
                  {/* Top Row: Subject Syllabus Tag + Rooftop Motif Badge */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 8,
                    }}
                  >
                    <span
                      style={{
                        fontSize: 10.5,
                        fontWeight: 800,
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        color: "var(--ls-ink-secondary)",
                      }}
                    >
                      {subj.name} • {pct}%
                    </span>
                    <FigmaSubjectMotifBadge subjectId={subj.id} />
                  </div>

                  {/* Isometric Single-House Illustration with Rooftop Icon */}
                  <div
                    style={{
                      height: 155,
                      margin: "6px 0",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {customSvg ? (
                      <img
                        src={customSvg}
                        alt={subj.houseName}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "contain",
                        }}
                      />
                    ) : (
                      <FigmaHouseArt subjectId={subj.id} />
                    )}
                  </div>

                  {/* House Title, Next Hopscotch Stone & Direct Actions */}
                  <div>
                    <h3
                      style={{
                        margin: "0 0 4px",
                        fontSize: 19,
                        fontWeight: 700,
                        letterSpacing: "-0.02em",
                        color: "var(--ls-ink)",
                      }}
                    >
                      {subj.houseName}
                    </h3>

                    <p
                      style={{
                        margin: "0 0 10px",
                        fontSize: 12.5,
                        color: "var(--ls-ink-secondary)",
                        lineHeight: 1.4,
                      }}
                    >
                      {concepts.length} hopscotch stones •{" "}
                      {subj.chapters[0]?.title}
                    </p>

                    {/* Soft Progress Bar */}
                    <div
                      style={{
                        height: 5,
                        borderRadius: 999,
                        backgroundColor: "rgba(255, 255, 255, 0.78)",
                        overflow: "hidden",
                        marginBottom: 10,
                      }}
                    >
                      <div
                        style={{
                          width: `${Math.max(pct, 5)}%`,
                          height: "100%",
                          backgroundColor: "var(--ls-ink)",
                          borderRadius: 999,
                        }}
                      />
                    </div>

                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 8,
                        fontSize: 11.5,
                        marginBottom: 12,
                        color: "var(--ls-ink-secondary)",
                      }}
                    >
                      <span
                        style={{
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        Next: <strong>{nextUnmastered?.title}</strong>
                      </span>
                      <Link
                        href={`/saa-boo-three?subject=${subj.slug}&concept=${nextUnmastered?.id}&from=/hub`}
                        onClick={(e) => e.stopPropagation()}
                        style={{
                          fontWeight: 700,
                          color: "var(--ls-ink)",
                          textDecoration: "underline",
                          flexShrink: 0,
                        }}
                      >
                        ⚡ Revise
                      </Link>
                    </div>

                    {isBuilt ? (
                      <Link
                        href={`/subjects/${subj.slug}`}
                        onClick={(e) => e.stopPropagation()}
                        className="ls-btn ls-btn-primary ls-btn-sm"
                        style={{
                          width: "100%",
                          justifyContent: "space-between",
                        }}
                      >
                        <span>Step Inside House</span>
                        <span aria-hidden="true">→</span>
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          addSubjectHouse(subj.id);
                        }}
                        className="ls-btn ls-btn-ghost ls-btn-sm"
                        style={{
                          width: "100%",
                          justifyContent: "space-between",
                        }}
                      >
                        <span>+ Build on Street</span>
                        <span aria-hidden="true">→</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ============================================================
            3. CHARACTER-LED NEIGHBOURHOOD INTERACTIONS
               (AI Aunty Companion, Saa-Boo-Three Hand Toss, Mental Ability Cow)
            ============================================================ */}
        <section className="ls-companions-grid">
          {/* AI Aunty Character-Led Companion Callout (Soft Pink Figma Surface) */}
          <div className="ls-aunty-banner">
            <div>
              <span
                className="ls-eyebrow"
                style={{ color: "var(--ls-pink-ink)" }}
              >
                👩‍🏫 NEIGHBOURHOOD MENTOR
              </span>
              <h2
                className="ls-h2"
                style={{ margin: "6px 0 8px", fontSize: 24 }}
              >
                Stuck on a concept? Ask AI Aunty.
              </h2>
              <p
                style={{
                  margin: "0 0 16px",
                  fontSize: 13.5,
                  lineHeight: 1.5,
                  color: "var(--ls-pink-ink)",
                }}
              >
                AI Aunty sits right on the street corner with warm, step-by-step
                analogies tailored to your Class {classLevel} {board} syllabus.
              </p>
              <Link href="/ai-screen" className="ls-btn ls-btn-primary">
                <span>Chat with AI Aunty</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div
              style={{
                height: 135,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <FigmaAiAuntyArt />
            </div>
          </div>

          {/* Saa-Boo-Three Street Game Hand Toss */}
          <div className="ls-sbt-banner">
            <div>
              <span className="ls-eyebrow">✋ STREET GAME TOSS</span>
              <h2
                className="ls-h2"
                style={{ margin: "6px 0 8px", fontSize: 22 }}
              >
                Saa-Boo-Three!
              </h2>
              <p
                style={{
                  margin: "0 0 16px",
                  fontSize: 13,
                  lineHeight: 1.5,
                  color: "var(--ls-ink-secondary)",
                }}
              >
                Flip your hand to pick Catch-Catch, Cops &amp; Robbers, Simon
                Says, King, or Hide &amp; Seek.
              </p>
              <Link href={revisePrimaryHref} className="ls-btn ls-btn-primary">
                <span>Toss &amp; Play</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div
              style={{
                height: 125,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <img
                src="/figma/hands-all.svg"
                alt="Saa-Boo-Three hand toss"
                style={{
                  maxHeight: "100%",
                  maxWidth: "100%",
                  objectFit: "contain",
                }}
              />
            </div>
          </div>
        </section>
      </div>

      {/* Modal for Adding / Customizing a Subject House SVG (Preserved 100%) */}
      {addHouseOpen && (
        <div
          role="dialog"
          aria-modal="true"
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(15, 23, 42, 0.45)",
            backdropFilter: "blur(4px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 100,
            padding: 20,
          }}
        >
          <div
            style={{
              backgroundColor: "#ffffff",
              borderRadius: 24,
              padding: 28,
              maxWidth: 540,
              width: "100%",
              boxShadow: "0 24px 60px rgba(0,0,0,0.18)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 12,
              }}
            >
              <h2 style={{ margin: 0, fontSize: 20, fontWeight: 700 }}>
                Add or Customize a Subject House
              </h2>
              <button
                type="button"
                onClick={() => setAddHouseOpen(false)}
                style={{
                  border: "none",
                  background: "#f1f3f7",
                  borderRadius: 999,
                  width: 32,
                  height: 32,
                  cursor: "pointer",
                  fontWeight: 700,
                }}
              >
                ✕
              </button>
            </div>

            <p style={{ margin: "0 0 16px", fontSize: 13, color: "#555861" }}>
              Add another house to your Learning Street or upload a custom SVG
              house illustration.
            </p>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 12,
              }}
            >
              {allSubjects.map((s) => {
                const isBuilt = enrolledIds.includes(s.id);
                return (
                  <div
                    key={s.id}
                    style={{
                      padding: 14,
                      borderRadius: 16,
                      border: "1px solid #e5e7eb",
                      display: "flex",
                      flexDirection: "column",
                      gap: 8,
                    }}
                  >
                    <strong style={{ fontSize: 14 }}>{s.houseName}</strong>
                    <div style={{ height: 75 }}>
                      {customSvgMap[s.id] ? (
                        <img
                          src={customSvgMap[s.id]}
                          alt={s.houseName}
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "contain",
                          }}
                        />
                      ) : (
                        <FigmaHouseArt subjectId={s.id} />
                      )}
                    </div>

                    <div style={{ display: "flex", gap: 6 }}>
                      {!isBuilt ? (
                        <button
                          type="button"
                          onClick={() => {
                            addSubjectHouse(s.id);
                            setAddHouseOpen(false);
                          }}
                          className="ls-btn ls-btn-primary ls-btn-sm"
                          style={{ flex: 1 }}
                        >
                          + Build House
                        </button>
                      ) : (
                        <span
                          className="ls-badge ls-badge-mint"
                          style={{
                            flex: 1,
                            justifyContent: "center",
                            padding: "8px 10px",
                          }}
                        >
                          Built on Street ✓
                        </span>
                      )}

                      <label
                        style={{
                          padding: "8px 10px",
                          borderRadius: 10,
                          backgroundColor: "#f1f3f7",
                          fontSize: 11,
                          fontWeight: 600,
                          cursor: "pointer",
                        }}
                      >
                        Upload SVG
                        <input
                          type="file"
                          accept=".svg,image/svg+xml,image/png"
                          style={{ display: "none" }}
                          onChange={(e) =>
                            handleUploadCustomSvg(
                              s.id,
                              e.target.files?.[0] || null
                            )
                          }
                        />
                      </label>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </StreetShell>
  );
}

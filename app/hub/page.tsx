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
import { EditorialSectionHeader } from "@/components/EditorialPrimitives";
import {
  ArrowDownIcon,
  ArrowRightIcon,
  BoltIcon,
  ChatIcon,
  CompassIcon,
  EditorialStar,
} from "@/components/StreetIcons";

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
    top: "10%",
    left: "6%",
    pillBg: "#A8B9A0",
    pillText: "#2C412A",
    spotClass: "ls-house-spot-biology",
  },
  maths: {
    top: "38%",
    left: "4%",
    pillBg: "#91A9BD",
    pillText: "#252D35",
    spotClass: "ls-house-spot-maths",
  },
  english: {
    top: "50%",
    right: "2%",
    pillBg: "#C58F87",
    pillText: "#4A2824",
    spotClass: "ls-house-spot-english",
  },
  history: {
    top: "18%",
    right: "6%",
    pillBg: "#D2B979",
    pillText: "#57461A",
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
    <StreetShell fullBleed bg="var(--ls-cream)">
      <div className="ls-hub-page">
        {/* ============================================================
            1. EDGE-TO-EDGE EDITORIAL NEIGHBOURHOOD HERO
            ============================================================ */}
        <section className="ls-hub-hero">
          {/* Left: Full-Height Solid Royal Blue Editorial Block */}
          <div className="ls-hub-intro">
            <span
              className="ls-ed-kicker"
              style={{ color: "rgba(246, 244, 236, 0.9)" }}
            >
              <EditorialStar size={12} color="#B98B55" /> SECTION 01 • STUDY STREET
            </span>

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

            {/* Primary CTA + Understated Editorial Text Link */}
            <div className="ls-hub-cta-row">
              <Link href={revisePrimaryHref} className="ls-hub-revise-btn">
                <span>Let&apos;s Revise!</span>
                <ArrowRightIcon size={18} />
              </Link>

              <Link
                href="/subjects"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "10px 6px",
                  color: "var(--ls-cream)",
                  fontSize: 14,
                  fontWeight: 700,
                  textDecoration: "underline",
                  textUnderlineOffset: 5,
                }}
              >
                <span>Explore All Houses</span>
                <ArrowRightIcon size={14} />
              </Link>
            </div>

            {/* Minimal Editorial Scroll-Down Link (No Pill Box) */}
            <a
              href="#subject-neighbourhood"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                paddingTop: 6,
                color: "rgba(255, 248, 220, 0.86)",
                fontSize: 12.5,
                fontWeight: 700,
                textDecoration: "none",
              }}
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("subject-neighbourhood")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <span className="ls-scroll-chevron" aria-hidden="true" style={{ display: "inline-flex" }}>
                <ArrowDownIcon size={14} />
              </span>
              <span>
                Scroll down for Subject Houses &amp; AI Aunty
              </span>
            </a>
          </div>

          {/* Right: Open Isometric Neighbourhood Directly on Warm Cream Canvas */}
          <div className="ls-hub-street-stage">
            <div className="ls-hub-street-artwork">
              <FigmaStreetScene />
            </div>

            {/* Typographic Map Annotations Across the Open Street */}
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
                  onClick={() => {
                    if (typeof window !== "undefined") {
                      window.dispatchEvent(
                        new CustomEvent("ls-ambient-cue", {
                          detail: { cue: "door" },
                        })
                      );
                    }
                  }}
                  style={{
                    top: pos.top,
                    left: pos.left,
                    right: pos.right,
                    opacity: isBuilt ? 1 : 0.86,
                  }}
                  title={`Enter ${subj.houseName} (${subj.name})`}
                >
                  <span
                    className="ls-house-hotspot-dot"
                    style={{ backgroundColor: pos.pillBg }}
                    aria-hidden="true"
                  />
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

            {/* AI Aunty Café Corner Annotation */}
            <Link
              href="/ai-screen"
              className="ls-house-hotspot"
              onClick={() => {
                if (typeof window !== "undefined") {
                  window.dispatchEvent(
                    new CustomEvent("ls-ambient-cue", {
                      detail: { cue: "wave" },
                    })
                  );
                }
              }}
              style={{
                top: "68%",
                right: "2%",
                borderBottomColor: "var(--ls-pink-deep)",
              }}
              title="Tap AI Aunty at the street café corner for step-by-step explanations!"
            >
              <span
                className="ls-house-hotspot-dot"
                style={{ backgroundColor: "var(--ls-pink)" }}
                aria-hidden="true"
              />
              <div>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 5, lineHeight: 1.15 }}>
                  <ChatIcon size={13} /> AI Aunty&apos;s Corner
                </span>
                <span className="ls-house-hotspot-sub">
                  Ask a Doubt • Café Table
                </span>
              </div>
              <span className="ls-house-hotspot-arrow" aria-hidden="true">
                ›
              </span>
            </Link>

            {/* Walking Cow Moving Through the Entire Street as the Mental Ability Character */}
            <Link
              href="/mental-ability"
              className="ls-walking-cow-link"
              title="Catch the wandering street cow for Mental Ability Riddles!"
            >
              <span className="ls-walking-cow-badge">
                <CompassIcon size={12} />
                <span>Mental Ability</span>
                <span aria-hidden="true">›</span>
              </span>
              <img
                src="/figma/assets/mental-ability-img-0.png"
                alt="Walking Mental Ability Cow on Study Street"
                className="ls-walking-cow-sprite"
              />
            </Link>
          </div>
        </section>

        {/* ============================================================
            2. OPEN ARCHITECTURAL SUBJECT NEIGHBOURHOOD ON WARM CREAM
            ============================================================ */}
        <section id="subject-neighbourhood" className="ls-container">
          <div style={{ marginBottom: 24 }}>
            <EditorialSectionHeader
              numeral="02"
              kicker="Step Inside A House"
              title="Your Subject Neighbourhood"
              action={
                <button
                  type="button"
                  onClick={() => setAddHouseOpen(true)}
                  style={{
                    background: "transparent",
                    border: "none",
                    borderBottom: "1.5px solid var(--ls-royal)",
                    padding: "4px 2px",
                    color: "var(--ls-royal)",
                    fontSize: 13,
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  Manage / Upload House SVG
                </button>
              }
            />
          </div>

          <div className="ls-neighbourhood-strip">
            {allSubjects.map((subj, idx) => {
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
                  style={{ opacity: isBuilt ? 1 : 0.78 }}
                >
                  {/* Top Row: Editorial Index + Unboxed Subject Motif */}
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
                        fontFamily: "var(--ls-font-display)",
                        fontSize: 22,
                        color: "rgba(7, 80, 170, 0.35)",
                        lineHeight: 1,
                      }}
                    >
                      0{idx + 1}
                    </span>
                    <FigmaSubjectMotifBadge subjectId={subj.id} />
                  </div>

                  {/* Open Isometric Single-House Illustration (Transparent on Cream) */}
                  <div
                    style={{
                      height: 165,
                      margin: "12px 0 10px",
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
                          mixBlendMode: "multiply",
                        }}
                      />
                    ) : (
                      <FigmaHouseArt subjectId={subj.id} />
                    )}
                  </div>

                  {/* House Title, Hairline Mastery Bar & Direct Text Actions */}
                  <div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "baseline",
                        justifyContent: "space-between",
                        gap: 8,
                        marginBottom: 4,
                      }}
                    >
                      <h3 className="ls-h3" style={{ fontSize: 21 }}>
                        {subj.houseName}
                      </h3>
                      <span
                        style={{
                          fontSize: 11.5,
                          fontWeight: 800,
                          color: "var(--ls-royal)",
                        }}
                      >
                        {pct}%
                      </span>
                    </div>

                    <p
                      style={{
                        margin: "0 0 12px",
                        fontSize: 12.5,
                        color: "var(--ls-ink-secondary)",
                        lineHeight: 1.4,
                      }}
                    >
                      {concepts.length} hopscotch stones •{" "}
                      {subj.chapters[0]?.title}
                    </p>

                    {/* Thin Editorial Mastery Rule */}
                    <div
                      style={{
                        height: 3,
                        backgroundColor: "rgba(22, 75, 131, 0.14)",
                        overflow: "hidden",
                        marginBottom: 12,
                      }}
                    >
                      <div
                        style={{
                          width: `${Math.max(pct, 4)}%`,
                          height: "100%",
                          backgroundColor: pct > 0 ? "var(--ls-ochre)" : "var(--ls-royal)",
                        }}
                      />
                    </div>

                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 8,
                        fontSize: 12,
                        marginBottom: 14,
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
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 3,
                          fontWeight: 700,
                          color: "var(--ls-royal)",
                          textDecoration: "underline",
                          flexShrink: 0,
                        }}
                      >
                        <BoltIcon size={12} /> Revise
                      </Link>
                    </div>

                    {isBuilt ? (
                      <Link
                        href={`/subjects/${subj.slug}`}
                        onClick={(e) => e.stopPropagation()}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          width: "100%",
                          paddingTop: 10,
                          borderTop: "1px solid rgba(7, 80, 170, 0.14)",
                          fontSize: 13.5,
                          fontWeight: 800,
                          color: "var(--ls-royal)",
                          textDecoration: "none",
                        }}
                      >
                        <span>Step Inside House</span>
                        <ArrowRightIcon size={15} />
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          addSubjectHouse(subj.id);
                        }}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          width: "100%",
                          padding: "10px 0 0",
                          border: "none",
                          borderTop: "1px solid rgba(7, 80, 170, 0.14)",
                          background: "transparent",
                          fontSize: 13.5,
                          fontWeight: 800,
                          color: "var(--ls-royal)",
                          cursor: "pointer",
                        }}
                      >
                        <span>+ Build on Street</span>
                        <ArrowRightIcon size={15} />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ============================================================
            3. FULL-BLEED DEEP BLUE EDITORIAL SPREAD: AI AUNTY
            ============================================================ */}
        <section className="ls-band-royal-spread">
          <div className="ls-container">
            <div className="ls-aunty-banner">
              <div>
                <span
                  className="ls-ed-kicker"
                  style={{ color: "#E6CFCB" }}
                >
                  <ChatIcon size={13} /> SECTION 03 • NEIGHBOURHOOD MENTOR
                </span>
                <h2
                  className="ls-h1"
                  style={{ margin: "10px 0 12px", color: "var(--ls-cream)" }}
                >
                  Stuck on a concept? Ask AI Aunty.
                </h2>
                <p
                  style={{
                    margin: "0 0 22px",
                    fontSize: 15,
                    lineHeight: 1.58,
                    maxWidth: 500,
                    color: "rgba(246, 244, 236, 0.88)",
                  }}
                >
                  AI Aunty sits right on the street corner with warm, step-by-step
                  analogies tailored to your Class {classLevel} {board} syllabus.
                </p>
                <Link
                  href="/ai-screen"
                  className="ls-btn"
                  style={{
                    backgroundColor: "var(--ls-cream)",
                    color: "var(--ls-royal)",
                    borderColor: "var(--ls-cream)",
                  }}
                >
                  <span>Chat with AI Aunty</span>
                  <ArrowRightIcon size={15} />
                </Link>
              </div>

              <div
                style={{
                  position: "relative",
                  height: 220,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <span
                  aria-hidden="true"
                  className="ls-outlined-num"
                  style={{
                    position: "absolute",
                    right: 0,
                    top: -10,
                    WebkitTextStroke: "1.5px rgba(246, 244, 236, 0.24)",
                  }}
                >
                  03
                </span>
                <div
                  style={{
                    width: 240,
                    height: 185,
                    borderRadius: "120px 120px 24px 24px",
                    backgroundColor: "var(--ls-cream)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: 14,
                    position: "relative",
                    zIndex: 1,
                  }}
                >
                  <FigmaAiAuntyArt />
                </div>
              </div>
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

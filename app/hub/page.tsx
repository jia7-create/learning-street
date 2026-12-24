"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { StreetShell } from "@/components/StreetShell";
import {
  FigmaStreetScene,
  type StreetHotspot,
  FigmaHouseArt,
  FigmaSubjectMotifBadge,
  FigmaAiAuntyArt,
} from "@/components/FigmaArt";
import { useLearning } from "@/components/LearningProvider";
import { getSubjectsForClass } from "@/lib/curriculum";
import { getSubjectAccentTheme } from "@/components/StreetIllustrations";
import {
  computeRevisionRecommendation,
  readStoneSession,
  type StoneSession,
} from "@/lib/revision-engine";
import { readStudySession, type StudySession } from "@/lib/study-session";
import { EditorialSectionHeader } from "@/components/EditorialPrimitives";
import {
  BlockPrintFlower,
  GeometricDivider,
  OrganicBlockStamp,
  OrnamentalSectionEdge,
  SubjectPrintStamp,
  VerticalBlockSelvedge,
} from "@/components/IndianPatterns";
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

// Bounded open-street waypoints live inside HeroStreetCow.tsx

export default function Hub() {
  const router = useRouter();
  const { learner, attempts, progress, addSubjectHouse, saveLearner, ready } =
    useLearning();
  const [addHouseOpen, setAddHouseOpen] = useState(false);
  const [starterOpen, setStarterOpen] = useState(false);
  const [starterSubjectSlug, setStarterSubjectSlug] = useState<string>("");
  const [activeStudySession, setActiveStudySession] =
    useState<StudySession | null>(null);
  const [activeStoneSession, setActiveStoneSession] =
    useState<StoneSession | null>(null);

  useEffect(() => {
    setActiveStudySession(readStudySession());
    setActiveStoneSession(readStoneSession());
  }, [ready, attempts.length]);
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

  // Smart Let's Revise recommendation engine (Scenarios A-E) — unconditional hook order!
  const recommendation = useMemo(
    () =>
      computeRevisionRecommendation({
        subjects: allSubjects,
        enrolledIds,
        attempts,
        manualMastered: progress.masteredConcepts,
        studySession: activeStudySession,
        stoneSession: activeStoneSession,
      }),
    [
      allSubjects,
      enrolledIds,
      attempts,
      progress.masteredConcepts,
      activeStudySession,
      activeStoneSession,
    ]
  );

  const starterSubject =
    allSubjects.find((s) => s.slug === starterSubjectSlug) ||
    recommendation.subject ||
    allSubjects[0];


  const HOTSPOT_GEOMETRY: Record<
    string,
    {
      points: string;
      labelX: number;
      labelY: number;
      targetX: number;
      targetY: number;
      anchor: "start" | "middle" | "end";
    }
  > = {
    biology: {
      points: "360,330 560,150 760,250 740,480 560,560 400,480",
      labelX: 540,
      labelY: 112,
      targetX: 605,
      targetY: 175,
      anchor: "middle",
    },
    maths: {
      points: "190,600 330,450 660,640 660,880 480,1000 290,880 190,760",
      labelX: 205,
      labelY: 572,
      targetX: 282,
      targetY: 558,
      anchor: "end",
    },
    english: {
      points: "600,830 720,690 930,820 930,1050 780,1130 600,1030",
      labelX: 1095,
      labelY: 736,
      targetX: 842,
      targetY: 775,
      anchor: "end",
    },
    history: {
      points: "610,470 830,470 1030,560 820,690 610,600",
      labelX: 1095,
      labelY: 452,
      targetX: 922,
      targetY: 530,
      anchor: "end",
    },
  };

  const streetHotspots: StreetHotspot[] = [
    ...allSubjects
      .filter((subj) => HOTSPOT_GEOMETRY[subj.id])
      .map((subj) => {
        const concepts = subj.chapters.flatMap((c) => c.concepts);
        const done = concepts.filter((c) => progress.masteredConcepts.includes(c.id)).length;
        const pct = concepts.length > 0 ? Math.round((done / concepts.length) * 100) : 0;
        const g = HOTSPOT_GEOMETRY[subj.id];
        return {
          id: subj.id,
          href: `/subjects/${subj.slug}`,
          label: subj.houseName.replace(/^The\s+/i, ""),
          sub: `${subj.name} \u2022 ${pct}% mastered`,
          points: g.points,
          labelX: g.labelX,
          labelY: g.labelY,
          targetX: g.targetX,
          targetY: g.targetY,
          anchor: g.anchor,
          accent: HOUSE_MAP_POSITIONS[subj.id]?.pillBg,
          cue: "door",
        };
      }),
    {
      id: "ai-aunty",
      href: "/ai-screen",
      label: "AI Aunty's Corner",
      sub: "Ask a Doubt \u2022 Caf\u00e9 Table",
      points: "750,1100 1010,1100 1010,1220 750,1220",
      labelX: 878,
      labelY: 1236,
      targetX: 868,
      targetY: 1175,
      anchor: "middle",
      accent: "#B98B55",
      cue: "wave",
    },
  ];

  const handleStreetNavigate = (href: string, cue?: string) => {
    if (typeof window !== "undefined" && cue) {
      window.dispatchEvent(new CustomEvent("ls-ambient-cue", { detail: { cue } }));
    }
    router.push(href);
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

  return (
    <StreetShell fullBleed flushBottom bg="var(--ls-cream)">
      <div className="ls-hub-page">
        {/* ============================================================
            1. EDGE-TO-EDGE EDITORIAL NEIGHBOURHOOD HERO
            ============================================================ */}
        <section
          data-ls-scroll-section
          className="ls-hub-hero ls-motion-hero-recede"
        >
          {/* Left: Full-Height Solid Royal Blue Editorial Block */}
          <div className="ls-hub-intro">
            <h1 className="ls-hub-title">
              <span style={{ display: "block", whiteSpace: "nowrap" }}>
                What would you
              </span>
              <span style={{ display: "block", whiteSpace: "nowrap" }}>
                like to <span className="ls-hub-title-pink">revise</span>
              </span>
              <span style={{ display: "block" }}>today?</span>
            </h1>

            <p className="ls-hub-subtitle">
              Welcome{attempts.length > 0 ? " back" : ""},{" "}
              <strong>{firstName}</strong>. {recommendation.reason}
            </p>

            {/* Subtle where-you-left-off editorial indicator */}
            {recommendation.lastLeftOffLabel && (
              <div
                style={{
                  borderLeft: "2px solid #B98B55",
                  paddingLeft: 12,
                  color: "#3b4650",
                  fontSize: 12.5,
                  lineHeight: 1.45,
                }}
              >
                <span style={{ display: "block", fontSize: 10, fontWeight: 800, letterSpacing: "0.09em", textTransform: "uppercase", color: "#8A6234" }}>
                  Where you left off
                </span>
                <span>{recommendation.lastLeftOffLabel}</span>
              </div>
            )}

            {/* Primary CTA + Understated Editorial Text Link */}
            <div className="ls-hub-cta-row">
              {recommendation.scenario === "first_time" ? (
                <button
                  type="button"
                  onClick={() => setStarterOpen((v) => !v)}
                  className="ls-hub-revise-btn"
                >
                  <span>{recommendation.ctaLabel}</span>
                  <ArrowRightIcon size={18} />
                </button>
              ) : (
                <Link href={recommendation.href} className="ls-hub-revise-btn">
                  <span>{recommendation.ctaLabel}</span>
                  <ArrowRightIcon size={18} />
                </Link>
              )}

              {recommendation.restartHref ? (
                <Link
                  href={recommendation.restartHref}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "10px 6px",
                    color: "var(--ls-royal)",
                    fontSize: 15,
                    fontWeight: 800,
                    textDecoration: "none",
                  }}
                >
                  <span>Start Concept Fresh</span>
                  <ArrowRightIcon size={15} />
                </Link>
              ) : (
                <Link
                  href="/subjects"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "10px 6px",
                    color: "var(--ls-royal)",
                    fontSize: 15,
                    fontWeight: 800,
                    textDecoration: "none",
                  }}
                >
                  <span>Explore All Houses</span>
                  <ArrowRightIcon size={15} />
                </Link>
              )}
            </div>

            {/* Scenario A: First-Time Inline Subject + Concept Stone Quick-Starter */}
            {recommendation.scenario === "first_time" && starterOpen && (
              <div
                style={{
                  marginTop: 6,
                  paddingTop: 16,
                  borderTop: "1px solid rgba(246, 244, 236, 0.25)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                  width: "100%",
                }}
              >
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 800,
                    letterSpacing: "0.09em",
                    textTransform: "uppercase",
                    color: "#8A6234",
                  }}
                >
                  Step 1: Choose a subject house → Step 2: Open a concept stone
                </span>

                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {enrolledSubjects.map((s) => {
                    const active = starterSubject?.slug === s.slug;
                    return (
                      <button
                        key={s.slug}
                        type="button"
                        onClick={() => setStarterSubjectSlug(s.slug)}
                        style={{
                          padding: "6px 14px",
                          borderRadius: 999,
                          border: active
                            ? "1.5px solid #F6F4EC"
                            : "1px solid rgba(246, 244, 236, 0.35)",
                          backgroundColor: active
                            ? "#F6F4EC"
                            : "transparent",
                          color: active ? "#164B83" : "#F6F4EC",
                          fontSize: 12.5,
                          fontWeight: 700,
                          cursor: "pointer",
                        }}
                      >
                        {s.houseName.replace(/^The\s+/i, "")}
                      </button>
                    );
                  })}
                </div>

                {starterSubject && (
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {starterSubject.chapters[0]?.concepts.slice(0, 6).map((c) => (
                      <Link
                        key={c.id}
                        href={`/subjects/${starterSubject.slug}?concept=${c.id}&stage=1`}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 6,
                          padding: "6px 12px",
                          borderRadius: 999,
                          backgroundColor: "rgba(246, 244, 236, 0.14)",
                          border: "1px solid rgba(246, 244, 236, 0.28)",
                          color: "#F6F4EC",
                          fontSize: 12,
                          fontWeight: 600,
                          textDecoration: "none",
                        }}
                      >
                        <span>
                          {c.stoneNumber}. {c.title}
                        </span>
                        <ArrowRightIcon size={11} />
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )}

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

            {/* Hand-Stamped Vertical Selvedge Bridging Deep Blue Into Warm Ivory Street */}
            <VerticalBlockSelvedge />
          </div>

          {/* Right: Open Isometric Neighbourhood Directly on Warm Cream Canvas */}
          <div className="ls-hub-street-stage">
            {/* Subtle Cropped Block-Print Margin Marks Around (Never Over) the Street */}
            <BlockPrintFlower
              size={88}
              opacity={0.075}
              style={{ position: "absolute", top: 14, right: 18, zIndex: 0 }}
            />
            <OrganicBlockStamp
              size={74}
              opacity={0.09}
              style={{ position: "absolute", bottom: 14, left: 22, zIndex: 0 }}
            />
            <div className="ls-hub-street-artwork" style={{ position: "relative", zIndex: 1 }}>
              <FigmaStreetScene
                heroCrop
                viewBox="10 55 1130 1215"
                hotspots={streetHotspots}
                onNavigate={handleStreetNavigate}
              />
            </div>

            {/* Walking Cow Moving Through the Entire Street as the Mental Ability Character */}
            <Link
              href="/mental-ability"
              className="ls-walking-cow-link ls-parallax-foreground"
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
        <section
          id="subject-neighbourhood"
          data-ls-scroll-section
          className="ls-container ls-hub-takeover-section ls-motion-section-takeover"
        >
          <div className="ls-motion-section-pushback ls-pushback-inner">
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
              const subjTheme = getSubjectAccentTheme(subj.id);

              return (
                <div
                  key={subj.id}
                  onClick={() => router.push(`/subjects/${subj.slug}`)}
                  className={`ls-house-spot ${pos.spotClass}`}
                  style={{ opacity: isBuilt ? 1 : 0.84 }}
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
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 7,
                        fontFamily: "var(--ls-font-display)",
                        fontSize: 22,
                        color: "rgba(22, 75, 131, 0.42)",
                        lineHeight: 1,
                      }}
                    >
                      <span>{String(idx + 1).padStart(2, "0")}</span>
                      <SubjectPrintStamp subjectId={subj.id} size={18} />
                    </span>
                    <FigmaSubjectMotifBadge subjectId={subj.id} />
                  </div>

                  {/* Open Isometric Single-House Illustration (Transparent on Cream) */}
                  <div
                    style={{
                      height: 215,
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

                  {/* House Title, Subject-Coloured Mini Hopscotch Strip & Direct Text Actions */}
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
                          color: subjTheme.ink,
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
                      className="ls-mastery-rule"
                      style={{
                        height: 3,
                        backgroundColor: "rgba(22, 75, 131, 0.14)",
                        overflow: "hidden",
                        marginBottom: 12,
                      }}
                    >
                      <div
                        className="ls-mastery-rule-fill"
                        style={{
                          width: `${Math.max(pct, 4)}%`,
                          height: "100%",
                          backgroundColor: pct > 0 ? subjTheme.stoneCompleted : "var(--ls-royal)",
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
                        href={`/subjects/${subj.slug}?concept=${nextUnmastered?.id}&stage=1`}
                        onClick={(e) => e.stopPropagation()}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 3,
                          fontWeight: 700,
                          color: "var(--ls-royal)",
                          textDecoration: "none",
                          flexShrink: 0,
                        }}
                      >
                        <BoltIcon size={12} /> Revise Stone
                      </Link>
                    </div>

                    {/* Discoverable Concept Stones Preview */}
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: 6,
                        marginBottom: 14,
                      }}
                    >
                      {concepts.slice(0, 3).map((c) => (
                        <Link
                          key={c.id}
                          href={`/subjects/${subj.slug}?concept=${c.id}&stage=1`}
                          onClick={(e) => e.stopPropagation()}
                          style={{
                            fontSize: 11,
                            fontWeight: 600,
                            color: "var(--ls-ink-secondary)",
                            textDecoration: "none",
                          }}
                        >
                          {c.stoneNumber}. {c.title}
                        </Link>
                      ))}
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
          </div>
        </section>

        {/* ============================================================
            3. ORGANIC BLOCK-PRINT TERRACE TRANSITION + AI AUNTY SPREAD
            ============================================================ */}
        <div
          data-ls-scroll-section
          className="ls-royal-takeover-wrap ls-motion-royal-takeover"
        >
          <div className="ls-container" style={{ marginBottom: 18 }}>
            <GeometricDivider />
          </div>
          <OrnamentalSectionEdge variant="terrace-top" />
          <section className="ls-band-royal-spread" style={{ overflow: "hidden" }}>
            {/* Partially Cropped Block-Print Rosette Extending Beyond Boundary */}
            <BlockPrintFlower
              size={132}
              color="#DFBA8D"
              accentColor="#F6F4EC"
              opacity={0.095}
              style={{ position: "absolute", left: -28, bottom: -28 }}
            />
            <div className="ls-container" style={{ position: "relative", zIndex: 1 }}>
            <div className="ls-aunty-banner">
              <div>
                <h2
                  className="ls-h1"
                  style={{ margin: "0 0 12px", color: "var(--ls-cream)" }}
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
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "flex-end",
                  gap: 24,
                  flexWrap: "wrap",
                }}
              >
                <span
                  aria-hidden="true"
                  className="ls-outlined-num"
                  style={{
                    WebkitTextStroke: "1.5px rgba(246, 244, 236, 0.24)",
                    lineHeight: 0.9,
                  }}
                >
                  03
                </span>
                <div
                  data-ls-reveal="art"
                  style={{
                    width: 240,
                    height: 192,
                    borderRadius: "120px 120px 24px 24px",
                    backgroundColor: "var(--ls-cream)",
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "center",
                    padding: "28px 16px 8px",
                    overflow: "hidden",
                    position: "relative",
                    zIndex: 1,
                    flexShrink: 0,
                  }}
                >
                  <FigmaAiAuntyArt style={{ transform: "translateY(6px)" }} />
                </div>
              </div>
            </div>

            {/* Extended Royal-Blue Footer with Help & Neighbourhood Guide (Zero Overlap) */}
            <footer
              aria-label="Study Street Help and Navigation Footer"
              style={{
                marginTop: 52,
                paddingTop: 40,
                borderTop: "1px solid rgba(246, 244, 236, 0.2)",
              }}
            >
              <div className="ls-hub-footer-grid">
                {/* Col 1: Brand & Progress Summary */}
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  <h3
                    style={{
                      margin: 0,
                      fontFamily: "var(--ls-font-display)",
                      fontSize: 24,
                      fontWeight: 400,
                      color: "var(--ls-cream)",
                    }}
                  >
                    Study Street
                  </h3>
                  <p
                    style={{
                      margin: 0,
                      fontSize: 13.5,
                      lineHeight: 1.55,
                      color: "rgba(246, 244, 236, 0.82)",
                    }}
                  >
                    Revision built around a familiar Indian neighbourhood for
                    learners up to 10th grade.
                  </p>
                </div>

                {/* Col 2: What is Saa-Boo-Three & Cultural Importance */}
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <h4
                    style={{
                      margin: "0 0 4px",
                      fontSize: 12,
                      fontWeight: 800,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: "#DFBA8D",
                    }}
                  >
                    What is Saa-Boo-Three?
                  </h4>
                  <p
                    style={{
                      margin: 0,
                      fontSize: 13,
                      lineHeight: 1.55,
                      color: "rgba(246, 244, 236, 0.86)",
                    }}
                  >
                    A classic Indian playground hand-toss ritual where three friends
                    chant <strong style={{ color: "var(--ls-cream)" }}>&ldquo;Saa, Boo, Three!&rdquo;</strong> and
                    flip palms to decide who plays first.
                  </p>
                  <p
                    style={{
                      margin: 0,
                      fontSize: 12.5,
                      lineHeight: 1.52,
                      color: "rgba(246, 244, 236, 0.76)",
                    }}
                  >
                    Passed down across Indian streets with zero equipment, it builds
                    fairness, shared rhythm, and friendly turn-taking before every game.
                  </p>
                  <Link href="/saa-boo-three" className="ls-hub-footer-link" style={{ color: "#DFBA8D", marginTop: 2 }}>
                    Try Saa-Boo-Three →
                  </Link>
                </div>

                {/* Col 3: Help & Revision Guide */}
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  <h4
                    style={{
                      margin: 0,
                      fontSize: 12,
                      fontWeight: 800,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: "#DFBA8D",
                    }}
                  >
                    Help &amp; How It Works
                  </h4>
                  <p
                    style={{
                      margin: 0,
                      fontSize: 13,
                      lineHeight: 1.55,
                      color: "rgba(246, 244, 236, 0.84)",
                    }}
                  >
                    <strong style={{ color: "var(--ls-cream)" }}>Click any house</strong> on the
                    street to enter its Concept Stones: try Quick Recall, adjust the interactive
                    visual, read a concise refresher, then practise in a street game.
                  </p>
                  <p
                    style={{
                      margin: 0,
                      fontSize: 13,
                      lineHeight: 1.55,
                      color: "rgba(246, 244, 236, 0.84)",
                    }}
                  >
                    <strong style={{ color: "var(--ls-cream)" }}>Wrong answer?</strong> Every miss
                    shows why right away, or hop into{" "}
                    <Link href="/ai-screen" style={{ color: "#DFBA8D", textDecoration: "none", fontWeight: 700 }}>
                      AI Aunty
                    </Link>{" "}
                    for step-by-step help.
                  </p>
                </div>

                {/* Col 4: Settings, Sound & Quick Support */}
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <h4
                    style={{
                      margin: "0 0 4px",
                      fontSize: 12,
                      fontWeight: 800,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: "#DFBA8D",
                    }}
                  >
                    Account &amp; Controls
                  </h4>
                  <Link href="/profile" className="ls-hub-footer-link">
                    Change Class (5 / 6 / 10 / 12) &amp; Board
                  </Link>
                  <span style={{ fontSize: 13, lineHeight: 1.5, color: "rgba(246, 244, 236, 0.8)" }}>
                    Top bar: use <strong>Sound Off / Mixer</strong> to adjust street birds, cowbells, and game effects anytime.
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      if (typeof window !== "undefined") {
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }
                    }}
                    style={{
                      alignSelf: "flex-start",
                      marginTop: 6,
                      padding: "7px 14px",
                      borderRadius: 999,
                      backgroundColor: "rgba(246, 244, 236, 0.12)",
                      border: "1px solid rgba(246, 244, 236, 0.35)",
                      color: "var(--ls-cream)",
                      fontSize: 12.5,
                      fontWeight: 700,
                      cursor: "pointer",
                    }}
                  >
                    Back to top of street ↑
                  </button>
                </div>
              </div>

              <div
                style={{
                  marginTop: 32,
                  paddingTop: 18,
                  borderTop: "1px solid rgba(246, 244, 236, 0.14)",
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 12,
                  fontSize: 12,
                  color: "rgba(246, 244, 236, 0.68)",
                }}
              >
                <span>Study Street — Illustrated Indian Revision Neighbourhood</span>
                <span>Progress saves automatically in your browser • Class {classLevel} {board}</span>
              </div>
            </footer>
          </div>
          </section>
        </div>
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
              maxWidth: 620,
              maxHeight: "86vh",
              overflowY: "auto",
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

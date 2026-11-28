"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { StreetShell } from "@/components/StreetShell";
import { FigmaHouseArt, FigmaSubjectMotifBadge } from "@/components/FigmaArt";
import { useLearning } from "@/components/LearningProvider";
import { getSubjectsForClass } from "@/lib/curriculum";

const HOUSE_THEME: Record<
  string,
  { spotClass: string; number: string; badgeClass: string }
> = {
  biology: {
    spotClass: "ls-house-spot-biology",
    number: "01",
    badgeClass: "ls-badge-mint",
  },
  maths: {
    spotClass: "ls-house-spot-maths",
    number: "02",
    badgeClass: "ls-badge-blue",
  },
  english: {
    spotClass: "ls-house-spot-english",
    number: "03",
    badgeClass: "ls-badge-pink",
  },
  history: {
    spotClass: "ls-house-spot-history",
    number: "04",
    badgeClass: "ls-badge-yellow",
  },
};

export default function Subjects() {
  const router = useRouter();
  const { learner, progress, addSubjectHouse } = useLearning();

  const classLevel = learner?.classLevel || Number(learner?.grade) || 6;
  const board = learner?.board || "CBSE";
  const allSubjects = useMemo(
    () => getSubjectsForClass(classLevel, board),
    [classLevel, board]
  );

  const enrolledIds = useMemo(() => {
    if (learner?.enrolledSubjects?.length) return learner.enrolledSubjects;
    return ["maths", "biology", "english"];
  }, [learner]);

  return (
    <StreetShell bg="#ffffff" backHref="/hub" backLabel="Back to Street">
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        {/* Figma Neighbourhood Directory Header */}
        <section
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: 16,
            paddingBottom: 16,
            borderBottom: "1px solid var(--ls-line)",
          }}
        >
          <div>
            <span className="ls-badge ls-badge-mint" style={{ marginBottom: 10 }}>
              ✦ LEARNING STREET NEIGHBOURHOOD • CLASS {classLevel} •{" "}
              {board === "ICSE"
                ? classLevel >= 11
                  ? "ISC (CISCE)"
                  : "ICSE (CISCE)"
                : "CBSE (NCERT)"}
            </span>
            <h1 className="ls-h1">Explore Subject Houses</h1>
          </div>

          <p className="ls-body" style={{ maxWidth: 460 }}>
            Every subject has its own house on the street. Step inside any house
            to hop across its 1–6 concept stones and revise through street
            games.
          </p>
        </section>

        {/* Subject Houses Grid (Figma Pastel Houses + Single-House Art + Rooftop Motif + Progress + Next Stone) */}
        <div className="ls-neighbourhood-strip">
          {allSubjects.map((subj, index) => {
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
              concepts.find((c) => !progress.masteredConcepts.includes(c.id)) ||
              concepts[0];
            const theme = HOUSE_THEME[subj.id] || {
              spotClass: "ls-house-spot-maths",
              number: `0${index + 1}`,
              badgeClass: "ls-badge-blue",
            };

            return (
              <div
                key={subj.id}
                onClick={() => router.push(`/subjects/${subj.slug}`)}
                className={`ls-house-spot ${theme.spotClass}`}
                style={{
                  minHeight: 390,
                  opacity: isBuilt ? 1 : 0.85,
                  border: isBuilt
                    ? "1px solid rgba(15, 16, 20, 0.06)"
                    : "1.5px dashed #b9c0ce",
                }}
              >
                {/* Top Header: Plot Number + Subject Name + Motif Badge */}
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
                      fontSize: 11,
                      fontWeight: 800,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: "var(--ls-ink-secondary)",
                    }}
                  >
                    PLOT {theme.number} • {subj.name}
                  </span>
                  <FigmaSubjectMotifBadge subjectId={subj.id} />
                </div>

                {/* Dominant Single-House Artwork with Integrated Rooftop Icon */}
                <div
                  style={{
                    height: 175,
                    margin: "8px 0",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <FigmaHouseArt subjectId={subj.id} />
                </div>

                {/* Bottom Information Group */}
                <div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "baseline",
                      gap: 8,
                      marginBottom: 4,
                    }}
                  >
                    <h2
                      style={{
                        margin: 0,
                        fontSize: 21,
                        fontWeight: 700,
                        letterSpacing: "-0.02em",
                        color: "var(--ls-ink)",
                      }}
                    >
                      {subj.houseName}
                    </h2>
                    <span
                      style={{
                        fontSize: 12,
                        fontWeight: 800,
                        color: "var(--ls-ink)",
                        flexShrink: 0,
                      }}
                    >
                      {pct}% Mastered
                    </span>
                  </div>

                  <p
                    style={{
                      margin: "0 0 10px",
                      fontSize: 12.5,
                      color: "var(--ls-ink-secondary)",
                      lineHeight: 1.45,
                    }}
                  >
                    {concepts.length} hopscotch stones across{" "}
                    {subj.chapters.length}{" "}
                    {subj.chapters.length === 1 ? "chapter" : "chapters"} (
                    {subj.syllabusTag})
                  </p>

                  {/* Mastery Bar */}
                  <div
                    style={{
                      height: 6,
                      borderRadius: 999,
                      backgroundColor: "rgba(255, 255, 255, 0.8)",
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

                  {/* Next Concept + 1-Click Revise */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 8,
                      fontSize: 11.5,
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
                      Up next: <strong>{nextUnmastered?.title}</strong>
                    </span>
                    <Link
                      href={`/saa-boo-three?subject=${subj.slug}&concept=${nextUnmastered?.id}&from=/subjects`}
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

                  {/* Primary Action Row */}
                  <div
                    style={{ display: "flex", gap: 8 }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Link
                      href={`/subjects/${subj.slug}`}
                      className="ls-btn ls-btn-primary ls-btn-sm"
                      style={{
                        flex: 1,
                        justifyContent: "space-between",
                        minHeight: 40,
                      }}
                    >
                      <span>Enter House</span>
                      <span aria-hidden="true">→</span>
                    </Link>

                    {!isBuilt && (
                      <button
                        type="button"
                        onClick={() => addSubjectHouse(subj.id)}
                        className="ls-btn ls-btn-ghost ls-btn-sm"
                        style={{ minHeight: 40 }}
                      >
                        + Build
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </StreetShell>
  );
}

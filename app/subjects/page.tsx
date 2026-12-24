"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { StreetShell } from "@/components/StreetShell";
import { FigmaHouseArt, FigmaSubjectMotifBadge } from "@/components/FigmaArt";
import { getSubjectAccentTheme } from "@/components/StreetIllustrations";
import { useLearning } from "@/components/LearningProvider";
import { getSubjectsForClass } from "@/lib/curriculum";
import {
  ArrowRightIcon,
  BoltIcon,
} from "@/components/StreetIcons";
import {
  OrnamentalSectionEdge,
  SubjectPrintStamp,
} from "@/components/IndianPatterns";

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
    <StreetShell fullBleed bg="var(--ls-cream)" backHref="/hub" backLabel="Back to Street">
      <div style={{ display: "flex", flexDirection: "column", gap: "clamp(32px, 4.5vw, 56px)" }}>
        {/* Full-Bleed Royal Blue Directory Band + Organic Block-Print Scallop Transition */}
        <div data-ls-scroll-section className="ls-motion-hero-recede">
          <section
            className="ls-band-royal-spread"
            style={{ padding: "clamp(32px, 4vw, 52px) 0" }}
          >
          <div
            className="ls-container"
            style={{
              position: "relative",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-end",
              justifyContent: "space-between",
              gap: 20,
            }}
          >
            <div>
              <h1
                className="ls-h1"
                style={{ color: "var(--ls-cream)", marginTop: 0 }}
              >
                Explore Subject Houses
              </h1>
            </div>

            <p
              style={{
                margin: 0,
                maxWidth: 460,
                fontSize: 15,
                lineHeight: 1.55,
                color: "rgba(255, 248, 220, 0.88)",
              }}
            >
              Every subject has its own house on the street. Step inside any
              house to hop across its 1–6 concept stones and revise through
              street games.
            </p>
          </div>
          </section>
          <OrnamentalSectionEdge variant="scallop-stamp" />
        </div>

        {/* Open 4-Column Architectural Subject Houses Elevation directly on Warm Cream */}
        <section
          data-ls-scroll-section
          className="ls-container ls-motion-section-takeover"
        >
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
                concepts.find(
                  (c) => !progress.masteredConcepts.includes(c.id)
                ) || concepts[0];
              const houseNumeral = String(index + 1).padStart(2, "0");
              const theme = HOUSE_THEME[subj.id] || {
                spotClass: `ls-house-spot-${subj.id}`,
                number: houseNumeral,
                badgeClass: "ls-badge-blue",
              };

              return (
                <div
                  key={subj.id}
                  onClick={() => router.push(`/subjects/${subj.slug}`)}
                  className={`ls-house-spot ${theme.spotClass}`}
                  style={{ opacity: isBuilt ? 1 : 0.8 }}
                >
                  {/* Top Header: Editorial Numeral + Unboxed Subject Motif */}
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
                        gap: 8,
                        fontFamily: "var(--ls-font-display)",
                        fontSize: 22,
                        color: "rgba(22, 75, 131, 0.42)",
                        lineHeight: 1,
                      }}
                    >
                      <span>{houseNumeral}</span>
                      <SubjectPrintStamp subjectId={subj.id} size={19} />
                    </span>
                    <FigmaSubjectMotifBadge subjectId={subj.id} />
                  </div>

                  {/* Open Isometric Single-House Artwork (Transparent on Cream) */}
                  <div
                    style={{
                      height: 175,
                      margin: "12px 0 10px",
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
                      <h2 className="ls-h3" style={{ fontSize: 21 }}>
                        {subj.houseName}
                      </h2>
                      <span
                        style={{
                          fontSize: 12,
                          fontWeight: 800,
                          color: getSubjectAccentTheme(subj.id).ink,
                          flexShrink: 0,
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
                        lineHeight: 1.45,
                      }}
                    >
                      {concepts.length} hopscotch stones across{" "}
                      {subj.chapters.length}{" "}
                      {subj.chapters.length === 1 ? "chapter" : "chapters"} (
                      {subj.syllabusTag})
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
                          backgroundColor:
                            pct > 0
                              ? getSubjectAccentTheme(subj.id).stoneCompleted
                              : "var(--ls-royal)",
                        }}
                      />
                    </div>

                    {/* Next Concept + Direct Revise */}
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
                        Up next: <strong>{nextUnmastered?.title}</strong>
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

                    {/* Clean Editorial Bottom Action Line */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 10,
                        paddingTop: 10,
                        borderTop: "1px solid rgba(7, 80, 170, 0.14)",
                      }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Link
                        href={`/subjects/${subj.slug}`}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          flex: 1,
                          fontSize: 13.5,
                          fontWeight: 800,
                          color: "var(--ls-royal)",
                          textDecoration: "none",
                        }}
                      >
                        <span>Enter House</span>
                        <ArrowRightIcon size={15} />
                      </Link>

                      {!isBuilt && (
                        <button
                          type="button"
                          onClick={() => addSubjectHouse(subj.id)}
                          style={{
                            border: "none",
                            background: "transparent",
                            color: "var(--ls-pink-deep)",
                            fontSize: 12.5,
                            fontWeight: 800,
                            textDecoration: "none",
                            cursor: "pointer",
                          }}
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
        </section>
      </div>
    </StreetShell>
  );
}

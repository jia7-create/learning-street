"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { StreetShell } from "@/components/StreetShell";
import { useLearning } from "@/components/LearningProvider";
import { EditorialStar, SubjectIcon, TrophyIcon } from "@/components/StreetIcons";
import { OrnamentalSectionEdge } from "@/components/IndianPatterns";
import { getSubjectAccentTheme } from "@/components/StreetIllustrations";

const PROFILE_SUBJECT_COURSES = [
  { id: "biology", name: "Science", house: "The Biology House" },
  { id: "maths", name: "Mathematics", house: "The Maths House" },
  { id: "english", name: "English", house: "The English House" },
  { id: "history", name: "Social Science", house: "The History House" },
];

export default function ProfilePage() {
  const router = useRouter();
  const { learner, saveLearner, progress, ready, resetAll } = useLearning();

  const [activeTab, setActiveTab] = useState<
    "personal" | "security" | "notifications" | "subscription"
  >("personal");
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [bio, setBio] = useState("");
  const [grade, setGrade] = useState("6");
  const [board, setBoard] = useState("CBSE");
  const [enrolledIds, setEnrolledIds] = useState<string[]>([
    "biology",
    "maths",
    "english",
  ]);
  const [publicMastery, setPublicMastery] = useState(true);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    if (ready && learner) {
      setFullName(learner.name || "");
      setUsername(
        learner.username ||
          `@${(learner.name || "learner").toLowerCase().replace(/\s+/g, "_")}`
      );
      setEmail(
        learner.email ||
          `${(learner.name || "learner").toLowerCase().replace(/\s+/g, ".")}@studystreet.edu`
      );
      setBio(
        learner.bio ||
          "I love learning through games! Currently mastering concepts on Learning Street."
      );
      setGrade(learner.grade || "6");
      setBoard(learner.board || "CBSE");
      if (learner.enrolledSubjects?.length) {
        setEnrolledIds(learner.enrolledSubjects);
      }
      setPublicMastery(learner.publicMastery ?? true);
    }
  }, [ready, learner]);

  const level = Math.max(1, Math.floor(progress.xp / 30) + 1);
  const badgesCount = Math.max(1, progress.masteredConcepts.length);

  function toggleCourseId(courseId: string) {
    setEnrolledIds((prev) => {
      if (prev.includes(courseId)) {
        return prev.length > 1 ? prev.filter((id) => id !== courseId) : prev;
      }
      return [...prev, courseId];
    });
  }

  function handleSaveProfile(e: React.FormEvent) {
    e.preventDefault();
    const chosenNames = PROFILE_SUBJECT_COURSES.filter((c) =>
      enrolledIds.includes(c.id)
    ).map((c) => c.name);

    saveLearner({
      ...(learner || {
        name: "Jia Arun",
        grade: "6",
        board: "CBSE",
        subjects: chosenNames,
        language: "English",
      }),
      name: fullName.trim() || learner?.name || "Jia Arun",
      grade,
      classLevel: Number(grade),
      board,
      subjects: chosenNames,
      enrolledSubjects: enrolledIds,
      username: username.trim(),
      email: email.trim(),
      bio: bio.trim(),
      publicMastery,
    });

    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2200);
  }

  return (
    <StreetShell fullBleed bg="var(--ls-cream)" backHref="/hub" backLabel="Back to Study Street">
      <div style={{ display: "flex", flexDirection: "column", gap: "clamp(28px, 4vw, 44px)" }}>
        {/* Edge-to-Edge Royal Blue Resident Pass Header + Connected Animated Geometric Edge */}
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
                alignItems: "center",
                justifyContent: "space-between",
                gap: 20,
              }}
            >
              <div>
                <h1
                  className="ls-h1"
                  style={{ color: "var(--ls-cream)", marginTop: 0 }}
                >
                  Street Resident Profile
                </h1>
                <p
                  style={{
                    margin: "8px 0 0",
                    fontSize: 14.5,
                    color: "rgba(255, 248, 220, 0.88)",
                  }}
                >
                  Manage your personal information, active class &amp; board
                  syllabus, and house settings on Learning Street.
                </p>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
                <div
                  style={{
                    textAlign: "right",
                    color: "var(--ls-cream)",
                    fontSize: 13,
                  }}
                >
                  <div style={{ display: "inline-flex", alignItems: "center", gap: 6, fontWeight: 800 }}>
                    <TrophyIcon size={14} /> LVL {level}
                  </div>
                  <div style={{ opacity: 0.85, fontWeight: 700, marginTop: 2 }}>
                    {badgesCount} Stones Lit
                  </div>
                </div>
                <div
                  style={{
                    width: 68,
                    height: 68,
                    borderRadius: "50%",
                    backgroundColor: "var(--ls-cream)",
                    color: "var(--ls-royal)",
                    display: "grid",
                    placeItems: "center",
                    fontFamily: "var(--ls-font-display)",
                    fontSize: 30,
                  }}
                >
                  {(fullName || "J").charAt(0).toUpperCase()}
                </div>
              </div>
            </div>
          </section>

          <OrnamentalSectionEdge
            variant="scallop-stamp"
            fill="var(--ls-royal)"
            bg="var(--ls-cream)"
          />
        </div>

        <div
          style={{
            position: "relative",
            overflow: "hidden",
            paddingBottom: 24,
          }}
        >
          {/* Subtle reduced-opacity Study Street illustration watermark */}
          <img
            src="/figma/assets/study-street-hero.png"
            alt=""
            aria-hidden="true"
            style={{
              position: "absolute",
              right: "-4%",
              top: "-20px",
              width: "min(680px, 65vw)",
              height: "auto",
              opacity: 0.085,
              mixBlendMode: "multiply",
              pointerEvents: "none",
              userSelect: "none",
              zIndex: 0,
            }}
          />

          <div
            data-ls-scroll-section
            className="ls-container ls-editorial-split ls-motion-section-takeover"
            style={{
              position: "relative",
              zIndex: 1,
              display: "grid",
              gridTemplateColumns: "250px 1fr",
              gap: "clamp(24px, 4vw, 48px)",
              alignItems: "start",
            }}
          >
          {/* Left Navigation Column (Unboxed, Hairline Separated) */}
          <div
            style={{
              paddingRight: 20,
              borderRight: "1.5px solid rgba(7, 80, 170, 0.18)",
            }}
          >
            <div style={{ marginBottom: 18 }}>
              <strong
                style={{
                  display: "block",
                  fontSize: 20,
                  fontFamily: "var(--ls-font-display)",
                  color: "var(--ls-royal)",
                }}
              >
                {fullName || "Jia Arun"}
              </strong>
              <span style={{ fontSize: 12.5, color: "var(--ls-muted)" }}>
                {username}
              </span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {(
                [
                  { id: "personal", label: "Personal Info" },
                  { id: "security", label: "Security & Storage" },
                  { id: "notifications", label: "Notifications" },
                  { id: "subscription", label: "Resident Pass" },
                ] as const
              ).map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "10px 4px",
                      border: "none",
                      borderBottom: active
                        ? "2px solid var(--ls-royal)"
                        : "1px solid rgba(7, 80, 170, 0.12)",
                      backgroundColor: "transparent",
                      color: active ? "var(--ls-royal)" : "var(--ls-muted)",
                      fontSize: 14,
                      fontWeight: active ? 800 : 600,
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <span>{tab.label}</span>
                    <span>›</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Clean Personal Information Form directly on Cream */}
          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <div>
              {activeTab === "personal" ? (
                <form onSubmit={handleSaveProfile}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: 18,
                    }}
                  >
                    <div>
                      <h2 className="ls-h3">Personal Information</h2>
                      <p className="ls-caption" style={{ margin: "2px 0 0" }}>
                        Update your public profile and active curriculum
                        settings.
                      </p>
                    </div>
                    {savedNotice && (
                      <span
                        className="ls-badge ls-badge-mint"
                        style={{ borderRadius: 999, padding: "6px 14px" }}
                      >
                        ✓ Profile Saved
                      </span>
                    )}
                  </div>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: 16,
                      marginBottom: 16,
                    }}
                  >
                    <label>
                      <span
                        style={{
                          display: "block",
                          fontSize: 12.5,
                          fontWeight: 700,
                          color: "var(--ls-ink)",
                          marginBottom: 6,
                        }}
                      >
                        Full Name
                      </span>
                      <input
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="ls-input"
                      />
                    </label>

                    <label>
                      <span
                        style={{
                          display: "block",
                          fontSize: 12.5,
                          fontWeight: 700,
                          color: "var(--ls-ink)",
                          marginBottom: 6,
                        }}
                      >
                        Username
                      </span>
                      <input
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="ls-input"
                      />
                    </label>

                    <label>
                      <span
                        style={{
                          display: "block",
                          fontSize: 12.5,
                          fontWeight: 700,
                          color: "var(--ls-ink)",
                          marginBottom: 6,
                        }}
                      >
                        Email Address
                      </span>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="ls-input"
                      />
                    </label>

                    <label>
                      <span
                        style={{
                          display: "block",
                          fontSize: 12.5,
                          fontWeight: 700,
                          color: "var(--ls-ink)",
                          marginBottom: 6,
                        }}
                      >
                        Class / Grade
                      </span>
                      <select
                        value={grade}
                        onChange={(e) => setGrade(e.target.value)}
                        className="ls-select"
                      >
                        <option value="5">Class 5 (Junior Foundations)</option>
                        <option value="6">Class 6 (Middle School)</option>
                        <option value="7">Class 7 (Middle School)</option>
                        <option value="8">Class 8 (Secondary Foundations)</option>
                        <option value="9">Class 9 (Secondary Board Prep)</option>
                        <option value="10">Class 10 (Secondary Board)</option>
                      </select>
                    </label>

                    <label style={{ gridColumn: "1 / -1" }}>
                      <span
                        style={{
                          display: "block",
                          fontSize: 12.5,
                          fontWeight: 700,
                          color: "var(--ls-ink)",
                          marginBottom: 6,
                        }}
                      >
                        Board / Course Syllabus
                      </span>
                      <select
                        value={board}
                        onChange={(e) => setBoard(e.target.value)}
                        className="ls-select"
                      >
                        <option value="CBSE">CBSE (NCERT Aligned)</option>
                        <option value="ICSE">ICSE / ISC (CISCE Aligned)</option>
                        <option value="State Board">State Board</option>
                        <option value="IGCSE">IGCSE (Cambridge)</option>
                        <option value="IB">IB (MYP / Diploma)</option>
                      </select>
                    </label>

                    {/* Active Subject Houses / Courses Picker */}
                    <div style={{ gridColumn: "1 / -1" }}>
                      <span
                        style={{
                          display: "block",
                          fontSize: 12.5,
                          fontWeight: 700,
                          color: "var(--ls-ink)",
                          marginBottom: 8,
                        }}
                      >
                        Active Subject Houses &amp; Courses ({enrolledIds.length} selected)
                      </span>
                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns: "repeat(auto-fill, minmax(210px, 1fr))",
                          gap: 8,
                        }}
                      >
                        {PROFILE_SUBJECT_COURSES.map((course) => {
                          const active = enrolledIds.includes(course.id);
                          const theme = getSubjectAccentTheme(course.id);
                          return (
                            <button
                              key={course.id}
                              type="button"
                              onClick={() => toggleCourseId(course.id)}
                              aria-pressed={active}
                              style={{
                                padding: "9px 12px",
                                borderRadius: 12,
                                border: active
                                  ? `1.8px solid ${theme.stoneEdge}`
                                  : "1px dashed rgba(116, 93, 66, 0.38)",
                                backgroundColor: active ? theme.tintBg : "transparent",
                                color: active ? theme.ink : "var(--ls-ink-secondary)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                gap: 8,
                                cursor: "pointer",
                                textAlign: "left",
                              }}
                            >
                              <span
                                style={{
                                  display: "inline-flex",
                                  alignItems: "center",
                                  gap: 7,
                                  fontSize: 12.5,
                                  fontWeight: 800,
                                }}
                              >
                                <SubjectIcon subject={course.id} size={14} />
                                <span>{course.name}</span>
                              </span>
                              <span style={{ fontSize: 12, fontWeight: 800 }}>
                                {active ? "✓" : "+"}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <label style={{ display: "block", marginBottom: 18 }}>
                    <span
                      style={{
                        display: "block",
                        fontSize: 12.5,
                        fontWeight: 700,
                        color: "var(--ls-ink)",
                        marginBottom: 6,
                      }}
                    >
                      About Me (Bio)
                    </span>
                    <textarea
                      rows={3}
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      className="ls-input"
                      style={{
                        height: "auto",
                        padding: "10px 14px",
                        resize: "none",
                      }}
                    />
                  </label>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "flex-end",
                      gap: 12,
                    }}
                  >
                    <button type="submit" className="ls-btn ls-btn-primary">
                      Save Resident Profile →
                    </button>
                  </div>
                </form>
              ) : (
                <div>
                  <h2 className="ls-h3" style={{ marginBottom: 8 }}>
                    {activeTab === "security"
                      ? "Security & Local Persistence"
                      : activeTab === "notifications"
                        ? "Notification Preferences"
                        : "Learning Street Resident Pass"}
                  </h2>
                  <p className="ls-body" style={{ fontSize: 13.5 }}>
                    Your Learning Street progress, XP, mastered stones, and
                    subject houses are automatically persisted in your browser.
                  </p>
                </div>
              )}
            </div>

            {/* Public Mastery Profile Toggle Bar */}
            <div
              style={{
                padding: "16px 0",
                borderTop: "1px solid rgba(7, 80, 170, 0.16)",
                borderBottom: "1px solid rgba(7, 80, 170, 0.16)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div>
                <strong style={{ display: "block", fontSize: 14 }}>
                  Public Mastery Profile
                </strong>
                <span style={{ fontSize: 12.5, color: "var(--ls-muted)" }}>
                  Allow neighbours to see your lit hopscotch stones and high
                  scores on the street.
                </span>
              </div>
              <input
                type="checkbox"
                checked={publicMastery}
                onChange={(e) => setPublicMastery(e.target.checked)}
                style={{
                  width: 20,
                  height: 20,
                  accentColor: "var(--ls-ink)",
                  cursor: "pointer",
                }}
              />
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 14, alignItems: "center" }}>
              <button
                type="button"
                onClick={() => router.push("/")}
                className="ls-btn ls-btn-ghost ls-btn-sm"
                style={{ color: "#b91c1c" }}
              >
                ↪ Sign Out to Welcome Screen
              </button>
              <button
                type="button"
                onClick={() => {
                  resetAll();
                  router.push("/");
                }}
                className="ls-btn ls-btn-ghost ls-btn-sm"
              >
                Reset Revision Progress &amp; Start Fresh
              </button>
            </div>
          </div>
        </div>
        </div>
      </div>
    </StreetShell>
  );
}

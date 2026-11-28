"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { StreetShell } from "@/components/StreetShell";
import { useLearning } from "@/components/LearningProvider";

export default function ProfilePage() {
  const router = useRouter();
  const { learner, saveLearner, progress, ready } = useLearning();

  const [activeTab, setActiveTab] = useState<
    "personal" | "security" | "notifications" | "subscription"
  >("personal");
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [bio, setBio] = useState("");
  const [grade, setGrade] = useState("6");
  const [board, setBoard] = useState("CBSE");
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
      setPublicMastery(learner.publicMastery ?? true);
    }
  }, [ready, learner]);

  const level = Math.max(1, Math.floor(progress.xp / 30) + 1);
  const badgesCount = Math.max(1, progress.masteredConcepts.length);

  function handleSaveProfile(e: React.FormEvent) {
    e.preventDefault();
    if (!learner) return;

    saveLearner({
      ...learner,
      name: fullName.trim() || learner.name,
      grade,
      classLevel: Number(grade),
      board,
      username: username.trim(),
      email: email.trim(),
      bio: bio.trim(),
      publicMastery,
    });

    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2200);
  }

  return (
    <StreetShell bg="#ffffff" backHref="/hub" backLabel="Back to Study Street">
      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        <div>
          <span className="ls-badge ls-badge-mint" style={{ marginBottom: 8 }}>
            ✦ NEIGHBOURHOOD RESIDENT PASS
          </span>
          <h1 className="ls-h1">Street Resident Profile</h1>
          <p className="ls-body" style={{ marginTop: 4 }}>
            Manage your personal information, active class &amp; board syllabus,
            and house settings on Learning Street.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "320px 1fr",
            gap: 24,
            alignItems: "start",
          }}
        >
          {/* Left Card: Resident Identity & Tab Navigation */}
          <div className="ls-card">
            <div style={{ textAlign: "center", marginBottom: 18 }}>
              <div
                style={{
                  width: 80,
                  height: 80,
                  borderRadius: "50%",
                  margin: "0 auto 12px",
                  background:
                    "linear-gradient(135deg, var(--ls-pink-soft) 0%, var(--ls-blue) 100%)",
                  border: "2px solid var(--ls-ink)",
                  display: "grid",
                  placeItems: "center",
                  fontSize: 30,
                  fontWeight: 800,
                  color: "var(--ls-ink)",
                }}
              >
                {(fullName || "J").charAt(0).toUpperCase()}
              </div>
              <strong
                style={{
                  display: "block",
                  fontSize: 19,
                  fontWeight: 700,
                  color: "var(--ls-ink)",
                }}
              >
                {fullName || "Jia Arun"}
              </strong>
              <span style={{ fontSize: 12.5, color: "var(--ls-muted)" }}>
                {username}
              </span>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 10,
                marginBottom: 18,
              }}
            >
              <div
                style={{
                  padding: "12px",
                  borderRadius: 16,
                  backgroundColor: "var(--ls-mint)",
                  textAlign: "center",
                }}
              >
                <div style={{ fontSize: 16 }}>🏆</div>
                <strong
                  style={{ fontSize: 12.5, color: "var(--ls-mint-ink)" }}
                >
                  LVL {level}
                </strong>
              </div>
              <div
                style={{
                  padding: "12px",
                  borderRadius: 16,
                  backgroundColor: "var(--ls-blue)",
                  textAlign: "center",
                }}
              >
                <div style={{ fontSize: 16 }}>✪</div>
                <strong
                  style={{ fontSize: 12.5, color: "var(--ls-blue-ink)" }}
                >
                  {badgesCount} STONES
                </strong>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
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
                      padding: "11px 14px",
                      borderRadius: 12,
                      border: "none",
                      backgroundColor: active
                        ? "var(--ls-pink)"
                        : "transparent",
                      color: active ? "var(--ls-ink)" : "var(--ls-ink-secondary)",
                      fontSize: 13.5,
                      fontWeight: 700,
                      cursor: "pointer",
                      textAlign: "left",
                      transition: "background-color 0.16s ease",
                    }}
                  >
                    <span>{tab.label}</span>
                    <span>›</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Personal Information Form + Preferences */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div className="ls-card">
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
                        <option value="10">Class 10 (Secondary Board)</option>
                        <option value="12">Class 12 (Senior Secondary)</option>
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
                        Board / Curriculum Syllabus
                      </span>
                      <select
                        value={board}
                        onChange={(e) => setBoard(e.target.value)}
                        className="ls-select"
                      >
                        <option value="CBSE">CBSE (NCERT Aligned)</option>
                        <option value="ICSE">ICSE / ISC (CISCE Aligned)</option>
                      </select>
                    </label>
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
              className="ls-card"
              style={{
                padding: "16px 22px",
                backgroundColor: "var(--ls-surface-muted)",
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

            <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
              <button
                type="button"
                onClick={() => router.push("/")}
                className="ls-btn ls-btn-ghost ls-btn-sm"
                style={{ color: "#b91c1c" }}
              >
                ↪ Sign Out to Welcome Screen
              </button>
            </div>
          </div>
        </div>
      </div>
    </StreetShell>
  );
}

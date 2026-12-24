"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useLearning } from "@/components/LearningProvider";
import type { Learner } from "@/lib/progress";
import { createStudySession, saveStudySession } from "@/lib/study-session";
import { ArrowRightIcon, EditorialStar, SubjectIcon } from "@/components/StreetIcons";

const availableSubjects = [
  { name: "Science", key: "science", house: "The Biology House" },
  { name: "Mathematics", key: "maths", house: "The Maths House" },
  { name: "English", key: "english", house: "The English House" },
  { name: "Social Science", key: "history", house: "The History House" },
];

export default function Onboarding() {
  const router = useRouter();
  const { saveLearner, learner, attempts, ready } = useLearning();

  const [name, setName] = useState("");
  const [grade, setGrade] = useState("6");
  const [board, setBoard] = useState("CBSE");
  const [language, setLanguage] = useState("English");
  const [subjects, setSubjects] = useState<string[]>([
    "Science",
    "Mathematics",
    "English",
  ]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (ready && learner) {
      setName(learner.name);
      setGrade(learner.grade);
      setBoard(learner.board);
      setLanguage(learner.language);
      setSubjects(learner.subjects);
    }
  }, [ready, learner]);

  const toggle = (s: string) => {
    setSubjects((current) =>
      current.includes(s) ? current.filter((x) => x !== s) : [...current, s]
    );
  };

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim()) {
      setError("Please tell us your name so we can personalize your street.");
      return;
    }
    if (!subjects.length) {
      setError("Choose at least one subject house to build on your street.");
      return;
    }

    const nextLearner: Learner = {
      name: name.trim(),
      grade,
      board,
      subjects,
      language,
    };

    saveLearner(nextLearner);

    const continueToStudy =
      sessionStorage.getItem("learning-street-pending-study") === "true";
    sessionStorage.removeItem("learning-street-pending-study");

    if (continueToStudy) {
      saveStudySession(
        createStudySession(nextLearner, attempts, undefined, undefined, "/hub")
      );
      router.push("/saa-boo-three");
    } else {
      router.push("/hub");
    }
  }

  return (
    <main
      className="onboarding-page"
      style={{
        minHeight: "100dvh",
        overflowY: "auto",
        display: "flex",
        flexDirection: "column",
        padding: "18px clamp(20px, 4vw, 56px) 28px",
        boxSizing: "border-box",
        background: "var(--ls-cream)",
      }}
    >
      <div style={{ flexShrink: 0, marginBottom: 12 }}>
        <Link href="/" className="brand" style={{ color: "var(--ls-royal)" }}>
          <span className="brand-mark" style={{ background: "var(--ls-royal)", color: "var(--ls-cream)" }}>
            LS
          </span>{" "}
          Learning Street
        </Link>
      </div>

      <section
        className="onboarding-card ls-page-zoom"
        style={{
          margin: "auto",
          padding: "36px 42px",
          maxWidth: 740,
          width: "100%",
          boxSizing: "border-box",
          border: "1.5px solid var(--ls-royal-line)",
          boxShadow: "var(--ls-shadow-lg)",
          backgroundColor: "#ffffff",
        }}
      >
        <div
          className="step-label"
          style={{ color: "var(--ls-royal)" }}
        >
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "var(--ls-royal)" }}>
            <EditorialStar size={11} /> PERSONALIZED STREET SETUP
          </span>
          <span style={{ color: "var(--ls-muted)" }}>STEP 01 / 01</span>
        </div>

        <h1
          style={{
            margin: "10px 0 6px",
            fontFamily: "var(--ls-font-display)",
            fontWeight: 400,
            fontSize: "clamp(28px, 3.2vw, 38px)",
            color: "var(--ls-royal)",
            letterSpacing: "0.005em",
          }}
        >
          Let&apos;s meet, neighbour.
        </h1>
        <p style={{ margin: "0 0 14px", fontSize: 13 }}>
          Tell us your name and select your class so we can tailor the houses, games, and questions on your street.
        </p>

        <form onSubmit={submit} style={{ display: "grid", gap: 12 }}>
          <label className="field-label" style={{ gap: 5 }}>
            What is your name?
            <input
              autoFocus
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError("");
              }}
              placeholder="e.g. Jia, Maya, Arjun..."
              maxLength={48}
              style={{ height: 40 }}
            />
          </label>

          <div className="field-row" style={{ gap: 12 }}>
            <label className="field-label" style={{ gap: 5 }}>
              Your Class / Grade
              <select
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                style={{ height: 40 }}
              >
                <option value="5">Class 5 (Junior Foundations)</option>
                <option value="6">Class 6 (Middle School Concepts)</option>
                <option value="7">Class 7 (Middle School Concepts)</option>
                <option value="8">Class 8 (Secondary Foundations)</option>
                <option value="9">Class 9 (Secondary Board Prep)</option>
                <option value="10">Class 10 (Board Exam Level)</option>
              </select>
            </label>

            <label className="field-label" style={{ gap: 5 }}>
              Board / Course Syllabus
              <select
                value={board}
                onChange={(e) => setBoard(e.target.value)}
                style={{ height: 40 }}
              >
                <option value="CBSE">CBSE (NCERT Aligned)</option>
                <option value="ICSE">ICSE / ISC (CISCE Aligned)</option>
                <option value="State Board">State Board</option>
                <option value="IGCSE">IGCSE (Cambridge)</option>
                <option value="IB">IB (MYP / Diploma)</option>
              </select>
            </label>
          </div>

          <fieldset className="subject-picker">
            <legend style={{ marginBottom: 6 }}>
              Which subject houses do you want on your street?
            </legend>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, 1fr)",
                gap: "8px",
              }}
            >
              {availableSubjects.map((s) => {
                const isChosen = subjects.includes(s.name);
                return (
                  <button
                    type="button"
                    key={s.name}
                    className={`subject-choice ${isChosen ? "chosen" : ""}`}
                    onClick={() => toggle(s.name)}
                    aria-pressed={isChosen}
                    style={{
                      padding: "10px 12px",
                      borderRadius: "12px",
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      border: isChosen ? "2px solid var(--ls-royal)" : "1px solid var(--ls-line)",
                      backgroundColor: isChosen ? "var(--ls-blue-soft)" : "#fff",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <span
                      style={{
                        width: "22px",
                        height: "22px",
                        borderRadius: "6px",
                        display: "grid",
                        placeItems: "center",
                        fontSize: "11px",
                        fontWeight: 800,
                        backgroundColor: isChosen ? "var(--ls-royal)" : "#edf0f7",
                        color: isChosen ? "var(--ls-cream)" : "#777",
                      }}
                    >
                      {isChosen ? "✓" : "+"}
                    </span>
                    <div>
                      <strong
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 6,
                          fontSize: "13px",
                          color: "var(--ls-ink)",
                        }}
                      >
                        <SubjectIcon subject={s.key} size={14} /> {s.name}
                      </strong>
                      <small style={{ display: "block", fontSize: "10px", color: "var(--ls-muted)" }}>
                        {s.house}
                      </small>
                    </div>
                  </button>
                );
              })}
            </div>
          </fieldset>

          <label className="field-label" style={{ gap: 5 }}>
            Language for explanations
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              style={{ height: 40 }}
            >
              <option value="English">English</option>
              <option value="Hinglish">Hinglish (Hindi + English)</option>
              <option value="Hindi">Hindi</option>
            </select>
          </label>

          {error && (
            <p
              className="form-error"
              role="alert"
              style={{ color: "#c92a2a", fontWeight: 600, margin: 0 }}
            >
              {error}
            </p>
          )}

          <button
            className="ls-btn ls-btn-primary ls-btn-lg"
            type="submit"
            style={{ width: "100%", marginTop: 4 }}
          >
            <span>Enter Learning Street</span>
            <ArrowRightIcon size={16} />
          </button>
        </form>
      </section>
    </main>
  );
}

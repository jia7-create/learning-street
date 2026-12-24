"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { Concept, CurriculumSubject } from "@/lib/curriculum";
import type { ConceptStoneView, SubjectHouseView } from "@/lib/curriculum";
import { useLearning } from "./LearningProvider";
import {
  clearStoneSession,
  readStoneSession,
  saveStoneSession,
} from "@/lib/revision-engine";
import { ArrowRightIcon, ChatIcon, EditorialStar } from "./StreetIcons";
import { getSubjectAccentTheme } from "./StreetIllustrations";

type StageNum = 1 | 2 | 3 | 4 | 5 | 6;

const STAGE_LABELS: Array<{ num: StageNum; title: string }> = [
  { num: 1, title: "Quick Recall" },
  { num: 2, title: "Interactive" },
  { num: 3, title: "Refresher" },
  { num: 4, title: "Practice" },
  { num: 5, title: "Check" },
  { num: 6, title: "Result" },
];

/** Interactive SVG visual for Maths Geometry (Triangles & Angles) + Perimeter/Fractions */
function InteractiveMathsVisual({ conceptId }: { conceptId: string }) {
  const isMensuration =
    conceptId.includes("perimeter") || conceptId.includes("area");
  const isFraction =
    conceptId.includes("fraction") || conceptId.includes("decimal");

  const [angleA, setAngleA] = useState(60);
  const [angleB, setAngleB] = useState(60);
  const angleC = Math.max(10, 180 - angleA - angleB);

  const [rectL, setRectL] = useState(6);
  const [rectW, setRectW] = useState(4);

  const [numParts, setNumParts] = useState(3);
  const [denParts, setDenParts] = useState(4);

  if (isMensuration) {
    const perimeter = 2 * (rectL + rectW);
    const area = rectL * rectW;
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 20,
            alignItems: "center",
          }}
        >
          <svg
            viewBox="0 0 220 140"
            style={{ width: 210, height: 130, flexShrink: 0 }}
            aria-label="Interactive rectangle perimeter and area visual"
          >
            <rect
              x="25"
              y="22"
              width={rectL * 16}
              height={rectW * 14}
              fill="rgba(22, 75, 131, 0.14)"
              stroke="#164B83"
              strokeWidth="2.5"
              rx="4"
            />
            <text
              x={25 + rectL * 8}
              y="15"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill="#164B83"
            >
              Length = {rectL} cm
            </text>
            <text
              x={32 + rectL * 16}
              y={24 + rectW * 7}
              fontSize="11"
              fontWeight="700"
              fill="#B98B55"
            >
              W = {rectW}
            </text>
          </svg>

          <div style={{ flex: 1, minWidth: 180 }}>
            <label
              style={{
                display: "block",
                fontSize: 12.5,
                fontWeight: 700,
                color: "var(--ls-ink)",
                marginBottom: 4,
              }}
            >
              Length: {rectL} cm
              <input
                type="range"
                min={2}
                max={9}
                value={rectL}
                onChange={(e) => setRectL(Number(e.target.value))}
                style={{ width: "100%", accentColor: "#164B83" }}
              />
            </label>
            <label
              style={{
                display: "block",
                fontSize: 12.5,
                fontWeight: 700,
                color: "var(--ls-ink)",
                marginBottom: 8,
              }}
            >
              Width: {rectW} cm
              <input
                type="range"
                min={2}
                max={7}
                value={rectW}
                onChange={(e) => setRectW(Number(e.target.value))}
                style={{ width: "100%", accentColor: "#B98B55" }}
              />
            </label>
            <p
              style={{
                margin: 0,
                fontSize: 13,
                color: "var(--ls-royal)",
                fontWeight: 700,
              }}
            >
              Perimeter (boundary) = {perimeter} cm • Area (surface) = {area}{" "}
              cm²
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (isFraction) {
    const clampedNum = Math.min(numParts, denParts);
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {Array.from({ length: denParts }).map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setNumParts(i + 1)}
              style={{
                flex: 1,
                minWidth: 32,
                height: 44,
                borderRadius: 6,
                border: "1.5px solid #164B83",
                backgroundColor:
                  i < clampedNum ? "#164B83" : "rgba(22, 75, 131, 0.08)",
                color: i < clampedNum ? "#F6F4EC" : "#164B83",
                fontWeight: 800,
                fontSize: 13,
                cursor: "pointer",
              }}
            >
              1/{denParts}
            </button>
          ))}
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 10,
          }}
        >
          <span
            style={{ fontSize: 13.5, fontWeight: 700, color: "var(--ls-royal)" }}
          >
            Fraction = {clampedNum}/{denParts} ({Math.round((clampedNum / denParts) * 100)}%) — Decimal ={" "}
            {(clampedNum / denParts).toFixed(2)}
          </span>
          <div style={{ display: "flex", gap: 6 }}>
            {[2, 4, 5, 8].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDenParts(d)}
                className="ls-btn ls-btn-ghost ls-btn-sm"
                style={{
                  minHeight: 28,
                  padding: "0 10px",
                  borderColor:
                    denParts === d ? "var(--ls-royal)" : "var(--ls-line)",
                }}
              >
                {d} parts
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Interactive Triangle & Angle Sum Explorer (preserved & expanded!)
  const radA = (angleA * Math.PI) / 180;
  const radB = (angleB * Math.PI) / 180;
  const baseLen = 140;
  const xA = 35;
  const yA = 115;
  const xB = xA + baseLen;
  const yB = 115;
  const tanSum = Math.tan(radA) + Math.tan(radB);
  const h =
    tanSum > 0.1
      ? Math.min(92, (baseLen * Math.tan(radA) * Math.tan(radB)) / tanSum)
      : 50;
  const dx = h / Math.max(0.18, Math.tan(radA));
  const xC = Math.max(25, Math.min(185, xA + dx));
  const yC = Math.max(16, yA - h);

  const typeLabel =
    angleA === 90 || angleB === 90 || angleC === 90
      ? "Right-Angled Triangle (one 90° corner)"
      : angleA > 90 || angleB > 90 || angleC > 90
        ? "Obtuse Triangle (one angle > 90°)"
        : angleA === 60 && angleB === 60
          ? "Equilateral Triangle (all 60°)"
          : angleA === angleB || angleB === angleC || angleA === angleC
            ? "Isosceles Triangle (two equal angles)"
            : "Acute Triangle (all angles < 90°)";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: 18,
        }}
      >
        <svg
          viewBox="0 0 210 132"
          style={{ width: 205, height: 130, flexShrink: 0 }}
          aria-label="Interactive adjustable triangle explorer"
        >
          <polygon
            points={`${xA},${yA} ${xB},${yB} ${xC},${yC}`}
            fill="rgba(22, 75, 131, 0.12)"
            stroke="#164B83"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <circle cx={xA} cy={yA} r="4" fill="#B98B55" />
          <circle cx={xB} cy={yB} r="4" fill="#164B83" />
          <circle cx={xC} cy={yC} r="4" fill="#252D35" />
          <text x={xA - 12} y={yA + 12} fontSize="10.5" fontWeight="800" fill="#B98B55">
            {angleA}°
          </text>
          <text x={xB - 8} y={yB + 12} fontSize="10.5" fontWeight="800" fill="#164B83">
            {angleB}°
          </text>
          <text x={xC - 10} y={yC - 6} fontSize="10.5" fontWeight="800" fill="#252D35">
            {angleC}°
          </text>
        </svg>

        <div style={{ flex: 1, minWidth: 180 }}>
          <label
            style={{
              display: "block",
              fontSize: 12,
              fontWeight: 700,
              color: "var(--ls-ink)",
              marginBottom: 4,
            }}
          >
            Adjust Angle A: {angleA}°
            <input
              type="range"
              min={20}
              max={110}
              value={angleA}
              onChange={(e) => {
                const nextA = Number(e.target.value);
                setAngleA(nextA);
                if (nextA + angleB >= 170) setAngleB(Math.max(20, 165 - nextA));
              }}
              style={{ width: "100%", accentColor: "#B98B55" }}
            />
          </label>
          <label
            style={{
              display: "block",
              fontSize: 12,
              fontWeight: 700,
              color: "var(--ls-ink)",
              marginBottom: 8,
            }}
          >
            Adjust Angle B: {angleB}°
            <input
              type="range"
              min={20}
              max={110}
              value={angleB}
              onChange={(e) => {
                const nextB = Number(e.target.value);
                setAngleB(nextB);
                if (angleA + nextB >= 170) setAngleA(Math.max(20, 165 - nextB));
              }}
              style={{ width: "100%", accentColor: "#164B83" }}
            />
          </label>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: "var(--ls-royal)" }}>
            {angleA}° + {angleB}° + {angleC}° = 180° • {typeLabel}
          </div>
        </div>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        <button
          type="button"
          className="ls-btn ls-btn-ghost ls-btn-sm"
          style={{ minHeight: 28, padding: "0 10px", fontSize: 11.5 }}
          onClick={() => {
            setAngleA(90);
            setAngleB(45);
          }}
        >
          Right (90°-45°-45°)
        </button>
        <button
          type="button"
          className="ls-btn ls-btn-ghost ls-btn-sm"
          style={{ minHeight: 28, padding: "0 10px", fontSize: 11.5 }}
          onClick={() => {
            setAngleA(60);
            setAngleB(60);
          }}
        >
          Equilateral (60°)
        </button>
        <button
          type="button"
          className="ls-btn ls-btn-ghost ls-btn-sm"
          style={{ minHeight: 28, padding: "0 10px", fontSize: 11.5 }}
          onClick={() => {
            setAngleA(105);
            setAngleB(40);
          }}
        >
          Obtuse (105°)
        </button>
      </div>
    </div>
  );
}

const PLANT_PART_CONCEPT_IDS = new Set([
  "roots",
  "tap-fibrous",
  "stem",
  "leaves",
  "venation",
  "flowers",
  "herbs-shrubs-trees",
  "transpiration",
]);

function InteractiveSubjectVisual({
  subjectId,
  subjectName,
  concept,
  curriculumConcept,
  onExplore,
}: {
  subjectId: string;
  subjectName: string;
  concept: ConceptStoneView;
  curriculumConcept: Concept;
  onExplore: () => void;
}) {
  const [selectedPart, setSelectedPart] = useState<string>("principle");
  const [activeKeywordIdx, setActiveKeywordIdx] = useState<number>(0);
  const theme = getSubjectAccentTheme(subjectId);

  // Reset selected lens whenever the active concept changes
  useEffect(() => {
    setSelectedPart("principle");
    setActiveKeywordIdx(0);
  }, [concept.id]);

  const cid = concept.id.toLowerCase();
  const isGeometryOrFractionMaths =
    subjectId === "maths" &&
    !cid.startsWith("m12") &&
    !cid.startsWith("m10") &&
    (cid.includes("perimeter") ||
      cid.includes("area") ||
      cid.includes("fraction") ||
      cid.includes("decimal") ||
      cid.includes("half") ||
      cid.includes("angle") ||
      cid.includes("triangle"));

  if (isGeometryOrFractionMaths) {
    return (
      <div onPointerDown={onExplore}>
        <InteractiveMathsVisual conceptId={concept.id} />
      </div>
    );
  }

  if (subjectId === "biology" && PLANT_PART_CONCEPT_IDS.has(concept.id)) {
    const parts = [
      { id: "flower", label: "Flower", detail: "Develops fruits & seeds after pollination." },
      { id: "leaves", label: "Leaf & Venation", detail: "Makes food with sunlight; shows reticulate or parallel veins." },
      { id: "stem", label: "Stem", detail: "Carries water & minerals upward from roots to leaves." },
      { id: "roots", label: "Roots (Tap / Fibrous)", detail: "Anchors plant in soil and absorbs water & minerals." },
    ];
    const active = parts.find((p) => p.id === selectedPart) || parts[3];
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <span style={{ fontSize: 11.5, fontWeight: 700, color: "var(--ls-ink-secondary)" }}>
          Tap each plant zone to trace how {concept.title.toLowerCase()} connects to the whole plant:
        </span>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {parts.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setSelectedPart(p.id);
                onExplore();
              }}
              className={
                active.id === p.id ? "ls-btn ls-btn-primary ls-btn-sm" : "ls-btn ls-btn-ghost ls-btn-sm"
              }
              style={{ minHeight: 30, padding: "0 12px", fontSize: 12 }}
            >
              {p.label}
            </button>
          ))}
        </div>
        <div
          style={{
            padding: "8px 12px",
            borderLeft: `2.5px solid ${theme.stoneCompleted}`,
            fontSize: 13,
            color: "var(--ls-ink)",
          }}
        >
          <strong>{active.label}:</strong> {active.detail}
        </div>
      </div>
    );
  }

  // Universal Curriculum-Grounded Interactive Explorer for ALL Subjects, Classes (5–12) & Boards!
  const lenses = [
    {
      id: "principle",
      label: "Core Idea",
      heading: `${subjectName} • Core Principle`,
      body: curriculumConcept.explanation,
    },
    {
      id: "clues",
      label: `Key Clues (${curriculumConcept.keywords.length})`,
      heading: "Syllabus Keywords & Signals",
      body: curriculumConcept.question.explanation,
    },
    {
      id: "worked",
      label: "Worked Example",
      heading: curriculumConcept.question.prompt,
      body: `Answer: ${curriculumConcept.question.answer} — ${curriculumConcept.question.explanation}`,
    },
    {
      id: "trap",
      label: "Common Trap",
      heading: "Watch Out for This Mix-Up",
      body: curriculumConcept.misconception,
    },
  ];

  const activeLens = lenses.find((l) => l.id === selectedPart) || lenses[0];
  const keywords = curriculumConcept.keywords || [];
  const activeKeyword = keywords[activeKeywordIdx] || keywords[0];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <span style={{ fontSize: 11.5, fontWeight: 700, color: "var(--ls-ink-secondary)" }}>
        Inspect {concept.title} across four interactive revision lenses:
      </span>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
        {lenses.map((lens) => {
          const isActive = activeLens.id === lens.id;
          return (
            <button
              key={lens.id}
              type="button"
              onClick={() => {
                setSelectedPart(lens.id);
                onExplore();
              }}
              style={{
                minHeight: 30,
                padding: "4px 12px",
                borderRadius: 999,
                border: isActive
                  ? `1.6px solid ${theme.stoneEdge}`
                  : "1.2px dashed rgba(116, 93, 66, 0.45)",
                backgroundColor: isActive ? theme.tintBg : "transparent",
                color: isActive ? theme.ink : "var(--ls-ink-secondary)",
                fontSize: 12,
                fontWeight: 800,
                cursor: "pointer",
              }}
            >
              {lens.label}
            </button>
          );
        })}
      </div>

      <div
        style={{
          padding: "10px 14px",
          borderRadius: 12,
          backgroundColor: theme.tintBg,
          borderLeft: `3px solid ${theme.stoneCompleted}`,
          display: "flex",
          flexDirection: "column",
          gap: 6,
        }}
      >
        <strong style={{ fontSize: 12.5, color: theme.ink }}>
          {activeLens.heading}
        </strong>
        <p style={{ margin: 0, fontSize: 13.2, lineHeight: 1.52, color: "var(--ls-ink)" }}>
          {activeLens.body}
        </p>

        {activeLens.id === "clues" && keywords.length > 0 && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 4 }}>
            {keywords.map((kw, idx) => (
              <button
                key={kw}
                type="button"
                onClick={() => {
                  setActiveKeywordIdx(idx);
                  onExplore();
                }}
                style={{
                  padding: "3px 10px",
                  borderRadius: 999,
                  border:
                    idx === activeKeywordIdx
                      ? `1.4px solid ${theme.stoneEdge}`
                      : `1px solid ${theme.stoneCompleted}`,
                  backgroundColor:
                    idx === activeKeywordIdx ? theme.stoneCompleted : "#FDFBF5",
                  color: idx === activeKeywordIdx ? "#FCF9F2" : theme.ink,
                  fontSize: 11.5,
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                #{kw}
              </button>
            ))}
            {activeKeyword && (
              <span
                style={{
                  width: "100%",
                  fontSize: 11.5,
                  color: "var(--ls-ink-secondary)",
                  marginTop: 2,
                }}
              >
                Spot <strong>&ldquo;{activeKeyword}&rdquo;</strong> in street game clues to lock onto{" "}
                <strong>{concept.title}</strong>.
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export function ConceptStoneExperience({
  subjectView,
  curriculumSubject,
  conceptView,
  curriculumConcept,
  nextConceptView,
  resumeRequested = false,
  restartRequested = false,
  onSelectNextConcept,
}: {
  subjectView: SubjectHouseView;
  curriculumSubject: CurriculumSubject;
  conceptView: ConceptStoneView;
  curriculumConcept: Concept;
  nextConceptView?: ConceptStoneView;
  resumeRequested?: boolean;
  restartRequested?: boolean;
  onSelectNextConcept?: () => void;
}) {
  const { recordAttempt, markConceptMastered } = useLearning();

  const [stage, setStage] = useState<StageNum>(1);
  const [recallPicked, setRecallPicked] = useState<string | null>(null);
  const [exploredVisual, setExploredVisual] = useState(false);

  // Stage 4 Practice state + recovery counters
  const [practicePicked, setPracticePicked] = useState<string | null>(null);
  const [practiceWrongCount, setPracticeWrongCount] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [showSimpler, setShowSimpler] = useState(false);

  // Stage 5 Check understanding state + recovery counters
  const [checkPicked, setCheckPicked] = useState<string | null>(null);
  const [checkWrongCount, setCheckWrongCount] = useState(0);
  const [checkHintOpen, setCheckHintOpen] = useState(false);

  const [checkScore, setCheckScore] = useState({ correct: 0, total: 0 });
  const [abandonedNotice, setAbandonedNotice] = useState(false);

  // Restore saved midway stone session if requested or matching concept
  useEffect(() => {
    if (restartRequested) {
      clearStoneSession();
      setStage(1);
      setRecallPicked(null);
      setPracticePicked(null);
      setCheckPicked(null);
      setPracticeWrongCount(0);
      setCheckWrongCount(0);
      setShowHint(false);
      setShowSimpler(false);
      setCheckHintOpen(false);
      setAbandonedNotice(false);
      return;
    }

    const saved = readStoneSession();
    if (saved && saved.conceptId === conceptView.id && saved.stage > 1 && saved.stage < 6) {
      if (resumeRequested) {
        setStage(saved.stage as StageNum);
        if (saved.recallAnswer) setRecallPicked(saved.recallAnswer);
        if (saved.interactiveExplored) setExploredVisual(true);
      } else {
        setAbandonedNotice(true);
      }
    } else {
      setStage(1);
      setRecallPicked(null);
      setPracticePicked(null);
      setCheckPicked(null);
      setPracticeWrongCount(0);
      setCheckWrongCount(0);
      setShowHint(false);
      setShowSimpler(false);
      setCheckHintOpen(false);
      setAbandonedNotice(false);
    }
  }, [conceptView.id, resumeRequested, restartRequested]);

  // Persist midway progress whenever advancing stages 1..5
  const updateStage = (nextStage: StageNum) => {
    setStage(nextStage);
    if (nextStage < 6) {
      saveStoneSession({
        subjectSlug: subjectView.slug,
        conceptId: conceptView.id,
        conceptTitle: conceptView.title,
        subjectName: subjectView.name,
        stage: nextStage,
        recallAnswer: recallPicked || undefined,
        recallRevealed: Boolean(recallPicked),
        interactiveExplored: exploredVisual,
        updatedAt: new Date().toISOString(),
      });
    } else {
      clearStoneSession();
    }
  };

  // Build Practice options (Stage 4: spot the true statement / misconception check)
  const practiceOptions = useMemo(() => {
    const distractorConcept =
      curriculumSubject.concepts.find((c) => c.id !== curriculumConcept.id) ||
      curriculumConcept;
    return [
      {
        id: "true-rule",
        label: curriculumConcept.explanation,
        isCorrect: true,
      },
      {
        id: "misconception",
        label: `${curriculumConcept.title} works identically to ${distractorConcept.title} — ${curriculumConcept.misconception.split(";")[0].toLowerCase().replace(/^not\s+/i, "")}.`,
        isCorrect: false,
      },
    ];
  }, [curriculumConcept, curriculumSubject.concepts]);

  const isTriangleSubject = subjectView.id === "maths";

  const handleRecallPick = (opt: string) => {
    setRecallPicked(opt);
    const isCorrect = opt === curriculumConcept.question.answer;
    recordAttempt({
      subject: subjectView.name,
      conceptId: conceptView.id,
      conceptTitle: conceptView.title,
      game: "concept-recall",
      correct: isCorrect,
      responseTimeMs: 4500,
      difficulty: 1,
    });
  };

  const handlePracticePick = (optId: string, isCorrect: boolean) => {
    setPracticePicked(optId);
    if (!isCorrect) {
      setPracticeWrongCount((c) => c + 1);
    }
  };

  const handleCheckPick = (opt: string) => {
    setCheckPicked(opt);
    const isCorrect = opt === curriculumConcept.question.answer;
    recordAttempt({
      subject: subjectView.name,
      conceptId: conceptView.id,
      conceptTitle: conceptView.title,
      game: "concept-check",
      correct: isCorrect,
      responseTimeMs: 5000,
      difficulty: 2,
    });
    if (isCorrect) {
      setCheckScore((prev) => ({
        correct: prev.correct + 1,
        total: prev.total + 1,
      }));
    } else {
      setCheckWrongCount((c) => c + 1);
      setCheckScore((prev) => ({
        correct: prev.correct,
        total: prev.total + 1,
      }));
    }
  };

  const finishRevision = () => {
    const passed = checkPicked === curriculumConcept.question.answer;
    if (passed) {
      markConceptMastered(conceptView.id, 15);
    }
    updateStage(6);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {/* Midway Resume Recovery Banner (Scenario 6C: "Taking a break?") */}
      {abandonedNotice && (
        <div
          style={{
            padding: "10px 14px",
            borderLeft: "3px solid var(--ls-ochre)",
            backgroundColor: "rgba(185, 139, 85, 0.1)",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 10,
          }}
        >
          <span style={{ fontSize: 12.5, color: "var(--ls-ink)" }}>
            <strong>Taking a break?</strong> You paused partway through{" "}
            {conceptView.title}.
          </span>
          <div style={{ display: "flex", gap: 10 }}>
            <button
              type="button"
              onClick={() => {
                const saved = readStoneSession();
                if (saved?.stage) setStage(saved.stage as StageNum);
                setAbandonedNotice(false);
              }}
              className="ls-btn ls-btn-primary ls-btn-sm"
              style={{ minHeight: 28, padding: "0 12px", fontSize: 11.5 }}
            >
              Resume Revision
            </button>
            <button
              type="button"
              onClick={() => {
                clearStoneSession();
                setAbandonedNotice(false);
                updateStage(1);
              }}
              style={{
                background: "transparent",
                border: "none",
                textDecoration: "none",
                fontSize: 12,
                fontWeight: 700,
                color: "var(--ls-ink-secondary)",
                cursor: "pointer",
              }}
            >
              Restart Concept
            </button>
          </div>
        </div>
      )}

      {/* Continuous 6-Stage Stepper Bar */}
      <nav
        aria-label="Concept revision stages"
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 6,
          paddingBottom: 10,
          borderBottom: "1px solid var(--ls-line)",
        }}
      >
        {STAGE_LABELS.map((s) => {
          const active = stage === s.num;
          const completed = stage > s.num;
          return (
            <button
              key={s.num}
              type="button"
              onClick={() => updateStage(s.num)}
              style={{
                padding: "4px 9px",
                borderRadius: 999,
                border: active
                  ? "1.5px solid var(--ls-royal)"
                  : "1px solid rgba(22, 75, 131, 0.18)",
                backgroundColor: active
                  ? "var(--ls-royal)"
                  : completed
                    ? "rgba(168, 185, 160, 0.28)"
                    : "transparent",
                color: active
                  ? "var(--ls-cream)"
                  : completed
                    ? "var(--ls-ink)"
                    : "var(--ls-ink-secondary)",
                fontSize: 11,
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              {s.num}. {s.title}
            </button>
          );
        })}
      </nav>

      {/* STAGE 1 — QUICK RECALL */}
      {stage === 1 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: "var(--ls-ink)" }}>
            Before opening notes: {curriculumConcept.question.prompt}
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {curriculumConcept.question.options.map((opt) => {
              const chosen = recallPicked === opt;
              const isRight = opt === curriculumConcept.question.answer;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handleRecallPick(opt)}
                  style={{
                    textAlign: "left",
                    padding: "9px 14px",
                    borderRadius: 10,
                    border: chosen
                      ? `2px solid ${isRight ? "#2b7a4b" : "#B98B55"}`
                      : "1px solid var(--ls-line)",
                    backgroundColor: chosen
                      ? isRight
                        ? "rgba(168, 185, 160, 0.24)"
                        : "rgba(185, 139, 85, 0.14)"
                      : "#ffffff",
                    fontSize: 13.5,
                    fontWeight: 600,
                    color: "var(--ls-ink)",
                    cursor: "pointer",
                  }}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {recallPicked && (
            <div
              style={{
                paddingLeft: 12,
                borderLeft: `2.5px solid ${
                  recallPicked === curriculumConcept.question.answer
                    ? "#2b7a4b"
                    : "var(--ls-ochre)"
                }`,
                fontSize: 13,
                lineHeight: 1.5,
              }}
            >
              {recallPicked === curriculumConcept.question.answer
                ? "Nice recall! Now explore how it works visually in Stage 2."
                : "Not quite! That is why Stage 2 lets you see and manipulate the idea first."}
            </div>
          )}

          <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
            <button
              type="button"
              onClick={() => updateStage(2)}
              className="ls-btn ls-btn-primary ls-btn-sm"
            >
              <span>{recallPicked ? "Open Interactive Visual →" : "Skip Recall to Visual →"}</span>
            </button>
          </div>
        </div>
      )}

      {/* STAGE 2 — INTERACTIVE REVISION */}
      {stage === 2 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <InteractiveSubjectVisual
            subjectId={subjectView.id}
            subjectName={subjectView.name}
            concept={conceptView}
            curriculumConcept={curriculumConcept}
            onExplore={() => setExploredVisual(true)}
          />

          <div style={{ display: "flex", justifyContent: "space-between", gap: 10, marginTop: 4 }}>
            <button
              type="button"
              onClick={() => updateStage(1)}
              className="ls-btn ls-btn-ghost ls-btn-sm"
            >
              ← Recall
            </button>
            <button
              type="button"
              onClick={() => {
                setExploredVisual(true);
                updateStage(3);
              }}
              className="ls-btn ls-btn-primary ls-btn-sm"
            >
              Memory Refresher →
            </button>
          </div>
        </div>
      )}

      {/* STAGE 3 — MEMORY REFRESHER */}
      {stage === 3 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <p style={{ margin: 0, fontSize: 14, lineHeight: 1.55, color: "var(--ls-ink)" }}>
            {conceptView.summary}
          </p>
          <div
            style={{
              padding: "6px 0 6px 12px",
              borderLeft: "2.5px solid var(--ls-royal)",
              fontSize: 13,
              color: "var(--ls-ink-secondary)",
            }}
          >
            <strong style={{ color: "var(--ls-royal)" }}>Key rule: </strong>
            {curriculumConcept.question.explanation}
          </div>
          <div
            style={{
              padding: "6px 0 6px 12px",
              borderLeft: "2.5px solid var(--ls-ochre)",
              fontSize: 13,
              color: "var(--ls-ink)",
            }}
          >
            <strong style={{ color: "var(--ls-ochre-ink)" }}>Watch out: </strong>
            {curriculumConcept.misconception}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
            <button
              type="button"
              onClick={() => updateStage(2)}
              className="ls-btn ls-btn-ghost ls-btn-sm"
            >
              ← Visual
            </button>
            <button
              type="button"
              onClick={() => updateStage(4)}
              className="ls-btn ls-btn-primary ls-btn-sm"
            >
              Try Practice →
            </button>
          </div>
        </div>
      )}

      {/* STAGE 4 — PRACTICE WITH FAILURE RECOVERY A & B */}
      {stage === 4 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <p style={{ margin: 0, fontSize: 13.5, fontWeight: 700 }}>
            Which statement accurately applies <strong>{conceptView.title}</strong>?
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {practiceOptions.map((opt) => {
              const selected = practicePicked === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handlePracticePick(opt.id, opt.isCorrect)}
                  style={{
                    textAlign: "left",
                    padding: "10px 14px",
                    borderRadius: 10,
                    border: selected
                      ? `2px solid ${opt.isCorrect ? "#2b7a4b" : "var(--ls-ochre)"}`
                      : "1px solid var(--ls-line)",
                    backgroundColor: selected
                      ? opt.isCorrect
                        ? "rgba(168, 185, 160, 0.25)"
                        : "rgba(185, 139, 85, 0.14)"
                      : "#ffffff",
                    fontSize: 13,
                    lineHeight: 1.45,
                    color: "var(--ls-ink)",
                    cursor: "pointer",
                  }}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {practicePicked === "misconception" && (
            <div
              style={{
                padding: "10px 14px",
                borderLeft: "3px solid var(--ls-ochre)",
                backgroundColor: "rgba(185, 139, 85, 0.1)",
                display: "flex",
                flexDirection: "column",
                gap: 8,
              }}
            >
              <strong style={{ fontSize: 13.5, color: "var(--ls-ink)" }}>
                {practiceWrongCount >= 2
                  ? "Let's try a different approach."
                  : "Not quite! Let's look at that again."}
              </strong>
              <p style={{ margin: 0, fontSize: 12.5, color: "var(--ls-ink-secondary)" }}>
                {practiceWrongCount >= 2
                  ? `Worked cue: Remember "${curriculumConcept.keywords.slice(0, 3).join(", ")}" — ${curriculumConcept.question.explanation}`
                  : showHint
                    ? `Hint: ${curriculumConcept.misconception}`
                    : "Re-read the two statements and check which matches the real rule."}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                <button
                  type="button"
                  onClick={() => setPracticePicked(null)}
                  className="ls-btn ls-btn-secondary ls-btn-sm"
                  style={{ minHeight: 28, padding: "0 10px", fontSize: 11.5 }}
                >
                  Try Again
                </button>
                <button
                  type="button"
                  onClick={() => setShowHint(true)}
                  className="ls-btn ls-btn-ghost ls-btn-sm"
                  style={{ minHeight: 28, padding: "0 10px", fontSize: 11.5 }}
                >
                  See a hint
                </button>
                <button
                  type="button"
                  onClick={() => setShowSimpler((v) => !v)}
                  className="ls-btn ls-btn-ghost ls-btn-sm"
                  style={{ minHeight: 28, padding: "0 10px", fontSize: 11.5 }}
                >
                  Simpler explanation
                </button>
                {practiceWrongCount >= 2 && (
                  <Link
                    href={`/ai-screen?q=${encodeURIComponent(
                      `I'm stuck on ${conceptView.title} — explain simply`
                    )}`}
                    className="ls-btn ls-btn-ghost ls-btn-sm"
                    style={{ minHeight: 28, padding: "0 10px", fontSize: 11.5 }}
                  >
                    <ChatIcon size={12} /> Ask AI Aunty
                  </Link>
                )}
              </div>
              {showSimpler && (
                <p style={{ margin: 0, fontSize: 12.5, color: "var(--ls-royal)", fontWeight: 600 }}>
                  Simple rule: {curriculumConcept.question.explanation}
                </p>
              )}
            </div>
          )}

          {practicePicked === "true-rule" && (
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: "#2b7a4b" }}>
                ✓ Accurate distinction! Ready for the quick check.
              </span>
              <button
                type="button"
                onClick={() => updateStage(5)}
                className="ls-btn ls-btn-primary ls-btn-sm"
              >
                Check Understanding →
              </button>
            </div>
          )}

          {!practicePicked && (
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <button
                type="button"
                onClick={() => updateStage(3)}
                className="ls-btn ls-btn-ghost ls-btn-sm"
              >
                ← Refresher
              </button>
            </div>
          )}
        </div>
      )}

      {/* STAGE 5 — CHECK UNDERSTANDING */}
      {stage === 5 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: "var(--ls-ink)" }}>
            {curriculumConcept.question.prompt}
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {curriculumConcept.question.options.map((opt) => {
              const chosen = checkPicked === opt;
              const isRight = opt === curriculumConcept.question.answer;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handleCheckPick(opt)}
                  style={{
                    textAlign: "left",
                    padding: "9px 14px",
                    borderRadius: 10,
                    border: chosen
                      ? `2px solid ${isRight ? "#2b7a4b" : "var(--ls-ochre)"}`
                      : "1px solid var(--ls-line)",
                    backgroundColor: chosen
                      ? isRight
                        ? "rgba(168, 185, 160, 0.28)"
                        : "rgba(185, 139, 85, 0.14)"
                      : "#ffffff",
                    fontSize: 13.5,
                    fontWeight: 600,
                    color: "var(--ls-ink)",
                    cursor: "pointer",
                  }}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {checkPicked && checkPicked !== curriculumConcept.question.answer && (
            <div
              style={{
                padding: "10px 14px",
                borderLeft: "3px solid var(--ls-ochre)",
                backgroundColor: "rgba(185, 139, 85, 0.1)",
                display: "flex",
                flexDirection: "column",
                gap: 8,
              }}
            >
              <strong style={{ fontSize: 13.5 }}>
                {checkWrongCount >= 2
                  ? "Let's try a different approach."
                  : "Not quite! Let's look at that again."}
              </strong>
              <p style={{ margin: 0, fontSize: 12.5, color: "var(--ls-ink-secondary)" }}>
                {curriculumConcept.misconception}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                <button
                  type="button"
                  onClick={() => setCheckPicked(null)}
                  className="ls-btn ls-btn-secondary ls-btn-sm"
                  style={{ minHeight: 28, padding: "0 10px", fontSize: 11.5 }}
                >
                  Try Again
                </button>
                <button
                  type="button"
                  onClick={() => setCheckHintOpen(true)}
                  className="ls-btn ls-btn-ghost ls-btn-sm"
                  style={{ minHeight: 28, padding: "0 10px", fontSize: 11.5 }}
                >
                  Review Refresher Hint
                </button>
                <Link
                  href={`/ai-screen?q=${encodeURIComponent(
                    `Explain ${conceptView.title} simply`
                  )}`}
                  className="ls-btn ls-btn-ghost ls-btn-sm"
                  style={{ minHeight: 28, padding: "0 10px", fontSize: 11.5 }}
                >
                  <ChatIcon size={12} /> Ask AI Aunty
                </Link>
              </div>
              {checkHintOpen && (
                <p style={{ margin: 0, fontSize: 12.5, color: "var(--ls-royal)" }}>
                  {curriculumConcept.question.explanation}
                </p>
              )}
            </div>
          )}

          {checkPicked === curriculumConcept.question.answer && (
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <div
                style={{
                  paddingLeft: 12,
                  borderLeft: "2.5px solid #2b7a4b",
                  fontSize: 13,
                }}
              >
                <strong style={{ color: "#2b7a4b" }}>Correct! </strong>
                {curriculumConcept.question.explanation}
              </div>
              <button
                type="button"
                onClick={finishRevision}
                className="ls-btn ls-btn-primary ls-btn-sm"
              >
                Complete Concept &amp; View Result →
              </button>
            </div>
          )}
        </div>
      )}

      {/* STAGE 6 — REVISION RESULT (6H) */}
      {stage === 6 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <h4 className="ls-h3" style={{ margin: 0, color: "var(--ls-royal)" }}>
            Well revised! You&apos;ve made progress.
          </h4>
          <p style={{ margin: 0, fontSize: 13, color: "var(--ls-ink-secondary)", lineHeight: 1.5 }}>
            <strong>{conceptView.title}</strong> ({subjectView.houseName}) check recorded:{" "}
            {checkScore.correct}/{Math.max(1, checkScore.total)} correct (+15 XP).{" "}
            {checkWrongCount > 0
              ? "You recovered cleanly after reviewing the misconception!"
              : "Answered accurately on the first check."}
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 4 }}>
            {nextConceptView && onSelectNextConcept ? (
              <button
                type="button"
                onClick={() => {
                  onSelectNextConcept();
                  updateStage(1);
                }}
                className="ls-btn ls-btn-primary ls-btn-sm"
              >
                <span>Let&apos;s Revise! Next: {nextConceptView.title}</span>
                <ArrowRightIcon size={13} />
              </button>
            ) : (
              <Link href="/subjects" className="ls-btn ls-btn-primary ls-btn-sm">
                <span>Explore Another House</span>
                <ArrowRightIcon size={13} />
              </Link>
            )}

            <Link
              href={`/saa-boo-three?subject=${subjectView.slug}&concept=${conceptView.id}&from=/subjects/${subjectView.slug}`}
              className="ls-btn ls-btn-secondary ls-btn-sm"
            >
              Play Street Game on This Concept
            </Link>

            <Link href="/hub" className="ls-btn ls-btn-ghost ls-btn-sm">
              Back to the Street
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

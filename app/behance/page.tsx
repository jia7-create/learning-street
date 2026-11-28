'use client';

import React from 'react';

export default function BehancePresentationPage() {
  return (
    <div className="bh-page">
      <style>{`
        @font-face {
          font-family: 'JA Jayagiri Sans';
          src: url('/behance/fonts/JAJayaGiri-SansRegular.ttf') format('truetype');
          font-weight: 400;
          font-style: normal;
          font-display: swap;
        }
        @font-face {
          font-family: 'Aileron';
          src: url('/behance/fonts/Aileron-Regular.ttf') format('truetype');
          font-weight: 400;
          font-style: normal;
          font-display: swap;
        }
        @font-face {
          font-family: 'Aileron';
          src: url('/behance/fonts/Aileron-Bold.ttf') format('truetype');
          font-weight: 700;
          font-style: normal;
          font-display: swap;
        }

        :root {
          --bh-blue: #004AAC;
          --bh-cream: #FFF9D6;
          --bh-white: #FFFFFF;
          --bh-dark: #121212;
          --bh-font-display: 'JA Jayagiri Sans', 'DM Sans', sans-serif;
          --bh-font-body: 'Aileron', 'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif;
        }

        * {
          box-sizing: border-box;
        }

        .bh-page {
          min-height: 100vh;
          background: var(--bh-dark);
          color: var(--bh-cream);
          font-family: var(--bh-font-body);
          -webkit-font-smoothing: antialiased;
          margin: 0;
          padding: 0;
        }

        /* Continuous 1440px Behance Deck Canvas */
        .bh-canvas {
          max-width: 1440px;
          width: 100%;
          margin: 0 auto;
          background: var(--bh-blue);
          overflow: hidden;
          box-shadow: 0 0 120px rgba(0, 0, 0, 0.7);
        }

        /* Floating minimal action pill (hidden in print) */
        .bh-floating-actions {
          position: fixed;
          bottom: 24px;
          right: 24px;
          z-index: 999;
          display: flex;
          gap: 8px;
          background: rgba(0, 20, 60, 0.88);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 249, 214, 0.25);
          padding: 6px;
          border-radius: 999px;
          box-shadow: 0 12px 36px rgba(0, 0, 0, 0.35);
        }
        .bh-action-btn {
          background: var(--bh-cream);
          color: var(--bh-blue);
          border: 0;
          padding: 8px 16px;
          border-radius: 999px;
          font-family: var(--bh-font-body);
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.04em;
          cursor: pointer;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }
        .bh-action-btn.ghost {
          background: transparent;
          color: var(--bh-cream);
        }

        /* Section bands */
        .bh-sec {
          position: relative;
          width: 100%;
          padding: 72px 56px 96px;
          overflow: hidden;
        }
        .bh-sec-blue {
          background: var(--bh-blue);
          color: var(--bh-cream);
        }
        .bh-sec-cream {
          background: var(--bh-cream);
          color: var(--bh-blue);
        }

        /* Top bar & Hairline dividers */
        .bh-topbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-bottom: 18px;
          border-bottom: 1px solid rgba(255, 249, 214, 0.32);
          font-size: 11.5px;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
        }
        .bh-sec-cream .bh-topbar {
          border-bottom-color: rgba(0, 74, 172, 0.25);
        }
        .bh-rule {
          width: 100%;
          height: 1px;
          background: rgba(255, 249, 214, 0.32);
          margin: 36px 0;
        }
        .bh-sec-cream .bh-rule {
          background: rgba(0, 74, 172, 0.25);
        }

        /* Display Typography (JA Jayagiri Sans) */
        .bh-jaya {
          font-family: var(--bh-font-display);
          font-weight: 400;
          letter-spacing: -0.015em;
          margin: 0;
        }

        /* Giant Watermark Section Numbers (01 - 06) */
        .bh-sec-head {
          position: relative;
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          padding-bottom: 28px;
          margin-bottom: 44px;
          border-bottom: 1.5px solid currentColor;
        }
        .bh-watermark-num {
          font-family: var(--bh-font-body);
          font-weight: 700;
          font-size: clamp(140px, 18vw, 240px);
          line-height: 0.78;
          letter-spacing: -0.05em;
          opacity: 0.15;
          user-select: none;
          pointer-events: none;
        }

        /* 6-Point Star Asterisk Motif */
        .bh-star-svg {
          width: 52px;
          height: 52px;
          flex-shrink: 0;
        }

        /* Website-Ratio Laptop & Browser Mockups */
        .bh-browser {
          background: #FFFFFF;
          border-radius: 14px;
          overflow: hidden;
          border: 1px solid rgba(0, 74, 172, 0.16);
          box-shadow: 0 24px 64px rgba(0, 20, 60, 0.26);
          display: flex;
          flex-direction: column;
        }
        .bh-sec-blue .bh-browser {
          border: 1.5px solid rgba(255, 249, 214, 0.25);
          box-shadow: 0 28px 75px rgba(0, 12, 42, 0.5);
        }
        .bh-browser-chrome {
          height: 32px;
          background: #F4F6FA;
          border-bottom: 1px solid #E3E7F0;
          display: flex;
          align-items: center;
          padding: 0 14px;
          gap: 10px;
          flex-shrink: 0;
        }
        .bh-dots {
          display: flex;
          gap: 6px;
        }
        .bh-dots span {
          width: 9px;
          height: 9px;
          border-radius: 50%;
          display: block;
        }
        .bh-dots span:nth-child(1) { background: #FF6B6B; }
        .bh-dots span:nth-child(2) { background: #FFD166; }
        .bh-dots span:nth-child(3) { background: #06D6A0; }
        .bh-url-pill {
          margin: 0 auto;
          background: #FFFFFF;
          border: 1px solid #DCE1EC;
          border-radius: 999px;
          padding: 2px 16px;
          font-size: 10.5px;
          font-weight: 700;
          color: #546480;
          letter-spacing: 0.02em;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          max-width: 68%;
        }
        .bh-badge-pill {
          margin-left: auto;
          font-size: 9.5px;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding: 3px 9px;
          border-radius: 999px;
          background: var(--bh-blue);
          color: var(--bh-cream);
        }
        .bh-badge-pill.before {
          background: #6D7A92;
          color: #FFFFFF;
        }
        .bh-badge-pill.after {
          background: var(--bh-blue);
          color: var(--bh-cream);
        }

        /* Strict Website Aspect Ratio Viewport (16:10 / 16:7.6) */
        .bh-viewport {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 7.8;
          background: #FFFFFF;
          overflow: hidden;
        }
        .bh-viewport.tall-16-9 {
          aspect-ratio: 16 / 9;
        }
        .bh-viewport.banner-ratio {
          aspect-ratio: 16 / 4.2;
        }
        .bh-viewport img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top center;
          display: block;
        }
        .bh-viewport.fit-contain img {
          object-fit: contain;
          object-position: center;
          padding: 8px;
        }

        /* Laptop Base Shell */
        .bh-laptop {
          position: relative;
          width: 100%;
        }
        .bh-laptop-screen {
          background: #0C1A36;
          padding: 10px 10px 0;
          border-radius: 20px 20px 0 0;
          border: 2px solid rgba(255, 249, 214, 0.32);
          border-bottom: 0;
          box-shadow: 0 34px 90px rgba(0, 12, 42, 0.55);
        }
        .bh-sec-cream .bh-laptop-screen {
          border-color: rgba(0, 74, 172, 0.35);
          box-shadow: 0 30px 75px rgba(0, 40, 110, 0.25);
        }
        .bh-laptop-lip {
          height: 16px;
          width: 104%;
          margin-left: -2%;
          background: linear-gradient(90deg, #B8C7E0 0%, #FFF9D6 50%, #B8C7E0 100%);
          border-radius: 0 0 18px 18px;
          position: relative;
          box-shadow: 0 14px 32px rgba(0, 12, 42, 0.4);
        }
        .bh-laptop-lip::after {
          content: '';
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 110px;
          height: 5px;
          background: #6E80A0;
          border-radius: 0 0 6px 6px;
        }

        /* Chips & Pills */
        .bh-chip {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 14px;
          border-radius: 999px;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }
        .bh-chip-cream {
          background: var(--bh-cream);
          color: var(--bh-blue);
        }
        .bh-chip-blue {
          background: var(--bh-blue);
          color: var(--bh-cream);
        }
        .bh-chip-outline-cream {
          border: 1px solid rgba(255, 249, 214, 0.4);
          color: var(--bh-cream);
        }
        .bh-chip-outline-blue {
          border: 1px solid rgba(0, 74, 172, 0.35);
          color: var(--bh-blue);
        }

        /* Grids */
        .bh-grid-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 28px;
        }
        .bh-grid-4 {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }
        .bh-grid-5 {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 16px;
        }

        /* Evolution Row Card */
        .bh-evo-card {
          border-radius: 24px;
          padding: 32px;
          margin-bottom: 32px;
        }
        .bh-evo-card.on-cream {
          background: rgba(255, 255, 255, 0.72);
          border: 1.5px solid rgba(0, 74, 172, 0.18);
        }
        .bh-evo-card.on-blue {
          background: rgba(255, 249, 214, 0.07);
          border: 1.5px solid rgba(255, 249, 214, 0.22);
        }
        .bh-evo-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          flex-wrap: wrap;
          gap: 16px;
          margin-bottom: 24px;
        }
        .bh-note-pills {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 14px;
        }
        .bh-note-pill {
          font-size: 12px;
          font-weight: 700;
          padding: 6px 12px;
          border-radius: 10px;
        }
        .bh-sec-cream .bh-note-pill {
          background: rgba(0, 74, 172, 0.08);
          color: var(--bh-blue);
        }
        .bh-sec-blue .bh-note-pill {
          background: rgba(255, 249, 214, 0.12);
          color: var(--bh-cream);
        }

        @media (max-width: 1024px) {
          .bh-sec {
            padding: 48px 24px 64px;
          }
          .bh-grid-2, .bh-grid-4, .bh-grid-5 {
            grid-template-columns: 1fr;
          }
        }

        @media print {
          .bh-floating-actions {
            display: none !important;
          }
          .bh-page {
            background: var(--bh-blue);
          }
          .bh-canvas {
            box-shadow: none;
            max-width: 100%;
          }
        }
      `}</style>

      {/* Minimal Floating Action Pill */}
      <div className="bh-floating-actions">
        <button type="button" className="bh-action-btn" onClick={() => window.print()}>
          Export Deck as PDF
        </button>
        <a href="/hub" className="bh-action-btn ghost">
          Open Live App ↗
        </a>
      </div>

      <main className="bh-canvas">
        {/* ===================================================================
            01 — INTRODUCTION (ROYAL BLUE HERO)
            =================================================================== */}
        <section className="bh-sec bh-sec-blue" style={{ paddingTop: 42, paddingBottom: 72 }}>
          {/* Exact Top Header Strip */}
          <div className="bh-topbar">
            <span>UX/UI &amp; INTERACTION DESIGN</span>
            <span>LEARNING STREET</span>
            <span>JIA ARUN</span>
          </div>

          {/* Title + 6-Point Star + Isometric Neighbourhood Artwork */}
          <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: 24, alignItems: 'start', marginTop: 34 }}>
            <div style={{ position: 'relative', zIndex: 2 }}>
              <h1
                className="bh-jaya"
                style={{
                  fontSize: 'clamp(76px, 11vw, 156px)',
                  lineHeight: 0.86,
                  color: 'var(--bh-cream)',
                }}
              >
                Learning
                <br />
                <span style={{ paddingLeft: '0.35em' }}>Street</span>
              </h1>

              <p
                style={{
                  fontSize: 'clamp(22px, 2.3vw, 31px)',
                  fontWeight: 700,
                  lineHeight: 1.24,
                  color: 'var(--bh-cream)',
                  marginTop: 32,
                  maxWidth: 520,
                }}
              >
                Making revision feel like coming
                <br />
                back to the streets.
              </p>
            </div>

            {/* Isometric Street Cluster + Star */}
            <div style={{ position: 'relative', display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
              <svg
                className="bh-star-svg"
                viewBox="0 0 40 40"
                style={{ position: 'absolute', top: 0, right: 12 }}
                aria-hidden="true"
              >
                <path
                  d="M20 3 L20 37 M5.3 11.5 L34.7 28.5 M34.7 11.5 L5.3 28.5"
                  stroke="#FFF9D6"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
              <img
                src="/behance/assets/behance_obj8_685x773.png"
                alt="Learning Street Isometric Neighbourhood"
                style={{
                  width: '100%',
                  maxWidth: 560,
                  height: 'auto',
                  marginTop: -12,
                  display: 'block',
                }}
              />
            </div>
          </div>

          {/* Large Website-Ratio Hero Mockup Composition */}
          <div style={{ display: 'grid', gridTemplateColumns: '1.38fr 0.62fr', gap: 24, alignItems: 'end', marginTop: -24, position: 'relative', zIndex: 3 }}>
            {/* Main Laptop Mockup */}
            <div className="bh-laptop">
              <div className="bh-laptop-screen">
                <div className="bh-browser" style={{ borderRadius: '12px 12px 0 0', border: 0, boxShadow: 'none' }}>
                  <div className="bh-browser-chrome">
                    <div className="bh-dots"><span /><span /><span /></div>
                    <div className="bh-url-pill">edtechplatform-mocha.vercel.app/hub — Learning Street Hub</div>
                    <span className="bh-badge-pill">LIVE WEBSITE</span>
                  </div>
                  <div className="bh-viewport">
                    <img
                      src="/behance/assets/behance_obj35_1500x708.jpg"
                      alt="Learning Street Website Hero Laptop Mockup"
                    />
                  </div>
                </div>
              </div>
              <div className="bh-laptop-lip" />
            </div>

            {/* Secondary Website-Ratio Screen Composition (Right) */}
            <div style={{ display: 'grid', gap: 16 }}>
              <div className="bh-browser">
                <div className="bh-browser-chrome" style={{ height: 28 }}>
                  <div className="bh-dots"><span /><span /><span /></div>
                  <div className="bh-url-pill">edtechplatform-mocha.vercel.app — Welcome</div>
                </div>
                <div className="bh-viewport">
                  <img
                    src="/behance/assets/slides_obj76_1040x446.png"
                    alt="Welcome to the study street"
                  />
                </div>
              </div>

              <div className="bh-browser">
                <div className="bh-browser-chrome" style={{ height: 28 }}>
                  <div className="bh-dots"><span /><span /><span /></div>
                  <div className="bh-url-pill">edtechplatform-mocha.vercel.app/subjects</div>
                </div>
                <div className="bh-viewport">
                  <img
                    src="/behance/assets/slides_obj100_1052x493.png"
                    alt="Subject Houses screen"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Minimal 4-Column Project Metadata Footer (Exact match to original deck) */}
          <div
            style={{
              marginTop: 52,
              paddingTop: 24,
              borderTop: '1px solid rgba(255, 249, 214, 0.35)',
              display: 'grid',
              gridTemplateColumns: '1.1fr 0.9fr 1.1fr 0.8fr',
              gap: 24,
              alignItems: 'start',
            }}
          >
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.14em', opacity: 0.75, marginBottom: 8 }}>
                PROJECT
              </div>
              <div style={{ fontSize: 14.5, lineHeight: 1.5, opacity: 0.95 }}>
                A playful educational platform built around familiar Indian street games. Subjects live in houses on a neighbourhood street, and revision happens through the games played there.
              </div>
            </div>

            <div>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.14em', opacity: 0.75, marginBottom: 8 }}>
                CATEGORY
              </div>
              <div style={{ fontSize: 15, fontWeight: 700, lineHeight: 1.65 }}>
                UX/UI Design
                <br />
                Interaction Design
                <br />
                Educational Technology
              </div>
            </div>

            <div>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.14em', opacity: 0.75, marginBottom: 8 }}>
                ROLE
              </div>
              <div style={{ fontSize: 14.5, lineHeight: 1.5, opacity: 0.95 }}>
                <strong>UX/UI and Interaction Designer — Jia Arun.</strong>
                <br />
                Hypothesis, user testing, prioritisation, prototype iterations and the final website.
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.14em', opacity: 0.75, marginBottom: 10, alignSelf: 'flex-start' }}>
                FINAL WEBSITE
              </div>
              <a
                href="https://edtechplatform-mocha.vercel.app"
                target="_blank"
                rel="noreferrer"
                style={{
                  background: 'var(--bh-cream)',
                  color: 'var(--bh-blue)',
                  padding: '13px 22px',
                  borderRadius: 999,
                  fontWeight: 700,
                  fontSize: 14,
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  alignSelf: 'flex-start',
                }}
              >
                Open Learning Street ↗
              </a>
            </div>
          </div>
        </section>

        {/* ===================================================================
            02 — THE PROBLEM + THE CONCEPT (CREAM BAND)
            =================================================================== */}
        <section className="bh-sec bh-sec-cream">
          <div className="bh-sec-head">
            <div>
              <span className="bh-chip bh-chip-blue" style={{ marginBottom: 14 }}>* 02 — THE PROBLEM + THE CONCEPT</span>
              <h2 className="bh-jaya" style={{ fontSize: 'clamp(54px, 7.2vw, 108px)', lineHeight: 0.9 }}>
                The Problem &amp;
                <br />
                The Street Idea.
              </h2>
            </div>
            <div className="bh-watermark-num">02</div>
          </div>

          {/* Split Composition: THE PROBLEM vs THE IDEA */}
          <div className="bh-grid-2" style={{ marginBottom: 42 }}>
            <div
              style={{
                background: '#FFFFFF',
                border: '1.5px solid rgba(0, 74, 172, 0.2)',
                borderRadius: 24,
                padding: '36px 38px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <span className="bh-chip bh-chip-outline-blue" style={{ marginBottom: 18 }}>THE PROBLEM</span>
                <h3 className="bh-jaya" style={{ fontSize: 'clamp(34px, 3.6vw, 52px)', lineHeight: 1.02, marginBottom: 16 }}>
                  Revision is something you return to — not a one-time test.
                </h3>
                <p style={{ fontSize: 16.5, lineHeight: 1.55, margin: 0, opacity: 0.88 }}>
                  Revision feels repetitive, intimidating and disconnected from familiar experiences when presented as static worksheets or isolated quizzes.
                </p>
              </div>
              <div style={{ marginTop: 28, paddingTop: 16, borderTop: '1px solid rgba(0, 74, 172, 0.16)', fontSize: 13.5, fontWeight: 700 }}>
                × Passive memorisation &nbsp;&nbsp;•&nbsp;&nbsp; × High test anxiety &nbsp;&nbsp;•&nbsp;&nbsp; × No sense of place
              </div>
            </div>

            <div
              style={{
                background: 'var(--bh-blue)',
                color: 'var(--bh-cream)',
                borderRadius: 24,
                padding: '36px 38px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <span className="bh-chip bh-chip-cream" style={{ marginBottom: 18 }}>THE IDEA</span>
                <h3 className="bh-jaya" style={{ fontSize: 'clamp(34px, 3.6vw, 52px)', lineHeight: 1.02, marginBottom: 16, color: 'var(--bh-cream)' }}>
                  What if revision felt like returning to a familiar street?
                </h3>
                <p style={{ fontSize: 16.5, lineHeight: 1.55, margin: 0, opacity: 0.92 }}>
                  By anchoring syllabus subjects inside neighbourhood houses and turning active recall into Indian street games, students revise in a world they already know how to play.
                </p>
              </div>
              <div style={{ marginTop: 28, paddingTop: 16, borderTop: '1px solid rgba(255, 249, 214, 0.22)', fontSize: 13.5, fontWeight: 700 }}>
                ✓ Spatial familiarity &nbsp;&nbsp;•&nbsp;&nbsp; ✓ Playful recall loops &nbsp;&nbsp;•&nbsp;&nbsp; ✓ Self-directed mastery
              </div>
            </div>
          </div>

          {/* Visual Diagram: Indian streets -> Houses -> Subjects -> Street games -> Revision */}
          <div
            style={{
              background: '#FFFFFF',
              border: '1.5px solid rgba(0, 74, 172, 0.2)',
              borderRadius: 24,
              padding: '32px 36px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 24 }}>
              <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase' }}>
                * MENTAL MODEL DIAGRAM — FROM NEIGHBOURHOOD PLAY TO ACTIVE RECALL
              </span>
              <span style={{ fontSize: 12, fontWeight: 700, opacity: 0.8 }}>
                Catch-Catch • Cops &amp; Robbers • Simon Says • King • Hide &amp; Seek
              </span>
            </div>

            <div className="bh-grid-5" style={{ marginBottom: 26 }}>
              {[
                { step: '01', title: 'Indian streets', sub: 'Familiar neighbourhood world', active: false },
                { step: '02', title: '→ Houses', sub: 'Distinct street landmarks', active: false },
                { step: '03', title: '→ Subjects', sub: 'Biology, Maths, English, History', active: false },
                { step: '04', title: '→ Street games', sub: 'Saa-Boo-Three & Hopscotch', active: false },
                { step: '05', title: '→ Revision', sub: 'Recall, feedback & mastery', active: true },
              ].map((node) => (
                <div
                  key={node.step}
                  style={{
                    background: node.active ? 'var(--bh-blue)' : 'var(--bh-cream)',
                    color: node.active ? 'var(--bh-cream)' : 'var(--bh-blue)',
                    border: '1.5px solid var(--bh-blue)',
                    borderRadius: 18,
                    padding: '20px 18px',
                  }}
                >
                  <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', opacity: 0.75 }}>{node.step}</div>
                  <div className="bh-jaya" style={{ fontSize: 30, marginTop: 6, lineHeight: 1 }}>{node.title}</div>
                  <div style={{ fontSize: 12.5, marginTop: 8, opacity: 0.88 }}>{node.sub}</div>
                </div>
              ))}
            </div>

            {/* Key Insight Strip */}
            <div
              style={{
                borderTop: '1.5px solid rgba(0, 74, 172, 0.16)',
                paddingTop: 22,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 16,
              }}
            >
              <div className="bh-jaya" style={{ fontSize: 28 }}>
                Engagement alone isn’t enough — revision must also support:
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {[
                  'Recall',
                  'Recognising Weaknesses',
                  'Immediate Feedback',
                  'Understanding Progress',
                  'Returning to Hard Concepts',
                  'Independent Learning Decisions',
                ].map((tag) => (
                  <span key={tag} className="bh-chip bh-chip-blue">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            03 — RESEARCH + INSIGHTS (ROYAL BLUE BAND)
            =================================================================== */}
        <section className="bh-sec bh-sec-blue">
          <div className="bh-sec-head">
            <div>
              <span className="bh-chip bh-chip-cream" style={{ marginBottom: 14 }}>* 03 — RESEARCH + INSIGHTS</span>
              <h2 className="bh-jaya" style={{ fontSize: 'clamp(54px, 7.2vw, 108px)', lineHeight: 0.9, color: 'var(--bh-cream)' }}>
                What User Testing
                <br />
                Revealed.
              </h2>
            </div>
            <div className="bh-watermark-num">03</div>
          </div>

          {/* Initial Hypothesis + 5 Participant Indicators */}
          <div style={{ display: 'grid', gridTemplateColumns: '1.25fr 0.75fr', gap: 28, marginBottom: 36 }}>
            <div
              style={{
                background: 'var(--bh-cream)',
                color: 'var(--bh-blue)',
                borderRadius: 24,
                padding: '32px 36px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase' }}>
                  * INITIAL HYPOTHESIS
                </span>
                <p
                  className="bh-jaya"
                  style={{
                    fontSize: 'clamp(26px, 2.7vw, 38px)',
                    lineHeight: 1.08,
                    marginTop: 12,
                    marginBottom: 20,
                  }}
                >
                  “If revision is presented through a familiar street-game environment, students will be able to independently navigate the platform, understand what they are revising, and engage with revision activities without external guidance.”
                </p>
              </div>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <span className="bh-chip bh-chip-blue">01 LEARNABLE</span>
                <span className="bh-chip bh-chip-blue">02 EFFICIENT</span>
                <span className="bh-chip bh-chip-blue">03 ENGAGING</span>
              </div>
            </div>

            {/* 5 Participant Indicators + Actual Testing Photos */}
            <div
              style={{
                background: 'rgba(255, 249, 214, 0.08)',
                border: '1.5px solid rgba(255, 249, 214, 0.25)',
                borderRadius: 24,
                padding: '28px 28px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                  <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.16em' }}>* 5 PARTICIPANTS TESTED</span>
                  <span className="bh-chip bh-chip-outline-cream" style={{ fontSize: 10, padding: '4px 10px' }}>
                    3 PRIMARY • 2 SECONDARY
                  </span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10 }}>
                  {[
                    { name: 'Aarush', sub: '6th • CBSE', photo: '/behance/assets/behance_obj107_800x450.jpg', avatar: '/behance/assets/behance_obj49_260x260.png' },
                    { name: 'Krish', sub: '12th • State', photo: '/behance/assets/behance_obj116_800x450.jpg', avatar: '/behance/assets/behance_obj51_260x260.png' },
                    { name: 'Diyaa', sub: '9th • ICSE', photo: '/behance/assets/behance_obj125_672x896.jpg', avatar: '/behance/assets/behance_obj53_260x260.png' },
                    { name: 'Aditi', sub: 'Sibling Eval', photo: '/behance/assets/behance_obj134_551x365.jpg', avatar: '/behance/assets/behance_obj55_260x260.png' },
                    { name: 'Abhipsa', sub: 'Board Eval', photo: '/behance/assets/behance_obj143_752x411.jpg', avatar: '/behance/assets/behance_obj57_438x395.png' },
                  ].map((p) => (
                    <div key={p.name} style={{ textAlign: 'center' }}>
                      <div
                        style={{
                          position: 'relative',
                          width: '100%',
                          aspectRatio: '1 / 1.05',
                          borderRadius: 14,
                          overflow: 'hidden',
                          border: '1.5px solid var(--bh-cream)',
                          marginBottom: 8,
                        }}
                      >
                        <img src={p.photo} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        <img
                          src={p.avatar}
                          alt=""
                          style={{
                            position: 'absolute',
                            bottom: 4,
                            right: 4,
                            width: 26,
                            height: 26,
                            borderRadius: '50%',
                            border: '1.5px solid var(--bh-blue)',
                            background: 'var(--bh-cream)',
                          }}
                        />
                      </div>
                      <div style={{ fontWeight: 700, fontSize: 12.5 }}>{p.name}</div>
                      <div style={{ fontSize: 10.5, opacity: 0.8 }}>{p.sub}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ fontSize: 12, lineHeight: 1.45, opacity: 0.88, marginTop: 16, paddingTop: 14, borderTop: '1px solid rgba(255, 249, 214, 0.2)' }}>
                Think-aloud sessions across <strong>3 Primary Student Stakeholders</strong> (6th, 9th, 12th Grade) and <strong>2 Secondary Evaluators</strong> revealed that while the street world was inviting, learners needed stronger signposting and actionable progress.
              </div>
            </div>
          </div>

          {/* 5 Concise Visual Observations with Selective Participant Quotes */}
          <div className="bh-grid-5">
            {[
              {
                num: '01',
                title: 'House recognition',
                desc: 'Students loved the street art but could not immediately tell which subject each house represented.',
                quote: '“I wasn’t immediately sure what the houses were for.”',
                author: 'Aarush • 6th Grader (CBSE)',
              },
              {
                num: '02',
                title: 'Faster topic discovery',
                desc: 'Exploring house-by-house slowed down learners who already knew the exact topic they wanted to revise.',
                quote: '“I had to look around when I already knew what I wanted to revise.”',
                author: 'Diyaa • 9th Grader (ICSE)',
              },
              {
                num: '03',
                title: 'Actionable progress',
                desc: 'Percentage scores alone felt abstract and did not tell students which weak concept to practise next.',
                quote: '“I could see the percentage, but I wasn’t sure what it meant.”',
                author: 'Aditi • Secondary Stakeholder',
              },
              {
                num: '04',
                title: 'Class-level difficulty',
                desc: 'A single 5-minute game session felt too light for senior students revising deeper board chapters.',
                quote: '“It might be too basic for 12th grade.”',
                author: 'Krish • 12th Grader (State Board)',
              },
              {
                num: '05',
                title: 'Curriculum clarity',
                desc: 'Learners wanted explicit confirmation that chapters and questions matched their school board syllabus.',
                quote: '“I wasn’t sure whether the content matched my board.”',
                author: 'Abhipsa • Secondary Stakeholder',
              },
            ].map((obs) => (
              <div
                key={obs.num}
                style={{
                  background: 'rgba(255, 249, 214, 0.08)',
                  border: '1.5px solid rgba(255, 249, 214, 0.24)',
                  borderRadius: 22,
                  padding: '22px 20px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div className="bh-jaya" style={{ fontSize: 44, lineHeight: 0.9, color: 'var(--bh-cream)', marginBottom: 10 }}>
                    {obs.num}
                  </div>
                  <h3 className="bh-jaya" style={{ fontSize: 26, lineHeight: 1.05, color: 'var(--bh-cream)', marginBottom: 10 }}>
                    {obs.title}
                  </h3>
                  <p style={{ fontSize: 13.5, lineHeight: 1.48, opacity: 0.88, margin: '0 0 18px' }}>
                    {obs.desc}
                  </p>
                </div>

                <div
                  style={{
                    background: 'rgba(255, 249, 214, 0.12)',
                    borderLeft: '3px solid var(--bh-cream)',
                    borderRadius: 12,
                    padding: '12px 13px',
                  }}
                >
                  <div style={{ fontSize: 12.5, fontStyle: 'italic', lineHeight: 1.4, marginBottom: 6 }}>
                    {obs.quote}
                  </div>
                  <div style={{ fontSize: 10.5, fontWeight: 700, opacity: 0.8 }}>
                    — {obs.author}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ===================================================================
            04 — THE DESIGN EVOLUTION (CREAM BAND — 4 MAJOR DESIGN DIRECTIONS)
            =================================================================== */}
        <section className="bh-sec bh-sec-cream">
          <div className="bh-sec-head">
            <div>
              <span className="bh-chip bh-chip-blue" style={{ marginBottom: 14 }}>* 04 — THE DESIGN EVOLUTION</span>
              <h2 className="bh-jaya" style={{ fontSize: 'clamp(54px, 7.2vw, 108px)', lineHeight: 0.9 }}>
                How the Design
                <br />
                Evolved.
              </h2>
            </div>
            <div className="bh-watermark-num">04</div>
          </div>

          {/* DIRECTION 01 — CLARITY */}
          <div className="bh-evo-card on-cream">
            <div className="bh-evo-header">
              <div>
                <span className="bh-chip bh-chip-blue" style={{ marginBottom: 10 }}>DIRECTION 01 / 04</span>
                <h3 className="bh-jaya" style={{ fontSize: 'clamp(34px, 3.8vw, 54px)', lineHeight: 0.98 }}>
                  01 — Clarity &amp; Visual Signposting
                </h3>
              </div>
              <p style={{ fontSize: 15.5, maxWidth: 520, margin: 0, lineHeight: 1.48 }}>
                Subject-specific rooftop icons, visible Class &amp; Board pills, clearer gameplay instructions, and compact above-the-fold cards that eliminate unnecessary scrolling.
              </p>
            </div>

            <div className="bh-grid-2">
              <div>
                <div className="bh-browser">
                  <div className="bh-browser-chrome">
                    <div className="bh-dots"><span /><span /><span /></div>
                    <div className="bh-url-pill">Prototype v1 — Identical house roofs &amp; vague labels</div>
                    <span className="bh-badge-pill before">BEFORE</span>
                  </div>
                  <div className="bh-viewport">
                    <img
                      src="/behance/assets/slides_obj99_1220x544.png"
                      alt="Before: Identical subject house cards without rooftop icons"
                    />
                  </div>
                </div>
                <div className="bh-note-pills">
                  <span className="bh-note-pill">× Identical house roofs</span>
                  <span className="bh-note-pill">× No board or syllabus signposting</span>
                </div>
              </div>

              <div>
                <div className="bh-browser">
                  <div className="bh-browser-chrome">
                    <div className="bh-dots"><span /><span /><span /></div>
                    <div className="bh-url-pill">Final Website — Rooftop Subject Icons &amp; Syllabus Context</div>
                    <span className="bh-badge-pill after">AFTER</span>
                  </div>
                  <div className="bh-viewport">
                    <img
                      src="/behance/assets/slides_obj100_1052x493.png"
                      alt="After: Subject-specific rooftop badges and syllabus signposting"
                    />
                  </div>
                </div>
                <div className="bh-note-pills">
                  <span className="bh-note-pill">✓ Subject rooftop icons (Leaf, +−×, Quotes, Compass)</span>
                  <span className="bh-note-pill">✓ Explicit Class 6 • CBSE (NCERT) badges</span>
                </div>
              </div>
            </div>
          </div>

          {/* DIRECTION 02 — ACCESSIBILITY AND CONTROL */}
          <div className="bh-evo-card on-cream">
            <div className="bh-evo-header">
              <div>
                <span className="bh-chip bh-chip-blue" style={{ marginBottom: 10 }}>DIRECTION 02 / 04</span>
                <h3 className="bh-jaya" style={{ fontSize: 'clamp(34px, 3.8vw, 54px)', lineHeight: 0.98 }}>
                  02 — Accessibility and Control
                </h3>
              </div>
              <p style={{ fontSize: 15.5, maxWidth: 520, margin: 0, lineHeight: 1.48 }}>
                1-click topic discovery from the header search bar, an interactive walking street cow for Mental Ability, direct access to AI Aunty, and related revision actions grouped together.
              </p>
            </div>

            <div className="bh-grid-2">
              <div>
                <div className="bh-browser">
                  <div className="bh-browser-chrome">
                    <div className="bh-dots"><span /><span /><span /></div>
                    <div className="bh-url-pill">Prototype v1 — Static street with buried topic access</div>
                    <span className="bh-badge-pill before">BEFORE</span>
                  </div>
                  <div className="bh-viewport">
                    <img
                      src="/behance/assets/behance_obj75_622x306.jpg"
                      alt="Before: Static hub without 1-click topic discovery"
                    />
                  </div>
                </div>
                <div className="bh-note-pills">
                  <span className="bh-note-pill">× Topics buried inside multiple house clicks</span>
                  <span className="bh-note-pill">× Mental Ability cow &amp; AI Aunty easy to overlook</span>
                </div>
              </div>

              <div>
                <div className="bh-browser">
                  <div className="bh-browser-chrome">
                    <div className="bh-dots"><span /><span /><span /></div>
                    <div className="bh-url-pill">Final Website — 1-Click Topic Discovery &amp; Grouped Actions</div>
                    <span className="bh-badge-pill after">AFTER</span>
                  </div>
                  <div className="bh-viewport">
                    <img
                      src="/behance/assets/slides_obj110_1386x664.png"
                      alt="After: 1-Click Direct Topic Discovery dropdown in header"
                    />
                  </div>
                </div>
                <div className="bh-note-pills">
                  <span className="bh-note-pill">✓ 1-Click Revise dropdown from global search</span>
                  <span className="bh-note-pill">✓ Walking Mental Ability cow &amp; grouped action rail</span>
                </div>
              </div>
            </div>
          </div>

          {/* DIRECTION 03 — ACTIONABLE LEARNING */}
          <div className="bh-evo-card on-cream">
            <div className="bh-evo-header">
              <div>
                <span className="bh-chip bh-chip-blue" style={{ marginBottom: 10 }}>DIRECTION 03 / 04</span>
                <h3 className="bh-jaya" style={{ fontSize: 'clamp(34px, 3.8vw, 54px)', lineHeight: 0.98 }}>
                  03 — Actionable Learning &amp; Adaptive Depth
                </h3>
              </div>
              <p style={{ fontSize: 15.5, maxWidth: 520, margin: 0, lineHeight: 1.48 }}>
                Actionable “Next concept” prompts on the home screen, class-adaptive session durations (10 / 15 / 20 min), immediate session feedback, and dedicated intentional revision via Saa, Boo, Three!.
              </p>
            </div>

            <div className="bh-grid-2">
              <div>
                <div className="bh-browser">
                  <div className="bh-browser-chrome">
                    <div className="bh-dots"><span /><span /><span /></div>
                    <div className="bh-url-pill">Prototype v1 — Fixed 5-min session with low-contrast title</div>
                    <span className="bh-badge-pill before">BEFORE</span>
                  </div>
                  <div className="bh-viewport">
                    <img
                      src="/behance/assets/slides_obj119_751x500.png"
                      alt="Before: Fixed 5-minute game intro screen"
                    />
                  </div>
                </div>
                <div className="bh-note-pills">
                  <span className="bh-note-pill">× Single fixed 5-min mode felt too basic for senior grades</span>
                  <span className="bh-note-pill">× No choice of game or session intensity</span>
                </div>
              </div>

              <div>
                <div className="bh-browser">
                  <div className="bh-browser-chrome">
                    <div className="bh-dots"><span /><span /><span /></div>
                    <div className="bh-url-pill">Final Website — Simple (10m), Intermediate (15m) &amp; Hard (20m)</div>
                    <span className="bh-badge-pill after">AFTER</span>
                  </div>
                  <div className="bh-viewport">
                    <img
                      src="/behance/assets/slides_obj118_1398x656.png"
                      alt="After: Adaptive 10, 15, 20 min difficulty selection"
                    />
                  </div>
                </div>
                <div className="bh-note-pills">
                  <span className="bh-note-pill">✓ Class-adaptive difficulty &amp; session timing</span>
                  <span className="bh-note-pill">✓ Clear rules, task count &amp; XP reward preview</span>
                </div>
              </div>
            </div>
          </div>

          {/* DIRECTION 04 — CONTINUITY */}
          <div className="bh-evo-card on-cream" style={{ marginBottom: 0 }}>
            <div className="bh-evo-header">
              <div>
                <span className="bh-chip bh-chip-blue" style={{ marginBottom: 10 }}>DIRECTION 04 / 04</span>
                <h3 className="bh-jaya" style={{ fontSize: 'clamp(34px, 3.8vw, 54px)', lineHeight: 0.98 }}>
                  04 — Continuity &amp; Mistake Recovery
                </h3>
              </div>
              <p style={{ fontSize: 15.5, maxWidth: 520, margin: 0, lineHeight: 1.48 }}>
                Hopscotch stones work as a live learning progress map connected to overhead powerline towers, incorrect answers are explained on the spot, and AI Aunty remembers previous mistakes for continued learning.
              </p>
            </div>

            <div className="bh-grid-2">
              <div>
                <div className="bh-browser">
                  <div className="bh-browser-chrome">
                    <div className="bh-dots"><span /><span /><span /></div>
                    <div className="bh-url-pill">Prototype v1 — Static grey hopscotch tiles</div>
                    <span className="bh-badge-pill before">BEFORE</span>
                  </div>
                  <div className="bh-viewport">
                    <img
                      src="/behance/assets/slides_obj164_848x425.png"
                      alt="Before: Static grey hopscotch concept stones"
                    />
                  </div>
                </div>
                <div className="bh-note-pills">
                  <span className="bh-note-pill">× Static grey boxes with no sense of progression</span>
                  <span className="bh-note-pill">× Session mistakes were lost after gameplay</span>
                </div>
              </div>

              <div>
                <div className="bh-browser">
                  <div className="bh-browser-chrome">
                    <div className="bh-dots"><span /><span /><span /></div>
                    <div className="bh-url-pill">Final Website — Interactive Hopscotch Progress Map</div>
                    <span className="bh-badge-pill after">AFTER</span>
                  </div>
                  <div className="bh-viewport">
                    <img
                      src="/behance/assets/slides_obj163_848x413.png"
                      alt="After: Interactive Hopscotch Concept Stones with player progression"
                    />
                  </div>
                </div>
                <div className="bh-note-pills">
                  <span className="bh-note-pill">✓ Hopscotch stones light up as concepts are mastered</span>
                  <span className="bh-note-pill">✓ AI Aunty pre-loads wrong answers for 1-click revision</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            05 — THE FINAL EXPERIENCE (ROYAL BLUE SHOWCASE)
            =================================================================== */}
        <section className="bh-sec bh-sec-blue">
          <div className="bh-sec-head">
            <div>
              <span className="bh-chip bh-chip-cream" style={{ marginBottom: 14 }}>* 05 — THE FINAL EXPERIENCE</span>
              <h2 className="bh-jaya" style={{ fontSize: 'clamp(54px, 7.2vw, 108px)', lineHeight: 0.9, color: 'var(--bh-cream)' }}>
                Walking Through
                <br />
                Learning Street.
              </h2>
            </div>
            <div className="bh-watermark-num">05</div>
          </div>

          {/* Full-Width Hero Laptop Showcase of Final Hub */}
          <div className="bh-laptop" style={{ maxWidth: 1180, margin: '0 auto 64px' }}>
            <div className="bh-laptop-screen">
              <div className="bh-browser" style={{ borderRadius: '12px 12px 0 0', border: 0, boxShadow: 'none' }}>
                <div className="bh-browser-chrome">
                  <div className="bh-dots"><span /><span /><span /></div>
                  <div className="bh-url-pill">https://edtechplatform-mocha.vercel.app/hub — The Final Learning Street Hub</div>
                  <span className="bh-badge-pill">FINAL PRODUCT • 16:10</span>
                </div>
                <div className="bh-viewport">
                  <img
                    src="/behance/assets/slides_obj94_1578x745.png"
                    alt="Final Learning Street Hub in Laptop Mockup"
                  />
                </div>
              </div>
            </div>
            <div className="bh-laptop-lip" />
          </div>

          {/* MOMENT 01 — ARRIVE */}
          <div style={{ marginBottom: 56 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: 12, marginBottom: 20 }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 16 }}>
                <span className="bh-jaya" style={{ fontSize: 48, color: 'var(--bh-cream)' }}>01 — Arrive</span>
                <span className="bh-chip bh-chip-outline-cream">WELCOME &amp; PERSONALISATION</span>
              </div>
              <p style={{ fontSize: 15, margin: 0, opacity: 0.9, maxWidth: 540 }}>
                A warm illustrated welcome and 30-second neighbour onboarding build a personalised street around the student’s class, board, and subjects.
              </p>
            </div>

            <div className="bh-grid-2">
              <div className="bh-browser">
                <div className="bh-browser-chrome">
                  <div className="bh-dots"><span /><span /><span /></div>
                  <div className="bh-url-pill">edtechplatform-mocha.vercel.app — Welcome to the study street</div>
                  <span className="bh-badge-pill">WELCOME</span>
                </div>
                <div className="bh-viewport">
                  <img src="/behance/assets/slides_obj76_1040x446.png" alt="Welcome screen" />
                </div>
              </div>

              <div className="bh-browser">
                <div className="bh-browser-chrome">
                  <div className="bh-dots"><span /><span /><span /></div>
                  <div className="bh-url-pill">edtechplatform-mocha.vercel.app/onboarding — Let’s meet, neighbour</div>
                  <span className="bh-badge-pill">ONBOARDING</span>
                </div>
                <div className="bh-viewport">
                  <img src="/behance/assets/slides_obj77_1055x467.png" alt="Onboarding screen" />
                </div>
              </div>
            </div>
          </div>

          {/* MOMENT 02 — CHOOSE */}
          <div style={{ marginBottom: 56 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: 12, marginBottom: 20 }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 16 }}>
                <span className="bh-jaya" style={{ fontSize: 48, color: 'var(--bh-cream)' }}>02 — Choose</span>
                <span className="bh-chip bh-chip-outline-cream">SUBJECT HOUSES &amp; 1-CLICK DISCOVERY</span>
              </div>
              <p style={{ fontSize: 15, margin: 0, opacity: 0.9, maxWidth: 540 }}>
                Students can step inside any Subject House or use the 1-click header search dropdown to jump straight into a specific syllabus concept.
              </p>
            </div>

            <div className="bh-grid-2">
              <div className="bh-browser">
                <div className="bh-browser-chrome">
                  <div className="bh-dots"><span /><span /><span /></div>
                  <div className="bh-url-pill">edtechplatform-mocha.vercel.app/subjects — Signposted Subject Houses</div>
                  <span className="bh-badge-pill">SUBJECT HOUSES</span>
                </div>
                <div className="bh-viewport">
                  <img src="/behance/assets/slides_obj100_1052x493.png" alt="Subject Houses screen" />
                </div>
              </div>

              <div className="bh-browser">
                <div className="bh-browser-chrome">
                  <div className="bh-dots"><span /><span /><span /></div>
                  <div className="bh-url-pill">edtechplatform-mocha.vercel.app/hub — Direct Topic Discovery</div>
                  <span className="bh-badge-pill">1-CLICK REVISE</span>
                </div>
                <div className="bh-viewport">
                  <img src="/behance/assets/slides_obj110_1386x664.png" alt="Direct Topic Discovery dropdown" />
                </div>
              </div>
            </div>
          </div>

          {/* MOMENT 03 — PLAY */}
          <div style={{ marginBottom: 56 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: 12, marginBottom: 20 }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 16 }}>
                <span className="bh-jaya" style={{ fontSize: 48, color: 'var(--bh-cream)' }}>03 — Play</span>
                <span className="bh-chip bh-chip-outline-cream">ADAPTIVE STREET GAMES &amp; INSTANT FEEDBACK</span>
              </div>
              <p style={{ fontSize: 15, margin: 0, opacity: 0.9, maxWidth: 540 }}>
                From choosing session timing (10 / 15 / 20 min) to active street gameplay, every move gives immediate visual feedback and clear concept explanations.
              </p>
            </div>

            <div className="bh-grid-2" style={{ marginBottom: 24 }}>
              <div className="bh-browser">
                <div className="bh-browser-chrome">
                  <div className="bh-dots"><span /><span /><span /></div>
                  <div className="bh-url-pill">edtechplatform-mocha.vercel.app/games/intro — Adaptive Session Pacing</div>
                  <span className="bh-badge-pill">10 / 15 / 20 MIN</span>
                </div>
                <div className="bh-viewport">
                  <img src="/behance/assets/slides_obj118_1398x656.png" alt="Simon Says intro screen" />
                </div>
              </div>

              <div className="bh-browser">
                <div className="bh-browser-chrome">
                  <div className="bh-dots"><span /><span /><span /></div>
                  <div className="bh-url-pill">edtechplatform-mocha.vercel.app/games/play?game=catch-catch — Catch Catch</div>
                  <span className="bh-badge-pill">CATCH CATCH</span>
                </div>
                <div className="bh-viewport">
                  <img src="/behance/assets/slides_obj127_1405x669.png" alt="Catch Catch gameplay" />
                </div>
              </div>
            </div>

            <div className="bh-grid-2">
              <div className="bh-browser">
                <div className="bh-browser-chrome">
                  <div className="bh-dots"><span /><span /><span /></div>
                  <div className="bh-url-pill">edtechplatform-mocha.vercel.app/games/play?game=cops-robbers — Error Explanation</div>
                  <span className="bh-badge-pill">COPS &amp; ROBBERS</span>
                </div>
                <div className="bh-viewport">
                  <img src="/behance/assets/slides_obj133_1566x746.png" alt="Cops and Robbers error explanation" />
                </div>
              </div>

              <div className="bh-browser">
                <div className="bh-browser-chrome">
                  <div className="bh-dots"><span /><span /><span /></div>
                  <div className="bh-url-pill">edtechplatform-mocha.vercel.app/games/result — 100% Session Accuracy Summary</div>
                  <span className="bh-badge-pill">SESSION FEEDBACK</span>
                </div>
                <div className="bh-viewport">
                  <img src="/behance/assets/slides_obj140_1720x741.png" alt="100% Session Accuracy Summary" />
                </div>
              </div>
            </div>
          </div>

          {/* MOMENT 04 — RETURN */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: 12, marginBottom: 20 }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 16 }}>
                <span className="bh-jaya" style={{ fontSize: 48, color: 'var(--bh-cream)' }}>04 — Return</span>
                <span className="bh-chip bh-chip-outline-cream">INTENTIONAL REVISION &amp; AI AUNTY CONTINUITY</span>
              </div>
              <p style={{ fontSize: 15, margin: 0, opacity: 0.9, maxWidth: 540 }}>
                Students return to weak concepts through Saa, Boo, Three!, track mastery across Hopscotch stones, solve Mental Ability cow riddles, and review mistakes with AI Aunty.
              </p>
            </div>

            <div className="bh-grid-2" style={{ marginBottom: 24 }}>
              <div className="bh-browser">
                <div className="bh-browser-chrome">
                  <div className="bh-dots"><span /><span /><span /></div>
                  <div className="bh-url-pill">edtechplatform-mocha.vercel.app/saa-boo-three — Intentional Game Selection</div>
                  <span className="bh-badge-pill">SAA, BOO, THREE!</span>
                </div>
                <div className="bh-viewport">
                  <img src="/behance/assets/slides_obj155_1382x653.png" alt="Saa Boo Three intentional revision hub" />
                </div>
              </div>

              <div className="bh-browser">
                <div className="bh-browser-chrome">
                  <div className="bh-dots"><span /><span /><span /></div>
                  <div className="bh-url-pill">edtechplatform-mocha.vercel.app/mental-ability — Street Cow Logic Riddles</div>
                  <span className="bh-badge-pill">MENTAL ABILITY</span>
                </div>
                <div className="bh-viewport">
                  <img src="/behance/assets/slides_obj145_1226x577.png" alt="Mental Ability cow riddles" />
                </div>
              </div>
            </div>

            <div className="bh-grid-2">
              <div className="bh-browser">
                <div className="bh-browser-chrome">
                  <div className="bh-dots"><span /><span /><span /></div>
                  <div className="bh-url-pill">edtechplatform-mocha.vercel.app/subjects/science — Hopscotch Progress Map</div>
                  <span className="bh-badge-pill">HOPSCOTCH MAP</span>
                </div>
                <div className="bh-viewport">
                  <img src="/behance/assets/slides_obj163_848x413.png" alt="Hopscotch Concept Stones map" />
                </div>
              </div>

              <div className="bh-browser">
                <div className="bh-browser-chrome">
                  <div className="bh-dots"><span /><span /><span /></div>
                  <div className="bh-url-pill">edtechplatform-mocha.vercel.app/ai-screen — AI Aunty Remembers Session Mistakes</div>
                  <span className="bh-badge-pill">AI AUNTY MEMORY</span>
                </div>
                <div className="bh-viewport fit-contain">
                  <img src="/behance/assets/slides_obj166_1157x241.png" alt="AI Aunty loaded wrong answers" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            06 — CLOSING (CREAM BAND + ROYAL BLUE THANK YOU)
            =================================================================== */}
        <section className="bh-sec bh-sec-cream" style={{ paddingBottom: 72 }}>
          <div className="bh-sec-head">
            <div>
              <span className="bh-chip bh-chip-blue" style={{ marginBottom: 14 }}>* 06 — CLOSING</span>
              <h2 className="bh-jaya" style={{ fontSize: 'clamp(54px, 7.2vw, 108px)', lineHeight: 0.9 }}>
                From Playful Street
                <br />
                to Purposeful Revision.
              </h2>
            </div>
            <div className="bh-watermark-num">06</div>
          </div>

          {/* FROM -> TO Split Banner */}
          <div className="bh-grid-2" style={{ marginBottom: 32 }}>
            <div
              style={{
                background: '#FFFFFF',
                border: '1.5px solid rgba(0, 74, 172, 0.2)',
                borderRadius: 24,
                padding: '32px 36px',
              }}
            >
              <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.16em', opacity: 0.7 }}>FROM</span>
              <div className="bh-jaya" style={{ fontSize: 'clamp(36px, 4vw, 56px)', marginTop: 8, lineHeight: 0.95 }}>
                Playful exploration
              </div>
              <p style={{ fontSize: 15.5, margin: '12px 0 0', opacity: 0.85, lineHeight: 1.5 }}>
                An evocative neighbourhood world that sparked curiosity but required clearer signposting and curriculum control.
              </p>
            </div>

            <div
              style={{
                background: 'var(--bh-blue)',
                color: 'var(--bh-cream)',
                borderRadius: 24,
                padding: '32px 36px',
              }}
            >
              <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.16em', opacity: 0.85 }}>TO</span>
              <div className="bh-jaya" style={{ fontSize: 'clamp(36px, 4vw, 56px)', marginTop: 8, lineHeight: 0.95, color: 'var(--bh-cream)' }}>
                Purposeful revision
              </div>
              <p style={{ fontSize: 15.5, margin: '12px 0 0', opacity: 0.92, lineHeight: 1.5 }}>
                A self-directed learning street where students know where they are, what to revise next, and how to recover from mistakes.
              </p>
            </div>
          </div>

          {/* 4 Principles Strip */}
          <div className="bh-grid-4">
            {[
              { num: '01', title: 'Clarity', desc: 'Subject rooftop icons, explicit board tags, and self-explanatory street game cards.' },
              { num: '02', title: 'Control', desc: '1-click topic jump from the header search and intentional game choice via Saa, Boo, Three!.' },
              { num: '03', title: 'Relevance', desc: 'Class-adaptive session durations (10 / 15 / 20 min) aligned to CBSE and ICSE chapters.' },
              { num: '04', title: 'Continuity', desc: 'Hopscotch concept stones and AI Aunty remembering past session mistakes.' },
            ].map((p) => (
              <div
                key={p.num}
                style={{
                  background: '#FFFFFF',
                  border: '1.5px solid rgba(0, 74, 172, 0.18)',
                  borderRadius: 20,
                  padding: '24px 22px',
                }}
              >
                <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.14em', opacity: 0.7 }}>{p.num}</div>
                <div className="bh-jaya" style={{ fontSize: 38, marginTop: 4, lineHeight: 1 }}>{p.title}</div>
                <p style={{ fontSize: 13.5, lineHeight: 1.48, margin: '10px 0 0', opacity: 0.85 }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FINAL ROYAL BLUE THANK YOU FOOTER (Matches original y:45781..46574) */}
        <footer
          className="bh-sec bh-sec-blue"
          style={{
            paddingTop: 64,
            paddingBottom: 64,
            borderTop: '1px solid rgba(255, 249, 214, 0.25)',
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: 32, alignItems: 'center' }}>
            <div>
              <h2
                className="bh-jaya"
                style={{
                  fontSize: 'clamp(72px, 10vw, 148px)',
                  lineHeight: 0.88,
                  color: 'var(--bh-cream)',
                  marginBottom: 24,
                }}
              >
                Thank
                <br />
                You!
              </h2>
              <p style={{ fontSize: 18, lineHeight: 1.5, maxWidth: 480, margin: '0 0 28px', opacity: 0.92 }}>
                Making revision feel like coming back to the streets — designed and iterated through student testing by <strong>Jia Arun</strong>.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'center' }}>
                <a
                  href="https://edtechplatform-mocha.vercel.app"
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    background: 'var(--bh-cream)',
                    color: 'var(--bh-blue)',
                    padding: '15px 28px',
                    borderRadius: 999,
                    fontWeight: 700,
                    fontSize: 15,
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 10,
                  }}
                >
                  Open Live Learning Street Website ↗
                </a>
                <span style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.08em', opacity: 0.85 }}>
                  edtechplatform-mocha.vercel.app
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <img
                src="/behance/assets/behance_obj358_642x725.png"
                alt="Learning Street Isometric Neighbourhood"
                style={{
                  width: '100%',
                  maxWidth: 480,
                  height: 'auto',
                  display: 'block',
                }}
              />
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

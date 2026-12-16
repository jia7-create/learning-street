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
          --bh-blue-dark: #003884;
          --bh-cream: #FFF9D6;
          --bh-cream-soft: #FFFDF0;
          --bh-white: #FFFFFF;
          --bh-ink: #0B1933;
          --bh-font-display: 'JA Jayagiri Sans', 'DM Sans', sans-serif;
          --bh-font-body: 'Aileron', 'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif;
        }

        * {
          box-sizing: border-box;
        }

        .bh-page {
          min-height: 100vh;
          background: #0B1325;
          color: var(--bh-cream);
          font-family: var(--bh-font-body);
          font-kerning: normal;
          text-rendering: geometricPrecision;
          -webkit-font-smoothing: antialiased;
          margin: 0;
          padding: 0;
        }

        /* Continuous 1440px Behance Showcase Canvas */
        .bh-canvas {
          max-width: 1440px;
          width: 100%;
          margin: 0 auto;
          background: var(--bh-cream);
          overflow: hidden;
          box-shadow: 0 0 140px rgba(0, 0, 0, 0.75);
        }

        /* Minimal Floating Action Pill */
        .bh-floating-actions {
          position: fixed;
          bottom: 24px;
          right: 24px;
          z-index: 999;
          display: flex;
          gap: 8px;
          background: rgba(8, 22, 54, 0.9);
          backdrop-filter: blur(12px);
          border: 1.5px solid rgba(255, 249, 214, 0.28);
          padding: 6px;
          border-radius: 999px;
          box-shadow: 0 14px 36px rgba(0, 0, 0, 0.4);
        }
        .bh-action-btn {
          background: var(--bh-cream);
          color: var(--bh-blue);
          border: 0;
          padding: 8px 18px;
          border-radius: 999px;
          font-family: var(--bh-font-body);
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.03em;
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

        /* Typography — Clean natural kerning and word spacing */
        .bh-jaya {
          font-family: var(--bh-font-display);
          font-weight: 400;
          letter-spacing: 0em;
          word-spacing: 0.02em;
          font-kerning: normal;
          margin: 0;
        }

        /* Top Pill Navigation Bar (Inspired by Behance reference video) */
        .bh-top-pills {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
          padding-bottom: 24px;
          border-bottom: 1px solid rgba(255, 249, 214, 0.25);
        }
        .bh-top-pill-group {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
        }
        .bh-pill {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 8px 16px;
          border-radius: 999px;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.04em;
          line-height: 1;
        }
        .bh-pill-cream {
          background: var(--bh-cream);
          color: var(--bh-blue);
        }
        .bh-pill-blue {
          background: var(--bh-blue);
          color: var(--bh-cream);
        }
        .bh-pill-ghost-cream {
          background: rgba(255, 249, 214, 0.11);
          border: 1px solid rgba(255, 249, 214, 0.3);
          color: var(--bh-cream);
        }
        .bh-pill-ghost-blue {
          background: rgba(0, 74, 172, 0.07);
          border: 1px solid rgba(0, 74, 172, 0.25);
          color: var(--bh-blue);
        }

        /* Smooth Section Containers & Rounded Editorial Cards */
        .bh-sec-blue {
          position: relative;
          background: var(--bh-blue);
          color: var(--bh-cream);
          padding: 56px 56px 96px;
          overflow: hidden;
        }
        .bh-sec-cream {
          position: relative;
          background: var(--bh-cream);
          color: var(--bh-blue);
          padding: 84px 56px;
          overflow: hidden;
        }
        /* Behance Reference Rounded Container Module */
        .bh-rounded-module-blue {
          background: var(--bh-blue);
          color: var(--bh-cream);
          border-radius: 44px;
          margin: 0 28px;
          padding: 72px 56px;
          position: relative;
          overflow: hidden;
          box-shadow: 0 30px 80px rgba(0, 42, 108, 0.22);
        }

        /* Giant Watermark Text / Section Numbers */
        .bh-bg-word {
          position: absolute;
          font-family: var(--bh-font-display);
          font-size: clamp(180px, 22vw, 310px);
          line-height: 0.8;
          color: rgba(255, 249, 214, 0.07);
          pointer-events: none;
          user-select: none;
          z-index: 0;
          white-space: nowrap;
        }
        .bh-sec-num-badge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          font-family: var(--bh-font-display);
          font-size: 22px;
          background: var(--bh-blue);
          color: var(--bh-cream);
          flex-shrink: 0;
        }
        .bh-sec-blue .bh-sec-num-badge,
        .bh-rounded-module-blue .bh-sec-num-badge {
          background: var(--bh-cream);
          color: var(--bh-blue);
        }

        /* Website-Ratio Browser & Angled Laptop Mockups */
        .bh-browser {
          background: #FFFFFF;
          border-radius: 18px;
          overflow: hidden;
          border: 1.5px solid rgba(0, 74, 172, 0.14);
          box-shadow: 0 24px 64px rgba(0, 24, 72, 0.16);
          display: flex;
          flex-direction: column;
          position: relative;
        }
        .bh-sec-blue .bh-browser,
        .bh-rounded-module-blue .bh-browser {
          border: 1.5px solid rgba(255, 249, 214, 0.28);
          box-shadow: 0 30px 80px rgba(0, 12, 42, 0.48);
        }
        .bh-browser-bar {
          height: 34px;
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
        .bh-dots i {
          width: 9px;
          height: 9px;
          border-radius: 50%;
          display: block;
        }
        .bh-dots i:nth-child(1) { background: #FF6B6B; }
        .bh-dots i:nth-child(2) { background: #FFD166; }
        .bh-dots i:nth-child(3) { background: #06D6A0; }
        .bh-url {
          margin: 0 auto;
          background: #FFFFFF;
          border: 1px solid #DCE1EC;
          border-radius: 999px;
          padding: 3px 16px;
          font-size: 10.5px;
          font-weight: 700;
          color: #4A5A78;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          max-width: 66%;
        }
        .bh-tag {
          margin-left: auto;
          font-size: 9.5px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 3px 9px;
          border-radius: 999px;
          background: var(--bh-blue);
          color: var(--bh-cream);
        }
        .bh-tag.before {
          background: #6E7B94;
          color: #FFFFFF;
        }
        .bh-tag.after {
          background: var(--bh-blue);
          color: var(--bh-cream);
        }

        /* Website Aspect Ratio Screen (16:7.5 to match exact 2048x945 screenshots without cropping) */
        .bh-screen {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 7.55;
          background: #FFFFFF;
          overflow: hidden;
        }
        .bh-screen img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top center;
          display: block;
        }
        .bh-screen.auto-height {
          aspect-ratio: auto;
        }
        .bh-screen.auto-height img {
          height: auto;
          object-fit: contain;
        }

        /* Hero Angled Studio Laptop Mockup (Like Behance Reference 00:01-00:05) */
        .bh-hero-stage {
          position: relative;
          margin-top: 32px;
          padding: 18px 0 36px;
          z-index: 2;
        }
        .bh-angled-laptop {
          position: relative;
          width: 86%;
          margin: 0 auto;
          transform: perspective(1900px) rotateY(-7deg) rotateX(3deg) rotateZ(-1.2deg);
          transform-style: preserve-3d;
          transition: transform 0.4s ease;
        }
        .bh-angled-laptop-lid {
          background: #0D1A33;
          padding: 13px 13px 0;
          border-radius: 24px 24px 0 0;
          border: 2.5px solid rgba(255, 249, 214, 0.4);
          border-bottom: 0;
          box-shadow: -28px 42px 95px rgba(0, 10, 34, 0.62);
        }
        .bh-angled-laptop-base {
          height: 22px;
          width: 108%;
          margin-left: -4%;
          background: linear-gradient(90deg, #AEBEDB 0%, #FFF9D6 46%, #8FA3C7 100%);
          border-radius: 0 0 24px 24px;
          position: relative;
          box-shadow: -20px 28px 55px rgba(0, 10, 34, 0.52);
        }
        .bh-angled-laptop-base::after {
          content: '';
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 130px;
          height: 6px;
          background: #5E7091;
          border-radius: 0 0 8px 8px;
        }

        /* Floating Callout Cards around Hero Laptop */
        .bh-float-card {
          position: absolute;
          z-index: 5;
          background: var(--bh-cream);
          color: var(--bh-blue);
          border-radius: 20px;
          padding: 14px 18px;
          box-shadow: 0 22px 50px rgba(0, 14, 45, 0.42);
          border: 2px solid #FFFFFF;
          display: flex;
          align-items: center;
          gap: 12px;
        }

        /* Clean Project Metadata Table (Like Behance Reference 00:08) */
        .bh-meta-table {
          display: grid;
          gap: 0;
          border-top: 1.5px solid rgba(0, 74, 172, 0.22);
        }
        .bh-meta-row {
          display: grid;
          grid-template-columns: 140px 1fr;
          align-items: baseline;
          gap: 20px;
          padding: 15px 0;
          border-bottom: 1px solid rgba(0, 74, 172, 0.16);
          font-size: 14.5px;
        }
        .bh-meta-label {
          font-weight: 700;
          font-size: 12px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          opacity: 0.72;
        }
        .bh-meta-val {
          font-weight: 700;
        }

        /* Alternating Editorial Feature Rows (Like Behance Reference 00:34-00:37) */
        .bh-feature-row {
          display: grid;
          grid-template-columns: 0.38fr 0.62fr;
          gap: 36px;
          align-items: center;
          margin-bottom: 48px;
        }
        .bh-feature-row.reverse {
          grid-template-columns: 0.62fr 0.38fr;
        }
        .bh-feature-copy {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 16px;
        }

        /* Grids */
        .bh-grid-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 28px;
        }
        .bh-grid-3 {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 22px;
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

        /* Bento Mosaic Showcase */
        .bh-bento-grid {
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
          gap: 26px;
          align-items: start;
        }

        @media (max-width: 1024px) {
          .bh-sec-blue, .bh-sec-cream, .bh-rounded-module-blue {
            padding: 48px 24px;
            margin: 0;
            border-radius: 0;
          }
          .bh-grid-2, .bh-grid-3, .bh-grid-4, .bh-grid-5, .bh-feature-row, .bh-feature-row.reverse, .bh-bento-grid {
            grid-template-columns: 1fr;
          }
          .bh-angled-laptop {
            width: 100%;
            transform: none;
          }
          .bh-float-card {
            position: static;
            margin-top: 12px;
          }
        }

        @media print {
          .bh-floating-actions {
            display: none !important;
          }
          .bh-page {
            background: var(--bh-cream);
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
            01 — INTRODUCTION (IMMERSIVE HERO + ANGLED LAPTOP MOCKUP)
            =================================================================== */}
        <section className="bh-sec-blue">
          <div className="bh-bg-word" style={{ bottom: 40, right: -30 }}>
            STREET
          </div>

          {/* Top Behance Category Pill Bar (Matches Recording 00:00) */}
          <div className="bh-top-pills">
            <div className="bh-top-pill-group">
              <span className="bh-pill bh-pill-cream">* LEARNING STREET</span>
              <span className="bh-pill bh-pill-ghost-cream">UX/UI Design</span>
              <span className="bh-pill bh-pill-ghost-cream">Interaction Design</span>
              <span className="bh-pill bh-pill-ghost-cream">Educational Technology</span>
            </div>
            <span className="bh-pill bh-pill-cream">Full-Cycle Case Study • Jia Arun</span>
          </div>

          {/* Hero Title + Concise Editorial Intro + Isometric Artwork */}
          <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: 32, alignItems: 'end', marginTop: 42, position: 'relative', zIndex: 2 }}>
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                <span className="bh-sec-num-badge">01</span>
                <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.16em' }}>INTRODUCTION</span>
              </div>
              <h1
                className="bh-jaya"
                style={{
                  fontSize: 'clamp(74px, 10.2vw, 146px)',
                  lineHeight: 0.9,
                  color: 'var(--bh-cream)',
                }}
              >
                Learning Street.
              </h1>
              <p
                className="bh-jaya"
                style={{
                  fontSize: 'clamp(30px, 3.3vw, 46px)',
                  lineHeight: 1.06,
                  color: 'var(--bh-cream)',
                  marginTop: 14,
                  opacity: 0.95,
                }}
              >
                Making revision feel like coming back to the streets.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', justifyContent: 'space-between', gap: 18 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <svg width="44" height="44" viewBox="0 0 40 40" aria-hidden="true">
                  <path
                    d="M20 3 L20 37 M5.3 11.5 L34.7 28.5 M34.7 11.5 L5.3 28.5"
                    stroke="#FFF9D6"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                </svg>
                <p style={{ fontSize: 15.5, lineHeight: 1.5, margin: 0, maxWidth: 370, opacity: 0.92 }}>
                  End-to-end web platform turning CBSE &amp; ICSE revision into a living Indian neighbourhood of subject houses, hopscotch stones, and street games.
                </p>
              </div>
            </div>
          </div>

          {/* Angled Studio Laptop Mockup + Floating UI Badges (Matches Recording 00:02-00:05) */}
          <div className="bh-hero-stage">
            {/* Floating Badge Top-Right */}
            <div className="bh-float-card" style={{ top: -10, right: 16 }}>
              <span className="bh-sec-num-badge" style={{ width: 34, height: 34, fontSize: 16 }}>*</span>
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', opacity: 0.75 }}>LIVING NEIGHBOURHOOD</div>
                <div style={{ fontSize: 14, fontWeight: 700 }}>Ambient Street Sound &amp; AI Aunty</div>
              </div>
            </div>

            <div className="bh-angled-laptop">
              <div className="bh-angled-laptop-lid">
                <div className="bh-browser" style={{ borderRadius: '14px 14px 0 0', border: 0, boxShadow: 'none' }}>
                  <div className="bh-browser-bar">
                    <div className="bh-dots"><i /><i /><i /></div>
                    <div className="bh-url">edtechplatform-mocha.vercel.app/hub — Revision is a game on Study Street</div>
                    <span className="bh-tag">LIVE PRODUCT • 16:10</span>
                  </div>
                  <div className="bh-screen">
                    <img
                      src="/behance/assets/new_hub_street.jpg"
                      alt="Learning Street Living Neighbourhood Hero Screen"
                    />
                  </div>
                </div>
              </div>
              <div className="bh-angled-laptop-base" />
            </div>

            {/* Floating Badge Bottom-Left */}
            <div className="bh-float-card" style={{ bottom: 14, left: 18 }}>
              <img
                src="/behance/assets/behance_obj8_685x773.png"
                alt="Street Houses"
                style={{ width: 52, height: 52, objectFit: 'contain' }}
              />
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', opacity: 0.75 }}>5 INDIAN STREET GAMES</div>
                <div style={{ fontSize: 14, fontWeight: 700 }}>Catch-Catch • Simon Says • Cops &amp; Robbers</div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            02 — THE PROBLEM + THE CONCEPT (EDITORIAL OVERVIEW + VISUAL SYSTEM)
            Matches Recording 00:06-00:18 (Overview + Meta Table + Visual Identity + Full Bleed Frame)
            =================================================================== */}
        <section className="bh-sec-cream">
          {/* Split Overview: Closeup Street Card Left + Editorial Statement & Meta Table Right */}
          <div style={{ display: 'grid', gridTemplateColumns: '0.95fr 1.05fr', gap: 44, alignItems: 'center', marginBottom: 64 }}>
            <div
              style={{
                background: '#FFFFFF',
                borderRadius: 28,
                padding: 20,
                border: '1.5px solid rgba(0, 74, 172, 0.16)',
                boxShadow: '0 24px 60px rgba(0, 42, 108, 0.1)',
                position: 'relative',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, padding: '0 6px' }}>
                <span className="bh-pill bh-pill-blue">THE LIVING STREET METAPHOR</span>
                <span style={{ fontSize: 12, fontWeight: 700, opacity: 0.75 }}>Isometric Neighbourhood</span>
              </div>
              <div style={{ borderRadius: 18, overflow: 'hidden', border: '1px solid rgba(0, 74, 172, 0.1)' }}>
                <img
                  src="/behance/assets/new_living_street_closeup.jpg"
                  alt="Learning Street Isometric Neighbourhood Closeup"
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                />
              </div>
            </div>

            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                <span className="bh-sec-num-badge">02</span>
                <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.16em' }}>THE PROBLEM + THE CONCEPT</span>
              </div>

              <h2 className="bh-jaya" style={{ fontSize: 'clamp(42px, 4.6vw, 66px)', lineHeight: 0.96, marginBottom: 24 }}>
                What if revision felt like returning to a familiar street?
              </h2>

              {/* Concise Problem vs Idea Split Pills */}
              <div className="bh-grid-2" style={{ gap: 16, marginBottom: 28 }}>
                <div style={{ background: '#FFFFFF', borderRadius: 18, padding: '18px 20px', border: '1.5px solid rgba(0, 74, 172, 0.16)' }}>
                  <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', opacity: 0.7, marginBottom: 6 }}>THE PROBLEM</div>
                  <div style={{ fontSize: 14.5, fontWeight: 700, lineHeight: 1.45 }}>
                    Revision feels repetitive, intimidating and disconnected from familiar everyday experiences.
                  </div>
                </div>
                <div style={{ background: 'var(--bh-blue)', color: 'var(--bh-cream)', borderRadius: 18, padding: '18px 20px' }}>
                  <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', opacity: 0.85, marginBottom: 6 }}>THE IDEA</div>
                  <div style={{ fontSize: 14.5, fontWeight: 700, lineHeight: 1.45 }}>
                    Turn subjects into neighbourhood houses and active recall into Indian street games.
                  </div>
                </div>
              </div>

              {/* Clean Project Spec Table (Matches Recording 00:08) */}
              <div className="bh-meta-table">
                <div className="bh-meta-row">
                  <span className="bh-meta-label">Discipline</span>
                  <span className="bh-meta-val">UX/UI Design • Interaction Design • Educational Technology</span>
                </div>
                <div className="bh-meta-row">
                  <span className="bh-meta-label">Designer</span>
                  <span className="bh-meta-val">Jia Arun (Research, Visual Identity, Prototyping &amp; Web App)</span>
                </div>
                <div className="bh-meta-row">
                  <span className="bh-meta-label">Mental Model</span>
                  <span className="bh-meta-val">Indian streets → Houses → Subjects → Street games → Revision</span>
                </div>
                <div className="bh-meta-row">
                  <span className="bh-meta-label">Live Platform</span>
                  <span className="bh-meta-val">edtechplatform-mocha.vercel.app</span>
                </div>
              </div>
            </div>
          </div>

          {/* Mental Model Translation + Core Pedagogical Insight Strip */}
          <div
            style={{
              background: '#FFFFFF',
              borderRadius: 28,
              padding: '32px 36px',
              border: '1.5px solid rgba(0, 74, 172, 0.16)',
              boxShadow: '0 20px 50px rgba(0, 42, 108, 0.07)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 22 }}>
              <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.14em' }}>* THE MENTAL MODEL FLOW</span>
              <span style={{ fontSize: 13, fontWeight: 700 }}>
                Engagement alone isn’t enough — revision must support recall, feedback, and continuity
              </span>
            </div>

            <div className="bh-grid-5" style={{ marginBottom: 22 }}>
              {[
                { num: '01', title: 'Indian streets', desc: 'Warm, familiar neighbourhood environment', active: false },
                { num: '02', title: '→ Houses', desc: 'Distinct colourful homes on the street', active: false },
                { num: '03', title: '→ Subjects', desc: 'Biology, Maths, English & History', active: false },
                { num: '04', title: '→ Street games', desc: 'Saa-Boo-Three, Hopscotch & Catch', active: false },
                { num: '05', title: '→ Revision', desc: 'Active recall, feedback & mastery', active: true },
              ].map((step) => (
                <div
                  key={step.num}
                  style={{
                    background: step.active ? 'var(--bh-blue)' : 'var(--bh-cream)',
                    color: step.active ? 'var(--bh-cream)' : 'var(--bh-blue)',
                    borderRadius: 18,
                    padding: '18px 18px',
                    border: '1.5px solid var(--bh-blue)',
                  }}
                >
                  <div style={{ fontSize: 11, fontWeight: 700, opacity: 0.75 }}>{step.num}</div>
                  <div className="bh-jaya" style={{ fontSize: 28, marginTop: 4, lineHeight: 1.02 }}>{step.title}</div>
                  <div style={{ fontSize: 12.5, marginTop: 6, opacity: 0.88 }}>{step.desc}</div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, paddingTop: 16, borderTop: '1px solid rgba(0, 74, 172, 0.14)' }}>
              <span style={{ fontSize: 13, fontWeight: 700 }}>6 Revision Pillars Supported:</span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {[
                  'Active Recall',
                  'Recognising Weaknesses',
                  'Immediate Feedback',
                  'Understanding Progress',
                  'Returning to Hard Concepts',
                  'Independent Learning Decisions',
                ].map((pillar) => (
                  <span key={pillar} className="bh-pill bh-pill-blue" style={{ padding: '6px 13px', fontSize: 11 }}>
                    {pillar}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            03 — RESEARCH + INSIGHTS (ROUNDED ROYAL BLUE CONTAINER MODULE)
            Matches Recording 00:19-00:23
            =================================================================== */}
        <section className="bh-rounded-module-blue">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 20, marginBottom: 36 }}>
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                <span className="bh-sec-num-badge">03</span>
                <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.16em' }}>RESEARCH + INSIGHTS</span>
              </div>
              <h2 className="bh-jaya" style={{ fontSize: 'clamp(48px, 6.2vw, 92px)', lineHeight: 0.92, color: 'var(--bh-cream)' }}>
                Testing the Street Metaphor.
              </h2>
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <span className="bh-pill bh-pill-cream">01 Learnable</span>
              <span className="bh-pill bh-pill-cream">02 Efficient</span>
              <span className="bh-pill bh-pill-cream">03 Engaging</span>
            </div>
          </div>

          {/* Highlighted Initial Hypothesis + 5 Participant Indicators */}
          <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: 24, marginBottom: 32 }}>
            <div
              style={{
                background: 'var(--bh-cream)',
                color: 'var(--bh-blue)',
                borderRadius: 24,
                padding: '28px 32px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.15em' }}>* INITIAL HYPOTHESIS</span>
                <p
                  className="bh-jaya"
                  style={{
                    fontSize: 'clamp(25px, 2.5vw, 35px)',
                    lineHeight: 1.12,
                    marginTop: 10,
                    marginBottom: 14,
                  }}
                >
                  “If revision is presented through a familiar street-game environment, students will independently navigate the platform, understand what they are revising, and engage without external guidance.”
                </p>
              </div>
              <div style={{ fontSize: 13.5, fontWeight: 700, opacity: 0.85 }}>
                Tested via think-aloud sessions across 5 participants (3 primary school students &amp; 2 secondary evaluators).
              </div>
            </div>

            {/* 5 Participant Photos Strip */}
            <div
              style={{
                background: 'rgba(255, 249, 214, 0.09)',
                border: '1.5px solid rgba(255, 249, 214, 0.25)',
                borderRadius: 24,
                padding: '24px 24px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.14em' }}>* 5 PARTICIPANTS</span>
                <span style={{ fontSize: 11, fontWeight: 700, opacity: 0.85 }}>3 Primary Students • 2 Evaluators</span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10 }}>
                {[
                  { name: 'Aarush', role: '6th • CBSE', img: '/behance/assets/behance_obj107_800x450.jpg' },
                  { name: 'Krish', role: '12th • State', img: '/behance/assets/behance_obj116_800x450.jpg' },
                  { name: 'Diyaa', role: '9th • ICSE', img: '/behance/assets/behance_obj125_672x896.jpg' },
                  { name: 'Aditi', role: 'Sibling Eval', img: '/behance/assets/behance_obj134_551x365.jpg' },
                  { name: 'Abhipsa', role: 'Board Eval', img: '/behance/assets/behance_obj143_752x411.jpg' },
                ].map((p) => (
                  <div key={p.name} style={{ textAlign: 'center' }}>
                    <div
                      style={{
                        width: '100%',
                        aspectRatio: '1 / 1',
                        borderRadius: 14,
                        overflow: 'hidden',
                        border: '1.5px solid var(--bh-cream)',
                        marginBottom: 6,
                      }}
                    >
                      <img src={p.img} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <div style={{ fontSize: 12.5, fontWeight: 700 }}>{p.name}</div>
                    <div style={{ fontSize: 10.5, opacity: 0.8 }}>{p.role}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 5 Concise Visual Observations with Selective Quotes */}
          <div className="bh-grid-5">
            {[
              {
                num: '01',
                title: 'House recognition',
                desc: 'Students could not immediately tell which subject each house represented at a glance.',
                quote: '“I wasn’t immediately sure what the houses were for.”',
                who: 'Aarush • 6th CBSE',
              },
              {
                num: '02',
                title: 'Faster topic discovery',
                desc: 'Browsing houses slowed down learners who already knew the exact topic they wanted to revise.',
                quote: '“I had to look around when I already knew what I wanted to revise.”',
                who: 'Diyaa • 9th ICSE',
              },
              {
                num: '03',
                title: 'Actionable progress',
                desc: 'Mastery percentages alone did not tell students which concept to practise next.',
                quote: '“I could see the percentage, but I wasn’t sure what it meant.”',
                who: 'Aditi • Evaluator',
              },
              {
                num: '04',
                title: 'Class-level difficulty',
                desc: 'A single 5-minute session felt too basic for senior students revising deeper chapters.',
                quote: '“It might be too basic for 12th grade.”',
                who: 'Krish • 12th State',
              },
              {
                num: '05',
                title: 'Curriculum clarity',
                desc: 'Students wanted visible confirmation that questions matched their exact school board.',
                quote: '“I wasn’t sure whether the content matched my board.”',
                who: 'Abhipsa • Evaluator',
              },
            ].map((item) => (
              <div
                key={item.num}
                style={{
                  background: 'rgba(255, 249, 214, 0.08)',
                  border: '1.5px solid rgba(255, 249, 214, 0.22)',
                  borderRadius: 20,
                  padding: '20px 18px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div className="bh-jaya" style={{ fontSize: 40, lineHeight: 0.9, color: 'var(--bh-cream)', marginBottom: 8 }}>
                    {item.num}
                  </div>
                  <h3 className="bh-jaya" style={{ fontSize: 25, lineHeight: 1.05, color: 'var(--bh-cream)', marginBottom: 8 }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: 13, lineHeight: 1.45, opacity: 0.88, margin: '0 0 14px' }}>
                    {item.desc}
                  </p>
                </div>
                <div
                  style={{
                    background: 'rgba(255, 249, 214, 0.12)',
                    borderLeft: '3px solid var(--bh-cream)',
                    borderRadius: 10,
                    padding: '10px 12px',
                  }}
                >
                  <div style={{ fontSize: 12, fontStyle: 'italic', lineHeight: 1.38, marginBottom: 4 }}>
                    {item.quote}
                  </div>
                  <div style={{ fontSize: 10, fontWeight: 700, opacity: 0.8 }}>— {item.who}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ===================================================================
            04 — THE DESIGN EVOLUTION (DESKTOP PRESENTATION BEFORE -> AFTER)
            Matches Recording 00:24-00:34
            =================================================================== */}
        <section className="bh-sec-cream">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16, marginBottom: 44 }}>
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                <span className="bh-sec-num-badge">04</span>
                <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.16em' }}>THE DESIGN EVOLUTION</span>
              </div>
              <h2 className="bh-jaya" style={{ fontSize: 'clamp(48px, 6.2vw, 92px)', lineHeight: 0.92 }}>
                Desktop Evolution • Before &amp; After.
              </h2>
            </div>
            <span className="bh-pill bh-pill-blue">1440 PX WEBSITE RATIO</span>
          </div>

          {/* 4 Major Design Directions in Clean Editorial Cards */}
          <div style={{ display: 'grid', gap: 36 }}>
            {/* 01 — CLARITY */}
            <div style={{ background: '#FFFFFF', borderRadius: 28, padding: 32, border: '1.5px solid rgba(0, 74, 172, 0.15)', boxShadow: '0 20px 50px rgba(0, 42, 108, 0.06)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: 12, marginBottom: 22 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <span className="bh-pill bh-pill-blue">01 — CLARITY</span>
                  <h3 className="bh-jaya" style={{ fontSize: 38 }}>Subject-specific house icons &amp; syllabus signposting</h3>
                </div>
                <span style={{ fontSize: 13.5, fontWeight: 700, opacity: 0.78 }}>
                  Rooftop badges • CBSE/ICSE pills • Zero unnecessary scrolling
                </span>
              </div>
              <div className="bh-grid-2">
                <div className="bh-browser">
                  <div className="bh-browser-bar">
                    <div className="bh-dots"><i /><i /><i /></div>
                    <div className="bh-url">Prototype v1 — Identical house roofs &amp; vague labels</div>
                    <span className="bh-tag before">BEFORE</span>
                  </div>
                  <div className="bh-screen">
                    <img src="/behance/assets/slides_obj99_1220x544.png" alt="Before: Unclear subject houses" />
                  </div>
                </div>
                <div className="bh-browser">
                  <div className="bh-browser-bar">
                    <div className="bh-dots"><i /><i /><i /></div>
                    <div className="bh-url">Final Website — Colour-Coded Subject Neighbourhood &amp; Rooftop Icons</div>
                    <span className="bh-tag after">AFTER</span>
                  </div>
                  <div className="bh-screen">
                    <img src="/behance/assets/new_subject_neighbourhood.jpg" alt="After: Your Subject Neighbourhood with rooftop icons" />
                  </div>
                </div>
              </div>
            </div>

            {/* 02 — ACCESSIBILITY AND CONTROL */}
            <div style={{ background: '#FFFFFF', borderRadius: 28, padding: 32, border: '1.5px solid rgba(0, 74, 172, 0.15)', boxShadow: '0 20px 50px rgba(0, 42, 108, 0.06)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: 12, marginBottom: 22 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <span className="bh-pill bh-pill-blue">02 — ACCESSIBILITY &amp; CONTROL</span>
                  <h3 className="bh-jaya" style={{ fontSize: 38 }}>1-click topic discovery, walking street cow &amp; AI Aunty</h3>
                </div>
                <span style={{ fontSize: 13.5, fontWeight: 700, opacity: 0.78 }}>
                  Direct header search dropdown • Street Sound Mixer • AI Aunty’s Corner
                </span>
              </div>
              <div className="bh-grid-2">
                <div className="bh-browser">
                  <div className="bh-browser-bar">
                    <div className="bh-dots"><i /><i /><i /></div>
                    <div className="bh-url">Prototype v1 — Static street with buried topic access</div>
                    <span className="bh-tag before">BEFORE</span>
                  </div>
                  <div className="bh-screen">
                    <img src="/behance/assets/behance_obj75_622x306.jpg" alt="Before: Static hub" />
                  </div>
                </div>
                <div className="bh-browser">
                  <div className="bh-browser-bar">
                    <div className="bh-dots"><i /><i /><i /></div>
                    <div className="bh-url">Final Website — 1-Click Direct Topic Discovery &amp; Living Street</div>
                    <span className="bh-tag after">AFTER</span>
                  </div>
                  <div className="bh-screen">
                    <img src="/behance/assets/new_hub_topic_dropdown.jpg" alt="After: 1-Click Direct Topic Discovery dropdown on the living street" />
                  </div>
                </div>
              </div>
            </div>

            {/* 03 — ACTIONABLE LEARNING */}
            <div style={{ background: '#FFFFFF', borderRadius: 28, padding: 32, border: '1.5px solid rgba(0, 74, 172, 0.15)', boxShadow: '0 20px 50px rgba(0, 42, 108, 0.06)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: 12, marginBottom: 22 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <span className="bh-pill bh-pill-blue">03 — ACTIONABLE LEARNING</span>
                  <h3 className="bh-jaya" style={{ fontSize: 38 }}>Intentional game selection &amp; class-adaptive session depth</h3>
                </div>
                <span style={{ fontSize: 13.5, fontWeight: 700, opacity: 0.78 }}>
                  Saa, Boo, Three! hand toss • 5 distinct street mechanics • 10 / 15 / 20 min pacing
                </span>
              </div>
              <div className="bh-grid-2">
                <div className="bh-browser">
                  <div className="bh-browser-bar">
                    <div className="bh-dots"><i /><i /><i /></div>
                    <div className="bh-url">Prototype v1 — Fixed 5-minute quiz with no game choice</div>
                    <span className="bh-tag before">BEFORE</span>
                  </div>
                  <div className="bh-screen">
                    <img src="/behance/assets/slides_obj119_751x500.png" alt="Before: Fixed 5 min game intro" />
                  </div>
                </div>
                <div className="bh-browser">
                  <div className="bh-browser-bar">
                    <div className="bh-dots"><i /><i /><i /></div>
                    <div className="bh-url">Final Website — Saa, Boo, Three! &amp; 5 Playful Street Games</div>
                    <span className="bh-tag after">AFTER</span>
                  </div>
                  <div className="bh-screen">
                    <img src="/behance/assets/new_saaboothree_top.jpg" alt="After: Saa Boo Three intentional revision screen" />
                  </div>
                </div>
              </div>
            </div>

            {/* 04 — CONTINUITY */}
            <div style={{ background: '#FFFFFF', borderRadius: 28, padding: 32, border: '1.5px solid rgba(0, 74, 172, 0.15)', boxShadow: '0 20px 50px rgba(0, 42, 108, 0.06)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: 12, marginBottom: 22 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <span className="bh-pill bh-pill-blue">04 — CONTINUITY</span>
                  <h3 className="bh-jaya" style={{ fontSize: 38 }}>Powerline towers, hopscotch stones &amp; AI Aunty memory</h3>
                </div>
                <span style={{ fontSize: 13.5, fontWeight: 700, opacity: 0.78 }}>
                  Connected powerline towers • Hopscotch progress map • 1-click mistake recovery
                </span>
              </div>
              <div className="bh-grid-2">
                <div className="bh-browser">
                  <div className="bh-browser-bar">
                    <div className="bh-dots"><i /><i /><i /></div>
                    <div className="bh-url">Prototype v1 — Static grey concept boxes</div>
                    <span className="bh-tag before">BEFORE</span>
                  </div>
                  <div className="bh-screen">
                    <img src="/behance/assets/slides_obj164_848x425.png" alt="Before: Static grey hopscotch boxes" />
                  </div>
                </div>
                <div className="bh-browser">
                  <div className="bh-browser-bar">
                    <div className="bh-dots"><i /><i /><i /></div>
                    <div className="bh-url">Final Website — Connected Powerline Towers &amp; Hopscotch Stones</div>
                    <span className="bh-tag after">AFTER</span>
                  </div>
                  <div className="bh-screen">
                    <img src="/behance/assets/new_english_house_towers.jpg" alt="After: The English House with connected powerline towers" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            05 — THE FINAL EXPERIENCE (DARK ROYAL BLUE ROUNDED SHOWCASE + BENTO)
            Matches Recording 00:34-00:44 (Alternating Feature Rows + Bento Grid)
            =================================================================== */}
        <section className="bh-rounded-module-blue" style={{ marginBottom: 64 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 20, marginBottom: 48 }}>
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                <span className="bh-sec-num-badge">05</span>
                <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.16em' }}>THE FINAL EXPERIENCE</span>
              </div>
              <h2 className="bh-jaya" style={{ fontSize: 'clamp(48px, 6.2vw, 92px)', lineHeight: 0.92, color: 'var(--bh-cream)' }}>
                A Living Neighbourhood Built for Revision.
              </h2>
            </div>
            <span className="bh-pill bh-pill-cream">01 ARRIVE • 02 CHOOSE • 03 PLAY • 04 RETURN</span>
          </div>

          {/* FEATURE ROW 1: 01 ARRIVE & EXPLORE THE LIVING STREET */}
          <div className="bh-feature-row">
            <div className="bh-feature-copy">
              <div>
                <span className="bh-pill bh-pill-cream" style={{ marginBottom: 14 }}>01 — ARRIVE</span>
                <h3 className="bh-jaya" style={{ fontSize: 'clamp(34px, 3.4vw, 50px)', lineHeight: 1.02, color: 'var(--bh-cream)', marginBottom: 14 }}>
                  Step onto a living Indian study street.
                </h3>
                <p style={{ fontSize: 15.5, lineHeight: 1.55, opacity: 0.9, margin: 0 }}>
                  Students arrive in a personalised neighbourhood complete with ambient street audio, a walking Mental Ability cow, AI Aunty’s café corner, and direct access to every subject house.
                </p>
              </div>
              <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', opacity: 0.75 }}>
                PERSONALISED LEARNER’S HUB • AMBIENT SOUND MIXER
              </div>
            </div>

            <div className="bh-browser">
              <div className="bh-browser-bar">
                <div className="bh-dots"><i /><i /><i /></div>
                <div className="bh-url">edtechplatform-mocha.vercel.app/hub — Living Study Street Hub</div>
                <span className="bh-tag">01 ARRIVE</span>
              </div>
              <div className="bh-screen">
                <img src="/behance/assets/new_hub_street.jpg" alt="Living Study Street Hub" />
              </div>
            </div>
          </div>

          {/* FEATURE ROW 2 (REVERSED): 02 CHOOSE SUBJECT HOUSES OR 1-CLICK SEARCH */}
          <div className="bh-feature-row reverse">
            <div className="bh-browser">
              <div className="bh-browser-bar">
                <div className="bh-dots"><i /><i /><i /></div>
                <div className="bh-url">edtechplatform-mocha.vercel.app/subjects — Your Subject Neighbourhood</div>
                <span className="bh-tag">02 CHOOSE</span>
              </div>
              <div className="bh-screen">
                <img src="/behance/assets/new_subject_neighbourhood.jpg" alt="Your Subject Neighbourhood" />
              </div>
            </div>

            <div className="bh-feature-copy">
              <div>
                <span className="bh-pill bh-pill-cream" style={{ marginBottom: 14 }}>02 — CHOOSE</span>
                <h3 className="bh-jaya" style={{ fontSize: 'clamp(34px, 3.4vw, 50px)', lineHeight: 1.02, color: 'var(--bh-cream)', marginBottom: 14 }}>
                  Signposted Subject Houses with instant topic jump.
                </h3>
                <p style={{ fontSize: 15.5, lineHeight: 1.55, opacity: 0.9, margin: 0 }}>
                  Each house carries distinct rooftop icons, chapter previews, and a “Next concept” shortcut — while the global header search lets learners jump straight to any topic in one click.
                </p>
              </div>
              <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', opacity: 0.75 }}>
                BIOLOGY • MATHS • ENGLISH • HISTORY HOUSES
              </div>
            </div>
          </div>

          {/* FEATURE ROW 3: 03 PLAY — 5 DISTINCT STREET GAME MECHANICS */}
          <div className="bh-feature-row">
            <div className="bh-feature-copy">
              <div>
                <span className="bh-pill bh-pill-cream" style={{ marginBottom: 14 }}>03 — PLAY</span>
                <h3 className="bh-jaya" style={{ fontSize: 'clamp(34px, 3.4vw, 50px)', lineHeight: 1.02, color: 'var(--bh-cream)', marginBottom: 14 }}>
                  Flip your hand on Saa, Boo, Three! or pick any street game.
                </h3>
                <p style={{ fontSize: 15.5, lineHeight: 1.55, opacity: 0.9, margin: 0 }}>
                  Five distinct playground mechanics — Catch Catch, Cops &amp; Robbers, Simon Says, King, and Hide &amp; Seek — turn concept recall into active reflex and decision-making.
                </p>
              </div>
              <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', opacity: 0.75 }}>
                5 PLAYGROUND MECHANICS • 10 / 15 / 20 MIN SESSIONS
              </div>
            </div>

            <div className="bh-browser">
              <div className="bh-browser-bar">
                <div className="bh-dots"><i /><i /><i /></div>
                <div className="bh-url">edtechplatform-mocha.vercel.app/saa-boo-three — 5 Street Games</div>
                <span className="bh-tag">03 PLAY</span>
              </div>
              <div className="bh-screen">
                <img src="/behance/assets/new_saaboothree_5games.jpg" alt="5 Distinct Street Games" />
              </div>
            </div>
          </div>

          {/* BENTO MOSAIC SHOWCASE: 04 RETURN — POWERLINE TOWERS, MENTAL ABILITY COW, AI AUNTY & GAMEPLAY */}
          <div style={{ marginTop: 56, paddingTop: 44, borderTop: '1px solid rgba(255, 249, 214, 0.22)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: 12, marginBottom: 28 }}>
              <h3 className="bh-jaya" style={{ fontSize: 'clamp(36px, 4vw, 56px)', color: 'var(--bh-cream)' }}>
                04 — Return, Track Progress &amp; Recover Mistakes.
              </h3>
              <span className="bh-pill bh-pill-ghost-cream">CLOSED-LOOP REVISION ECOSYSTEM</span>
            </div>

            <div className="bh-bento-grid">
              {/* Left Column of Bento */}
              <div style={{ display: 'grid', gap: 26 }}>
                <div className="bh-browser">
                  <div className="bh-browser-bar">
                    <div className="bh-dots"><i /><i /><i /></div>
                    <div className="bh-url">edtechplatform-mocha.vercel.app/subjects/english — Powerline Towers</div>
                    <span className="bh-tag">PROGRESS TOWERS</span>
                  </div>
                  <div className="bh-screen">
                    <img src="/behance/assets/new_english_house_towers.jpg" alt="The English House Powerline Towers" />
                  </div>
                </div>

                <div className="bh-browser">
                  <div className="bh-browser-bar">
                    <div className="bh-dots"><i /><i /><i /></div>
                    <div className="bh-url">edtechplatform-mocha.vercel.app/mental-ability — Study Street Brain Warm-Up</div>
                    <span className="bh-tag">MENTAL ABILITY COW</span>
                  </div>
                  <div className="bh-screen">
                    <img src="/behance/assets/new_mental_ability_cow.png" alt="Mental Ability Cow Riddles" />
                  </div>
                </div>

                <div className="bh-browser">
                  <div className="bh-browser-bar">
                    <div className="bh-dots"><i /><i /><i /></div>
                    <div className="bh-url">edtechplatform-mocha.vercel.app/games/play?game=cops-robbers — Error Feedback</div>
                    <span className="bh-tag">INSTANT EXPLANATION</span>
                  </div>
                  <div className="bh-screen">
                    <img src="/behance/assets/slides_obj133_1566x746.png" alt="Cops and Robbers Error Explanation" />
                  </div>
                </div>
              </div>

              {/* Right Column of Bento */}
              <div style={{ display: 'grid', gap: 26 }}>
                <div className="bh-browser">
                  <div className="bh-browser-bar">
                    <div className="bh-dots"><i /><i /><i /></div>
                    <div className="bh-url">edtechplatform-mocha.vercel.app/ai-screen — Ask AI Aunty</div>
                    <span className="bh-tag">AI STUDY AUNTY</span>
                  </div>
                  <div className="bh-screen">
                    <img src="/behance/assets/new_ask_ai_aunty.jpg" alt="Ask AI Aunty screen" />
                  </div>
                </div>

                <div className="bh-browser">
                  <div className="bh-browser-bar">
                    <div className="bh-dots"><i /><i /><i /></div>
                    <div className="bh-url">edtechplatform-mocha.vercel.app/subjects/science — Hopscotch Concept Stones</div>
                    <span className="bh-tag">HOPSCOTCH MAP</span>
                  </div>
                  <div className="bh-screen">
                    <img src="/behance/assets/slides_obj163_848x413.png" alt="Hopscotch Concept Stones" />
                  </div>
                </div>

                <div className="bh-browser">
                  <div className="bh-browser-bar">
                    <div className="bh-dots"><i /><i /><i /></div>
                    <div className="bh-url">edtechplatform-mocha.vercel.app/games/result — 100% Session Accuracy</div>
                    <span className="bh-tag">SESSION SUMMARY</span>
                  </div>
                  <div className="bh-screen">
                    <img src="/behance/assets/slides_obj140_1720x741.png" alt="100% Session Accuracy Summary" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            06 — CLOSING (PROCESS TIMELINE + 4 PRINCIPLES + THANK YOU)
            Matches Recording 00:45-00:48
            =================================================================== */}
        <section className="bh-sec-cream" style={{ paddingTop: 24, paddingBottom: 72 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 20, marginBottom: 36 }}>
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                <span className="bh-sec-num-badge">06</span>
                <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.16em' }}>CLOSING</span>
              </div>
              <h2 className="bh-jaya" style={{ fontSize: 'clamp(48px, 6.2vw, 92px)', lineHeight: 0.92 }}>
                From Playful Exploration to Purposeful Revision.
              </h2>
            </div>
          </div>

          {/* 4 Guiding Principles Grid */}
          <div className="bh-grid-4" style={{ marginBottom: 42 }}>
            {[
              { num: '01', title: 'Clarity', desc: 'Subject rooftop icons, explicit board tags, and self-explanatory street game cards.' },
              { num: '02', title: 'Control', desc: '1-click topic jump from the header search and intentional game choice via Saa, Boo, Three!.' },
              { num: '03', title: 'Relevance', desc: 'Class-adaptive session durations (10 / 15 / 20 min) aligned to CBSE and ICSE chapters.' },
              { num: '04', title: 'Continuity', desc: 'Connected powerline towers, Hopscotch stones, and AI Aunty mistake memory.' },
            ].map((p) => (
              <div
                key={p.num}
                style={{
                  background: '#FFFFFF',
                  border: '1.5px solid rgba(0, 74, 172, 0.16)',
                  borderRadius: 24,
                  padding: '26px 24px',
                  boxShadow: '0 14px 36px rgba(0, 42, 108, 0.05)',
                }}
              >
                <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.14em', opacity: 0.7 }}>{p.num}</div>
                <div className="bh-jaya" style={{ fontSize: 38, marginTop: 4, lineHeight: 1 }}>{p.title}</div>
                <p style={{ fontSize: 13.5, lineHeight: 1.5, margin: '10px 0 0', opacity: 0.86 }}>{p.desc}</p>
              </div>
            ))}
          </div>

          {/* Final Rounded Royal Blue Closing Banner (Matches Recording 00:46) */}
          <div
            style={{
              background: 'var(--bh-blue)',
              color: 'var(--bh-cream)',
              borderRadius: 36,
              padding: '56px 56px',
              position: 'relative',
              overflow: 'hidden',
              boxShadow: '0 30px 80px rgba(0, 42, 108, 0.25)',
            }}
          >
            {/* Process Journey Timeline Strip (Matches Recording 00:46) */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(5, 1fr)',
                gap: 12,
                paddingBottom: 36,
                marginBottom: 42,
                borderBottom: '1px solid rgba(255, 249, 214, 0.22)',
                position: 'relative',
              }}
            >
              {[
                { label: '01 • Mental Model', done: true },
                { label: '02 • User Testing (N=5)', done: true },
                { label: '03 • Priority Matrix', done: true },
                { label: '04 • UI Evolution', done: true },
                { label: '05 • Live Street App', active: true },
              ].map((node) => (
                <div key={node.label} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span
                    style={{
                      width: 12,
                      height: 12,
                      borderRadius: '50%',
                      background: 'var(--bh-cream)',
                      boxShadow: node.active ? '0 0 0 6px rgba(255, 249, 214, 0.25)' : 'none',
                      flexShrink: 0,
                    }}
                  />
                  <span style={{ fontSize: 12.5, fontWeight: 700, opacity: node.active ? 1 : 0.82 }}>
                    {node.label}
                  </span>
                </div>
              ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: 32, alignItems: 'center' }}>
              <div>
                <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 16 }}>
                  <span className="bh-pill bh-pill-ghost-cream">FROM: Playful exploration</span>
                  <span>→</span>
                  <span className="bh-pill bh-pill-cream">TO: Purposeful revision</span>
                </div>

                <h2
                  className="bh-jaya"
                  style={{
                    fontSize: 'clamp(64px, 8.5vw, 124px)',
                    lineHeight: 0.9,
                    color: 'var(--bh-cream)',
                    marginBottom: 20,
                  }}
                >
                  Thank You!
                </h2>

                <p style={{ fontSize: 17, lineHeight: 1.5, maxWidth: 500, margin: '0 0 28px', opacity: 0.92 }}>
                  Making revision feel like coming back to the streets — designed and built by <strong>Jia Arun</strong>.
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'center' }}>
                  <a
                    href="https://edtechplatform-mocha.vercel.app"
                    target="_blank"
                    rel="noreferrer"
                    className="bh-pill bh-pill-cream"
                    style={{ padding: '14px 26px', fontSize: 14, textDecoration: 'none' }}
                  >
                    Explore Live Learning Street ↗
                  </a>
                  <span style={{ fontSize: 13, fontWeight: 700, opacity: 0.85 }}>
                    https://edtechplatform-mocha.vercel.app
                  </span>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <img
                  src="/behance/assets/behance_obj358_642x725.png"
                  alt="Learning Street Isometric Neighbourhood"
                  style={{ width: '100%', maxWidth: 420, height: 'auto', display: 'block' }}
                />
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

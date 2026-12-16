"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { SlidersIcon, VolumeOffIcon, VolumeOnIcon } from "@/components/StreetIcons";

interface AudioVolumes {
  ambience: number;
  effects: number;
}

const STORAGE_KEY = "learning-street-audio-vol-v1";

/**
 * STAGE 5 & 6: Top-Bar Ambient Soundscape & Accessible Audio Controls
 * - Lives cleanly in the top header bar.
 * - Never autoplays before explicit user interaction.
 * - Provides separate Street Ambience and Interaction Effects volume sliders in a clean dropdown popover.
 * - Automatically pauses street ambience when leaving /hub or when browser tab is inactive.
 */
export function StreetAudioController() {
  const pathname = usePathname();
  const isStreetHome = pathname === "/hub" || pathname === "/";
  const [soundOn, setSoundOn] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [vol, setVol] = useState<AudioVolumes>({ ambience: 0.55, effects: 0.7 });

  const ctxRef = useRef<AudioContext | null>(null);
  const ambGainRef = useRef<GainNode | null>(null);
  const fxGainRef = useRef<GainNode | null>(null);
  const noiseBufRef = useRef<AudioBuffer | null>(null);
  const soundOnRef = useRef(false);
  const isStreetHomeRef = useRef(isStreetHome);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    isStreetHomeRef.current = isStreetHome;
    if (ambGainRef.current && fxGainRef.current) {
      // Mute continuous street crowd/cowbell ambience on non-street pages while keeping interaction effects available
      ambGainRef.current.gain.value =
        soundOn && isStreetHome ? vol.ambience * 0.75 : 0;
      fxGainRef.current.gain.value = soundOn ? vol.effects : 0;
    }
  }, [isStreetHome, soundOn, vol]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        setVol({
          ambience:
            typeof parsed.ambience === "number" ? parsed.ambience : 0.55,
          effects: typeof parsed.effects === "number" ? parsed.effects : 0.7,
        });
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    soundOnRef.current = soundOn;
    if (ambGainRef.current && fxGainRef.current) {
      ambGainRef.current.gain.value =
        soundOn && isStreetHomeRef.current ? vol.ambience * 0.75 : 0;
      fxGainRef.current.gain.value = soundOn ? vol.effects : 0;
    }
  }, [soundOn, vol]);

  const saveVol = (next: AudioVolumes) => {
    setVol(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const initAudioContext = () => {
    if (ctxRef.current) return ctxRef.current;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    const ctx = new AudioCtx();
    const ambGain = ctx.createGain();
    const fxGain = ctx.createGain();
    ambGain.gain.value = isStreetHomeRef.current ? vol.ambience * 0.75 : 0;
    fxGain.gain.value = vol.effects;
    ambGain.connect(ctx.destination);
    fxGain.connect(ctx.destination);

    const noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const data = noiseBuf.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const murmurBands: [number, number][] = [
      [310, 0.055],
      [720, 0.032],
    ];
    murmurBands.forEach(([freq, gainVal], idx) => {
      const src = ctx.createBufferSource();
      src.buffer = noiseBuf;
      src.loop = true;
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = freq;
      filter.Q.value = 1.3;
      const modGain = ctx.createGain();
      modGain.gain.value = gainVal;

      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = 0.21 + idx * 0.16;
      lfoGain.gain.value = gainVal * 0.75;
      lfo.connect(lfoGain).connect(modGain.gain);
      lfo.start();

      src.connect(filter).connect(modGain).connect(ambGain);
      src.start();
    });

    ctxRef.current = ctx;
    ambGainRef.current = ambGain;
    fxGainRef.current = fxGain;
    noiseBufRef.current = noiseBuf;
    return ctx;
  };

  const playTone = (
    freq: number,
    delaySec: number,
    durSec: number,
    type: OscillatorType,
    peakGain: number,
    dest: "amb" | "fx",
    endFreq?: number
  ) => {
    const ctx = ctxRef.current;
    const target = dest === "amb" ? ambGainRef.current : fxGainRef.current;
    if (!ctx || !target || !soundOnRef.current || ctx.state !== "running")
      return;
    if (dest === "amb" && !isStreetHomeRef.current) return;

    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    const t0 = ctx.currentTime + delaySec;
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (endFreq) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, t0 + durSec);
    }
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(peakGain, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + durSec);
    osc.connect(g).connect(target);
    osc.start(t0);
    osc.stop(t0 + durSec + 0.04);
  };

  const playFilteredNoise = (
    delaySec: number,
    durSec: number,
    freq: number,
    filterType: BiquadFilterType,
    peakGain: number,
    dest: "amb" | "fx"
  ) => {
    const ctx = ctxRef.current;
    const buf = noiseBufRef.current;
    const target = dest === "amb" ? ambGainRef.current : fxGainRef.current;
    if (
      !ctx ||
      !buf ||
      !target ||
      !soundOnRef.current ||
      ctx.state !== "running"
    )
      return;
    if (dest === "amb" && !isStreetHomeRef.current) return;

    const src = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();
    const g = ctx.createGain();
    const t0 = ctx.currentTime + delaySec;

    src.buffer = buf;
    filter.type = filterType;
    filter.frequency.value = freq;
    g.gain.setValueAtTime(peakGain, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + durSec);

    src.connect(filter).connect(g).connect(target);
    src.start(t0, Math.random());
    src.stop(t0 + durSec);
  };

  const playSoundCue = (
    cue:
      | "bird"
      | "cowbell"
      | "bikebell"
      | "leaves"
      | "stone"
      | "hop"
      | "chime"
      | "door"
      | "wave"
  ) => {
    if (!soundOnRef.current || document.hidden) return;
    switch (cue) {
      case "bird": {
        const notes = 2 + Math.floor(Math.random() * 3);
        const baseF = 2400 + Math.random() * 1600;
        for (let i = 0; i < notes; i++) {
          playTone(
            baseF,
            i * 0.14,
            0.1,
            "sine",
            0.045,
            "amb",
            baseF * (1.28 + Math.random() * 0.25)
          );
        }
        break;
      }
      case "cowbell": {
        [587, 845].forEach((f) =>
          playTone(f, 0, 1.25, "triangle", 0.055, "amb")
        );
        break;
      }
      case "bikebell": {
        [0, 0.16, 0.32].forEach((t) =>
          playTone(2050, t, 0.26, "sine", 0.05, "amb")
        );
        break;
      }
      case "leaves": {
        playFilteredNoise(0, 1.5, 4800, "highpass", 0.022, "amb");
        break;
      }
      case "stone": {
        playFilteredNoise(0, 0.075, 680, "lowpass", 0.22, "fx");
        break;
      }
      case "hop": {
        playFilteredNoise(0, 0.055, 420, "lowpass", 0.1, "fx");
        break;
      }
      case "chime": {
        [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) =>
          playTone(f, idx * 0.095, 0.45, "triangle", 0.065, "fx")
        );
        break;
      }
      case "door": {
        playFilteredNoise(0, 0.35, 360, "bandpass", 0.12, "fx");
        playTone(440, 0.05, 0.28, "triangle", 0.07, "fx", 660);
        break;
      }
      case "wave": {
        [659.25, 880].forEach((f, idx) =>
          playTone(f, idx * 0.09, 0.28, "sine", 0.055, "fx")
        );
        break;
      }
    }
  };

  useEffect(() => {
    const scheduleRandom = (
      cue: "bird" | "cowbell" | "leaves" | "bikebell",
      minSec: number,
      maxSec: number
    ) => {
      const tick = () => {
        const delayMs = (minSec + Math.random() * (maxSec - minSec)) * 1000;
        const id = window.setTimeout(() => {
          playSoundCue(cue);
          tick();
        }, delayMs);
        timersRef.current.push(id);
      };
      tick();
    };

    scheduleRandom("bird", 4, 11);
    scheduleRandom("leaves", 8, 19);
    scheduleRandom("cowbell", 16, 36);
    scheduleRandom("bikebell", 20, 32);

    const onAmbientCue = (e: Event) => {
      const detail = (e as CustomEvent<{ cue?: string }>).detail;
      if (
        detail?.cue === "stone" ||
        detail?.cue === "chime" ||
        detail?.cue === "hop" ||
        detail?.cue === "door" ||
        detail?.cue === "wave"
      ) {
        playSoundCue(detail.cue);
      }
    };

    const onVisibility = () => {
      const ctx = ctxRef.current;
      if (!ctx || !soundOnRef.current) return;
      if (document.hidden) {
        ctx.suspend();
      } else {
        ctx.resume();
      }
    };

    window.addEventListener("ls-ambient-cue", onAmbientCue);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
      window.removeEventListener("ls-ambient-cue", onAmbientCue);
      document.removeEventListener("visibilitychange", onVisibility);
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
        ctxRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleToggleSound = () => {
    const ctx = initAudioContext();
    const nextState = !soundOn;
    setSoundOn(nextState);
    if (nextState) {
      ctx.resume();
      setTimeout(() => playSoundCue("bird"), 160);
    } else {
      ctx.suspend();
    }
  };

  return (
    <div
      style={{
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
        gap: 5,
        padding: "3px 5px",
        borderRadius: 999,
        backgroundColor: "#ffffff",
        border: "1.5px solid var(--ls-royal)",
        flexShrink: 0,
      }}
      role="region"
      aria-label="Neighbourhood Ambient Audio Controls"
    >
      <button
        type="button"
        onClick={handleToggleSound}
        aria-pressed={soundOn}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          padding: "5px 11px",
          borderRadius: 999,
          border: "none",
          backgroundColor: soundOn ? "var(--ls-mint)" : "var(--ls-royal)",
          color: soundOn ? "var(--ls-mint-ink)" : "var(--ls-cream)",
          fontSize: 11.5,
          fontWeight: 800,
          cursor: "pointer",
          whiteSpace: "nowrap",
          transition: "all 0.16s ease",
        }}
      >
        <span aria-hidden="true" style={{ display: "inline-flex", alignItems: "center" }}>
          {soundOn ? <VolumeOnIcon size={13} /> : <VolumeOffIcon size={13} />}
        </span>
        <span>{soundOn ? "Street Sound On" : "Sound Off"}</span>
      </button>

      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        title="Adjust street ambience and effects volume"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 5,
          padding: "4px 9px",
          borderRadius: 999,
          border: "1px solid var(--ls-line)",
          backgroundColor: expanded ? "var(--ls-royal-tint)" : "#ffffff",
          color: expanded ? "var(--ls-royal)" : "var(--ls-ink)",
          fontSize: 11,
          fontWeight: 700,
          cursor: "pointer",
          whiteSpace: "nowrap",
        }}
      >
        <span>Mixer</span>
        <SlidersIcon size={12} />
      </button>

      {expanded && (
        <div
          style={{
            position: "absolute",
            top: "calc(100% + 8px)",
            right: 0,
            zIndex: 95,
            backgroundColor: "#ffffff",
            border: "1.5px solid var(--ls-ink)",
            borderRadius: 16,
            boxShadow: "var(--ls-shadow-md)",
            padding: "12px 14px",
            display: "flex",
            flexDirection: "column",
            gap: 10,
            minWidth: 210,
            fontSize: 11.5,
            fontWeight: 700,
            color: "var(--ls-ink)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderBottom: "1px solid var(--ls-line)",
              paddingBottom: 6,
            }}
          >
            <span
              className="ls-eyebrow"
              style={{ fontSize: 10, display: "inline-flex", alignItems: "center", gap: 5 }}
            >
              <SlidersIcon size={11} /> STREET AUDIO MIXER
            </span>
            <button
              type="button"
              onClick={() => setExpanded(false)}
              style={{
                border: "none",
                background: "transparent",
                fontSize: 12,
                fontWeight: 800,
                cursor: "pointer",
              }}
            >
              ✕
            </button>
          </div>

          <label
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 10,
            }}
          >
            <span>Street Ambience</span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={vol.ambience}
              onChange={(e) =>
                saveVol({ ...vol, ambience: Number(e.target.value) })
              }
              aria-label="Street ambience volume"
              style={{ width: 95, accentColor: "var(--ls-ink)" }}
            />
          </label>

          <label
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 10,
            }}
          >
            <span>Sound Effects</span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={vol.effects}
              onChange={(e) =>
                saveVol({ ...vol, effects: Number(e.target.value) })
              }
              aria-label="Interaction effects volume"
              style={{ width: 95, accentColor: "var(--ls-ink)" }}
            />
          </label>
        </div>
      )}
    </div>
  );
}

"use client";

import React, { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * LEARNING STREET — EDITORIAL SCROLL MOTION & SEAMLESS SECTION TRANSITION RUNTIME
 *
 * Zero-dependency, passive, rAF-throttled motion layer:
 *  1. Marks `html.ls-motion-ready` only when reduced-motion is NOT enabled,
 *     ensuring SSR, slow connections, and reduced-motion users never see hidden content.
 *  2. Uses a single shared IntersectionObserver to trigger one-shot entrance reveals
 *     on `[data-ls-reveal]` and automatic editorial landmarks (`.ls-ed-header`,
 *     `.ls-house-spot`, `.ls-game-col`, `.ls-hop-stone-btn`, `.bh-reveal`),
 *     immediately unobserving revealed nodes so animations never replay on micro-scrolls.
 *  3. Updates lightweight scroll CSS custom properties (`--ls-scroll-y`, `--ls-hero-p`,
 *     and per-section `--ls-sec-p` fallback when CSS `animation-timeline: view()` is absent)
 *     inside a single passive `requestAnimationFrame` tick without hijacking native scroll.
 */

const AUTO_REVEAL_SELECTOR = [
  "[data-ls-reveal]",
  ".ls-ed-header",
  ".ls-house-spot",
  ".ls-game-col",
  ".ls-aunty-banner",
  ".ls-hub-footer-grid > div",
  ".bh-sec-blue .bh-jaya",
  ".bh-sec-cream .bh-jaya",
  ".bh-rounded-module-blue",
  ".bh-browser",
].join(", ");

export function ScrollMotionRuntime() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Never activate page-scroll motion inside the locked 100vh interactive game play screen
    const isInteractiveGamePlay =
      Boolean(pathname?.startsWith("/games/")) &&
      !pathname?.startsWith("/games/intro") &&
      !pathname?.startsWith("/games/result");

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    const root = document.documentElement;

    if (reducedMotionQuery.matches || isInteractiveGamePlay) {
      root.classList.remove("ls-motion-ready");
      root.style.setProperty("--ls-scroll-y", "0px");
      root.style.setProperty("--ls-hero-p", "0");
      return;
    }

    root.classList.add("ls-motion-ready");

    // 1. ONE-SHOT INTERSECTION OBSERVER FOR SCROLL-TRIGGERED REVEALS
    const observed = new WeakSet<Element>();
    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
            const el = entry.target as HTMLElement;
            el.setAttribute("data-ls-visible", "true");
            revealObserver.unobserve(el);
          }
        }
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -48px 0px",
      }
    );

    const registerTargets = () => {
      const nodes = document.querySelectorAll<HTMLElement>(AUTO_REVEAL_SELECTOR);
      const vh = window.innerHeight || 800;

      // Track sibling indices per parent for restrained stagger timing
      const parentCounters = new Map<Element, number>();

      nodes.forEach((el) => {
        if (observed.has(el)) return;
        // Skip anything inside .ls-game-viewport (active gameplay canvas)
        if (el.closest(".ls-game-viewport")) return;

        observed.add(el);

        // Assign default reveal kind if using structural class selector
        if (!el.hasAttribute("data-ls-reveal")) {
          if (el.classList.contains("ls-ed-header")) {
            el.setAttribute("data-ls-reveal", "heading");
          } else if (
            el.classList.contains("ls-house-spot") ||
            el.classList.contains("ls-game-col")
          ) {
            el.setAttribute("data-ls-reveal", "card");
          } else if (
            el.classList.contains("bh-rounded-module-blue") ||
            el.classList.contains("bh-browser")
          ) {
            el.setAttribute("data-ls-reveal", "mockup");
          } else {
            el.setAttribute("data-ls-reveal", "rise");
          }
        }

        // Compute restrained stagger index among siblings (max 6 steps)
        if (
          !el.style.getPropertyValue("--ls-stagger") &&
          el.parentElement &&
          (el.classList.contains("ls-house-spot") ||
            el.classList.contains("ls-game-col") ||
            el.hasAttribute("data-ls-stagger-item"))
        ) {
          const count = parentCounters.get(el.parentElement) || 0;
          el.style.setProperty("--ls-stagger", String(Math.min(count, 5)));
          parentCounters.set(el.parentElement, count + 1);
        }

        // Immediately mark elements already in or above the initial viewport visible
        // so above-the-fold content never flickers or waits on scroll.
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 0.93) {
          el.setAttribute("data-ls-visible", "true");
        } else {
          revealObserver.observe(el);
        }
      });
    };

    registerTargets();

    // Watch for dynamically switched tabs / chapters / filtered course cards
    const mutationObserver = new MutationObserver(() => {
      registerTargets();
    });
    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    // 2. PASSIVE rAF SCROLL PROGRESS UPDATER (Hero Parallax, Texture Drift & Section Takeover Fallback)
    const supportsViewTimeline =
      typeof CSS !== "undefined" &&
      typeof CSS.supports === "function" &&
      CSS.supports("animation-timeline", "view()");

    let rafId: number | null = null;

    const updateScrollVariables = () => {
      rafId = null;
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const vh = Math.max(window.innerHeight || 800, 1);

      // Global scroll offset for ultra-subtle background textile drift
      root.style.setProperty("--ls-scroll-y", `${scrollY.toFixed(1)}px`);

      // Normalized hero scroll progress (0 at top -> 1 after scrolling ~95% viewport height)
      const heroP = Math.min(1, Math.max(0, scrollY / (vh * 0.95)));
      root.style.setProperty("--ls-hero-p", heroP.toFixed(4));

      // Per-section scroll progress for layered parallax & browsers without view-timeline
      const trackedSections = document.querySelectorAll<HTMLElement>(
        "[data-ls-scroll-section]"
      );
      trackedSections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        // Skip offscreen sections outside a generous buffer
        if (rect.bottom < -vh * 0.4 || rect.top > vh * 1.4) return;

        // enterProgress: 0 when top is at bottom of viewport -> 1 when top reaches 22% of viewport
        const enterP = Math.min(
          1,
          Math.max(0, (vh - rect.top) / (vh * 0.78))
        );
        // exitProgress: 0 when section starts leaving top -> 1 when bottom leaves top
        const exitP =
          rect.top < 0
            ? Math.min(1, Math.max(0, -rect.top / Math.max(rect.height * 0.75, vh * 0.6)))
            : 0;

        sec.style.setProperty("--ls-enter-p", enterP.toFixed(4));
        sec.style.setProperty("--ls-exit-p", exitP.toFixed(4));

        if (!supportsViewTimeline) {
          sec.setAttribute("data-ls-js-scroll", "true");
        }
      });
    };

    const onScrollOrResize = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScrollVariables);
      }
    };

    updateScrollVariables();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    const onMotionPrefChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        root.classList.remove("ls-motion-ready");
      } else {
        root.classList.add("ls-motion-ready");
        registerTargets();
        onScrollOrResize();
      }
    };
    reducedMotionQuery.addEventListener("change", onMotionPrefChange);

    return () => {
      revealObserver.disconnect();
      mutationObserver.disconnect();
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      reducedMotionQuery.removeEventListener("change", onMotionPrefChange);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [pathname]);

  return null;
}

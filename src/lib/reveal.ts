"use client";

import type { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const num = (v: string | undefined, fallback: number) => {
  const n = Number(v);
  return v !== undefined && Number.isFinite(n) ? n : fallback;
};

/**
 * Fades elements marked `data-reveal` up into place inside `scope`.
 *
 * - `data-reveal="load"` plays on page load; plain `data-reveal` plays once when scrolled into view.
 * - `data-y` start offset in px (default 25), `data-duration` seconds (default 0.7), `data-delay` seconds.
 * - `data-amount` (0–1): how much of the element must be on screen first (default: any of it).
 * - `data-bob`: a gentle endless up-and-down (the hero's scroll arrow).
 *
 * With "reduce motion" turned on, elements only fade, with no movement or delay, and nothing bobs.
 * Until this runs, `html.js [data-reveal]` is hidden by CSS so nothing flashes before it animates.
 */
export function useReveal(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      // The section itself can be a reveal too (the navbar), not just what's inside it.
      const within = (sel: string) => [...(root.matches(sel) ? [root] : []), ...gsap.utils.toArray<HTMLElement>(sel, root)];

      within("[data-reveal]").forEach((el) => {
        const d = el.dataset;
        const from = { autoAlpha: 0, y: reduce ? 0 : num(d.y, 25) };
        const to: gsap.TweenVars = {
          autoAlpha: 1,
          y: 0,
          duration: num(d.duration, 0.7),
          delay: reduce ? 0 : num(d.delay, 0),
          ease: "power2.out",
          clearProps: "transform",
        };
        if (d.reveal !== "load") {
          const amount = num(d.amount, 0);
          to.scrollTrigger = { trigger: el, start: () => `top+=${el.offsetHeight * amount} bottom`, once: true };
        }
        gsap.fromTo(el, from, to);
      });

      if (!reduce) {
        within("[data-bob]").forEach((el) => {
          gsap.to(el, { y: 6, duration: 0.75, ease: "sine.inOut", yoyo: true, repeat: -1 });
        });
      }
    },
    { scope },
  );
}

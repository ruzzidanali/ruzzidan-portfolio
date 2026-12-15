"use client";

import { useRef } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useReveal } from "@/lib/reveal";

export default function Hero() {
  const scope = useRef<HTMLElement>(null);
  useReveal(scope);

  return (
    <section
      ref={scope}
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pb-20 pt-28"
    >
      <div className="mx-auto w-full max-w-5xl text-center">
        {/* Introduction */}
        <p
          className="mb-8 text-[11px] font-medium uppercase tracking-[0.3em] text-[#647C8E] md:text-xs"
          data-reveal="load"
          data-y="20"
          data-duration="0.6"
          data-delay="0.2"
        >
          Full Stack Developer
          <span className="mx-3 text-[#D8D8D2]">/</span>
          Based in Malaysia
        </p>

        {/* Main headline */}
        <h1
          className="display-font text-[clamp(2.8rem,7.5vw,6.8rem)] font-semibold leading-[1.05] tracking-[-0.065em]"
        >
          <span
            className="block text-[#171717]"
            data-reveal="load"
            data-y="20"
            data-duration="0.8"
            data-delay="0.35"
          >
            Turning complex ideas
          </span>

          <span
            className="block text-[#647C8E]"
            data-reveal="load"
            data-y="20"
            data-duration="0.8"
            data-delay="0.5"
          >
            into practical solutions.
          </span>
        </h1>

        {/* Supporting description */}
        <p
          className="mx-auto mt-8 max-w-xl text-sm leading-7 text-[#777777] md:text-base"
          data-reveal="load"
          data-y="20"
          data-delay="0.7"
        >
          I build web applications, backend systems and digital experiences that
          solve real-world problems through thoughtful engineering.
        </p>

        {/* Actions */}
        <div
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          data-reveal="load"
          data-y="20"
          data-delay="0.9"
        >
          <a
            href="#work"
            className="group flex items-center gap-3 bg-[#171717] px-7 py-4 text-xs font-medium text-white! transition-[color,background-color,border-color,translate,scale] duration-300 hover:bg-[#647C8E] motion-safe:hover:-translate-y-[3px] motion-safe:active:scale-[0.97]"
          >
            <span className="text-white!">Explore my work</span>

            <ArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>

          <a
            href="#contact"
            className="flex items-center gap-2 border border-[#D8D8D2] px-7 py-4 text-xs font-medium text-[#171717] transition-[color,background-color,border-color,translate,scale] duration-300 hover:border-[#647C8E] hover:text-[#647C8E] motion-safe:hover:-translate-y-[3px] motion-safe:active:scale-[0.97]"
          >
            Get in touch
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#work"
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 text-[#777777] transition-colors hover:text-[#647C8E]"
        aria-label="Scroll to selected work"
        data-reveal="load"
        data-y="0"
        data-duration="0.8"
        data-delay="1.3"
      >
        <span className="text-[9px] uppercase tracking-[0.25em]">
          Scroll to explore
        </span>

        <span
          data-bob
        >
          <ArrowDown size={16} />
        </span>
      </a>
    </section>
  );
}

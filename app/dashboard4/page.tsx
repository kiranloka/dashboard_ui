"use client";

import React, { useEffect } from "react";
import {
  HeroBackgroundGlow,
  Navbar,
  HeroHeadline,
  SprintButton,
  ScrollIndicator,
} from "@/components/sprint-hero-components";

export default function SprintHeroPage() {
  // Apply the sprint theme class to the body
  useEffect(() => {
    document.body.classList.add("sprint-theme");
    return () => {
      document.body.classList.remove("sprint-theme");
    };
  }, []);

  return (
    <main className="relative min-h-screen w-full bg-sprint-background text-sprint-text-primary overflow-hidden flex flex-col items-center justify-center sprint-theme">
      {/* Background Image Wrapper */}
      <div className="absolute inset-0 z-0">
        <img
          src="/dashboard4.png"
          alt="Background"
          className="w-full h-full object-cover opacity-60 mix-blend-lighten"
        />
        <div className="absolute inset-0 bg-linear-to-b from-black/60 via-transparent to-black/60" />
        <div className="absolute inset-0 bg-noise pointer-events-none" />
      </div>

      {/* Navigation */}
      <Navbar />

      {/* Hero Content - Centered container, Right aligned text */}
      <div className="relative z-10 container max-w-5xl px-6 md:px-8 flex flex-col items-end text-right">
        {/* Label and Vertical line reference from image */}
        <div className="flex items-center gap-4 mb-12 opacity-80 uppercase text-[10px] tracking-[0.3em] font-medium text-sprint-text-muted justify-end">
          <span>AI AUTOMATION AGENCY</span>
          <div className="w-px h-4 bg-sprint-border" />
        </div>

        <HeroHeadline>
          We automate leads
          <br />
          and sales for brands.
        </HeroHeadline>

        <div className="max-w-2xl mt-8 flex flex-col items-end">
          <div className="flex items-start gap-4 text-right justify-end">
            <p className="text-sm md:text-base text-sprint-text-muted leading-relaxed font-light tracking-wide uppercase max-w-md">
              ACROSS AI SYSTEMS, LEAD <br className="hidden md:block" />
              GENERATION, AND INTELLIGENT <br className="hidden md:block" />
              SALES AUTOMATION.
            </p>
            <div className="flex flex-col gap-1 opacity-40 text-[10px] font-mono mt-1">
              <span>]</span>
              <span className="h-8" />
              <span>[</span>
            </div>
          </div>
        </div>
      </div>

      {/* Experimental side indicators from reference */}
      <div className="fixed left-6 top-1/2 -translate-y-1/2 flex flex-col gap-8 opacity-20 pointer-events-none hidden lg:flex">
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className={`w-[2px] h-[2px] rounded-full bg-white ${i === 5 ? "w-1 h-1" : ""}`}
          />
        ))}
      </div>
      <div className="fixed right-6 top-1/2 -translate-y-1/2 flex flex-col gap-8 opacity-20 pointer-events-none hidden lg:flex">
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className={`w-[2px] h-[2px] rounded-full bg-white ${i === 7 ? "scale-150" : ""}`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <ScrollIndicator />
    </main>
  );
}

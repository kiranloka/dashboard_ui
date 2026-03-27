"use client";

import Image from "next/image";
import { ReactNode } from "react";

interface ViewportFrameProps {
  children: ReactNode;
  imageSrc: string;
  className?: string;
}

export function ViewportFrame({
  children,
  imageSrc,
  className = "",
}: ViewportFrameProps) {
  return (
    <div
      className={`relative w-[94vw] h-[92vh] max-w-[1440px] mx-auto rounded-[40px] md:rounded-[64px] lg:rounded-[80px] overflow-hidden border-12 md:border-20 lg:border-24 border-space-surface shadow-[0_20px_60px_rgba(0,0,0,0.5)] animate-viewport ${className}`}
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src={imageSrc}
          alt="Space Architecture Viewport"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-linear-to-b from-black/25 to-black/45" />
      </div>

      {/* Sci-Fi UI Overlays */}
      <div className="absolute inset-0 z-10 pointer-events-none p-8 md:p-12 border border-white/5 rounded-[inherit]">
        {/* Left Brackets */}
        <div className="absolute left-6 top-1/4 bottom-1/4 w-px bg-white/10">
          <div className="absolute top-0 left-0 w-2 h-px bg-white/40" />
          <div className="absolute bottom-0 left-0 w-2 h-px bg-white/40" />
        </div>

        {/* Right Coordinates */}
        <div
          className="absolute right-8 top-1/2 -translate-y-1/2 text-[10px] md:text-[12px] font-mono text-white/30 space-y-4 vertical-text rotate-180"
          style={{ writingMode: "vertical-rl" }}
        >
          <span className="tracking-widest">SEC_04 // VIEW_089</span>
          <span className="tracking-widest">LAT_89.21.03</span>
        </div>

        {/* Bottom Left Scroll Indicator */}
        <div className="absolute left-10 md:left-14 bottom-10 md:bottom-14 flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-space-primary animate-pulse-slow" />
            <span className="text-[10px] md:text-[12px] font-medium tracking-widest text-white/60 uppercase">
              Scroll to experience
            </span>
          </div>
        </div>

        {/* Corner Accents */}
        <div className="absolute top-8 left-8 w-4 h-4 border-t border-l border-white/20" />
        <div className="absolute top-8 right-8 w-4 h-4 border-t border-r border-white/20" />
        <div className="absolute bottom-8 right-8 w-4 h-4 border-b border-r border-white/20" />
      </div>

      {/* Content Area */}
      <div className="relative z-20 h-full flex flex-col">{children}</div>
    </div>
  );
}

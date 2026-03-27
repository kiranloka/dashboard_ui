"use client";

import Link from "next/link";

const NAV_ITEMS = ["ARE", "INDUSTRIES", "INSIGHTS", "MANIFESTO"];

export function NavbarSpace() {
  return (
    <nav className="flex items-center justify-between w-full px-8 md:px-12 py-8 z-50">
      <div className="flex items-center gap-2">
        <Link
          href="/"
          className="text-white font-medium tracking-[0.2em] text-sm md:text-base"
        >
          SPACE ARCHITECTS
        </Link>
      </div>

      <div className="hidden md:flex items-center gap-12">
        {NAV_ITEMS.map((item) => (
          <Link
            key={item}
            href={`#${item.toLowerCase()}`}
            className="text-white/70 hover:text-white transition-opacity duration-150 text-[11px] font-medium tracking-[0.16em] uppercase"
          >
            {item}
          </Link>
        ))}
      </div>

      <div className="flex items-center gap-4 text-white/40 text-[10px] tracking-widest font-mono">
        <span className="hidden sm:inline">40.7128° N, 74.0060° W</span>
      </div>
    </nav>
  );
}

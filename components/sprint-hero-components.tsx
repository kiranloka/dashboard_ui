"use client";

import React from "react";
import { Menu, ArrowDown } from "lucide-react";

export const HeroBackgroundGlow = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute top-[20%] -left-[10%] w-[60%] h-[60%] rounded-full bg-sprint-primary opacity-20 blur-[120px] animate-float" />
      <div className="absolute bottom-[10%] -right-[5%] w-[50%] h-[50%] rounded-full bg-sprint-glow opacity-30 blur-[120px] animate-float-delayed" />
      <div className="absolute top-[40%] left-[30%] w-[40%] h-[40%] rounded-full bg-sprint-secondary opacity-10 blur-[100px] animate-pulse-slow" />
      <div className="absolute inset-0 bg-noise pointer-events-none" />
    </div>
  );
};

export const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-8 md:px-10 lg:px-16">
      <div className="flex items-center gap-2">
        <span className="text-xl font-semibold tracking-tighter text-sprint-text-primary">
          SPRINT{" "}
          <span className="text-sprint-text-muted font-normal ml-2 opacity-50 uppercase text-xs tracking-widest">
            AI
          </span>
        </span>
      </div>
      <div className="flex items-center gap-4 text-sprint-text-primary">
        <button className="text-[10px] tracking-[0.2em] font-medium opacity-80 hover:opacity-100 transition-opacity uppercase">
          Menu
        </button>
        <div className="h-4 w-px bg-sprint-border opacity-50" />
        <Menu className="w-5 h-5 opacity-80 hover:opacity-100 cursor-pointer transition-opacity" />
      </div>
    </nav>
  );
};

export const SprintButton = ({
  children,
  variant = "primary",
}: {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
}) => {
  if (variant === "primary") {
    return (
      <button className="px-8 py-3 rounded-full bg-linear-to-r from-sprint-primary to-sprint-glow text-white font-medium hover:scale-105 transition-transform shadow-[0_10px_30px_rgba(233,78,63,0.3)]">
        {children}
      </button>
    );
  }
  return (
    <button className="px-8 py-3 rounded-full border border-sprint-border bg-transparent text-sprint-text-primary font-medium hover:bg-sprint-surface hover:scale-105 transition-all">
      {children}
    </button>
  );
};

export const HeroHeadline = ({ children }: { children: React.ReactNode }) => {
  return (
    <h1 className="text-4xl md:text-3xl lg:text-7xl font-medium tracking-tight text-sprint-text-primary leading-[1.1] animate-fade-in mb-6">
      {children}
    </h1>
  );
};

export const ScrollIndicator = () => {
  return (
    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-50 animate-bounce">
      <ArrowDown className="w-5 h-5 text-sprint-text-primary" />
    </div>
  );
};

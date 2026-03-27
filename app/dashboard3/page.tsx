"use client";

import { ViewportFrame } from "@/components/viewport-frame";
import { NavbarSpace } from "@/components/navbar-space";

export default function SpaceArchitectsPage() {
  return (
    <main className="min-h-screen bg-space-background flex items-center justify-center p-4 md:p-8 font-sans antialiased text-white selection:bg-space-primary selection:text-white">
      <div className="w-full flex items-center justify-center">
        <ViewportFrame imageSrc="/dashboard3.png">
          <NavbarSpace />

          <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
            <div className="max-w-[800px] mb-8 animate-fade-in">
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-light leading-[1.1] tracking-tight text-white mb-6">
                Enable Strategic
                <br />
                Advantage through Space
                <br />
                Architecture
              </h1>
              <p className="text-space-text-muted text-sm md:text-base lg:text-lg max-w-[500px] mx-auto font-normal tracking-wide opacity-80">
                Designing immersive orbital habitats and surface settlements for
                the next era of human expansion.
              </p>
            </div>
          </div>

          {/* Bottom Right Coordinator Marking */}
          <div className="absolute right-12 bottom-12 z-30 hidden lg:block opacity-20">
            <div className="flex flex-col items-end gap-1 font-mono text-[10px] tracking-widest">
              <span>SYSTEM STATUS: STABLE</span>
              <span>SYNC: OSCILLATOR_B</span>
            </div>
          </div>
        </ViewportFrame>
      </div>
    </main>
  );
}

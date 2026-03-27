"use client";

import { motion } from "motion/react";
import type {
  AnchorHTMLAttributes,
  HTMLAttributes,
  CSSProperties,
} from "react";
import { Box, Github, Layers } from "lucide-react";

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  variant?: "default" | "ghost";
  size?: "sm" | "lg";
};

function Button({
  href,
  className,
  children,
  variant = "default",
  size = "lg",
  ...props
}: ButtonProps) {
  return (
    <a
      href={href}
      className={cx(
        "inline-flex items-center justify-center gap-2 rounded-xl border text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F5F7]",
        size === "lg" ? "h-11 px-5" : "h-9 px-4 text-[13px]",
        variant === "default"
          ? "border-[#3B3BFF] bg-[#3B3BFF] text-white hover:bg-[#1F1FE0]"
          : "border-[#E5E7EB] bg-white text-[#0F172A] hover:bg-[#EEF2FF]",
        className,
      )}
      {...props}
    >
      {children}
    </a>
  );
}

function Card({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cx(
        "rounded-xl border border-[#E5E7EB] bg-white p-10 shadow-sm",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

function Separator({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      role="separator"
      aria-orientation="horizontal"
      className={cx("h-px w-full bg-[#E5E7EB]", className)}
      {...props}
    />
  );
}

type CubeDemoProps = {
  size?: number;
  color?: string;
  rotation?: number;
};

type FaceName = "top" | "left" | "right";

type CubeCell = {
  x: number;
  y: number;
  z: number;
};

function shiftHexColor(hex: string, amount: number) {
  const normalized = hex.replace("#", "");
  if (normalized.length !== 6) {
    return hex;
  }

  const next = [0, 2, 4]
    .map((index) => {
      const channel = parseInt(normalized.slice(index, index + 2), 16);
      const adjusted = Math.max(0, Math.min(255, channel + amount));
      return adjusted.toString(16).padStart(2, "0");
    })
    .join("");

  return `#${next}`;
}

function isBlueFace(face: FaceName, cell: CubeCell) {
  if (face === "top") {
    return (cell.x + cell.y) % 2 === 0;
  }

  if (face === "left") {
    return (cell.x + cell.z) % 2 === 1;
  }

  return (cell.y + cell.z) % 2 === 0;
}

function CubeUnit({
  edge,
  stroke,
  topFill,
  leftFill,
  rightFill,
}: {
  edge: number;
  stroke: string;
  topFill?: string;
  leftFill?: string;
  rightFill?: string;
}) {
  const width = edge * 2;
  const height = edge * 2;
  const topPoints = `${edge},0 ${edge * 2},${edge / 2} ${edge},${edge} 0,${edge / 2}`;
  const leftPoints = `0,${edge / 2} ${edge},${edge} ${edge},${height} 0,${edge * 1.5}`;
  const rightPoints = `${edge * 2},${edge / 2} ${edge * 2},${edge * 1.5} ${edge},${height} ${edge},${edge}`;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-full w-full overflow-visible"
      aria-hidden="true"
    >
      {topFill ? (
        <polygon
          points={topPoints}
          fill={topFill}
          stroke={stroke}
          strokeWidth="2"
          strokeLinejoin="miter"
        />
      ) : null}
      {leftFill ? (
        <polygon
          points={leftPoints}
          fill={leftFill}
          stroke={stroke}
          strokeWidth="2"
          strokeLinejoin="miter"
        />
      ) : null}
      {rightFill ? (
        <polygon
          points={rightPoints}
          fill={rightFill}
          stroke={stroke}
          strokeWidth="2"
          strokeLinejoin="miter"
        />
      ) : null}
    </svg>
  );
}

function CubeDemo({
  size = 520,
  color = "#3B3BFF",
  rotation = 0,
}: CubeDemoProps) {
  const outerSize = Math.max(340, size);
  const dimension = 3;
  const unit = outerSize / 9.6;
  const stroke = shiftHexColor(color, -10);
  const topInset = shiftHexColor(color, 42);
  const rightInset = color;
  const leftInset = shiftHexColor(color, -28);
  const cells: CubeCell[] = [];

  for (let x = 0; x < dimension; x += 1) {
    for (let y = 0; y < dimension; y += 1) {
      for (let z = 0; z < dimension; z += 1) {
        if (x === dimension - 1 || y === dimension - 1 || z === dimension - 1) {
          cells.push({ x, y, z });
        }
      }
    }
  }

  const sortedCells = [...cells].sort(
    (a, b) => a.x + a.y + a.z - (b.x + b.y + b.z) || a.z - b.z,
  );
  const cubeStyle = {
    width: outerSize,
    height: outerSize * 0.9,
    transformOrigin: "50% 50%",
  } satisfies CSSProperties;

  return (
    <motion.div
      className="group relative flex items-center justify-center"
      style={cubeStyle}
      animate={{ rotateZ: rotation }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="absolute inset-6 rounded-full bg-[radial-gradient(circle,rgba(79,70,229,0.16),transparent_68%)] blur-3xl" />
      <div className="absolute bottom-4 h-8 w-56 rounded-full bg-[#3B3BFF]/12 blur-xl" />

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: [0, -4, 0] }}
        transition={{
          opacity: { duration: 0.5, ease: "easeOut" },
          scale: { duration: 0.6, ease: "easeOut" },
          y: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.7 },
        }}
        aria-label="3x3 isometric rubiks cube demo"
        role="img"
        className="relative w-full transition-transform duration-300 ease-out group-hover:-translate-y-1 group-hover:scale-[1.02]"
        style={{ height: outerSize * 0.9 }}
      >
        {sortedCells.map((cell, index) => {
          const left = outerSize / 2 + (cell.x - cell.y) * unit - unit;
          const top =
            outerSize * 0.12 +
            ((cell.x + cell.y) * unit) / 2 +
            (dimension - 1 - cell.z) * unit;
          const topFill =
            cell.z === dimension - 1
              ? isBlueFace("top", cell)
                ? topInset
                : "#FFFFFF"
              : undefined;
          const leftFill =
            cell.y === dimension - 1
              ? isBlueFace("left", cell)
                ? leftInset
                : "#FFFFFF"
              : undefined;
          const rightFill =
            cell.x === dimension - 1
              ? isBlueFace("right", cell)
                ? rightInset
                : "#FFFFFF"
              : undefined;
          return (
            <motion.div
              key={`${cell.x}-${cell.y}-${cell.z}`}
              initial={{ opacity: 0, y: 20, scale: 0.82 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.42,
                ease: [0.16, 1, 0.3, 1],
                delay: 0.08 + index * 0.018,
              }}
              className="absolute"
              style={{
                left,
                top,
                width: unit * 2,
                height: unit * 2,
              }}
            >
              <CubeUnit
                edge={unit}
                stroke={stroke}
                topFill={topFill}
                leftFill={leftFill}
                rightFill={rightFill}
              />
            </motion.div>
          );
        })}

        {[
          { left: "50%", top: "6%" },
          { left: "22%", top: "34%" },
          { left: "78%", top: "34%" },
          { left: "34%", top: "84%" },
          { left: "66%", top: "84%" },
        ].map((node, index) => (
          <motion.div
            key={`${node.left}-${node.top}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.42 }}
            transition={{ duration: 0.45, delay: 0.7 + index * 0.08 }}
            className="pointer-events-none absolute"
            style={node}
          >
            <div className="relative h-8 w-8">
              <div className="absolute left-1/2 top-0 h-6 w-px -translate-x-1/2 bg-[#3B3BFF]/40" />
              <div className="absolute left-1/2 top-6 h-2.5 w-2.5 -translate-x-1/2 rounded-full border border-[#3B3BFF]/50 bg-white" />
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}

export default function Dashboard6Page() {
  return (
    <div className="min-h-screen bg-[#F5F5F7] font-[family-name:var(--font-jakarta)] text-[#0F172A]">
      <div className="relative isolate overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(79,70,229,0.12),transparent_32%),linear-gradient(to_bottom,rgba(255,255,255,0.7),rgba(245,245,247,0.92))]" />
        <div className="pointer-events-none absolute inset-0 opacity-50 [background-image:linear-gradient(rgba(229,231,235,0.7)_1px,transparent_1px),linear-gradient(90deg,rgba(229,231,235,0.7)_1px,transparent_1px)] [background-size:72px_72px]" />

        <header className="sticky top-0 z-20 border-b border-[#E5E7EB]/90 bg-[#F5F5F7]/85 backdrop-blur-xl">
          <nav className="mx-auto flex w-full max-w-[1200px] items-center justify-between px-6 py-4 md:px-10">
            <a
              href="#prototype"
              className="inline-flex items-center gap-3 rounded-lg text-sm font-semibold tracking-[0.08em] text-[#0F172A] uppercase transition-colors hover:text-[#3B3BFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F5F7]"
            >
              <Box className="h-4 w-4 text-[#3B3BFF]" />
              Cube Lab
            </a>

            <div className="flex items-center gap-2 sm:gap-3">
              <a
                href="#foundation"
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#475569] transition-colors hover:text-[#3B3BFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F5F7]"
              >
                Docs
              </a>
              <a
                href="#prototype"
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#475569] transition-colors hover:text-[#3B3BFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F5F7]"
              >
                Examples
              </a>
              <Button
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                size="sm"
              >
                <Github className="h-4 w-4" />
                GitHub
              </Button>
            </div>
          </nav>
        </header>

        <main>
          <section className="flex min-h-[calc(100vh-73px)] items-center px-6 py-24 md:px-10">
            <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center justify-center text-center">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#D6DAF5] bg-white/80 px-4 py-2 text-[13px] text-[#475569] shadow-sm backdrop-blur-sm">
                <Layers className="h-4 w-4 text-[#3B3BFF]" />
                Modular geometry system
              </div>

              <h1 className="max-w-4xl text-[40px] font-bold tracking-[-0.04em] text-[#0F172A] sm:text-[48px]">
                Isometric Cube Prototype
              </h1>
              <p className="mt-4 max-w-2xl text-base font-normal leading-7 text-[#64748B]">
                A foundation for cube-based transitions, modular cube
                animations, and a clean single-cube reveal.
              </p>

              <Card
                id="prototype"
                className="mt-12 flex w-full max-w-[760px] flex-col items-center justify-center gap-6 overflow-hidden bg-white/92 px-4 py-8 sm:p-10"
              >
                <CubeDemo size={520} color="#3B3BFF" rotation={0} />

                <div className="flex w-full max-w-[420px] flex-col items-center gap-4">
                  <Separator />
                  <div className="grid w-full gap-3 text-center sm:grid-cols-3">
                    <div>
                      <p className="text-[13px] font-medium uppercase tracking-[0.16em] text-[#94A3B8]">
                        Cube
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[#0F172A]">
                        Single 3 x 3 build
                      </p>
                    </div>
                    <div>
                      <p className="text-[13px] font-medium uppercase tracking-[0.16em] text-[#94A3B8]">
                        Motion
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[#0F172A]">
                        Staggered render reveal
                      </p>
                    </div>
                    <div>
                      <p className="text-[13px] font-medium uppercase tracking-[0.16em] text-[#94A3B8]">
                        Style
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[#0F172A]">
                        Blue-white isometric faces
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </section>
        </main>

        <footer id="foundation" className="px-6 pb-10 md:px-10">
          <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-center gap-4 text-center">
            <Separator className="max-w-[1200px]" />
            <p className="text-[13px] font-normal text-[#94A3B8]">
              Built with React + shadcn/ui
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}

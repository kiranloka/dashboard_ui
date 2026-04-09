"use client";
import { useEffect, useRef, useState } from "react";

/* ─── Isometric SVG Illustrations ─────────────────────────────────── */

function VaultIllustration() {
  return (
    <svg viewBox="0 0 260 220" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
      {/* Shadow */}
      <ellipse cx="130" cy="200" rx="70" ry="10" fill="#00000010" />

      {/* Outer vault body - front face */}
      <rect x="55" y="48" width="150" height="148" rx="6" fill="#e8e5de" stroke="#b8b4aa" strokeWidth="1.2" />

      {/* Corner bolt blocks - TL */}
      <rect x="44" y="37" width="28" height="28" rx="3" fill="#dedad2" stroke="#b0aca2" strokeWidth="1" />
      <rect x="50" y="43" width="16" height="16" rx="2" fill="#d0ccc4" stroke="#a8a49a" strokeWidth="0.8" />
      {/* TR */}
      <rect x="188" y="37" width="28" height="28" rx="3" fill="#dedad2" stroke="#b0aca2" strokeWidth="1" />
      <rect x="194" y="43" width="16" height="16" rx="2" fill="#d0ccc4" stroke="#a8a49a" strokeWidth="0.8" />
      {/* BL */}
      <rect x="44" y="155" width="28" height="28" rx="3" fill="#dedad2" stroke="#b0aca2" strokeWidth="1" />
      <rect x="50" y="161" width="16" height="16" rx="2" fill="#d0ccc4" stroke="#a8a49a" strokeWidth="0.8" />
      {/* BR */}
      <rect x="188" y="155" width="28" height="28" rx="3" fill="#dedad2" stroke="#b0aca2" strokeWidth="1" />
      <rect x="194" y="161" width="16" height="16" rx="2" fill="#d0ccc4" stroke="#a8a49a" strokeWidth="0.8" />

      {/* Top center bolt */}
      <rect x="116" y="37" width="28" height="20" rx="3" fill="#dedad2" stroke="#b0aca2" strokeWidth="1" />
      {/* Bottom center bolt */}
      <rect x="116" y="163" width="28" height="20" rx="3" fill="#dedad2" stroke="#b0aca2" strokeWidth="1" />
      {/* Left center bolt */}
      <rect x="44" y="100" width="20" height="22" rx="3" fill="#dedad2" stroke="#b0aca2" strokeWidth="1" />
      {/* Right center bolt */}
      <rect x="196" y="100" width="20" height="22" rx="3" fill="#dedad2" stroke="#b0aca2" strokeWidth="1" />

      {/* Vault door ring outer */}
      <circle cx="130" cy="122" r="56" fill="#e0dcd4" stroke="#b8b4aa" strokeWidth="1.2" />
      {/* Vault door ring middle */}
      <circle cx="130" cy="122" r="44" fill="#dedad2" stroke="#aca8a0" strokeWidth="1" />
      {/* Vault door inner panel */}
      <circle cx="130" cy="122" r="34" fill="#d8d4cc" stroke="#a8a49a" strokeWidth="0.8" />

      {/* Spoke lines */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => {
        const rad = (deg * Math.PI) / 180;
        return (
          <line
            key={i}
            x1={130 + Math.cos(rad) * 34}
            y1={122 + Math.sin(rad) * 34}
            x2={130 + Math.cos(rad) * 44}
            y2={122 + Math.sin(rad) * 44}
            stroke="#a8a49a"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        );
      })}

      {/* Center hub */}
      <circle cx="130" cy="122" r="18" fill="#d0ccc4" stroke="#a0a098" strokeWidth="1" />
      <circle cx="130" cy="122" r="10" fill="#c8c4bc" stroke="#989490" strokeWidth="0.8" />
      {/* Keyhole */}
      <circle cx="130" cy="119" r="4" fill="#908c84" />
      <rect x="128.5" y="122" width="3" height="6" rx="1" fill="#908c84" />

      {/* Handle */}
      <rect x="162" y="115" width="14" height="14" rx="7" fill="#d0ccc4" stroke="#a8a49a" strokeWidth="0.9" />
      <rect x="165" y="118" width="8" height="8" rx="4" fill="#c4c0b8" />
    </svg>
  );
}

function StakingIllustration() {
  return (
    <svg viewBox="0 0 280 220" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
      <ellipse cx="140" cy="206" rx="80" ry="7" fill="#00000008" />

      {/* ── BASE PLATFORM ── */}
      <polygon points="15,186 265,186 265,196 15,196" fill="#d4d0c8" stroke="#b0aca2" strokeWidth="0.8" />
      <polygon points="15,186 265,186 245,172 35,172" fill="#e0ddd6" stroke="#c0bcb4" strokeWidth="0.8" />

      {/* ── GRID LINES (subtle) ── */}
      <line x1="25" y1="155" x2="255" y2="155" stroke="#d8d4cc" strokeWidth="0.5" strokeDasharray="2,3" />
      <line x1="25" y1="130" x2="255" y2="130" stroke="#d8d4cc" strokeWidth="0.5" strokeDasharray="2,3" />
      <line x1="25" y1="105" x2="255" y2="105" stroke="#d8d4cc" strokeWidth="0.5" strokeDasharray="2,3" />
      <line x1="25" y1="80" x2="255" y2="80" stroke="#d8d4cc" strokeWidth="0.5" strokeDasharray="2,3" />

      {/* ── GRAPH TOWERS (3D ISOMETRIC BARS) ── */}
      {/* Tower 1 - short (h:30, cx:42) */}
      <polygon points="30,168 42,174 42,144 30,138" fill="#c8c4bc" stroke="#a8a49a" strokeWidth="1" />
      <polygon points="42,174 54,168 54,138 42,144" fill="#d8d4cc" stroke="#b8b4aa" strokeWidth="1" />
      <polygon points="30,138 42,144 54,138 42,132" fill="#e8e4de" stroke="#c8c4bc" strokeWidth="1" />

      {/* Tower 2 (h:50, cx:82) */}
      <polygon points="70,168 82,174 82,124 70,118" fill="#c4c0b8" stroke="#a4a09a" strokeWidth="1" />
      <polygon points="82,174 94,168 94,118 82,124" fill="#d4d0c8" stroke="#b4b0a8" strokeWidth="1" />
      <polygon points="70,118 82,124 94,118 82,112" fill="#e4e0d8" stroke="#c4c0b8" strokeWidth="1" />

      {/* Tower 3 - medium-tall (h:70, cx:122) */}
      <polygon points="110,168 122,174 122,104 110,98" fill="#c0bcb4" stroke="#a0a098" strokeWidth="1" />
      <polygon points="122,174 134,168 134,98 122,104" fill="#d0ccc4" stroke="#b0aca2" strokeWidth="1" />
      <polygon points="110,98 122,104 134,98 122,92" fill="#e0ddd6" stroke="#c0bcb4" strokeWidth="1" />

      {/* Tower 4 - tallest (h:95, cx:162) */}
      <polygon points="150,168 162,174 162,79 150,73" fill="#b8b4ac" stroke="#989490" strokeWidth="1" />
      <polygon points="162,174 174,168 174,73 162,79" fill="#ccc8c0" stroke="#aca8a0" strokeWidth="1" />
      <polygon points="150,73 162,79 174,73 162,67" fill="#ddd9d2" stroke="#bcb8b0" strokeWidth="1" />

      {/* Tower 5 - medium (h:55, cx:202) */}
      <polygon points="190,168 202,174 202,119 190,113" fill="#c4c0b8" stroke="#a4a09a" strokeWidth="1" />
      <polygon points="202,174 214,168 214,113 202,119" fill="#d4d0c8" stroke="#b4b0a8" strokeWidth="1" />
      <polygon points="190,113 202,119 214,113 202,107" fill="#e4e0d8" stroke="#c4c0b8" strokeWidth="1" />

      {/* Tower 6 - short (h:35, cx:242) */}
      <polygon points="230,168 242,174 242,139 230,133" fill="#c8c4bc" stroke="#a8a49a" strokeWidth="1" />
      <polygon points="242,174 254,168 254,133 242,139" fill="#d8d4cc" stroke="#b8b4aa" strokeWidth="1" />
      <polygon points="230,133 242,139 254,133 242,127" fill="#e8e4de" stroke="#c8c4bc" strokeWidth="1" />

      {/* ── TREND LINE ── */}
      <polyline points="42,144 82,124 122,104 162,79 202,119 242,139" stroke="#6667AB" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.6" />

      {/* ── DATA POINTS ── */}
      <circle cx="42" cy="144" r="3.5" fill="#6667AB" opacity="0.8" />
      <circle cx="82" cy="124" r="3.5" fill="#6667AB" opacity="0.8" />
      <circle cx="122" cy="104" r="3.5" fill="#6667AB" opacity="0.8" />
      <circle cx="162" cy="79" r="3.5" fill="#6667AB" opacity="0.8" />
      <circle cx="202" cy="119" r="3.5" fill="#6667AB" opacity="0.8" />
      <circle cx="242" cy="139" r="3.5" fill="#6667AB" opacity="0.8" />
    </svg>
  );
}

function GovernanceIllustration() {
  return (
    <svg viewBox="0 0 280 220" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
      <ellipse cx="140" cy="206" rx="80" ry="7" fill="#00000008" />

      {/* ── BASE PLATFORM ── */}
      <polygon points="20,186 260,186 260,196 20,196" fill="#d4d0c8" stroke="#b0aca2" strokeWidth="0.8" />
      <polygon points="20,186 260,186 240,172 40,172" fill="#e0ddd6" stroke="#c0bcb4" strokeWidth="0.8" />

      {/* ── CENTRAL GOVERNANCE PILLAR (3D cubes) ── */}
      {/* Bottom cube (largest) */}
      <polygon points="105,178 125,188 125,168 105,158" fill="#c8c4bc" stroke="#a8a49a" strokeWidth="1" />
      <polygon points="125,188 145,178 145,158 125,168" fill="#d8d4cc" stroke="#b8b4aa" strokeWidth="1" />
      <polygon points="105,158 125,168 145,158 125,148" fill="#e8e4de" stroke="#c8c4bc" strokeWidth="1" />

      {/* Middle cube */}
      <polygon points="108,152 125,160 125,140 108,132" fill="#c4c0b8" stroke="#a4a09a" strokeWidth="1" />
      <polygon points="125,160 142,152 142,132 125,140" fill="#d4d0c8" stroke="#b4b0a8" strokeWidth="1" />
      <polygon points="108,132 125,140 142,132 125,124" fill="#e4e0d8" stroke="#c4c0b8" strokeWidth="1" />

      {/* Top cube with checkmark */}
      <polygon points="112,128 125,134 125,118 112,112" fill="#c0bcb4" stroke="#a0a098" strokeWidth="1" />
      <polygon points="125,134 138,128 138,112 125,118" fill="#d0ccc4" stroke="#b0aca2" strokeWidth="1" />
      <polygon points="112,112 125,118 138,112 125,106" fill="#e0ddd6" stroke="#c0bcb4" strokeWidth="1" />
      {/* Checkmark on top cube */}
      <polyline points="118,118 122,122 130,114" stroke="#8a8880" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />

      {/* ── VOTING NODES (left side) ── */}
      {/* Node L1 - top left */}
      <circle cx="50" cy="100" r="16" fill="#e8e4de" stroke="#b8b4aa" strokeWidth="1" />
      <circle cx="50" cy="100" r="12" fill="#f0ece4" />
      <polyline points="44,98 48,103 57,94" stroke="#8a8880" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />

      {/* Node L2 - bottom left */}
      <circle cx="40" cy="155" r="14" fill="#e4e0d8" stroke="#b4b0a8" strokeWidth="1" />
      <circle cx="40" cy="155" r="10" fill="#ece8e0" />
      <circle cx="40" cy="155" r="4" fill="#c8c4bc" />

      {/* Node L3 - mid left */}
      <circle cx="65" cy="130" r="12" fill="#e0ddd6" stroke="#b0aca2" strokeWidth="1" />
      <circle cx="65" cy="130" r="8" fill="#e8e4de" />
      <circle cx="65" cy="130" r="3" fill="#c4c0b8" />

      {/* ── VOTING NODES (right side) ── */}
      {/* Node R1 - top right */}
      <circle cx="230" cy="100" r="16" fill="#e8e4de" stroke="#b8b4aa" strokeWidth="1" />
      <circle cx="230" cy="100" r="12" fill="#f0ece4" />
      <polyline points="224,98 228,103 237,94" stroke="#8a8880" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />

      {/* Node R2 - bottom right */}
      <circle cx="240" cy="155" r="14" fill="#e4e0d8" stroke="#b4b0a8" strokeWidth="1" />
      <circle cx="240" cy="155" r="10" fill="#ece8e0" />
      <circle cx="240" cy="155" r="4" fill="#c8c4bc" />

      {/* Node R3 - mid right */}
      <circle cx="215" cy="130" r="12" fill="#e0ddd6" stroke="#b0aca2" strokeWidth="1" />
      <circle cx="215" cy="130" r="8" fill="#e8e4de" />
      <circle cx="215" cy="130" r="3" fill="#c4c0b8" />

      {/* ── CONNECTOR LINES ── */}
      <line x1="66" y1="100" x2="112" y2="112" stroke="#c0bcb4" strokeWidth="0.8" strokeDasharray="3,3" />
      <line x1="54" y1="155" x2="105" y2="158" stroke="#c0bcb4" strokeWidth="0.8" strokeDasharray="3,3" />
      <line x1="77" y1="130" x2="108" y2="132" stroke="#c0bcb4" strokeWidth="0.8" strokeDasharray="3,3" />
      <line x1="214" y1="100" x2="138" y2="112" stroke="#c0bcb4" strokeWidth="0.8" strokeDasharray="3,3" />
      <line x1="226" y1="155" x2="145" y2="158" stroke="#c0bcb4" strokeWidth="0.8" strokeDasharray="3,3" />
      <line x1="203" y1="130" x2="142" y2="132" stroke="#c0bcb4" strokeWidth="0.8" strokeDasharray="3,3" />

      {/* ── CONNECTION DOTS ── */}
      <circle cx="112" cy="112" r="3" fill="#c8c4bc" stroke="#a8a49a" strokeWidth="0.7" />
      <circle cx="105" cy="158" r="3" fill="#c8c4bc" stroke="#a8a49a" strokeWidth="0.7" />
      <circle cx="108" cy="132" r="3" fill="#c8c4bc" stroke="#a8a49a" strokeWidth="0.7" />
      <circle cx="138" cy="112" r="3" fill="#c8c4bc" stroke="#a8a49a" strokeWidth="0.7" />
      <circle cx="145" cy="158" r="3" fill="#c8c4bc" stroke="#a8a49a" strokeWidth="0.7" />
      <circle cx="142" cy="132" r="3" fill="#c8c4bc" stroke="#a8a49a" strokeWidth="0.7" />
    </svg>
  );
}

/* ─── Card Component ───────────────────────────────────────────────── */

interface FeatureCardProps {
  illustration: React.ComponentType;
  title: string;
  description: string;
  index: number;
}

function FeatureCard({ illustration: Illus, title, description, index }: FeatureCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const illusRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const card = cardRef.current;
    const illus = illusRef.current;
    if (!card || !illus) return;

    const handleMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);
      card.style.transform = `perspective(800px) rotateX(${-dy * 4}deg) rotateY(${dx * 4}deg) translateY(-6px)`;
      illus.style.transform = `translate(${dx * 5}px, ${dy * 3}px)`;
    };

    const handleLeave = () => {
      card.style.transform = "";
      illus.style.transform = "";
    };

    card.addEventListener("mousemove", handleMove);
    card.addEventListener("mouseleave", handleLeave);
    return () => {
      card.removeEventListener("mousemove", handleMove);
      card.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  return (
    <div
      ref={cardRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "#f7f5f0",
        border: "1px solid #dedad2",
        borderRadius: "20px",
        padding: "36px 32px 32px",
        display: "flex",
        flexDirection: "column",
        cursor: "default",
        transition: "transform 0.5s cubic-bezier(.22,1,.36,1), box-shadow 0.5s cubic-bezier(.22,1,.36,1), border-color 0.3s",
        boxShadow: hovered
          ? "0 20px 60px rgba(0,0,0,0.10), 0 4px 20px rgba(0,0,0,0.06)"
          : "0 2px 8px rgba(0,0,0,0.04)",
        borderColor: hovered ? "#c8c4bc" : "#dedad2",
        transformStyle: "preserve-3d",
        animationName: "cardEntrance",
        animationDuration: "0.7s",
        animationDelay: `${index * 0.12}s`,
        animationFillMode: "both",
        animationTimingFunction: "cubic-bezier(.22,1,.36,1)",
      }}
    >
      {/* Illustration area */}
      <div
        ref={illusRef}
        style={{
          width: "100%",
          height: "200px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "transform 0.4s cubic-bezier(.22,1,.36,1)",
          animation: `float${index} 5s ease-in-out infinite`,
          animationDelay: `${index * 0.7}s`,
          marginBottom: "8px",
        }}
      >
        <Illus />
      </div>

      {/* Text content */}
      <div style={{ marginTop: "auto" }}>
        <h3
          style={{
            fontSize: "22px",
            fontWeight: "400",
            color: "#1a1916",
            lineHeight: "1.3",
            letterSpacing: "-0.02em",
            marginBottom: "12px",
            fontFamily: "'Georgia', 'Times New Roman', serif",
          }}
        >
          {title}
        </h3>
        <p
          style={{
            fontSize: "13.5px",
            color: "#7a7870",
            lineHeight: "1.7",
            fontFamily: "'Georgia', 'Times New Roman', serif",
            fontWeight: "400",
            margin: 0,
          }}
        >
          {description}
        </p>
      </div>
    </div>
  );
}

/* ─── Main Section ─────────────────────────────────────────────────── */

interface CardData {
  illustration: React.ComponentType;
  title: string;
  description: string;
}

const cards: CardData[] = [
  {
    illustration: VaultIllustration,
    title: "Institutional-Grade Security",
    description:
      "Multi-layered MPC wallet infrastructure with hardware-enforced key sharding and cold storage vaults.",
  },
  {
    illustration: StakingIllustration,
    title: "Optimized Staking & Yield",
    description:
      "Access diversified, high-yield opportunities across decentralized protocols and liquid staking derivatives.",
  },
  {
    illustration: GovernanceIllustration,
    title: "On-Chain Governance",
    description:
      "Participate in protocol decisions, vote on proposals, and shape the future of the decentralized ecosystem.",
  },
];

export default function Web3FeatureCards() {
  return (
    <>
      <style>{`
        @keyframes cardEntrance {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes float0 {
          0%,100% { transform: translateY(0px); }
          50%      { transform: translateY(-7px); }
        }
        @keyframes float1 {
          0%,100% { transform: translateY(-3px); }
          50%      { transform: translateY(5px); }
        }
        @keyframes float2 {
          0%,100% { transform: translateY(0px); }
          50%      { transform: translateY(-6px); }
        }
        * { box-sizing: border-box; margin: 0; padding: 0; }
      `}</style>

      <div
        style={{
          background: "#f0ece4",
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "60px 32px",
          fontFamily: "'Georgia', serif",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "16px",
            maxWidth: "980px",
            width: "100%",
          }}
        >
          {cards.map((card, i) => (
            <FeatureCard key={i} index={i} {...card} />
          ))}
        </div>
      </div>
    </>
  );
}

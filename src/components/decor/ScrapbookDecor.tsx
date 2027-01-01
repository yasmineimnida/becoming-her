"use client";

import React, { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { TapeStyle } from "@/types/vision";

/**
 * Hand-crafted couture satin ribbon bow with soft silk sheen & delicate tails.
 */
export function SatinBow({
  className = "w-14 h-10",
  animated = false,
  color = "#F3C6D3",
  accent = "#C98F9F",
}: {
  className?: string;
  animated?: boolean;
  color?: string;
  accent?: string;
}) {
  const reduced = useReducedMotion();

  const svg = (
    <svg
      viewBox="0 0 120 82"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full drop-shadow-[0_3px_6px_rgba(80,60,60,0.14)]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="bowSilkL" x1="12" y1="10" x2="58" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF6F9" />
          <stop offset="38%" stopColor={color} />
          <stop offset="100%" stopColor={accent} />
        </linearGradient>
        <linearGradient id="bowSilkR" x1="108" y1="10" x2="62" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF6F9" />
          <stop offset="38%" stopColor={color} />
          <stop offset="100%" stopColor={accent} />
        </linearGradient>
        <linearGradient id="bowTail" x1="60" y1="36" x2="60" y2="80" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={accent} />
          <stop offset="45%" stopColor={color} />
          <stop offset="100%" stopColor="#FBE7EE" />
        </linearGradient>
      </defs>
      {/* Left ribbon tail */}
      <path
        d="M55 37 C46 50, 34 64, 24 76 L34 73 L39 79 C46 66, 53 53, 59 41 Z"
        fill="url(#bowTail)"
        stroke={accent}
        strokeOpacity="0.45"
        strokeWidth="0.9"
      />
      {/* Right ribbon tail */}
      <path
        d="M65 37 C74 50, 86 64, 96 76 L86 73 L81 79 C74 66, 67 53, 61 41 Z"
        fill="url(#bowTail)"
        stroke={accent}
        strokeOpacity="0.45"
        strokeWidth="0.9"
      />
      {/* Left satin loop */}
      <path
        d="M57 32 C44 10, 14 7, 11 26 C8 43, 36 47, 56 36 Z"
        fill="url(#bowSilkL)"
        stroke={accent}
        strokeOpacity="0.5"
        strokeWidth="1"
      />
      {/* Left inner fold shadow */}
      <path
        d="M53 33 C42 22, 26 21, 22 29 C28 36, 43 37, 54 35 Z"
        fill={accent}
        fillOpacity="0.22"
      />
      {/* Right satin loop */}
      <path
        d="M63 32 C76 10, 106 7, 109 26 C112 43, 84 47, 64 36 Z"
        fill="url(#bowSilkR)"
        stroke={accent}
        strokeOpacity="0.5"
        strokeWidth="1"
      />
      {/* Right inner fold shadow */}
      <path
        d="M67 33 C78 22, 94 21, 98 29 C92 36, 77 37, 66 35 Z"
        fill={accent}
        fillOpacity="0.22"
      />
      {/* Center silk knot */}
      <rect
        x="52"
        y="26"
        width="16"
        height="15"
        rx="7.5"
        fill="url(#bowSilkL)"
        stroke={accent}
        strokeOpacity="0.55"
        strokeWidth="1"
      />
      {/* Subtle pearl highlight */}
      <ellipse cx="58" cy="31" rx="3.2" ry="1.6" fill="#FFFEFC" fillOpacity="0.65" />
    </svg>
  );

  if (!animated || reduced) {
    return <div className={className}>{svg}</div>;
  }

  return (
    <motion.div
      className={className}
      animate={{
        rotate: [-2.5, 2.5, -2.5],
        y: [0, -3.5, 0],
      }}
      transition={{
        duration: 5.8,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      {svg}
    </motion.div>
  );
}

/**
 * Translucent patterned scrapbook washi tape strip.
 */
export function WashiTape({
  style = "blush",
  className = "",
  rotate = -2,
}: {
  style?: TapeStyle;
  className?: string;
  rotate?: number;
}) {
  if (style === "none") return null;

  const styleMap: Record<Exclude<TapeStyle, "none">, string> = {
    blush: "washi-blush",
    champagne: "washi-champagne",
    rose: "washi-rose",
    gingham: "washi-gingham",
  };

  return (
    <div
      aria-hidden="true"
      style={{ transform: `rotate(${rotate}deg)` }}
      className={`pointer-events-none h-6 w-24 shadow-[0_1px_2px_rgba(80,60,60,0.08)] backdrop-blur-[1px] ${styleMap[style]} ${className}`}
    />
  );
}

/**
 * Delicate pressed botanical rose / baby's breath sprig tucked beside photos.
 */
export function PressedFlower({
  className = "w-14 h-16",
  variant = "rose",
}: {
  className?: string;
  variant?: "rose" | "sprig";
}) {
  if (variant === "sprig") {
    return (
      <svg
        viewBox="0 0 64 90"
        fill="none"
        className={`${className} pointer-events-none`}
        aria-hidden="true"
      >
        <path
          d="M32 84 C31 64, 34 40, 29 14"
          stroke="#9B897E"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path d="M32 62 C21 56, 15 48, 12 41" stroke="#9B897E" strokeWidth="1" strokeLinecap="round" />
        <path d="M31 46 C41 40, 48 33, 52 25" stroke="#9B897E" strokeWidth="1" strokeLinecap="round" />
        <path d="M30 30 C22 25, 17 20, 14 14" stroke="#9B897E" strokeWidth="0.9" strokeLinecap="round" />
        <circle cx="29" cy="12" r="4.5" fill="#F8DCE3" stroke="#C98F9F" strokeWidth="0.8" />
        <circle cx="12" cy="40" r="4" fill="#FCEEF2" stroke="#C98F9F" strokeWidth="0.8" />
        <circle cx="52" cy="24" r="4.2" fill="#F8DCE3" stroke="#C98F9F" strokeWidth="0.8" />
        <circle cx="14" cy="14" r="3.2" fill="#FFF9F5" stroke="#C98F9F" strokeWidth="0.8" />
        <circle cx="42" cy="52" r="3.3" fill="#EAD8C0" fillOpacity="0.8" stroke="#C98F9F" strokeWidth="0.7" />
        <ellipse cx="23" cy="68" rx="6" ry="2.5" transform="rotate(-24 23 68)" fill="#D8DEC9" fillOpacity="0.7" />
        <ellipse cx="40" cy="60" rx="5.5" ry="2.3" transform="rotate(22 40 60)" fill="#D8DEC9" fillOpacity="0.7" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 76 76"
      fill="none"
      className={`${className} pointer-events-none`}
      aria-hidden="true"
    >
      <ellipse cx="26" cy="52" rx="11" ry="5" transform="rotate(-32 26 52)" fill="#D8DFCA" fillOpacity="0.72" />
      <ellipse cx="52" cy="48" rx="10" ry="4.5" transform="rotate(28 52 48)" fill="#D8DFCA" fillOpacity="0.65" />
      <circle cx="38" cy="36" r="15" fill="#F8DCE3" fillOpacity="0.92" />
      <circle cx="33" cy="31" r="10" fill="#FCEEF2" fillOpacity="0.88" />
      <circle cx="43" cy="33" r="9.5" fill="#F4CAD6" fillOpacity="0.82" />
      <circle cx="38" cy="40" r="8.5" fill="#E8B2C2" fillOpacity="0.7" />
      <path
        d="M35 35 C37 32, 41 33, 40 37 C39 40, 34 40, 33 36 C32 32, 37 28, 42 30"
        stroke="#C98F9F"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      <path d="M38 51 C37 60, 35 67, 32 73" stroke="#9D8B80" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Embossed dusty-rose wax seal for love-letter notes.
 */
export function WaxSeal({
  className = "w-9 h-9",
  symbol = "♡",
}: {
  className?: string;
  symbol?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`inline-flex items-center justify-center rounded-full bg-gradient-to-br from-[#DFA7B7] via-[#C98F9F] to-[#AA6F80] text-[#FFF9F5] shadow-[0_3px_8px_rgba(80,60,60,0.22),inset_0_1px_2px_rgba(255,254,252,0.5)] ring-2 ring-[#C98F9F]/35 ${className}`}
    >
      <span className="text-[13px] leading-none drop-shadow-[0_1px_1px_rgba(80,60,60,0.25)]">
        {symbol}
      </span>
    </div>
  );
}

/**
 * Crisp 4-point editorial sparkle star.
 */
export function TinySparkle({
  className = "w-4 h-4",
  color = "#C98F9F",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 2 C12.6 8.2, 15.8 11.4, 22 12 C15.8 12.6, 12.6 15.8, 12 22 C11.4 15.8, 8.2 12.6, 2 12 C8.2 11.4, 11.4 8.2, 12 2 Z"
        fill={color}
      />
    </svg>
  );
}

const SPARKLE_POSITIONS = [
  { top: "8%", left: "6%", size: "w-3.5 h-3.5", delay: 0, dur: 5.2, color: "#C98F9F" },
  { top: "18%", left: "89%", size: "w-4 h-4", delay: 1.1, dur: 6.4, color: "#DFBA99" },
  { top: "36%", left: "4%", size: "w-2.5 h-2.5", delay: 2.0, dur: 5.8, color: "#E7B4C4" },
  { top: "52%", left: "94%", size: "w-3 h-3", delay: 0.7, dur: 6.1, color: "#C98F9F" },
  { top: "74%", left: "9%", size: "w-3.5 h-3.5", delay: 1.7, dur: 5.4, color: "#EAD8C0" },
  { top: "82%", left: "85%", size: "w-2.5 h-2.5", delay: 2.4, dur: 6.8, color: "#D7A2B1" },
  { top: "12%", left: "46%", size: "w-2.5 h-2.5", delay: 1.4, dur: 5.9, color: "#DFBA99" },
];

/**
 * Tactile 3D couture pushpin / thumbtack pinned straight into the corkboard.
 */
export function PushPin({
  variant = "pearl",
  className = "",
  size = "md",
}: {
  variant?: "pearl" | "blush" | "rose-gold" | "champagne";
  className?: string;
  size?: "sm" | "md";
}) {
  const palette = {
    pearl: {
      top: "#FFFEFC",
      mid: "#F5ECE8",
      rim: "#C8A99E",
      shadow: "rgba(56, 36, 26, 0.36)",
    },
    blush: {
      top: "#FFEFF4",
      mid: "#F1B9C9",
      rim: "#B97A8D",
      shadow: "rgba(56, 36, 26, 0.36)",
    },
    "rose-gold": {
      top: "#F9E2D8",
      mid: "#D9A49A",
      rim: "#A6726A",
      shadow: "rgba(56, 36, 26, 0.38)",
    },
    champagne: {
      top: "#FFF9F0",
      mid: "#E4CBAF",
      rim: "#B39272",
      shadow: "rgba(56, 36, 26, 0.35)",
    },
  }[variant];

  const dim = size === "sm" ? "w-5 h-5" : "w-6 h-6";

  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none inline-block ${dim} ${className}`}
    >
      <svg viewBox="0 0 32 32" fill="none" className="w-full h-full overflow-visible">
        {/* Realistic angled pin shadow cast onto the paper & cork */}
        <ellipse cx="19" cy="21" rx="7.5" ry="5.5" fill={palette.shadow} />
        <line
          x1="15.5"
          y1="15"
          x2="19.5"
          y2="21.5"
          stroke="rgba(56, 36, 26, 0.45)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Metallic collar */}
        <circle cx="15" cy="14" r="8.2" fill={palette.rim} />
        {/* Glossy dome head */}
        <circle cx="14.5" cy="13.2" r="7.2" fill={palette.mid} />
        {/* Soft specular highlight */}
        <ellipse
          cx="12.2"
          cy="10.6"
          rx="3.2"
          ry="2.2"
          transform="rotate(-24 12.2 10.6)"
          fill={palette.top}
          fillOpacity="0.92"
        />
        <circle cx="16.5" cy="15.2" r="1.2" fill={palette.top} fillOpacity="0.35" />
      </svg>
    </span>
  );
}

/**
 * Delicate brass wall nail + champagne silk hanging cord above the corkboard frame.
 */
export function WallHanger() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto flex flex-col items-center -mb-2 sm:-mb-2.5 z-0 pointer-events-none select-none"
    >
      {/* Brass wall mounting nail */}
      <div className="relative z-20 h-3.5 w-3.5 rounded-full bg-gradient-to-br from-[#FAF0E4] via-[#D8B49B] to-[#9E785F] shadow-[0_3px_6px_rgba(68,45,36,0.35)] ring-2 ring-[#FFF9F5]/75" />
      {/* V-shaped silk hanging ribbon cord */}
      <svg
        viewBox="0 0 260 44"
        fill="none"
        className="w-48 sm:w-64 h-9 sm:h-11 -mt-1.5 overflow-visible"
      >
        <path
          d="M130 3 L24 44"
          stroke="#C9A88E"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M130 3 L236 44"
          stroke="#C9A88E"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M130 3 L24 44"
          stroke="#FFF9F5"
          strokeOpacity="0.45"
          strokeWidth="0.9"
          strokeDasharray="3 4"
        />
        <path
          d="M130 3 L236 44"
          stroke="#FFF9F5"
          strokeOpacity="0.45"
          strokeWidth="0.9"
          strokeDasharray="3 4"
        />
      </svg>
    </div>
  );
}

/**
 * Subtle antique rose-gold corner accent bracket for the corkboard wooden frame.
 */
export function FrameCornerAccent({
  position,
}: {
  position: "tl" | "tr" | "bl" | "br";
}) {
  const posClass = {
    tl: "top-1.5 left-1.5",
    tr: "top-1.5 right-1.5 rotate-90",
    br: "bottom-1.5 right-1.5 rotate-180",
    bl: "bottom-1.5 left-1.5 -rotate-90",
  }[position];

  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute ${posClass} w-5 h-5 sm:w-6 sm:h-6 opacity-75`}
    >
      <path
        d="M3 25 V8 C3 5.2 5.2 3 8 3 H25"
        stroke="#B68B78"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="8.5" cy="8.5" r="1.8" fill="#D9B29E" stroke="#9A715F" strokeWidth="0.7" />
    </svg>
  );
}

/**
 * Subtle floating sparkles in the hero & ambient canvas (respects reduced motion).
 */
export function FloatingSparkles({ className = "" }: { className?: string }) {
  const reduced = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {SPARKLE_POSITIONS.map((sp, i) =>
        reduced ? (
          <div
            key={i}
            style={{ top: sp.top, left: sp.left }}
            className="absolute opacity-45"
          >
            <TinySparkle className={sp.size} color={sp.color} />
          </div>
        ) : (
          <motion.div
            key={i}
            style={{ top: sp.top, left: sp.left }}
            className="absolute"
            animate={{
              opacity: [0.22, 0.78, 0.22],
              scale: [0.85, 1.18, 0.85],
              y: [0, -8, 0],
            }}
            transition={{
              duration: sp.dur,
              delay: sp.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <TinySparkle className={sp.size} color={sp.color} />
          </motion.div>
        )
      )}
    </div>
  );
}

/**
 * Tasteful blush, dusty-rose, pearl & champagne confetti celebration when achieving a goal.
 */
export function ConfettiCelebration({
  triggerKey,
}: {
  triggerKey: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!triggerKey || reduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const palette = ["#F8DCE3", "#C98F9F", "#EAD8C0", "#FCEEF2", "#E3A7B8", "#D9B98E"];
    const originX = w > 768 ? w - 220 : w / 2;
    const originY = Math.min(h * 0.35, 300);

    const particles = Array.from({ length: 68 }, () => {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.9;
      const speed = 4 + Math.random() * 7.5;
      return {
        x: originX + (Math.random() - 0.5) * 80,
        y: originY + (Math.random() - 0.5) * 30,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.5,
        size: 5 + Math.random() * 6,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.16,
        color: palette[Math.floor(Math.random() * palette.length)],
        shape: Math.random() > 0.65 ? "heart" : Math.random() > 0.45 ? "ribbon" : "circle",
        alpha: 1,
      };
    });

    let rafId = 0;
    let frame = 0;

    const drawHeart = (size: number) => {
      const s = size * 0.55;
      ctx.beginPath();
      ctx.moveTo(0, s * 0.4);
      ctx.bezierCurveTo(-s, -s * 0.5, -s * 1.2, s * 0.7, 0, s * 1.4);
      ctx.bezierCurveTo(s * 1.2, s * 0.7, s, -s * 0.5, 0, s * 0.4);
      ctx.fill();
    };

    const tick = () => {
      frame++;
      ctx.clearRect(0, 0, w, h);
      let alive = false;
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.16;
        p.vx *= 0.992;
        p.rot += p.vrot;
        if (frame > 55) p.alpha -= 0.018;
        if (p.alpha <= 0) continue;
        alive = true;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        if (p.shape === "heart") {
          drawHeart(p.size);
        } else if (p.shape === "ribbon") {
          ctx.fillRect(-p.size * 0.7, -p.size * 0.28, p.size * 1.4, p.size * 0.56);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.42, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      if (alive && frame < 150) {
        rafId = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, w, h);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [triggerKey, reduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100]"
    />
  );
}

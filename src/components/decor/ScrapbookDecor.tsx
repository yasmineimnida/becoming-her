"use client";

import React, { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { TapeStyle } from "@/types/vision";

/**
 * Whimsical hand-drawn denim-blue 5-petal daisy doodle (inspired by buttercream daisy stationery).
 */
export function BlueDaisy({
  className = "w-10 h-10",
  variant = 0,
  color = "#4E6FA8",
}: {
  className?: string;
  variant?: 0 | 1 | 2;
  color?: string;
}) {
  if (variant === 1) {
    return (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        className={`pointer-events-none ${className}`}
        aria-hidden="true"
      >
        <g
          stroke={color}
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M31 27 C25 13, 36 9, 34 26" />
          <path d="M36 29 C49 20, 55 30, 38 34" />
          <path d="M36 36 C46 49, 36 55, 31 39" />
          <path d="M29 36 C17 48, 10 38, 26 32" />
          <path d="M27 29 C13 22, 18 11, 30 26" />
        </g>
        <circle cx="32" cy="32" r="2.6" fill={color} />
      </svg>
    );
  }

  if (variant === 2) {
    return (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        className={`pointer-events-none ${className}`}
        aria-hidden="true"
      >
        <g
          stroke={color}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M32 26 C28 11, 39 12, 34 27" />
          <path d="M37 30 C52 24, 52 36, 37 34" />
          <path d="M34 37 C43 52, 31 54, 30 38" />
          <path d="M27 35 C13 43, 12 31, 27 31" />
          <path d="M28 28 C17 17, 25 10, 31 26" />
        </g>
        <circle cx="32" cy="32" r="2.4" fill={color} />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={`pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <g
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M31 26 C24 10, 39 8, 35 26" />
        <path d="M37 29 C53 20, 56 33, 38 35" />
        <path d="M35 37 C45 53, 32 57, 30 39" />
        <path d="M27 36 C12 46, 8 34, 26 31" />
        <path d="M27 28 C12 20, 19 9, 30 26" />
      </g>
      <circle cx="32" cy="32" r="2.8" fill={color} />
    </svg>
  );
}

/**
 * Glossy die-cut 4-point blush-pink sparkle sticker with crisp white sticker outline.
 */
export function DieCutSparkle({
  className = "w-8 h-8",
  fill = "#E8A2BC",
}: {
  className?: string;
  fill?: string;
}) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className={`pointer-events-none sticker-shadow ${className}`}
      aria-hidden="true"
    >
      <path
        d="M20 3 C21.8 14.5, 25.5 18.2, 37 20 C25.5 21.8, 21.8 25.5, 20 37 C18.2 25.5, 14.5 21.8, 3 20 C14.5 18.2, 18.2 14.5, 20 3 Z"
        fill="#FFFEFC"
        stroke="#FFFEFC"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path
        d="M20 7.5 C21.3 15.6, 24.4 18.7, 32.5 20 C24.4 21.3, 21.3 24.4, 20 32.5 C18.7 24.4, 15.6 21.3, 7.5 20 C15.6 18.7, 18.7 15.6, 20 7.5 Z"
        fill={fill}
      />
      <circle cx="20" cy="20" r="2.2" fill="#FFF7FA" fillOpacity="0.85" />
    </svg>
  );
}

/**
 * Retro white-bordered oval quote sticker ("i don't know failures", "consistency > perfection").
 */
export function OvalQuoteSticker({
  line1,
  line2,
  className = "",
  rotate = -4,
}: {
  line1: string;
  line2?: string;
  className?: string;
  rotate?: number;
}) {
  return (
    <div
      aria-hidden="true"
      style={{ transform: `rotate(${rotate}deg)` }}
      className={`pointer-events-none inline-flex flex-col items-center justify-center rounded-full bg-[#DCE4D5] border-[3px] border-[#FFFEFC] px-4 py-2 text-center sticker-shadow ${className}`}
    >
      <span className="font-serif italic text-[11px] sm:text-xs leading-tight text-[#4A6898] font-medium">
        {line1}
      </span>
      {line2 && (
        <span className="font-serif italic text-[11px] sm:text-xs leading-tight text-[#4A6898] font-medium">
          {line2}
        </span>
      )}
    </div>
  );
}

/**
 * Playful locker-inspired magnetic poetry word tiles in alternating denim-blue & buttercream white.
 */
export function MagneticWords({
  words,
  className = "",
}: {
  words: string[];
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none flex flex-wrap gap-1 ${className}`}
    >
      {words.map((word, idx) => {
        const isBlue = idx % 2 === 0;
        return (
          <span
            key={`${word}-${idx}`}
            style={{ transform: `rotate(${idx % 2 === 0 ? -1.4 : 1.3}deg)` }}
            className={`inline-block px-2 py-0.5 text-[10px] sm:text-[11px] font-semibold tracking-[0.09em] uppercase shadow-[0_2px_4px_rgba(38,58,90,0.22)] ${
              isBlue
                ? "bg-[#4A6B9B] text-[#FFFDF5] border border-[#3B5782]"
                : "bg-[#FFFDF5] text-[#2F4B78] border border-[#C8D7EA]"
            }`}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
}

/**
 * Hand-crafted couture satin ribbon bow (in powder blush / cornflower accent).
 */
export function SatinBow({
  className = "w-14 h-10",
  animated = false,
  color = "#FAD3E0",
  accent = "#C8859F",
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
      className="w-full h-full drop-shadow-[0_3px_6px_rgba(45,62,92,0.16)]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="bowSilkL" x1="12" y1="10" x2="58" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF7FA" />
          <stop offset="38%" stopColor={color} />
          <stop offset="100%" stopColor={accent} />
        </linearGradient>
        <linearGradient id="bowSilkR" x1="108" y1="10" x2="62" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF7FA" />
          <stop offset="38%" stopColor={color} />
          <stop offset="100%" stopColor={accent} />
        </linearGradient>
        <linearGradient id="bowTail" x1="60" y1="36" x2="60" y2="80" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={accent} />
          <stop offset="45%" stopColor={color} />
          <stop offset="100%" stopColor="#FCE7EF" />
        </linearGradient>
      </defs>
      <path
        d="M55 37 C46 50, 34 64, 24 76 L34 73 L39 79 C46 66, 53 53, 59 41 Z"
        fill="url(#bowTail)"
        stroke={accent}
        strokeOpacity="0.45"
        strokeWidth="0.9"
      />
      <path
        d="M65 37 C74 50, 86 64, 96 76 L86 73 L81 79 C74 66, 67 53, 61 41 Z"
        fill="url(#bowTail)"
        stroke={accent}
        strokeOpacity="0.45"
        strokeWidth="0.9"
      />
      <path
        d="M57 32 C44 10, 14 7, 11 26 C8 43, 36 47, 56 36 Z"
        fill="url(#bowSilkL)"
        stroke={accent}
        strokeOpacity="0.5"
        strokeWidth="1"
      />
      <path
        d="M53 33 C42 22, 26 21, 22 29 C28 36, 43 37, 54 35 Z"
        fill={accent}
        fillOpacity="0.22"
      />
      <path
        d="M63 32 C76 10, 106 7, 109 26 C112 43, 84 47, 64 36 Z"
        fill="url(#bowSilkR)"
        stroke={accent}
        strokeOpacity="0.5"
        strokeWidth="1"
      />
      <path
        d="M67 33 C78 22, 94 21, 98 29 C92 36, 77 37, 66 35 Z"
        fill={accent}
        fillOpacity="0.22"
      />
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
      <ellipse cx="58" cy="31" rx="3.2" ry="1.6" fill="#FFFEFC" fillOpacity="0.7" />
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
      className={`pointer-events-none h-6 w-24 shadow-[0_1px_2px_rgba(45,62,92,0.12)] backdrop-blur-[1px] ${styleMap[style]} ${className}`}
    />
  );
}

/**
 * Hand-drawn blue botanical daisy sprig tucked behind photos.
 */
export function PressedFlower({
  className = "w-14 h-16",
  variant = "rose",
}: {
  className?: string;
  variant?: "rose" | "sprig";
}) {
  if (variant === "sprig") {
    return <BlueDaisy variant={1} className={className} color="#5476AF" />;
  }
  return <BlueDaisy variant={0} className={className} color="#4E6FA8" />;
}

/**
 * Embossed cornflower-blue / dusty-blush wax seal for notes.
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
      className={`inline-flex items-center justify-center rounded-full bg-gradient-to-br from-[#89ADD4] via-[#668EBC] to-[#4A6FA0] text-[#FFFDF5] shadow-[0_3px_8px_rgba(45,62,92,0.28),inset_0_1px_2px_rgba(255,254,252,0.5)] ring-2 ring-[#FFFDF5]/80 ${className}`}
    >
      <span className="text-[13px] leading-none drop-shadow-[0_1px_1px_rgba(32,52,84,0.3)]">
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
  color = "#E69CB5",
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

/**
 * Tactile 3D couture pushpin in buttercream pearl, blush pink, cornflower blue, and periwinkle.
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
      top: "#FFFDF5",
      mid: "#FBF3DA",
      rim: "#C8B894",
      shadow: "rgba(38, 56, 86, 0.34)",
    },
    blush: {
      top: "#FFF2F7",
      mid: "#F5C2D4",
      rim: "#C97E9A",
      shadow: "rgba(38, 56, 86, 0.34)",
    },
    "rose-gold": {
      top: "#E6F0FB",
      mid: "#7FA5CE",
      rim: "#4B6F9E",
      shadow: "rgba(38, 56, 86, 0.36)",
    },
    champagne: {
      top: "#EEF5FD",
      mid: "#A4C2E2",
      rim: "#6589B5",
      shadow: "rgba(38, 56, 86, 0.34)",
    },
  }[variant];

  const dim = size === "sm" ? "w-5 h-5" : "w-6 h-6";

  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none inline-block ${dim} ${className}`}
    >
      <svg viewBox="0 0 32 32" fill="none" className="w-full h-full overflow-visible">
        <ellipse cx="19" cy="21" rx="7.5" ry="5.5" fill={palette.shadow} />
        <line
          x1="15.5"
          y1="15"
          x2="19.5"
          y2="21.5"
          stroke="rgba(38, 56, 86, 0.44)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="15" cy="14" r="8.2" fill={palette.rim} />
        <circle cx="14.5" cy="13.2" r="7.2" fill={palette.mid} />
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
 * Delicate pearl wall nail + buttercream ribbon hanging cord above the corkboard frame.
 */
export function WallHanger() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto flex flex-col items-center -mb-2 sm:-mb-2.5 z-0 pointer-events-none select-none"
    >
      <div className="relative z-20 h-3.5 w-3.5 rounded-full bg-gradient-to-br from-[#FFFDF5] via-[#FDF3D4] to-[#C8B894] shadow-[0_3px_8px_rgba(32,52,84,0.42)] ring-2 ring-[#FFFEFC]/85" />
      <svg
        viewBox="0 0 260 44"
        fill="none"
        className="w-48 sm:w-64 h-9 sm:h-11 -mt-1.5 overflow-visible"
      >
        <path
          d="M130 3 L24 44"
          stroke="#FDF6DF"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M130 3 L236 44"
          stroke="#FDF6DF"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M130 3 L24 44"
          stroke="#4E6FA8"
          strokeOpacity="0.38"
          strokeWidth="1"
          strokeDasharray="3 4"
        />
        <path
          d="M130 3 L236 44"
          stroke="#4E6FA8"
          strokeOpacity="0.38"
          strokeWidth="1"
          strokeDasharray="3 4"
        />
      </svg>
    </div>
  );
}

/**
 * Subtle cornflower-blue corner bracket accents for the buttercream wooden corkboard frame.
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
        stroke="#6B90BA"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="8.5" cy="8.5" r="1.9" fill="#DCE9F7" stroke="#4E6FA8" strokeWidth="0.8" />
    </svg>
  );
}

const SPARKLE_POSITIONS = [
  { top: "7%", left: "3%", size: "w-7 h-7", delay: 0, dur: 5.5, type: "sticker" as const },
  { top: "14%", left: "92%", size: "w-9 h-9", delay: 1.1, dur: 6.4, type: "daisy" as const },
  { top: "40%", left: "2%", size: "w-8 h-8", delay: 2.0, dur: 5.8, type: "daisy" as const },
  { top: "55%", left: "94%", size: "w-6 h-6", delay: 0.7, dur: 6.1, type: "sticker" as const },
  { top: "76%", left: "5%", size: "w-6 h-6", delay: 1.7, dur: 5.4, type: "sticker" as const },
  { top: "82%", left: "89%", size: "w-8 h-8", delay: 2.4, dur: 6.8, type: "daisy" as const },
];

/**
 * Floating glossy die-cut sparkle stickers & hand-drawn blue daisy doodles.
 */
export function FloatingSparkles({ className = "" }: { className?: string }) {
  const reduced = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {SPARKLE_POSITIONS.map((sp, i) => {
        const icon =
          sp.type === "sticker" ? (
            <DieCutSparkle className={sp.size} />
          ) : (
            <BlueDaisy
              variant={(i % 3) as 0 | 1 | 2}
              className={`${sp.size} opacity-75`}
            />
          );
        return reduced ? (
          <div key={i} style={{ top: sp.top, left: sp.left }} className="absolute">
            {icon}
          </div>
        ) : (
          <motion.div
            key={i}
            style={{ top: sp.top, left: sp.left }}
            className="absolute"
            animate={{
              opacity: [0.55, 0.95, 0.55],
              rotate: [-6, 6, -6],
              y: [0, -7, 0],
            }}
            transition={{
              duration: sp.dur,
              delay: sp.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {icon}
          </motion.div>
        );
      })}
    </div>
  );
}

/**
 * Cornflower blue, buttercream, and blush-pink confetti burst when achieving a goal.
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

    const palette = ["#6D94BE", "#4E6FA8", "#FCE3EC", "#E89BB5", "#FDF8E6", "#A7C4E3"];
    const originX = w > 768 ? w - 220 : w / 2;
    const originY = Math.min(h * 0.35, 300);

    const particles = Array.from({ length: 70 }, () => {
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

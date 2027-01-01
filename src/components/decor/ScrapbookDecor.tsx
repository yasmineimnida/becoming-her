"use client";

import React, { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { TapeStyle } from "@/types/vision";

/**
 * The user's actual rotated & hand-cut embroidered 2027 gingham + golden sunshine patch.
 */
export function Embroidered2027Patch({
  className = "w-56 sm:w-64 h-auto",
}: {
  className?: string;
}) {
  return (
    <img
      src="/decor/patch-2027.png"
      alt="2027 embroidered gingham and golden sun patch"
      draggable={false}
      className={`select-none pointer-events-none patch-shadow ${className}`}
    />
  );
}

/**
 * Hand-cut slightly imperfect 5-point cream/butter-yellow paper star sticker (straight out of collage posters).
 */
export function CutoutStar({
  className = "w-10 h-10",
  fill = "#F5ECBA",
  rotate = 0,
}: {
  className?: string;
  fill?: string;
  rotate?: number;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      style={{ transform: `rotate(${rotate}deg)` }}
      className={`pointer-events-none sticker-shadow ${className}`}
      aria-hidden="true"
    >
      <path
        d="M33.2 4.5 L40.5 22.8 L60.2 24.1 L44.9 36.7 L49.8 56.2 L32.2 45.4 L14.5 55.8 L19.8 36.4 L4.2 23.6 L24.1 22.5 Z"
        fill={fill}
        stroke="#FFFDF6"
        strokeOpacity="0.45"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Small hand-drawn butter-yellow felt-tip asterisk / doodle star next to marker captions.
 */
export function TinyDoodleStar({
  className = "w-3.5 h-3.5",
  color = "#EFE088",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={`pointer-events-none inline-block ${className}`}
      aria-hidden="true"
    >
      <path
        d="M12 3 L12 21 M3.5 9.5 L20.5 14.5 M5.5 18.5 L18.5 5.5"
        stroke={color}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Hand-drawn curved butter-yellow felt-tip arrow pointing captions directly toward collage photos.
 */
export function HandDrawnArrow({
  direction = "down-right",
  className = "w-8 h-8",
  color = "#EFE088",
}: {
  direction?: "down-right" | "down-left" | "up-right" | "up-left" | "right" | "left";
  className?: string;
  color?: string;
}) {
  const pathByDir: Record<typeof direction, { shaft: string; head: string }> = {
    "down-right": {
      shaft: "M6 7 C14 7, 22 14, 24 26",
      head: "M17 22 L24.5 27 L29 19",
    },
    "down-left": {
      shaft: "M30 7 C22 7, 14 14, 12 26",
      head: "M19 22 L11.5 27 L7 19",
    },
    "up-right": {
      shaft: "M7 28 C14 27, 22 20, 25 8",
      head: "M17 11 L25.5 6.5 L29 15",
    },
    "up-left": {
      shaft: "M29 28 C22 27, 14 20, 11 8",
      head: "M19 11 L10.5 6.5 L7 15",
    },
    right: {
      shaft: "M4 19 C13 13, 21 13, 30 18",
      head: "M24 11 L31 18.5 L23 24",
    },
    left: {
      shaft: "M32 19 C23 13, 15 13, 6 18",
      head: "M12 11 L5 18.5 L13 24",
    },
  };
  const d = pathByDir[direction];
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className={`pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <path
        d={d.shaft}
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={d.head}
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Hand-painted organic butter-yellow oval blob behind the centerpiece "VISION BOARD" emblem.
 */
export function YellowCenterpieceBlob({
  className = "w-full h-full",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 340 310"
      fill="none"
      preserveAspectRatio="none"
      className={`pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M168 12 C248 6, 326 52, 330 144 C334 236, 268 302, 174 301 C82 300, 12 246, 10 156 C8 64, 88 18, 168 12 Z"
        fill="#EFE088"
      />
      <path
        d="M168 12 C248 6, 326 52, 330 144 C334 236, 268 302, 174 301 C82 300, 12 246, 10 156 C8 64, 88 18, 168 12 Z"
        fill="url(#blobWarmth)"
      />
      <defs>
        <radialGradient id="blobWarmth" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(130 95) rotate(45) scale(230)">
          <stop offset="0%" stopColor="#FAF1B8" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#E1CC63" stopOpacity="0.25" />
        </radialGradient>
      </defs>
    </svg>
  );
}

/**
 * Puffy cloud-shaped cutout sticker ("don't overthink it" moodboard cloud).
 */
export function CloudDoodleSticker({
  children,
  className = "",
  rotate = -3,
}: {
  children: React.ReactNode;
  className?: string;
  rotate?: number;
}) {
  return (
    <div
      style={{ transform: `rotate(${rotate}deg)` }}
      className={`relative inline-flex items-center justify-center px-7 py-5 text-center sticker-shadow ${className}`}
    >
      <svg
        viewBox="0 0 220 140"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full"
        aria-hidden="true"
      >
        <path
          d="M52 118 C22 118, 8 96, 18 74 C10 48, 30 22, 62 24 C78 8, 118 6, 138 22 C166 14, 198 30, 198 58 C214 72, 210 104, 184 114 C168 128, 132 130, 112 122 C92 130, 66 128, 52 118 Z"
          fill="#FAF6F2"
          stroke="#F0C7C2"
          strokeWidth="6"
          strokeLinejoin="round"
        />
      </svg>
      <div className="relative z-10">{children}</div>
    </div>
  );
}

/**
 * Whimsical hand-drawn 5-petal doodle flower in butter-yellow or olive ink.
 */
export function BlueDaisy({
  className = "w-9 h-9",
  variant = 0,
  color = "#EFE088",
}: {
  className?: string;
  variant?: 0 | 1 | 2;
  color?: string;
}) {
  if (variant === 1) {
    return <CutoutStar className={className} fill={color} rotate={12} />;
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
 * Glossy die-cut 4-point sparkle sticker in butter-yellow / blush cream.
 */
export function DieCutSparkle({
  className = "w-8 h-8",
  fill = "#EFE088",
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
        fill="#FAF6EB"
        stroke="#FAF6EB"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path
        d="M20 7.5 C21.3 15.6, 24.4 18.7, 32.5 20 C24.4 21.3, 21.3 24.4, 20 32.5 C18.7 24.4, 15.6 21.3, 7.5 20 C15.6 18.7, 18.7 15.6, 20 7.5 Z"
        fill={fill}
      />
    </svg>
  );
}

/**
 * Retro white-bordered oval quote sticker ("come on girl, this is your dream").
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
      className={`pointer-events-none inline-flex flex-col items-center justify-center rounded-full bg-[#EFE088] border-[3px] border-[#FAF6EB] px-4 py-2 text-center sticker-shadow ${className}`}
    >
      <span className="font-marker text-[12px] sm:text-[13px] leading-tight text-[#263228] tracking-wide">
        {line1}
      </span>
      {line2 && (
        <span className="font-marker text-[12px] sm:text-[13px] leading-tight text-[#263228] tracking-wide">
          {line2}
        </span>
      )}
    </div>
  );
}

/**
 * Playful collage ransom/magazine word clippings in alternating cream & butter-yellow.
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
      className={`pointer-events-none flex flex-wrap gap-1.5 ${className}`}
    >
      {words.map((word, idx) => {
        const isYellow = idx % 2 === 0;
        return (
          <span
            key={`${word}-${idx}`}
            style={{ transform: `rotate(${idx % 2 === 0 ? -1.5 : 1.4}deg)` }}
            className={`inline-block px-2 py-0.5 text-[10px] sm:text-[11px] font-semibold tracking-[0.08em] uppercase shadow-[0_2px_6px_rgba(16,24,18,0.32)] ${
              isYellow
                ? "bg-[#EFE088] text-[#243026] border border-[#DFC962]"
                : "bg-[#FAF6EB] text-[#243026] border border-[#E2DAC7]"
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
 * Delicate satin ribbon bow in warm cream-blush / antique rose.
 */
export function SatinBow({
  className = "w-14 h-10",
  animated = false,
  color = "#F5D7D3",
  accent = "#C78D87",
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
      className="w-full h-full drop-shadow-[0_4px_8px_rgba(18,26,19,0.28)]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="bowSilkL" x1="12" y1="10" x2="58" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF7F5" />
          <stop offset="38%" stopColor={color} />
          <stop offset="100%" stopColor={accent} />
        </linearGradient>
        <linearGradient id="bowSilkR" x1="108" y1="10" x2="62" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF7F5" />
          <stop offset="38%" stopColor={color} />
          <stop offset="100%" stopColor={accent} />
        </linearGradient>
        <linearGradient id="bowTail" x1="60" y1="36" x2="60" y2="80" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={accent} />
          <stop offset="45%" stopColor={color} />
          <stop offset="100%" stopColor="#F9E8E5" />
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
        d="M63 32 C76 10, 106 7, 109 26 C112 43, 84 47, 64 36 Z"
        fill="url(#bowSilkR)"
        stroke={accent}
        strokeOpacity="0.5"
        strokeWidth="1"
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
    </svg>
  );

  if (!animated || reduced) {
    return <div className={className}>{svg}</div>;
  }

  return (
    <motion.div
      className={className}
      animate={{ rotate: [-2.5, 2.5, -2.5], y: [0, -3, 0] }}
      transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut" }}
    >
      {svg}
    </motion.div>
  );
}

/**
 * Translucent masking & gingham washi tape strip.
 */
export function WashiTape({
  style = "champagne",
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
      className={`pointer-events-none h-5 w-20 shadow-[0_2px_4px_rgba(16,24,18,0.22)] backdrop-blur-[1px] ${styleMap[style]} ${className}`}
    />
  );
}

export function PressedFlower({
  className = "w-11 h-11",
  variant = "rose",
}: {
  className?: string;
  variant?: "rose" | "sprig";
}) {
  return (
    <CutoutStar
      className={className}
      fill={variant === "sprig" ? "#EFE088" : "#F5ECBA"}
      rotate={variant === "sprig" ? -14 : 10}
    />
  );
}

/**
 * Golden embroidered-sun-inspired wax seal.
 */
export function WaxSeal({
  className = "w-9 h-9",
  symbol = "★",
}: {
  className?: string;
  symbol?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`inline-flex items-center justify-center rounded-full bg-gradient-to-br from-[#F6CC55] via-[#E6A526] to-[#C88212] text-[#243026] shadow-[0_4px_10px_rgba(16,24,18,0.4),inset_0_1px_2px_rgba(255,250,225,0.65)] ring-2 ring-[#FAF6EB]/80 ${className}`}
    >
      <span className="text-[13px] leading-none font-bold">{symbol}</span>
    </div>
  );
}

export function TinySparkle({
  className = "w-4 h-4",
  color = "#EFE088",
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
 * Tactile 3D pushpin in warm brass-gold, cream pearl, butter-yellow, and soft blush.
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
      top: "#FFFDF6",
      mid: "#EFE8D6",
      rim: "#ABA08A",
      shadow: "rgba(15, 22, 16, 0.48)",
    },
    blush: {
      top: "#FFF5F3",
      mid: "#F1C6C0",
      rim: "#B87E78",
      shadow: "rgba(15, 22, 16, 0.48)",
    },
    "rose-gold": {
      top: "#FFF5CC",
      mid: "#E8B73E",
      rim: "#A87716",
      shadow: "rgba(15, 22, 16, 0.5)",
    },
    champagne: {
      top: "#FFFCE2",
      mid: "#EFE088",
      rim: "#B29D42",
      shadow: "rgba(15, 22, 16, 0.48)",
    },
  }[variant];

  const dim = size === "sm" ? "w-4 h-4" : "w-5 h-5";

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
          stroke="rgba(16, 24, 18, 0.55)"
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
      </svg>
    </span>
  );
}

/**
 * Warm antique brass wall nail + cream twine cord above the corkboard frame.
 */
export function WallHanger() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto flex flex-col items-center -mb-2 sm:-mb-2.5 z-0 pointer-events-none select-none"
    >
      <div className="relative z-20 h-3.5 w-3.5 rounded-full bg-gradient-to-br from-[#FBF0BE] via-[#D9AA44] to-[#8F6518] shadow-[0_3px_8px_rgba(12,18,13,0.6)] ring-1 ring-[#FAF6EB]/55" />
      <svg
        viewBox="0 0 260 44"
        fill="none"
        className="w-48 sm:w-64 h-9 sm:h-11 -mt-1.5 overflow-visible"
      >
        <path d="M130 3 L24 44" stroke="#E4DAC2" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M130 3 L236 44" stroke="#E4DAC2" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M130 3 L24 44" stroke="#8C6D46" strokeOpacity="0.55" strokeWidth="1" strokeDasharray="3 4" />
        <path d="M130 3 L236 44" stroke="#8C6D46" strokeOpacity="0.55" strokeWidth="1" strokeDasharray="3 4" />
      </svg>
    </div>
  );
}

/**
 * Warm antique brass corner brackets on the natural wood corkboard frame.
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
        stroke="#7A5B36"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="8.5" cy="8.5" r="1.9" fill="#EFE088" stroke="#6B4F2C" strokeWidth="0.8" />
    </svg>
  );
}

const SPARKLE_POSITIONS = [
  { top: "5%", left: "2.5%", size: "w-7 h-7", delay: 0, dur: 5.5, kind: "star" as const },
  { top: "14%", left: "94%", size: "w-8 h-8", delay: 1.1, dur: 6.4, kind: "star" as const },
  { top: "48%", left: "1.5%", size: "w-4 h-4", delay: 2.0, dur: 5.8, kind: "doodle" as const },
  { top: "62%", left: "95.5%", size: "w-7 h-7", delay: 0.7, dur: 6.1, kind: "star" as const },
  { top: "86%", left: "4%", size: "w-4 h-4", delay: 1.7, dur: 5.4, kind: "doodle" as const },
];

export function FloatingSparkles({ className = "" }: { className?: string }) {
  const reduced = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {SPARKLE_POSITIONS.map((sp, i) => {
        const icon =
          sp.kind === "star" ? (
            <CutoutStar className={sp.size} fill={i % 2 === 0 ? "#F5ECBA" : "#EFE088"} rotate={i * 15 - 12} />
          ) : (
            <TinyDoodleStar className={sp.size} color="#EFE088" />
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
              opacity: [0.65, 1, 0.65],
              rotate: [-6, 6, -6],
              y: [0, -6, 0],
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
 * Butter-yellow, sunshine-gold, cream, and blush-cloud confetti burst when achieving a goal.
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

    const palette = ["#EFE088", "#E9A928", "#FAF6EB", "#F6E3DF", "#A9C2A0", "#F3D372"];
    const originX = w > 768 ? w - 220 : w / 2;
    const originY = Math.min(h * 0.35, 300);

    const particles = Array.from({ length: 72 }, () => {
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
        shape: Math.random() > 0.6 ? "star" : Math.random() > 0.45 ? "ribbon" : "circle",
        alpha: 1,
      };
    });

    let rafId = 0;
    let frame = 0;

    const drawStar = (size: number) => {
      const spikes = 5;
      const outer = size * 0.65;
      const inner = size * 0.3;
      ctx.beginPath();
      for (let i = 0; i < spikes * 2; i++) {
        const r = i % 2 === 0 ? outer : inner;
        const a = (i * Math.PI) / spikes - Math.PI / 2;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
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
        if (p.shape === "star") {
          drawStar(p.size);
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

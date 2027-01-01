"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  Check,
  Edit3,
  Heart,
  Pause,
  Pencil,
  Play,
  RefreshCw,
  Sparkles,
  Target,
} from "lucide-react";
import {
  CloudDoodleSticker,
  CutoutStar,
  Embroidered2027Patch,
  FloatingSparkles,
  HandDrawnArrow,
  PushPin,
  TinyDoodleStar,
  WashiTape,
  YellowCenterpieceBlob,
} from "@/components/decor/ScrapbookDecor";
import type { PhotoBoardItem } from "@/types/vision";

interface HeroLandingProps {
  displayName: string;
  onUpdateName: (name: string) => void;
  dailyAffirmation: string;
  onShuffleAffirmation: () => void;
  onPinAffirmation: (quote: string) => void;
  heroPhotos: PhotoBoardItem[];
  onOpenPhoto: (item: PhotoBoardItem) => void;
  onExploreChapters: () => void;
  onOpenGoals: () => void;
  achievedGoalsCount: number;
  totalGoalsCount: number;
  motionPaused: boolean;
  onToggleMotion: () => void;
}

function getTimeGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

export function HeroLanding({
  displayName,
  onUpdateName,
  dailyAffirmation,
  onShuffleAffirmation,
  onPinAffirmation,
  heroPhotos,
  onOpenPhoto,
  onExploreChapters,
  onOpenGoals,
  achievedGoalsCount,
  totalGoalsCount,
  motionPaused,
  onToggleMotion,
}: HeroLandingProps) {
  const reduced = useReducedMotion();
  const [editingName, setEditingName] = useState(false);
  const [draftName, setDraftName] = useState(displayName);
  const [pinnedPulse, setPinnedPulse] = useState(false);
  const [clientClock, setClientClock] = useState<{
    greeting: string;
    todayLabel: string;
  } | null>(null);

  const { scrollY } = useScroll();
  const subtleLift = useTransform(scrollY, [0, 500], [0, reduced ? 0 : -18]);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const now = new Date();
      setClientClock({
        greeting: getTimeGreeting(),
        todayLabel: now.toLocaleDateString("en-US", {
          weekday: "long",
          month: "long",
          day: "numeric",
        }),
      });
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const greeting = clientClock?.greeting ?? "Welcome back";
  const todayLabel = clientClock?.todayLabel ?? "Daily Manifestation";

  const handleSaveName = () => {
    const cleaned = draftName.trim();
    onUpdateName(cleaned || "gorgeous");
    setEditingName(false);
  };

  const handlePin = () => {
    onPinAffirmation(dailyAffirmation);
    setPinnedPulse(true);
    setTimeout(() => setPinnedPulse(false), 1800);
  };

  const [pFit, pBowl, pTea, pPeony, pDesk, pFin, pParis, pFits, pApt, pToast] =
    heroPhotos;

  return (
    <section className="relative overflow-hidden py-4 sm:py-5">
      <FloatingSparkles />

      <div className="relative z-10 mx-auto max-w-[1260px] px-3 sm:px-5 lg:px-6">
        {/* Top Pinned Cream-Paper Utility Strip */}
        <div className="relative flex flex-wrap items-center justify-between gap-2.5 rounded-xl bg-[#FAF6EB]/95 border border-[#DDD4BE] px-4 py-2 sm:px-5 text-xs tracking-[0.14em] text-[#354538] uppercase scrapbook-note-shadow">
          <PushPin
            variant="rose-gold"
            size="sm"
            className="hidden sm:inline-block absolute -top-2 left-4"
          />
          <PushPin
            variant="champagne"
            size="sm"
            className="hidden sm:inline-block absolute -top-2 right-4"
          />

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <TinyDoodleStar className="w-3.5 h-3.5" color="#C49A24" />
              <span className="font-semibold tracking-[0.16em]">
                2027 Vision Board
              </span>
            </div>

            <button
              type="button"
              onClick={onToggleMotion}
              aria-pressed={!motionPaused}
              title={
                motionPaused
                  ? "Resume living photo motion"
                  : "Pause living photo motion"
              }
              className="hidden sm:inline-flex items-center gap-1 rounded-full border border-[#D4C9AE] bg-[#EFE088]/55 px-2.5 py-0.5 text-[10px] tracking-[0.12em] text-[#243026] hover:bg-[#EFE088] transition-colors cursor-pointer"
            >
              {motionPaused ? (
                <>
                  <Play className="w-2.5 h-2.5 text-[#374639]" />
                  <span>Motion Off</span>
                </>
              ) : (
                <>
                  <Pause className="w-2.5 h-2.5 text-[#374639]" />
                  <span>Living Motion</span>
                </>
              )}
            </button>
          </div>

          {/* Editable Private Greeting */}
          <div className="flex items-center gap-2 normal-case tracking-normal text-sm text-[#243026]">
            <span className="font-serif italic text-[#4C5E4F]">{greeting},</span>
            {editingName ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSaveName();
                }}
                className="inline-flex items-center gap-1"
              >
                <input
                  type="text"
                  value={draftName}
                  onChange={(e) => setDraftName(e.target.value)}
                  maxLength={24}
                  autoFocus
                  aria-label="Personalize your greeting name"
                  className="w-28 rounded-full border border-[#8EA18F] bg-[#FFFDF7] px-2.5 py-0.5 text-sm font-medium text-[#243026] focus:outline-none focus:ring-2 focus:ring-[#EFE088]"
                />
                <button
                  type="submit"
                  aria-label="Save name"
                  className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#465748] text-[#FAF6EB] hover:bg-[#344236] transition-colors cursor-pointer"
                >
                  <Check className="w-3.5 h-3.5" />
                </button>
              </form>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setDraftName(displayName);
                  setEditingName(true);
                }}
                title="Click to personalize your name (saved privately)"
                className="group inline-flex items-center gap-1.5 rounded-full bg-[#EFE088]/75 px-3 py-0.5 font-serif italic text-[#243026] border border-[#D8C565] hover:bg-[#EFE088] transition-colors cursor-pointer"
              >
                <span>{displayName}</span>
                <Pencil className="w-3 h-3 text-[#3E4F40] opacity-75 group-hover:opacity-100" />
              </button>
            )}
          </div>
        </div>

        {/* =================================================================
            DESKTOP & TABLET FULL-WIDTH AUTHENTIC CUT-AND-PASTE COLLAGE HERO
            (Overlapping borderless moving photos + handwritten butter-yellow
             marker annotations + arrows + stars + embroidered 2027 patch)
           ================================================================= */}
        <div className="hidden lg:block relative mt-4 mx-auto h-[610px] xl:h-[635px] w-full max-w-[1200px] select-none">
          {/* TOP-LEFT ANNOTATION: "start working out & glowing" + arrow */}
          <div className="absolute left-[1.5%] top-[1.5%] z-30 -rotate-3">
            <p className="font-marker text-[21px] leading-[1.08] text-[#EFE088] drop-shadow-[0_2px_4px_rgba(18,26,19,0.5)]">
              start working out
              <br />
              &amp; glowing
            </p>
            <HandDrawnArrow
              direction="down-right"
              className="w-8 h-8 ml-20 -mt-2"
            />
          </div>

          {/* PHOTO 1 (Upper-Left): Reformer Pilates */}
          {pFit && (
            <motion.div
              initial={reduced ? false : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55 }}
              className="absolute left-[2%] top-[13%] w-[18%] z-10 hover:z-40 group"
            >
              <div
                role="button"
                tabIndex={0}
                onClick={() => onOpenPhoto(pFit)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onOpenPhoto(pFit);
                  }
                }}
                aria-label={`Open ${pFit.title}`}
                style={
                  {
                    "--base-tilt": "-3.5deg",
                    "--sway-dur": "6.8s",
                    "--sway-delay": "-1.2s",
                  } as React.CSSProperties
                }
                className="cork-sway-a overflow-hidden collage-photo-shadow transition-transform duration-300 group-hover:scale-[1.04] cursor-pointer"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#374639]">
                  <img
                    src={pFit.src}
                    alt={pFit.title}
                    style={{ "--kb-dur": "15s", "--kb-delay": "-1s" } as React.CSSProperties}
                    className="h-full w-full object-cover photo-living-0"
                  />
                </div>
              </div>
            </motion.div>
          )}

          {/* PHOTO 2 (Top-Mid-Left): Healthy Berry Bowl */}
          {pBowl && (
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06 }}
              className="absolute left-[18%] top-[2%] w-[16.5%] z-20 hover:z-40 group"
            >
              <div
                role="button"
                tabIndex={0}
                onClick={() => onOpenPhoto(pBowl)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onOpenPhoto(pBowl);
                  }
                }}
                aria-label={`Open ${pBowl.title}`}
                style={
                  {
                    "--base-tilt": "2.4deg",
                    "--sway-dur": "7.4s",
                    "--sway-delay": "-2.5s",
                  } as React.CSSProperties
                }
                className="cork-sway-b overflow-hidden collage-photo-shadow transition-transform duration-300 group-hover:scale-[1.04] cursor-pointer"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#374639]">
                  <img
                    src={pBowl.src}
                    alt={pBowl.title}
                    style={{ "--kb-dur": "16s", "--kb-delay": "-4s" } as React.CSSProperties}
                    className="h-full w-full object-cover photo-living-1"
                  />
                </div>
              </div>
            </motion.div>
          )}

          {/* TOP-MID ANNOTATION: "eat healthier *" */}
          <div className="absolute left-[35.5%] top-[2.5%] z-30 rotate-2">
            <p className="font-marker text-[21px] leading-[1.05] text-[#EFE088] drop-shadow-[0_2px_4px_rgba(18,26,19,0.5)]">
              eat
              <br />
              healthier <TinyDoodleStar className="w-3.5 h-3.5 -mt-1" />
            </p>
          </div>

          {/* PHOTO 3 (Mid-Upper-Left overlapping): Slow Morning Tea */}
          {pTea && (
            <motion.div
              initial={reduced ? false : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="absolute left-[22%] top-[22%] w-[16%] z-10 hover:z-40 group"
            >
              <div
                role="button"
                tabIndex={0}
                onClick={() => onOpenPhoto(pTea)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onOpenPhoto(pTea);
                  }
                }}
                aria-label={`Open ${pTea.title}`}
                style={
                  {
                    "--base-tilt": "-2deg",
                    "--sway-dur": "6.3s",
                    "--sway-delay": "-0.8s",
                  } as React.CSSProperties
                }
                className="cork-sway-a overflow-hidden collage-photo-shadow transition-transform duration-300 group-hover:scale-[1.04] cursor-pointer"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#374639]">
                  <img
                    src={pTea.src}
                    alt={pTea.title}
                    style={{ "--kb-dur": "14.5s", "--kb-delay": "-2s" } as React.CSSProperties}
                    className="h-full w-full object-cover photo-living-2"
                  />
                </div>
              </div>
            </motion.div>
          )}

          {/* ANNOTATION: "take care of myself *" */}
          <p className="absolute left-[28%] top-[19.5%] z-30 -rotate-2 font-marker text-[17px] leading-tight text-[#EFE088] drop-shadow-[0_2px_5px_rgba(14,20,15,0.75)]">
            take care of myself <TinyDoodleStar className="w-3 h-3" />
          </p>

          {/* CRISP WHITE EDITORIAL QUOTE CLIPPING (Top Center-Left) */}
          <motion.div
            initial={reduced ? false : { opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.14 }}
            className="absolute left-[43.5%] top-[1.5%] w-[15%] z-20 -rotate-1"
          >
            <div className="bg-[#FAF7F0] px-3.5 py-3.5 text-center scrapbook-note-shadow border border-[#E5DEC9]">
              <p className="font-display font-semibold text-[16px] leading-[1.2] text-[#222E24]">
                Consistency is more important than perfection.
              </p>
              <p className="mt-1 font-marker text-[12px] text-[#5B6D5D]">
                — keep showing up ✦
              </p>
            </div>
          </motion.div>

          {/* PHOTO 4 (Top-Mid-Right): Academics Study Desk */}
          {pDesk && (
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="absolute left-[61%] top-[4.5%] w-[17%] z-10 hover:z-40 group"
            >
              <div
                role="button"
                tabIndex={0}
                onClick={() => onOpenPhoto(pDesk)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onOpenPhoto(pDesk);
                  }
                }}
                aria-label={`Open ${pDesk.title}`}
                style={
                  {
                    "--base-tilt": "2.6deg",
                    "--sway-dur": "7.1s",
                    "--sway-delay": "-3.2s",
                  } as React.CSSProperties
                }
                className="cork-sway-b overflow-hidden collage-photo-shadow transition-transform duration-300 group-hover:scale-[1.04] cursor-pointer"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#374639]">
                  <img
                    src={pDesk.src}
                    alt={pDesk.title}
                    style={{ "--kb-dur": "16.5s", "--kb-delay": "-3s" } as React.CSSProperties}
                    className="h-full w-full object-cover photo-living-3"
                  />
                </div>
              </div>
            </motion.div>
          )}

          {/* ANNOTATION: "academics & dean's list" */}
          <p className="absolute left-[60%] top-[0.5%] z-30 -rotate-2 font-marker text-[18px] leading-tight text-[#EFE088] drop-shadow-[0_2px_4px_rgba(14,20,15,0.65)]">
            academics + dean&apos;s list ✦
          </p>

          {/* TORN YELLOW NOTEBOOK SCRAP (Top-Right — straight out of Image 1!) */}
          <motion.div
            initial={reduced ? false : { opacity: 0, rotate: 4, scale: 0.94 }}
            animate={{ opacity: 1, rotate: 2, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="absolute right-[2%] top-[1%] w-[16.5%] z-20"
          >
            <div className="yellow-scrap-paper torn-note-edge px-4 py-4 text-center scrapbook-note-shadow">
              <p className="font-handwriting font-bold text-[22px] leading-[1.02] text-[#222E24]">
                Dream bigger.
              </p>
              <p className="font-handwriting font-bold text-[25px] leading-[1.02] text-[#222E24]">
                Bigger.
              </p>
              <p className="font-handwriting font-bold text-[29px] leading-[1.02] text-[#222E24]">
                Bigger.
              </p>
              <p className="font-marker text-[28px] tracking-wide leading-[1.02] text-[#222E24] uppercase">
                BIGGER
              </p>
            </div>
          </motion.div>

          {/* PHOTO 5 (Mid-Left): Blush Peony Vase + White Quote Clipping */}
          {pPeony && (
            <motion.div
              initial={reduced ? false : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.18 }}
              className="absolute left-[4%] top-[36%] w-[15%] z-10 hover:z-40 group"
            >
              <div
                role="button"
                tabIndex={0}
                onClick={() => onOpenPhoto(pPeony)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onOpenPhoto(pPeony);
                  }
                }}
                aria-label={`Open ${pPeony.title}`}
                style={
                  {
                    "--base-tilt": "2deg",
                    "--sway-dur": "6.5s",
                    "--sway-delay": "-1.9s",
                  } as React.CSSProperties
                }
                className="cork-sway-b overflow-hidden collage-photo-shadow transition-transform duration-300 group-hover:scale-[1.04] cursor-pointer"
              >
                <div className="aspect-[3/4] overflow-hidden bg-[#374639]">
                  <img
                    src={pPeony.src}
                    alt={pPeony.title}
                    style={{ "--kb-dur": "14s", "--kb-delay": "-5s" } as React.CSSProperties}
                    className="h-full w-full object-cover photo-living-0"
                  />
                </div>
              </div>
            </motion.div>
          )}

          {/* SMALL WHITE QUOTE CARD (Mid-Left overlapping, like "Come on kid, this is your dream.") */}
          <div className="absolute left-[1.2%] top-[53%] z-30 -rotate-2 max-w-[148px]">
            <div className="bg-[#FAF7F0] px-3 py-2.5 text-center scrapbook-note-shadow border border-[#E6DFCA]">
              <p className="font-serif text-[12px] leading-snug text-[#222E24]">
                Come on girl, this is your dream.
              </p>
            </div>
          </div>

          {/* PHOTO 6 (Mid-Right): Finance & Wealth Planner */}
          {pFin && (
            <motion.div
              initial={reduced ? false : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="absolute left-[63.5%] top-[28%] w-[18.5%] z-10 hover:z-40 group"
            >
              <div
                role="button"
                tabIndex={0}
                onClick={() => onOpenPhoto(pFin)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onOpenPhoto(pFin);
                  }
                }}
                aria-label={`Open ${pFin.title}`}
                style={
                  {
                    "--base-tilt": "-2.5deg",
                    "--sway-dur": "7.2s",
                    "--sway-delay": "-0.6s",
                  } as React.CSSProperties
                }
                className="cork-sway-a overflow-hidden collage-photo-shadow transition-transform duration-300 group-hover:scale-[1.04] cursor-pointer"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#374639]">
                  <img
                    src={pFin.src}
                    alt={pFin.title}
                    style={{ "--kb-dur": "15.5s", "--kb-delay": "-2.5s" } as React.CSSProperties}
                    className="h-full w-full object-cover photo-living-1"
                  />
                </div>
              </div>
            </motion.div>
          )}

          {/* ANNOTATION: "BUILD WEALTH & FREEDOM" in clean sage space below planner */}
          <p className="absolute left-[63.8%] top-[56.5%] z-30 -rotate-2 font-marker text-[17px] leading-[1.06] text-[#EFE088] drop-shadow-[0_2px_5px_rgba(14,20,15,0.8)]">
            BUILD WEALTH
            <br />
            &amp; FREEDOM <TinyDoodleStar className="w-3 h-3" />
          </p>

          {/* PHOTO 7 (Far Right): Sunlit Dream Solo Apartment / Studio */}
          {pApt && (
            <motion.div
              initial={reduced ? false : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.22 }}
              className="absolute right-[1.5%] top-[34%] w-[17%] z-20 hover:z-40 group"
            >
              <div
                role="button"
                tabIndex={0}
                onClick={() => onOpenPhoto(pApt)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onOpenPhoto(pApt);
                  }
                }}
                aria-label={`Open ${pApt.title}`}
                style={
                  {
                    "--base-tilt": "3deg",
                    "--sway-dur": "6.9s",
                    "--sway-delay": "-4.1s",
                  } as React.CSSProperties
                }
                className="cork-sway-b overflow-hidden collage-photo-shadow transition-transform duration-300 group-hover:scale-[1.04] cursor-pointer"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#374639]">
                  <img
                    src={pApt.src}
                    alt={pApt.title}
                    style={{ "--kb-dur": "17s", "--kb-delay": "-6s" } as React.CSSProperties}
                    className="h-full w-full object-cover photo-living-2"
                  />
                </div>
              </div>
            </motion.div>
          )}

          {/* ANNOTATION (Far Right): "dream solo space? (before 2028)" */}
          <div className="absolute right-[1.5%] top-[60%] z-30 text-right rotate-1">
            <p className="font-marker text-[18px] leading-[1.08] text-[#EFE088] drop-shadow-[0_2px_5px_rgba(14,20,15,0.8)]">
              maybe my dream
              <br />
              solo space?
              <br />
              <span className="text-[15px] text-[#F5ECBA]">(before 2028)</span>
            </p>
          </div>

          {/* ==============================================================
              CENTERPIECE: ORGANIC BUTTER-YELLOW BLOB + ACTUAL EMBROIDERED
              2☀27 GINGHAM-SUN PATCH + HAND-LETTERED "VISION BOARD"
             ============================================================== */}
          <motion.div
            style={{ y: subtleLift }}
            initial={reduced ? false : { opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.72, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-1/2 top-[47%] -translate-x-1/2 -translate-y-1/2 z-30 w-[315px] xl:w-[345px]"
          >
            <div className="relative px-7 pt-6 pb-8 text-center">
              <YellowCenterpieceBlob className="absolute inset-0 w-full h-full sticker-shadow" />

              {/* Hand-cut Cream Paper Stars overlapping the blob edges */}
              <CutoutStar
                className="w-13 h-13 absolute -top-5 -left-5 z-20"
                fill="#F7EFB9"
                rotate={-14}
              />
              <CutoutStar
                className="w-10 h-10 absolute -bottom-3 -right-4 z-20"
                fill="#F5ECBA"
                rotate={18}
              />
              <CutoutStar
                className="w-8 h-8 absolute top-3 -right-4 z-20"
                fill="#FAF6EB"
                rotate={-8}
              />

              <div className="relative z-10 flex flex-col items-center">
                {/* User's Actual Rotated Embroidered 2☀27 Patch */}
                <Embroidered2027Patch className="w-[228px] xl:w-[252px] h-auto -mt-2 -rotate-2" />

                <h1 className="mt-1 font-marker text-[40px] xl:text-[44px] leading-[0.94] tracking-[0.04em] text-[#354638] uppercase">
                  V<span className="relative inline-block">I<span className="absolute -top-2 left-1/2 -translate-x-1/2 text-[13px] text-[#354638]">★</span></span>S<span className="relative inline-block">I<span className="absolute -top-2 left-1/2 -translate-x-1/2 text-[13px] text-[#354638]">★</span></span>ON
                  <br />
                  BOARD
                </h1>

                <p className="mt-1 max-w-[200px] font-serif italic text-[13.5px] leading-snug text-[#2B3A2E] font-medium">
                  Everything I dream of · before 2028
                </p>
              </div>
            </div>
          </motion.div>

          {/* PHOTO 8 (Bottom-Left): Paris Streets */}
          {pParis && (
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="absolute left-[4%] bottom-[4%] w-[20%] z-20 hover:z-40 group"
            >
              <div
                role="button"
                tabIndex={0}
                onClick={() => onOpenPhoto(pParis)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onOpenPhoto(pParis);
                  }
                }}
                aria-label={`Open ${pParis.title}`}
                style={
                  {
                    "--base-tilt": "-3.2deg",
                    "--sway-dur": "6.7s",
                    "--sway-delay": "-2.9s",
                  } as React.CSSProperties
                }
                className="cork-sway-a overflow-hidden collage-photo-shadow transition-transform duration-300 group-hover:scale-[1.04] cursor-pointer"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#374639]">
                  <img
                    src={pParis.src}
                    alt={pParis.title}
                    style={{ "--kb-dur": "15s", "--kb-delay": "-4s" } as React.CSSProperties}
                    className="h-full w-full object-cover photo-living-3"
                  />
                </div>
              </div>
            </motion.div>
          )}

          {/* ANNOTATION (Bottom-Left): "collect dream trips ↗" */}
          <div className="absolute left-[2.5%] bottom-[0.2%] z-30 -rotate-2">
            <p className="font-marker text-[19px] text-[#EFE088] drop-shadow-[0_2px_4px_rgba(14,20,15,0.75)]">
              dream summer trips &amp; memories ✦
            </p>
          </div>

          {/* PHOTO 9 (Bottom-Mid-Left): Fashion Fits */}
          {pFits && (
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.26 }}
              className="absolute left-[24%] bottom-[5%] w-[16%] z-10 hover:z-40 group"
            >
              <div
                role="button"
                tabIndex={0}
                onClick={() => onOpenPhoto(pFits)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onOpenPhoto(pFits);
                  }
                }}
                aria-label={`Open ${pFits.title}`}
                style={
                  {
                    "--base-tilt": "2.2deg",
                    "--sway-dur": "7.5s",
                    "--sway-delay": "-1.4s",
                  } as React.CSSProperties
                }
                className="cork-sway-b overflow-hidden collage-photo-shadow transition-transform duration-300 group-hover:scale-[1.04] cursor-pointer"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#374639]">
                  <img
                    src={pFits.src}
                    alt={pFits.title}
                    style={{ "--kb-dur": "16s", "--kb-delay": "-1.5s" } as React.CSSProperties}
                    className="h-full w-full object-cover photo-living-0"
                  />
                </div>
              </div>
            </motion.div>
          )}

          {/* PUFFY CLOUD DOODLE STICKER (Bottom Center-Left: "don't overthink it") */}
          <motion.div
            initial={reduced ? false : { opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.28 }}
            className="absolute left-[36.5%] bottom-[4%] z-30"
          >
            <CloudDoodleSticker rotate={-4} className="w-[158px] h-[100px]">
              <p className="font-marker text-[15px] leading-[1.15] text-[#B97B76] tracking-wide">
                don&apos;t
                <br />
                overthink
                <br />
                it ♡
              </p>
            </CloudDoodleSticker>
          </motion.div>

          {/* CRISP WHITE HANDWRITTEN QUOTE CARD (Bottom Center-Right) */}
          <motion.div
            initial={reduced ? false : { opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="absolute left-[54.5%] bottom-[4%] w-[19%] z-20 rotate-1"
          >
            <div className="bg-[#FAF7F0] px-4 py-3.5 scrapbook-note-shadow border border-[#E6DFCA]">
              <p className="font-handwriting text-[18px] leading-[1.18] text-[#B16E6A]">
                Everything I dream of is already on its way to me — trust the
                timing &amp; stay passionate.
              </p>
            </div>
          </motion.div>

          {/* PHOTO 10 (Bottom-Right): Champagne Celebration */}
          {pToast && (
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32 }}
              className="absolute right-[13%] bottom-[6%] w-[13.5%] z-20 hover:z-40 group"
            >
              <div
                role="button"
                tabIndex={0}
                onClick={() => onOpenPhoto(pToast)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onOpenPhoto(pToast);
                  }
                }}
                aria-label={`Open ${pToast.title}`}
                style={
                  {
                    "--base-tilt": "-2.6deg",
                    "--sway-dur": "6.4s",
                    "--sway-delay": "-3.6s",
                  } as React.CSSProperties
                }
                className="cork-sway-a overflow-hidden collage-photo-shadow transition-transform duration-300 group-hover:scale-[1.04] cursor-pointer"
              >
                <div className="aspect-[3/4] overflow-hidden bg-[#374639]">
                  <img
                    src={pToast.src}
                    alt={pToast.title}
                    style={{ "--kb-dur": "14.5s", "--kb-delay": "-5.5s" } as React.CSSProperties}
                    className="h-full w-full object-cover photo-living-1"
                  />
                </div>
              </div>
            </motion.div>
          )}

          {/* BOTTOM-RIGHT ANNOTATION + STAR */}
          <p className="absolute right-[2.5%] bottom-[1%] z-30 -rotate-2 font-marker text-[20px] tracking-wide text-[#EFE088] drop-shadow-[0_2px_4px_rgba(14,20,15,0.75)]">
            BIG WINS BEFORE 2028 ★
          </p>

          {/* Extra scattered hand-cut cream paper stars matching Image 1's lively rhythm */}
          <CutoutStar className="w-9 h-9 absolute left-[57.5%] top-[1.5%] z-30" fill="#F5ECBA" rotate={12} />
          <CutoutStar className="w-10 h-10 absolute left-[24%] bottom-[2%] z-30" fill="#EFE088" rotate={-16} />
          <CutoutStar className="w-9 h-9 absolute right-[2.5%] top-[27%] z-30" fill="#F7EFB9" rotate={22} />
          <TinyDoodleStar className="w-4 h-4 absolute left-[40%] bottom-[16%] z-30" />
          <TinyDoodleStar className="w-3.5 h-3.5 absolute right-[27%] bottom-[10%] z-30" />
        </div>

        {/* =================================================================
            MOBILE & COMPACT TABLET COLLAGE HERO (< lg)
           ================================================================= */}
        <div className="lg:hidden mt-5 relative">
          {/* Top overlapping mini photo strip */}
          <div className="grid grid-cols-3 gap-1.5 items-end px-1">
            {pFit && (
              <div className="-rotate-3 overflow-hidden collage-photo-shadow">
                <img
                  src={pFit.src}
                  alt={pFit.title}
                  className="aspect-square w-full object-cover photo-living-0"
                />
              </div>
            )}
            {pBowl && (
              <div className="rotate-2 -mt-2 overflow-hidden collage-photo-shadow">
                <img
                  src={pBowl.src}
                  alt={pBowl.title}
                  className="aspect-square w-full object-cover photo-living-1"
                />
              </div>
            )}
            {pDesk && (
              <div className="-rotate-2 overflow-hidden collage-photo-shadow">
                <img
                  src={pDesk.src}
                  alt={pDesk.title}
                  className="aspect-square w-full object-cover photo-living-2"
                />
              </div>
            )}
          </div>

          {/* Centerpiece Yellow Blob + Embroidered 2☀27 Patch */}
          <div className="relative mx-auto -my-5 z-20 max-w-[305px] px-7 py-7 text-center">
            <YellowCenterpieceBlob className="absolute inset-0 w-full h-full sticker-shadow" />
            <CutoutStar className="w-10 h-10 absolute -top-3 -left-2 z-20" fill="#F7EFB9" rotate={-14} />
            <CutoutStar className="w-9 h-9 absolute -bottom-2 -right-2 z-20" fill="#F5ECBA" rotate={16} />
            <div className="relative z-10 flex flex-col items-center">
              <Embroidered2027Patch className="w-[210px] h-auto -rotate-2" />
              <h1 className="mt-1.5 font-marker text-[38px] leading-[0.95] tracking-[0.04em] text-[#354638] uppercase">
                V<span className="relative inline-block">I<span className="absolute -top-2 left-1/2 -translate-x-1/2 text-[12px] text-[#354638]">★</span></span>S<span className="relative inline-block">I<span className="absolute -top-2 left-1/2 -translate-x-1/2 text-[12px] text-[#354638]">★</span></span>ON
                <br />
                BOARD
              </h1>
              <p className="mt-1.5 max-w-[210px] font-serif italic text-sm text-[#2B3A2E] font-medium">
                Everything I dream of · before 2028
              </p>
            </div>
          </div>

          {/* Bottom overlapping photo strip + Torn Yellow Scrap */}
          <div className="grid grid-cols-3 gap-1.5 items-start px-1 pt-2">
            {pParis && (
              <div className="rotate-2 overflow-hidden collage-photo-shadow">
                <img
                  src={pParis.src}
                  alt={pParis.title}
                  className="aspect-square w-full object-cover photo-living-3"
                />
              </div>
            )}
            <div className="yellow-scrap-paper torn-note-edge px-2.5 py-3 text-center scrapbook-note-shadow -rotate-2 mt-2">
              <p className="font-handwriting font-bold text-base leading-tight text-[#222E24]">
                Dream bigger.
                <br />
                BIGGER.
              </p>
            </div>
            {pFin && (
              <div className="-rotate-2 overflow-hidden collage-photo-shadow">
                <img
                  src={pFin.src}
                  alt={pFin.title}
                  className="aspect-square w-full object-cover photo-living-0"
                />
              </div>
            )}
          </div>
        </div>

        {/* Bottom CTA & Daily Affirmation Strip */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-6 sm:mt-7 relative rounded-xl border border-[#DDD4BE] bg-[#FAF6EB]/96 px-4 py-3.5 sm:px-6 sm:py-4 scrapbook-note-shadow"
        >
          <WashiTape
            style="gingham"
            rotate={-3}
            className="hidden sm:block absolute -top-2.5 left-12 w-20 h-4"
          />

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Daily Affirmation */}
            <div className="flex items-start sm:items-center gap-3 min-w-0">
              <div className="mt-0.5 sm:mt-0 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EFE088] border border-[#D8C565] text-[#243026]">
                <Sparkles className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-[#586A5B]">
                  <span>Today’s Affirmation</span>
                  <span aria-hidden="true">·</span>
                  <span>{todayLabel}</span>
                </div>
                <p className="mt-0.5 font-display italic text-lg sm:text-xl text-[#243026] leading-snug">
                  “{dailyAffirmation}”
                </p>
              </div>
            </div>

            {/* Action Pills */}
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onShuffleAffirmation}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D4C9AE] bg-[#FFFDF7] px-3 py-1.5 text-xs font-medium text-[#354538] hover:bg-[#F3ECD9] transition-colors cursor-pointer"
                title="Show another daily affirmation"
              >
                <RefreshCw className="w-3.5 h-3.5 text-[#586A5B]" />
                <span>Refresh</span>
              </button>

              <button
                type="button"
                onClick={handlePin}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F6E3DF] border border-[#E5C1BC] px-3 py-1.5 text-xs font-medium text-[#243026] hover:bg-[#F1D5CF] transition-colors cursor-pointer"
                title="Pin this affirmation onto your board"
              >
                {pinnedPulse ? (
                  <>
                    <Heart className="w-3.5 h-3.5 fill-[#C97670] text-[#C97670]" />
                    <span>Pinned!</span>
                  </>
                ) : (
                  <>
                    <Edit3 className="w-3.5 h-3.5 text-[#465748]" />
                    <span>Pin Note</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onOpenGoals}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#C8BE9F] bg-[#EFE088]/75 px-3.5 py-1.5 text-xs font-medium text-[#243026] hover:bg-[#EFE088] transition-colors cursor-pointer"
              >
                <Target className="w-3.5 h-3.5 text-[#374639]" />
                <span>Goals Before 2028</span>
                <span className="rounded-full bg-[#FAF6EB] px-1.5 text-[10px] font-semibold text-[#243026]">
                  {achievedGoalsCount}/{totalGoalsCount}
                </span>
              </button>

              <button
                type="button"
                onClick={onExploreChapters}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#374639] px-4 py-1.5 text-xs font-medium text-[#FAF6EB] hover:bg-[#2B372D] transition-colors cursor-pointer"
              >
                <span>Open Chapters</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#EFE088]" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

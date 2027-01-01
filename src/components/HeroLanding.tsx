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
  motionPaused: boolean;
  onToggleMotion: () => void;
}

interface CollagePrintProps {
  photo?: PhotoBoardItem;
  className: string;
  aspectClass: string;
  tilt: string;
  swayClass: "cork-sway-a" | "cork-sway-b";
  swayDur: string;
  swayDelay: string;
  kbClass: string;
  kbDur: string;
  kbDelay: string;
  delay?: number;
  reduced: boolean | null;
  onOpenPhoto: (item: PhotoBoardItem) => void;
}

function CollagePrint({
  photo,
  className,
  aspectClass,
  tilt,
  swayClass,
  swayDur,
  swayDelay,
  kbClass,
  kbDur,
  kbDelay,
  delay = 0,
  reduced,
  onOpenPhoto,
}: CollagePrintProps) {
  if (!photo) return null;

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay }}
      className={`absolute hover:z-40 group ${className}`}
    >
      <div
        role="button"
        tabIndex={0}
        onClick={() => onOpenPhoto(photo)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onOpenPhoto(photo);
          }
        }}
        aria-label={`Open ${photo.title}`}
        style={
          {
            "--base-tilt": tilt,
            "--sway-dur": swayDur,
            "--sway-delay": swayDelay,
          } as React.CSSProperties
        }
        className={`${swayClass} bg-[#FAF6EB]/95 p-[3px] rounded-[3px] collage-photo-shadow transition-transform duration-300 group-hover:scale-[1.045] cursor-pointer`}
      >
        <div
          className={`relative ${aspectClass} overflow-hidden rounded-[2px] bg-[#374639]`}
        >
          <img
            src={photo.src}
            alt={photo.title}
            loading="eager"
            style={{ "--kb-dur": kbDur, "--kb-delay": kbDelay } as React.CSSProperties}
            className={`h-full w-full object-cover aesthetic-film-photo ${kbClass}`}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 aesthetic-film-overlay"
          />
        </div>
      </div>
    </motion.div>
  );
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
  const subtleLift = useTransform(scrollY, [0, 500], [0, reduced ? 0 : -16]);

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

  const [
    pFit,
    pBowl,
    pTea,
    pPeony,
    pDesk,
    pFin,
    pTravel,
    pFits,
    pApt,
    pToast,
    pVietnam,
    pLegazpi,
    pAbuDhabi,
    pBaguio,
    pBlushTea,
    pDaisies,
  ] = heroPhotos;

  return (
    <section className="relative overflow-hidden py-3 sm:py-4">
      <FloatingSparkles />

      <div className="relative z-10 mx-auto w-full px-2.5 sm:px-4 lg:px-5">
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
            DESKTOP EDGE-TO-EDGE DENSE 16-PHOTO PINTEREST COLLAGE HERO
           ================================================================= */}
        <div className="hidden lg:block relative mt-3 mx-auto h-[640px] xl:h-[675px] w-full select-none">
          {/* TOP-LEFT ANNOTATION */}
          <div className="absolute left-[0.8%] top-[0.5%] z-30 -rotate-3">
            <p className="font-marker text-[20px] leading-[1.06] text-[#EFE088] drop-shadow-[0_2px_4px_rgba(14,20,15,0.7)]">
              start working out
              <br />
              &amp; glowing
            </p>
            <HandDrawnArrow
              direction="down-right"
              className="w-7 h-7 ml-20 -mt-2"
            />
          </div>

          {/* 1. Upper-Left: Reformer Pilates */}
          <CollagePrint
            photo={pFit}
            className="left-[0.5%] top-[10.5%] w-[18.5%] z-10"
            aspectClass="aspect-[4/3]"
            tilt="-3deg"
            swayClass="cork-sway-a"
            swayDur="6.8s"
            swayDelay="-1.2s"
            kbClass="photo-living-0"
            kbDur="15s"
            kbDelay="-1s"
            delay={0}
            reduced={reduced}
            onOpenPhoto={onOpenPhoto}
          />

          {/* 2. Top-Mid-Left: Berry Bowl */}
          <CollagePrint
            photo={pBowl}
            className="left-[17.5%] top-[1%] w-[16.5%] z-20"
            aspectClass="aspect-[4/3]"
            tilt="2.2deg"
            swayClass="cork-sway-b"
            swayDur="7.4s"
            swayDelay="-2.5s"
            kbClass="photo-living-1"
            kbDur="16s"
            kbDelay="-4s"
            delay={0.04}
            reduced={reduced}
            onOpenPhoto={onOpenPhoto}
          />

          {/* TOP-MID ANNOTATION */}
          <div className="absolute left-[34.8%] top-[0.6%] z-30 rotate-1">
            <p className="font-marker text-[17.5px] leading-[1.05] text-[#EFE088] drop-shadow-[0_2px_4px_rgba(14,20,15,0.75)]">
              eat healthier <TinyDoodleStar className="w-3 h-3 -mt-1" />
            </p>
          </div>

          {/* 15. Top-Center-Left Filler: Blush Morning Tea & Macarons */}
          <CollagePrint
            photo={pBlushTea}
            className="left-[33.2%] top-[7.5%] w-[11.5%] z-10"
            aspectClass="aspect-[3/4]"
            tilt="-2.2deg"
            swayClass="cork-sway-a"
            swayDur="7.1s"
            swayDelay="-3.1s"
            kbClass="photo-living-2"
            kbDur="15.5s"
            kbDelay="-2s"
            delay={0.06}
            reduced={reduced}
            onOpenPhoto={onOpenPhoto}
          />

          {/* 3. Upper-Mid-Left Overlapping: Morning Tea */}
          <CollagePrint
            photo={pTea}
            className="left-[17.5%] top-[23.5%] w-[16.5%] z-10"
            aspectClass="aspect-[4/3]"
            tilt="-1.8deg"
            swayClass="cork-sway-a"
            swayDur="6.3s"
            swayDelay="-0.8s"
            kbClass="photo-living-2"
            kbDur="14.5s"
            kbDelay="-2s"
            delay={0.08}
            reduced={reduced}
            onOpenPhoto={onOpenPhoto}
          />

          {/* ANNOTATION: "take care of myself *" */}
          <p className="absolute left-[21.5%] top-[20.8%] z-30 -rotate-2 font-marker text-[16.5px] leading-tight text-[#EFE088] drop-shadow-[0_2px_5px_rgba(14,20,15,0.85)]">
            take care of myself <TinyDoodleStar className="w-3 h-3" />
          </p>

          {/* CRISP WHITE EDITORIAL QUOTE CLIPPING (Top Center) */}
          <motion.div
            initial={reduced ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="absolute left-[43.8%] top-[0.5%] w-[14.2%] z-20 -rotate-1"
          >
            <div className="bg-[#FAF7F0] px-3 py-3 text-center scrapbook-note-shadow border border-[#E5DEC9]">
              <p className="font-display font-semibold text-[15.5px] leading-[1.18] text-[#222E24]">
                Consistency is more important than perfection.
              </p>
              <p className="mt-1 font-marker text-[12px] text-[#5B6D5D]">
                — keep showing up ✦
              </p>
            </div>
          </motion.div>

          {/* 5. Top-Mid-Right: Sunlit Dual-Monitor IT Desk */}
          <CollagePrint
            photo={pDesk}
            className="left-[57.8%] top-[4.8%] w-[18.2%] z-10"
            aspectClass="aspect-[4/3]"
            tilt="2.2deg"
            swayClass="cork-sway-b"
            swayDur="7.1s"
            swayDelay="-3.2s"
            kbClass="photo-living-3"
            kbDur="16.5s"
            kbDelay="-3s"
            delay={0.1}
            reduced={reduced}
            onOpenPhoto={onOpenPhoto}
          />

          {/* ANNOTATION: "code + dean's list era" */}
          <p className="absolute left-[59.6%] top-[0.2%] z-30 -rotate-1 font-marker text-[17.5px] leading-tight text-[#EFE088] drop-shadow-[0_2px_4px_rgba(14,20,15,0.75)]">
            code + dean&apos;s list era ✦
          </p>

          {/* 13. Upper-Right Filler: Sheikh Zayed Grand Mosque, Abu Dhabi */}
          <CollagePrint
            photo={pAbuDhabi}
            className="left-[74%] top-[16.5%] w-[14.8%] z-20"
            aspectClass="aspect-[16/10]"
            tilt="-2.1deg"
            swayClass="cork-sway-a"
            swayDur="6.9s"
            swayDelay="-1.8s"
            kbClass="photo-living-1"
            kbDur="15s"
            kbDelay="-3.5s"
            delay={0.12}
            reduced={reduced}
            onOpenPhoto={onOpenPhoto}
          />

          {/* TORN YELLOW NOTEBOOK SCRAP (Top-Right) */}
          <motion.div
            initial={reduced ? false : { opacity: 0, rotate: 4, scale: 0.94 }}
            animate={{ opacity: 1, rotate: 2, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="absolute right-[0.6%] top-[0.4%] w-[14.8%] z-20"
          >
            <div className="yellow-scrap-paper torn-note-edge px-3.5 py-3.5 text-center scrapbook-note-shadow">
              <p className="font-handwriting font-bold text-[20px] leading-[1.02] text-[#222E24]">
                Dream bigger.
              </p>
              <p className="font-handwriting font-bold text-[23px] leading-[1.02] text-[#222E24]">
                Bigger.
              </p>
              <p className="font-handwriting font-bold text-[26px] leading-[1.02] text-[#222E24]">
                Bigger.
              </p>
              <p className="font-marker text-[25px] tracking-wide leading-[1.02] text-[#222E24] uppercase">
                BIGGER
              </p>
            </div>
          </motion.div>

          {/* 4. Far-Left Mid: Blush Peonies */}
          <CollagePrint
            photo={pPeony}
            className="left-[0.6%] top-[34.5%] w-[13.5%] z-10"
            aspectClass="aspect-[3/4]"
            tilt="1.8deg"
            swayClass="cork-sway-b"
            swayDur="6.5s"
            swayDelay="-1.9s"
            kbClass="photo-living-0"
            kbDur="14s"
            kbDelay="-5s"
            delay={0.14}
            reduced={reduced}
            onOpenPhoto={onOpenPhoto}
          />

          {/* SMALL WHITE QUOTE CARD (Mid-Left overlapping) */}
          <div className="absolute left-[0.5%] top-[53%] z-30 -rotate-2 max-w-[144px]">
            <div className="bg-[#FAF7F0] px-2.5 py-2 text-center scrapbook-note-shadow border border-[#E6DFCA]">
              <p className="font-serif text-[12px] leading-snug text-[#222E24]">
                Come on girl, this is your dream.
              </p>
            </div>
          </div>

          {/* 14. Mid-Left Pocket: Baguio Pine Sunrise */}
          <CollagePrint
            photo={pBaguio}
            className="left-[13%] top-[43.5%] w-[12.5%] z-20"
            aspectClass="aspect-[3/4]"
            tilt="-2.4deg"
            swayClass="cork-sway-a"
            swayDur="7.3s"
            swayDelay="-0.5s"
            kbClass="photo-living-3"
            kbDur="16s"
            kbDelay="-1.2s"
            delay={0.16}
            reduced={reduced}
            onOpenPhoto={onOpenPhoto}
          />

          {/* 11. Center-Left Pocket: Vietnamese Iced Coffee & Pink Blooms */}
          <CollagePrint
            photo={pVietnam}
            className="left-[24.2%] top-[42.5%] w-[13%] z-20"
            aspectClass="aspect-[3/4]"
            tilt="2.3deg"
            swayClass="cork-sway-b"
            swayDur="6.6s"
            swayDelay="-2.4s"
            kbClass="photo-living-0"
            kbDur="15s"
            kbDelay="-4.2s"
            delay={0.18}
            reduced={reduced}
            onOpenPhoto={onOpenPhoto}
          />

          {/* 6. Mid-Right: Finance & Wealth Planner */}
          <CollagePrint
            photo={pFin}
            className="left-[62.2%] top-[28.8%] w-[18.2%] z-10"
            aspectClass="aspect-[4/3]"
            tilt="-2.2deg"
            swayClass="cork-sway-a"
            swayDur="7.2s"
            swayDelay="-0.6s"
            kbClass="photo-living-1"
            kbDur="15.5s"
            kbDelay="-2.5s"
            delay={0.18}
            reduced={reduced}
            onOpenPhoto={onOpenPhoto}
          />

          {/* ANNOTATION: "BUILD WEALTH & FREEDOM" */}
          <p className="absolute left-[63.5%] top-[54.8%] z-30 -rotate-2 font-marker text-[16px] leading-[1.06] text-[#EFE088] drop-shadow-[0_2px_5px_rgba(14,20,15,0.85)]">
            BUILD WEALTH
            <br />
            &amp; FREEDOM <TinyDoodleStar className="w-3 h-3" />
          </p>

          {/* 9. Far Right: Sunlit Dream Solo WFH Desk */}
          <CollagePrint
            photo={pApt}
            className="right-[0.5%] top-[30.5%] w-[18.8%] z-20"
            aspectClass="aspect-[4/3]"
            tilt="2.6deg"
            swayClass="cork-sway-b"
            swayDur="6.9s"
            swayDelay="-4.1s"
            kbClass="photo-living-2"
            kbDur="17s"
            kbDelay="-6s"
            delay={0.2}
            reduced={reduced}
            onOpenPhoto={onOpenPhoto}
          />

          {/* ANNOTATION (Far Right) */}
          <div className="absolute right-[1%] top-[55.5%] z-30 text-right rotate-1">
            <p className="font-marker text-[16.5px] leading-[1.08] text-[#EFE088] drop-shadow-[0_2px_5px_rgba(14,20,15,0.85)]">
              dream WFH desk &amp; solo space?
              <br />
              <span className="text-[14px] text-[#F5ECBA]">(before 2028)</span>
            </p>
          </div>

          {/* ==============================================================
              CENTERPIECE: ORGANIC BUTTER-YELLOW BLOB + EMBROIDERED 2☀27 PATCH
             ============================================================== */}
          <motion.div
            style={{ y: subtleLift }}
            initial={reduced ? false : { opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-1/2 top-[47%] -translate-x-1/2 -translate-y-1/2 z-30 w-[308px] xl:w-[338px]"
          >
            <div className="relative px-7 pt-6 pb-8 text-center">
              <YellowCenterpieceBlob className="absolute inset-0 w-full h-full sticker-shadow" />

              <CutoutStar
                className="w-12 h-12 absolute -top-5 -left-4 z-20"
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
                <Embroidered2027Patch className="w-[222px] xl:w-[248px] h-auto -mt-2 -rotate-2" />

                <h1 className="mt-1 font-marker text-[38px] xl:text-[43px] leading-[0.94] tracking-[0.04em] text-[#354638] uppercase">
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

          {/* 7. Bottom-Left: Hong Kong Victoria Peak */}
          <CollagePrint
            photo={pTravel}
            className="left-[0.6%] bottom-[5.8%] w-[19.5%] z-20"
            aspectClass="aspect-[4/3]"
            tilt="-2.8deg"
            swayClass="cork-sway-a"
            swayDur="6.7s"
            swayDelay="-2.9s"
            kbClass="photo-living-3"
            kbDur="15s"
            kbDelay="-4s"
            delay={0.22}
            reduced={reduced}
            onOpenPhoto={onOpenPhoto}
          />

          {/* ANNOTATION (Bottom-Left): Manifested Travel Itinerary */}
          <div className="absolute left-[1%] bottom-[0%] z-30 -rotate-1">
            <p className="font-marker text-[15.5px] leading-[1.06] text-[#EFE088] drop-shadow-[0_2px_4px_rgba(14,20,15,0.8)]">
              HK · Vietnam · Abu Dhabi
              <br />
              Legazpi &amp; Baguio ✦
            </p>
          </div>

          {/* 8. Bottom-Mid-Left: Fashion Fits */}
          <CollagePrint
            photo={pFits}
            className="left-[19.8%] bottom-[4.5%] w-[16%] z-10"
            aspectClass="aspect-[4/3]"
            tilt="2deg"
            swayClass="cork-sway-b"
            swayDur="7.5s"
            swayDelay="-1.4s"
            kbClass="photo-living-0"
            kbDur="16s"
            kbDelay="-1.5s"
            delay={0.24}
            reduced={reduced}
            onOpenPhoto={onOpenPhoto}
          />

          {/* PUFFY CLOUD DOODLE STICKER */}
          <motion.div
            initial={reduced ? false : { opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="absolute left-[34.2%] bottom-[2.8%] z-30"
          >
            <CloudDoodleSticker rotate={-4} className="w-[154px] h-[96px]">
              <p className="font-marker text-[15px] leading-[1.12] text-[#B97B76] tracking-wide">
                don&apos;t
                <br />
                overthink
                <br />
                it ♡
              </p>
            </CloudDoodleSticker>
          </motion.div>

          {/* 12. Lower-Center-Right Pocket: Mount Mayon, Legazpi */}
          <CollagePrint
            photo={pLegazpi}
            className="left-[47.8%] bottom-[17%] w-[16.2%] z-10"
            aspectClass="aspect-[4/3]"
            tilt="-2deg"
            swayClass="cork-sway-a"
            swayDur="6.9s"
            swayDelay="-1.1s"
            kbClass="photo-living-2"
            kbDur="16s"
            kbDelay="-3s"
            delay={0.25}
            reduced={reduced}
            onOpenPhoto={onOpenPhoto}
          />

          {/* CRISP WHITE HANDWRITTEN QUOTE CARD */}
          <motion.div
            initial={reduced ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.26 }}
            className="absolute left-[50.8%] bottom-[2%] w-[19.5%] z-20 rotate-1"
          >
            <div className="bg-[#FAF7F0] px-3.5 py-3 scrapbook-note-shadow border border-[#E6DFCA]">
              <p className="font-handwriting text-[17.5px] leading-[1.16] text-[#B16E6A]">
                Everything I dream of is already on its way to me — trust the
                timing &amp; stay passionate.
              </p>
            </div>
          </motion.div>

          {/* 10. Bottom-Right-Mid: Champagne Celebration */}
          <CollagePrint
            photo={pToast}
            className="left-[70.4%] bottom-[5%] w-[13.6%] z-20"
            aspectClass="aspect-[3/4]"
            tilt="-2.4deg"
            swayClass="cork-sway-a"
            swayDur="6.4s"
            swayDelay="-3.6s"
            kbClass="photo-living-1"
            kbDur="14.5s"
            kbDelay="-5.5s"
            delay={0.28}
            reduced={reduced}
            onOpenPhoto={onOpenPhoto}
          />

          {/* 16. Far Bottom-Right Pocket: Radiant Blush Daisies */}
          <CollagePrint
            photo={pDaisies}
            className="right-[0.6%] bottom-[6.8%] w-[16.4%] z-10"
            aspectClass="aspect-[4/3]"
            tilt="2.3deg"
            swayClass="cork-sway-b"
            swayDur="7.2s"
            swayDelay="-2.2s"
            kbClass="photo-living-3"
            kbDur="15.5s"
            kbDelay="-1.8s"
            delay={0.3}
            reduced={reduced}
            onOpenPhoto={onOpenPhoto}
          />

          {/* BOTTOM-RIGHT ANNOTATION + STAR */}
          <p className="absolute right-[1.2%] bottom-[0.4%] z-30 -rotate-2 font-marker text-[19px] tracking-wide text-[#EFE088] drop-shadow-[0_2px_4px_rgba(14,20,15,0.8)]">
            BIG WINS BEFORE 2028 ★
          </p>

          {/* Extra scattered hand-cut cream paper stars */}
          <CutoutStar className="w-8 h-8 absolute left-[76.4%] top-[2%] z-30" fill="#F5ECBA" rotate={12} />
          <CutoutStar className="w-9 h-9 absolute left-[20.5%] bottom-[1.5%] z-30" fill="#EFE088" rotate={-16} />
          <CutoutStar className="w-8 h-8 absolute right-[1.5%] top-[26.5%] z-30" fill="#F7EFB9" rotate={22} />
          <TinyDoodleStar className="w-4 h-4 absolute left-[41%] bottom-[16%] z-30" />
          <TinyDoodleStar className="w-3.5 h-3.5 absolute right-[18%] bottom-[4%] z-30" />
        </div>

        {/* =================================================================
            MOBILE & COMPACT TABLET COLLAGE HERO (< lg)
           ================================================================= */}
        <div className="lg:hidden mt-4 relative">
          {/* Top overlapping photo strip */}
          <div className="grid grid-cols-3 gap-1.5 items-end px-0.5">
            {[pFit, pBowl, pDesk].map(
              (ph, idx) =>
                ph && (
                  <div
                    key={ph.id}
                    onClick={() => onOpenPhoto(ph)}
                    className={`${
                      idx === 0 ? "-rotate-2" : idx === 1 ? "rotate-2 -mt-2" : "-rotate-1"
                    } bg-[#FAF6EB]/95 p-[2.5px] rounded-[2px] collage-photo-shadow cursor-pointer`}
                  >
                    <div className="relative aspect-square overflow-hidden rounded-[2px]">
                      <img
                        src={ph.src}
                        alt={ph.title}
                        className={`h-full w-full object-cover aesthetic-film-photo photo-living-${idx}`}
                      />
                      <div className="pointer-events-none absolute inset-0 aesthetic-film-overlay" />
                    </div>
                  </div>
                )
            )}
          </div>

          {/* Centerpiece Yellow Blob + Embroidered 2☀27 Patch */}
          <div className="relative mx-auto -my-5 z-20 max-w-[300px] px-7 py-7 text-center">
            <YellowCenterpieceBlob className="absolute inset-0 w-full h-full sticker-shadow" />
            <CutoutStar className="w-10 h-10 absolute -top-3 -left-2 z-20" fill="#F7EFB9" rotate={-14} />
            <CutoutStar className="w-9 h-9 absolute -bottom-2 -right-2 z-20" fill="#F5ECBA" rotate={16} />
            <div className="relative z-10 flex flex-col items-center">
              <Embroidered2027Patch className="w-[205px] h-auto -rotate-2" />
              <h1 className="mt-1.5 font-marker text-[36px] leading-[0.95] tracking-[0.04em] text-[#354638] uppercase">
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
          <div className="grid grid-cols-3 gap-1.5 items-start px-0.5 pt-2">
            {pTravel && (
              <div
                onClick={() => onOpenPhoto(pTravel)}
                className="rotate-2 bg-[#FAF6EB]/95 p-[2.5px] rounded-[2px] collage-photo-shadow cursor-pointer"
              >
                <div className="relative aspect-square overflow-hidden rounded-[2px]">
                  <img
                    src={pTravel.src}
                    alt={pTravel.title}
                    className="h-full w-full object-cover aesthetic-film-photo photo-living-3"
                  />
                  <div className="pointer-events-none absolute inset-0 aesthetic-film-overlay" />
                </div>
              </div>
            )}
            <div className="yellow-scrap-paper torn-note-edge px-2.5 py-3 text-center scrapbook-note-shadow -rotate-2 mt-2">
              <p className="font-handwriting font-bold text-base leading-tight text-[#222E24]">
                Dream bigger.
                <br />
                BIGGER.
              </p>
            </div>
            {pAbuDhabi && (
              <div
                onClick={() => onOpenPhoto(pAbuDhabi)}
                className="-rotate-2 bg-[#FAF6EB]/95 p-[2.5px] rounded-[2px] collage-photo-shadow cursor-pointer"
              >
                <div className="relative aspect-square overflow-hidden rounded-[2px]">
                  <img
                    src={pAbuDhabi.src}
                    alt={pAbuDhabi.title}
                    className="h-full w-full object-cover aesthetic-film-photo photo-living-0"
                  />
                  <div className="pointer-events-none absolute inset-0 aesthetic-film-overlay" />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom CTA & Daily Affirmation Strip */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.18 }}
          className="mt-4 sm:mt-5 relative rounded-xl border border-[#DDD4BE] bg-[#FAF6EB]/96 px-4 py-3 sm:px-5 sm:py-3.5 scrapbook-note-shadow"
        >
          <WashiTape
            style="gingham"
            rotate={-3}
            className="hidden sm:block absolute -top-2.5 left-12 w-20 h-4"
          />

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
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

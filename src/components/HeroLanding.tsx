"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowDown,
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
  BlueDaisy,
  DieCutSparkle,
  FloatingSparkles,
  MagneticWords,
  OvalQuoteSticker,
  PushPin,
  SatinBow,
  WashiTape,
} from "@/components/decor/ScrapbookDecor";
import type { PhotoBoardItem } from "@/types/vision";

interface HeroLandingProps {
  displayName: string;
  onUpdateName: (name: string) => void;
  dailyAffirmation: string;
  onShuffleAffirmation: () => void;
  onPinAffirmation: (quote: string) => void;
  heroPhotos: PhotoBoardItem[];
  onExplore: () => void;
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
  onExplore,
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
  const collageY = useTransform(scrollY, [0, 500], [0, reduced ? 0 : -28]);
  const secondaryY = useTransform(scrollY, [0, 500], [0, reduced ? 0 : 18]);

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

  const [p0, p1, p2, p3, p4] = heroPhotos;

  return (
    <section className="relative overflow-hidden pt-6 pb-8 sm:pt-9 sm:pb-11 lg:pt-10 lg:pb-12">
      <FloatingSparkles />

      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Pinned Buttercream Dateline Ribbon */}
        <div className="relative flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#FFFDF5]/95 border border-[#C4D7EC] px-4 py-2.5 sm:px-6 text-xs tracking-[0.16em] text-[#4A6B9B] uppercase scrapbook-note-shadow">
          <PushPin
            variant="rose-gold"
            size="sm"
            className="hidden sm:inline-block absolute -top-2.5 left-4"
          />
          <PushPin
            variant="blush"
            size="sm"
            className="hidden sm:inline-block absolute -top-2.5 right-4"
          />

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <BlueDaisy className="w-4 h-4" color="#4E6FA8" />
              <span className="font-medium">Personal Manifestation Corkboard</span>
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
              className="hidden sm:inline-flex items-center gap-1 rounded-full border border-[#C4D7EC] bg-[#EEF5FD] px-2.5 py-0.5 text-[10px] tracking-[0.12em] text-[#3B5988] hover:bg-[#FCE3EC] hover:border-[#E69CB5]/60 transition-colors cursor-pointer"
            >
              {motionPaused ? (
                <>
                  <Play className="w-2.5 h-2.5 text-[#4E6FA8]" />
                  <span>Motion Off</span>
                </>
              ) : (
                <>
                  <Pause className="w-2.5 h-2.5 text-[#4E6FA8]" />
                  <span>Living Motion</span>
                </>
              )}
            </button>
          </div>

          {/* Personalized Greeting (editable privately) */}
          <div className="flex items-center gap-2 normal-case tracking-normal text-sm text-[#2F4B78]">
            <span className="font-serif italic text-[#5B7AA9]">{greeting},</span>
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
                  className="w-28 rounded-full border border-[#7FA3CB] bg-[#FFFEFC] px-2.5 py-0.5 text-sm font-medium text-[#2F4B78] focus:outline-none focus:ring-2 focus:ring-[#DCE9F7]"
                />
                <button
                  type="submit"
                  aria-label="Save name"
                  className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#DCE9F7] text-[#2F4B78] hover:bg-[#4E6FA8] hover:text-[#FFFDF5] transition-colors cursor-pointer"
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
                className="group inline-flex items-center gap-1.5 rounded-full bg-[#FCE3EC] px-3 py-0.5 font-serif italic text-[#2F4B78] border border-[#F3C4D5] hover:border-[#6D94BE] transition-colors cursor-pointer"
              >
                <span>{displayName}</span>
                <Pencil className="w-3 h-3 text-[#4E6FA8] opacity-70 group-hover:opacity-100" />
              </button>
            )}
          </div>
        </div>

        {/* Main Editorial Corkboard Hero Split */}
        <div className="mt-8 lg:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-7 items-center">
          {/* Left Buttercream Hand-Drawn Blue Daisy Stationery Hero Card */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative z-10"
          >
            <div className="relative rounded-[6px] buttercream-daisy-paper border border-[#E7DEC0] px-6 py-8 sm:px-9 sm:py-10 lg:px-10 lg:py-11 polaroid-shadow lg:-rotate-[0.8deg] text-center lg:text-left overflow-visible">
              {/* Top pushpin, powder-blue washi tape & scattered blue daisy doodles */}
              <PushPin
                variant="rose-gold"
                className="absolute -top-3 left-1/2 -translate-x-1/2 z-20"
              />
              <WashiTape
                style="champagne"
                rotate={18}
                className="hidden sm:block absolute -top-2.5 -right-5 w-20 h-5 z-20"
              />
              <BlueDaisy
                variant={0}
                className="w-11 h-11 absolute top-4 right-5 opacity-75 rotate-12"
              />
              <BlueDaisy
                variant={1}
                className="w-7 h-7 absolute top-16 right-16 opacity-60 -rotate-12"
              />
              <BlueDaisy
                variant={2}
                className="hidden sm:block w-9 h-9 absolute bottom-5 right-6 opacity-70 rotate-6"
              />
              <BlueDaisy
                variant={1}
                className="hidden sm:block w-6 h-6 absolute top-7 left-5 opacity-55 -rotate-6"
              />

              {/* Glossy Die-Cut Pink Sparkle Sticker & Retro Oval Sticker */}
              <DieCutSparkle className="w-8 h-8 absolute -top-3.5 -left-3.5 z-20" />
              <OvalQuoteSticker
                line1="i don't know"
                line2="failures ✦"
                rotate={7}
                className="hidden sm:inline-flex absolute -bottom-5 right-10 z-30"
              />

              <div className="flex justify-center lg:justify-start mb-2">
                <SatinBow animated className="w-18 h-12 sm:w-20 sm:h-14" />
              </div>

              <p className="font-handwriting text-xl sm:text-2xl text-[#4E6FA8] mb-1">
                consistency is more important than perfection ♡
              </p>

              <h1 className="font-display text-5xl sm:text-7xl xl:text-[5.25rem] leading-[0.94] tracking-[-0.02em] text-[#2F4B78] font-medium">
                Becoming{" "}
                <span className="italic font-normal text-[#5C86BA] relative inline-block">
                  Her
                  <span className="absolute -top-3 -right-6">
                    <DieCutSparkle className="w-6 h-6" />
                  </span>
                </span>
              </h1>

              <p className="mt-4 font-serif italic text-xl sm:text-2xl text-[#446394] max-w-lg mx-auto lg:mx-0 leading-relaxed">
                Everything I dream of is already on its way to me.
              </p>

              <p className="mt-3 text-sm sm:text-[15px] text-[#55719D] max-w-md mx-auto lg:mx-0 leading-relaxed">
                Pinned onto my personal corkboard: soft mornings, sunlit travels,
                academics, quiet wealth, and every promise I am keeping before
                2028.
              </p>

              {/* Primary CTA Buttons */}
              <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <motion.button
                  type="button"
                  onClick={onExplore}
                  whileHover={reduced ? undefined : { y: -2, scale: 1.015 }}
                  whileTap={reduced ? undefined : { scale: 0.985 }}
                  className="group relative inline-flex items-center gap-2.5 rounded-full bg-[#3D5D8F] px-6 sm:px-7 py-3 text-sm font-medium tracking-wide text-[#FFFDF5] shadow-[0_10px_24px_-6px_rgba(47,75,120,0.42)] hover:bg-[#314D7A] transition-colors cursor-pointer"
                >
                  <span>Explore My Vision Board</span>
                  <ArrowDown className="w-4 h-4 text-[#FCE3EC] transition-transform group-hover:translate-y-0.5" />
                </motion.button>

                <button
                  type="button"
                  onClick={onOpenGoals}
                  className="inline-flex items-center gap-2 rounded-full border border-[#8BAAD0] bg-[#FFFDF5] px-5 py-3 text-sm font-medium text-[#2F4B78] shadow-xs hover:bg-[#FCE3EC] hover:border-[#E69CB5] transition-colors cursor-pointer"
                >
                  <Target className="w-4 h-4 text-[#5A82B5]" />
                  <span>Goals Before 2028</span>
                  <span className="ml-0.5 rounded-full bg-[#FCE3EC] px-2 py-0.5 text-[11px] font-semibold text-[#2F4B78]">
                    {achievedGoalsCount}/{totalGoalsCount}
                  </span>
                </button>
              </div>

              {/* Locker-Inspired Magnetic Poetry Word Tiles */}
              <div className="mt-6 pt-4 border-t border-[#C4D7EC]/65 flex justify-center lg:justify-start">
                <MagneticWords
                  words={[
                    "CONSISTENCY",
                    "OVER",
                    "PERFECTION",
                    "ACADEMICS",
                    "FINANCE",
                    "BEFORE 2028",
                  ]}
                />
              </div>
            </div>
          </motion.div>

          {/* Right Overlapping Physical Polaroid Collage Pinned Directly onto Cork */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-[560px] h-[390px] sm:h-[460px] lg:h-[485px]">
              {/* Hand-drawn Blue Daisies & Die-Cut Sparkles tucked around Polaroids */}
              <BlueDaisy
                variant={1}
                className="w-14 h-14 absolute -top-2 right-10 sm:right-14 rotate-12 opacity-80 z-0"
              />
              <DieCutSparkle className="w-8 h-8 absolute bottom-6 left-2 z-30" />
              <DieCutSparkle className="w-6 h-6 absolute top-14 -left-1 z-30" />

              {/* Collage Photo 1 — Back Left */}
              {p1 && (
                <motion.div
                  style={{ y: secondaryY }}
                  initial={reduced ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.75, delay: 0.1 }}
                  className="absolute left-1 sm:left-3 top-6 w-[44%] sm:w-[43%] z-10 hover:z-30 group"
                >
                  <div
                    style={
                      {
                        "--base-tilt": "-6.5deg",
                        "--sway-dur": "6.4s",
                        "--sway-delay": "-1.2s",
                      } as React.CSSProperties
                    }
                    className="cork-sway-a bg-[#FFFDF8] p-2 pb-7 sm:p-2.5 sm:pb-8 rounded-[3px] polaroid-shadow transition-transform duration-300 group-hover:scale-[1.03]"
                  >
                    <PushPin
                      variant="champagne"
                      size="sm"
                      className="absolute -top-2.5 left-1/2 -translate-x-1/2 z-20"
                    />
                    <div className="relative aspect-[3/4] overflow-hidden bg-[#E7F0FA]">
                      <img
                        src={p1.src}
                        alt={p1.title}
                        style={
                          { "--kb-dur": "15s", "--kb-delay": "-2s" } as React.CSSProperties
                        }
                        className="h-full w-full object-cover photo-living-1"
                      />
                    </div>
                    <p className="mt-1.5 text-center font-handwriting text-sm sm:text-base text-[#3D5D8F] truncate">
                      {p1.caption}
                    </p>
                  </div>
                </motion.div>
              )}

              {/* Collage Photo 2 — Back Right */}
              {p2 && (
                <motion.div
                  style={{ y: secondaryY }}
                  initial={reduced ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.75, delay: 0.18 }}
                  className="absolute right-1 sm:right-2 top-3 w-[43%] sm:w-[42%] z-10 hover:z-30 group"
                >
                  <div
                    style={
                      {
                        "--base-tilt": "6deg",
                        "--sway-dur": "7.1s",
                        "--sway-delay": "-3.4s",
                      } as React.CSSProperties
                    }
                    className="cork-sway-b bg-[#FFFDF8] p-2 pb-7 sm:p-2.5 sm:pb-8 rounded-[3px] polaroid-shadow transition-transform duration-300 group-hover:scale-[1.03]"
                  >
                    <WashiTape
                      style="blush"
                      rotate={7}
                      className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-5"
                    />
                    <div className="relative aspect-[3/4] overflow-hidden bg-[#E7F0FA]">
                      <img
                        src={p2.src}
                        alt={p2.title}
                        style={
                          {
                            "--kb-dur": "16.5s",
                            "--kb-delay": "-5s",
                          } as React.CSSProperties
                        }
                        className="h-full w-full object-cover photo-living-2"
                      />
                    </div>
                    <p className="mt-1.5 text-center font-handwriting text-sm sm:text-base text-[#3D5D8F] truncate">
                      {p2.caption}
                    </p>
                  </div>
                </motion.div>
              )}

              {/* Collage Photo 3 — Centerpiece Hero Polaroid */}
              {p0 && (
                <motion.div
                  style={{ y: collageY }}
                  initial={reduced ? false : { opacity: 0, scale: 0.94, y: 18 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.85, delay: 0.24 }}
                  className="absolute left-1/2 -translate-x-1/2 top-8 sm:top-10 w-[48%] sm:w-[46%] z-20 hover:z-30 group"
                >
                  <div
                    style={
                      {
                        "--base-tilt": "-1.4deg",
                        "--sway-dur": "6.8s",
                        "--sway-delay": "-0.5s",
                      } as React.CSSProperties
                    }
                    className="cork-sway-a bg-[#FFFDF8] p-2.5 pb-6 sm:p-3 sm:pb-7 rounded-[3px] polaroid-shadow transition-transform duration-300 group-hover:scale-[1.03]"
                  >
                    <PushPin
                      variant="blush"
                      className="absolute -top-3 left-1/2 -translate-x-1/2 z-30"
                    />
                    <div className="relative aspect-[3/4] overflow-hidden bg-[#E7F0FA]">
                      <img
                        src={p0.src}
                        alt={p0.title}
                        style={
                          { "--kb-dur": "14s", "--kb-delay": "0s" } as React.CSSProperties
                        }
                        className="h-full w-full object-cover photo-living-0"
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Collage Photo 4 — Small Tucked Square */}
              {p3 && (
                <motion.div
                  initial={reduced ? false : { opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.34 }}
                  className="hidden sm:block absolute bottom-2 left-10 w-[30%] z-30 group"
                >
                  <div
                    style={
                      {
                        "--base-tilt": "-5deg",
                        "--sway-dur": "5.9s",
                        "--sway-delay": "-2.6s",
                      } as React.CSSProperties
                    }
                    className="cork-sway-b bg-[#FFFDF8] p-1.5 pb-5 rounded-[3px] polaroid-shadow"
                  >
                    <PushPin
                      variant="pearl"
                      size="sm"
                      className="absolute -top-2.5 left-1/2 -translate-x-1/2"
                    />
                    <div className="aspect-square overflow-hidden bg-[#E7F0FA]">
                      <img
                        src={p3.src}
                        alt={p3.title}
                        style={
                          {
                            "--kb-dur": "13.5s",
                            "--kb-delay": "-3s",
                          } as React.CSSProperties
                        }
                        className="h-full w-full object-cover photo-living-3"
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Collage Photo 5 — Small Right Accent */}
              {p4 && (
                <motion.div
                  initial={reduced ? false : { opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.38 }}
                  className="absolute bottom-3 right-3 sm:right-6 w-[32%] sm:w-[29%] z-30 group"
                >
                  <div
                    style={
                      {
                        "--base-tilt": "7.5deg",
                        "--sway-dur": "6.2s",
                        "--sway-delay": "-4.1s",
                      } as React.CSSProperties
                    }
                    className="cork-sway-a bg-[#FFFDF8] p-1.5 pb-5 rounded-[3px] polaroid-shadow"
                  >
                    <WashiTape
                      style="gingham"
                      rotate={-6}
                      className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-14 h-4"
                    />
                    <div className="aspect-square overflow-hidden bg-[#E7F0FA]">
                      <img
                        src={p4.src}
                        alt={p4.title}
                        style={
                          {
                            "--kb-dur": "15.5s",
                            "--kb-delay": "-6s",
                          } as React.CSSProperties
                        }
                        className="h-full w-full object-cover photo-living-1"
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Locker-Style Blush Pink Affirmation Sticky Note Written in Blue Ink */}
              <motion.div
                initial={reduced ? false : { opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.44 }}
                className="absolute bottom-0 sm:bottom-1 left-1/2 -translate-x-1/2 z-30 max-w-[205px]"
              >
                <div
                  style={
                    {
                      "--base-tilt": "3deg",
                      "--sway-dur": "5.5s",
                      "--sway-delay": "-1.8s",
                    } as React.CSSProperties
                  }
                  className="cork-sway-b bg-[#FCE3EC] border border-[#F2C3D4] px-4 py-2.5 rounded-[2px] scrapbook-note-shadow"
                >
                  <WashiTape
                    style="champagne"
                    rotate={-2}
                    className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-14 h-4"
                  />
                  <p className="font-handwriting text-[17px] leading-snug text-[#395B8E] text-center font-medium">
                    today will be a good day — yes this is an affirmation ♡
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Daily Affirmation Pinned Buttercream Ribbon */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-9 sm:mt-11 relative rounded-xl border border-[#C4D7EC] bg-[#FFFDF5]/96 px-5 py-4 sm:px-8 sm:py-5 scrapbook-note-shadow"
        >
          <PushPin
            variant="champagne"
            size="sm"
            className="absolute -top-2.5 left-5"
          />
          <PushPin
            variant="blush"
            size="sm"
            className="absolute -top-2.5 right-5"
          />
          <WashiTape
            style="gingham"
            rotate={-3}
            className="hidden sm:block absolute -top-3 left-20 w-20 h-5"
          />
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-3.5">
              <div className="mt-0.5 sm:mt-0 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E7F0FA] border border-[#C4D7EC] text-[#4E6FA8]">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#5B7AA9]">
                  <span>Today’s Affirmation</span>
                  <span aria-hidden="true">·</span>
                  <span>{todayLabel}</span>
                </div>
                <p className="mt-0.5 font-display italic text-xl sm:text-2xl text-[#2F4B78] leading-snug">
                  “{dailyAffirmation}”
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
              <button
                type="button"
                onClick={onShuffleAffirmation}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#C4D7EC] bg-[#FFFDF5] px-3.5 py-2 text-xs font-medium text-[#3B5988] hover:bg-[#E7F0FA] transition-colors cursor-pointer"
                title="Show another daily affirmation"
              >
                <RefreshCw className="w-3.5 h-3.5 text-[#5A82B5]" />
                <span>Refresh</span>
              </button>
              <button
                type="button"
                onClick={handlePin}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#FCE3EC] border border-[#F2C3D4] px-3.5 py-2 text-xs font-medium text-[#2F4B78] hover:bg-[#F9D2E0] transition-colors cursor-pointer"
                title="Pin this affirmation onto your corkboard as a handwritten note"
              >
                {pinnedPulse ? (
                  <>
                    <Heart className="w-3.5 h-3.5 fill-[#E69CB5] text-[#E69CB5]" />
                    <span>Pinned!</span>
                  </>
                ) : (
                  <>
                    <Edit3 className="w-3.5 h-3.5 text-[#4E6FA8]" />
                    <span>Pin as Note</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

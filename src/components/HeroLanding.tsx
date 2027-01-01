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
  FloatingSparkles,
  PressedFlower,
  PushPin,
  SatinBow,
  TinySparkle,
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
        {/* Pinned Cream Stationery Dateline Ribbon */}
        <div className="relative flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#FFF9F5]/95 border border-[#EAD8C0] px-4 py-2.5 sm:px-6 text-xs tracking-[0.18em] text-[#7D6161] uppercase scrapbook-note-shadow">
          <PushPin
            variant="rose-gold"
            size="sm"
            className="hidden sm:inline-block absolute -top-2.5 left-4"
          />
          <PushPin
            variant="pearl"
            size="sm"
            className="hidden sm:inline-block absolute -top-2.5 right-4"
          />

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <TinySparkle className="w-3.5 h-3.5" color="#C98F9F" />
              <span>Personal Manifestation Corkboard</span>
            </div>

            <button
              type="button"
              onClick={onToggleMotion}
              aria-pressed={!motionPaused}
              title={motionPaused ? "Resume living photo motion" : "Pause living photo motion"}
              className="hidden sm:inline-flex items-center gap-1 rounded-full border border-[#EAD8C0] bg-[#FFFEFC] px-2.5 py-0.5 text-[10px] tracking-[0.12em] text-[#7D6161] hover:bg-[#FCEEF2] hover:text-[#503C3C] transition-colors cursor-pointer"
            >
              {motionPaused ? (
                <>
                  <Play className="w-2.5 h-2.5 text-[#C98F9F]" />
                  <span>Motion Off</span>
                </>
              ) : (
                <>
                  <Pause className="w-2.5 h-2.5 text-[#C98F9F]" />
                  <span>Living Motion</span>
                </>
              )}
            </button>
          </div>

          {/* Personalized Greeting (editable privately) */}
          <div className="flex items-center gap-2 normal-case tracking-normal text-sm text-[#503C3C]">
            <span className="font-serif italic text-[#8A6B6B]">{greeting},</span>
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
                  className="w-28 rounded-full border border-[#C98F9F]/50 bg-[#FFFEFC] px-2.5 py-0.5 text-sm font-medium text-[#503C3C] focus:outline-none focus:ring-2 focus:ring-[#F8DCE3]"
                />
                <button
                  type="submit"
                  aria-label="Save name"
                  className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#F8DCE3] text-[#503C3C] hover:bg-[#C98F9F] hover:text-[#FFFEFC] transition-colors cursor-pointer"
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
                className="group inline-flex items-center gap-1.5 rounded-full bg-[#FCEEF2] px-3 py-0.5 font-serif italic text-[#503C3C] border border-[#F8DCE3] hover:border-[#C98F9F]/50 transition-colors cursor-pointer"
              >
                <span>{displayName}</span>
                <Pencil className="w-3 h-3 text-[#C98F9F] opacity-70 group-hover:opacity-100" />
              </button>
            )}
          </div>
        </div>

        {/* Main Editorial Corkboard Hero Split */}
        <div className="mt-8 lg:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-7 items-center">
          {/* Left Editorial Title Sheet — Pinned Cotton Stationery Card on Cork */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative z-10"
          >
            <div className="relative rounded-[4px] bg-gradient-to-br from-[#FFFEFC] via-[#FFF9F5] to-[#FCEEF2]/65 border border-[#EAD8C0]/80 px-6 py-8 sm:px-9 sm:py-10 lg:px-10 lg:py-11 polaroid-shadow lg:-rotate-[0.8deg] text-center lg:text-left">
              {/* Top center pearl pushpin + top-right washi tape */}
              <PushPin
                variant="pearl"
                className="absolute -top-3 left-1/2 -translate-x-1/2 z-20"
              />
              <WashiTape
                style="blush"
                rotate={18}
                className="hidden sm:block absolute -top-2.5 -right-5 w-20 h-5 z-20"
              />
              <PressedFlower
                variant="rose"
                className="hidden sm:block w-14 h-14 absolute -bottom-4 -right-4 rotate-12 opacity-90 z-20"
              />

              <div className="flex justify-center lg:justify-start mb-2.5">
                <SatinBow animated className="w-20 h-14 sm:w-22 sm:h-15" />
              </div>

              <p className="font-handwriting text-xl sm:text-2xl text-[#C98F9F] mb-1">
                a love letter to my future self ♡
              </p>

              <h1 className="font-display text-5xl sm:text-7xl xl:text-[5.25rem] leading-[0.94] tracking-[-0.02em] text-[#503C3C] font-medium">
                Becoming{" "}
                <span className="italic font-normal text-[#C98F9F] relative inline-block">
                  Her
                  <span className="absolute -top-2 -right-5">
                    <TinySparkle className="w-4 h-4 sm:w-5 sm:h-5" color="#DFBA99" />
                  </span>
                </span>
              </h1>

              <p className="mt-4 font-serif italic text-xl sm:text-2xl text-[#6D5454] max-w-lg mx-auto lg:mx-0 leading-relaxed">
                Everything I dream of is already on its way to me.
              </p>

              <p className="mt-3 text-sm sm:text-[15px] text-[#7D6464] max-w-md mx-auto lg:mx-0 leading-relaxed">
                Pinned onto my personal corkboard: soft mornings, sunlit travels,
                quiet discipline, fresh blooms, and the woman I am gracefully
                stepping into.
              </p>

              {/* Primary CTA Buttons */}
              <div className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <motion.button
                  type="button"
                  onClick={onExplore}
                  whileHover={reduced ? undefined : { y: -2, scale: 1.015 }}
                  whileTap={reduced ? undefined : { scale: 0.985 }}
                  className="group relative inline-flex items-center gap-2.5 rounded-full bg-[#503C3C] px-6 sm:px-7 py-3 text-sm font-medium tracking-wide text-[#FFF9F5] shadow-[0_10px_24px_-6px_rgba(80,60,60,0.38)] hover:bg-[#614949] transition-colors cursor-pointer"
                >
                  <span>Explore My Vision Board</span>
                  <ArrowDown className="w-4 h-4 text-[#F8DCE3] transition-transform group-hover:translate-y-0.5" />
                </motion.button>

                <button
                  type="button"
                  onClick={onOpenGoals}
                  className="inline-flex items-center gap-2 rounded-full border border-[#C98F9F]/45 bg-[#FFFEFC] px-5 py-3 text-sm font-medium text-[#503C3C] shadow-xs hover:bg-[#FCEEF2] hover:border-[#C98F9F] transition-colors cursor-pointer"
                >
                  <Target className="w-4 h-4 text-[#C98F9F]" />
                  <span>Goals Before 2028</span>
                  <span className="ml-0.5 rounded-full bg-[#F8DCE3] px-2 py-0.5 text-[11px] font-semibold text-[#503C3C]">
                    {achievedGoalsCount}/{totalGoalsCount}
                  </span>
                </button>
              </div>

              {/* Subtle Curated Footnote */}
              <div className="mt-6 pt-4 border-t border-[#EAD8C0]/70 flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-1.5 text-xs text-[#8B6F6F]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C98F9F]" />
                  5 Curated Dream Chapters
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#EAD8C0]" />
                  Academics · Finance · Before 2028
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F8DCE3] ring-1 ring-[#C98F9F]/50" />
                  Private Local Storage
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Overlapping Physical Polaroid Collage Pinned Directly onto Cork */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-[560px] h-[390px] sm:h-[460px] lg:h-[485px]">
              {/* Pressed Botanical Flowers tucked under Polaroids on the cork */}
              <PressedFlower
                variant="sprig"
                className="w-16 h-24 absolute -top-2 right-10 sm:right-14 rotate-12 opacity-90 z-0"
              />
              <PressedFlower
                variant="rose"
                className="w-16 h-16 absolute bottom-2 left-3 -rotate-12 opacity-90 z-30"
              />

              {/* Collage Photo 1 — Back Left (Paris Café) */}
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
                    className="cork-sway-a bg-[#FFFEFC] p-2 pb-7 sm:p-2.5 sm:pb-8 rounded-[3px] polaroid-shadow transition-transform duration-300 group-hover:scale-[1.03]"
                  >
                    <PushPin
                      variant="champagne"
                      size="sm"
                      className="absolute -top-2.5 left-1/2 -translate-x-1/2 z-20"
                    />
                    <div className="relative aspect-[3/4] overflow-hidden bg-[#FCEEF2]">
                      <img
                        src={p1.src}
                        alt={p1.title}
                        style={{ "--kb-dur": "15s", "--kb-delay": "-2s" } as React.CSSProperties}
                        className="h-full w-full object-cover photo-living-1"
                      />
                    </div>
                    <p className="mt-1.5 text-center font-handwriting text-sm sm:text-base text-[#5E4747] truncate">
                      {p1.caption}
                    </p>
                  </div>
                </motion.div>
              )}

              {/* Collage Photo 2 — Back Right (Reformer Pilates Studio) */}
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
                    className="cork-sway-b bg-[#FFFEFC] p-2 pb-7 sm:p-2.5 sm:pb-8 rounded-[3px] polaroid-shadow transition-transform duration-300 group-hover:scale-[1.03]"
                  >
                    <WashiTape
                      style="blush"
                      rotate={7}
                      className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-5"
                    />
                    <div className="relative aspect-[3/4] overflow-hidden bg-[#FCEEF2]">
                      <img
                        src={p2.src}
                        alt={p2.title}
                        style={{ "--kb-dur": "16.5s", "--kb-delay": "-5s" } as React.CSSProperties}
                        className="h-full w-full object-cover photo-living-2"
                      />
                    </div>
                    <p className="mt-1.5 text-center font-handwriting text-sm sm:text-base text-[#5E4747] truncate">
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
                    className="cork-sway-a bg-[#FFFEFC] p-2.5 pb-6 sm:p-3 sm:pb-7 rounded-[3px] polaroid-shadow transition-transform duration-300 group-hover:scale-[1.03]"
                  >
                    <PushPin
                      variant="blush"
                      className="absolute -top-3 left-1/2 -translate-x-1/2 z-30"
                    />
                    <div className="relative aspect-[3/4] overflow-hidden bg-[#FCEEF2]">
                      <img
                        src={p0.src}
                        alt={p0.title}
                        style={{ "--kb-dur": "14s", "--kb-delay": "0s" } as React.CSSProperties}
                        className="h-full w-full object-cover photo-living-0"
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Collage Photo 4 — Small Tucked Square (Skincare Vanity) */}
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
                    className="cork-sway-b bg-[#FFFEFC] p-1.5 pb-5 rounded-[3px] polaroid-shadow"
                  >
                    <PushPin
                      variant="pearl"
                      size="sm"
                      className="absolute -top-2.5 left-1/2 -translate-x-1/2"
                    />
                    <div className="aspect-square overflow-hidden bg-[#FCEEF2]">
                      <img
                        src={p3.src}
                        alt={p3.title}
                        style={{ "--kb-dur": "13.5s", "--kb-delay": "-3s" } as React.CSSProperties}
                        className="h-full w-full object-cover photo-living-3"
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Collage Photo 5 — Small Right Accent (Peony Study Desk) */}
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
                    className="cork-sway-a bg-[#FFFEFC] p-1.5 pb-5 rounded-[3px] polaroid-shadow"
                  >
                    <WashiTape
                      style="champagne"
                      rotate={-6}
                      className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-14 h-4"
                    />
                    <div className="aspect-square overflow-hidden bg-[#FCEEF2]">
                      <img
                        src={p4.src}
                        alt={p4.title}
                        style={{ "--kb-dur": "15.5s", "--kb-delay": "-6s" } as React.CSSProperties}
                        className="h-full w-full object-cover photo-living-1"
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Overlapping Pinned Handwritten Sticky Note */}
              <motion.div
                initial={reduced ? false : { opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.44 }}
                className="absolute bottom-1 sm:bottom-2 left-1/2 -translate-x-1/2 z-30 max-w-[195px]"
              >
                <div
                  style={
                    {
                      "--base-tilt": "3deg",
                      "--sway-dur": "5.5s",
                      "--sway-delay": "-1.8s",
                    } as React.CSSProperties
                  }
                  className="cork-sway-b bg-[#FCEEF2] border border-[#EBC7D2] px-4 py-2.5 rounded-[2px] scrapbook-note-shadow"
                >
                  <PushPin
                    variant="rose-gold"
                    size="sm"
                    className="absolute -top-2.5 left-1/2 -translate-x-1/2"
                  />
                  <p className="font-handwriting text-lg leading-snug text-[#503C3C] text-center">
                    already mine, already unfolding ♡
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Daily Affirmation Pinned Cream Card */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-9 sm:mt-11 relative rounded-xl border border-[#EAD8C0] bg-[#FFFEFC]/96 px-5 py-4 sm:px-8 sm:py-5 scrapbook-note-shadow"
        >
          <PushPin
            variant="pearl"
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
              <div className="mt-0.5 sm:mt-0 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FCEEF2] border border-[#F8DCE3] text-[#C98F9F]">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#A27C7C]">
                  <span>Today’s Affirmation</span>
                  <span aria-hidden="true">·</span>
                  <span>{todayLabel}</span>
                </div>
                <p className="mt-0.5 font-display italic text-xl sm:text-2xl text-[#503C3C] leading-snug">
                  “{dailyAffirmation}”
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
              <button
                type="button"
                onClick={onShuffleAffirmation}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#EAD8C0] bg-[#FFF9F5] px-3.5 py-2 text-xs font-medium text-[#6B5252] hover:bg-[#FCEEF2] hover:border-[#C98F9F]/40 transition-colors cursor-pointer"
                title="Show another daily affirmation"
              >
                <RefreshCw className="w-3.5 h-3.5 text-[#C98F9F]" />
                <span>Refresh</span>
              </button>
              <button
                type="button"
                onClick={handlePin}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#FCEEF2] border border-[#F8DCE3] px-3.5 py-2 text-xs font-medium text-[#503C3C] hover:bg-[#F8DCE3] transition-colors cursor-pointer"
                title="Pin this affirmation onto your corkboard as a handwritten note"
              >
                {pinnedPulse ? (
                  <>
                    <Heart className="w-3.5 h-3.5 fill-[#C98F9F] text-[#C98F9F]" />
                    <span>Pinned!</span>
                  </>
                ) : (
                  <>
                    <Edit3 className="w-3.5 h-3.5 text-[#C98F9F]" />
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

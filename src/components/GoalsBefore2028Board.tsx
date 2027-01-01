"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Calendar,
  Check,
  Clock,
  Lock,
  Plus,
  Sparkles,
  Trash2,
} from "lucide-react";
import {
  BlueDaisy,
  DieCutSparkle,
  PushPin,
  SatinBow,
  WashiTape,
} from "@/components/decor/ScrapbookDecor";
import { CATEGORY_MAP } from "@/data/visionData";
import type { BoardCategory, GoalItem } from "@/types/vision";

interface GoalsBefore2028BoardProps {
  goals: GoalItem[];
  onAddGoal: (goal: GoalItem) => void;
  onToggleGoal: (id: string) => void;
  onDeleteGoal: (id: string) => void;
}

const CHAPTER_ORDER: BoardCategory[] = [
  "academics",
  "finance",
  "fitness",
  "travel",
  "lifestyle",
];

const CARD_STYLES: Record<
  BoardCategory,
  {
    bg: string;
    pin: "pearl" | "blush" | "rose-gold" | "champagne";
    tilt: string;
    tape?: "blush" | "champagne" | "rose" | "gingham";
  }
> = {
  academics: {
    bg: "stationery-lined border-[#C4D7EC]",
    pin: "rose-gold",
    tilt: "lg:-rotate-[0.9deg]",
  },
  finance: {
    bg: "bg-gradient-to-br from-[#EEF5FD] via-[#E4EFFB] to-[#D9E7F7] border-[#B2CBE7]",
    pin: "champagne",
    tilt: "lg:rotate-[0.8deg]",
    tape: "champagne",
  },
  fitness: {
    bg: "bg-gradient-to-br from-[#FCE3EC] via-[#FBDDE8] to-[#F8D1DF] border-[#EAB8C9]",
    pin: "blush",
    tilt: "lg:-rotate-[0.7deg]",
  },
  travel: {
    bg: "buttercream-daisy-paper border-[#E5DABA]",
    pin: "pearl",
    tilt: "lg:rotate-[1deg]",
    tape: "gingham",
  },
  lifestyle: {
    bg: "bg-gradient-to-br from-[#FFFDF5] to-[#FCE3EC]/70 border-[#D9CBE3]",
    pin: "rose-gold",
    tilt: "lg:-rotate-[0.6deg]",
  },
};

function getDaysUntil2028(): number {
  const target = new Date("2028-01-01T00:00:00").getTime();
  const now = Date.now();
  return Math.max(0, Math.ceil((target - now) / (1000 * 60 * 60 * 24)));
}

export function GoalsBefore2028Board({
  goals,
  onAddGoal,
  onToggleGoal,
  onDeleteGoal,
}: GoalsBefore2028BoardProps) {
  const reduced = useReducedMotion();
  const [daysLeft, setDaysLeft] = useState<number | null>(null);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<BoardCategory>("academics");
  const [targetDate, setTargetDate] = useState("2027-12-31");
  const [note, setNote] = useState("");

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setDaysLeft(getDaysUntil2028());
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const before2028Goals = useMemo(() => {
    return goals.filter((g) => !g.targetDate || g.targetDate < "2028-01-01");
  }, [goals]);

  const achievedCount = useMemo(
    () => before2028Goals.filter((g) => g.achieved).length,
    [before2028Goals]
  );

  const progressPct = before2028Goals.length
    ? Math.round((achievedCount / before2028Goals.length) * 100)
    : 0;

  const grouped = useMemo(() => {
    const map: Record<BoardCategory, GoalItem[]> = {
      academics: [],
      finance: [],
      fitness: [],
      travel: [],
      lifestyle: [],
    };
    for (const g of before2028Goals) {
      if (map[g.category]) map[g.category].push(g);
    }
    for (const cat of CHAPTER_ORDER) {
      map[cat].sort((a, b) => Number(a.achieved) - Number(b.achieved));
    }
    return map;
  }, [before2028Goals]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAddGoal({
      id: `goal-2028-${Date.now()}`,
      title: title.trim(),
      category,
      note: note.trim() || undefined,
      targetDate: targetDate || "2027-12-31",
      achieved: false,
      createdAt: Date.now(),
    });
    setTitle("");
    setNote("");
  };

  return (
    <section
      id="vision-board"
      aria-label="Goals Before 2028 Manifestation Board"
      className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 pt-8 pb-14 sm:pt-10 sm:pb-16 space-y-8"
    >
      {/* Top Pinned Buttercream Daisy Manifestation Header & Quick Composer */}
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative rounded-xl border border-[#C4D7EC] buttercream-daisy-paper p-6 sm:p-8 polaroid-shadow"
      >
        <PushPin variant="rose-gold" className="absolute -top-3 left-7" />
        <PushPin variant="blush" className="absolute -top-3 right-7" />
        <WashiTape
          style="gingham"
          rotate={-3}
          className="hidden sm:block absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-5"
        />
        <BlueDaisy
          variant={0}
          className="hidden md:block w-11 h-11 absolute -bottom-4 -left-3.5 z-20 opacity-85 -rotate-12 pointer-events-none"
        />
        <DieCutSparkle className="hidden md:block w-8 h-8 absolute -bottom-3 -right-3 z-20" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
          {/* Left Title + Live 2028 Countdown + Progress */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E7F0FA] border border-[#C4D7EC] px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#3B5988]">
                <BlueDaisy className="w-3.5 h-3.5" color="#4E6FA8" />
                <span>2027 Milestone Roadmap</span>
              </span>
              {daysLeft !== null && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#3D5D8F] px-3 py-1 text-[11px] font-medium text-[#FFFDF5]">
                  <Clock className="w-3 h-3 text-[#FCE3EC]" />
                  <span>{daysLeft} days until 2028</span>
                </span>
              )}
            </div>

            <div className="mt-3 flex items-center gap-3">
              <h2 className="font-display text-4xl sm:text-5xl text-[#2F4B78] font-medium leading-none">
                My Goals{" "}
                <span className="italic font-normal text-[#5A82B5]">
                  Before 2028
                </span>
              </h2>
              <SatinBow className="hidden sm:block w-12 h-9" />
            </div>

            <p className="mt-2.5 font-serif italic text-base sm:text-lg text-[#4D6C9B]">
              Consistency is more important than perfection — every promise I am
              keeping in Academics, Finance, Wellness, Travel, and my Dream Life
              before January 1, 2028.
            </p>

            {/* Progress Ribbon */}
            <div className="mt-5 max-w-xl rounded-2xl bg-[#FFFEFC] border border-[#C4D7EC] p-4 shadow-xs">
              <div className="flex items-center justify-between text-xs text-[#3D5D8F]">
                <span className="font-medium">
                  {achievedCount} of {before2028Goals.length} milestones achieved
                </span>
                <span className="font-display text-xl font-semibold text-[#4E6FA8]">
                  {progressPct}%
                </span>
              </div>
              <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[#E7F0FA]">
                <motion.div
                  initial={false}
                  animate={{ width: `${progressPct}%` }}
                  transition={{ duration: 0.55, ease: "easeOut" }}
                  className="h-full rounded-full bg-gradient-to-r from-[#A5C2E2] via-[#6D94BE] to-[#E69CB5]"
                />
              </div>
              <p className="mt-2 flex items-center gap-1.5 text-[11px] text-[#5B7AA9]">
                <Lock className="w-3 h-3 text-[#5A82B5]" />
                Saved privately in your browser — check off any goal for a celebration ✨
              </p>
            </div>
          </div>

          {/* Right Quick Pin-a-Goal Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-5 rounded-2xl border border-[#C4D7EC] bg-[#FFFEFC]/95 p-4 sm:p-5 space-y-2.5 shadow-sm"
          >
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#5B7AA9] font-medium">
              Pin a New Goal Before 2028
            </p>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Save $10k, earn Dean’s List, visit Paris…"
              className="w-full rounded-xl border border-[#C4D7EC] bg-[#FFFDF5] px-3.5 py-2 text-sm text-[#2F4B78] placeholder:text-[#8CA4C7] focus:outline-none focus:ring-2 focus:ring-[#DCE9F7]"
            />
            <div className="grid grid-cols-2 gap-2">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as BoardCategory)}
                aria-label="Goal chapter"
                className="rounded-xl border border-[#C4D7EC] bg-[#FFFDF5] px-2.5 py-2 text-xs text-[#2F4B78]"
              >
                <option value="academics">📚 Academics</option>
                <option value="finance">💎 Finance</option>
                <option value="fitness">🩰 Fitness</option>
                <option value="travel">✈️ Travel</option>
                <option value="lifestyle">🎀 Life Goals</option>
              </select>
              <input
                type="date"
                max="2027-12-31"
                value={targetDate}
                onChange={(e) => setTargetDate(e.target.value)}
                aria-label="Target date before 2028"
                className="rounded-xl border border-[#C4D7EC] bg-[#FFFDF5] px-2.5 py-2 text-xs text-[#3D5D8F]"
              />
            </div>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="First tiny step or why it matters (optional)"
              className="w-full rounded-xl border border-[#C4D7EC] bg-[#FFFDF5] px-3.5 py-1.5 text-xs text-[#2F4B78] placeholder:text-[#8CA4C7]"
            />
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-full bg-[#3D5D8F] px-4 py-2.5 text-xs font-medium text-[#FFFDF5] hover:bg-[#314D7A] transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 text-[#FCE3EC]" />
              <span>Pin to My Before-2028 Board</span>
            </button>
          </form>
        </div>
      </motion.div>

      {/* Pinned Chapter Goal Cards on the Corkboard */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-7">
        {CHAPTER_ORDER.map((cat) => {
          const meta = CATEGORY_MAP[cat];
          const style = CARD_STYLES[cat];
          const list = grouped[cat];
          const doneInCat = list.filter((g) => g.achieved).length;

          return (
            <motion.article
              key={cat}
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className={`relative rounded-[4px] border p-5 sm:p-6 scrapbook-note-shadow transition-transform duration-300 hover:rotate-0 hover:-translate-y-1 ${style.bg} ${style.tilt}`}
            >
              {style.tape ? (
                <WashiTape
                  style={style.tape}
                  rotate={-3}
                  className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-5"
                />
              ) : null}
              <PushPin
                variant={style.pin}
                size="sm"
                className="absolute -top-2.5 left-1/2 -translate-x-1/2 z-20"
              />

              {/* Chapter Header */}
              <div className="flex items-start justify-between gap-2 border-b border-[#6D94BE]/25 pb-3">
                <div>
                  <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#5B7AA9]">
                    <span aria-hidden="true">{meta.icon}</span>
                    <span>Before 2028</span>
                  </div>
                  <h3 className="mt-0.5 font-display text-2xl sm:text-[26px] text-[#2F4B78] leading-tight">
                    {meta.label}
                  </h3>
                </div>
                <span className="shrink-0 rounded-full bg-[#FFFEFC]/90 border border-[#C4D7EC] px-2.5 py-0.5 text-[11px] font-semibold text-[#2F4B78]">
                  {doneInCat}/{list.length}
                </span>
              </div>

              {/* Checklist Items */}
              {list.length === 0 ? (
                <p className="mt-4 font-handwriting text-lg text-[#5B7AA9]">
                  No goals pinned here yet — add one above ♡
                </p>
              ) : (
                <ul className="mt-4 space-y-3">
                  {list.map((goal) => (
                    <li
                      key={goal.id}
                      className="group flex items-start gap-2.5 rounded-xl bg-[#FFFEFC]/85 border border-[#C4D7EC]/75 p-3 transition-colors hover:bg-[#FFFEFC]"
                    >
                      <button
                        type="button"
                        onClick={() => onToggleGoal(goal.id)}
                        aria-label={
                          goal.achieved
                            ? `Mark "${goal.title}" as not achieved`
                            : `Mark "${goal.title}" as achieved`
                        }
                        aria-pressed={goal.achieved}
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-all cursor-pointer ${
                          goal.achieved
                            ? "bg-[#4E6FA8] border-[#4E6FA8] text-[#FFFDF5]"
                            : "border-[#7FA3CB] bg-[#FFFDF5] hover:bg-[#E7F0FA]"
                        }`}
                      >
                        {goal.achieved && (
                          <Check className="w-3 h-3 stroke-[2.8]" />
                        )}
                      </button>

                      <div className="flex-1 min-w-0">
                        <p
                          className={`text-sm leading-snug ${
                            goal.achieved
                              ? "line-through text-[#7B94B8]"
                              : "text-[#2F4B78] font-medium"
                          }`}
                        >
                          {goal.title}
                        </p>
                        {goal.note && (
                          <p className="mt-0.5 font-handwriting text-[17px] leading-tight text-[#4D6C9B]">
                            {goal.note}
                          </p>
                        )}
                        <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.14em] text-[#6A88B4]">
                          {goal.targetDate && (
                            <span className="inline-flex items-center gap-1">
                              <Calendar className="w-2.5 h-2.5" />
                              By {goal.targetDate}
                            </span>
                          )}
                          {goal.achieved && (
                            <span className="inline-flex items-center gap-0.5 text-[#D682A2] font-semibold">
                              <Sparkles className="w-2.5 h-2.5" />
                              Achieved
                            </span>
                          )}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => onDeleteGoal(goal.id)}
                        aria-label={`Delete goal "${goal.title}"`}
                        className="opacity-50 sm:opacity-0 group-hover:opacity-100 focus:opacity-100 inline-flex h-6 w-6 items-center justify-center rounded-full text-[#C56E8D] hover:bg-[#FCE3EC] transition-all cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

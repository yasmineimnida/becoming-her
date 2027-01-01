"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Calendar,
  CalendarHeart,
  Check,
  Lock,
  Plus,
  Sparkles,
  Target,
  Trash2,
  X,
} from "lucide-react";
import { SatinBow } from "@/components/decor/ScrapbookDecor";
import { CategoryIcon } from "@/components/decor/CategoryIcon";
import { CATEGORIES, CATEGORY_MAP } from "@/data/visionData";
import type { BoardCategory, GoalItem } from "@/types/vision";

interface GoalTrackerDrawerProps {
  open: boolean;
  goals: GoalItem[];
  onClose: () => void;
  onAddGoal: (goal: GoalItem) => void;
  onToggleGoal: (id: string) => void;
  onDeleteGoal: (id: string) => void;
}

export function GoalTrackerDrawer({
  open,
  goals,
  onClose,
  onAddGoal,
  onToggleGoal,
  onDeleteGoal,
}: GoalTrackerDrawerProps) {
  const [filter, setFilter] = useState<"all" | "before2028" | BoardCategory>("all");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<BoardCategory>("academics");
  const [note, setNote] = useState("");
  const [targetDate, setTargetDate] = useState("2027-12-31");

  const achievedCount = useMemo(
    () => goals.filter((g) => g.achieved).length,
    [goals]
  );
  const progressPct = goals.length
    ? Math.round((achievedCount / goals.length) * 100)
    : 0;

  const visibleGoals = useMemo(() => {
    const filtered =
      filter === "all"
        ? goals
        : filter === "before2028"
          ? goals.filter((g) => !g.targetDate || g.targetDate < "2028-01-01")
          : goals.filter((g) => g.category === filter);
    return [...filtered].sort((a, b) => Number(a.achieved) - Number(b.achieved));
  }, [goals, filter]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAddGoal({
      id: `goal-${Date.now()}`,
      title: title.trim(),
      category,
      note: note.trim() || undefined,
      targetDate: targetDate || undefined,
      achieved: false,
      createdAt: Date.now(),
    });
    setTitle("");
    setNote("");
    setTargetDate("");
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex justify-end bg-[#172118]/55 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Personal Goal Tracker"
        >
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="relative h-full w-full max-w-md bg-[#FAF6EB] border-l border-[#DDD4BE] shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="border-b border-[#DDD4BE] bg-gradient-to-b from-[#EFE088]/35 to-[#FAF6EB] px-6 pt-5 pb-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#556657]">
                    <Target className="w-3.5 h-3.5 text-[#465748]" />
                    <span>Manifestation Checklist</span>
                  </div>
                  <h2 className="mt-1 font-display text-3xl text-[#243026] font-semibold">
                    Goals Before 2028
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close goal tracker"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FFFDF7] text-[#243026] border border-[#D8CEB8] hover:bg-[#EFE088] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Progress Ribbon */}
              <div className="mt-4 rounded-2xl bg-[#FFFDF7] border border-[#DDD4BE] p-3.5 shadow-xs">
                <div className="flex items-center justify-between text-xs text-[#354538]">
                  <span className="font-medium">
                    {achievedCount} of {goals.length} goals achieved
                  </span>
                  <span className="font-display text-lg font-semibold text-[#374639]">
                    {progressPct}%
                  </span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#EFE9D8]">
                  <motion.div
                    initial={false}
                    animate={{ width: `${progressPct}%` }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="h-full rounded-full bg-gradient-to-r from-[#465748] via-[#B49A3A] to-[#E9A928]"
                  />
                </div>
                <p className="mt-2 flex items-center gap-1 text-[11px] text-[#556657]">
                  <Lock className="w-3 h-3 text-[#465748]" />
                  Private to this browser — check off any goal to celebrate
                </p>
              </div>

              {/* Category Filter Chips */}
              <div className="mt-3.5 flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar">
                <button
                  type="button"
                  onClick={() => setFilter("all")}
                  className={`shrink-0 rounded-full px-3 py-1 text-xs border cursor-pointer transition-colors ${
                    filter === "all"
                      ? "bg-[#EFE088] border-[#D4BF5E] text-[#243026] font-medium"
                      : "bg-[#FFFDF7] border-[#D8CEB8] text-[#4B5C4E]"
                  }`}
                >
                  All
                </button>
                <button
                  type="button"
                  onClick={() => setFilter("before2028")}
                  className={`shrink-0 inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs border cursor-pointer transition-colors ${
                    filter === "before2028"
                      ? "bg-[#374639] border-[#374639] text-[#FAF6EB] font-medium"
                      : "bg-[#FFFDF7] border-[#D8CEB8] text-[#4B5C4E]"
                  }`}
                >
                  <CalendarHeart className="w-3 h-3" />
                  <span>Before 2028</span>
                </button>
                {CATEGORIES.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setFilter(c.id)}
                    className={`shrink-0 inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs border cursor-pointer transition-colors ${
                      filter === c.id
                        ? "bg-[#EFE088] border-[#D4BF5E] text-[#243026] font-medium"
                        : "bg-[#FFFDF7] border-[#D8CEB8] text-[#4B5C4E]"
                    }`}
                  >
                    <CategoryIcon category={c.id} className="w-3 h-3" />
                    <span>{c.shortLabel}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-5">
              {/* Quick Add Goal Form */}
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-[#DDD4BE] bg-[#FFFDF7] p-4 space-y-2.5 shadow-xs"
              >
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#556657] font-medium">
                  Add a New Dream Goal
                </p>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Visit Vietnam, land an IT internship, see Mount Mayon…"
                  className="w-full rounded-xl border border-[#D8CEB8] bg-[#FAF6EB]/65 px-3 py-2 text-sm text-[#243026] placeholder:text-[#7D8C7D] focus:outline-none focus:ring-2 focus:ring-[#EFE088]"
                />
                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as BoardCategory)}
                    aria-label="Goal category"
                    className="rounded-xl border border-[#D8CEB8] bg-[#FAF6EB]/65 px-2.5 py-1.5 text-xs text-[#243026]"
                  >
                    <option value="academics">Academics</option>
                    <option value="finance">Finance</option>
                    <option value="fitness">Fitness</option>
                    <option value="travel">Travel</option>
                    <option value="lifestyle">Life Goals</option>
                  </select>
                  <input
                    type="date"
                    value={targetDate}
                    onChange={(e) => setTargetDate(e.target.value)}
                    aria-label="Target date (optional)"
                    className="rounded-xl border border-[#D8CEB8] bg-[#FAF6EB]/65 px-2.5 py-1.5 text-xs text-[#354538]"
                  />
                </div>
                <input
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Little intention or first step (optional)"
                  className="w-full rounded-xl border border-[#D8CEB8] bg-[#FAF6EB]/65 px-3 py-1.5 text-xs text-[#243026] placeholder:text-[#7D8C7D]"
                />
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-1.5 rounded-full bg-[#374639] px-4 py-2 text-xs font-medium text-[#FAF6EB] hover:bg-[#29352B] transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5 text-[#EFE088]" />
                  Add to My Journal
                </button>
              </form>

              {/* Goals List */}
              {visibleGoals.length === 0 ? (
                <div className="py-10 text-center">
                  <SatinBow className="mx-auto w-14 h-10 mb-2" />
                  <p className="font-serif italic text-base text-[#4B5C4E]">
                    No goals in this chapter yet — add your first dream above!
                  </p>
                </div>
              ) : (
                <ul className="space-y-2.5 pb-6">
                  {visibleGoals.map((goal) => {
                    const meta = CATEGORY_MAP[goal.category];
                    return (
                      <motion.li
                        key={goal.id}
                        layout
                        className={`group rounded-2xl border p-3.5 transition-all ${
                          goal.achieved
                            ? "bg-[#EFE088]/35 border-[#DAC667]"
                            : "bg-[#FFFDF7] border-[#DDD4BE] hover:border-[#8C9E8C]"
                        }`}
                      >
                        <div className="flex items-start gap-3">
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
                                ? "bg-[#374639] border-[#374639] text-[#EFE088] scale-105"
                                : "border-[#7F9180] bg-[#FAF6EB] hover:bg-[#EFE088]/55"
                            }`}
                          >
                            {goal.achieved && <Check className="w-3 h-3 stroke-[2.8]" />}
                          </button>

                          <div className="flex-1 min-w-0">
                            <p
                              className={`text-sm leading-snug ${
                                goal.achieved
                                  ? "line-through text-[#6D7E6E]"
                                  : "text-[#243026] font-medium"
                              }`}
                            >
                              {goal.title}
                            </p>
                            {goal.note && (
                              <p className="mt-1 font-handwriting text-base text-[#4B5C4E] leading-tight">
                                {goal.note}
                              </p>
                            )}
                            <div className="mt-2 flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.14em] text-[#5B6D5D]">
                              <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF6EB] border border-[#DDD4BE] px-2 py-0.5">
                                <CategoryIcon category={goal.category} className="w-2.5 h-2.5" />
                                <span>{meta.shortLabel}</span>
                              </span>
                              {goal.targetDate && (
                                <span className="inline-flex items-center gap-1">
                                  <Calendar className="w-2.5 h-2.5" />
                                  {goal.targetDate}
                                </span>
                              )}
                              {goal.achieved && (
                                <span className="inline-flex items-center gap-1 text-[#B68216] font-semibold">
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
                            className="opacity-60 sm:opacity-0 group-hover:opacity-100 focus:opacity-100 inline-flex h-7 w-7 items-center justify-center rounded-full text-[#B4534D] hover:bg-[#F6E3DF] transition-all cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </motion.li>
                    );
                  })}
                </ul>
              )}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

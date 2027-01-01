"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Calendar,
  Check,
  Lock,
  Plus,
  Sparkles,
  Target,
  Trash2,
  X,
} from "lucide-react";
import { SatinBow } from "@/components/decor/ScrapbookDecor";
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
          className="fixed inset-0 z-50 flex justify-end bg-[#1E3354]/45 backdrop-blur-xs"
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
            className="relative h-full w-full max-w-md bg-[#FDF8E6] border-l border-[#C4D7EC] shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="border-b border-[#C4D7EC]/80 bg-gradient-to-b from-[#DCE9F7]/75 to-[#FDF8E6] px-6 pt-5 pb-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#5B7AA9]">
                    <Target className="w-3.5 h-3.5 text-[#5A82B5]" />
                    <span>Manifestation Checklist</span>
                  </div>
                  <h2 className="mt-1 font-display text-3xl text-[#2F4B78]">
                    Goals Before 2028
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close goal tracker"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FFFDF5] text-[#2F4B78] border border-[#C4D7EC] hover:bg-[#FCE3EC] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Progress Ribbon */}
              <div className="mt-4 rounded-2xl bg-[#FFFDF5] border border-[#C4D7EC] p-3.5 shadow-xs">
                <div className="flex items-center justify-between text-xs text-[#4B6B9B]">
                  <span className="font-medium">
                    {achievedCount} of {goals.length} goals achieved
                  </span>
                  <span className="font-display text-lg font-semibold text-[#3D5D8F]">
                    {progressPct}%
                  </span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#DCE9F7]">
                  <motion.div
                    initial={false}
                    animate={{ width: `${progressPct}%` }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="h-full rounded-full bg-gradient-to-r from-[#8BAAD0] via-[#5A82B5] to-[#E69CB5]"
                  />
                </div>
                <p className="mt-2 flex items-center gap-1 text-[11px] text-[#5B7AA9]">
                  <Lock className="w-3 h-3 text-[#E69CB5]" />
                  Private to this browser — check off any goal to celebrate ✨
                </p>
              </div>

              {/* Category Filter Chips */}
              <div className="mt-3.5 flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar">
                <button
                  type="button"
                  onClick={() => setFilter("all")}
                  className={`shrink-0 rounded-full px-3 py-1 text-xs border cursor-pointer transition-colors ${
                    filter === "all"
                      ? "bg-[#DCE9F7] border-[#7FA3CE] text-[#2F4B78] font-medium"
                      : "bg-[#FFFDF5] border-[#C4D7EC] text-[#4E6FA8]"
                  }`}
                >
                  All
                </button>
                <button
                  type="button"
                  onClick={() => setFilter("before2028")}
                  className={`shrink-0 rounded-full px-3 py-1 text-xs border cursor-pointer transition-colors ${
                    filter === "before2028"
                      ? "bg-[#FCE3EC] border-[#E69CB5] text-[#2F4B78] font-medium"
                      : "bg-[#FFFDF5] border-[#C4D7EC] text-[#4E6FA8]"
                  }`}
                >
                  ✨ Before 2028
                </button>
                {CATEGORIES.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setFilter(c.id)}
                    className={`shrink-0 rounded-full px-3 py-1 text-xs border cursor-pointer transition-colors ${
                      filter === c.id
                        ? "bg-[#DCE9F7] border-[#7FA3CE] text-[#2F4B78] font-medium"
                        : "bg-[#FFFDF5] border-[#C4D7EC] text-[#4E6FA8]"
                    }`}
                  >
                    {c.icon} {c.shortLabel}
                  </button>
                ))}
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-5">
              {/* Quick Add Goal Form */}
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-[#C4D7EC] bg-[#FFFDF5] p-4 space-y-2.5 shadow-xs"
              >
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#5B7AA9] font-medium">
                  Add a New Dream Goal
                </p>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Run a 5K, visit Rome, launch my brand…"
                  className="w-full rounded-xl border border-[#C4D7EC] bg-[#FDF8E6]/65 px-3 py-2 text-sm text-[#2F4B78] placeholder:text-[#7D9AC2] focus:outline-none focus:ring-2 focus:ring-[#DCE9F7]"
                />
                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as BoardCategory)}
                    aria-label="Goal category"
                    className="rounded-xl border border-[#C4D7EC] bg-[#FDF8E6]/65 px-2.5 py-1.5 text-xs text-[#2F4B78]"
                  >
                    <option value="academics">📚 Academics</option>
                    <option value="finance">💎 Finance</option>
                    <option value="fitness">🩰 Fitness</option>
                    <option value="travel">✈️ Travel</option>
                    <option value="lifestyle">🎀 Life Goals</option>
                  </select>
                  <input
                    type="date"
                    value={targetDate}
                    onChange={(e) => setTargetDate(e.target.value)}
                    aria-label="Target date (optional)"
                    className="rounded-xl border border-[#C4D7EC] bg-[#FDF8E6]/65 px-2.5 py-1.5 text-xs text-[#3D5D8F]"
                  />
                </div>
                <input
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Little intention or first step (optional)"
                  className="w-full rounded-xl border border-[#C4D7EC] bg-[#FDF8E6]/65 px-3 py-1.5 text-xs text-[#2F4B78] placeholder:text-[#7D9AC2]"
                />
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-1.5 rounded-full bg-[#2F4B78] px-4 py-2 text-xs font-medium text-[#FFFDF5] hover:bg-[#3D5D8F] transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5 text-[#FCE3EC]" />
                  Add to My Journal
                </button>
              </form>

              {/* Goals List */}
              {visibleGoals.length === 0 ? (
                <div className="py-10 text-center">
                  <SatinBow className="mx-auto w-14 h-10 mb-2" />
                  <p className="font-serif italic text-base text-[#4E6FA8]">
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
                            ? "bg-[#FCE3EC]/75 border-[#F2C3D4]"
                            : "bg-[#FFFDF5] border-[#C4D7EC]/85 hover:border-[#7FA3CE]"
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
                                ? "bg-[#3D5D8F] border-[#3D5D8F] text-[#FFFDF5] scale-105"
                                : "border-[#7FA3CE] bg-[#FDF8E6] hover:bg-[#DCE9F7]"
                            }`}
                          >
                            {goal.achieved && <Check className="w-3 h-3 stroke-[2.8]" />}
                          </button>

                          <div className="flex-1 min-w-0">
                            <p
                              className={`text-sm leading-snug ${
                                goal.achieved
                                  ? "line-through text-[#6A86B2]"
                                  : "text-[#2F4B78] font-medium"
                              }`}
                            >
                              {goal.title}
                            </p>
                            {goal.note && (
                              <p className="mt-1 font-handwriting text-base text-[#4E6FA8] leading-tight">
                                {goal.note}
                              </p>
                            )}
                            <div className="mt-2 flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.14em] text-[#5B7AA9]">
                              <span className="rounded-full bg-[#FDF8E6] border border-[#C4D7EC] px-2 py-0.5">
                                {meta.icon} {meta.shortLabel}
                              </span>
                              {goal.targetDate && (
                                <span className="inline-flex items-center gap-1">
                                  <Calendar className="w-2.5 h-2.5" />
                                  {goal.targetDate}
                                </span>
                              )}
                              {goal.achieved && (
                                <span className="inline-flex items-center gap-1 text-[#C66C8D] font-semibold">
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
                            className="opacity-60 sm:opacity-0 group-hover:opacity-100 focus:opacity-100 inline-flex h-7 w-7 items-center justify-center rounded-full text-[#C66C8D] hover:bg-[#FCE3EC] transition-all cursor-pointer"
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

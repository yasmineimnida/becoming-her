"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  CalendarHeart,
  Download,
  Heart,
  ImagePlus,
  RotateCcw,
  SlidersHorizontal,
  StickyNote,
  Target,
  GripVertical,
  Lock,
} from "lucide-react";
import type { CategoryFilter } from "@/types/vision";

interface BoardToolbarProps {
  activeCategory: CategoryFilter;
  onSelectCategory: (cat: CategoryFilter) => void;
  counts: Record<CategoryFilter, number>;
  editMode: boolean;
  onToggleEditMode: () => void;
  onOpenUpload: () => void;
  onOpenAddNote: () => void;
  onOpenGoals: () => void;
  onOpenExport: () => void;
  onResetBoard: () => void;
  achievedGoalsCount: number;
  totalGoalsCount: number;
}

const NAV_TABS: { id: CategoryFilter; label: string }[] = [
  { id: "all", label: "♡ All" },
  { id: "fitness", label: "Fitness" },
  { id: "travel", label: "Travel" },
  { id: "academics", label: "Academics" },
  { id: "finance", label: "Finance" },
  { id: "lifestyle", label: "Life Goals" },
  { id: "before2028", label: "Before 2028" },
  { id: "favorites", label: "Favorites" },
];

export function BoardToolbar({
  activeCategory,
  onSelectCategory,
  counts,
  editMode,
  onToggleEditMode,
  onOpenUpload,
  onOpenAddNote,
  onOpenGoals,
  onOpenExport,
  onResetBoard,
  achievedGoalsCount,
  totalGoalsCount,
}: BoardToolbarProps) {
  return (
    <div className="rounded-2xl border border-[#C4D7EC] bg-[#FFFDF5]/95 backdrop-blur-md shadow-[0_12px_28px_-10px_rgba(38,58,90,0.34),0_1px_0_rgba(255,254,252,0.85)_inset]">
      <div className="mx-auto max-w-[1320px] px-3 sm:px-5 lg:px-6 py-2.5">
        <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-2">
          {/* Category Filter Pills */}
          <nav
            aria-label="Vision board categories"
            className="flex items-center gap-0.5 sm:gap-1 overflow-x-auto pb-0.5 xl:pb-0 no-scrollbar"
          >
            {NAV_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onSelectCategory(tab.id)}
                  aria-pressed={isActive}
                  className={`relative shrink-0 inline-flex items-center gap-1 rounded-full px-2 sm:px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    isActive
                      ? "text-[#2F4B78]"
                      : "text-[#5876A4] hover:text-[#2F4B78] hover:bg-[#E7F0FA]/70"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeCategoryPill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#DCE9F7] border border-[#8BAAD0] shadow-[0_2px_10px_-3px_rgba(78,111,168,0.4)]"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1">
                    {tab.id === "favorites" && (
                      <Heart
                        className={`w-3 h-3 ${
                          isActive
                            ? "fill-[#E69CB5] text-[#E69CB5]"
                            : "text-[#E69CB5]"
                        }`}
                      />
                    )}
                    {tab.id === "before2028" && (
                      <CalendarHeart className="w-3 h-3 text-[#4E6FA8]" />
                    )}
                    <span>{tab.label}</span>
                    <span
                      className={`text-[10px] rounded-full px-1.5 py-0.2 ${
                        isActive
                          ? "bg-[#FFFDF5]/90 text-[#2F4B78]"
                          : "bg-[#FDF8E6] text-[#4A6B9B] border border-[#E7DEC0]/70"
                      }`}
                    >
                      {counts[tab.id]}
                    </span>
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Interactive Actions */}
          <div className="flex items-center gap-1 sm:gap-1.5 justify-between xl:justify-end shrink-0">
            <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
              <button
                type="button"
                onClick={onOpenUpload}
                className="inline-flex items-center gap-1 rounded-full border border-[#C4D7EC] bg-[#FFFEFC] px-2 sm:px-2.5 py-1.5 text-[11px] sm:text-xs font-medium text-[#2F4B78] hover:bg-[#E7F0FA] hover:border-[#7FA3CB] transition-colors cursor-pointer"
                title="Upload your own personal photos privately"
              >
                <ImagePlus className="w-3.5 h-3.5 text-[#5A82B5]" />
                <span>Photo</span>
              </button>

              <button
                type="button"
                onClick={onOpenAddNote}
                className="inline-flex items-center gap-1 rounded-full border border-[#C4D7EC] bg-[#FFFEFC] px-2 sm:px-2.5 py-1.5 text-[11px] sm:text-xs font-medium text-[#2F4B78] hover:bg-[#E7F0FA] hover:border-[#7FA3CB] transition-colors cursor-pointer"
                title="Write a handwritten affirmation note"
              >
                <StickyNote className="w-3.5 h-3.5 text-[#5A82B5]" />
                <span>Note</span>
              </button>

              <button
                type="button"
                onClick={onOpenGoals}
                className="inline-flex items-center gap-1 rounded-full border border-[#C4D7EC] bg-[#FFFEFC] px-2 sm:px-2.5 py-1.5 text-[11px] sm:text-xs font-medium text-[#2F4B78] hover:bg-[#E7F0FA] hover:border-[#7FA3CB] transition-colors cursor-pointer"
                title="Open your Goals Before 2028 journal drawer"
              >
                <Target className="w-3.5 h-3.5 text-[#5A82B5]" />
                <span>Goals</span>
                <span className="hidden sm:inline-flex rounded-full bg-[#FCE3EC] px-1.5 text-[10px] font-semibold text-[#2F4B78]">
                  {achievedGoalsCount}/{totalGoalsCount}
                </span>
              </button>

              <button
                type="button"
                onClick={onOpenExport}
                className="inline-flex items-center gap-1 rounded-full border border-[#C4D7EC] bg-[#FFFEFC] px-2 sm:px-2.5 py-1.5 text-[11px] sm:text-xs font-medium text-[#2F4B78] hover:bg-[#E7F0FA] hover:border-[#7FA3CB] transition-colors cursor-pointer"
                title="Export your vision board as a high-resolution PNG collage"
              >
                <Download className="w-3.5 h-3.5 text-[#5A82B5]" />
                <span className="hidden 2xl:inline">Export</span>
              </button>
            </div>

            {/* Edit Mode Switch */}
            <button
              type="button"
              onClick={onToggleEditMode}
              aria-pressed={editMode}
              className={`shrink-0 inline-flex items-center gap-1 rounded-full px-2 sm:px-2.5 py-1.5 text-[11px] sm:text-xs font-medium transition-all cursor-pointer ${
                editMode
                  ? "bg-[#3D5D8F] text-[#FFFDF5] shadow-[0_4px_14px_-4px_rgba(47,75,120,0.45)]"
                  : "bg-[#FCE3EC] text-[#2F4B78] border border-[#F2C3D4] hover:bg-[#F9D2E0]"
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>{editMode ? "Done" : "Edit"}</span>
            </button>
          </div>
        </div>

        {/* Edit Mode Studio Helper Bar */}
        {editMode && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#E7F0FA]/95 border border-[#A5C2E2] px-3.5 py-2 text-xs text-[#2F4B78]"
          >
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <GripVertical className="w-3.5 h-3.5 text-[#4E6FA8]" />
                Drag any card handle to rearrange your corkboard
              </span>
              <span className="hidden sm:inline text-[#7FA3CB]">·</span>
              <span className="inline-flex items-center gap-1 text-[#4A6B9B]">
                <Lock className="w-3 h-3 text-[#4E6FA8]" />
                Changes & uploads save privately in this browser
              </span>
            </div>

            <button
              type="button"
              onClick={onResetBoard}
              className="inline-flex items-center gap-1 rounded-full border border-[#8BAAD0] bg-[#FFFDF5] px-2.5 py-1 text-[11px] font-medium text-[#3B5988] hover:bg-[#FCE3EC] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset Layout</span>
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}

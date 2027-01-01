"use client";

import React from "react";
import { motion } from "framer-motion";
import {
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
  { id: "all", label: "♡ All Dreams" },
  { id: "fitness", label: "Fitness" },
  { id: "travel", label: "Travel" },
  { id: "academics", label: "Academics" },
  { id: "lifestyle", label: "Life Goals" },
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
    <div className="rounded-2xl border border-[#DFC7AF] bg-[#FFF9F5]/95 backdrop-blur-md shadow-[0_12px_28px_-10px_rgba(56,36,26,0.34),0_1px_0_rgba(255,254,252,0.8)_inset]">
      <div className="mx-auto max-w-[1320px] px-3 sm:px-5 lg:px-6 py-2.5">
        <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-2.5">
          {/* Category Filter Pills */}
          <nav
            aria-label="Vision board categories"
            className="flex items-center gap-1 overflow-x-auto pb-0.5 xl:pb-0 no-scrollbar"
          >
            {NAV_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onSelectCategory(tab.id)}
                  aria-pressed={isActive}
                  className={`relative shrink-0 inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-xs sm:text-[13px] font-medium transition-colors cursor-pointer ${
                    isActive
                      ? "text-[#503C3C]"
                      : "text-[#7B6161] hover:text-[#503C3C] hover:bg-[#FCEEF2]/60"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeCategoryPill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#F8DCE3] border border-[#C98F9F]/40 shadow-[0_2px_10px_-3px_rgba(201,143,159,0.5)]"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    {tab.id === "favorites" && (
                      <Heart
                        className={`w-3.5 h-3.5 ${
                          isActive
                            ? "fill-[#C98F9F] text-[#C98F9F]"
                            : "text-[#C98F9F]"
                        }`}
                      />
                    )}
                    <span>{tab.label}</span>
                    <span
                      className={`text-[10px] rounded-full px-1.5 py-0.2 ${
                        isActive
                          ? "bg-[#FFFEFC]/80 text-[#503C3C]"
                          : "bg-[#EAD8C0]/45 text-[#7A6161]"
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
          <div className="flex items-center gap-1 sm:gap-2 justify-between xl:justify-end overflow-x-auto no-scrollbar shrink-0">
            <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
              <button
                type="button"
                onClick={onOpenUpload}
                className="inline-flex items-center gap-1 sm:gap-1.5 rounded-full border border-[#EAD8C0] bg-[#FFFEFC] px-2 sm:px-3 py-1.5 text-[11px] sm:text-xs font-medium text-[#503C3C] hover:bg-[#FCEEF2] hover:border-[#C98F9F]/45 transition-colors cursor-pointer"
                title="Upload your own personal photos privately"
              >
                <ImagePlus className="w-3.5 h-3.5 text-[#C98F9F]" />
                <span className="hidden sm:inline">Add Photo</span>
                <span className="sm:hidden">Photo</span>
              </button>

              <button
                type="button"
                onClick={onOpenAddNote}
                className="inline-flex items-center gap-1 sm:gap-1.5 rounded-full border border-[#EAD8C0] bg-[#FFFEFC] px-2 sm:px-3 py-1.5 text-[11px] sm:text-xs font-medium text-[#503C3C] hover:bg-[#FCEEF2] hover:border-[#C98F9F]/45 transition-colors cursor-pointer"
                title="Write a handwritten affirmation note"
              >
                <StickyNote className="w-3.5 h-3.5 text-[#C98F9F]" />
                <span className="hidden sm:inline">Add Note</span>
                <span className="sm:hidden">Note</span>
              </button>

              <button
                type="button"
                onClick={onOpenGoals}
                className="inline-flex items-center gap-1 sm:gap-1.5 rounded-full border border-[#EAD8C0] bg-[#FFFEFC] px-2 sm:px-3 py-1.5 text-[11px] sm:text-xs font-medium text-[#503C3C] hover:bg-[#FCEEF2] hover:border-[#C98F9F]/45 transition-colors cursor-pointer"
                title="Open your personal goal tracker"
              >
                <Target className="w-3.5 h-3.5 text-[#C98F9F]" />
                <span>Goals</span>
                <span className="rounded-full bg-[#FCEEF2] px-1.5 text-[10px] font-semibold text-[#503C3C]">
                  {achievedGoalsCount}/{totalGoalsCount}
                </span>
              </button>

              <button
                type="button"
                onClick={onOpenExport}
                className="inline-flex items-center gap-1 sm:gap-1.5 rounded-full border border-[#EAD8C0] bg-[#FFFEFC] px-2 sm:px-3 py-1.5 text-[11px] sm:text-xs font-medium text-[#503C3C] hover:bg-[#FCEEF2] hover:border-[#C98F9F]/45 transition-colors cursor-pointer"
                title="Export your vision board as a high-resolution PNG collage"
              >
                <Download className="w-3.5 h-3.5 text-[#C98F9F]" />
                <span className="hidden md:inline">Export</span>
              </button>
            </div>

            {/* Edit Mode Switch */}
            <button
              type="button"
              onClick={onToggleEditMode}
              aria-pressed={editMode}
              className={`shrink-0 inline-flex items-center gap-1 sm:gap-1.5 rounded-full px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-medium transition-all cursor-pointer ${
                editMode
                  ? "bg-[#503C3C] text-[#FFF9F5] shadow-[0_4px_14px_-4px_rgba(80,60,60,0.45)]"
                  : "bg-[#FCEEF2] text-[#503C3C] border border-[#F8DCE3] hover:bg-[#F8DCE3]"
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>{editMode ? "Done" : "Edit"}</span>
              <span className="hidden sm:inline">{editMode ? "Editing" : "Mode"}</span>
            </button>
          </div>
        </div>

        {/* Edit Mode Studio Helper Bar */}
        {editMode && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#FCEEF2]/90 border border-[#C98F9F]/35 px-3.5 py-2 text-xs text-[#503C3C]"
          >
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <GripVertical className="w-3.5 h-3.5 text-[#C98F9F]" />
                Drag any card handle to rearrange your collage
              </span>
              <span className="hidden sm:inline text-[#C98F9F]">·</span>
              <span className="inline-flex items-center gap-1 text-[#7D6161]">
                <Lock className="w-3 h-3 text-[#C98F9F]" />
                Changes & uploads save privately in this browser
              </span>
            </div>

            <button
              type="button"
              onClick={onResetBoard}
              className="inline-flex items-center gap-1 rounded-full border border-[#C98F9F]/40 bg-[#FFFEFC] px-2.5 py-1 text-[11px] font-medium text-[#7D5E5E] hover:bg-[#F8DCE3] hover:text-[#503C3C] transition-colors cursor-pointer"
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

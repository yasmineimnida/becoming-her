"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpen,
  CalendarHeart,
  ChevronLeft,
  ChevronRight,
  Download,
  Heart,
  ImagePlus,
  LayoutGrid,
  Menu,
  Pause,
  Play,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  StickyNote,
  Target,
  X,
} from "lucide-react";
import { Embroidered2027Patch } from "@/components/decor/ScrapbookDecor";
import { CategoryIcon } from "@/components/decor/CategoryIcon";
import type { BoardCategory, CategoryFilter } from "@/types/vision";

interface SideNavProps {
  activeBoard: CategoryFilter;
  onSelectBoard: (board: CategoryFilter) => void;
  counts: Record<CategoryFilter, number>;
  editMode: boolean;
  onToggleEditMode: () => void;
  motionPaused: boolean;
  onToggleMotion: () => void;
  onOpenUpload: () => void;
  onOpenAddNote: () => void;
  onOpenGoals: () => void;
  onOpenExport: () => void;
  onOpenCredits: () => void;
  onResetBoard: () => void;
  achievedGoalsCount: number;
  totalGoalsCount: number;
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onSetMobileOpen: (open: boolean) => void;
}

const BOARD_ITEMS: {
  id: CategoryFilter;
  label: string;
  showCount?: boolean;
}[] = [
  { id: "dashboard", label: "Dashboard", showCount: false },
  { id: "fitness", label: "Fitness", showCount: true },
  { id: "travel", label: "Travel", showCount: true },
  { id: "academics", label: "Academics", showCount: true },
  { id: "finance", label: "Finance", showCount: true },
  { id: "lifestyle", label: "Life Goals", showCount: true },
  { id: "before2028", label: "Before 2028", showCount: true },
  { id: "favorites", label: "Favorites", showCount: true },
];

export function SideNav({
  activeBoard,
  onSelectBoard,
  counts,
  editMode,
  onToggleEditMode,
  motionPaused,
  onToggleMotion,
  onOpenUpload,
  onOpenAddNote,
  onOpenGoals,
  onOpenExport,
  onOpenCredits,
  onResetBoard,
  achievedGoalsCount,
  totalGoalsCount,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onSetMobileOpen,
}: SideNavProps) {
  const isCategoryBoard =
    activeBoard !== "dashboard" && activeBoard !== "before2028";

  const activeLabel =
    BOARD_ITEMS.find((b) => b.id === activeBoard)?.label ?? "Dashboard";

  const handlePickBoard = (id: CategoryFilter) => {
    onSelectBoard(id);
    onSetMobileOpen(false);
  };

  const renderSidebarInner = (isCompact: boolean) => (
    <div className="flex h-full flex-col justify-between">
      {/* Top Brand Header + Collapse Toggle */}
      <div>
        <div
          className={`flex items-center ${
            isCompact ? "justify-center px-2" : "justify-between px-4"
          } pt-4 pb-3 border-b border-[#FAF6EB]/12`}
        >
          {!isCompact ? (
            <button
              type="button"
              onClick={() => handlePickBoard("dashboard")}
              className="flex items-center gap-2.5 text-left group cursor-pointer"
            >
              <Embroidered2027Patch className="w-16 h-auto -rotate-2 transition-transform group-hover:scale-105" />
              <div className="leading-tight">
                <p className="font-marker text-base text-[#EFE088] tracking-wide">
                  Vision Board
                </p>
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#C6D1C2]">
                  Before 2028
                </p>
              </div>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => handlePickBoard("dashboard")}
              title="2027 Vision Board Dashboard"
              className="cursor-pointer"
            >
              <Embroidered2027Patch className="w-12 h-auto -rotate-2" />
            </button>
          )}

          {/* Desktop Collapse/Expand Button */}
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label={isCompact ? "Expand sidebar" : "Collapse sidebar"}
            title={isCompact ? "Expand sidebar" : "Collapse sidebar"}
            className="hidden lg:inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#FAF6EB]/15 bg-[#364538] text-[#EFE088] hover:bg-[#465748] transition-colors cursor-pointer"
          >
            {isCompact ? (
              <ChevronRight className="w-3.5 h-3.5" />
            ) : (
              <ChevronLeft className="w-3.5 h-3.5" />
            )}
          </button>

          {/* Mobile Drawer Close Button */}
          <button
            type="button"
            onClick={() => onSetMobileOpen(false)}
            aria-label="Close navigation menu"
            className="lg:hidden inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#FAF6EB]/15 bg-[#364538] text-[#FAF6EB] hover:bg-[#465748] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Separate Boards Navigation List */}
        <div className={`${isCompact ? "px-2" : "px-3"} pt-4`}>
          {!isCompact && (
            <p className="px-2.5 pb-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A8B7A6]">
              Boards
            </p>
          )}
          <nav
            aria-label="Vision board sections"
            className="space-y-1"
          >
            {BOARD_ITEMS.map((item) => {
              const isActive = activeBoard === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handlePickBoard(item.id)}
                  aria-current={isActive ? "page" : undefined}
                  title={isCompact ? item.label : undefined}
                  className={`relative w-full flex items-center ${
                    isCompact ? "justify-center px-2 py-2.5" : "justify-between px-3 py-2"
                  } rounded-xl text-xs sm:text-[13px] font-medium transition-colors cursor-pointer ${
                    isActive
                      ? "text-[#243026]"
                      : "text-[#E6E2D5] hover:bg-[#3A4A3D] hover:text-[#FAF6EB]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId={isCompact ? "activeSidePillCompact" : "activeSidePill"}
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-[#EFE088] shadow-[0_4px_14px_-4px_rgba(14,20,15,0.45)]"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2.5 min-w-0">
                    {item.id === "dashboard" ? (
                      <LayoutGrid
                        className={`w-4 h-4 shrink-0 ${
                          isActive ? "text-[#243026]" : "text-[#EFE088]"
                        }`}
                      />
                    ) : item.id === "before2028" ? (
                      <CalendarHeart
                        className={`w-4 h-4 shrink-0 ${
                          isActive ? "text-[#243026]" : "text-[#EFE088]"
                        }`}
                      />
                    ) : item.id === "favorites" ? (
                      <Heart
                        className={`w-4 h-4 shrink-0 ${
                          isActive
                            ? "fill-[#C96B65] text-[#C96B65]"
                            : "text-[#E69D98]"
                        }`}
                      />
                    ) : (
                      <CategoryIcon
                        category={item.id as BoardCategory}
                        className={`w-4 h-4 shrink-0 ${
                          isActive ? "text-[#243026]" : "text-[#EFE088]"
                        }`}
                      />
                    )}
                    {!isCompact && <span className="truncate">{item.label}</span>}
                  </span>

                  {!isCompact && item.showCount && (
                    <span
                      className={`relative z-10 text-[10px] rounded-full px-1.5 py-0.5 font-semibold ${
                        isActive
                          ? "bg-[#243026]/12 text-[#243026]"
                          : "bg-[#38473A] text-[#C9D3C5]"
                      }`}
                    >
                      {counts[item.id]}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Bottom Studio Tools */}
      <div
        className={`${
          isCompact ? "px-2" : "px-3"
        } pt-3 pb-4 border-t border-[#FAF6EB]/12 space-y-2`}
      >
        {!isCompact && (
          <p className="px-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A8B7A6]">
            Studio Tools
          </p>
        )}

        <div className={isCompact ? "space-y-1.5" : "grid grid-cols-2 gap-1.5"}>
          <button
            type="button"
            onClick={() => {
              onOpenUpload();
              onSetMobileOpen(false);
            }}
            title="Upload your own personal photos privately"
            className={`inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#FAF6EB]/15 bg-[#364538] ${
              isCompact ? "w-full p-2.5" : "px-2.5 py-2"
            } text-xs font-medium text-[#FAF6EB] hover:bg-[#465748] hover:border-[#EFE088]/45 transition-colors cursor-pointer`}
          >
            <ImagePlus className="w-3.5 h-3.5 text-[#EFE088] shrink-0" />
            {!isCompact && <span>Photo</span>}
          </button>

          <button
            type="button"
            onClick={() => {
              onOpenAddNote();
              onSetMobileOpen(false);
            }}
            title="Write a handwritten affirmation note"
            className={`inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#FAF6EB]/15 bg-[#364538] ${
              isCompact ? "w-full p-2.5" : "px-2.5 py-2"
            } text-xs font-medium text-[#FAF6EB] hover:bg-[#465748] hover:border-[#EFE088]/45 transition-colors cursor-pointer`}
          >
            <StickyNote className="w-3.5 h-3.5 text-[#EFE088] shrink-0" />
            {!isCompact && <span>Note</span>}
          </button>

          <button
            type="button"
            onClick={() => {
              onOpenGoals();
              onSetMobileOpen(false);
            }}
            title="Open Goals Before 2028 checklist drawer"
            className={`inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#FAF6EB]/15 bg-[#364538] ${
              isCompact ? "w-full p-2.5" : "px-2.5 py-2"
            } text-xs font-medium text-[#FAF6EB] hover:bg-[#465748] hover:border-[#EFE088]/45 transition-colors cursor-pointer`}
          >
            <Target className="w-3.5 h-3.5 text-[#EFE088] shrink-0" />
            {!isCompact && (
              <span>
                Goals{" "}
                <span className="text-[10px] text-[#EFE088]">
                  {achievedGoalsCount}/{totalGoalsCount}
                </span>
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              onOpenExport();
              onSetMobileOpen(false);
            }}
            title="Download high-resolution PNG poster"
            className={`inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#FAF6EB]/15 bg-[#364538] ${
              isCompact ? "w-full p-2.5" : "px-2.5 py-2"
            } text-xs font-medium text-[#FAF6EB] hover:bg-[#465748] hover:border-[#EFE088]/45 transition-colors cursor-pointer`}
          >
            <Download className="w-3.5 h-3.5 text-[#EFE088] shrink-0" />
            {!isCompact && <span>Export</span>}
          </button>
        </div>

        {/* Edit Board Toggle (on category & favorites boards) */}
        {isCategoryBoard && (
          <div className="space-y-1.5 pt-0.5">
            <button
              type="button"
              onClick={onToggleEditMode}
              aria-pressed={editMode}
              title={editMode ? "Finish rearranging board" : "Edit & drag cards on this board"}
              className={`w-full inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium transition-all cursor-pointer ${
                editMode
                  ? "bg-[#EFE088] text-[#243026] shadow-md"
                  : "bg-[#F6E3DF]/18 text-[#FAF6EB] border border-[#F6E3DF]/30 hover:bg-[#F6E3DF]/28"
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
              {!isCompact && <span>{editMode ? "Done Editing" : "Edit Board"}</span>}
            </button>

            {editMode && !isCompact && (
              <button
                type="button"
                onClick={onResetBoard}
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#FAF6EB]/15 bg-[#2A352C] px-3 py-1.5 text-[11px] text-[#D8D3C3] hover:bg-[#3A4A3D] cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset Curated Layout</span>
              </button>
            )}
          </div>
        )}

        {/* Living Motion + Credits Mini Footer */}
        <div
          className={`flex items-center ${
            isCompact ? "flex-col gap-1.5" : "justify-between px-1"
          } pt-1.5 text-[11px] text-[#B9C5B6]`}
        >
          <button
            type="button"
            onClick={onToggleMotion}
            aria-pressed={!motionPaused}
            title={motionPaused ? "Resume living motion" : "Pause living motion"}
            className="inline-flex items-center gap-1 hover:text-[#EFE088] transition-colors cursor-pointer"
          >
            {motionPaused ? (
              <Play className="w-3 h-3 text-[#EFE088]" />
            ) : (
              <Pause className="w-3 h-3 text-[#EFE088]" />
            )}
            {!isCompact && <span>{motionPaused ? "Motion Off" : "Motion On"}</span>}
          </button>

          <button
            type="button"
            onClick={() => {
              onOpenCredits();
              onSetMobileOpen(false);
            }}
            title="Photography credits & sources"
            className="inline-flex items-center gap-1 hover:text-[#EFE088] transition-colors cursor-pointer"
          >
            <BookOpen className="w-3 h-3" />
            {!isCompact && <span>Credits</span>}
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Left Side Navigation Bar */}
      <aside
        aria-label="Primary sidebar navigation"
        className={`hidden lg:flex flex-col shrink-0 sticky top-0 h-screen bg-[#29352B]/96 backdrop-blur-md border-r border-[#D8BF9B]/22 shadow-[8px_0_30px_-12px_rgba(10,16,11,0.5)] z-40 transition-[width] duration-300 ${
          collapsed ? "w-[74px]" : "w-[238px]"
        }`}
      >
        {renderSidebarInner(collapsed)}
      </aside>

      {/* Mobile Compact Top Header Bar (opens Slide-Out Side Nav Drawer) */}
      <header className="lg:hidden sticky top-0 z-40 flex items-center justify-between gap-2 bg-[#29352B]/96 backdrop-blur-md border-b border-[#D8BF9B]/25 px-3 py-2.5 shadow-md">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={() => onSetMobileOpen(true)}
            aria-label="Open side navigation menu"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#FAF6EB]/18 bg-[#364538] text-[#EFE088] hover:bg-[#465748] cursor-pointer"
          >
            <Menu className="w-4 h-4" />
          </button>
          <Embroidered2027Patch className="w-12 h-auto shrink-0 -rotate-2" />
          <div className="min-w-0 leading-tight">
            <p className="font-marker text-sm text-[#EFE088] truncate">
              {activeLabel}
            </p>
            <p className="text-[9px] uppercase tracking-[0.16em] text-[#C6D1C2]">
              2027 Vision Board
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onOpenGoals}
            className="inline-flex items-center gap-1 rounded-full bg-[#EFE088] px-2.5 py-1.5 text-[11px] font-semibold text-[#243026] cursor-pointer"
          >
            <Sparkles className="w-3 h-3" />
            <span>
              {achievedGoalsCount}/{totalGoalsCount}
            </span>
          </button>
          {isCategoryBoard && (
            <button
              type="button"
              onClick={onToggleEditMode}
              aria-pressed={editMode}
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[11px] font-medium cursor-pointer ${
                editMode
                  ? "bg-[#EFE088] text-[#243026]"
                  : "bg-[#364538] text-[#FAF6EB] border border-[#FAF6EB]/18"
              }`}
            >
              <SlidersHorizontal className="w-3 h-3" />
              <span>{editMode ? "Done" : "Edit"}</span>
            </button>
          )}
        </div>
      </header>

      {/* Mobile Slide-Out Side Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => onSetMobileOpen(false)}
            className="lg:hidden fixed inset-0 z-50 bg-[#121A13]/65 backdrop-blur-xs flex"
            role="dialog"
            aria-modal="true"
            aria-label="Vision board side navigation"
          >
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 340, damping: 34 }}
              onClick={(e) => e.stopPropagation()}
              className="h-full w-[264px] max-w-[82vw] bg-[#29352B] border-r border-[#D8BF9B]/25 shadow-2xl overflow-y-auto"
            >
              {renderSidebarInner(false)}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  rectSortingStrategy,
  sortableKeyboardCoordinates,
} from "@dnd-kit/sortable";
import { AnimatePresence, motion } from "framer-motion";
import {
  GripVertical,
  Heart,
  ImagePlus,
  Lock,
  RotateCcw,
  StickyNote,
} from "lucide-react";
import { VisionCard } from "@/components/VisionCard";
import { NoteCard } from "@/components/NoteCard";
import {
  CutoutStar,
  PushPin,
  TinyDoodleStar,
} from "@/components/decor/ScrapbookDecor";
import { CategoryIcon } from "@/components/decor/CategoryIcon";
import { CATEGORY_MAP } from "@/data/visionData";
import type {
  BoardCategory,
  BoardItem,
  CategoryFilter,
  FrameStyle,
  NoteBoardItem,
  PhotoBoardItem,
} from "@/types/vision";

interface VisionBoardMasonryProps {
  items: BoardItem[];
  activeCategory: CategoryFilter;
  favorites: Set<string>;
  editMode: boolean;
  onReorder: (activeId: string, overId: string) => void;
  onToggleFavorite: (id: string) => void;
  onOpenLightbox: (item: PhotoBoardItem) => void;
  onCycleFrame: (id: string, nextFrame: FrameStyle) => void;
  onEditPhoto: (item: PhotoBoardItem) => void;
  onEditNote: (note: NoteBoardItem) => void;
  onRemoveItem: (id: string) => void;
  onOpenUpload: () => void;
  onOpenAddNote: () => void;
  onResetFilter: () => void;
  onResetBoard: () => void;
}

function getResponsiveColumnCount(): number {
  if (typeof window === "undefined") return 4;
  const w = window.innerWidth;
  if (w >= 1180) return 4;
  if (w >= 780) return 3;
  if (w >= 500) return 2;
  return 1;
}

function estimateCardHeight(item: BoardItem): number {
  if (item.type === "note") {
    return item.paper === "blush-sticky" ? 0.68 : 0.78;
  }
  const ratio =
    item.width && item.height
      ? Math.max(0.68, Math.min(1.52, item.width / item.height))
      : 0.78;
  const frameExtra = item.frame === "polaroid" ? 0.25 : 0.08;
  return 1 / ratio + frameExtra;
}

export function VisionBoardMasonry({
  items,
  activeCategory,
  favorites,
  editMode,
  onReorder,
  onToggleFavorite,
  onOpenLightbox,
  onCycleFrame,
  onEditPhoto,
  onEditNote,
  onRemoveItem,
  onOpenUpload,
  onOpenAddNote,
  onResetFilter,
  onResetBoard,
}: VisionBoardMasonryProps) {
  const [activeDragId, setActiveDragId] = useState<string | null>(null);
  const [columnCount, setColumnCount] = useState<number>(4);

  useEffect(() => {
    const update = () => setColumnCount(getResponsiveColumnCount());
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 180, tolerance: 6 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const itemIds = useMemo(() => items.map((i) => i.id), [items]);
  const activeItem = useMemo(
    () =>
      activeDragId ? items.find((i) => i.id === activeDragId) ?? null : null,
    [activeDragId, items]
  );

  // Shortest-column height-balanced distribution so every board fills evenly
  // across the bottom with zero large empty green voids.
  const balancedColumns = useMemo(() => {
    const cols: BoardItem[][] = Array.from({ length: columnCount }, () => []);
    const heights = new Array<number>(columnCount).fill(0);

    for (const item of items) {
      let shortest = 0;
      for (let c = 1; c < columnCount; c++) {
        if (heights[c] < heights[shortest]) shortest = c;
      }
      cols[shortest].push(item);
      heights[shortest] += estimateCardHeight(item);
    }

    return cols;
  }, [items, columnCount]);

  const categoryMeta =
    activeCategory !== "dashboard" &&
    activeCategory !== "favorites" &&
    activeCategory !== "before2028"
      ? CATEGORY_MAP[activeCategory as BoardCategory]
      : null;

  const handleDragStart = (event: DragStartEvent) => {
    setActiveDragId(String(event.active.id));
  };

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveDragId(null);
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    onReorder(String(active.id), String(over.id));
  };

  return (
    <section
      id="vision-board"
      aria-label="Vision board collage"
      className="mx-auto w-full px-2.5 sm:px-4 lg:px-5 pt-3.5 pb-6 sm:pt-4 sm:pb-7"
    >
      {/* Compact Pinned Chapter Board Header */}
      <AnimatePresence mode="wait" initial={false}>
        {categoryMeta ? (
          <motion.header
            key={categoryMeta.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className="relative mb-4 rounded-xl border border-[#DDD4BE] bg-[#FAF6EB] px-4 py-3.5 sm:px-6 sm:py-4 scrapbook-note-shadow"
          >
            <PushPin
              variant="rose-gold"
              size="sm"
              className="absolute -top-2 left-6"
            />
            <PushPin
              variant="champagne"
              size="sm"
              className="absolute -top-2 right-6"
            />
            <CutoutStar
              className="hidden sm:block w-8 h-8 absolute -bottom-3 -right-3 z-20"
              fill="#EFE088"
              rotate={16}
            />
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#556657]">
                  <CategoryIcon
                    category={categoryMeta.id}
                    className="w-3.5 h-3.5 text-[#465748]"
                  />
                  <span>Chapter Vision Board</span>
                </div>
                <h2 className="mt-0.5 font-display text-3xl sm:text-4xl text-[#243026] font-semibold leading-tight">
                  {categoryMeta.label}
                </h2>
                <p className="mt-0.5 font-serif italic text-sm sm:text-base text-[#4B5C4E]">
                  {categoryMeta.theme}
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {categoryMeta.featuredAffirmations.map((aff, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#EFE088]/75 border border-[#D8C565] px-3 py-1 font-marker text-sm sm:text-base text-[#243026]"
                  >
                    <TinyDoodleStar className="w-3 h-3" color="#374639" />
                    {aff}
                  </span>
                ))}
              </div>
            </div>
          </motion.header>
        ) : activeCategory === "favorites" ? (
          <motion.header
            key="favorites"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className="relative mb-4 rounded-xl border border-[#DDD4BE] bg-[#FAF6EB] px-4 py-3.5 sm:px-6 sm:py-4 scrapbook-note-shadow"
          >
            <PushPin
              variant="blush"
              size="sm"
              className="absolute -top-2 left-6"
            />
            <PushPin
              variant="champagne"
              size="sm"
              className="absolute -top-2 right-6"
            />
            <div className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#556657]">
              <Heart className="w-3 h-3 fill-[#C96B65] text-[#C96B65]" />
              <span>Curated Keepsake Board</span>
            </div>
            <h2 className="mt-0.5 font-display text-3xl sm:text-4xl text-[#243026] font-semibold">
              My Favorite Visions
            </h2>
          </motion.header>
        ) : null}
      </AnimatePresence>

      {/* Edit Mode Helper Ribbon inside the active category board */}
      {editMode && items.length > 0 && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#EFE088]/92 border border-[#D6C46A] px-4 py-2 text-xs text-[#243026] shadow-md">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <GripVertical className="w-3.5 h-3.5 text-[#374639]" />
              Drag any card handle to rearrange this board
            </span>
            <span className="hidden sm:inline text-[#6E7D6F]">·</span>
            <span className="inline-flex items-center gap-1 text-[#3E4F40]">
              <Lock className="w-3 h-3 text-[#374639]" />
              Changes save privately in this browser
            </span>
          </div>
          <button
            type="button"
            onClick={onResetBoard}
            className="inline-flex items-center gap-1 rounded-full border border-[#C6B999] bg-[#FAF6EB] px-2.5 py-1 text-[11px] font-medium text-[#243026] hover:bg-[#F6E3DF] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset Layout</span>
          </button>
        </div>
      )}

      {/* Empty State (e.g., Favorites empty) */}
      {items.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto my-12 max-w-md rounded-2xl border border-[#DDD4BE] bg-[#FAF6EB] p-10 text-center polaroid-shadow"
        >
          <div className="mx-auto mb-3 flex justify-center">
            <CutoutStar className="w-14 h-14" fill="#EFE088" rotate={-8} />
          </div>
          {activeCategory === "favorites" ? (
            <>
              <h3 className="font-display text-3xl text-[#243026]">
                Your Favorite Visions
              </h3>
              <p className="mt-2 text-sm text-[#4D5E50] leading-relaxed">
                Tap the little{" "}
                <Heart className="inline w-3.5 h-3.5 text-[#C96B65]" /> on any
                photograph or handwritten note to curate your most cherished
                favorites here.
              </p>
              <button
                type="button"
                onClick={onResetFilter}
                className="mt-6 rounded-full bg-[#374639] px-6 py-2.5 text-xs font-medium text-[#FAF6EB] hover:bg-[#29352B] transition-colors cursor-pointer"
              >
                Back to 2027 Dashboard
              </button>
            </>
          ) : (
            <>
              <h3 className="font-display text-3xl text-[#243026]">
                A Fresh Blank Page
              </h3>
              <p className="mt-2 text-sm text-[#4D5E50]">
                Add your own photograph or handwritten affirmation note to fill
                this chapter.
              </p>
              <div className="mt-6 flex items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={onOpenUpload}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#374639] px-4 py-2 text-xs font-medium text-[#FAF6EB] cursor-pointer"
                >
                  <ImagePlus className="w-3.5 h-3.5 text-[#EFE088]" />
                  Add Photo
                </button>
                <button
                  type="button"
                  onClick={onOpenAddNote}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#EFE088] border border-[#D4BF5E] px-4 py-2 text-xs font-medium text-[#243026] cursor-pointer"
                >
                  <StickyNote className="w-3.5 h-3.5" />
                  Add Note
                </button>
              </div>
            </>
          )}
        </motion.div>
      ) : (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
        >
          <SortableContext items={itemIds} strategy={rectSortingStrategy}>
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0.35 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="vision-masonry-grid"
            >
              {balancedColumns.map((colItems, colIdx) => (
                <div key={colIdx} className="vision-masonry-column">
                  {colItems.map((item) =>
                    item.type === "photo" ? (
                      <VisionCard
                        key={item.id}
                        item={item}
                        isFavorite={favorites.has(item.id)}
                        editMode={editMode}
                        onToggleFavorite={onToggleFavorite}
                        onOpenLightbox={onOpenLightbox}
                        onCycleFrame={onCycleFrame}
                        onEditItem={onEditPhoto}
                        onRemoveItem={onRemoveItem}
                      />
                    ) : (
                      <NoteCard
                        key={item.id}
                        item={item}
                        isFavorite={favorites.has(item.id)}
                        editMode={editMode}
                        onToggleFavorite={onToggleFavorite}
                        onEditNote={onEditNote}
                        onRemoveNote={onRemoveItem}
                      />
                    )
                  )}
                </div>
              ))}
            </motion.div>
          </SortableContext>

          <DragOverlay>
            {activeItem ? (
              <div className="w-[280px] opacity-95 rotate-2 pointer-events-none">
                {activeItem.type === "photo" ? (
                  <VisionCard
                    item={activeItem}
                    isFavorite={favorites.has(activeItem.id)}
                    editMode={editMode}
                    onToggleFavorite={() => {}}
                    onOpenLightbox={() => {}}
                    onCycleFrame={() => {}}
                    onEditItem={() => {}}
                    onRemoveItem={() => {}}
                    isDragOverlay
                  />
                ) : (
                  <NoteCard
                    item={activeItem}
                    isFavorite={favorites.has(activeItem.id)}
                    editMode={editMode}
                    onToggleFavorite={() => {}}
                    onEditNote={() => {}}
                    onRemoveNote={() => {}}
                    isDragOverlay
                  />
                )}
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
      )}
    </section>
  );
}

"use client";

import React, { useMemo, useState } from "react";
import Masonry from "react-masonry-css";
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
import { Heart, ImagePlus, StickyNote } from "lucide-react";
import { VisionCard } from "@/components/VisionCard";
import { NoteCard } from "@/components/NoteCard";
import { PushPin, SatinBow, TinySparkle } from "@/components/decor/ScrapbookDecor";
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
}

const MASONRY_BREAKPOINTS = {
  default: 4,
  1200: 3,
  820: 2,
  500: 1,
};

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
}: VisionBoardMasonryProps) {
  const [activeDragId, setActiveDragId] = useState<string | null>(null);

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
    () => (activeDragId ? items.find((i) => i.id === activeDragId) ?? null : null),
    [activeDragId, items]
  );

  const categoryMeta =
    activeCategory !== "all" &&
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
      className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 pt-8 pb-12 sm:pt-10 sm:pb-16"
    >
      {/* Editorial Category Chapter Header when viewing a single chapter */}
      <AnimatePresence mode="wait">
        {categoryMeta && (
          <motion.header
            key={categoryMeta.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
            className="relative mb-9 rounded-xl border border-[#C4D7EC] buttercream-daisy-paper px-6 py-5 sm:px-8 sm:py-6 scrapbook-note-shadow"
          >
            <PushPin
              variant="rose-gold"
              size="sm"
              className="absolute -top-2.5 left-6"
            />
            <PushPin
              variant="blush"
              size="sm"
              className="absolute -top-2.5 right-6"
            />
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#5B7AA9]">
                  <span aria-hidden="true">{categoryMeta.icon}</span>
                  <span>Vision Chapter</span>
                </div>
                <h2 className="mt-1 font-display text-3xl sm:text-4xl text-[#2F4B78] font-medium">
                  {categoryMeta.label}
                </h2>
                <p className="mt-1 font-serif italic text-base sm:text-lg text-[#4D6C9B]">
                  {categoryMeta.theme}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {categoryMeta.featuredAffirmations.map((aff, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#FCE3EC] border border-[#F2C3D4] px-3.5 py-1.5 font-handwriting text-lg text-[#355589]"
                  >
                    <TinySparkle className="w-3 h-3" color="#5A82B5" />
                    {aff}
                  </span>
                ))}
              </div>
            </div>
          </motion.header>
        )}
      </AnimatePresence>

      {/* Empty State (e.g., Favorites empty) */}
      {items.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto my-12 max-w-md rounded-3xl border border-[#C4D7EC] buttercream-daisy-paper p-10 text-center polaroid-shadow"
        >
          <div className="mx-auto mb-3 flex justify-center">
            <SatinBow className="w-16 h-11" />
          </div>
          {activeCategory === "favorites" ? (
            <>
              <h3 className="font-display text-3xl text-[#2F4B78]">
                Your Favorite Visions
              </h3>
              <p className="mt-2 text-sm text-[#4E6FA8] leading-relaxed">
                Tap the little <Heart className="inline w-3.5 h-3.5 text-[#E69CB5]" /> on any photograph or handwritten note to curate your most cherished favorites here.
              </p>
              <button
                type="button"
                onClick={onResetFilter}
                className="mt-6 rounded-full bg-[#2F4B78] px-6 py-2.5 text-xs font-medium text-[#FFFDF5] hover:bg-[#3D5D8F] transition-colors cursor-pointer"
              >
                Explore All Dreams
              </button>
            </>
          ) : (
            <>
              <h3 className="font-display text-3xl text-[#2F4B78]">
                A Fresh Blank Page
              </h3>
              <p className="mt-2 text-sm text-[#4E6FA8]">
                Add your own photograph or handwritten affirmation note to fill this chapter.
              </p>
              <div className="mt-6 flex items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={onOpenUpload}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#2F4B78] px-4 py-2 text-xs font-medium text-[#FFFDF5] cursor-pointer"
                >
                  <ImagePlus className="w-3.5 h-3.5" />
                  Add Photo
                </button>
                <button
                  type="button"
                  onClick={onOpenAddNote}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#FCE3EC] border border-[#F2C3D4] px-4 py-2 text-xs font-medium text-[#2F4B78] cursor-pointer"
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
              initial={{ opacity: 0.25 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35 }}
            >
              <Masonry
                breakpointCols={MASONRY_BREAKPOINTS}
                className="vision-masonry-grid"
                columnClassName="vision-masonry-column"
              >
                {items.map((item) =>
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
              </Masonry>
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

"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  GripVertical,
  Heart,
  Layers,
  Lock,
  Pencil,
  Trash2,
} from "lucide-react";
import {
  CutoutStar,
  PushPin,
  SatinBow,
  WashiTape,
} from "@/components/decor/ScrapbookDecor";
import type { FrameStyle, PhotoBoardItem } from "@/types/vision";

interface VisionCardProps {
  item: PhotoBoardItem;
  isFavorite: boolean;
  editMode: boolean;
  onToggleFavorite: (id: string) => void;
  onOpenLightbox: (item: PhotoBoardItem) => void;
  onCycleFrame: (id: string, nextFrame: FrameStyle) => void;
  onEditItem: (item: PhotoBoardItem) => void;
  onRemoveItem: (id: string) => void;
  isDragOverlay?: boolean;
}

const FRAME_CYCLE: Record<FrameStyle, FrameStyle> = {
  polaroid: "editorial",
  editorial: "torn",
  torn: "polaroid",
};

export function VisionCard({
  item,
  isFavorite,
  editMode,
  onToggleFavorite,
  onOpenLightbox,
  onCycleFrame,
  onEditItem,
  onRemoveItem,
  isDragOverlay = false,
}: VisionCardProps) {
  const reduced = useReducedMotion();
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: item.id,
    disabled: !editMode || isDragOverlay,
  });

  const sortableStyle: React.CSSProperties = isDragOverlay
    ? {}
    : {
        transform: CSS.Transform.toString(transform),
        transition,
      };

  const baseTilt = reduced ? 0 : item.tilt * 0.78;
  const aspectRatio =
    item.width && item.height
      ? Math.max(0.68, Math.min(1.52, item.width / item.height))
      : 0.78;

  const isPolaroid = item.frame === "polaroid";
  const isTorn = item.frame === "torn";

  const pinVariants = ["pearl", "blush", "rose-gold", "champagne"] as const;
  const pinHash = item.id
    .split("")
    .reduce((acc, ch, i) => acc + ch.charCodeAt(0) * (i + 1), 0);
  const pinVariant = pinVariants[pinHash % pinVariants.length];

  const fastenerMode =
    item.tape !== "none" && pinHash % 3 === 0
      ? "tape"
      : pinHash % 3 === 1
        ? "pin"
        : "clean";

  const swayClass =
    reduced || isDragOverlay || isDragging
      ? ""
      : pinHash % 2 === 0
        ? "cork-sway-a"
        : "cork-sway-b";
  const swayDur = `${(6.4 + (pinHash % 7) * 0.55).toFixed(2)}s`;
  const swayDelay = `${-((pinHash % 11) * 0.65).toFixed(2)}s`;

  const kbClass = reduced ? "" : `photo-living-${pinHash % 4}`;
  const kbDur = `${(13.5 + (pinHash % 6) * 1.4).toFixed(1)}s`;
  const kbDelay = `${-((pinHash % 9) * 1.7).toFixed(1)}s`;

  const swayStyle = {
    "--base-tilt": `${baseTilt}deg`,
    "--sway-dur": swayDur,
    "--sway-delay": swayDelay,
    transform:
      reduced || isDragOverlay || isDragging
        ? `rotate(${baseTilt}deg)`
        : undefined,
  } as React.CSSProperties;

  const imgMotionStyle = {
    "--kb-dur": kbDur,
    "--kb-delay": kbDelay,
  } as React.CSSProperties;

  return (
    <div
      ref={isDragOverlay ? undefined : setNodeRef}
      style={sortableStyle}
      className={`relative group select-none ${
        isDragging ? "opacity-35 z-0" : "z-10 hover:z-30"
      }`}
    >
      <div className={swayClass} style={swayStyle}>
        <motion.article
          initial={reduced || isDragOverlay ? false : { opacity: 0, y: 10 }}
          whileInView={isDragOverlay ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          whileHover={
            reduced || isDragging
              ? undefined
              : {
                  y: -5,
                  scale: 1.022,
                  transition: { duration: 0.25, ease: "easeOut" },
                }
          }
          className="relative"
        >
          {/* Gallery-Grade Scrapbook Print Frame */}
          <div
            className={`relative transition-shadow duration-300 ${
              isPolaroid
                ? "polaroid-cardstock p-2 pb-2 rounded-[3px] collage-photo-shadow group-hover:polaroid-shadow-hover"
                : isTorn
                  ? "bg-[#FAF6EB] p-1.5 torn-paper collage-photo-shadow"
                  : "bg-[#FAF6EB]/95 p-[3px] rounded-[3px] collage-photo-shadow group-hover:polaroid-shadow-hover"
            }`}
          >
            {/* Optional Pastel Washi Tape or Brass Pushpin */}
            {fastenerMode === "pin" && (
              <PushPin
                variant={pinVariant}
                size="sm"
                className="absolute -top-2 left-1/2 -translate-x-1/2 z-20"
              />
            )}
            {fastenerMode === "tape" && (
              <WashiTape
                style={item.tape}
                rotate={item.tilt > 0 ? -4 : 4}
                className="absolute -top-2.5 left-1/2 -translate-x-1/2 z-20"
              />
            )}

            {/* Subtle Collage Accents */}
            {item.sticker === "sparkle" && (
              <CutoutStar
                className="w-8 h-8 absolute -top-3.5 -left-3 z-20"
                fill="#F5ECBA"
                rotate={pinHash % 2 === 0 ? -14 : 16}
              />
            )}
            {item.sticker === "flower" && (
              <CutoutStar
                className="w-7 h-7 absolute -bottom-3 -right-2.5 z-20"
                fill="#EFE088"
                rotate={14}
              />
            )}
            {item.sticker === "bow" && (
              <div className="pointer-events-none absolute -top-3 -right-2.5 z-20 rotate-12">
                <SatinBow className="w-9 h-6" />
              </div>
            )}

            {/* Edit Mode Controls */}
            {editMode && (
              <div className="absolute top-2 left-2 right-2 z-30 flex items-center justify-between gap-1">
                <button
                  type="button"
                  {...attributes}
                  {...listeners}
                  aria-label={`Drag to reorder ${item.title}`}
                  className="inline-flex items-center gap-1 rounded-full bg-[#EFE088] px-2.5 py-1 text-[11px] font-semibold text-[#243026] shadow-md cursor-grab active:cursor-grabbing touch-none"
                >
                  <GripVertical className="w-3.5 h-3.5" />
                  <span>Drag</span>
                </button>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onCycleFrame(item.id, FRAME_CYCLE[item.frame]);
                    }}
                    title={`Frame style: ${item.frame} (click to switch)`}
                    className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#FAF6EB]/95 text-[#243026] shadow-sm hover:bg-[#EFE088] transition-colors cursor-pointer"
                  >
                    <Layers className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onEditItem(item);
                    }}
                    title="Edit caption & details"
                    className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#FAF6EB]/95 text-[#243026] shadow-sm hover:bg-[#EFE088] transition-colors cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemoveItem(item.id);
                    }}
                    title={item.isCustom ? "Delete uploaded photo" : "Hide photo from board"}
                    className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#FAF6EB]/95 text-[#B4534D] shadow-sm hover:bg-[#F6E3DF] transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            {/* Moving Real Photograph with Cohesive Warm Editorial Film Grading */}
            <div
              role="button"
              tabIndex={0}
              onClick={() => onOpenLightbox(item)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onOpenLightbox(item);
                }
              }}
              aria-label={`Open ${item.title} in lightbox`}
              style={{ aspectRatio: `${aspectRatio}` }}
              className="relative w-full overflow-hidden bg-[#374639] rounded-[2px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EFE088]"
            >
              <img
                src={item.src}
                alt={item.title}
                loading="eager"
                decoding="async"
                style={imgMotionStyle}
                className={`h-full w-full object-cover aesthetic-film-photo ${kbClass}`}
              />

              {/* Warm Editorial Film Light & Matte Edge Sheen */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 aesthetic-film-overlay"
              />

              {/* Private Upload Badge */}
              {item.isCustom && (
                <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-full bg-[#FAF6EB]/92 px-2 py-0.5 text-[10px] font-medium text-[#243026] shadow-xs">
                  <Lock className="w-2.5 h-2.5 text-[#465748]" />
                  Private
                </span>
              )}

              {/* Graceful Hover Caption Ribbon for Editorial & Torn Prints */}
              {!isPolaroid && (
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1B241D]/78 via-[#1B241D]/35 to-transparent px-3 pb-2.5 pt-7 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="font-serif italic text-[13px] leading-snug text-[#FAF6EB] drop-shadow-[0_1px_3px_rgba(0,0,0,0.65)]">
                    {item.caption}
                  </p>
                </div>
              )}
            </div>

            {/* Authentic Handwritten Polaroid Chin — Zero Overlap With Neighboring Cards */}
            {isPolaroid && (
              <div className="pt-2 pb-1 px-1 text-center">
                <p className="font-handwriting text-[17px] leading-[1.15] text-[#433931]">
                  {item.caption}
                </p>
              </div>
            )}

            {/* Heart Favorite Button */}
            {!editMode && (
              <motion.button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleFavorite(item.id);
                }}
                whileTap={reduced ? undefined : { scale: 0.8 }}
                animate={
                  isFavorite && !reduced
                    ? { scale: [1, 1.24, 1] }
                    : { scale: 1 }
                }
                transition={{ duration: 0.28 }}
                aria-label={
                  isFavorite
                    ? `Remove ${item.title} from favorites`
                    : `Favorite ${item.title}`
                }
                aria-pressed={isFavorite}
                className={`absolute top-2.5 right-2.5 z-20 inline-flex h-8 w-8 items-center justify-center rounded-full backdrop-blur-md transition-all cursor-pointer ${
                  isFavorite
                    ? "bg-[#FAF6EB]/95 text-[#D16F69] shadow-sm opacity-100"
                    : "bg-[#243026]/55 text-[#FAF6EB] opacity-0 group-hover:opacity-100 focus:opacity-100 hover:bg-[#FAF6EB] hover:text-[#D16F69]"
                }`}
              >
                <Heart
                  className={`w-4 h-4 transition-colors ${
                    isFavorite ? "fill-[#D16F69] text-[#D16F69]" : ""
                  }`}
                />
              </motion.button>
            )}
          </div>
        </motion.article>
      </div>
    </div>
  );
}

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
  HandDrawnArrow,
  PushPin,
  SatinBow,
  TinyDoodleStar,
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

const CATEGORY_LABEL: Record<PhotoBoardItem["category"], string> = {
  fitness: "Fitness",
  travel: "Travel",
  academics: "Academics",
  finance: "Finance",
  lifestyle: "Life Goals",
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

  const baseTilt = reduced ? 0 : item.tilt;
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

  // Authentic cut-and-paste look: ~40% have tape/pin, others overlap edge-to-edge cleanly
  const fastenerMode =
    item.tape !== "none" && pinHash % 3 === 0
      ? "tape"
      : pinHash % 4 === 0
        ? "pin"
        : "clean";

  // Show butter-yellow handwritten annotation directly on the sage board for organic collage rhythm
  const showFloatingLabel = isPolaroid || pinHash % 2 === 0;
  const showYellowArrow = !isPolaroid && pinHash % 4 === 1;

  const swayClass =
    reduced || isDragOverlay || isDragging
      ? ""
      : pinHash % 2 === 0
        ? "cork-sway-a"
        : "cork-sway-b";
  const swayDur = `${(6.0 + (pinHash % 7) * 0.55).toFixed(2)}s`;
  const swayDelay = `${-((pinHash % 11) * 0.65).toFixed(2)}s`;

  const kbClass = reduced ? "" : `photo-living-${pinHash % 4}`;
  const kbDur = `${(13 + (pinHash % 6) * 1.4).toFixed(1)}s`;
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
      className={`relative group select-none px-0.5 py-1 ${
        isDragging ? "opacity-35 z-0" : "z-10 hover:z-30"
      }`}
    >
      <div className={swayClass} style={swayStyle}>
        <motion.article
          initial={reduced || isDragOverlay ? false : { opacity: 0, y: 14 }}
          whileInView={isDragOverlay ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          whileHover={
            reduced || isDragging
              ? undefined
              : { y: -6, scale: 1.025, transition: { duration: 0.25, ease: "easeOut" } }
          }
          className="relative"
        >
          {/* Photo Clipping Container */}
          <div
            className={`relative transition-shadow duration-300 ${
              isPolaroid
                ? "bg-[#FAF6EB] p-1.5 rounded-[2px] collage-photo-shadow group-hover:polaroid-shadow-hover"
                : isTorn
                  ? "collage-photo-shadow"
                  : "collage-photo-shadow group-hover:polaroid-shadow-hover"
            }`}
          >
            {/* Optional Tape or Tiny Brass Pushpin */}
            {fastenerMode === "pin" && (
              <PushPin
                variant={pinVariant}
                size="sm"
                className="absolute -top-2.5 left-1/2 -translate-x-1/2 z-20"
              />
            )}
            {fastenerMode === "tape" && (
              <WashiTape
                style={item.tape}
                rotate={item.tilt > 0 ? -4 : 4}
                className="absolute -top-2.5 left-1/2 -translate-x-1/2 z-20"
              />
            )}

            {/* Collage Stickers: Hand-cut Cream Paper Star, Satin Bow, or Sparkle */}
            {item.sticker === "sparkle" && (
              <CutoutStar
                className="w-9 h-9 absolute -top-4 -left-3.5 z-20"
                fill="#F5ECBA"
                rotate={pinHash % 2 === 0 ? -14 : 16}
              />
            )}
            {item.sticker === "flower" && (
              <CutoutStar
                className="w-8 h-8 absolute -bottom-3.5 -right-3 z-20"
                fill="#EFE088"
                rotate={14}
              />
            )}
            {item.sticker === "bow" && (
              <div className="pointer-events-none absolute -top-3.5 -right-3 z-20 rotate-12">
                <SatinBow className="w-10 h-7" />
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

            {/* Moving Real Photograph */}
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
              className={`relative w-full overflow-hidden bg-[#374639] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EFE088] ${
                isTorn ? "torn-paper" : "rounded-[2px]"
              }`}
            >
              <img
                src={item.src}
                alt={item.title}
                loading="eager"
                decoding="async"
                style={imgMotionStyle}
                className={`h-full w-full object-cover ${kbClass}`}
              />

              {/* Subtle mood sheen on hover */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E2920]/45 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Private Upload Badge */}
              {item.isCustom && (
                <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-full bg-[#FAF6EB]/92 px-2 py-0.5 text-[10px] font-medium text-[#243026] shadow-xs">
                  <Lock className="w-2.5 h-2.5 text-[#465748]" />
                  Private
                </span>
              )}

              {/* Hover Whisper when label isn't always visible */}
              {!showFloatingLabel && (
                <div className="pointer-events-none absolute inset-x-0 bottom-0 p-2.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="font-marker text-[15px] leading-tight text-[#EFE088] drop-shadow-[0_1px_4px_rgba(14,20,15,0.85)]">
                    {item.caption}
                  </p>
                </div>
              )}
            </div>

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
                aria-label={isFavorite ? `Remove ${item.title} from favorites` : `Favorite ${item.title}`}
                aria-pressed={isFavorite}
                className={`absolute top-2.5 right-2.5 z-20 inline-flex h-8 w-8 items-center justify-center rounded-full backdrop-blur-md transition-all cursor-pointer ${
                  isFavorite
                    ? "bg-[#FAF6EB]/95 text-[#D16F69] shadow-sm opacity-100"
                    : "bg-[#243026]/60 text-[#FAF6EB] opacity-0 group-hover:opacity-100 focus:opacity-100 hover:bg-[#FAF6EB] hover:text-[#D16F69]"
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

          {/* Butter-Yellow Handwritten Marker Scribble Directly on the Sage Board */}
          {showFloatingLabel && (
            <div className="mt-1.5 px-1 flex items-start justify-between gap-1.5">
              <div className="flex items-start gap-1">
                {showYellowArrow && (
                  <HandDrawnArrow
                    direction="up-right"
                    className="w-5 h-5 shrink-0 -mt-1"
                  />
                )}
                <p className="font-marker text-[16px] sm:text-[17px] leading-[1.12] text-[#EFE088] drop-shadow-[0_1px_3px_rgba(16,24,18,0.65)]">
                  {item.caption}
                  {pinHash % 3 === 1 && (
                    <TinyDoodleStar className="w-3 h-3 ml-1 -mt-0.5" />
                  )}
                </p>
              </div>
              <span className="shrink-0 mt-0.5 text-[9px] uppercase tracking-[0.14em] text-[#D6DFCF]/75">
                {CATEGORY_LABEL[item.category]}
              </span>
            </div>
          )}
        </motion.article>
      </div>
    </div>
  );
}

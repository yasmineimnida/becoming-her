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
  PressedFlower,
  PushPin,
  SatinBow,
  TinySparkle,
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
      ? Math.max(0.68, Math.min(1.55, item.width / item.height))
      : 0.78;

  const isPolaroid = item.frame === "polaroid";
  const isTorn = item.frame === "torn";

  const pinVariants = ["pearl", "blush", "rose-gold", "champagne"] as const;
  const pinHash = item.id
    .split("")
    .reduce((acc, ch, i) => acc + ch.charCodeAt(0) * (i + 1), 0);
  const pinVariant = pinVariants[pinHash % pinVariants.length];
  const showPushPin = item.tape === "none" || pinHash % 3 === 0;

  const swayClass =
    reduced || isDragOverlay || isDragging
      ? ""
      : pinHash % 2 === 0
        ? "cork-sway-a"
        : "cork-sway-b";
  const swayDur = `${(5.8 + (pinHash % 7) * 0.55).toFixed(2)}s`;
  const swayDelay = `${-((pinHash % 11) * 0.65).toFixed(2)}s`;

  const kbClass = reduced ? "" : `photo-living-${pinHash % 4}`;
  const kbDur = `${(13 + (pinHash % 6) * 1.4).toFixed(1)}s`;
  const kbDelay = `${-((pinHash % 9) * 1.7).toFixed(1)}s`;

  const swayStyle = {
    "--base-tilt": `${baseTilt}deg`,
    "--sway-dur": swayDur,
    "--sway-delay": swayDelay,
    transform: reduced || isDragOverlay || isDragging ? `rotate(${baseTilt}deg)` : undefined,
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
          initial={reduced || isDragOverlay ? false : { opacity: 0, y: 18 }}
          whileInView={isDragOverlay ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          whileHover={
            reduced || isDragging
              ? undefined
              : { y: -7, scale: 1.02, transition: { duration: 0.28, ease: "easeOut" } }
          }
          className={`relative transition-shadow duration-300 ${
            isPolaroid
              ? "bg-[#FFFEFC] p-2.5 pb-4 sm:p-3 sm:pb-5 rounded-[3px] polaroid-shadow group-hover:polaroid-shadow-hover border border-[#EAD8C0]/45"
              : isTorn
                ? "bg-[#FFFEFC] p-2.5 pb-4 rounded-[2px] polaroid-shadow group-hover:polaroid-shadow-hover"
                : "bg-[#FFFEFC] p-1.5 rounded-xl polaroid-shadow group-hover:polaroid-shadow-hover border border-[#EAD8C0]/55"
          }`}
        >
        {/* Corkboard Fastener: 3D Pushpin or Translucent Washi Tape */}
        {showPushPin ? (
          <PushPin
            variant={pinVariant}
            className="absolute -top-3 left-1/2 -translate-x-1/2 z-20"
          />
        ) : (
          <WashiTape
            style={item.tape}
            rotate={item.tilt > 0 ? -4 : 3.5}
            className="absolute -top-3 left-1/2 -translate-x-1/2 z-20"
          />
        )}

        {/* Delicate Scrapbook Stickers */}
        {item.sticker === "bow" && (
          <div className="pointer-events-none absolute -top-4 -right-3 z-20 rotate-12">
            <SatinBow className="w-11 h-8" />
          </div>
        )}
        {item.sticker === "flower" && (
          <PressedFlower
            variant="rose"
            className="w-12 h-12 absolute -bottom-3 -right-3 z-20 opacity-90 rotate-6"
          />
        )}
        {item.sticker === "sparkle" && (
          <div className="pointer-events-none absolute -top-2.5 -left-2 z-20">
            <TinySparkle className="w-5 h-5" color="#DFBA99" />
          </div>
        )}

        {/* Edit Mode Overlay Strip */}
        {editMode && (
          <div className="absolute top-2 left-2 right-2 z-30 flex items-center justify-between gap-1">
            <button
              type="button"
              {...attributes}
              {...listeners}
              aria-label={`Drag to reorder ${item.title}`}
              className="inline-flex items-center gap-1 rounded-full bg-[#503C3C]/90 px-2.5 py-1 text-[11px] font-medium text-[#FFF9F5] shadow-sm cursor-grab active:cursor-grabbing touch-none"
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
                className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#FFFEFC]/95 text-[#503C3C] shadow-sm hover:bg-[#F8DCE3] transition-colors cursor-pointer"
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
                className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#FFFEFC]/95 text-[#503C3C] shadow-sm hover:bg-[#F8DCE3] transition-colors cursor-pointer"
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
                className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#FFFEFC]/95 text-[#9B5566] shadow-sm hover:bg-[#F8DCE3] transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* Photo Surface */}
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
          className={`relative w-full overflow-hidden bg-[#FCEEF2] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C98F9F] ${
            isTorn ? "torn-paper" : isPolaroid ? "rounded-[2px]" : "rounded-lg"
          }`}
        >
          <img
            src={item.src}
            alt={item.title}
            loading="lazy"
            decoding="async"
            style={imgMotionStyle}
            className={`h-full w-full object-cover ${kbClass}`}
          />

          {/* Subtle warm vintage sheen on hover */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#503C3C]/35 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Private Upload Badge */}
          {item.isCustom && (
            <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-full bg-[#FFFEFC]/90 backdrop-blur-xs px-2 py-0.5 text-[10px] font-medium text-[#503C3C] shadow-xs">
              <Lock className="w-2.5 h-2.5 text-[#C98F9F]" />
              Private
            </span>
          )}

          {/* Editorial Hover Caption Whisper */}
          {!isPolaroid && (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <p className="font-handwriting text-lg leading-tight text-[#FFF9F5] drop-shadow-[0_1px_4px_rgba(80,60,60,0.65)]">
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
            className={`absolute top-4 right-4 z-20 inline-flex h-8 w-8 items-center justify-center rounded-full backdrop-blur-md transition-all cursor-pointer ${
              isFavorite
                ? "bg-[#FFFEFC]/95 text-[#C98F9F] shadow-sm opacity-100"
                : "bg-[#FFFEFC]/80 text-[#7A6161] opacity-0 group-hover:opacity-100 focus:opacity-100 hover:bg-[#FCEEF2] hover:text-[#C98F9F]"
            }`}
          >
            <Heart
              className={`w-4 h-4 transition-colors ${
                isFavorite ? "fill-[#D98299] text-[#D98299]" : ""
              }`}
            />
          </motion.button>
        )}

        {/* Polaroid / Torn Handwritten Chin */}
        {(isPolaroid || isTorn) && (
          <div className="mt-2.5 px-1 flex items-end justify-between gap-2">
            <p className="font-handwriting text-[19px] sm:text-[21px] leading-[1.12] text-[#503C3C]">
              {item.caption}
            </p>
            <span className="shrink-0 text-[10px] uppercase tracking-[0.14em] text-[#B08A8A]">
              {CATEGORY_LABEL[item.category]}
            </span>
          </div>
        )}
        </motion.article>
      </div>
    </div>
  );
}

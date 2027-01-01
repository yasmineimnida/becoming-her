"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Heart, Pencil, Trash2 } from "lucide-react";
import {
  CloudDoodleSticker,
  CutoutStar,
  PushPin,
  TinyDoodleStar,
  WashiTape,
  WaxSeal,
} from "@/components/decor/ScrapbookDecor";
import type { NoteBoardItem } from "@/types/vision";

interface NoteCardProps {
  item: NoteBoardItem;
  isFavorite: boolean;
  editMode: boolean;
  onToggleFavorite: (id: string) => void;
  onEditNote: (note: NoteBoardItem) => void;
  onRemoveNote: (id: string) => void;
  isDragOverlay?: boolean;
}

const CATEGORY_TAG: Record<NoteBoardItem["category"], string> = {
  fitness: "Wellness",
  travel: "Wanderlust",
  academics: "Ambition",
  finance: "Abundance",
  lifestyle: "Dream Life",
};

export function NoteCard({
  item,
  isFavorite,
  editMode,
  onToggleFavorite,
  onEditNote,
  onRemoveNote,
  isDragOverlay = false,
}: NoteCardProps) {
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

  const noteHash = item.id
    .split("")
    .reduce((acc, ch, i) => acc + ch.charCodeAt(0) * (i + 1), 0);
  const baseTilt = reduced ? 0 : item.tilt;
  const swayClass =
    reduced || isDragOverlay || isDragging
      ? ""
      : noteHash % 2 === 0
        ? "cork-sway-a"
        : "cork-sway-b";
  const swayStyle = {
    "--base-tilt": `${baseTilt}deg`,
    "--sway-dur": `${(6.6 + (noteHash % 5) * 0.65).toFixed(2)}s`,
    "--sway-delay": `${-((noteHash % 9) * 0.7).toFixed(2)}s`,
    transform:
      reduced || isDragOverlay || isDragging
        ? `rotate(${baseTilt}deg)`
        : undefined,
  } as React.CSSProperties;

  const isCloud = item.paper === "blush-sticky";
  const isYellowScrap = item.paper === "torn-vellum";
  const isBlobBadge = item.paper === "champagne-card";

  const controls = (
    <>
      {editMode && (
        <div className="absolute top-2 left-2 right-2 z-30 flex items-center justify-between">
          <button
            type="button"
            {...attributes}
            {...listeners}
            aria-label="Drag to reorder affirmation note"
            className="inline-flex items-center gap-1 rounded-full bg-[#374639] px-2.5 py-1 text-[11px] font-medium text-[#FAF6EB] cursor-grab active:cursor-grabbing touch-none"
          >
            <GripVertical className="w-3.5 h-3.5" />
            <span>Drag</span>
          </button>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => onEditNote(item)}
              title="Edit handwritten note"
              className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#FAF6EB]/95 text-[#243026] shadow-xs hover:bg-[#EFE088] cursor-pointer"
            >
              <Pencil className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onRemoveNote(item.id)}
              title="Remove note"
              className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#FAF6EB]/95 text-[#B4534D] shadow-xs hover:bg-[#F6E3DF] cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {!editMode && (
        <motion.button
          type="button"
          onClick={() => onToggleFavorite(item.id)}
          whileTap={reduced ? undefined : { scale: 0.8 }}
          aria-label={isFavorite ? "Remove affirmation from favorites" : "Favorite affirmation"}
          aria-pressed={isFavorite}
          className={`absolute top-2.5 right-2.5 z-20 inline-flex h-7 w-7 items-center justify-center rounded-full transition-all cursor-pointer ${
            isFavorite
              ? "bg-[#FAF6EB]/95 text-[#D16F69] opacity-100"
              : "bg-[#FAF6EB]/75 text-[#586A5B] opacity-0 group-hover:opacity-100 focus:opacity-100 hover:bg-[#FAF6EB]"
          }`}
        >
          <Heart
            className={`w-3.5 h-3.5 ${
              isFavorite ? "fill-[#D16F69] text-[#D16F69]" : ""
            }`}
          />
        </motion.button>
      )}
    </>
  );

  return (
    <div
      ref={isDragOverlay ? undefined : setNodeRef}
      style={sortableStyle}
      className={`relative group select-none py-1 ${
        isDragging ? "opacity-35 z-0" : "z-10 hover:z-30"
      }`}
    >
      <div className={swayClass} style={swayStyle}>
        <motion.article
          initial={reduced || isDragOverlay ? false : { opacity: 0, y: 14 }}
          whileInView={isDragOverlay ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          whileHover={
            reduced || isDragging
              ? undefined
              : { y: -5, scale: 1.02, transition: { duration: 0.25 } }
          }
          className="relative"
        >
          {isCloud ? (
            /* Puffy Cloud Cutout Sticker ("don't overthink it" aesthetic) */
            <div className="relative flex justify-center py-1">
              <CloudDoodleSticker rotate={0} className="w-full min-h-[168px] px-11 py-9">
                {controls}
                <p className="font-marker text-[18px] sm:text-[19px] leading-[1.2] text-[#A86965]">
                  {item.text}
                </p>
                {item.subtext && (
                  <p className="mt-1.5 font-serif italic text-[11px] text-[#7E5A58]">
                    — {item.subtext}
                  </p>
                )}
              </CloudDoodleSticker>
            </div>
          ) : isYellowScrap ? (
            /* Torn Butter-Yellow Notebook Scrap ("Dream bigger. Bigger. Bigger.") */
            <div className="relative yellow-scrap-paper torn-note-edge px-6 py-7 scrapbook-note-shadow">
              {controls}
              <CutoutStar
                className="w-8 h-8 absolute -top-2 -left-2 z-20"
                fill="#FAF6EB"
                rotate={-12}
              />
              <div className="text-center">
                <p className="font-handwriting font-bold text-[27px] sm:text-[30px] leading-[1.12] text-[#222E24]">
                  {item.text}
                </p>
                {item.subtext && (
                  <p className="mt-2.5 font-marker text-sm text-[#425243]">
                    ★ {item.subtext}
                  </p>
                )}
              </div>
            </div>
          ) : isBlobBadge ? (
            /* Organic Butter-Yellow Hand-Painted Oval Sticker */
            <div className="relative rounded-[46%_54%_50%_50%/42%_48%_52%_58%] bg-[#EFE088] px-7 py-8 text-center scrapbook-note-shadow border-2 border-[#FAF6EB]/55">
              {controls}
              {item.accent === "seal" && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-20">
                  <WaxSeal />
                </div>
              )}
              <CutoutStar
                className="w-7 h-7 absolute -bottom-2 -right-1 z-20"
                fill="#F7EFB9"
                rotate={18}
              />
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#465748] font-semibold mb-1.5">
                ★ {CATEGORY_TAG[item.category]} ★
              </p>
              <p className="font-marker text-[22px] sm:text-[24px] leading-[1.18] text-[#243026]">
                {item.text}
              </p>
              {item.subtext && (
                <p className="mt-2 font-serif italic text-xs text-[#465748]">
                  — {item.subtext}
                </p>
              )}
            </div>
          ) : (
            /* Crisp White/Cream Editorial Quote Clipping */
            <div className="relative bg-[#FAF7F0] border border-[#E5DEC9] px-6 py-6 sm:px-7 sm:py-7 scrapbook-note-shadow">
              {controls}
              {item.accent === "tape" ? (
                <WashiTape
                  style={item.tape === "none" ? "gingham" : item.tape}
                  rotate={item.tilt > 0 ? -3 : 3}
                  className="absolute -top-2.5 left-1/2 -translate-x-1/2 z-20"
                />
              ) : (
                <PushPin
                  variant="rose-gold"
                  size="sm"
                  className="absolute -top-2 left-1/2 -translate-x-1/2 z-20"
                />
              )}
              <div className="text-center">
                <div className="mb-2 flex items-center justify-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#5B6D5D]">
                  <TinyDoodleStar className="w-3 h-3" color="#C9A22E" />
                  <span>{CATEGORY_TAG[item.category]}</span>
                  <TinyDoodleStar className="w-3 h-3" color="#C9A22E" />
                </div>
                <p className="font-handwriting text-[25px] sm:text-[27px] leading-[1.2] text-[#243026]">
                  “{item.text}”
                </p>
                {item.subtext && (
                  <p className="mt-2.5 font-serif italic text-xs text-[#5B6D5D]">
                    — {item.subtext}
                  </p>
                )}
              </div>
            </div>
          )}
        </motion.article>
      </div>
    </div>
  );
}

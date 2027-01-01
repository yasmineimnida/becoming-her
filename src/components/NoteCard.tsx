"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Heart, Pencil, Trash2 } from "lucide-react";
import {
  PushPin,
  SatinBow,
  TinySparkle,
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
  fitness: "Wellness Affirmation",
  travel: "Wanderlust Note",
  academics: "Ambition Note",
  finance: "Wealth & Abundance",
  lifestyle: "Manifestation",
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

  const paperClasses: Record<NoteBoardItem["paper"], string> = {
    "blush-sticky":
      "bg-gradient-to-br from-[#FCEEF2] via-[#FBE7EE] to-[#F8DCE3] border border-[#EBC5D0]",
    "lined-cream": "stationery-lined border border-[#EAD8C0]/75",
    "torn-vellum": "bg-[#FFFEFC] torn-note-edge",
    "champagne-card":
      "bg-gradient-to-br from-[#FFF9F5] via-[#F7ECDF] to-[#EFE0CC] border border-[#DFC9AE]",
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
    transform: reduced || isDragOverlay || isDragging ? `rotate(${baseTilt}deg)` : undefined,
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
          initial={reduced || isDragOverlay ? false : { opacity: 0, y: 16 }}
          whileInView={isDragOverlay ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          whileHover={
            reduced || isDragging
              ? undefined
              : { y: -5, scale: 1.015, transition: { duration: 0.25 } }
          }
          className={`relative rounded-[4px] px-6 py-7 sm:px-7 sm:py-8 scrapbook-note-shadow transition-shadow duration-300 group-hover:polaroid-shadow-hover ${paperClasses[item.paper]}`}
        >
        {/* Top Scrapbook / Corkboard Fastener */}
        {item.accent === "tape" && (
          <>
            <WashiTape
              style={item.tape === "none" ? "blush" : item.tape}
              rotate={item.tilt > 0 ? -3 : 3}
              className="absolute -top-3 left-1/2 -translate-x-1/2 z-20"
            />
            <PushPin
              variant="pearl"
              size="sm"
              className="absolute -top-2.5 left-1/2 -translate-x-1/2 z-20"
            />
          </>
        )}
        {item.accent === "seal" && (
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20">
            <WaxSeal />
          </div>
        )}
        {item.accent === "bow" && (
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20">
            <SatinBow className="w-12 h-9" />
          </div>
        )}

        {/* Edit Mode Controls */}
        {editMode && (
          <div className="absolute top-2 left-2 right-2 z-30 flex items-center justify-between">
            <button
              type="button"
              {...attributes}
              {...listeners}
              aria-label="Drag to reorder affirmation note"
              className="inline-flex items-center gap-1 rounded-full bg-[#503C3C]/90 px-2.5 py-1 text-[11px] font-medium text-[#FFF9F5] cursor-grab active:cursor-grabbing touch-none"
            >
              <GripVertical className="w-3.5 h-3.5" />
              <span>Drag</span>
            </button>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => onEditNote(item)}
                title="Edit handwritten note"
                className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#FFFEFC]/95 text-[#503C3C] shadow-xs hover:bg-[#F8DCE3] cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onRemoveNote(item.id)}
                title="Remove note"
                className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#FFFEFC]/95 text-[#9B5566] shadow-xs hover:bg-[#F8DCE3] cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* Favorite Button */}
        {!editMode && (
          <motion.button
            type="button"
            onClick={() => onToggleFavorite(item.id)}
            whileTap={reduced ? undefined : { scale: 0.8 }}
            aria-label={isFavorite ? "Remove affirmation from favorites" : "Favorite affirmation"}
            aria-pressed={isFavorite}
            className={`absolute top-3 right-3 z-20 inline-flex h-7 w-7 items-center justify-center rounded-full transition-all cursor-pointer ${
              isFavorite
                ? "bg-[#FFFEFC]/90 text-[#D98299] opacity-100"
                : "bg-[#FFFEFC]/60 text-[#8F7272] opacity-0 group-hover:opacity-100 focus:opacity-100 hover:bg-[#FFFEFC]"
            }`}
          >
            <Heart
              className={`w-3.5 h-3.5 ${
                isFavorite ? "fill-[#D98299] text-[#D98299]" : ""
              }`}
            />
          </motion.button>
        )}

        {/* Handwritten Note Content */}
        <div className="text-center">
          <div className="mb-2.5 flex items-center justify-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#A27C7C]">
            <TinySparkle className="w-2.5 h-2.5" color="#C98F9F" />
            <span>{CATEGORY_TAG[item.category]}</span>
            <TinySparkle className="w-2.5 h-2.5" color="#C98F9F" />
          </div>

          <p className="font-handwriting text-[26px] sm:text-[29px] leading-[1.22] text-[#503C3C]">
            “{item.text}”
          </p>

          {item.subtext && (
            <p className="mt-3 font-serif italic text-xs sm:text-[13px] text-[#7F6464]">
              — {item.subtext}
            </p>
          )}
        </div>
        </motion.article>
      </div>
    </div>
  );
}

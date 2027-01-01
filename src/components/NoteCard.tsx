"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Heart, Pencil, Trash2 } from "lucide-react";
import {
  BlueDaisy,
  DieCutSparkle,
  PushPin,
  SatinBow,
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
      "bg-gradient-to-br from-[#FCE3EC] via-[#FBDCE7] to-[#F8D1DF] border border-[#EAB8C9]",
    "lined-cream": "stationery-lined border border-[#C8D9EC]",
    "torn-vellum": "buttercream-daisy-paper torn-note-edge",
    "champagne-card":
      "bg-gradient-to-br from-[#EEF5FD] via-[#E4EFFB] to-[#D8E7F7] border border-[#B2CBE7]",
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

        {/* Corner hand-drawn blue daisy doodles on buttercream notes */}
        {item.paper === "torn-vellum" && (
          <>
            <BlueDaisy
              variant={0}
              className="w-7 h-7 absolute top-2.5 left-3 opacity-70 -rotate-12"
            />
            <BlueDaisy
              variant={2}
              className="w-6 h-6 absolute bottom-2.5 right-3 opacity-65 rotate-12"
            />
          </>
        )}
        {item.paper === "blush-sticky" && (
          <DieCutSparkle className="w-6 h-6 absolute -bottom-2.5 -left-2 z-20" />
        )}

        {/* Edit Mode Controls */}
        {editMode && (
          <div className="absolute top-2 left-2 right-2 z-30 flex items-center justify-between">
            <button
              type="button"
              {...attributes}
              {...listeners}
              aria-label="Drag to reorder affirmation note"
              className="inline-flex items-center gap-1 rounded-full bg-[#3D5D8F]/92 px-2.5 py-1 text-[11px] font-medium text-[#FFFDF5] cursor-grab active:cursor-grabbing touch-none"
            >
              <GripVertical className="w-3.5 h-3.5" />
              <span>Drag</span>
            </button>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => onEditNote(item)}
                title="Edit handwritten note"
                className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#FFFEFC]/95 text-[#2F4B78] shadow-xs hover:bg-[#DCE9F7] cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onRemoveNote(item.id)}
                title="Remove note"
                className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#FFFEFC]/95 text-[#C56E8D] shadow-xs hover:bg-[#FCE3EC] cursor-pointer"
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
                ? "bg-[#FFFEFC]/95 text-[#E38AA9] opacity-100"
                : "bg-[#FFFEFC]/70 text-[#5B7AA9] opacity-0 group-hover:opacity-100 focus:opacity-100 hover:bg-[#FFFEFC]"
            }`}
          >
            <Heart
              className={`w-3.5 h-3.5 ${
                isFavorite ? "fill-[#E38AA9] text-[#E38AA9]" : ""
              }`}
            />
          </motion.button>
        )}

        {/* Handwritten Note Content in Authentic Denim-Blue Marker Ink */}
        <div className="text-center">
          <div className="mb-2.5 flex items-center justify-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#5B7AA9]">
            <BlueDaisy className="w-3 h-3" color="#5A82B5" />
            <span>{CATEGORY_TAG[item.category]}</span>
            <BlueDaisy className="w-3 h-3" color="#5A82B5" />
          </div>

          <p className="font-handwriting text-[26px] sm:text-[29px] leading-[1.22] text-[#355589]">
            “{item.text}”
          </p>

          {item.subtext && (
            <p className="mt-3 font-serif italic text-xs sm:text-[13px] text-[#5A79A8]">
              — {item.subtext}
            </p>
          )}
        </div>
        </motion.article>
      </div>
    </div>
  );
}

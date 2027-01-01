"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Heart,
  Pencil,
  Trash2,
  X,
} from "lucide-react";
import { TinySparkle } from "@/components/decor/ScrapbookDecor";
import { CategoryIcon } from "@/components/decor/CategoryIcon";
import { CATEGORY_MAP } from "@/data/visionData";
import type {
  BoardCategory,
  FrameStyle,
  PhotoBoardItem,
  TapeStyle,
} from "@/types/vision";

interface LightboxModalProps {
  item: PhotoBoardItem | null;
  isFavorite: boolean;
  hasPrev: boolean;
  hasNext: boolean;
  initialEditing?: boolean;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onToggleFavorite: (id: string) => void;
  onSaveEdits: (
    id: string,
    updates: {
      title: string;
      caption: string;
      affirmation: string;
      category: BoardCategory;
      frame: FrameStyle;
      tape: TapeStyle;
    }
  ) => void;
  onRemove: (id: string) => void;
}

function LightboxBody({
  item,
  isFavorite,
  hasPrev,
  hasNext,
  initialEditing = false,
  onClose,
  onPrev,
  onNext,
  onToggleFavorite,
  onSaveEdits,
  onRemove,
}: Omit<LightboxModalProps, "item"> & { item: PhotoBoardItem }) {
  const [editing, setEditing] = useState(initialEditing);
  const [title, setTitle] = useState(item.title);
  const [caption, setCaption] = useState(item.caption);
  const [affirmation, setAffirmation] = useState(item.affirmation);
  const [category, setCategory] = useState<BoardCategory>(item.category);
  const [frame, setFrame] = useState<FrameStyle>(item.frame);
  const [tape, setTape] = useState<TapeStyle>(item.tape);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (!editing && e.key === "ArrowLeft" && hasPrev) onPrev();
      if (!editing && e.key === "ArrowRight" && hasNext) onNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [editing, hasPrev, hasNext, onClose, onPrev, onNext]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveEdits(item.id, {
      title: title.trim() || item.title,
      caption: caption.trim() || item.caption,
      affirmation: affirmation.trim() || item.affirmation,
      category,
      frame,
      tape,
    });
    setEditing(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: 10 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      onClick={(e) => e.stopPropagation()}
      className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#FAF6EB] border border-[#DDD4BE] shadow-2xl grid grid-cols-1 md:grid-cols-12"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close preview"
        className="absolute top-3.5 right-3.5 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FFFDF7]/95 text-[#243026] border border-[#D8CEB8] hover:bg-[#EFE088] transition-colors cursor-pointer"
      >
        <X className="w-4 h-4" />
      </button>

      {/* Left Photo Frame on Deep Sage Mat */}
      <div className="md:col-span-7 bg-[#465748] p-4 sm:p-6 flex items-center justify-center">
        <div className="bg-[#FAF6EB] p-2 rounded-[3px] polaroid-shadow max-w-full">
          <div className="overflow-hidden rounded-[2px]">
            <img
              src={item.src}
              alt={item.title}
              style={{ "--kb-dur": "18s" } as React.CSSProperties}
              className="max-h-[62vh] w-auto max-w-full object-contain photo-living-0"
            />
          </div>
        </div>
      </div>

      {/* Right Editorial Details / Editor */}
      <div className="md:col-span-5 p-6 sm:p-7 flex flex-col justify-between gap-6">
        {editing ? (
          <form onSubmit={handleSave} className="space-y-3.5 pt-4">
            <h3 className="font-display text-2xl text-[#243026] font-semibold">
              Customize Clipping
            </h3>

            <div>
              <label className="block text-[11px] uppercase tracking-[0.16em] text-[#556657] mb-1">
                Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-xl border border-[#D8CEB8] bg-[#FFFDF7] px-3 py-2 text-sm text-[#243026] focus:outline-none focus:ring-2 focus:ring-[#EFE088]"
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-[0.16em] text-[#556657] mb-1">
                Handwritten Board Annotation
              </label>
              <input
                type="text"
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                className="w-full rounded-xl border border-[#D8CEB8] bg-[#FFFDF7] px-3 py-2 font-marker text-lg text-[#243026] focus:outline-none focus:ring-2 focus:ring-[#EFE088]"
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-[0.16em] text-[#556657] mb-1">
                Affirmation Pairing
              </label>
              <textarea
                rows={2}
                value={affirmation}
                onChange={(e) => setAffirmation(e.target.value)}
                className="w-full rounded-xl border border-[#D8CEB8] bg-[#FFFDF7] px-3 py-2 text-sm text-[#243026] focus:outline-none focus:ring-2 focus:ring-[#EFE088]"
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] text-[#556657] mb-1">
                  Chapter
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as BoardCategory)}
                  className="w-full rounded-xl border border-[#D8CEB8] bg-[#FFFDF7] px-2.5 py-2 text-xs text-[#243026]"
                >
                  <option value="fitness">Fitness & Wellness</option>
                  <option value="travel">Travel & Adventures</option>
                  <option value="academics">Academics & Career</option>
                  <option value="finance">Finance & Abundance</option>
                  <option value="lifestyle">Life Goals</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] text-[#556657] mb-1">
                  Cutout Style
                </label>
                <select
                  value={frame}
                  onChange={(e) => setFrame(e.target.value as FrameStyle)}
                  className="w-full rounded-xl border border-[#D8CEB8] bg-[#FFFDF7] px-2.5 py-2 text-xs text-[#243026]"
                >
                  <option value="editorial">Borderless Collage</option>
                  <option value="polaroid">Cream Border Print</option>
                  <option value="torn">Torn Paper Edge</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-[0.16em] text-[#556657] mb-1">
                Tape Accent
              </label>
              <div className="flex flex-wrap gap-1.5">
                {(["blush", "champagne", "rose", "gingham", "none"] as TapeStyle[]).map(
                  (t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTape(t)}
                      className={`rounded-full px-3 py-1 text-xs capitalize border cursor-pointer ${
                        tape === t
                          ? "bg-[#EFE088] border-[#D4BF5E] text-[#243026] font-medium"
                          : "bg-[#FFFDF7] border-[#D8CEB8] text-[#4B5C4E]"
                      }`}
                    >
                      {t}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <button
                type="submit"
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#374639] px-4 py-2.5 text-xs font-medium text-[#FAF6EB] hover:bg-[#29352B] cursor-pointer"
              >
                <Check className="w-3.5 h-3.5 text-[#EFE088]" />
                Save Changes
              </button>
              <button
                type="button"
                onClick={() => setEditing(false)}
                className="rounded-full border border-[#D8CEB8] bg-[#FFFDF7] px-4 py-2.5 text-xs text-[#4B5C4E] cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <div className="pt-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFE088]/75 border border-[#D4BF5E] px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-[#243026]">
              <CategoryIcon category={item.category} className="w-3.5 h-3.5 text-[#374639]" />
              <span>{CATEGORY_MAP[item.category].label}</span>
            </span>

            <h3 className="mt-3 font-display text-3xl text-[#243026] font-semibold leading-tight">
              {item.title}
            </h3>

            <p className="mt-2 font-marker text-2xl text-[#465748]">
              {item.caption}
            </p>

            {/* Affirmation Pairing Card */}
            <div className="mt-5 rounded-2xl bg-[#EFE088]/40 border border-[#DAC667] p-4">
              <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#4B5C4E] mb-1">
                <TinySparkle className="w-3 h-3" color="#374639" />
                <span>Affirmation</span>
              </div>
              <p className="font-serif italic text-base text-[#243026] leading-relaxed">
                “{item.affirmation}”
              </p>
            </div>

            {/* Action Buttons */}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onToggleFavorite(item.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium border transition-colors cursor-pointer ${
                  isFavorite
                    ? "bg-[#F6E3DF] border-[#E2BFB9] text-[#243026]"
                    : "bg-[#FFFDF7] border-[#D8CEB8] text-[#243026] hover:bg-[#EFE088]/50"
                }`}
              >
                <Heart
                  className={`w-3.5 h-3.5 ${
                    isFavorite ? "fill-[#C96B65] text-[#C96B65]" : "text-[#465748]"
                  }`}
                />
                <span>{isFavorite ? "Favorited" : "Favorite"}</span>
              </button>

              <button
                type="button"
                onClick={() => setEditing(true)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D8CEB8] bg-[#FFFDF7] px-4 py-2 text-xs font-medium text-[#243026] hover:bg-[#EFE088]/50 transition-colors cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5 text-[#465748]" />
                <span>Customize</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onRemove(item.id);
                  onClose();
                }}
                className="inline-flex items-center gap-1 rounded-full border border-transparent px-3 py-2 text-xs text-[#B4534D] hover:bg-[#F6E3DF] transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{item.isCustom ? "Delete" : "Hide"}</span>
              </button>
            </div>
          </div>
        )}

        {/* Mobile Prev/Next + Credit Attribution */}
        <div className="border-t border-[#DDD4BE] pt-4 space-y-3">
          <div className="flex md:hidden items-center justify-between gap-2">
            <button
              type="button"
              disabled={!hasPrev}
              onClick={onPrev}
              className="inline-flex items-center gap-1 rounded-full border border-[#D8CEB8] px-3 py-1.5 text-xs text-[#243026] disabled:opacity-35 cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" /> Prev
            </button>
            <button
              type="button"
              disabled={!hasNext}
              onClick={onNext}
              className="inline-flex items-center gap-1 rounded-full border border-[#D8CEB8] px-3 py-1.5 text-xs text-[#243026] disabled:opacity-35 cursor-pointer"
            >
              Next <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {item.credit ? (
            <div className="text-[11px] text-[#556657] leading-relaxed">
              <span className="font-medium text-[#243026]">Photo credit:</span>{" "}
              {item.credit.photographer} · {item.credit.source} (
              {item.credit.license})
              {item.credit.sourceUrl && (
                <>
                  {" "}
                  <a
                    href={item.credit.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 underline decoration-[#B49A3A] hover:text-[#243026]"
                  >
                    Source
                    <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                </>
              )}
            </div>
          ) : (
            <p className="text-[11px] text-[#556657]">
              Personal upload · Stored privately in your browser
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export function LightboxModal(props: LightboxModalProps) {
  const { item, hasPrev, hasNext, onClose, onPrev, onNext } = props;

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#172118]/70 backdrop-blur-md p-3 sm:p-6"
        >
          {hasPrev && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onPrev();
              }}
              aria-label="Previous photograph"
              className="hidden md:inline-flex fixed left-5 top-1/2 -translate-y-1/2 z-50 h-11 w-11 items-center justify-center rounded-full bg-[#FAF6EB]/95 text-[#243026] shadow-lg hover:bg-[#EFE088] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}
          {hasNext && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNext();
              }}
              aria-label="Next photograph"
              className="hidden md:inline-flex fixed right-5 top-1/2 -translate-y-1/2 z-50 h-11 w-11 items-center justify-center rounded-full bg-[#FAF6EB]/95 text-[#243026] shadow-lg hover:bg-[#EFE088] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          )}

          <LightboxBody
            key={`${item.id}-${props.initialEditing ? "edit" : "view"}`}
            {...props}
            item={item}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

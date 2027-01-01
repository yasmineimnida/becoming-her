"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { StickyNote, X } from "lucide-react";
import { SatinBow, WashiTape, WaxSeal } from "@/components/decor/ScrapbookDecor";
import type {
  BoardCategory,
  NoteBoardItem,
  NotePaperStyle,
  TapeStyle,
} from "@/types/vision";

interface AddNoteModalProps {
  open: boolean;
  editingNote: NoteBoardItem | null;
  defaultCategory: BoardCategory;
  onClose: () => void;
  onSave: (note: NoteBoardItem, isEdit: boolean) => void;
}

const PAPER_OPTIONS: { id: NotePaperStyle; label: string; previewBg: string }[] = [
  { id: "blush-sticky", label: "Cloud Sticker", previewBg: "bg-[#FAF6F2] border-[#F0C7C2] rounded-3xl" },
  { id: "lined-cream", label: "Quote Clipping", previewBg: "bg-[#FAF7F0] border-[#E5DEC9]" },
  { id: "torn-vellum", label: "Torn Yellow", previewBg: "yellow-scrap-paper border-[#DAC667] torn-note-edge" },
  { id: "champagne-card", label: "Yellow Blob", previewBg: "bg-[#EFE088] border-[#DAC667] rounded-3xl" },
];

function NoteModalContent({
  editingNote,
  defaultCategory,
  onClose,
  onSave,
}: Omit<AddNoteModalProps, "open">) {
  const [text, setText] = useState(editingNote?.text ?? "");
  const [subtext, setSubtext] = useState(editingNote?.subtext ?? "");
  const [category, setCategory] = useState<BoardCategory>(
    editingNote?.category ?? defaultCategory
  );
  const [paper, setPaper] = useState<NotePaperStyle>(
    editingNote?.paper ?? "blush-sticky"
  );
  const [accent, setAccent] = useState<"tape" | "seal" | "bow">(
    editingNote?.accent ?? "tape"
  );
  const [tape] = useState<TapeStyle>(editingNote?.tape ?? "champagne");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    const note: NoteBoardItem = editingNote
      ? {
          ...editingNote,
          text: text.trim(),
          subtext: subtext.trim() || undefined,
          category,
          paper,
          accent,
          tape,
        }
      : {
          id: `custom-note-${Date.now()}`,
          type: "note",
          category,
          text: text.trim(),
          subtext: subtext.trim() || undefined,
          paper,
          tilt: Date.now() % 2 === 0 ? 1.8 : -1.9,
          tape,
          accent,
          isCustom: true,
          createdAt: Date.now(),
        };
    onSave(note, Boolean(editingNote));
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: 10 }}
      onClick={(e) => e.stopPropagation()}
      className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl bg-[#FAF6EB] border border-[#DDD4BE] p-6 sm:p-7 shadow-2xl"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close note modal"
        className="absolute top-4 right-4 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#EFE088]/65 text-[#243026] hover:bg-[#EFE088] cursor-pointer"
      >
        <X className="w-4 h-4" />
      </button>

      <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#556657]">
        <StickyNote className="w-3.5 h-3.5 text-[#465748]" />
        <span>Handwritten Collage Cutout</span>
      </div>
      <h2 className="mt-1 font-display text-3xl text-[#243026] font-semibold">
        {editingNote ? "Edit Your Affirmation" : "Write an Affirmation"}
      </h2>

      {/* Live Cutout Preview on Sage Pinboard Swatch */}
      <div className="mt-5 flex justify-center rounded-2xl bg-[#465748] py-6 px-4">
        <div
          className={`relative w-full max-w-xs border px-6 py-6 text-center scrapbook-note-shadow ${
            PAPER_OPTIONS.find((p) => p.id === paper)?.previewBg ?? ""
          }`}
        >
          {accent === "tape" && (
            <WashiTape
              style={tape === "none" ? "gingham" : tape}
              rotate={-2}
              className="absolute -top-2.5 left-1/2 -translate-x-1/2"
            />
          )}
          {accent === "seal" && (
            <div className="absolute -top-4 left-1/2 -translate-x-1/2">
              <WaxSeal />
            </div>
          )}
          {accent === "bow" && (
            <div className="absolute -top-4 left-1/2 -translate-x-1/2">
              <SatinBow className="w-11 h-8" />
            </div>
          )}
          <p className="font-handwriting text-2xl leading-snug text-[#243026]">
            “{text.trim() || "Dream bigger. Bigger. Bigger."}”
          </p>
          {subtext.trim() && (
            <p className="mt-2 font-serif italic text-xs text-[#4B5C4E]">
              — {subtext.trim()}
            </p>
          )}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-4 space-y-4">
        <div>
          <label className="block text-[11px] uppercase tracking-[0.16em] text-[#556657] mb-1">
            Your Affirmation or Reminder
          </label>
          <textarea
            rows={3}
            required
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Write something bold, hopeful, or dreamy…"
            className="w-full rounded-xl border border-[#D8CEB8] bg-[#FFFDF7] px-3.5 py-2.5 font-handwriting text-xl text-[#243026] placeholder:text-[#7D8C7D] focus:outline-none focus:ring-2 focus:ring-[#EFE088]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-[11px] uppercase tracking-[0.16em] text-[#556657] mb-1">
              Optional Footnote
            </label>
            <input
              type="text"
              value={subtext}
              onChange={(e) => setSubtext(e.target.value)}
              placeholder="e.g., before 2028"
              className="w-full rounded-xl border border-[#D8CEB8] bg-[#FFFDF7] px-3 py-2 text-sm text-[#243026]"
            />
          </div>
          <div>
            <label className="block text-[11px] uppercase tracking-[0.16em] text-[#556657] mb-1">
              Chapter
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as BoardCategory)}
              className="w-full rounded-xl border border-[#D8CEB8] bg-[#FFFDF7] px-3 py-2 text-sm text-[#243026]"
            >
              <option value="fitness">🩰 Fitness & Wellness</option>
              <option value="travel">✈️ Travel & Adventures</option>
              <option value="academics">📚 Academics & Career</option>
              <option value="finance">💎 Finance & Abundance</option>
              <option value="lifestyle">🎀 Life Goals & Lifestyle</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-[11px] uppercase tracking-[0.16em] text-[#556657] mb-1.5">
            Cutout Style
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {PAPER_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setPaper(opt.id)}
                className={`rounded-xl px-2.5 py-2 text-xs border transition-colors cursor-pointer ${
                  paper === opt.id
                    ? "bg-[#EFE088] border-[#D4BF5E] text-[#243026] font-medium"
                    : "bg-[#FFFDF7] border-[#D8CEB8] text-[#4B5C4E]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-[11px] uppercase tracking-[0.16em] text-[#556657] mb-1.5">
            Pin Accent
          </label>
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: "tape", label: "Gingham Tape" },
                { id: "seal", label: "Gold Star Seal" },
                { id: "bow", label: "Satin Bow" },
              ] as const
            ).map((a) => (
              <button
                key={a.id}
                type="button"
                onClick={() => setAccent(a.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs border cursor-pointer ${
                  accent === a.id
                    ? "bg-[#EFE088] border-[#D4BF5E] text-[#243026] font-medium"
                    : "bg-[#FFFDF7] border-[#D8CEB8] text-[#4B5C4E]"
                }`}
              >
                {a.label}
              </button>
            ))}
          </div>
        </div>

        <div className="pt-2 flex justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-[#D8CEB8] bg-[#FFFDF7] px-5 py-2.5 text-xs font-medium text-[#4B5C4E] cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-full bg-[#374639] px-6 py-2.5 text-xs font-medium text-[#FAF6EB] hover:bg-[#29352B] cursor-pointer"
          >
            {editingNote ? "Save Note" : "Pin to Vision Board"}
          </button>
        </div>
      </form>
    </motion.div>
  );
}

export function AddNoteModal({
  open,
  editingNote,
  defaultCategory,
  onClose,
  onSave,
}: AddNoteModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label={
            editingNote ? "Edit handwritten note" : "Add handwritten affirmation"
          }
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#172118]/60 backdrop-blur-sm p-4"
        >
          <NoteModalContent
            key={editingNote?.id ?? `new-${defaultCategory}`}
            editingNote={editingNote}
            defaultCategory={defaultCategory}
            onClose={onClose}
            onSave={onSave}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

"use client";

import React, { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ImagePlus, Lock, Upload, X } from "lucide-react";
import { compressUploadedImage } from "@/lib/db";
import type {
  BoardCategory,
  FrameStyle,
  PhotoBoardItem,
  TapeStyle,
} from "@/types/vision";

interface UploadPhotoModalProps {
  open: boolean;
  defaultCategory: BoardCategory;
  onClose: () => void;
  onAddPhotos: (items: PhotoBoardItem[]) => void;
}

export function UploadPhotoModal({
  open,
  defaultCategory,
  onClose,
  onAddPhotos,
}: UploadPhotoModalProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [files, setFiles] = useState<
    { preview: string; width: number; height: number; name: string }[]
  >([]);
  const [category, setCategory] = useState<BoardCategory>(defaultCategory);
  const [caption, setCaption] = useState("");
  const [affirmation, setAffirmation] = useState(
    "Everything I envision is already finding its way to me."
  );
  const [frame, setFrame] = useState<FrameStyle>("polaroid");
  const [tape, setTape] = useState<TapeStyle>("blush");
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");

  const handleFiles = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setProcessing(true);
    setError("");
    try {
      const incoming: {
        preview: string;
        width: number;
        height: number;
        name: string;
      }[] = [];
      for (const file of Array.from(fileList).slice(0, 6)) {
        if (!file.type.startsWith("image/")) continue;
        const compressed = await compressUploadedImage(file);
        incoming.push({
          preview: compressed.dataUrl,
          width: compressed.width,
          height: compressed.height,
          name: file.name.replace(/\.[^.]+$/, ""),
        });
      }
      if (incoming.length === 0) {
        setError("Please select valid image files (JPG, PNG, or WebP).");
      } else {
        setFiles((prev) => [...prev, ...incoming].slice(0, 6));
      }
    } catch {
      setError("Could not process one of the selected images.");
    } finally {
      setProcessing(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (files.length === 0) return;
    const now = Date.now();
    const tilts = [-2.2, 1.8, -1.5, 2.3, -1.9, 1.4];
    const items: PhotoBoardItem[] = files.map((f, idx) => ({
      id: `custom-photo-${now}-${idx}`,
      type: "photo",
      category,
      src: f.preview,
      width: f.width,
      height: f.height,
      title: caption.trim() || f.name || "My Personal Vision",
      caption: caption.trim() || "my dream life unfolding ♡",
      affirmation:
        affirmation.trim() ||
        "Everything I dream of is already on its way to me.",
      frame,
      tilt: tilts[idx % tilts.length],
      tape,
      sticker: idx === 0 ? "sparkle" : null,
      isCustom: true,
      createdAt: now + idx,
    }));
    onAddPhotos(items);
    setFiles([]);
    setCaption("");
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label="Upload personal photographs"
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#172118]/60 backdrop-blur-sm p-4"
        >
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
              aria-label="Close upload dialog"
              className="absolute top-4 right-4 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#EFE088]/65 text-[#243026] hover:bg-[#EFE088] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#556657]">
              <ImagePlus className="w-3.5 h-3.5 text-[#465748]" />
              <span>Personalize Your Collage</span>
            </div>
            <h2 className="mt-1 font-display text-3xl text-[#243026] font-semibold">
              Add Your Own Photographs
            </h2>
            <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-[#4B5C4E]">
              <Lock className="w-3 h-3 text-[#465748]" />
              Saved strictly in your browser’s local IndexedDB — never published online.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              {/* Dropzone */}
              <div
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  void handleFiles(e.dataTransfer.files);
                }}
                onClick={() => inputRef.current?.click()}
                className="rounded-2xl border-2 border-dashed border-[#8EA18F] bg-[#465748]/10 hover:bg-[#EFE088]/30 transition-colors p-6 text-center cursor-pointer"
              >
                <input
                  ref={inputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={(e) => void handleFiles(e.target.files)}
                />
                <Upload className="mx-auto w-7 h-7 text-[#465748]" />
                <p className="mt-2 text-sm font-medium text-[#243026]">
                  {processing
                    ? "Optimizing your photographs…"
                    : "Drop photographs here or click to browse"}
                </p>
                <p className="mt-0.5 text-xs text-[#556657]">
                  Up to 6 images at once (JPG, PNG, WebP)
                </p>
              </div>

              {error && (
                <p className="text-xs text-[#B4534D] bg-[#F6E3DF] rounded-lg px-3 py-2">
                  {error}
                </p>
              )}

              {/* Previews */}
              {files.length > 0 && (
                <div className="grid grid-cols-3 gap-2.5">
                  {files.map((f, idx) => (
                    <div
                      key={idx}
                      className="relative bg-[#FFFDF7] p-1.5 rounded-[3px] polaroid-shadow"
                    >
                      <img
                        src={f.preview}
                        alt={f.name}
                        className="aspect-square w-full object-cover rounded-[2px]"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setFiles((prev) => prev.filter((_, i) => i !== idx))
                        }
                        aria-label="Remove preview"
                        className="absolute -top-1.5 -right-1.5 h-5 w-5 rounded-full bg-[#374639] text-[#FAF6EB] inline-flex items-center justify-center cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Metadata */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.16em] text-[#556657] mb-1">
                    Vision Chapter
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

                <div>
                  <label className="block text-[11px] uppercase tracking-[0.16em] text-[#556657] mb-1">
                    Cutout Style
                  </label>
                  <select
                    value={frame}
                    onChange={(e) => setFrame(e.target.value as FrameStyle)}
                    className="w-full rounded-xl border border-[#D8CEB8] bg-[#FFFDF7] px-3 py-2 text-sm text-[#243026]"
                  >
                    <option value="editorial">Borderless Collage</option>
                    <option value="polaroid">Cream Border Print</option>
                    <option value="torn">Torn Paper Edge</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] text-[#556657] mb-1">
                  Handwritten Marker Caption
                </label>
                <input
                  type="text"
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  placeholder="e.g., my dream solo apartment before 2028 ★"
                  className="w-full rounded-xl border border-[#D8CEB8] bg-[#FFFDF7] px-3.5 py-2 font-marker text-xl text-[#243026] placeholder:text-[#7D8C7D] focus:outline-none focus:ring-2 focus:ring-[#EFE088]"
                />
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

              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] text-[#556657] mb-1">
                  Paired Affirmation
                </label>
                <input
                  type="text"
                  value={affirmation}
                  onChange={(e) => setAffirmation(e.target.value)}
                  className="w-full rounded-xl border border-[#D8CEB8] bg-[#FFFDF7] px-3.5 py-2 text-sm text-[#243026] focus:outline-none focus:ring-2 focus:ring-[#EFE088]"
                />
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
                  disabled={files.length === 0 || processing}
                  className="rounded-full bg-[#374639] px-6 py-2.5 text-xs font-medium text-[#FAF6EB] hover:bg-[#29352B] disabled:opacity-40 transition-colors cursor-pointer"
                >
                  Pin {files.length > 1 ? `${files.length} Photos` : "to Vision Board"}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

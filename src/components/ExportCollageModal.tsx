"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Loader2, Sparkles, X } from "lucide-react";
import {
  EXPORT_PRESETS,
  renderVisionCollage,
  type ExportLayout,
} from "@/lib/exportCollage";
import type { BoardItem } from "@/types/vision";

interface ExportCollageModalProps {
  open: boolean;
  currentItems: BoardItem[];
  allItems: BoardItem[];
  favoriteItems: BoardItem[];
  activeLabel: string;
  onClose: () => void;
}

export function ExportCollageModal({
  open,
  currentItems,
  allItems,
  favoriteItems,
  activeLabel,
  onClose,
}: ExportCollageModalProps) {
  const [layout, setLayout] = useState<ExportLayout>("poster");
  const [scope, setScope] = useState<"current" | "all" | "favorites">("current");
  const [includeHeader, setIncludeHeader] = useState(true);
  const [rendered, setRendered] = useState<{ key: string; url: string } | null>(
    null
  );

  const selectedItems =
    scope === "favorites"
      ? favoriteItems.length > 0
        ? favoriteItems
        : currentItems
      : scope === "all"
        ? allItems
        : currentItems;

  const renderKey = `${layout}-${scope}-${includeHeader}-${selectedItems.length}-${selectedItems[0]?.id ?? ""}`;
  const previewUrl = rendered?.key === renderKey ? rendered.url : null;
  const rendering = open && !previewUrl;

  useEffect(() => {
    if (!open) return;
    let cancelled = false;

    renderVisionCollage(selectedItems, {
      layout,
      includeHeader,
      title: "Becoming Her",
      subtitle: "Everything I dream of is already on its way to me.",
    })
      .then((url) => {
        if (!cancelled) {
          setRendered({ key: renderKey, url });
        }
      })
      .catch(() => {
        if (!cancelled) setRendered({ key: renderKey, url: "" });
      });

    return () => {
      cancelled = true;
    };
  }, [open, layout, includeHeader, selectedItems, renderKey]);

  const handleDownload = () => {
    if (!previewUrl) return;
    const link = document.createElement("a");
    link.href = previewUrl;
    link.download = `becoming-her-vision-board-${layout}.png`;
    document.body.appendChild(link);
    link.click();
    link.remove();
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
          aria-label="Export vision board collage"
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#172118]/65 backdrop-blur-sm p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#FAF6EB] border border-[#DDD4BE] p-6 sm:p-7 shadow-2xl grid grid-cols-1 md:grid-cols-12 gap-6"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close export modal"
              className="absolute top-4 right-4 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#EFE088]/70 text-[#243026] hover:bg-[#EFE088] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Left Live Collage Preview */}
            <div className="md:col-span-7 flex flex-col items-center justify-center rounded-2xl bg-[#465748] border border-[#374639] p-4 min-h-[300px]">
              {rendering ? (
                <div className="flex flex-col items-center gap-2 text-xs text-[#EFE088]">
                  <Loader2 className="w-6 h-6 animate-spin text-[#EFE088]" />
                  <span>Assembling your high-resolution collage poster…</span>
                </div>
              ) : previewUrl ? (
                <img
                  src={previewUrl}
                  alt="Preview of your exported 2027 Vision Board collage"
                  className="max-h-[54vh] w-auto rounded-lg shadow-xl border border-[#FAF6EB]/30"
                />
              ) : null}
            </div>

            {/* Right Export Controls */}
            <div className="md:col-span-5 flex flex-col justify-between gap-5 pt-2">
              <div className="space-y-4">
                <div>
                  <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#556657]">
                    <Sparkles className="w-3.5 h-3.5 text-[#465748]" />
                    <span>High-Resolution PNG</span>
                  </div>
                  <h2 className="mt-1 font-display text-3xl text-[#243026] font-semibold">
                    Download Collage
                  </h2>
                  <p className="mt-1 text-xs text-[#4B5C4E]">
                    Save your personalized 2027 sage-olive moodboard as a crisp desktop wallpaper, phone lock screen, or printable poster.
                  </p>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-[0.16em] text-[#556657] mb-1.5">
                    Format & Aspect Ratio
                  </label>
                  <div className="space-y-1.5">
                    {(Object.keys(EXPORT_PRESETS) as ExportLayout[]).map((key) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setLayout(key)}
                        className={`w-full flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs transition-colors cursor-pointer ${
                          layout === key
                            ? "bg-[#EFE088] border-[#D4BF5E] text-[#243026] font-medium"
                            : "bg-[#FFFDF7] border-[#D8CEB8] text-[#4B5C4E] hover:bg-[#EFE088]/40"
                        }`}
                      >
                        <span>{EXPORT_PRESETS[key].label}</span>
                        <span className="text-[10px] opacity-75">
                          {EXPORT_PRESETS[key].width}×{EXPORT_PRESETS[key].height}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-[0.16em] text-[#556657] mb-1.5">
                    Include Images From
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => setScope("current")}
                      className={`rounded-full px-3 py-1.5 text-xs border cursor-pointer ${
                        scope === "current"
                          ? "bg-[#EFE088] border-[#D4BF5E] text-[#243026] font-medium"
                          : "bg-[#FFFDF7] border-[#D8CEB8] text-[#4B5C4E]"
                      }`}
                    >
                      Current ({activeLabel})
                    </button>
                    <button
                      type="button"
                      onClick={() => setScope("all")}
                      className={`rounded-full px-3 py-1.5 text-xs border cursor-pointer ${
                        scope === "all"
                          ? "bg-[#EFE088] border-[#D4BF5E] text-[#243026] font-medium"
                          : "bg-[#FFFDF7] border-[#D8CEB8] text-[#4B5C4E]"
                      }`}
                    >
                      All Dreams
                    </button>
                    {favoriteItems.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setScope("favorites")}
                        className={`rounded-full px-3 py-1.5 text-xs border cursor-pointer ${
                          scope === "favorites"
                            ? "bg-[#F6E3DF] border-[#E2BFB9] text-[#243026] font-medium"
                            : "bg-[#FFFDF7] border-[#D8CEB8] text-[#4B5C4E]"
                        }`}
                      >
                        Favorites ({favoriteItems.length})
                      </button>
                    )}
                  </div>
                </div>

                <label className="flex items-center gap-2 text-xs text-[#354538] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeHeader}
                    onChange={(e) => setIncludeHeader(e.target.checked)}
                    className="rounded accent-[#374639]"
                  />
                  <span>Include “2027 Vision Board” patch & header</span>
                </label>
              </div>

              <button
                type="button"
                disabled={rendering || !previewUrl}
                onClick={handleDownload}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#374639] px-6 py-3 text-sm font-medium text-[#FAF6EB] shadow-md hover:bg-[#29352B] disabled:opacity-45 transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4 text-[#EFE088]" />
                <span>Download High-Res PNG</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

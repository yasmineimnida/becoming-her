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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#332424]/60 backdrop-blur-sm p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#FFF9F5] border border-[#EAD8C0] p-6 sm:p-7 shadow-2xl grid grid-cols-1 md:grid-cols-12 gap-6"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close export modal"
              className="absolute top-4 right-4 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FCEEF2] text-[#503C3C] hover:bg-[#F8DCE3] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Left Live Collage Preview */}
            <div className="md:col-span-7 flex flex-col items-center justify-center rounded-2xl bg-[#FCEEF2]/65 border border-[#F8DCE3] p-4 min-h-[300px]">
              {rendering ? (
                <div className="flex flex-col items-center gap-2 text-xs text-[#7D6161]">
                  <Loader2 className="w-6 h-6 animate-spin text-[#C98F9F]" />
                  <span>Assembling your high-resolution scrapbook collage…</span>
                </div>
              ) : previewUrl ? (
                <img
                  src={previewUrl}
                  alt="Preview of your exported Becoming Her vision board collage"
                  className="max-h-[54vh] w-auto rounded-lg shadow-lg border border-[#FFFEFC]"
                />
              ) : null}
            </div>

            {/* Right Export Controls */}
            <div className="md:col-span-5 flex flex-col justify-between gap-5 pt-2">
              <div className="space-y-4">
                <div>
                  <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#A27C7C]">
                    <Sparkles className="w-3.5 h-3.5 text-[#C98F9F]" />
                    <span>High-Resolution PNG</span>
                  </div>
                  <h2 className="mt-1 font-display text-3xl text-[#503C3C]">
                    Download Collage
                  </h2>
                  <p className="mt-1 text-xs text-[#7E6464]">
                    Save your personalized board as a crisp desktop wallpaper, phone lock screen, or printable poster.
                  </p>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-[0.16em] text-[#8E6F6F] mb-1.5">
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
                            ? "bg-[#F8DCE3] border-[#C98F9F] text-[#503C3C] font-medium"
                            : "bg-[#FFFEFC] border-[#EAD8C0] text-[#785E5E] hover:bg-[#FCEEF2]/60"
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
                  <label className="block text-[11px] uppercase tracking-[0.16em] text-[#8E6F6F] mb-1.5">
                    Include Images From
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => setScope("current")}
                      className={`rounded-full px-3 py-1.5 text-xs border cursor-pointer ${
                        scope === "current"
                          ? "bg-[#F8DCE3] border-[#C98F9F] text-[#503C3C] font-medium"
                          : "bg-[#FFFEFC] border-[#EAD8C0] text-[#785E5E]"
                      }`}
                    >
                      Current ({activeLabel})
                    </button>
                    <button
                      type="button"
                      onClick={() => setScope("all")}
                      className={`rounded-full px-3 py-1.5 text-xs border cursor-pointer ${
                        scope === "all"
                          ? "bg-[#F8DCE3] border-[#C98F9F] text-[#503C3C] font-medium"
                          : "bg-[#FFFEFC] border-[#EAD8C0] text-[#785E5E]"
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
                            ? "bg-[#F8DCE3] border-[#C98F9F] text-[#503C3C] font-medium"
                            : "bg-[#FFFEFC] border-[#EAD8C0] text-[#785E5E]"
                        }`}
                      >
                        Favorites ({favoriteItems.length})
                      </button>
                    )}
                  </div>
                </div>

                <label className="flex items-center gap-2 text-xs text-[#6B5353] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeHeader}
                    onChange={(e) => setIncludeHeader(e.target.checked)}
                    className="rounded accent-[#C98F9F]"
                  />
                  <span>Include “Becoming Her” bow & title header</span>
                </label>
              </div>

              <button
                type="button"
                disabled={rendering || !previewUrl}
                onClick={handleDownload}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#503C3C] px-6 py-3 text-sm font-medium text-[#FFF9F5] shadow-md hover:bg-[#644C4C] disabled:opacity-45 transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4 text-[#F8DCE3]" />
                <span>Download High-Res PNG</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

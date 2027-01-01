"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import { CURATED_PHOTOS } from "@/data/photos.generated";

interface PhotoCreditsModalProps {
  open: boolean;
  onClose: () => void;
}

export function PhotoCreditsModal({ open, onClose }: PhotoCreditsModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label="Photography credits and attribution"
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#172118]/60 backdrop-blur-sm p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[85vh] overflow-hidden rounded-3xl bg-[#FAF6EB] border border-[#DDD4BE] shadow-2xl flex flex-col"
          >
            <div className="flex items-center justify-between border-b border-[#DDD4BE] px-6 py-4 bg-[#EFE088]/35">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#556657]">
                  Visual Research & Licensing
                </p>
                <h2 className="font-display text-2xl sm:text-3xl text-[#243026] font-semibold">
                  Photography Credits ({CURATED_PHOTOS.length})
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close credits"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FFFDF7] text-[#243026] border border-[#D8CEB8] hover:bg-[#EFE088] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="overflow-y-auto px-6 py-4 divide-y divide-[#DDD4BE]/70 text-xs">
              {CURATED_PHOTOS.map((photo) => (
                <div
                  key={photo.id}
                  className="py-2.5 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={photo.src}
                      alt={photo.title}
                      className="h-10 w-10 shrink-0 rounded-md object-cover border border-[#D8CEB8]"
                    />
                    <div className="min-w-0">
                      <p className="font-medium text-[#243026] truncate">
                        {photo.title}
                      </p>
                      <p className="text-[#556657] truncate">
                        {photo.credit?.photographer} · {photo.credit?.source} (
                        {photo.credit?.license})
                      </p>
                    </div>
                  </div>
                  {photo.credit?.sourceUrl ? (
                    <a
                      href={photo.credit.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 inline-flex items-center gap-1 rounded-full border border-[#D8CEB8] bg-[#FFFDF7] px-2.5 py-1 text-[11px] text-[#354538] hover:bg-[#EFE088]/55"
                    >
                      Source <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  ) : (
                    <span className="shrink-0 text-[10px] uppercase tracking-wider text-[#6D7E6E]">
                      Editorial
                    </span>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

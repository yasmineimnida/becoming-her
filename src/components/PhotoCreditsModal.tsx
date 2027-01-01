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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E3354]/55 backdrop-blur-sm p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[85vh] overflow-hidden rounded-3xl bg-[#FDF8E6] border border-[#C4D7EC] shadow-2xl flex flex-col"
          >
            <div className="flex items-center justify-between border-b border-[#C4D7EC]/80 px-6 py-4 bg-[#DCE9F7]/65">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#5B7AA9]">
                  Visual Research & Licensing
                </p>
                <h2 className="font-display text-2xl sm:text-3xl text-[#2F4B78]">
                  Photography Credits ({CURATED_PHOTOS.length})
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close credits"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FFFDF5] text-[#2F4B78] border border-[#C4D7EC] hover:bg-[#FCE3EC] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="overflow-y-auto px-6 py-4 divide-y divide-[#C4D7EC]/55 text-xs">
              {CURATED_PHOTOS.map((photo) => (
                <div
                  key={photo.id}
                  className="py-2.5 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={photo.src}
                      alt={photo.title}
                      className="h-10 w-10 shrink-0 rounded-md object-cover border border-[#C4D7EC]"
                    />
                    <div className="min-w-0">
                      <p className="font-medium text-[#2F4B78] truncate">
                        {photo.title}
                      </p>
                      <p className="text-[#5B7AA9] truncate">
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
                      className="shrink-0 inline-flex items-center gap-1 rounded-full border border-[#C4D7EC] bg-[#FFFDF5] px-2.5 py-1 text-[11px] text-[#355589] hover:bg-[#DCE9F7]"
                    >
                      Source <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  ) : (
                    <span className="shrink-0 text-[10px] uppercase tracking-wider text-[#7D9AC2]">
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

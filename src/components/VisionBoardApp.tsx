"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { arrayMove } from "@dnd-kit/sortable";
import { Sparkles } from "lucide-react";
import { HeroLanding } from "@/components/HeroLanding";
import { BoardToolbar } from "@/components/BoardToolbar";
import { VisionBoardMasonry } from "@/components/VisionBoardMasonry";
import { GoalsBefore2028Board } from "@/components/GoalsBefore2028Board";
import { LightboxModal } from "@/components/LightboxModal";
import { UploadPhotoModal } from "@/components/UploadPhotoModal";
import { AddNoteModal } from "@/components/AddNoteModal";
import { GoalTrackerDrawer } from "@/components/GoalTrackerDrawer";
import { ExportCollageModal } from "@/components/ExportCollageModal";
import { PhotoCreditsModal } from "@/components/PhotoCreditsModal";
import {
  BlueDaisy,
  ConfettiCelebration,
  DieCutSparkle,
  FrameCornerAccent,
  OvalQuoteSticker,
  PushPin,
  SatinBow,
  WallHanger,
} from "@/components/decor/ScrapbookDecor";
import {
  CATEGORY_MAP,
  DAILY_AFFIRMATIONS,
  DEFAULT_GOALS,
  buildDefaultBoardItems,
  getHeroCollagePhotos,
} from "@/data/visionData";
import {
  deleteCustomItem,
  loadPersistedState,
  resetBoardCustomizations,
  saveCustomItem,
  saveFavorites,
  saveGoals,
  saveItemOverride,
  saveOrder,
  savePreferences,
} from "@/lib/db";
import type {
  BoardCategory,
  BoardItem,
  CategoryFilter,
  FrameStyle,
  GoalItem,
  ItemOverride,
  NoteBoardItem,
  PhotoBoardItem,
  TapeStyle,
} from "@/types/vision";

const DEFAULT_BOARD_ITEMS = buildDefaultBoardItems();
const HERO_COLLAGE_PHOTOS = getHeroCollagePhotos();

function getDayOfYear(): number {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const diff = now.getTime() - start.getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

export function VisionBoardApp() {
  const [hydrated, setHydrated] = useState(false);
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("all");
  const [editMode, setEditMode] = useState(false);
  const [motionPaused, setMotionPaused] = useState(false);

  // Persisted state
  const [customItems, setCustomItems] = useState<BoardItem[]>([]);
  const [overrides, setOverrides] = useState<Record<string, ItemOverride>>({});
  const [itemOrder, setItemOrder] = useState<string[] | null>(null);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [goals, setGoals] = useState<GoalItem[]>(DEFAULT_GOALS);
  const [displayName, setDisplayName] = useState("gorgeous");
  const [dailyOffset, setDailyOffset] = useState(0);
  const [daySeed, setDaySeed] = useState(0);

  // Modals & Drawers
  const [lightboxPhotoId, setLightboxPhotoId] = useState<string | null>(null);
  const [lightboxStartEditing, setLightboxStartEditing] = useState(false);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [noteModalOpen, setNoteModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<NoteBoardItem | null>(null);
  const [goalsOpen, setGoalsOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [creditsOpen, setCreditsOpen] = useState(false);

  // Micro-feedback
  const [confettiKey, setConfettiKey] = useState(0);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(t);
  }, [toast]);

  // Hydrate private customizations from IndexedDB
  useEffect(() => {
    let mounted = true;
    loadPersistedState().then((state) => {
      if (!mounted) return;
      setDaySeed(getDayOfYear());
      setCustomItems(state.customItems);
      setOverrides(state.overrides);
      setItemOrder(state.order);
      setFavoriteIds(state.favorites);
      if (state.goals) {
        const hasFinanceOrCustom = state.goals.some(
          (g) => g.category === "finance" || !g.isSample
        );
        setGoals(hasFinanceOrCustom ? state.goals : DEFAULT_GOALS);
      }
      if (state.preferences?.displayName) {
        setDisplayName(state.preferences.displayName);
      }
      setHydrated(true);
    });
    return () => {
      mounted = false;
    };
  }, []);

  // Merge curated items + overrides + custom items in saved drag-and-drop order
  const allBoardItems = useMemo<BoardItem[]>(() => {
    const mergedMap = new Map<string, BoardItem>();

    for (const item of DEFAULT_BOARD_ITEMS) {
      const ov = overrides[item.id];
      if (ov?.hidden) continue;
      if (item.type === "photo") {
        mergedMap.set(item.id, {
          ...item,
          title: ov?.title ?? item.title,
          caption: ov?.caption ?? item.caption,
          affirmation: ov?.affirmation ?? item.affirmation,
          frame: ov?.frame ?? item.frame,
          tape: ov?.tape ?? item.tape,
          tilt: ov?.tilt ?? item.tilt,
          category: ov?.category ?? item.category,
        });
      } else {
        mergedMap.set(item.id, {
          ...item,
          text: ov?.text ?? item.text,
          subtext: ov?.subtext ?? item.subtext,
          paper: ov?.paper ?? item.paper,
          tape: ov?.tape ?? item.tape,
          tilt: ov?.tilt ?? item.tilt,
          category: ov?.category ?? item.category,
        });
      }
    }

    for (const c of customItems) {
      const ov = overrides[c.id];
      if (ov?.hidden) continue;
      mergedMap.set(c.id, c);
    }

    // Order: saved custom order first, then any new custom items prepended at top, then defaults
    if (itemOrder && itemOrder.length > 0) {
      const ordered: BoardItem[] = [];
      const placed = new Set<string>();
      for (const id of itemOrder) {
        const it = mergedMap.get(id);
        if (it) {
          ordered.push(it);
          placed.add(id);
        }
      }
      // Put newly added unplaced items near the top
      const remaining: BoardItem[] = [];
      for (const [id, it] of mergedMap.entries()) {
        if (!placed.has(id)) remaining.push(it);
      }
      return [...remaining, ...ordered];
    }

    const sortedCustom = [...customItems]
      .filter((c) => !overrides[c.id]?.hidden)
      .sort((a, b) => (b.createdAt ?? 0) - (a.createdAt ?? 0));
    const defaults = DEFAULT_BOARD_ITEMS.map((d) => mergedMap.get(d.id)).filter(
      (x): x is BoardItem => Boolean(x)
    );
    return [...sortedCustom, ...defaults];
  }, [customItems, overrides, itemOrder]);

  const favoritesSet = useMemo(() => new Set(favoriteIds), [favoriteIds]);

  const counts = useMemo<Record<CategoryFilter, number>>(() => {
    const res: Record<CategoryFilter, number> = {
      all: allBoardItems.length,
      fitness: 0,
      travel: 0,
      academics: 0,
      finance: 0,
      lifestyle: 0,
      before2028: goals.filter((g) => !g.targetDate || g.targetDate < "2028-01-01").length,
      favorites: 0,
    };
    for (const item of allBoardItems) {
      res[item.category]++;
      if (favoritesSet.has(item.id)) res.favorites++;
    }
    return res;
  }, [allBoardItems, favoritesSet, goals]);

  const visibleItems = useMemo(() => {
    if (activeCategory === "all" || activeCategory === "before2028") return allBoardItems;
    if (activeCategory === "favorites") {
      return allBoardItems.filter((it) => favoritesSet.has(it.id));
    }
    return allBoardItems.filter((it) => it.category === activeCategory);
  }, [allBoardItems, activeCategory, favoritesSet]);

  const favoriteItems = useMemo(
    () => allBoardItems.filter((it) => favoritesSet.has(it.id)),
    [allBoardItems, favoritesSet]
  );

  const visiblePhotos = useMemo(
    () =>
      visibleItems.filter((it): it is PhotoBoardItem => it.type === "photo"),
    [visibleItems]
  );

  const lightboxIndex = useMemo(
    () =>
      lightboxPhotoId
        ? visiblePhotos.findIndex((p) => p.id === lightboxPhotoId)
        : -1,
    [lightboxPhotoId, visiblePhotos]
  );
  const lightboxPhoto =
    lightboxIndex >= 0 ? visiblePhotos[lightboxIndex] : null;

  const dailyAffirmation =
    DAILY_AFFIRMATIONS[
      (daySeed + dailyOffset) % DAILY_AFFIRMATIONS.length
    ];

  const defaultModalCategory: BoardCategory =
    activeCategory === "all" ||
    activeCategory === "favorites" ||
    activeCategory === "before2028"
      ? "lifestyle"
      : activeCategory;

  const activeCategoryLabel =
    activeCategory === "all"
      ? "All Dreams"
      : activeCategory === "favorites"
        ? "Favorites"
        : activeCategory === "before2028"
          ? "Before 2028"
          : CATEGORY_MAP[activeCategory].shortLabel;

  // Handlers
  const handleToggleFavorite = useCallback((id: string) => {
    setFavoriteIds((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((x) => x !== id) : [...prev, id];
      void saveFavorites(next);
      return next;
    });
  }, []);

  const handleReorder = useCallback(
    (activeId: string, overId: string) => {
      const currentFullIds = allBoardItems.map((i) => i.id);
      const oldIdx = currentFullIds.indexOf(activeId);
      const newIdx = currentFullIds.indexOf(overId);
      if (oldIdx === -1 || newIdx === -1 || oldIdx === newIdx) return;
      const nextOrder = arrayMove(currentFullIds, oldIdx, newIdx);
      setItemOrder(nextOrder);
      void saveOrder(nextOrder);
      showToast("Vision board arrangement saved ♡");
    },
    [allBoardItems, showToast]
  );

  const handleAddPhotos = useCallback(
    (newPhotos: PhotoBoardItem[]) => {
      setCustomItems((prev) => [...newPhotos, ...prev]);
      const nextOrder = [
        ...newPhotos.map((p) => p.id),
        ...allBoardItems.map((i) => i.id),
      ];
      setItemOrder(nextOrder);
      void saveOrder(nextOrder);
      for (const p of newPhotos) {
        void saveCustomItem(p);
      }
      showToast(
        newPhotos.length > 1
          ? `Pinned ${newPhotos.length} private photos to your board ✨`
          : "Pinned your photograph privately to your board ✨"
      );
    },
    [allBoardItems, showToast]
  );

  const handleSaveNote = useCallback(
    (note: NoteBoardItem, isEdit: boolean) => {
      if (isEdit && !note.isCustom) {
        const nextOv: ItemOverride = {
          ...(overrides[note.id] ?? { id: note.id }),
          text: note.text,
          subtext: note.subtext,
          category: note.category,
          paper: note.paper,
          tape: note.tape,
        };
        setOverrides((prev) => ({ ...prev, [note.id]: nextOv }));
        void saveItemOverride(nextOv);
        showToast("Updated your handwritten affirmation ♡");
      } else if (isEdit && note.isCustom) {
        setCustomItems((prev) =>
          prev.map((it) => (it.id === note.id ? note : it))
        );
        void saveCustomItem(note);
        showToast("Updated your handwritten affirmation ♡");
      } else {
        setCustomItems((prev) => [note, ...prev]);
        const nextOrder = [note.id, ...allBoardItems.map((i) => i.id)];
        setItemOrder(nextOrder);
        void saveOrder(nextOrder);
        void saveCustomItem(note);
        showToast("Pinned your handwritten note to the board ✨");
      }
    },
    [allBoardItems, overrides, showToast]
  );

  const handlePinDailyAffirmation = useCallback(
    (quote: string) => {
      const note: NoteBoardItem = {
        id: `custom-note-${Date.now()}`,
        type: "note",
        category: defaultModalCategory,
        text: quote,
        subtext: "pinned from today’s affirmation",
        paper: "blush-sticky",
        tilt: -1.7,
        tape: "champagne",
        accent: "seal",
        isCustom: true,
        createdAt: Date.now(),
      };
      handleSaveNote(note, false);
    },
    [defaultModalCategory, handleSaveNote]
  );

  const handleCycleFrame = useCallback(
    (id: string, nextFrame: FrameStyle) => {
      const custom = customItems.find((c) => c.id === id);
      if (custom && custom.type === "photo") {
        const updated: PhotoBoardItem = { ...custom, frame: nextFrame };
        setCustomItems((prev) => prev.map((c) => (c.id === id ? updated : c)));
        void saveCustomItem(updated);
      } else {
        const nextOv: ItemOverride = {
          ...(overrides[id] ?? { id }),
          frame: nextFrame,
        };
        setOverrides((prev) => ({ ...prev, [id]: nextOv }));
        void saveItemOverride(nextOv);
      }
    },
    [customItems, overrides]
  );

  const handleSavePhotoEdits = useCallback(
    (
      id: string,
      updates: {
        title: string;
        caption: string;
        affirmation: string;
        category: BoardCategory;
        frame: FrameStyle;
        tape: TapeStyle;
      }
    ) => {
      const custom = customItems.find((c) => c.id === id);
      if (custom && custom.type === "photo") {
        const updated: PhotoBoardItem = { ...custom, ...updates };
        setCustomItems((prev) => prev.map((c) => (c.id === id ? updated : c)));
        void saveCustomItem(updated);
      } else {
        const nextOv: ItemOverride = {
          ...(overrides[id] ?? { id }),
          ...updates,
        };
        setOverrides((prev) => ({ ...prev, [id]: nextOv }));
        void saveItemOverride(nextOv);
      }
      showToast("Saved print customizations ♡");
    },
    [customItems, overrides, showToast]
  );

  const handleRemoveItem = useCallback(
    (id: string) => {
      const isCustom = customItems.some((c) => c.id === id);
      if (isCustom) {
        setCustomItems((prev) => prev.filter((c) => c.id !== id));
        void deleteCustomItem(id);
      } else {
        const nextOv: ItemOverride = {
          ...(overrides[id] ?? { id }),
          hidden: true,
        };
        setOverrides((prev) => ({ ...prev, [id]: nextOv }));
        void saveItemOverride(nextOv);
      }
      showToast("Removed from your vision board");
    },
    [customItems, overrides, showToast]
  );

  const handleResetBoard = useCallback(() => {
    setCustomItems([]);
    setOverrides({});
    setItemOrder(null);
    void resetBoardCustomizations();
    showToast("Restored the curated vision board layout ✨");
  }, [showToast]);

  const handleAddGoal = useCallback(
    (goal: GoalItem) => {
      setGoals((prev) => {
        const next = [goal, ...prev];
        void saveGoals(next);
        return next;
      });
      showToast("Added to your manifestation goal journal ✨");
    },
    [showToast]
  );

  const handleToggleGoal = useCallback(
    (id: string) => {
      setGoals((prev) => {
        let justAchieved = false;
        const next = prev.map((g) => {
          if (g.id !== id) return g;
          const achieved = !g.achieved;
          if (achieved) justAchieved = true;
          return {
            ...g,
            achieved,
            achievedAt: achieved ? Date.now() : undefined,
          };
        });
        void saveGoals(next);
        if (justAchieved) {
          setConfettiKey((k) => k + 1);
          showToast("Goal achieved! One step closer to her ✨");
        }
        return next;
      });
    },
    [showToast]
  );

  const handleDeleteGoal = useCallback((id: string) => {
    setGoals((prev) => {
      const next = prev.filter((g) => g.id !== id);
      void saveGoals(next);
      return next;
    });
  }, []);

  const handleUpdateName = useCallback((name: string) => {
    setDisplayName(name);
    void savePreferences({ displayName: name });
  }, []);

  const achievedGoalsCount = useMemo(
    () => goals.filter((g) => g.achieved).length,
    [goals]
  );

  const scrollToBoard = () => {
    document
      .getElementById("vision-board-nav")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen studio-wall relative overflow-x-clip px-2 pt-3 pb-8 sm:px-5 sm:pt-5 sm:pb-12 lg:px-8 lg:pt-6 lg:pb-14">
        {/* Subtle Die-Cut Pink Sparkle Stickers on the Cornflower Blue Wall (ultra-wide screens) */}
        <DieCutSparkle className="hidden 2xl:block pointer-events-none fixed left-3 top-28 w-8 h-8 opacity-90 z-0" />
        <DieCutSparkle className="hidden 2xl:block pointer-events-none fixed right-3 top-56 w-7 h-7 opacity-85 z-0" />

        {/* Hanging Cord & Pearl Wall Nail above the Corkboard Frame */}
        <WallHanger />

        {/* Physical Framed Luxury Corkboard holding the entire experience */}
        <div className="relative mx-auto max-w-[1440px] corkboard-frame p-2.5 sm:p-4 lg:p-5">
          <FrameCornerAccent position="tl" />
          <FrameCornerAccent position="tr" />
          <FrameCornerAccent position="bl" />
          <FrameCornerAccent position="br" />

          <div className="corkboard-bevel">
            <div className={`corkboard-surface relative ${motionPaused ? "motion-paused" : ""}`}>
              {/* Subtle tactile grain overlay inside the corkboard */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[10px] z-0 paper-grain"
              />

              <div className="relative z-10">
                {/* Immersive Editorial Hero Pinned at Top of Corkboard */}
                <HeroLanding
                  displayName={displayName}
                  onUpdateName={handleUpdateName}
                  dailyAffirmation={dailyAffirmation}
                  onShuffleAffirmation={() => setDailyOffset((o) => o + 1)}
                  onPinAffirmation={handlePinDailyAffirmation}
                  heroPhotos={HERO_COLLAGE_PHOTOS}
                  onExplore={scrollToBoard}
                  onOpenGoals={() => {
                    setActiveCategory("before2028");
                    scrollToBoard();
                  }}
                  achievedGoalsCount={achievedGoalsCount}
                  totalGoalsCount={goals.length}
                  motionPaused={motionPaused}
                  onToggleMotion={() => setMotionPaused((p) => !p)}
                />

                {/* Sticky Linen Index Toolbar Pinned Inside Corkboard */}
                <div id="vision-board-nav" className="sticky top-2.5 sm:top-3.5 z-40 px-3 sm:px-5 lg:px-7">
                  <BoardToolbar
                    activeCategory={activeCategory}
                    onSelectCategory={setActiveCategory}
                    counts={counts}
                    editMode={editMode}
                    onToggleEditMode={() => setEditMode((e) => !e)}
                    onOpenUpload={() => setUploadOpen(true)}
                    onOpenAddNote={() => {
                      setEditingNote(null);
                      setNoteModalOpen(true);
                    }}
                    onOpenGoals={() => setGoalsOpen(true)}
                    onOpenExport={() => setExportOpen(true)}
                    onResetBoard={handleResetBoard}
                    achievedGoalsCount={achievedGoalsCount}
                    totalGoalsCount={goals.length}
                  />
                </div>

                {/* Main Pinterest-Style Scrapbook Masonry OR Goals Before 2028 Board */}
                <main>
                  {activeCategory === "before2028" ? (
                    <GoalsBefore2028Board
                      goals={goals}
                      onAddGoal={handleAddGoal}
                      onToggleGoal={handleToggleGoal}
                      onDeleteGoal={handleDeleteGoal}
                    />
                  ) : (
                    <VisionBoardMasonry
                      items={visibleItems}
                      activeCategory={activeCategory}
                      favorites={favoritesSet}
                      editMode={editMode}
                      onReorder={handleReorder}
                      onToggleFavorite={handleToggleFavorite}
                      onOpenLightbox={(photo) => {
                        setLightboxStartEditing(false);
                        setLightboxPhotoId(photo.id);
                      }}
                      onCycleFrame={handleCycleFrame}
                      onEditPhoto={(photo) => {
                        setLightboxStartEditing(true);
                        setLightboxPhotoId(photo.id);
                      }}
                      onEditNote={(note) => {
                        setEditingNote(note);
                        setNoteModalOpen(true);
                      }}
                      onRemoveItem={handleRemoveItem}
                      onOpenUpload={() => setUploadOpen(true)}
                      onOpenAddNote={() => {
                        setEditingNote(null);
                        setNoteModalOpen(true);
                      }}
                      onResetFilter={() => setActiveCategory("all")}
                    />
                  )}
                </main>

                {/* Pinned Keepsake Buttercream Daisy Footer Card Inside the Corkboard */}
                <footer className="relative px-4 sm:px-6 lg:px-8 pb-12 pt-2">
                  <div className="relative mx-auto max-w-2xl rounded-[6px] buttercream-daisy-paper border border-[#C4D7EC] px-6 py-8 sm:px-10 sm:py-9 text-center polaroid-shadow -rotate-[0.4deg]">
                    <PushPin
                      variant="rose-gold"
                      size="sm"
                      className="absolute -top-2.5 left-7"
                    />
                    <PushPin
                      variant="blush"
                      size="sm"
                      className="absolute -top-2.5 right-7"
                    />
                    <BlueDaisy
                      variant={0}
                      className="hidden sm:block w-11 h-11 absolute left-5 bottom-4 opacity-70 -rotate-12"
                    />
                    <BlueDaisy
                      variant={2}
                      className="hidden sm:block w-9 h-9 absolute right-6 top-5 opacity-70 rotate-12"
                    />
                    <DieCutSparkle className="hidden sm:block w-7 h-7 absolute -right-3 -bottom-3 z-20" />
                    <OvalQuoteSticker
                      line1="consistency >"
                      line2="perfection"
                      rotate={-6}
                      className="hidden md:inline-flex absolute -left-8 -bottom-4 z-20"
                    />

                    <div className="relative z-10">
                      <div className="flex justify-center mb-1.5">
                        <SatinBow className="w-14 h-10" />
                      </div>
                      <p className="font-display italic text-3xl text-[#2F4B78]">
                        Becoming Her
                      </p>
                      <p className="mt-1.5 font-handwriting text-xl text-[#4E6FA8]">
                        consistency is more important than perfection — trust your timing ♡
                      </p>
                      <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-[#5A79A8]">
                        <span>
                          Personal uploads, notes & goals stay private to your browser
                          {hydrated ? " · IndexedDB synced" : ""}
                        </span>
                        <span aria-hidden="true">·</span>
                        <button
                          type="button"
                          onClick={() => setCreditsOpen(true)}
                          className="underline decoration-[#6D94BE] underline-offset-4 hover:text-[#2F4B78] transition-colors cursor-pointer"
                        >
                          Photo Credits & Sources
                        </button>
                      </div>
                    </div>
                  </div>
                </footer>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Modals & Drawers */}
        <LightboxModal
          item={lightboxPhoto}
          isFavorite={
            lightboxPhoto ? favoritesSet.has(lightboxPhoto.id) : false
          }
          hasPrev={lightboxIndex > 0}
          hasNext={
            lightboxIndex >= 0 && lightboxIndex < visiblePhotos.length - 1
          }
          initialEditing={lightboxStartEditing}
          onClose={() => {
            setLightboxPhotoId(null);
            setLightboxStartEditing(false);
          }}
          onPrev={() => {
            if (lightboxIndex > 0) {
              setLightboxStartEditing(false);
              setLightboxPhotoId(visiblePhotos[lightboxIndex - 1].id);
            }
          }}
          onNext={() => {
            if (lightboxIndex < visiblePhotos.length - 1) {
              setLightboxStartEditing(false);
              setLightboxPhotoId(visiblePhotos[lightboxIndex + 1].id);
            }
          }}
          onToggleFavorite={handleToggleFavorite}
          onSaveEdits={handleSavePhotoEdits}
          onRemove={handleRemoveItem}
        />

        <UploadPhotoModal
          open={uploadOpen}
          defaultCategory={defaultModalCategory}
          onClose={() => setUploadOpen(false)}
          onAddPhotos={handleAddPhotos}
        />

        <AddNoteModal
          open={noteModalOpen}
          editingNote={editingNote}
          defaultCategory={defaultModalCategory}
          onClose={() => {
            setNoteModalOpen(false);
            setEditingNote(null);
          }}
          onSave={handleSaveNote}
        />

        <GoalTrackerDrawer
          open={goalsOpen}
          goals={goals}
          onClose={() => setGoalsOpen(false)}
          onAddGoal={handleAddGoal}
          onToggleGoal={handleToggleGoal}
          onDeleteGoal={handleDeleteGoal}
        />

        <ExportCollageModal
          open={exportOpen}
          currentItems={visibleItems}
          allItems={allBoardItems}
          favoriteItems={favoriteItems}
          activeLabel={activeCategoryLabel}
          onClose={() => setExportOpen(false)}
        />

        <PhotoCreditsModal
          open={creditsOpen}
          onClose={() => setCreditsOpen(false)}
        />

        {/* Goal Completion Confetti */}
        <ConfettiCelebration triggerKey={confettiKey} />

        {/* Delicate Floating Toast */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              role="status"
              aria-live="polite"
              className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[90] inline-flex items-center gap-2 rounded-full bg-[#2F4B78] px-5 py-2.5 text-xs font-medium text-[#FFFDF5] shadow-xl border border-[#8BAAD0]/55"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#FCE3EC]" />
              <span>{toast}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

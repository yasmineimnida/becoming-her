import { openDB, type DBSchema, type IDBPDatabase } from "idb";
import type {
  BoardItem,
  GoalItem,
  ItemOverride,
  UserPreferences,
} from "@/types/vision";

interface BecomingHerDB extends DBSchema {
  customItems: {
    key: string;
    value: BoardItem;
  };
  itemOverrides: {
    key: string;
    value: ItemOverride;
  };
  meta: {
    key: string;
    value: unknown;
  };
}

const DB_NAME = "becoming-her-vision-board-v1";
const DB_VERSION = 1;

let dbPromise: Promise<IDBPDatabase<BecomingHerDB>> | null = null;

function getDB(): Promise<IDBPDatabase<BecomingHerDB>> | null {
  if (typeof window === "undefined" || !("indexedDB" in window)) {
    return null;
  }
  if (!dbPromise) {
    dbPromise = openDB<BecomingHerDB>(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains("customItems")) {
          db.createObjectStore("customItems", { keyPath: "id" });
        }
        if (!db.objectStoreNames.contains("itemOverrides")) {
          db.createObjectStore("itemOverrides", { keyPath: "id" });
        }
        if (!db.objectStoreNames.contains("meta")) {
          db.createObjectStore("meta");
        }
      },
    });
  }
  return dbPromise;
}

export interface PersistedBoardState {
  customItems: BoardItem[];
  overrides: Record<string, ItemOverride>;
  order: string[] | null;
  favorites: string[];
  goals: GoalItem[] | null;
  preferences: UserPreferences | null;
}

export async function loadPersistedState(): Promise<PersistedBoardState> {
  try {
    const db = await getDB();
    if (!db) {
      return {
        customItems: [],
        overrides: {},
        order: null,
        favorites: [],
        goals: null,
        preferences: null,
      };
    }

    const [customItems, overrideList, order, favorites, goals, preferences] =
      await Promise.all([
        db.getAll("customItems"),
        db.getAll("itemOverrides"),
        db.get("meta", "order") as Promise<string[] | undefined>,
        db.get("meta", "favorites") as Promise<string[] | undefined>,
        db.get("meta", "goals") as Promise<GoalItem[] | undefined>,
        db.get("meta", "preferences") as Promise<UserPreferences | undefined>,
      ]);

    const overrides: Record<string, ItemOverride> = {};
    for (const ov of overrideList) {
      overrides[ov.id] = ov;
    }

    return {
      customItems,
      overrides,
      order: order ?? null,
      favorites: favorites ?? [],
      goals: goals ?? null,
      preferences: preferences ?? null,
    };
  } catch (err) {
    console.warn("IndexedDB load fallback:", err);
    return {
      customItems: [],
      overrides: {},
      order: null,
      favorites: [],
      goals: null,
      preferences: null,
    };
  }
}

export async function saveCustomItem(item: BoardItem): Promise<void> {
  try {
    const db = await getDB();
    if (db) await db.put("customItems", item);
  } catch (err) {
    console.warn("Failed to save custom item:", err);
  }
}

export async function deleteCustomItem(id: string): Promise<void> {
  try {
    const db = await getDB();
    if (db) await db.delete("customItems", id);
  } catch (err) {
    console.warn("Failed to delete custom item:", err);
  }
}

export async function saveItemOverride(override: ItemOverride): Promise<void> {
  try {
    const db = await getDB();
    if (db) await db.put("itemOverrides", override);
  } catch (err) {
    console.warn("Failed to save override:", err);
  }
}

export async function saveOrder(order: string[]): Promise<void> {
  try {
    const db = await getDB();
    if (db) await db.put("meta", order, "order");
  } catch (err) {
    console.warn("Failed to save order:", err);
  }
}

export async function saveFavorites(favorites: string[]): Promise<void> {
  try {
    const db = await getDB();
    if (db) await db.put("meta", favorites, "favorites");
  } catch (err) {
    console.warn("Failed to save favorites:", err);
  }
}

export async function saveGoals(goals: GoalItem[]): Promise<void> {
  try {
    const db = await getDB();
    if (db) await db.put("meta", goals, "goals");
  } catch (err) {
    console.warn("Failed to save goals:", err);
  }
}

export async function savePreferences(prefs: UserPreferences): Promise<void> {
  try {
    const db = await getDB();
    if (db) await db.put("meta", prefs, "preferences");
  } catch (err) {
    console.warn("Failed to save preferences:", err);
  }
}

export async function resetBoardCustomizations(): Promise<void> {
  try {
    const db = await getDB();
    if (!db) return;
    await Promise.all([
      db.clear("customItems"),
      db.clear("itemOverrides"),
      db.delete("meta", "order"),
    ]);
  } catch (err) {
    console.warn("Failed to reset customizations:", err);
  }
}

/**
 * Compresses a user-uploaded photograph client-side so it stores briskly
 * and privately in IndexedDB without overflowing browser storage.
 */
export async function compressUploadedImage(
  file: File,
  maxDimension = 1400
): Promise<{ dataUrl: string; width: number; height: number }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read image file"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Invalid image file"));
      img.onload = () => {
        let { naturalWidth: w, naturalHeight: h } = img;
        if (w > maxDimension || h > maxDimension) {
          const ratio = Math.min(maxDimension / w, maxDimension / h);
          w = Math.round(w * ratio);
          h = Math.round(h * ratio);
        }
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Canvas context unavailable"));
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        const dataUrl = canvas.toDataURL("image/jpeg", 0.86);
        resolve({ dataUrl, width: w, height: h });
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

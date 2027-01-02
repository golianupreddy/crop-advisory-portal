import { useCallback, useState } from "react";

const KEY = "cropadvisor.mandi.watchlist.v1";
const MAX_PINNED = 30;
export const commodityKey = (name) => String(name || "").trim().toLowerCase();

export function loadWatchlist() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return [...new Set(parsed.filter((x) => typeof x === "string").map(commodityKey).filter(Boolean))].slice(0, MAX_PINNED);
  } catch {
    return []; // damaged data is ignored, never thrown
  }
}

function saveWatchlist(list) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    // storage full or blocked: pins still work until the page closes
  }
}

export function useWatchlist() {
  const [pinned, setPinned] = useState(loadWatchlist);
  const isPinned = useCallback((name) => pinned.includes(commodityKey(name)), [pinned]);
  const toggle = useCallback((name) => {
    const k = commodityKey(name);
    if (!k) return;
    setPinned((prev) => {
      const next = prev.includes(k) ? prev.filter((x) => x !== k) : [k, ...prev].slice(0, MAX_PINNED);
      saveWatchlist(next);
      return next;
    });
  }, []);
  return { pinned, isPinned, toggle };
}
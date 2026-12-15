"use client";
import { useCallback, useSyncExternalStore } from "react";

// localStorage aman SSR: server & render hidrasi pertama memakai fallback, lalu klien membaca storage.
const listeners = new Set<() => void>();
const cache = new Map<string, { raw: string | null; val: unknown }>();

function subscribe(cb: () => void) {
  listeners.add(cb);
  window.addEventListener("storage", cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
}

function read<T>(key: string, fallback: T): T {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(key);
  } catch {}
  const hit = cache.get(key);
  if (hit && hit.raw === raw) return hit.val as T;
  let val = fallback;
  if (raw) {
    try {
      val = JSON.parse(raw);
    } catch {}
  }
  cache.set(key, { raw, val });
  return val;
}

export function useStored<T>(key: string, fallback: T) {
  const value = useSyncExternalStore(subscribe, () => read(key, fallback), () => fallback);
  const set = useCallback(
    (next: T) => {
      try {
        localStorage.setItem(key, JSON.stringify(next));
      } catch {
        cache.set(key, { raw: null, val: next }); // storage diblokir: tetap jalan di memori
      }
      listeners.forEach((l) => l());
    },
    [key],
  );
  return [value, set] as const;
}

const noop = () => () => {};
export const useHydrated = () => useSyncExternalStore(noop, () => true, () => false);

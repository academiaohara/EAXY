"use client";

import {
  useMemo,
  useSyncExternalStore,
  type Dispatch,
  type SetStateAction,
} from "react";

import { useSolution } from "./solution";

export const notebookKey = (key: string) => `eaxy:notebook:v1:${key}`;

/** A stable snapshot also works in private browsing, where storage may throw. */
function createNotebookStore<T extends object>(
  key: string,
  initial: T,
  validate?: (raw: unknown) => T,
) {
  let snapshot = initial;
  let lastRaw: string | null | undefined;
  const listeners = new Set<() => void>();
  const storageKey = notebookKey(key);
  const read = () => {
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw !== lastRaw) {
        lastRaw = raw;
        try {
          snapshot =
            raw === null
              ? initial
              : validate
                ? validate(JSON.parse(raw))
                : JSON.parse(raw);
        } catch {
          snapshot = initial;
        }
      }
    } catch {
      /* Keep the in-memory snapshot if storage is blocked. */
    }
    return snapshot;
  };
  return {
    read,
    server: () => initial,
    subscribe(listener: () => void) {
      listeners.add(listener);
      const onStorage = (event: StorageEvent) => {
        if (event.key === storageKey || event.key === null) listener();
      };
      window.addEventListener("storage", onStorage);
      return () => {
        listeners.delete(listener);
        window.removeEventListener("storage", onStorage);
      };
    },
    set: ((next: SetStateAction<T>) => {
      const value = typeof next === "function" ? next(read()) : next;
      snapshot = validate ? validate(value) : value;
      try {
        const raw = JSON.stringify(snapshot);
        window.localStorage.setItem(storageKey, raw);
        lastRaw = raw;
      } catch {
        /* Interactions stay usable without durable browser storage. */
      }
      listeners.forEach((listener) => listener());
    }) as Dispatch<SetStateAction<T>>,
  };
}

const ignoreDemoEdit = () => {};

export function useNotebookState<T extends object>(
  key: string,
  initial: T,
  validate?: (raw: unknown) => T,
): [T, Dispatch<SetStateAction<T>>] {
  // A key identifies one construction for the lifetime of its mounted lesson.
  const store = useMemo(
    () => createNotebookStore(key, initial, validate),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [key],
  );
  const saved = useSyncExternalStore(store.subscribe, store.read, store.server);
  const preview = useSolution()?.preview;
  // Never send the demonstration through the student's persistent store.
  if (preview?.key === key) {
    return [
      validate ? validate(preview.value) : (preview.value as T),
      ignoreDemoEdit,
    ];
  }
  return [saved, store.set];
}

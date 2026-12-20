"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useReducedMotion } from "@/lib/lesson/stage/use-reduced-motion";

const InstantContext = createContext(false);
export const NotebookInstant = InstantContext.Provider;
export const useNotebookInstant = () => useContext(InstantContext);

type Track = { key: unknown; from: number; to: number; t: number };

const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
const valueOf = (track: Track) =>
  track.from + (track.to - track.from) * ease(Math.min(1, track.t));

/**
 * Valor numérico que se desliza hasta `target` cuando cambia `key` (el paso de
 * la explicación). Si `target` cambia sin que cambie `key` —el alumno arrastra
 * un punto—, sigue al valor al instante. Con «reducir movimiento» o al saltar al final de la pista, salta.
 */
export function useTween(target: number, key: unknown, ms = 700): number {
  const reduced = useReducedMotion();
  const instant = useNotebookInstant();
  const skip = reduced || instant;
  const [track, setTrack] = useState<Track>({
    key,
    from: target,
    to: target,
    t: 1,
  });
  let current = track;
  if (track.key !== key) {
    current = { key, from: valueOf(track), to: target, t: skip ? 1 : 0 };
    setTrack(current);
  } else if (track.to !== target || (skip && track.t < 1)) {
    current = { key, from: target, to: target, t: 1 };
    setTrack(current);
  }

  const running = current.t < 1;
  useEffect(() => {
    if (!running) return;
    let start: number | null = null;
    let frame = 0;
    const step = (now: number) => {
      start ??= now;
      const t = Math.min(1, (now - start) / ms);
      setTrack((previous) => ({ ...previous, t }));
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [running, key, ms]);

  return valueOf(current);
}

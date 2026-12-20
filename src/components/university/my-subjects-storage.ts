"use client";

import { useSyncExternalStore } from "react";
import { UNIVERSITY_SUBJECTS } from "@/content/university/catalog";

export const UNIVERSITY_MY_SUBJECTS_KEY = "eaxy:university:my-subjects";
const UPDATED_EVENT = "eaxy-university-subjects-updated";

const EMPTY: string[] = [];
const VALID_SLUGS = new Set(UNIVERSITY_SUBJECTS.map((s) => s.slug));

let lastRaw: string | null | undefined;
let lastParsed: string[] = EMPTY;

function normalize(raw: unknown): string[] {
  if (!Array.isArray(raw)) return EMPTY;
  const unique: string[] = [];
  for (const item of raw) {
    if (typeof item === "string" && VALID_SLUGS.has(item) && !unique.includes(item)) {
      unique.push(item);
    }
  }
  return unique.length > 0 ? unique : EMPTY;
}

export function readUniversityMySubjects(): string[] {
  try {
    const raw = window.localStorage.getItem(UNIVERSITY_MY_SUBJECTS_KEY);
    if (!raw) return EMPTY;
    return normalize(JSON.parse(raw));
  } catch {
    return EMPTY;
  }
}

export function writeUniversityMySubjects(slugs: string[]) {
  const clean = normalize(slugs);
  try {
    if (clean.length === 0) window.localStorage.removeItem(UNIVERSITY_MY_SUBJECTS_KEY);
    else window.localStorage.setItem(UNIVERSITY_MY_SUBJECTS_KEY, JSON.stringify(clean));
  } catch {
    /* Sin almacenamiento (navegación privada). */
  }
  window.dispatchEvent(new Event(UPDATED_EVENT));
}

export function addUniversitySubject(slug: string) {
  const current = readUniversityMySubjects();
  if (!current.includes(slug)) writeUniversityMySubjects([...current, slug]);
}

export function removeUniversitySubject(slug: string) {
  const current = readUniversityMySubjects();
  if (current.includes(slug)) writeUniversityMySubjects(current.filter((item) => item !== slug));
}

export function toggleUniversitySubject(slug: string) {
  const current = readUniversityMySubjects();
  if (current.includes(slug)) removeUniversitySubject(slug);
  else addUniversitySubject(slug);
}

function getSnapshot(): string[] {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(UNIVERSITY_MY_SUBJECTS_KEY);
  } catch {
    return EMPTY;
  }
  if (raw !== lastRaw) {
    lastRaw = raw;
    lastParsed = readUniversityMySubjects();
  }
  return lastParsed;
}

function subscribe(listener: () => void) {
  window.addEventListener(UPDATED_EVENT, listener);
  window.addEventListener("storage", listener);
  return () => {
    window.removeEventListener(UPDATED_EVENT, listener);
    window.removeEventListener("storage", listener);
  };
}

/** Asignaturas guardadas en «Mis asignaturas» de illi university (seguro en SSR/hidratación). */
export function useUniversityMySubjects(): string[] {
  return useSyncExternalStore(subscribe, getSnapshot, () => EMPTY);
}

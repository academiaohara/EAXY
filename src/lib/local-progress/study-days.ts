import { readLocalProgress } from "@/lib/local-progress/storage";

/** Días en que el alumno estudió (AAAA-MM-DD, hora local), guardados en este navegador. */
export const STUDY_DAYS_STORAGE_KEY = "ohara-dias-estudio";
const MAX_DAYS = 400;

export function dayKey(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

function readLoggedDays(): string[] {
  try {
    const raw = window.localStorage.getItem(STUDY_DAYS_STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((value): value is string => typeof value === "string") : [];
  } catch {
    return [];
  }
}

/** Anota que hoy se ha estudiado. Se llama al guardar progreso de una lección. */
export function recordStudyDay(now: Date = new Date()): void {
  if (typeof window === "undefined") return;
  try {
    const days = readLoggedDays();
    const today = dayKey(now);
    if (days.includes(today)) return;
    const next = [...days, today].sort().slice(-MAX_DAYS);
    window.localStorage.setItem(STUDY_DAYS_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Sin almacenamiento disponible (modo privado estricto): no pasa nada.
  }
}

/**
 * Días de estudio: los anotados más los que se deducen de la última vez que se tocó
 * cada lección (sirve para quien ya estudiaba antes de existir el registro).
 */
export function readStudyDays(): Set<string> {
  if (typeof window === "undefined") return new Set();
  const days = new Set(readLoggedDays());
  const lessons = readLocalProgress().interactiveLessons ?? {};
  for (const state of Object.values(lessons)) {
    if (typeof state?.updatedAt === "number") {
      days.add(dayKey(new Date(state.updatedAt)));
    }
  }
  return days;
}

/** Días seguidos estudiando hasta hoy (si hoy aún no, cuenta desde ayer). */
export function computeStreak(days: Set<string>, now: Date = new Date()): number {
  const cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (!days.has(dayKey(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
  }
  let streak = 0;
  while (days.has(dayKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

/** Los siete días de la semana en curso (lunes a domingo) y si se estudió cada uno. */
export function currentWeek(days: Set<string>, now: Date = new Date()) {
  const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
  const todayKey = dayKey(now);
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + index);
    const key = dayKey(date);
    return { key, studied: days.has(key), isToday: key === todayKey, isFuture: key > todayKey };
  });
}

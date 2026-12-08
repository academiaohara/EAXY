import type { CourseLevelKey } from "@/lib/navigation/course-levels";
import type { SubjectKey } from "@/lib/navigation/subjects";

export type SearchEntryKind = "course" | "topic" | "lesson";

export type SearchEntry = {
  id: string;
  kind: SearchEntryKind;
  title: string;
  context: string;
  href: string;
  subject: SubjectKey;
  level: CourseLevelKey | null;
  /** Texto que también se busca pero no se muestra (resumen, lecciones del tema…). */
  extra?: string;
};

export type SearchResult = SearchEntry & { score: number };

/** Minúsculas y sin tildes, para que «ecuacion» encuentre «ecuación». */
export function normalizeSearchText(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

type PreparedEntry = SearchEntry & { nTitle: string; nContext: string; nExtra: string };

export function prepareSearchIndex(entries: SearchEntry[]): PreparedEntry[] {
  return entries.map((entry) => ({
    ...entry,
    nTitle: normalizeSearchText(entry.title),
    nContext: normalizeSearchText(entry.context),
    nExtra: normalizeSearchText(entry.extra ?? ""),
  }));
}

const KIND_BONUS: Record<SearchEntryKind, number> = { topic: 6, course: 4, lesson: 0 };

/**
 * Busca todas las palabras de la consulta. Puntúa más los aciertos en el título,
 * los temas y lo que es del curso del alumno.
 */
export function searchEntries(
  index: PreparedEntry[],
  query: string,
  preferred: { level?: CourseLevelKey | null } = {},
  limit = 20,
): SearchResult[] {
  const tokens = normalizeSearchText(query).split(" ").filter(Boolean);
  if (tokens.length === 0) {
    return [];
  }

  const results: SearchResult[] = [];
  for (const entry of index) {
    let score = 0;
    let matchedAll = true;
    for (const token of tokens) {
      if (entry.nTitle.startsWith(token)) score += 30;
      // Los tokens ya vienen normalizados (solo letras y cifras): basta con buscar « palabra».
      else if (entry.nTitle.includes(` ${token}`)) score += 22;
      else if (entry.nTitle.includes(token)) score += 14;
      else if (entry.nContext.includes(token)) score += 6;
      else if (entry.nExtra.includes(token)) score += 3;
      else {
        matchedAll = false;
        break;
      }
    }
    if (!matchedAll) continue;

    score += KIND_BONUS[entry.kind];
    if (preferred.level && entry.level === preferred.level) score += 12;
    // Títulos cortos que coinciden casi por completo suben.
    score += Math.max(0, 8 - Math.floor(entry.nTitle.length / 12));
    results.push({ ...entry, score });
  }

  return results.sort((a, b) => b.score - a.score).slice(0, limit);
}

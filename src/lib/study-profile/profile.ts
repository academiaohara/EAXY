import type { CourseLevelKey } from "@/lib/navigation/course-levels";
import type { SubjectKey } from "@/lib/navigation/subjects";

/** Cookie con el curso que el alumno ha elegido para su inicio personalizado. */
export const STUDY_PROFILE_COOKIE = "ohara-mi-curso";

export const STUDY_LEVELS: readonly { key: CourseLevelKey; label: string; stage: "ESO" | "Bachillerato" }[] = [
  { key: "1-eso", label: "1º ESO", stage: "ESO" },
  { key: "2-eso", label: "2º ESO", stage: "ESO" },
  { key: "3-eso", label: "3º ESO", stage: "ESO" },
  { key: "4-eso", label: "4º ESO", stage: "ESO" },
  { key: "1-bachillerato", label: "1º Bachillerato", stage: "Bachillerato" },
  { key: "2-bachillerato", label: "2º Bachillerato", stage: "Bachillerato" },
];

export type StudyProfile = {
  level: CourseLevelKey;
  /** Itinerario elegido por asignatura cuando el año tiene varios (slug del curso). */
  picks: Partial<Record<SubjectKey, string>>;
};

export function isStudyLevel(value: unknown): value is CourseLevelKey {
  return STUDY_LEVELS.some((level) => level.key === value);
}

export function studyLevelLabel(level: CourseLevelKey): string {
  return STUDY_LEVELS.find((entry) => entry.key === level)?.label ?? level;
}

export function parseStudyProfile(raw: string | null | undefined): StudyProfile | null {
  if (!raw) {
    return null;
  }
  try {
    const data = JSON.parse(decodeURIComponent(raw)) as Partial<StudyProfile>;
    if (!isStudyLevel(data.level)) {
      return null;
    }
    const picks: StudyProfile["picks"] = {};
    if (data.picks && typeof data.picks === "object") {
      for (const [subject, slug] of Object.entries(data.picks)) {
        if (typeof slug === "string" && /^[a-z0-9-]+$/.test(slug)) {
          picks[subject as SubjectKey] = slug;
        }
      }
    }
    return { level: data.level, picks };
  } catch {
    return null;
  }
}

export function serializeStudyProfile(profile: StudyProfile): string {
  return encodeURIComponent(JSON.stringify(profile));
}

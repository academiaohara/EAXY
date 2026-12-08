"use client";

import { useMemo, useSyncExternalStore } from "react";
import { FlameIcon } from "lucide-react";
import { computeStreak, currentWeek, readStudyDays } from "@/lib/local-progress/study-days";
import { cn } from "@/lib/utils";

const WEEKDAYS = ["L", "M", "X", "J", "V", "S", "D"];

function subscribe(notify: () => void) {
  window.addEventListener("eaxy-local-progress-updated", notify);
  window.addEventListener("storage", notify);
  return () => {
    window.removeEventListener("eaxy-local-progress-updated", notify);
    window.removeEventListener("storage", notify);
  };
}

// Texto estable (mismo valor ⇒ misma referencia) para useSyncExternalStore.
const snapshot = () => [...readStudyDays()].sort().join(",");
const serverSnapshot = () => "";

/** Racha de días y semana actual: información breve para animarse a seguir, sin premios. */
export function StudySignals() {
  const raw = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  const { streak, week } = useMemo(() => {
    const days = new Set(raw ? raw.split(",") : []);
    return { streak: computeStreak(days), week: currentWeek(days) };
  }, [raw]);
  const studiedThisWeek = week.filter((day) => day.studied).length;

  return (
    <div
      className="flex items-center gap-6 rounded-[1.25rem] border border-border bg-white px-5 py-3"
      data-testid="study-signals"
    >
      <div className="flex items-center gap-2.5">
        <span
          className={cn(
            "flex size-9 items-center justify-center rounded-xl",
            streak > 0 ? "bg-orange-50 text-orange-500" : "bg-paper text-ink-muted/60",
          )}
          aria-hidden
        >
          <FlameIcon className="size-4" />
        </span>
        <p className="text-sm text-ink-muted">
          {streak > 0 ? (
            <>
              <span className="font-brand text-xl font-medium text-ink">{streak}</span>{" "}
              {streak === 1 ? "día seguido" : "días seguidos"}
            </>
          ) : (
            "Estudia hoy para empezar una racha"
          )}
        </p>
      </div>

      <span className="h-8 w-px bg-border" aria-hidden />

      <div className="flex items-center gap-3">
        <ol className="flex gap-1.5" aria-label="Días estudiados esta semana">
          {week.map((day, index) => (
            <li
              key={day.key}
              className={cn(
                "flex size-7 items-center justify-center rounded-full text-[11px] font-semibold",
                day.studied
                  ? "bg-brand-gradient text-white"
                  : day.isFuture
                    ? "text-ink-muted/40"
                    : "bg-paper text-ink-muted",
                day.isToday && !day.studied && "ring-1 ring-indigo-brand/40",
              )}
              aria-label={`${WEEKDAYS[index]}: ${day.studied ? "estudiado" : "sin estudiar"}`}
            >
              {WEEKDAYS[index]}
            </li>
          ))}
        </ol>
        <p className="text-sm text-ink-muted">
          {studiedThisWeek} de 7 días esta semana
        </p>
      </div>
    </div>
  );
}

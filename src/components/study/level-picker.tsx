"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CheckIcon, ChevronDownIcon, CompassIcon } from "lucide-react";
import { useSaveStudyProfile } from "@/components/study/use-study-profile";
import type { CourseLevelKey } from "@/lib/navigation/course-levels";
import {
  STUDY_LEVELS,
  studyLevelLabel,
  type StudyProfile,
} from "@/lib/study-profile/profile";
import { cn } from "@/lib/utils";

type LevelGridProps = {
  current?: CourseLevelKey | null;
  onPick: (level: CourseLevelKey) => void;
  disabled?: boolean;
  size?: "lg" | "sm";
};

function LevelGrid({ current, onPick, disabled, size = "lg" }: LevelGridProps) {
  return (
    <div className={cn("grid gap-5", size === "lg" ? "md:grid-cols-[2fr_1fr]" : "")}>
      {(["ESO", "Bachillerato"] as const).map((stage) => (
        <div key={stage} className="space-y-2">
          <p className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-ink-muted">{stage}</p>
          <div
            className={cn(
              "grid gap-2",
              stage === "ESO" ? (size === "lg" ? "grid-cols-4" : "grid-cols-4") : "grid-cols-2",
            )}
          >
            {STUDY_LEVELS.filter((level) => level.stage === stage).map((level) => {
              const [number] = level.label.split(" ");
              const active = level.key === current;
              return (
                <button
                  key={level.key}
                  type="button"
                  disabled={disabled}
                  onClick={() => onPick(level.key)}
                  data-testid={`level-pick-${level.key}`}
                  aria-pressed={active}
                  className={cn(
                    "group flex flex-col items-center justify-center rounded-2xl border outline-none transition focus-visible:ring-2 focus-visible:ring-indigo-brand/40 disabled:opacity-60",
                    size === "lg" ? "h-24" : "h-16",
                    active
                      ? "border-transparent bg-ink text-white"
                      : "border-border bg-white text-ink hover:-translate-y-0.5 hover:border-indigo-brand/30 hover:shadow-[0_16px_30px_-22px_rgb(88_86_214/0.6)]",
                  )}
                >
                  <span
                    className={cn(
                      "font-brand font-medium leading-none",
                      size === "lg" ? "text-4xl" : "text-2xl",
                    )}
                  >
                    {number}
                  </span>
                  <span
                    className={cn(
                      "mt-1 text-[0.65rem] font-semibold uppercase tracking-[0.14em]",
                      active ? "text-white/60" : "text-ink-muted",
                    )}
                  >
                    {stage === "ESO" ? "ESO" : "Bach."}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

/** Primera visita: el alumno dice en qué curso está. */
export function LevelOnboarding() {
  const { save, pending } = useSaveStudyProfile();

  return (
    <section
      className="mx-auto w-full max-w-3xl rounded-[2rem] border border-border bg-white p-10 shadow-[0_30px_70px_-50px_rgb(18_26_61/0.5)]"
      data-testid="level-onboarding"
      aria-labelledby="level-onboarding-title"
    >
      <p className="text-[0.72rem] font-bold uppercase tracking-[0.2em] text-indigo-brand">
        Empecemos
      </p>
      <h1
        id="level-onboarding-title"
        className="mt-3 font-brand text-[2.5rem] font-medium leading-tight tracking-[-0.02em] text-ink"
      >
        ¿En qué curso estás?
      </h1>
      <p className="mt-3 max-w-xl text-ink-muted">
        Prepararemos tu inicio con las asignaturas de ese año. Podrás cambiarlo cuando quieras y
        abrir cualquier otro curso.
      </p>
      <div className="mt-8">
        <LevelGrid onPick={(level) => save({ level, picks: {} })} disabled={pending} />
      </div>
      <Link
        href="/aprender/explorar"
        className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-ink-muted transition hover:text-indigo-brand"
      >
        <CompassIcon className="size-4" aria-hidden />
        Prefiero explorar todos los cursos
      </Link>
    </section>
  );
}

/** Botón «2º Bachillerato ▾» que abre el selector para cambiar de curso. */
export function LevelSwitcher({ profile }: { profile: StudyProfile }) {
  const { save, pending } = useSaveStudyProfile();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        data-testid="level-switcher"
        className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-2 text-sm font-semibold text-ink shadow-sm outline-none transition hover:border-indigo-brand/30 focus-visible:ring-2 focus-visible:ring-indigo-brand/40"
      >
        {studyLevelLabel(profile.level)}
        <ChevronDownIcon
          className={cn("size-4 text-ink-muted transition", open && "rotate-180")}
          aria-hidden
        />
      </button>
      {open ? (
        <div className="absolute right-0 top-full z-20 mt-2 w-[26rem] rounded-2xl border border-border bg-white p-5 shadow-[0_30px_60px_-30px_rgb(18_26_61/0.45)]">
          <p className="mb-4 flex items-center gap-2 text-sm font-semibold text-ink">
            <CheckIcon className="size-4 text-indigo-brand" aria-hidden />
            Cambia tu curso
          </p>
          <LevelGrid
            size="sm"
            current={profile.level}
            disabled={pending}
            onPick={(level) => {
              save({ level, picks: level === profile.level ? profile.picks : {} });
              setOpen(false);
            }}
          />
        </div>
      ) : null}
    </div>
  );
}

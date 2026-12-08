"use client";

import Link from "next/link";
import { useMemo } from "react";
import { CheckIcon, RotateCcwIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  getLessonProgressStatus,
  type LessonProgressStatus,
} from "@/lib/curriculum/course-progress";
import { resolveInteractiveLessonHref, resolveLessonHref } from "@/lib/curriculum/lesson-meta";
import {
  readPersistedInteractiveLesson,
  shouldOfferInteractiveLessonResume,
  summarizeInteractiveLessonProgress,
} from "@/lib/local-progress/interactive-lesson-state";
import { useLocalProgress } from "@/lib/local-progress/use-local-progress";
import { cn } from "@/lib/utils";
import type { LessonSummary } from "@/lib/curriculum/types";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";

const STATUS_TAG_LABELS: Record<LessonProgressStatus, string> = {
  completed: "Completada",
  incomplete: "Incompleta",
  started: "En curso",
  available: "Sin empezar",
};

type LessonPathNodeProps = {
  lesson: LessonSummary;
  position: number;
  isLast: boolean;
  isNextTarget: boolean;
};

function lessonStepsMeta(lesson: LessonSummary): string {
  if (lesson.interactiveSlug && notebookTopicForLesson(lesson.interactiveSlug)) {
    return "Cuaderno interactivo";
  }
  if (lesson.kind === "interactive") {
    return lesson.stepCount ? `${lesson.stepCount} pasos guiados` : "Lección guiada";
  }
  return `${lesson.exerciseCount} ${lesson.exerciseCount === 1 ? "ejercicio" : "ejercicios"}`;
}

export function LessonPathNode({ lesson, position, isLast, isNextTarget }: LessonPathNodeProps) {
  const localStore = useLocalProgress();

  const catalogStatus = getLessonProgressStatus(lesson);
  const isInteractive = lesson.kind === "interactive";
  const interactiveSlug = lesson.interactiveSlug;
  // Las lecciones en formato libreta no usan los pasos de la versión antigua.
  const stepCount =
    interactiveSlug && notebookTopicForLesson(interactiveSlug)
      ? 0
      : (lesson.stepCount ?? 0);

  const interactiveProgress = useMemo(() => {
    if (!isInteractive || !interactiveSlug || stepCount <= 0) {
      return null;
    }
    const saved = readPersistedInteractiveLesson(interactiveSlug, stepCount);
    return {
      saved,
      summary: summarizeInteractiveLessonProgress(saved, stepCount),
      offersResume: shouldOfferInteractiveLessonResume(saved, stepCount),
    };
  }, [interactiveSlug, isInteractive, localStore, stepCount]);

  const status =
    catalogStatus === "available" && interactiveProgress?.offersResume
      ? "started"
      : catalogStatus;

  const isInProgress = status === "started" || status === "incomplete";
  const isCurrent = isInProgress || (isNextTarget && status !== "completed");
  const isCompleted = status === "completed";
  const connectorBrand = isCompleted;

  const continueHref =
    isInteractive && interactiveSlug
      ? resolveInteractiveLessonHref(interactiveSlug, "continue")
      : resolveLessonHref(lesson.id);

  const restartHref =
    isInteractive && interactiveSlug
      ? resolveInteractiveLessonHref(interactiveSlug, "restart")
      : null;

  const showStepTrack =
    isInteractive &&
    stepCount > 0 &&
    interactiveProgress &&
    (isInProgress || interactiveProgress.offersResume);

  const primaryLabel = (() => {
    if (isInteractive && interactiveProgress?.offersResume) {
      return isCompleted || interactiveProgress.summary.finished ? "Ver la lección" : "Continuar";
    }
    if (isCompleted) {
      return "Repasar";
    }
    return "Empezar";
  })();

  const metaDetail = (() => {
    if (showStepTrack && interactiveProgress) {
      const { summary } = interactiveProgress;
      const currentStep = Math.min(summary.furthestStepIndex + 1, summary.stepCount);
      return `Paso ${currentStep} de ${summary.stepCount}`;
    }
    return lessonStepsMeta(lesson);
  })();

  const title = lesson.title.replace(/^\d+\.\s*/, "");

  return (
    <li
      className={cn(
        "relative grid grid-cols-[2.75rem_minmax(0,1fr)] items-start gap-4 pb-3.5 sm:grid-cols-[3rem_minmax(0,1fr)]",
        isCurrent && !isCompleted && "z-[1]",
      )}
    >
      {!isLast ? (
        <span
          className={cn(
            "pointer-events-none absolute left-[1.375rem] top-11 z-0 w-0.5 -translate-x-1/2 sm:left-6 sm:top-12",
            connectorBrand ? "bottom-0 bg-gradient-to-b from-indigo-brand to-sky" : "h-[calc(100%-0.5rem)] bg-border",
          )}
          aria-hidden
        />
      ) : null}

      <div
        className={cn(
          "relative z-[1] flex size-11 items-center justify-center rounded-full border-2 font-brand text-lg font-medium tabular-nums sm:size-12",
          isCompleted && "border-transparent bg-indigo-brand text-white",
          !isCompleted &&
            isCurrent &&
            "border-transparent bg-brand-gradient text-white shadow-[0_0_0_6px_rgba(88,86,214,0.14)]",
          !isCompleted && !isCurrent && "border-border bg-white text-ink-muted",
        )}
        aria-hidden
      >
        {isCompleted ? <CheckIcon className="size-5" strokeWidth={3} /> : position}
      </div>

      <div
        className={cn(
          "relative z-[1] flex min-w-0 items-center gap-4 rounded-2xl border bg-white px-5 py-4 transition",
          isCompleted && "border-border",
          !isCompleted &&
            isCurrent &&
            "border-indigo-brand/35 shadow-[0_18px_40px_-26px_rgba(88,86,214,0.6)] ring-1 ring-indigo-brand/10",
          !isCompleted && !isCurrent && "border-border hover:border-indigo-brand/25",
        )}
        data-testid={`lesson-link-${lesson.id}`}
      >
        <div className="min-w-0 flex-1">
          <p
            className={cn(
              "text-base font-semibold leading-snug",
              isCompleted ? "text-ink/70" : "text-ink",
            )}
          >
            {title}
          </p>
          <div
            className={cn(
              "mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px]",
              "text-ink-muted",
            )}
          >
            <span
              className={cn(
                "inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold",
                isCompleted && "bg-emerald-50 text-emerald-700",
                !isCompleted && isCurrent && "bg-cobalt-tint text-indigo-brand",
                !isCompleted && !isCurrent && "bg-paper text-ink-muted",
              )}
            >
              {STATUS_TAG_LABELS[status]}
            </span>
            <span>{metaDetail}</span>
          </div>

          {showStepTrack ? (
            <div
              className="mt-2.5 flex max-w-[16.25rem] gap-0.5"
              aria-hidden
              data-testid={`lesson-step-track-${lesson.id}`}
            >
              {Array.from({ length: stepCount }, (_, index) => {
                const { completedStepCount, furthestStepIndex } = interactiveProgress!.summary;
                const filled =
                  index < completedStepCount ||
                  (completedStepCount === 0 && index <= furthestStepIndex) ||
                  (index === completedStepCount && index <= furthestStepIndex);
                return (
                  <span
                    key={index}
                    className={cn(
                      "h-1 flex-1 rounded-full",
                      filled ? "bg-indigo-brand" : "bg-cobalt-tint",
                    )}
                  />
                );
              })}
            </div>
          ) : null}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <Button
            nativeButton={false}
            variant={isCurrent && !isCompleted ? "brand" : "outline"}
            size="sm"
            className="h-9 rounded-full px-4 font-semibold"
            render={<Link href={continueHref} data-testid={`lesson-link-continue-${lesson.id}`} />}
          >
            {primaryLabel}
          </Button>

          {restartHref ? (
            <Button
              nativeButton={false}
              variant="ghost"
              size="icon-sm"
              className={cn(
                "size-9 rounded-full text-ink-muted hover:bg-paper hover:text-ink",
              )}
              render={
                <Link
                  href={restartHref}
                  aria-label={`Reiniciar: ${title}`}
                  title="Reiniciar"
                  data-testid={`lesson-link-restart-${lesson.id}`}
                />
              }
            >
              <RotateCcwIcon className="size-5" aria-hidden />
            </Button>
          ) : null}
        </div>
      </div>
    </li>
  );
}

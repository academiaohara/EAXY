"use client";

import { useMemo } from "react";
import {
  useRegisterLessonStepControl,
  type LessonContinueMeta,
} from "@/components/lesson/LessonStepControlContext";
import { AnimLienzo } from "@/components/lesson/slide/AnimLienzo";
import { SlideBlockView } from "@/components/lesson/slide/SlideBlocks";
import { SlideRegions } from "@/components/lesson/slide/SlideRegions";
import { StageViewport } from "@/components/lesson/stage/StageViewport";
import { resolveSlideComposition } from "@/lib/lesson/slide-layout";
import type { LessonStageTheme, SlideArrange, SlideStep } from "@/lib/lesson/types";
import { cn } from "@/lib/utils";

type SlideStepViewProps = {
  step: SlideStep;
  theme: LessonStageTheme;
  onContinue: (meta?: LessonContinueMeta) => void;
  /** Colocación por defecto de la lección (`lesson.stage.slideArrange`); el paso puede cambiarla. */
  lessonArrange?: SlideArrange;
};

/**
 * Diapositiva de teoría. Clásica: columna de bloques de texto + elemento visual (animación o figura). Compuesta:
 * regiones (`step.regions`) en orden de lectura. Se puede continuar siempre: la animación es una ayuda, no un peaje.
 */
export function SlideStepView({ step, theme, onContinue, lessonArrange }: SlideStepViewProps) {
  const control = useMemo(
    () => ({
      label: "Continuar",
      onClick: () => onContinue({ completed: true }),
      testId: "lesson-continue-button",
    }),
    [onContinue],
  );
  useRegisterLessonStepControl(control);

  const composition = resolveSlideComposition(step, lessonArrange);

  // Diapositiva compuesta: las regiones van una debajo de otra en el escenario, con scroll si no caben.
  if (composition.mode === "regions") {
    return (
      <StageViewport
        theme={theme}
        className="min-h-0 flex-1"
        stage={
          <div
            className="lesson-slide flex min-h-0 w-full flex-col gap-6 overflow-y-auto pb-4 pr-1"
            data-testid="lesson-slide"
            data-arrange="regions"
          >
            <SlideRegions regions={composition.regions} />
          </div>
        }
      />
    );
  }

  const arrange = composition.arrange;

  // Mesa de dibujo sola: ocupa todo el escenario, sin scroll (los textos van en sus pasos).
  if (step.visual?.kind === "bench" && step.blocks.length === 0) {
    return (
      <StageViewport
        theme={theme}
        className="min-h-0 flex-1"
        stage={
          <div className="lesson-slide min-h-0 flex-1 pb-2" data-testid="lesson-slide" data-arrange="bench">
            <SlideBlockView block={step.visual} />
          </div>
        }
      />
    );
  }

  // Animación sola: lienzo grande con la explicación a la derecha, que cambia con cada paso (como la mesa de dibujo).
  if (step.visual?.kind === "anim" && step.blocks.length === 0) {
    return (
      <StageViewport
        theme={theme}
        className="min-h-0 flex-1"
        stage={
          <div className="lesson-slide min-h-0 flex-1 pb-2" data-testid="lesson-slide" data-arrange="lienzo">
            <AnimLienzo block={step.visual} titulo={step.title} />
          </div>
        }
      />
    );
  }

  const text = (
    <div
      className={cn(
        "min-w-0 gap-4",
        arrange === "text-top" ? "grid lg:grid-cols-2 lg:items-start" : "flex flex-col",
      )}
      data-testid="lesson-slide-text"
    >
      {step.blocks.map((block, i) => (
        <SlideBlockView key={i} block={block} />
      ))}
    </div>
  );
  const visual = step.visual ? (
    <div className="flex min-w-0 flex-col justify-start" data-testid="lesson-slide-visual">
      <SlideBlockView block={step.visual} />
    </div>
  ) : null;

  return (
    <StageViewport
      theme={theme}
      className="min-h-0 flex-1"
      stage={
        <div
          className={cn(
            "lesson-slide grid min-h-0 w-full gap-6 overflow-y-auto pb-4 pr-1",
            arrange === "split" && visual && "lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-start lg:gap-8",
            arrange === "visual-left" && visual && "lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-start lg:gap-8",
            (arrange === "visual-top" || arrange === "text-top") && "grid-cols-1",
          )}
          data-testid="lesson-slide"
          data-arrange={arrange}
        >
          {arrange === "visual-top" || arrange === "visual-left" ? (
            <>
              {visual}
              {text}
            </>
          ) : (
            <>
              {text}
              {visual}
            </>
          )}
        </div>
      }
    />
  );
}

"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  MessageCircleIcon,
  SkipForwardIcon,
  LogOutIcon,
  MaximizeIcon,
  MinimizeIcon,
  RotateCcwIcon,
} from "lucide-react";
import {
  LessonSlidesSidebar,
  resolveSlideDotVariant,
  type LessonSlideNavItem,
} from "@/components/lesson/lesson-slides-sidebar";
import { MathRenderer } from "@/components/lesson/MathRenderer";
import { formatLessonStepTitle } from "@/lib/lesson/presenter-title";
import { furthestVisitedStepIndex } from "@/lib/local-progress/interactive-lesson-state";
import { LessonFeedbackActions } from "@/components/lesson/LessonFeedbackActions";
import type { LessonStepControl, LessonPresenterNavigation } from "@/components/lesson/LessonStepControlContext";
import type { FeedbackStatus } from "@/lib/lesson/types";
import { cn } from "@/lib/utils";

export type LessonPresenterChromeProps = {
  closeHref: string;
  stepTitle: React.ReactNode;
  steps: LessonSlideNavItem[];
  currentStepIndex: number;
  completedSteps: boolean[];
  visitedSteps: boolean[];
  onGoToStep: (index: number) => void;
  canBack: boolean;
  onBack: () => void;
  onSkip?: () => void;
  control: LessonStepControl | null;
  footerCenter: React.ReactNode | null;
  presenterNav: LessonPresenterNavigation | null;
  feedback: FeedbackStatus | null;
  isLastStep: boolean;
  onNext: () => void;
  onReset?: () => void;
  onHelp?: () => void;
  stepHelpAvailable: boolean;
  onOpenHelp: () => void;
  meta?: React.ReactNode;
  /**
   * `libreta`: marco claro de las lecciones nuevas de Matemáticas (cabecera con volver y título centrado,
   * hoja blanca y paginación con puntos abajo). Por defecto, la pizarra oscura.
   */
  look?: LessonFrameLook;
  /** Título de la lección (cabecera del marco `libreta`). */
  lessonTitle?: string;
  /** Texto del enlace de volver (marco `libreta`), p. ej. el tema. */
  backLabel?: string;
  /** Ejercicio suelto: sin barra de pasos (la ayuda del tutor va en la cabecera) y, al terminar, «Repetir» y «Volver a los ejercicios» en claro. */
  standalone?: boolean;
};

export type LessonFrameLook = "board" | "libreta";

/** Pantalla completa del navegador para presentar la lección (tecla F o botón). */
function useFullscreenToggle() {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const sync = () => setActive(document.fullscreenElement != null);
    document.addEventListener("fullscreenchange", sync);
    return () => document.removeEventListener("fullscreenchange", sync);
  }, []);

  const toggle = useCallback(() => {
    if (document.fullscreenElement) {
      void document.exitFullscreen?.();
    } else {
      void document.documentElement.requestFullscreen?.().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== "f" || e.ctrlKey || e.metaKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || /^(input|textarea|select)$/i.test(t.tagName))) return;
      toggle();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggle]);

  return { active, toggle };
}

function PresenterCircleButton({
  label,
  onClick,
  disabled,
  testId,
  children,
  active,
}: {
  label: string;
  onClick?: () => void;
  disabled?: boolean;
  testId?: string;
  children: React.ReactNode;
  active?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      data-testid={testId}
      onClick={onClick}
      className={cn(
        "pointer-events-auto inline-flex size-11 items-center justify-center rounded-full border border-[color:var(--stage-border,#475569)] bg-[color:var(--stage-surface,#1a2332)]/90 text-[color:var(--stage-muted,#94a3b8)] shadow-sm backdrop-blur-sm transition hover:border-cobalt/45 hover:text-[color:var(--stage-ink,#e8edf5)] disabled:opacity-35",
        active && "border-cobalt/60 text-[color:var(--stage-ink,#e8edf5)] ring-1 ring-cobalt/30",
      )}
    >
      {children}
    </button>
  );
}

export function useLessonPresenterChrome(props: LessonPresenterChromeProps) {
  const {
    closeHref,
    stepTitle,
    steps,
    currentStepIndex,
    completedSteps,
    visitedSteps,
    onGoToStep,
    canBack,
    onBack,
    onSkip,
    control,
    footerCenter,
    presenterNav,
    feedback,
    isLastStep,
    onNext,
    onReset,
    onHelp,
    stepHelpAvailable,
    onOpenHelp,
    meta,
    look = "board",
    lessonTitle,
    backLabel,
    standalone = false,
  } = props;

  const maxReached = furthestVisitedStepIndex(visitedSteps);

  const hasAnimation = Boolean(footerCenter);
  const animationAdvance = presenterNav?.onAdvance;
  const animationRetreat = presenterNav?.onRetreat;

  /** Flechas del rail = diapositiva (Continuar / Comprobar). Las fases van en el centro o con teclado. */
  const handleForward = useCallback(() => {
    if (feedback) {
      onNext();
      return;
    }
    if (control && !control.disabled) {
      control.onClick();
    }
  }, [control, feedback, onNext]);

  const handleBack = useCallback(() => {
    if (control?.onBack) {
      control.onBack();
      return;
    }
    if (canBack) {
      onBack();
    }
  }, [canBack, control, onBack]);

  useEffect(() => {
    if (feedback || !hasAnimation) {
      return;
    }
    const onKey = (event: KeyboardEvent) => {
      const target = event.target;
      if (
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT")
      ) {
        return;
      }
      if (event.key === "ArrowRight") {
        if (animationAdvance && presenterNav?.canAdvance !== false) {
          event.preventDefault();
          animationAdvance();
        }
        return;
      }
      if (event.key === "ArrowLeft") {
        if (animationRetreat && presenterNav?.canRetreat !== false) {
          event.preventDefault();
          animationRetreat();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [
    animationAdvance,
    animationRetreat,
    feedback,
    hasAnimation,
    presenterNav?.canAdvance,
    presenterNav?.canRetreat,
  ]);

  const forwardDisabled =
    feedback !== null ? false : !control || control.disabled;

  const fullscreen = useFullscreenToggle();

  const backDisabled = !canBack && !control?.onBack;

  if (look === "libreta") {
    return libretaChrome({
      standalone,
      closeHref,
      backLabel,
      lessonTitle,
      stepTitle,
      steps,
      currentStepIndex,
      maxReached,
      visitedSteps,
      completedSteps,
      onGoToStep,
      hasAnimation,
      footerCenter,
      feedback,
      isLastStep,
      onNext,
      onReset,
      onHelp,
      stepHelpAvailable,
      onOpenHelp,
      onSkip,
      meta,
      fullscreen,
      backDisabled,
      forwardDisabled: Boolean(forwardDisabled),
      forwardLabel: control?.label ?? "Continuar",
      onForward: handleForward,
      onBackClick: handleBack,
    });
  }

  const header = (
    <header className="relative z-50 flex shrink-0 items-start justify-between gap-4 px-4 pb-4 pt-5 sm:px-6 sm:pb-4 sm:pt-5">
      <div
        className="lesson-step-title min-w-0 flex-1 font-heading text-[color:var(--stage-ink,#e8edf5)]"
        data-testid="lesson-step-title"
      >
        {stepTitle}
      </div>
      <div className="flex shrink-0 items-center gap-2">
        {meta ? <div>{meta}</div> : null}
        <button
          type="button"
          onClick={fullscreen.toggle}
          aria-label={fullscreen.active ? "Salir de pantalla completa" : "Pantalla completa (F)"}
          data-testid="lesson-fullscreen-toggle"
          className="inline-flex size-11 items-center justify-center rounded-full border border-[color:var(--stage-border,#475569)] bg-[color:var(--stage-surface,#1a2332)]/90 text-[color:var(--stage-muted,#94a3b8)] shadow-sm backdrop-blur-sm transition hover:border-cobalt/45 hover:text-[color:var(--stage-ink,#e8edf5)]"
        >
          {fullscreen.active ? <MinimizeIcon className="size-5" aria-hidden /> : <MaximizeIcon className="size-5" aria-hidden />}
        </button>
        <Link
          href={closeHref}
          aria-label="Salir de la lección"
          data-testid="lesson-exit-link"
          className="inline-flex size-11 items-center justify-center rounded-full border border-[color:var(--stage-border,#475569)] bg-[color:var(--stage-surface,#1a2332)]/90 text-[color:var(--stage-muted,#94a3b8)] shadow-sm backdrop-blur-sm transition hover:border-cobalt/45 hover:text-[color:var(--stage-ink,#e8edf5)]"
        >
          <LogOutIcon className="size-5" aria-hidden />
        </Link>
      </div>
    </header>
  );

  const overlays = (
    <>
      {hasAnimation && footerCenter ? (
        <div
          className="pointer-events-none absolute inset-x-0 bottom-5 z-[60] flex justify-center px-4"
          data-testid="lesson-presenter-center"
        >
          <div className="pointer-events-auto flex items-center gap-2 rounded-full border border-[color:var(--stage-border,#334155)] bg-[#121a26]/92 px-3 py-2 shadow-lg backdrop-blur-md">
            {footerCenter}
          </div>
        </div>
      ) : null}

      {feedback ? (
        <div
          className="pointer-events-none absolute inset-x-0 bottom-5 z-[60] flex justify-center px-4"
          data-testid="lesson-feedback-footer"
        >
          <div className="pointer-events-auto max-w-3xl">
            <LessonFeedbackActions
              status={feedback}
              isLastStep={isLastStep}
              onNext={onNext}
              onReset={onReset}
              onHelp={onHelp}
            />
          </div>
        </div>
      ) : null}

      <div
        className="pointer-events-none absolute bottom-4 right-4 z-[60] flex items-center gap-2 sm:bottom-5 sm:right-5 sm:gap-2.5"
        data-testid="lesson-presenter-rail"
      >
        <PresenterCircleButton
          label="Diapositiva anterior"
          disabled={backDisabled}
          testId="lesson-presenter-back"
          onClick={handleBack}
        >
          <ChevronLeftIcon className="size-5" aria-hidden />
        </PresenterCircleButton>
        <PresenterCircleButton
          label={control?.label ?? "Continuar"}
          disabled={forwardDisabled}
          testId="lesson-presenter-forward"
          onClick={handleForward}
        >
          <ChevronRightIcon className="size-5" aria-hidden />
        </PresenterCircleButton>
        {stepHelpAvailable ? (
          <PresenterCircleButton label="Pedir ayuda al tutor" testId="lesson-presenter-help" onClick={onOpenHelp}>
            <MessageCircleIcon className="size-5" aria-hidden />
          </PresenterCircleButton>
        ) : null}
        {onSkip ? (
          <PresenterCircleButton
            label="Saltar paso"
            testId="lesson-skip-button"
            onClick={onSkip}
          >
            <SkipForwardIcon className="size-5" aria-hidden />
          </PresenterCircleButton>
        ) : null}
      </div>

      <LessonSlidesSidebar
        slides={steps}
        current={currentStepIndex}
        maxReached={maxReached}
        visitedSteps={visitedSteps}
        completedSteps={completedSteps}
        onSelect={onGoToStep}
      />
    </>
  );

  return { header, overlays, footer: null as React.ReactNode };
}

/** Marco claro tipo libreta (mismo lenguaje que `lesson/notebook`); la hoja blanca la pinta `LessonFrame`. */
function libretaChrome({
  closeHref,
  backLabel,
  lessonTitle,
  stepTitle,
  steps,
  currentStepIndex,
  maxReached,
  visitedSteps,
  completedSteps,
  onGoToStep,
  hasAnimation,
  footerCenter,
  feedback,
  isLastStep,
  onNext,
  onReset,
  onHelp,
  stepHelpAvailable,
  onOpenHelp,
  onSkip,
  meta,
  fullscreen,
  backDisabled,
  forwardDisabled,
  forwardLabel,
  onForward,
  onBackClick,
  standalone,
}: {
  standalone: boolean;
  closeHref: string;
  backLabel?: string;
  lessonTitle?: string;
  stepTitle: React.ReactNode;
  steps: LessonSlideNavItem[];
  currentStepIndex: number;
  maxReached: number;
  visitedSteps: boolean[];
  completedSteps: boolean[];
  onGoToStep: (index: number) => void;
  hasAnimation: boolean;
  footerCenter: React.ReactNode | null;
  feedback: FeedbackStatus | null;
  isLastStep: boolean;
  onNext: () => void;
  onReset?: () => void;
  onHelp?: () => void;
  stepHelpAvailable: boolean;
  onOpenHelp: () => void;
  onSkip?: () => void;
  meta?: React.ReactNode;
  fullscreen: { active: boolean; toggle: () => void };
  backDisabled: boolean;
  forwardDisabled: boolean;
  forwardLabel: string;
  onForward: () => void;
  onBackClick: () => void;
}) {
  const header = (
    <header className="lesson-libreta-bar" data-testid="lesson-libreta-bar">
      <Link href={closeHref} className="lesson-libreta-back" data-testid="lesson-exit-link" aria-label="Salir de la lección">
        <ArrowLeftIcon className="size-4" aria-hidden />
        <span>{backLabel ?? "Volver"}</span>
      </Link>
      <h2 className="lesson-libreta-title">{lessonTitle ?? stepTitle}</h2>
      <div className="lesson-libreta-actions">
        {meta ? <div>{meta}</div> : null}
        {standalone && stepHelpAvailable ? (
          // Sin barra de pasos, la ayuda del tutor se pide desde la cabecera.
          <button type="button" onClick={onOpenHelp} data-testid="lesson-presenter-help" className="lesson-libreta-ghost">
            <MessageCircleIcon className="size-3.5" aria-hidden />
            Pregunta al tutor
          </button>
        ) : null}
        <button
          type="button"
          onClick={fullscreen.toggle}
          aria-label={fullscreen.active ? "Salir de pantalla completa" : "Pantalla completa (F)"}
          data-testid="lesson-fullscreen-toggle"
          className="lesson-libreta-ghost"
        >
          {fullscreen.active ? <MinimizeIcon className="size-3.5" aria-hidden /> : <MaximizeIcon className="size-3.5" aria-hidden />}
          {fullscreen.active ? "Salir" : "Pantalla completa"}
        </button>
      </div>
    </header>
  );

  // Dentro de la hoja: controles de la animación o el aviso de Comprobar, abajo y centrados.
  const overlays = (
    <>
      {hasAnimation && footerCenter ? (
        <div className="lesson-libreta-sheet-dock" data-testid="lesson-presenter-center">
          <div className="lesson-libreta-pill">{footerCenter}</div>
        </div>
      ) : null}
      {feedback && standalone ? (
        <div className="lesson-libreta-sheet-dock" data-testid="lesson-feedback-footer">
          <div className="lesson-libreta-pill">
            {onReset ? (
              <button type="button" className="lesson-libreta-nav" onClick={onReset} data-testid="lesson-step-reset">
                <RotateCcwIcon className="size-4" aria-hidden />
                <span>Repetir</span>
              </button>
            ) : null}
            <button
              type="button"
              className="lesson-libreta-nav lesson-libreta-next"
              onClick={onNext}
              data-testid="lesson-next-button"
            >
              <span>Volver a los ejercicios</span>
              <ArrowRightIcon className="size-4" aria-hidden />
            </button>
          </div>
        </div>
      ) : feedback ? (
        <div className="lesson-libreta-sheet-dock" data-testid="lesson-feedback-footer">
          <div className="max-w-3xl">
            <LessonFeedbackActions
              status={feedback}
              isLastStep={isLastStep}
              onNext={onNext}
              onReset={onReset}
              onHelp={onHelp}
            />
          </div>
        </div>
      ) : null}
    </>
  );

  // El ejercicio suelto es un solo paso: no lleva barra de pasos (ni tutor, ni saltar).
  const footer = standalone ? null : (
    <nav className="lesson-libreta-pagination" aria-label="Pasos de la lección" data-testid="lesson-presenter-rail">
      <button
        type="button"
        className="lesson-libreta-nav"
        aria-label="Diapositiva anterior"
        data-testid="lesson-presenter-back"
        disabled={backDisabled}
        onClick={onBackClick}
      >
        <ArrowLeftIcon className="size-4" aria-hidden />
        <span>Anterior</span>
      </button>
      <div className="lesson-libreta-progress">
        <ol className="lesson-libreta-dots" data-testid="lesson-slides-sidebar">
          {steps.map((step, index) => {
            const variant = resolveSlideDotVariant(index, currentStepIndex, maxReached, visitedSteps, completedSteps);
            const locked = variant === "pending-locked";
            return (
              <li key={step.id}>
                <button
                  type="button"
                  className="lesson-libreta-dot"
                  data-testid={`lesson-slide-thumb-${index + 1}`}
                  aria-label={`${index + 1}. ${step.title}${variant === "done" ? " (conseguido)" : ""}`}
                  title={`${index + 1}. ${step.title}`}
                  aria-current={index === currentStepIndex ? "step" : undefined}
                  data-visited={visitedSteps[index] || undefined}
                  data-done={variant === "done" || undefined}
                  disabled={locked}
                  onClick={() => {
                    if (!locked && index !== currentStepIndex) onGoToStep(index);
                  }}
                >
                  {variant === "done" ? <CheckIcon className="size-2.5" strokeWidth={3.5} aria-hidden /> : null}
                </button>
              </li>
            );
          })}
        </ol>
        <p className="lesson-libreta-progress-label" data-testid="lesson-step-title">
          <span>
            {currentStepIndex + 1} de {steps.length}
          </span>
          <MathRenderer text={formatLessonStepTitle(steps[currentStepIndex]?.title ?? "")} />
        </p>
      </div>
      <div className="lesson-libreta-next-group">
        <button
          type="button"
          className="lesson-libreta-nav lesson-libreta-next"
          aria-label={forwardLabel}
          data-testid="lesson-presenter-forward"
          disabled={forwardDisabled}
          onClick={onForward}
        >
          <span>{forwardLabel === "Continuar" ? "Siguiente" : forwardLabel}</span>
          <ArrowRightIcon className="size-4" aria-hidden />
        </button>
        {stepHelpAvailable ? (
          <button
            type="button"
            className="lesson-libreta-round"
            aria-label="Pedir ayuda al tutor"
            title="Pedir ayuda al tutor"
            data-testid="lesson-presenter-help"
            onClick={onOpenHelp}
          >
            <MessageCircleIcon className="size-4" aria-hidden />
          </button>
        ) : null}
        {onSkip ? (
          <button
            type="button"
            className="lesson-libreta-round"
            aria-label="Saltar paso"
            title="Saltar paso"
            data-testid="lesson-skip-button"
            onClick={onSkip}
          >
            <SkipForwardIcon className="size-4" aria-hidden />
          </button>
        ) : null}
      </div>
    </nav>
  );

  return { header, overlays, footer };
}

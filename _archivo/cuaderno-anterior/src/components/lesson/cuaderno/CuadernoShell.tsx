"use client";

import type { ReactNode } from "react";
import { ChevronLeftIcon, ChevronRightIcon, PauseIcon, PlayIcon, RotateCcwIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/** Tonos de tinta nativa sobre el papel cuadriculado del cuaderno. */
export type TintaTone = "main" | "muted" | "blue" | "green" | "amber" | "red" | "purple";

export const TINTA_TEXTO: Record<TintaTone, string> = {
  main: "text-[#1b2433]",
  muted: "text-[#526077]",
  blue: "text-[#1d5bbf]",
  green: "text-[#167a3f]",
  amber: "text-[#b45309]",
  red: "text-[#c53030]",
  purple: "text-[#6d28d9]",
};

export const CUADERNO_ROTULO = "text-xs font-bold uppercase tracking-[0.14em]";

export const CUADERNO_BTN =
  "inline-flex items-center gap-1 rounded-lg border border-[color:var(--stage-border,#3d4f66)] px-3 py-1.5 text-sm font-semibold text-[color:var(--stage-ink,#fff)] transition-colors hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-35";

export type CuadernoNavProps = {
  paso: number;
  total: number;
  onIr: (index: number) => void;
  testIdPrefix?: string;
};

export type CuadernoReproProps = {
  activo: boolean;
  onAlternar: () => void;
  onRepetir: () => void;
};

type CuadernoShellProps = {
  /** Identificador del paso en el DOM. */
  testId: string;
  /** Atributos `data-*` extra sobre el `<section>` raíz. */
  dataAttrs?: Record<string, string | number | undefined>;
  /** Contenido que va escrito o dibujado sobre la hoja cuadriculada (tinta nativa). */
  hoja: ReactNode;
  /** Encabezado opcional fijo en la parte superior de la hoja (p. ej. rótulo + enunciado). */
  cabeceraHoja?: ReactNode;
  /** Clases extra para el contenedor interior de la hoja. */
  hojaClassName?: string;
  /** `data-testid` de la hoja. */
  hojaTestId?: string;
  /** Insignia «Tu turno» en la columna derecha (solo en ejercicios activos). */
  turno?: string | null;
  /** Contenido principal de la columna derecha (consigna, explicación, opciones, controles). */
  lado: ReactNode;
  /** Controles de reproducción de animación (Pausar / Repetir), si procede. */
  repro?: CuadernoReproProps | null;
  /** Navegación Anterior / Paso X de Y / Siguiente, siempre fija al pie de la columna derecha. */
  nav?: CuadernoNavProps | null;
};

/**
 * Marco común del Cuaderno de Matemáticas (equivalente a `BenchShell` en Dibujo Técnico):
 * - Izquierda: hoja cuadriculada con tinta nativa real (sin `filter: invert`, sin `zoom`, sin scroll).
 * - Derecha: guía, explicación o controles del alumno, con la navegación siempre anclada abajo.
 */
export function CuadernoShell({
  testId,
  dataAttrs,
  hoja,
  cabeceraHoja,
  hojaClassName,
  hojaTestId = "practica-hoja",
  turno,
  lado,
  repro,
  nav,
}: CuadernoShellProps) {
  const prefix = nav?.testIdPrefix ?? "cuaderno";
  const mostrarNav = Boolean(nav && nav.total > 1);

  return (
    <section
      className="grid h-full min-h-0 gap-6 md:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)] md:gap-7 lg:gap-8"
      data-testid={testId}
      data-arrange="cuaderno"
      {...dataAttrs}
    >
      <div
        className="hoja-cuaderno relative flex min-h-0 min-w-0 flex-col overflow-hidden"
        data-testid={hojaTestId}
      >
        <div
          className={cn(
            "flex h-full min-h-0 w-full flex-col gap-5 overflow-hidden px-6 py-7 text-[#1b2433]",
            hojaClassName,
          )}
        >
          {cabeceraHoja ? <div className="shrink-0">{cabeceraHoja}</div> : null}
          <div className="flex min-h-0 flex-1 flex-col">{hoja}</div>
        </div>
      </div>

      <div className="flex min-h-0 min-w-0 flex-col py-2">
        <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto pr-1 pt-[3%]">
          {turno ? (
            <p
              className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-[#ffd866] px-3 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-[#1b2433]"
              data-testid="cuaderno-turno"
            >
              <span aria-hidden className="inline-block size-2 animate-pulse rounded-full bg-[#1b2433]" />
              {turno}
            </p>
          ) : null}
          {lado}
        </div>

        {repro ? (
          <div className="flex shrink-0 items-center gap-2 pt-3" data-testid="cuaderno-repro">
            <button
              type="button"
              className={CUADERNO_BTN}
              onClick={repro.onAlternar}
              aria-label={repro.activo ? "Pausar la animación" : "Reanudar la animación"}
            >
              {repro.activo ? (
                <PauseIcon className="size-4" aria-hidden />
              ) : (
                <PlayIcon className="size-4" aria-hidden />
              )}
              {repro.activo ? "Pausar" : "Reanudar"}
            </button>
            <button
              type="button"
              className={CUADERNO_BTN}
              onClick={repro.onRepetir}
              aria-label="Repetir la animación"
            >
              <RotateCcwIcon className="size-4" aria-hidden />
              Repetir
            </button>
          </div>
        ) : null}

        {mostrarNav && nav ? (
          <div
            className="flex shrink-0 flex-wrap items-center gap-2 pt-3"
            data-testid={`${prefix}-nav`}
          >
            <button
              type="button"
              className={CUADERNO_BTN}
              disabled={nav.paso <= 0}
              onClick={() => nav.onIr(nav.paso - 1)}
              data-testid={`${prefix}-anterior`}
            >
              <ChevronLeftIcon className="size-4" aria-hidden />
              Anterior
            </button>
            <span
              className="text-xs font-bold uppercase tracking-[0.14em] text-[color:var(--stage-accent,#58c4dd)]"
              data-testid={`${prefix}-paso`}
            >
              Paso {nav.paso + 1} de {nav.total}
            </span>
            {nav.total <= 12 ? (
              <div className="flex items-center gap-1.5" aria-hidden>
                {Array.from({ length: nav.total }, (_, idx) => (
                  <span
                    key={idx}
                    className={cn(
                      "size-2 rounded-full transition-colors",
                      idx === nav.paso
                        ? "bg-[#58c4dd]"
                        : idx < nav.paso
                          ? "bg-[#58c4dd]/50"
                          : "bg-white/20",
                    )}
                  />
                ))}
              </div>
            ) : null}
            <button
              type="button"
              className={CUADERNO_BTN}
              disabled={nav.paso >= nav.total - 1}
              onClick={() => nav.onIr(nav.paso + 1)}
              data-testid={`${prefix}-siguiente`}
            >
              Siguiente
              <ChevronRightIcon className="size-4" aria-hidden />
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}

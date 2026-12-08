"use client";

import { MathRenderer } from "@/components/lesson/MathRenderer";
import { TINTA_TEXTO } from "@/components/lesson/cuaderno/CuadernoShell";
import {
  etiquetaFicha,
  valorFicha,
  type CeldaCuaderno,
  type CeldaInput,
  type FichaCuaderno,
} from "@/lib/lesson/cuaderno/motor";
import { cn } from "@/lib/utils";

type ModoLinea = "fijo" | "activo";

type LineaCuadernoProps = {
  celdas: CeldaCuaderno[];
  modo: ModoLinea;
  /** Valores escritos (en modo activo o resuelto). */
  valores?: Record<string, string>;
  /** Campos con error en el último intento. */
  mal?: string[];
  /** Si esta línea fue resuelta usando «Ver este paso» (tinta ámbar en vez de verde). */
  conAyuda?: boolean;
  /** En modo explicación animada los valores fijos se muestran en azul/verde de cuaderno. */
  esExplicacion?: boolean;
  disabled?: boolean;
  onChange?: (id: string, value: string) => void;
  /** Fichas del paso (si se pasan, los huecos funcionan como casillas clicables estilo Brilliant). */
  fichasPaso?: FichaCuaderno[];
  /** Hueco seleccionado actualmente cuando el paso usa fichas. */
  campoActivo?: string | null;
  onSelectCampo?: (id: string) => void;
  /** Nota marginal opcional en tinta ámbar. */
  anotacion?: string;
  testId?: string;
};

function buscarEtiqueta(valor: string, fichas?: FichaCuaderno[]): string | null {
  if (!fichas || fichas.length === 0) return null;
  const found = fichas.find((f) => valorFicha(f) === valor);
  return found ? etiquetaFicha(found) : null;
}

function limpiarEntrada(raw: string, format: CeldaInput["format"]): string {
  if (format === "int") return raw.replace(/[^0-9+\-−]/g, "").slice(0, 7);
  if (format === "number") return raw.replace(/[^0-9.,+\-−]/g, "").slice(0, 9);
  return raw.slice(0, 24);
}

function renderCeldas(
  celdas: CeldaCuaderno[],
  props: Omit<LineaCuadernoProps, "celdas" | "anotacion" | "testId">,
  primerInputId: string | null,
) {
  return celdas.map((celda, index) => {
    if (celda.kind === "tex") {
      return (
        <span key={index} className={cn("inline-flex items-center", TINTA_TEXTO[celda.tone ?? "main"])}>
          <MathRenderer text={`$${celda.tex}$`} />
        </span>
      );
    }

    if (celda.kind === "text") {
      return (
        <span key={index} className={cn("text-[0.65em] font-semibold", TINTA_TEXTO[celda.tone ?? "muted"])}>
          {celda.text}
        </span>
      );
    }

    if (celda.kind === "frac") {
      return (
        <span
          key={index}
          className={cn(
            "inline-flex flex-col items-center gap-[0.14em] align-middle",
            TINTA_TEXTO[celda.tone ?? "main"],
          )}
        >
          <span className="flex min-h-[1.15em] items-center justify-center gap-[0.22em] px-[0.22em] leading-none">
            {renderCeldas(celda.num, props, primerInputId)}
          </span>
          <span aria-hidden className="h-[3px] w-full min-w-[1.6em] rounded-full bg-[#1b2433]" />
          <span className="flex min-h-[1.15em] items-center justify-center gap-[0.22em] px-[0.22em] leading-none">
            {renderCeldas(celda.den, props, primerInputId)}
          </span>
        </span>
      );
    }

    if (celda.kind === "group") {
      return (
        <span key={index} className="inline-flex items-center gap-[0.35em] whitespace-nowrap">
          {renderCeldas(celda.items, props, primerInputId)}
        </span>
      );
    }

    // Input interactivo o valor ya resuelto
    const valor = props.valores?.[celda.id] ?? celda.answer;
    const fichasDisponibles = celda.fichas ?? props.fichasPaso;
    const usaFichas = Boolean(fichasDisponibles && fichasDisponibles.length > 0);
    const etiquetaResuelta = buscarEtiqueta(valor, fichasDisponibles);

    if (props.modo === "fijo") {
      const color = props.esExplicacion
        ? "text-[#1d5bbf]"
        : props.conAyuda
          ? "text-[#b45309]"
          : "text-[#167a3f]";
      return (
        <span
          key={celda.id}
          className={cn("font-bold tabular-nums", color)}
          data-testid={`math-work-${celda.id}`}
        >
          {etiquetaResuelta ? (
            <MathRenderer text={etiquetaResuelta} />
          ) : (
            valor.replace(/-/g, "−")
          )}
        </span>
      );
    }

    const tieneError = Boolean(props.mal?.includes(celda.id));
    const ancho = celda.width ?? 2.4;

    if (usaFichas) {
      const valorActual = props.valores?.[celda.id] ?? "";
      const seleccionado = props.campoActivo === celda.id;
      const etiquetaActual = valorActual ? buscarEtiqueta(valorActual, fichasDisponibles) ?? valorActual.replace(/-/g, "−") : null;
      return (
        <button
          key={celda.id}
          type="button"
          disabled={props.disabled}
          onClick={() => {
            if (seleccionado && valorActual) {
              props.onChange?.(celda.id, "");
            } else {
              props.onSelectCampo?.(celda.id);
            }
          }}
          aria-label={celda.label}
          aria-pressed={seleccionado}
          data-invalid={tieneError ? "true" : undefined}
          style={{ minWidth: `${ancho}em` }}
          className={cn(
            "inline-flex items-center justify-center rounded-xl border-2 px-2.5 py-0.5 font-bold tabular-nums transition-all outline-none",
            valorActual
              ? "border-[#1d5bbf] bg-[#1d5bbf]/12 text-[#1d5bbf] shadow-[0_2px_0_rgba(29,91,191,0.22)]"
              : "border-dashed border-[#1d5bbf]/70 bg-white/80 text-[#526077]/60 hover:border-[#1d5bbf]",
            seleccionado && "ring-2 ring-[#1d5bbf]/35 border-solid border-[#1d5bbf]",
            tieneError && "animate-shake border-[#c53030] bg-[#c53030]/10 text-[#c53030] ring-[#c53030]/30",
          )}
          data-testid={`math-work-${celda.id}`}
          data-slot-active={seleccionado ? "true" : undefined}
        >
          {etiquetaActual ? <MathRenderer text={etiquetaActual} /> : "?"}
        </button>
      );
    }

    return (
      <input
        key={celda.id}
        type="text"
        inputMode={celda.format === "text" ? "text" : "decimal"}
        value={props.valores?.[celda.id] ?? ""}
        onChange={(event) => props.onChange?.(celda.id, limpiarEntrada(event.target.value, celda.format))}
        disabled={props.disabled}
        placeholder="?"
        autoFocus={celda.id === primerInputId}
        autoComplete="off"
        aria-label={celda.label}
        aria-invalid={tieneError ? true : undefined}
        style={{ width: `${ancho}em` }}
        className={cn(
          "rounded-md border-0 border-b-[3px] border-dashed border-[#1d5bbf] bg-[#1d5bbf]/10 px-1 py-0.5 text-center font-bold tabular-nums text-[#1d5bbf] outline-none placeholder:text-[#526077]/45 focus:border-solid",
          tieneError && "animate-shake border-[#c53030] bg-[#c53030]/10 text-[#c53030]",
        )}
        data-testid={`math-work-${celda.id}`}
      />
    );
  });
}

function primerInputDe(celdas: CeldaCuaderno[]): string | null {
  for (const c of celdas) {
    if (c.kind === "input") return c.id;
    if (c.kind === "frac") {
      const a = primerInputDe(c.num);
      if (a) return a;
      const b = primerInputDe(c.den);
      if (b) return b;
    }
    if (c.kind === "group") {
      const g = primerInputDe(c.items);
      if (g) return g;
    }
  }
  return null;
}

/** Una línea escrita sobre el papel cuadriculado del Cuaderno de Matemáticas. */
export function LineaCuaderno({ celdas, anotacion, testId, ...rest }: LineaCuadernoProps) {
  const primer = rest.modo === "activo" ? primerInputDe(celdas) : null;
  return (
    <div
      className="lesson-idea-enter flex flex-wrap items-center gap-x-[0.42em] gap-y-2"
      data-testid={testId}
    >
      {renderCeldas(celdas, rest, primer)}
      {anotacion ? (
        <span className="ml-[0.65em] text-[0.52em] font-bold text-[#b45309]">
          <MathRenderer text={anotacion} />
        </span>
      ) : null}
    </div>
  );
}

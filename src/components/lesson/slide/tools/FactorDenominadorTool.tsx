"use client";

import { useMemo, useState } from "react";
import { Check, RotateCcw } from "lucide-react";
import { MathRenderer } from "@/components/lesson/MathRenderer";
import { MANIM } from "@/components/lesson/anim/palette";
import { clamp, type ToolBlock } from "@/components/lesson/slide/tool-ui";

const PRIMOS_EXACTOS = [2, 5] as const;
const PRIMOS_PERIODICOS = [3, 7, 11] as const;
const MAX_FACTORES = 5;

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y) [x, y] = [y, x % y];
  return x || 1;
}

/** Factoriza un entero positivo usando los primos de la herramienta (hasta MAX_FACTORES). */
export function factorizarInicial(d: number): number[] {
  const permitidos = [2, 3, 5, 7, 11];
  const out: number[] = [];
  let rem = Math.max(1, Math.round(d));
  for (const p of permitidos) {
    while (rem % p === 0 && out.length < MAX_FACTORES) {
      out.push(p);
      rem /= p;
    }
  }
  return out.length > 0 ? out : [2, 3, 5];
}

export type ExpansionDecimal = {
  tipo: "entero" | "exacto" | "periodico";
  tex: string;
  plano: string;
  periodo?: string;
};

/** Calcula la expresión decimal exacta o periódica (con arco sobre el periodo) por división larga. */
export function expansionDecimal(n: number, d: number): ExpansionDecimal {
  const g = gcd(n, d);
  const sn = Math.abs(n) / g;
  const sd = Math.abs(d) / g;
  const signo = n < 0 ? "-" : "";
  const signoPlano = n < 0 ? "−" : "";

  const entero = Math.floor(sn / sd);
  let resto = sn % sd;
  if (resto === 0) {
    return { tipo: "entero", tex: `${signo}${entero}`, plano: `${signoPlano}${entero}` };
  }

  const digitos: number[] = [];
  const vistos = new Map<number, number>();
  let inicioPeriodo = -1;

  while (resto !== 0 && digitos.length < 18) {
    const pos = vistos.get(resto);
    if (pos !== undefined) {
      inicioPeriodo = pos;
      break;
    }
    vistos.set(resto, digitos.length);
    resto *= 10;
    digitos.push(Math.floor(resto / sd));
    resto %= sd;
  }

  if (resto === 0) {
    const dec = digitos.join("");
    return {
      tipo: "exacto",
      tex: `${signo}${entero}{,}${dec}`,
      plano: `${signoPlano}${entero},${dec}`,
    };
  }

  if (inicioPeriodo >= 0) {
    const ante = digitos.slice(0, inicioPeriodo).join("");
    const per = digitos.slice(inicioPeriodo).join("");
    return {
      tipo: "periodico",
      tex: `${signo}${entero}{,}${ante}\\overline{${per}}`,
      plano: `${signoPlano}${entero},${ante}(${per})`,
      periodo: per,
    };
  }

  const trunc = digitos.slice(0, 8).join("");
  return {
    tipo: "periodico",
    tex: `${signo}${entero}{,}${trunc}\\ldots`,
    plano: `${signoPlano}${entero},${trunc}…`,
  };
}

function factorizarPrimo(n: number): number[] {
  const out: number[] = [];
  let x = Math.abs(n);
  for (let p = 2; p * p <= x; p += 1) {
    while (x % p === 0) {
      out.push(p);
      x /= p;
    }
  }
  if (x > 1) out.push(x);
  return out;
}

/**
 * Herramienta interactiva estilo Brilliant (sin sliders):
 * el alumno construye el denominador añadiendo o quitando fichas de factores primos
 * y comprueba al instante cuándo el decimal es exacto y cuándo aparece un periodo.
 */
export function FactorDenominadorTool({ block }: { block: ToolBlock }) {
  const initN = clamp(Math.round(block.params?.n ?? 7), 1, 24);
  const initFactores = useMemo(
    () => factorizarInicial(block.params?.d ?? 30),
    [block.params?.d],
  );

  const [n, setN] = useState(initN);
  const [factores, setFactores] = useState<number[]>(initFactores);
  const [retos, setRetos] = useState<{
    primerExactoD: number | null;
    segundoExacto: boolean;
    proboPeriodico: boolean;
  }>({ primerExactoD: null, segundoExacto: false, proboPeriodico: false });

  const d = factores.reduce((acc, p) => acc * p, 1);
  const g = gcd(n, d);
  const sn = n / g;
  const sd = d / g;
  const exp = useMemo(() => expansionDecimal(n, d), [n, d]);
  const primosIrreducibles = useMemo(() => factorizarPrimo(sd), [sd]);
  const primosIntrusos = primosIrreducibles.filter((p) => p !== 2 && p !== 5);
  const mostrarSimplificada = g > 1;

  const actualizar = (nextN: number, nextFactores: number[]) => {
    setN(nextN);
    setFactores(nextFactores);
    const nextD = nextFactores.reduce((acc, p) => acc * p, 1);
    const nextExp = expansionDecimal(nextN, nextD);
    const nextSd = nextD / gcd(nextN, nextD);
    setRetos((prev) => {
      if (nextExp.tipo === "exacto") {
        if (prev.primerExactoD === null) {
          return { ...prev, primerExactoD: nextSd };
        }
        if (nextSd !== prev.primerExactoD && !prev.segundoExacto) {
          return { ...prev, segundoExacto: true };
        }
        return prev;
      }
      if (nextExp.tipo === "periodico" && prev.primerExactoD !== null && !prev.proboPeriodico) {
        return { ...prev, proboPeriodico: true };
      }
      return prev;
    });
  };

  const agregarFactor = (p: number) => {
    if (factores.length >= MAX_FACTORES) return;
    if (d * p > 400) return;
    const ordenados = [...factores, p].sort((a, b) => a - b);
    actualizar(n, ordenados);
  };

  const quitarFactor = (idx: number) => {
    const siguientes = factores.filter((_, i) => i !== idx);
    actualizar(n, siguientes);
  };

  const reiniciar = () => {
    setN(initN);
    setFactores(initFactores);
    setRetos({ primerExactoD: null, segundoExacto: false, proboPeriodico: false });
  };

  const insignia =
    exp.tipo === "entero"
      ? { texto: "Entero", color: MANIM.blue }
      : exp.tipo === "exacto"
        ? { texto: "Decimal exacto", color: MANIM.green }
        : { texto: "Decimal periódico", color: MANIM.orange };

  const descomposicionTex =
    sd === 1
      ? "1"
      : primosIrreducibles.join(" \\cdot ");

  const metas = [
    {
      hecho: retos.primerExactoD !== null,
      texto: "Quita los primos distintos de 2 y 5 para conseguir un decimal exacto",
    },
    {
      hecho: retos.segundoExacto,
      texto: "Añade otro 2 o 5 y comprueba que sigue siendo exacto",
    },
    {
      hecho: retos.proboPeriodico,
      texto: "Introduce 3, 7 u 11 para ver aparecer el periodo",
    },
  ];

  return (
    <div
      className="flex w-full flex-col overflow-hidden rounded-2xl border border-[color:var(--stage-border,#334155)] bg-[color:var(--stage-panel,#162032)] shadow-xs"
      data-testid="tool-factor-denominador"
    >
      {/* Cabecera: estado en vivo + botón reiniciar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[color:var(--stage-border,#334155)] px-5 py-3">
        <div className="flex items-center gap-2.5">
          <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[color:var(--stage-muted,#94a3b8)]">
            Constructor de denominadores
          </span>
          <span
            className="rounded-full border px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider"
            style={{
              color: insignia.color,
              borderColor: `color-mix(in srgb, ${insignia.color} 45%, transparent)`,
              background: `color-mix(in srgb, ${insignia.color} 12%, transparent)`,
            }}
            data-testid="factor-estado"
          >
            {insignia.texto}
          </span>
        </div>
        <button
          type="button"
          onClick={reiniciar}
          className="inline-flex items-center gap-1.5 rounded-full border border-[color:var(--stage-border,#334155)] px-3 py-1 text-xs font-semibold text-[color:var(--stage-ink,#fff)] hover:bg-white/10"
        >
          <RotateCcw className="size-3.5" aria-hidden />
          Reiniciar
        </button>
      </div>

      {/* Cuerpo principal: fracción viva + controles por fichas */}
      <div className="flex flex-col gap-5 px-5 py-4">
        {/* Lectura matemática en grande */}
        <div
          className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[color:var(--stage-border,#334155)] bg-[color:var(--stage-surface,#0f172a)]/65 px-5 py-3.5"
          data-testid="tool-readout"
        >
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[color:var(--stage-ink,#fff)]">
            <MathRenderer text={`$\\dfrac{${n}}{${d}}$`} className="text-3xl" />
            {mostrarSimplificada ? (
              <MathRenderer
                text={sd === 1 ? `$= ${sn}$` : `$= \\dfrac{${sn}}{${sd}}$`}
                className="text-2xl text-[color:var(--stage-muted,#94a3b8)]"
              />
            ) : null}
            <MathRenderer
              text={`$= ${exp.tex}$`}
              className="text-3xl font-bold"
            />
          </div>

          <div className="flex flex-col items-end gap-0.5 text-right">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[color:var(--stage-muted,#94a3b8)]">
              Denominador irreducible
            </span>
            <span className="text-base font-bold text-[color:var(--stage-ink,#fff)]">
              {sd === 1 ? (
                "Sin denominador (entero)"
              ) : (
                <MathRenderer text={`$${sd} = ${descomposicionTex}$`} />
              )}
            </span>
            <span className="text-xs font-semibold" style={{ color: insignia.color }}>
              {exp.tipo === "entero"
                ? "La división es exacta sin decimales"
                : exp.tipo === "exacto"
                  ? "Solo factores 2 y 5"
                  : `Aparece ${primosIntrusos.join(", ")} → cifras periódicas`}
            </span>
          </div>
        </div>

        {/* Zona táctil: factores actuales (toca para quitar) + fichas para añadir */}
        <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
          {/* Factores activos del denominador */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[color:var(--stage-muted,#94a3b8)]">
                Factores actuales (toca para quitar)
              </span>
              <span className="shrink-0 whitespace-nowrap text-xs font-bold tabular-nums text-[color:var(--stage-ink,#fff)]">
                d = {d}
              </span>
            </div>
            <div className="flex min-h-[48px] flex-wrap items-center gap-2 rounded-xl border border-dashed border-[color:var(--stage-border,#475569)] px-3 py-2">
              {factores.length === 0 ? (
                <span className="text-xs font-medium text-[color:var(--stage-muted,#94a3b8)]">
                  Denominador 1 (añade factores a la derecha)
                </span>
              ) : (
                factores.map((p, idx) => {
                  const esExacto = p === 2 || p === 5;
                  const c = esExacto ? MANIM.green : MANIM.orange;
                  return (
                    <button
                      key={`${p}-${idx}`}
                      type="button"
                      onClick={() => quitarFactor(idx)}
                      aria-label={`Quitar factor ${p}`}
                      className="inline-flex items-center gap-1.5 rounded-xl border-2 px-3 py-1 text-sm font-extrabold tabular-nums transition-transform hover:scale-[1.03] active:scale-[0.97]"
                      style={{
                        color: c,
                        borderColor: `color-mix(in srgb, ${c} 55%, transparent)`,
                        background: `color-mix(in srgb, ${c} 12%, transparent)`,
                      }}
                      data-testid={`factor-activo-${p}-${idx}`}
                    >
                      <span>{p}</span>
                      <span aria-hidden className="text-xs opacity-70">×</span>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* Botonera táctil para añadir factores + numerador */}
          <div className="flex flex-col gap-2.5">
            <span className="text-xs font-bold uppercase tracking-wider text-[color:var(--stage-muted,#94a3b8)]">
              Añadir factor primo al denominador
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              {PRIMOS_EXACTOS.map((p) => {
                const bloq = factores.length >= MAX_FACTORES || d * p > 400;
                return (
                  <button
                    key={p}
                    type="button"
                    disabled={bloq}
                    onClick={() => agregarFactor(p)}
                    className="rounded-xl border-2 border-b-[3px] px-2.5 py-1 text-sm font-extrabold tabular-nums transition-all active:translate-y-[1px] disabled:opacity-35"
                    style={{
                      color: MANIM.green,
                      borderColor: `color-mix(in srgb, ${MANIM.green} 55%, transparent)`,
                      background: `color-mix(in srgb, ${MANIM.green} 10%, transparent)`,
                    }}
                    data-testid={`factor-add-${p}`}
                  >
                    + ×{p}
                  </button>
                );
              })}
              <span aria-hidden className="mx-0.5 h-5 w-px bg-[color:var(--stage-border,#475569)]" />
              {PRIMOS_PERIODICOS.map((p) => {
                const bloq = factores.length >= MAX_FACTORES || d * p > 400;
                return (
                  <button
                    key={p}
                    type="button"
                    disabled={bloq}
                    onClick={() => agregarFactor(p)}
                    className="rounded-xl border-2 border-b-[3px] px-2.5 py-1 text-sm font-extrabold tabular-nums transition-all active:translate-y-[1px] disabled:opacity-35"
                    style={{
                      color: MANIM.orange,
                      borderColor: `color-mix(in srgb, ${MANIM.orange} 55%, transparent)`,
                      background: `color-mix(in srgb, ${MANIM.orange} 10%, transparent)`,
                    }}
                    data-testid={`factor-add-${p}`}
                  >
                    + ×{p}
                  </button>
                );
              })}
            </div>

            {/* Numerador compacto por fichas */}
            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              <span className="text-xs font-bold uppercase tracking-wider text-[color:var(--stage-muted,#94a3b8)]">
                Numerador:
              </span>
              {[1, 3, 7, 9].map((cand) => (
                <button
                  key={cand}
                  type="button"
                  aria-pressed={n === cand}
                  onClick={() => actualizar(cand, factores)}
                  className="rounded-lg border px-2.5 py-0.5 text-xs font-bold tabular-nums transition-colors"
                  style={
                    n === cand
                      ? {
                          color: MANIM.blue,
                          borderColor: MANIM.blue,
                          background: `color-mix(in srgb, ${MANIM.blue} 14%, transparent)`,
                        }
                      : {
                          color: "var(--stage-ink, #fff)",
                          borderColor: "var(--stage-border, #3d4f66)",
                        }
                  }
                >
                  {cand}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Mini-retos de descubrimiento estilo Brilliant */}
        <div
          className="flex flex-wrap gap-2 border-t border-[color:var(--stage-border,#334155)] pt-3"
          data-testid="factor-metas"
        >
          {metas.map((m, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-colors"
              style={
                m.hecho
                  ? {
                      color: MANIM.green,
                      borderColor: `color-mix(in srgb, ${MANIM.green} 50%, transparent)`,
                      background: `color-mix(in srgb, ${MANIM.green} 12%, transparent)`,
                    }
                  : {
                      color: "var(--stage-muted, #94a3b8)",
                      borderColor: "var(--stage-border, #334155)",
                    }
              }
            >
              <span
                aria-hidden
                className="inline-flex size-4 items-center justify-center rounded-full border text-[10px]"
                style={
                  m.hecho
                    ? { borderColor: MANIM.green, background: MANIM.green, color: "#fff" }
                    : { borderColor: "currentColor" }
                }
              >
                {m.hecho ? <Check className="size-2.5 stroke-[3]" /> : i + 1}
              </span>
              {m.texto}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

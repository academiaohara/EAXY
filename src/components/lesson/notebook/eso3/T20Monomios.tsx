"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";

import { hsub } from "../svg-sub";
const TARRO_SRC = "/lesson/notebook/algebra-3eso/tarro-etiqueta.png";

function TarroFallback({ x, y, stroke = C.curve }: { x: number; y: number; stroke?: string }) {
  return (
    <g>
      <rect x={x - 22} y={y - 18} width={44} height={36} rx={6} fill={`${stroke}18`} stroke={C.ink} strokeWidth={1.6} />
      <rect x={x - 16} y={y - 24} width={32} height={7} rx={2} fill="#e2e8f0" stroke={C.ink} strokeWidth={1.4} />
      <rect x={x - 18} y={y - 8} width={36} height={18} rx={3} fill="#ffffff" stroke={stroke} strokeWidth={1.2} />
    </g>
  );
}

export type Mon3Chip = { b: "18" | "3" | "6" | "x" | "y"; gone: boolean };
export type Mon3State = {
  num: Mon3Chip[];
  den: Mon3Chip[];
  sel: { side: "num" | "den"; idx: number } | null;
  checked: boolean;
};

const VALID_NUM_B = new Set<Mon3Chip["b"]>(["18", "3", "6", "x", "y"]);
const VALID_DEN_B = new Set<Mon3Chip["b"]>(["6", "x", "y"]);

const INITIAL: Mon3State = {
  num: [
    { b: "18", gone: false },
    { b: "x", gone: false },
    { b: "x", gone: false },
    { b: "x", gone: false },
    { b: "x", gone: false },
    { b: "y", gone: false },
    { b: "y", gone: false },
    { b: "y", gone: false },
  ],
  den: [
    { b: "6", gone: false },
    { b: "x", gone: false },
    { b: "x", gone: false },
    { b: "y", gone: false },
  ],
  sel: null,
  checked: false,
};

const parseList = (raw: unknown, allowed: Set<Mon3Chip["b"]>, maxLen: number): Mon3Chip[] | null => {
  if (!Array.isArray(raw) || raw.length > maxLen) return null;
  const out: Mon3Chip[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object") return null;
    const { b, gone } = item as { b?: unknown; gone?: unknown };
    if (typeof b !== "string" || !allowed.has(b as Mon3Chip["b"])) return null;
    out.push({ b: b as Mon3Chip["b"], gone: gone === true });
  }
  return out;
};

const validate = (raw: unknown): Mon3State => {
  const s = (raw ?? {}) as Partial<Mon3State>;
  const numChips = parseList(s.num, VALID_NUM_B, 9);
  const denChips = parseList(s.den, VALID_DEN_B, 4);
  if (!numChips || !denChips || denChips.length !== 4) return INITIAL;
  const sel =
    s.sel &&
    (s.sel.side === "num" || s.sel.side === "den") &&
    typeof s.sel.idx === "number" &&
    s.sel.idx >= 0 &&
    s.sel.idx < (s.sel.side === "num" ? numChips.length : denChips.length) &&
    !(s.sel.side === "num" ? numChips[s.sel.idx]?.gone : denChips[s.sel.idx]?.gone)
      ? s.sel
      : null;
  return { num: numChips, den: denChips, sel, checked: s.checked === true };
};

/**
 * Pulsar una ficha del numerador:
 * - si es 18, se descompone en 3 · 6;
 * - si hay una ficha igual seleccionada en el denominador, se tachan ambas;
 * - en otro caso, queda seleccionada.
 */
export function pickNumMon3(s: Mon3State, idx: number): Mon3State {
  const c = s.num[idx];
  if (!c || c.gone) return s;
  if (c.b === "18") {
    return {
      ...s,
      num: [...s.num.slice(0, idx), { b: "3", gone: false }, { b: "6", gone: false }, ...s.num.slice(idx + 1)],
      sel: null,
      checked: false,
    };
  }
  if (s.sel?.side === "den") {
    const d = s.den[s.sel.idx];
    if (d && !d.gone && d.b === c.b) {
      return {
        num: s.num.map((chip, k) => (k === idx ? { ...chip, gone: true } : chip)),
        den: s.den.map((chip, k) => (k === s.sel!.idx ? { ...chip, gone: true } : chip)),
        sel: null,
        checked: false,
      };
    }
  }
  const same = s.sel?.side === "num" && s.sel.idx === idx;
  return { ...s, sel: same ? null : { side: "num", idx }, checked: false };
}

/**
 * Pulsar una ficha del denominador:
 * - si hay una ficha igual seleccionada en el numerador, se tachan ambas;
 * - en otro caso, queda seleccionada.
 */
export function pickDenMon3(s: Mon3State, idx: number): Mon3State {
  const d = s.den[idx];
  if (!d || d.gone) return s;
  if (s.sel?.side === "num") {
    const n = s.num[s.sel.idx];
    if (n && !n.gone && n.b === d.b) {
      return {
        num: s.num.map((chip, k) => (k === s.sel!.idx ? { ...chip, gone: true } : chip)),
        den: s.den.map((chip, k) => (k === idx ? { ...chip, gone: true } : chip)),
        sel: null,
        checked: false,
      };
    }
  }
  const same = s.sel?.side === "den" && s.sel.idx === idx;
  return { ...s, sel: same ? null : { side: "den", idx }, checked: false };
}

/** Reto: simplificar (18x⁴y³) : (6x²y) = 3x²y² tachando factores comunes. */
export function checkMonomioCociente3(s: Mon3State) {
  if (s.num.some((c) => c.b === "18" && !c.gone)) {
    return {
      ok: false,
      message: "Pulsa la ficha 18 del numerador para partirla en 3 · 6 y poder tachar el 6 con el denominador.",
    };
  }
  const remDen = s.den.filter((c) => !c.gone);
  if (remDen.length > 0) {
    return {
      ok: false,
      message: `Quedan factores sin tachar en el denominador (${remDen.map((c) => c.b).join(" · ")}). Empareja cada ficha de abajo con una igual de arriba.`,
    };
  }
  const remNum = s.num.filter((c) => !c.gone).map((c) => c.b);
  const count = (target: Mon3Chip["b"]) => remNum.filter((b) => b === target).length;
  if (count("3") !== 1 || count("6") !== 0 || count("x") !== 2 || count("y") !== 2) {
    return {
      ok: false,
      message: "Revisa los factores que quedan arriba: deben corresponder a 3 · x · x · y · y = 3x²y².",
    };
  }
  return {
    ok: true,
    message: "Conseguido: (18x⁴y³) : (6x²y) = 3x²y². Coeficientes: 18 : 6 = 3; letras: x⁴⁻² y³⁻¹ = x²y².",
  };
}

function chipColor(b: Mon3Chip["b"]) {
  if (b === "18" || b === "3" || b === "6") return C.secant;
  if (b === "x") return C.curve;
  return C.point;
}

export default function T20Monomios() {
  const [state, setState] = useNotebookState("n3e-20", INITIAL, validate);
  const result = state.checked ? checkMonomioCociente3(state) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Partes y grado de un monomio",
      beats: 3,
      tutor: {
        say: ["El grado de un monomio suma los exponentes de todas las letras de su parte literal."],
        doubts: [
          {
            id: "grado0",
            label: "¿Qué grado tiene un número solo?",
            message: "Un número como 9 equivale a 9x⁰, así que tiene grado 0.",
          },
        ],
      },
    },
    {
      title: "Sumar y restar monomios",
      beats: 3,
      tutor: {
        say: ["Solo puedes agrupar monomios semejantes, es decir, con exactamente la misma parte literal."],
        doubts: [
          {
            id: "no-semejantes",
            label: "¿Se pueden sumar 2x + 3x²?",
            message: "No: x y x² son partes literales distintas. La suma 2x + 3x² queda indicada.",
          },
        ],
      },
    },
    {
      title: "Multiplicar y dividir monomios",
      beats: 3,
      tutor: {
        say: ["Opera coeficientes por un lado y aplica las reglas de potencias a cada letra por separado."],
        doubts: [
          {
            id: "cociente-no-monomio",
            label: "¿El cociente es siempre un monomio?",
            message: "Solo si el exponente del dividendo es mayor o igual en todas las letras. En x² : x⁵ = 1/x³ queda letra en el denominador y ya no es monomio.",
          },
        ],
      },
    },
    {
      title: "Reto: simplifica (18x⁴y³) : (6x²y)",
      done: solved,
      tutor: {
        say: ["Parte el 18 en 3 · 6 y tacha cada factor del denominador con otro igual del numerador."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Pulsa 18 arriba para obtener 3 y 6. Luego empareja 6, dos x y una y entre numerador y denominador.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-20"
      title="Monomios"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar; coeficiente, parte literal y grado">Partes de un monomio</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Un <strong>monomio</strong> es el producto de un <strong>coeficiente</strong> numérico por una <strong>parte literal</strong> con exponentes naturales:
                  </p>
                  <Formula tex="-3x^2y" />
                  <Reveal at={1} beat={beat}>
                    <p>
                      El <strong>grado</strong> suma los exponentes de las letras: en −3x²y¹ es 2 + 1 = <strong>3</strong>; en 9 = 9x⁰ es <strong>0</strong>.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">
                      Dos monomios son <strong>semejantes</strong> si tienen la misma parte literal: 5abx² y −7abx².
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Partes de −3x²y y comparación de grados y semejantes">
                    <rect x={88} y={48} width={96} height={64} rx={10} fill={`${C.secant}24`} stroke={C.secant} strokeWidth={2} />
                    <text x={136} y={90} textAnchor="middle" fontSize={30} fontWeight={600} fill={C.secant}>
                      −3
                    </text>
                    <text x={136} y={134} textAnchor="middle" fontSize={14} fill={C.secant}>
                      coeficiente
                    </text>

                    <rect x={202} y={48} width={168} height={64} rx={10} fill={`${C.curve}22`} stroke={C.curve} strokeWidth={2} />
                    <text x={286} y={90} textAnchor="middle" fontSize={30} fontWeight={600} fill={C.curve}>
                      {hsub("x²y")}
                    </text>
                    <text x={286} y={134} textAnchor="middle" fontSize={14} fill={C.curve}>
                      parte literal
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={68} y={162} width={160} height={46} rx={8} fill={`${C.point}18`} stroke={C.point} strokeWidth={1.6} />
                        <text x={148} y={190} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.point}>
                          {hsub("−3x²y → grado 3")}
                        </text>
                        <rect x={248} y={162} width={160} height={46} rx={8} fill={`${C.muted}16`} stroke={C.muted} strokeWidth={1.6} />
                        <text x={328} y={190} textAnchor="middle" fontSize={15} fill={C.ink}>
                          {hsub("9 = 9x⁰ → grado 0")}
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={76} y={232} width={328} height={50} rx={9} fill={`${C.tangent}18`} stroke={C.tangent} strokeWidth={1.8} />
                        <text x={240} y={263} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.tangent}>
                          {hsub("Semejantes: 5abx² y −7abx² (misma parte literal)")}
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          return (
            <>
              <PageHeading eyebrow="Explicar; solo con la misma parte literal">Sumar y restar monomios</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Para sumar o restar monomios <strong>semejantes</strong>, se operan los coeficientes y se conserva la parte literal:
                  </p>
                  <Formula tex="7x^5 + 11x^5 = 18x^5" />
                  <Reveal at={1} beat={beat}>
                    <Formula tex="3abx^2 - 8abx^2 = -5abx^2" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      Si no son semejantes, la operación queda indicada: <strong>4a + 3b</strong> no se reduce, y <strong>2x + 3x² ≠ 5x³</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tarros con etiquetas de monomios semejantes y no semejantes">
                    <Sketch src={TARRO_SRC} x={92} y={76} w={56} h={56} fallback={<TarroFallback x={92} y={76} stroke={C.curve} />} />
                    <text x={92} y={82} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.curve}>
                      {hsub("7x⁵")}
                    </text>
                    <text x={144} y={82} fontSize={18} fill={C.ink}>
                      +
                    </text>
                    <Sketch src={TARRO_SRC} x={196} y={76} w={56} h={56} fallback={<TarroFallback x={196} y={76} stroke={C.curve} />} />
                    <text x={196} y={82} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.curve}>
                      {hsub("11x⁵")}
                    </text>
                    <text x={248} y={82} fontSize={18} fill={C.ink}>
                      =
                    </text>
                    <rect x={274} y={54} width={132} height={42} rx={8} fill={`${C.tangent}20`} stroke={C.tangent} strokeWidth={1.8} />
                    <text x={340} y={81} textAnchor="middle" fontSize={17} fontWeight={600} fill={C.tangent}>
                      {hsub("18x⁵")}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={64} y={136} width={352} height={44} rx={8} fill={`${C.point}18`} stroke={C.point} strokeWidth={1.6} />
                        <text x={240} y={163} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.point}>
                          {hsub("(3 − 8)abx² = −5abx²")}
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <Sketch src={TARRO_SRC} x={102} y={248} w={56} h={56} fallback={<TarroFallback x={102} y={248} stroke={C.curve} />} />
                        <text x={102} y={254} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.curve}>
                          2x
                        </text>
                        <text x={156} y={254} fontSize={18} fill={C.ink}>
                          +
                        </text>
                        <Sketch src={TARRO_SRC} x={210} y={248} w={56} h={56} fallback={<TarroFallback x={210} y={248} stroke={INK.red} />} />
                        <text x={210} y={254} textAnchor="middle" fontSize={14} fontWeight={600} fill={INK.red}>
                          {hsub("3x²")}
                        </text>
                        <text x={330} y={254} textAnchor="middle" fontSize={15} fontWeight={600} fill={INK.red}>
                          {hsub("≠ 5x³ (queda indicada)")}
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          return (
            <>
              <PageHeading eyebrow="Explicar; multiplicar y dividir potencias">Producto y cociente de monomios</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Al <strong>multiplicar</strong>, se multiplican coeficientes y se <strong>suman</strong> los exponentes de cada letra:
                  </p>
                  <Formula tex="(3x^2ab) \cdot (5xac) = 15x^3a^2bc" />
                  <Reveal at={1} beat={beat}>
                    <p>
                      Al <strong>dividir</strong>, se dividen coeficientes y se <strong>restan</strong> exponentes:
                    </p>
                    <Formula tex="(12x^5y^2) : (3x^2y) = 4x^3y" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      Si el exponente del divisor es mayor, el resultado no es un monomio: x² : x⁵ = 1/x³.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Producto y cociente de monomios por coeficientes y letras">
                    <text x={44} y={42} fontSize={14} fill={C.curve}>
                      {hsub("Producto: (−3x²) · (4x³)")}
                    </text>
                    <rect x={44} y={54} width={144} height={44} rx={8} fill={`${C.secant}1e`} stroke={C.secant} strokeWidth={1.6} />
                    <text x={116} y={82} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.secant}>
                      −3 · 4 = −12
                    </text>
                    <rect x={202} y={54} width={148} height={44} rx={8} fill={`${C.curve}1e`} stroke={C.curve} strokeWidth={1.6} />
                    <text x={276} y={82} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.curve}>
                      {hsub("x² · x³ = x⁵")}
                    </text>
                    <text x={402} y={82} textAnchor="middle" fontSize={18} fontWeight={700} fill={C.tangent}>
                      {hsub("−12x⁵")}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <text x={44} y={138} fontSize={14} fill={C.point}>
                          {hsub("Cociente: (12x⁵y²) : (3x²y)")}
                        </text>
                        <rect x={44} y={150} width={118} height={44} rx={8} fill={`${C.secant}1e`} stroke={C.secant} strokeWidth={1.6} />
                        <text x={103} y={178} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.secant}>
                          12 : 3 = 4
                        </text>
                        <rect x={174} y={150} width={176} height={44} rx={8} fill={`${C.point}1e`} stroke={C.point} strokeWidth={1.6} />
                        <text x={262} y={178} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.point}>
                          {hsub("x⁵⁻² y²⁻¹ = x³y")}
                        </text>
                        <text x={402} y={178} textAnchor="middle" fontSize={18} fontWeight={700} fill={C.tangent}>
                          {hsub("4x³y")}
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={44} y={226} width={392} height={54} rx={10} fill={`${INK.red}14`} stroke={INK.red} strokeWidth={1.7} />
                        <text x={240} y={258} textAnchor="middle" fontSize={16} fontWeight={600} fill={INK.red}>
                          {hsub("x² : x⁵ = x⁻³ = 1/x³ → ya no es un monomio")}
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const remNum = state.num.filter((c) => !c.gone);
        const remDen = state.den.filter((c) => !c.gone);
        const step = 46;
        const numStart = 240 - (state.num.length * step - 6) / 2;
        const denStart = 240 - (state.den.length * step - 6) / 2;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Simplifica el cociente</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Simplifica <strong>(18x⁴y³) : (6x²y)</strong> tachando factores comunes. Pulsa <strong>18</strong> para partirlo en 3 · 6 y empareja cada ficha de abajo con una igual de arriba.
                </p>
                <Note tone="blue">
                  Quedan arriba: {remNum.map((c) => c.b).join(" · ") || "1"} · Abajo: {remDen.map((c) => c.b).join(" · ") || "1"}
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: fichas de factores de 18x⁴y³ entre 6x²y">
                  <text x={240} y={48} textAnchor="middle" fontSize={14} fill={C.muted} pointerEvents="none">
                    Numerador (pulsa 18 para descomponer o selecciona un factor)
                  </text>

                  <g data-notebook-interactive="true">
                    {state.num.map((c, idx) => {
                      const cx = numStart + idx * step;
                      const isSel = state.sel?.side === "num" && state.sel.idx === idx;
                      const col = chipColor(c.b);
                      return (
                        <g
                          key={`n-${idx}-${c.b}`}
                          role="button"
                          tabIndex={c.gone ? -1 : 0}
                          aria-label={`Numerador factor ${c.b}${c.gone ? ", tachado" : ""}`}
                          style={{ cursor: c.gone ? "default" : "pointer" }}
                          opacity={c.gone ? 0.28 : 1}
                          onClick={() => setState((s) => pickNumMon3(s, idx))}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              setState((s) => pickNumMon3(s, idx));
                            }
                          }}
                        >
                          <rect
                            x={cx}
                            y={74}
                            width={40}
                            height={46}
                            rx={8}
                            fill={isSel ? `${col}38` : `${col}1c`}
                            stroke={isSel ? C.ink : col}
                            strokeWidth={isSel ? 2.8 : 1.8}
                          />
                          <text x={cx + 20} y={104} textAnchor="middle" fontSize={18} fontWeight={600} fill={col} pointerEvents="none">
                            {c.b}
                          </text>
                          {c.gone && (
                            <line x1={cx + 5} y1={114} x2={cx + 35} y2={80} stroke={INK.red} strokeWidth={2.5} pointerEvents="none" />
                          )}
                        </g>
                      );
                    })}
                  </g>

                  <line x1={40} y1={148} x2={440} y2={148} stroke={C.ink} strokeWidth={2.2} pointerEvents="none" />

                  <g data-notebook-interactive="true">
                    {state.den.map((c, idx) => {
                      const cx = denStart + idx * step;
                      const isSel = state.sel?.side === "den" && state.sel.idx === idx;
                      const col = chipColor(c.b);
                      return (
                        <g
                          key={`d-${idx}-${c.b}`}
                          role="button"
                          tabIndex={c.gone ? -1 : 0}
                          aria-label={`Denominador factor ${c.b}${c.gone ? ", tachado" : ""}`}
                          style={{ cursor: c.gone ? "default" : "pointer" }}
                          opacity={c.gone ? 0.28 : 1}
                          onClick={() => setState((s) => pickDenMon3(s, idx))}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              setState((s) => pickDenMon3(s, idx));
                            }
                          }}
                        >
                          <rect
                            x={cx}
                            y={170}
                            width={40}
                            height={46}
                            rx={8}
                            fill={isSel ? `${col}38` : `${col}1c`}
                            stroke={isSel ? C.ink : col}
                            strokeWidth={isSel ? 2.8 : 1.8}
                          />
                          <text x={cx + 20} y={200} textAnchor="middle" fontSize={18} fontWeight={600} fill={col} pointerEvents="none">
                            {c.b}
                          </text>
                          {c.gone && (
                            <line x1={cx + 5} y1={210} x2={cx + 35} y2={176} stroke={INK.red} strokeWidth={2.5} pointerEvents="none" />
                          )}
                        </g>
                      );
                    })}
                  </g>

                  <text x={240} y={272} textAnchor="middle" fontSize={17} fontWeight={600} fill={solved ? C.tangent : C.muted} pointerEvents="none">
                    {hsub(solved ? "= 3x²y²" : "Empareja cada ficha del denominador con una igual arriba")}
                  </text>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

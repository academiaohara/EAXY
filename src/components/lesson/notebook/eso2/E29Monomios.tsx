"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";

import { hsub } from "../svg-sub";
/** Fichas de álgebra: cuadrado x² (lado TX), tira x (TX por TU). */
const TX = 50;
const TU = 16;
const TILE_STEP = TU + 5;

/** Fichas en fila: `sq` cuadrados x² y `x` tiras; `neg` las dibuja rojas y discontinuas (−x). */
function Tiles({ x0, y0, sq = 0, x = 0, color = C.curve, neg = false }: { x0: number; y0: number; sq?: number; x?: number; color?: string; neg?: boolean }) {
  const out = [];
  let cx = x0;
  for (let i = 0; i < sq; i += 1) {
    out.push(<rect key={`s${i}`} x={cx} y={y0} width={TX} height={TX} fill={`${C.point}33`} stroke={C.point} strokeWidth={1.6} />);
    cx += TX + 6;
  }
  const col = neg ? C.derivative : color;
  for (let i = 0; i < x; i += 1) {
    out.push(
      <rect
        key={`x${i}`}
        x={cx}
        y={y0}
        width={TU}
        height={TX}
        fill={`${col}33`}
        stroke={col}
        strokeWidth={1.6}
        strokeDasharray={neg ? "4 3" : undefined}
      />,
    );
    cx += TILE_STEP;
  }
  return <g pointerEvents="none">{out}</g>;
}

export type MonChip = { b: "12" | "3" | "4" | "x" | "y"; gone: boolean };
export type MonState = {
  num: MonChip[];
  den: MonChip[];
  sel: { side: "num" | "den"; idx: number } | null;
  checked: boolean;
};

const VALID_NUM_B = new Set<MonChip["b"]>(["12", "3", "4", "x", "y"]);
const VALID_DEN_B = new Set<MonChip["b"]>(["4", "x", "y"]);

const INITIAL: MonState = {
  num: [
    { b: "12", gone: false },
    { b: "x", gone: false },
    { b: "x", gone: false },
    { b: "x", gone: false },
    { b: "y", gone: false },
    { b: "y", gone: false },
  ],
  den: [
    { b: "4", gone: false },
    { b: "x", gone: false },
    { b: "y", gone: false },
  ],
  sel: null,
  checked: false,
};

const parseList = (raw: unknown, allowed: Set<MonChip["b"]>, maxLen: number): MonChip[] | null => {
  if (!Array.isArray(raw) || raw.length > maxLen) return null;
  const out: MonChip[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object") return null;
    const { b, gone } = item as { b?: unknown; gone?: unknown };
    if (typeof b !== "string" || !allowed.has(b as MonChip["b"])) return null;
    out.push({ b: b as MonChip["b"], gone: gone === true });
  }
  return out;
};

const validate = (raw: unknown): MonState => {
  const s = (raw ?? {}) as Partial<MonState>;
  const numChips = parseList(s.num, VALID_NUM_B, 7);
  const denChips = parseList(s.den, VALID_DEN_B, 3);
  if (!numChips || !denChips || denChips.length !== 3) return INITIAL;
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
 * - si es 12, se parte en 3 · 4;
 * - si hay una ficha del denominador seleccionada con el mismo factor, se tachan ambas;
 * - en otro caso, queda seleccionada.
 */
export function pickNumChip(s: MonState, idx: number): MonState {
  const c = s.num[idx];
  if (!c || c.gone) return s;
  if (c.b === "12") {
    return {
      ...s,
      num: [...s.num.slice(0, idx), { b: "3", gone: false }, { b: "4", gone: false }, ...s.num.slice(idx + 1)],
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
 * - si hay una ficha del numerador seleccionada con el mismo factor, se tachan ambas;
 * - en otro caso, queda seleccionada.
 */
export function pickDenChip(s: MonState, idx: number): MonState {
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

/** Reto: simplificar (12x³y²) : (4xy) = 3x²y tachando factores comunes. */
export function checkMonomialQuotient(s: MonState) {
  if (s.num.some((c) => c.b === "12" && !c.gone)) {
    return {
      ok: false,
      message: "Pulsa la ficha 12 del numerador para descomponerla en 3 · 4 y poder simplificarla con el 4 del denominador.",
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
  const count = (target: MonChip["b"]) => remNum.filter((b) => b === target).length;
  if (count("3") !== 1 || count("4") !== 0 || count("x") !== 2 || count("y") !== 1) {
    return {
      ok: false,
      message: "Revisa los factores que quedan en el numerador: deben corresponder a 3 · x · x · y = 3x²y.",
    };
  }
  return {
    ok: true,
    message: "Conseguido: (12x³y²) : (4xy) = 3x²y. Coeficientes: 12 : 4 = 3; letras: x³⁻¹ y²⁻¹ = x²y.",
  };
}

function chipColor(b: MonChip["b"]) {
  if (b === "12" || b === "3" || b === "4") return C.secant;
  if (b === "x") return C.curve;
  return C.point;
}

export default function E29Monomios() {
  const [state, setState] = useNotebookState("n2e-29", INITIAL, validate);
  const result = state.checked ? checkMonomialQuotient(state) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Partes y grado de un monomio",
      beats: 3,
      tutor: {
        say: ["Un monomio multiplica un número (coeficiente) por letras con exponentes naturales (parte literal)."],
        doubts: [
          {
            id: "grado",
            label: "¿Cómo se calcula el grado?",
            message: "Sumando los exponentes de todas las letras: en −3x²y = −3x²y¹, el grado es 2 + 1 = 3.",
          },
        ],
      },
    },
    {
      title: "Monomios semejantes",
      beats: 3,
      tutor: {
        say: ["Solo se suman o restan monomios con exactamente las mismas letras y los mismos exponentes."],
        doubts: [
          {
            id: "orden-letras",
            label: "¿2yx² es semejante a 3x²y?",
            message: "Sí: el orden del producto no importa (yx² = x²y). En cambio, 3xy² no lo es.",
          },
        ],
      },
    },
    {
      title: "Producto y cociente",
      beats: 3,
      tutor: {
        say: ["Multiplica o divide los coeficientes por un lado, y suma o resta los exponentes de cada letra."],
        doubts: [
          {
            id: "fraccion",
            label: "¿Y si quedan letras abajo al dividir?",
            message: "Queda una fracción algebraica, como (2ab) : (6b²) = a/(3b), que ya no es un monomio.",
          },
        ],
      },
    },
    {
      title: "Simplifica (12x³y²) : (4xy)",
      done: solved,
      tutor: {
        say: ["Parte el 12 en 3 · 4 y empareja cada ficha del denominador con una igual del numerador."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Haz clic en 12 para convertirlo en 3 y 4. Luego pulsa 4 arriba y 4 abajo, una x arriba y x abajo, y una y arriba y y abajo.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n2e-29"
      title="Monomios"
      level="2.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const chips: { t: string; col: string }[] = [
            { t: "−3", col: C.secant },
            { t: "x", col: C.curve },
            { t: "x", col: C.curve },
            { t: "y", col: C.point },
          ];
          const chipX = (i: number) => 64 + i * 92;
          return (
            <>
              <PageHeading eyebrow="Explicar; coeficiente, letras y grado">Partes y grado de un monomio</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Un <strong>monomio</strong> es un producto de un número por letras. Escrito factor a factor:
                  </p>
                  <Formula tex="-3x^2y = (-3) \cdot x \cdot x \cdot y" />
                  <Reveal at={1} beat={beat}>
                    <p>
                      El número es el <strong>coeficiente</strong> (−3). Las letras con sus exponentes forman la <strong>parte literal</strong> (x²y).
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      El <strong>grado</strong> cuenta las letras que se multiplican: x²y¹ tiene grado 2 + 1 = <strong>3</strong>.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="−3x²y como fichas: −3, x, x, y; coeficiente, parte literal y grado 3">
                    {chips.map((c, i) => (
                      <g key={i}>
                        <rect
                          x={chipX(i)}
                          y={110}
                          width={60}
                          height={60}
                          rx={9}
                          fill={`${c.col}1c`}
                          stroke={c.col}
                          strokeWidth={beat === 2 && i > 0 ? 2.8 : 1.8}
                        />
                        <text x={chipX(i) + 30} y={149} textAnchor="middle" fontSize={26} fontWeight={600} fill={c.col}>
                          {c.t}
                        </text>
                        {i > 0 && (
                          <text x={chipX(i) - 16} y={147} textAnchor="middle" fontSize={22} fill={C.ink}>
                            ·
                          </text>
                        )}
                      </g>
                    ))}

                    {beat >= 1 && (
                      <g>
                        <path d={`M${chipX(0)},186 v8 h60 v-8`} fill="none" stroke={C.secant} strokeWidth={2} />
                        <text x={chipX(0) + 30} y={216} textAnchor="middle" fontSize={15} fill={C.secant}>
                          coeficiente
                        </text>
                        <path d={`M${chipX(1)},186 v8 h${chipX(3) + 60 - chipX(1)} v-8`} fill="none" stroke={C.curve} strokeWidth={2} />
                        <text x={(chipX(1) + chipX(3) + 60) / 2} y={216} textAnchor="middle" fontSize={15} fill={C.curve}>
                          {hsub("parte literal: x²y")}
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        {[1, 2, 3].map((i) => (
                          <g key={i}>
                            <circle cx={chipX(i) + 30} cy={84} r={13} fill={`${C.tangent}22`} stroke={C.tangent} strokeWidth={1.6} />
                            <text x={chipX(i) + 30} y={89} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.tangent}>
                              {i}
                            </text>
                          </g>
                        ))}
                        <text x={(chipX(1) + chipX(3) + 60) / 2} y={52} textAnchor="middle" fontSize={17} fontWeight={700} fill={C.tangent}>
                          grado 3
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
              <PageHeading eyebrow="Explicar; misma parte literal">Monomios semejantes</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Dos monomios son <strong>semejantes</strong> si tienen la <strong>misma parte literal</strong>. Solo esos se suman: tiras con tiras.
                  </p>
                  <Formula tex="2x + 5x = 7x" />
                  <Reveal at={1} beat={beat}>
                    <p>x² y x no son semejantes: un cuadrado no es una tira. La suma se deja indicada.</p>
                    <Formula tex="x^2 + 3x" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Con signos, cada tira −x anula una tira +x. Se suman los coeficientes y la parte literal no cambia:</p>
                    <Formula tex="5x - 2x = 3x" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fichas: 2x + 5x = 7x; x² + 3x no se reduce; 5x − 2x = 3x">
                    <Tiles x0={40} y0={28} x={2} />
                    <text x={96} y={62} textAnchor="middle" fontSize={20} fill={C.ink}>
                      +
                    </text>
                    <Tiles x0={112} y0={28} x={5} />
                    <text x={234} y={62} textAnchor="middle" fontSize={20} fill={C.ink}>
                      =
                    </text>
                    <Tiles x0={252} y0={28} x={7} color={C.tangent} />
                    <text x={61} y={98} textAnchor="middle" fontSize={14} fill={C.curve}>
                      2x
                    </text>
                    <text x={162} y={98} textAnchor="middle" fontSize={14} fill={C.curve}>
                      5x
                    </text>
                    <text x={323} y={98} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.tangent}>
                      7x
                    </text>

                    {beat >= 1 && (
                      <g>
                        <Tiles x0={40} y0={120} sq={1} />
                        <text x={110} y={154} textAnchor="middle" fontSize={20} fill={C.ink}>
                          +
                        </text>
                        <Tiles x0={128} y0={120} x={3} />
                        <text x={65} y={190} textAnchor="middle" fontSize={14} fill={C.point}>
                          {hsub("x²")}
                        </text>
                        <text x={159} y={190} textAnchor="middle" fontSize={14} fill={C.curve}>
                          3x
                        </text>
                        <text x={210} y={154} fontSize={15} fill={C.muted}>
                          formas distintas: no se juntan
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <Tiles x0={40} y0={212} x={3} />
                        <g opacity={0.35}>
                          <Tiles x0={40 + 3 * TILE_STEP} y0={212} x={2} />
                          <Tiles x0={40 + 5 * TILE_STEP + 14} y0={212} x={2} neg />
                        </g>
                        {[0, 1].map((k) => (
                          <path
                            key={k}
                            d={`M${40 + (3 + k) * TILE_STEP + TU / 2},${212 + TX + 6} q${(2 * TILE_STEP + 14) / 2},16 ${2 * TILE_STEP + 14},0`}
                            fill="none"
                            stroke={C.derivative}
                            strokeWidth={1.6}
                          />
                        ))}
                        <text x={40 + 7 * TILE_STEP + 34} y={246} fontSize={18} fontWeight={700} fill={C.tangent}>
                          = 3x
                        </text>
                      </g>
                    )}
                  </svg>
                  <p className="nb-caption">Tira: x. Cuadrado: x². Tira roja discontinua: −x.</p>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          const chip = (key: string, x: number, y: number, t: string, col: string, crossed = false) => (
            <g key={key} opacity={crossed ? 0.4 : 1}>
              <rect x={x} y={y} width={36} height={32} rx={6} fill={`${col}1c`} stroke={col} strokeWidth={1.6} />
              <text x={x + 18} y={y + 22} textAnchor="middle" fontSize={16} fontWeight={600} fill={col}>
                {t}
              </text>
              {crossed && <line x1={x + 4} y1={y + 28} x2={x + 32} y2={y + 4} stroke={C.derivative} strokeWidth={2.2} />}
            </g>
          );
          return (
            <>
              <PageHeading eyebrow="Explicar; multiplicar y dividir">Producto y cociente</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Al multiplicar dos monomios, todos sus factores quedan en una sola fila:</p>
                  <Formula tex="(2x^2) \cdot (3x^3)" />
                  <Reveal at={1} beat={beat}>
                    <p>
                      Se juntan números con números y letras con letras: 2 · 3 = 6, y hay 2 + 3 = 5 fichas x. Los exponentes se <strong>suman</strong>.
                    </p>
                    <Formula tex="(2x^2) \cdot (3x^3) = 6x^5" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Al dividir se tachan factores iguales arriba y abajo: 15 : 3 = 5, y de las 4 fichas x queda 4 − 3 = 1. Los exponentes se <strong>restan</strong>.
                    </p>
                    <Formula tex="(15x^4) : (3x^3) = 5x" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fichas de factores: (2x²)·(3x³) = 6x⁵ y (15x⁴):(3x³) = 5x">
                    {chip("a0", 44, 40, "2", C.secant)}
                    {chip("a1", 86, 40, "x", C.curve)}
                    {chip("a2", 128, 40, "x", C.curve)}
                    <text x={182} y={62} textAnchor="middle" fontSize={22} fill={C.ink}>
                      ·
                    </text>
                    {chip("b0", 196, 40, "3", C.secant)}
                    {chip("b1", 238, 40, "x", C.curve)}
                    {chip("b2", 280, 40, "x", C.curve)}
                    {chip("b3", 322, 40, "x", C.curve)}

                    {beat >= 1 && (
                      <g>
                        {chip("c0", 44, 112, "2", C.secant)}
                        {chip("c1", 86, 112, "3", C.secant)}
                        {[0, 1, 2, 3, 4].map((i) => chip(`cx${i}`, 140 + i * 42, 112, "x", C.curve))}
                        <path d="M44,152 v6 h78 v-6" fill="none" stroke={C.secant} strokeWidth={1.6} />
                        <text x={83} y={176} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.secant}>
                          6
                        </text>
                        <path d="M140,152 v6 h204 v-6" fill="none" stroke={C.curve} strokeWidth={1.6} />
                        <text x={242} y={176} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.curve}>
                          {hsub("x⁵")}
                        </text>
                        <text x={364} y={134} fontSize={19} fontWeight={700} fill={C.tangent}>
                          {hsub("= 6x⁵")}
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        {chip("n0", 60, 206, "15", C.secant, true)}
                        <text x={78} y={200} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.tangent}>
                          5
                        </text>
                        {[0, 1, 2, 3].map((i) => chip(`nx${i}`, 102 + i * 42, 206, "x", C.curve, i < 3))}
                        <line x1={52} y1={246} x2={278} y2={246} stroke={C.ink} strokeWidth={1.8} />
                        {chip("d0", 60, 254, "3", C.secant, true)}
                        {[0, 1, 2].map((i) => chip(`dx${i}`, 102 + i * 42, 254, "x", C.curve, true))}
                        <text x={296} y={253} fontSize={19} fontWeight={700} fill={C.tangent}>
                          = 5x
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const numStep = 56;
        const numStart = 240 - (state.num.length * numStep - 10) / 2;
        const denStart = 240 - (state.den.length * numStep - 10) / 2;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Simplifica (12x³y²) : (4xy)</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Escribe el cociente como fracción y tacha los factores comunes. Para tachar, pulsa una ficha de abajo y otra igual de arriba.
                </p>
                <p>Un número que no aparece abajo puede descomponerse: púlsalo para partirlo en factores.</p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: fichas de factores de 12x³y² entre 4xy">
                  <text x={240} y={58} textAnchor="middle" fontSize={13} fill={C.muted} pointerEvents="none">
                    {hsub("numerador: 12x³y²")}
                  </text>

                  {/* Fichas del numerador */}
                  <g data-notebook-interactive="true">
                    {state.num.map((c, idx) => {
                      const cx = numStart + idx * numStep;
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
                          onClick={() => setState((s) => pickNumChip(s, idx))}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              setState((s) => pickNumChip(s, idx));
                            }
                          }}
                        >
                          <rect
                            x={cx}
                            y={74}
                            width={46}
                            height={48}
                            rx={9}
                            fill={isSel ? `${col}38` : `${col}1c`}
                            stroke={isSel ? C.ink : col}
                            strokeWidth={isSel ? 2.8 : 1.8}
                          />
                          <text x={cx + 23} y={105} textAnchor="middle" fontSize={20} fontWeight={600} fill={col} pointerEvents="none">
                            {c.b}
                          </text>
                          {c.gone && (
                            <line x1={cx + 6} y1={116} x2={cx + 40} y2={80} stroke={C.derivative} strokeWidth={2.5} pointerEvents="none" />
                          )}
                        </g>
                      );
                    })}
                  </g>

                  <line x1={48} y1={148} x2={432} y2={148} stroke={C.ink} strokeWidth={2.2} pointerEvents="none" />

                  {/* Fichas del denominador */}
                  <g data-notebook-interactive="true">
                    {state.den.map((c, idx) => {
                      const cx = denStart + idx * numStep;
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
                          onClick={() => setState((s) => pickDenChip(s, idx))}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              setState((s) => pickDenChip(s, idx));
                            }
                          }}
                        >
                          <rect
                            x={cx}
                            y={170}
                            width={46}
                            height={48}
                            rx={9}
                            fill={isSel ? `${col}38` : `${col}1c`}
                            stroke={isSel ? C.ink : col}
                            strokeWidth={isSel ? 2.8 : 1.8}
                          />
                          <text x={cx + 23} y={201} textAnchor="middle" fontSize={20} fontWeight={600} fill={col} pointerEvents="none">
                            {c.b}
                          </text>
                          {c.gone && (
                            <line x1={cx + 6} y1={212} x2={cx + 40} y2={176} stroke={C.derivative} strokeWidth={2.5} pointerEvents="none" />
                          )}
                        </g>
                      );
                    })}
                  </g>

                  <text x={240} y={242} textAnchor="middle" fontSize={13} fill={C.muted} pointerEvents="none">
                    denominador: 4xy
                  </text>
                  {solved && (
                    <text x={240} y={286} textAnchor="middle" fontSize={20} fontWeight={700} fill={C.tangent} pointerEvents="none">
                      {hsub("= 3x²y")}
                    </text>
                  )}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

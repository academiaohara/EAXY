"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { nat } from "../naturales-1eso/shared";

const TERMOMETRO_SRC = "/lesson/notebook/enteros-racionales-1-4esoa/termometro-congelador.png";

function TermometroFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 6} y={y - 38} width={12} height={64} rx={6} fill="#ffffff" stroke={C.ink} strokeWidth={1.6} />
      <rect x={x - 2.5} y={y - 4} width={5} height={28} fill={INK.red} fillOpacity={0.75} />
      <circle cx={x} cy={y + 28} r={9} fill={INK.red} fillOpacity={0.8} stroke={C.ink} strokeWidth={1.6} />
      {[-26, -16, -6, 4].map((dy) => (
        <line key={dy} x1={x + 6} y1={y + dy} x2={x + 11} y2={y + dy} stroke={C.ink} strokeWidth={1.2} />
      ))}
    </g>
  );
}

/**
 * Reto: simplificar y situar en la recta la expresión
 *   12 − (5 − 8 + 4) + (−3) · (−2)
 * Paso 1: cambiar los signos de los 3 términos dentro de −(5 − 8 + 4) → −5 + 8 − 4.
 * Paso 2: fijar el signo de (−3) · (−2) → +6.
 * Paso 3: situar el resultado R = 12 − 5 + 8 − 4 + 6 = 17 en la recta [−10, 22].
 */
export const INSIDE_TERMS = [5, -8, 4] as const;

const MIN_R = -10;
const MAX_R = 22;
const LEFT = 46;
const RIGHT = 444;
const xR = (v: number) => LEFT + ((v - MIN_R) / (MAX_R - MIN_R)) * (RIGHT - LEFT);
const STEP_PX = (RIGHT - LEFT) / (MAX_R - MIN_R);

export type CombinedIntegersState = {
  flipped: [boolean, boolean, boolean];
  prodSign: 1 | -1;
  r: number;
  checked: boolean;
};

export const INITIAL_COMBINED_INTEGERS: CombinedIntegersState = {
  flipped: [false, false, false],
  prodSign: -1,
  r: 0,
  checked: false,
};

const clampR = (v: unknown, fb: number) => Math.round(num(v, fb, MIN_R, MAX_R));

const validate = (raw: unknown): CombinedIntegersState => {
  const s = (raw ?? {}) as Partial<CombinedIntegersState>;
  const flipped: [boolean, boolean, boolean] =
    Array.isArray(s.flipped) && s.flipped.length === 3
      ? [s.flipped[0] === true, s.flipped[1] === true, s.flipped[2] === true]
      : [...INITIAL_COMBINED_INTEGERS.flipped];
  return {
    flipped,
    prodSign: s.prodSign === 1 ? 1 : -1,
    r: clampR(s.r, INITIAL_COMBINED_INTEGERS.r),
    checked: s.checked === true,
  };
};

export function toggleTermFlip(s: CombinedIntegersState, idx: 0 | 1 | 2): CombinedIntegersState {
  const next: [boolean, boolean, boolean] = [...s.flipped] as [boolean, boolean, boolean];
  next[idx] = !next[idx];
  return { ...s, flipped: next, checked: false };
}

export function toggleProductSign(s: CombinedIntegersState): CombinedIntegersState {
  return { ...s, prodSign: s.prodSign === 1 ? -1 : 1, checked: false };
}

/** Validador puro para el reto 12 − (5 − 8 + 4) + (−3) · (−2) = 17. */
export function checkCombinedIntegers(s: CombinedIntegersState) {
  const count = s.flipped.filter(Boolean).length;
  if (count === 0) {
    return {
      ok: false,
      message: "Has quitado el paréntesis de −(5 − 8 + 4) sin cambiar signos. Con un − delante cambian los tres términos.",
    };
  }
  if (s.flipped[0] && !s.flipped[1] && !s.flipped[2]) {
    return {
      ok: false,
      message: "Solo has cambiado el primer término (+5 → −5). El signo − delante invierte también −8 y +4.",
    };
  }
  if (count < 3) {
    return {
      ok: false,
      message: "Falta algún signo por cambiar en −(5 − 8 + 4): deben quedar −5 + 8 − 4.",
    };
  }
  if (s.prodSign !== 1) {
    return {
      ok: false,
      message: "Revisa el producto (−3) · (−2): al multiplicar dos negativos el resultado es positivo (+6).",
    };
  }
  if (s.r !== 17) {
    return {
      ok: false,
      message: `Ya tienes 12 − 5 + 8 − 4 + 6 = 17, pero has situado R en ${nat(s.r)}.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: 12 − (5 − 8 + 4) + (−3) · (−2) = 12 − 5 + 8 − 4 + 6 = 17.",
  };
}

const signChar = (n: number) => (n < 0 ? "−" : "+");

export default function A02OperacionesEnteros() {
  const [state, setState] = useNotebookState("n4a-02", INITIAL_COMBINED_INTEGERS, validate);
  const result = state.checked ? checkCombinedIntegers(state) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Sumar, anular fichas y restar el opuesto",
      beats: 3,
      tutor: {
        say: ["Con distinto signo se restan los valores absolutos y manda el mayor; restar un entero es sumar su opuesto."],
        doubts: [
          {
            id: "larga",
            label: "¿Cómo hacer 7 − 5 − 11 + 15 − 17 + 3 sin liarse?",
            message: "Agrupa positivos (7 + 15 + 3 = 25) y negativos (5 + 11 + 17 = 33), y resta: 25 − 33 = −8.",
          },
          {
            id: "resta",
            label: "¿Por qué 3 − (−5) = 8?",
            message: "Restar es sumar el opuesto: el opuesto de −5 es +5, así que 3 + 5 = 8.",
          },
        ],
      },
    },
    {
      title: "Quitar paréntesis y regla de signos",
      beats: 3,
      tutor: {
        say: ["Un menos delante del paréntesis cambia todos los signos de dentro. En productos y cocientes, un número par de negativos da positivo."],
        doubts: [
          {
            id: "parentesis",
            label: "¿En −(4 − 13 + 6 − 11) cambian todos?",
            message: "Sí: −4 + 13 − 6 + 11. Es un error clásico cambiar solo el 4.",
          },
        ],
      },
    },
    {
      title: "Operaciones combinadas con corchetes",
      beats: 3,
      tutor: {
        say: ["Sigue siempre el orden: paréntesis y corchetes de dentro hacia fuera, potencias, productos/cocientes y sumas/restas."],
        doubts: [
          {
            id: "jerarquia",
            label: "¿Qué pasa si aparece un valor absoluto dentro?",
            message: "Actúa como un paréntesis: en |3 − 3·(−7) − |5·(−8)|| calculas primero |−40| = 40 y luego 3 + 21 − 40 = −16 → 16.",
          },
        ],
      },
    },
    {
      title: "Reto: paréntesis, signos y recta",
      done: solved,
      tutor: {
        say: ["Cambia los signos al quitar −(5 − 8 + 4), elige el signo de (−3) · (−2) y arrastra R hasta el resultado final."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "−(5 − 8 + 4) = −5 + 8 − 4 y (−3) · (−2) = +6. Suma todo: 12 − 5 + 8 − 4 + 6 = 17.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-02"
      title="Operaciones con números enteros"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL_COMBINED_INTEGERS)}
    >
      {(page, beat) => {
        if (page === 0) {
          const lx = (v: number) => 54 + ((v + 4) / 14) * 372;
          return (
            <>
              <PageHeading eyebrow="Explicar · suma y resta de enteros">Sumar, fichas y restar el opuesto</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Al sumar con igual signo se suman distancias; con signo distinto se restan los valores absolutos y queda el signo del mayor:{" "}
                    <strong>(−3) + (+8) = +5</strong>.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Cada pareja <strong>+1</strong> y <strong>−1</strong> se anula. En sumas largas, agrupa por signo:
                    </p>
                    <Formula tex="7 - 5 - 11 + 15 - 17 + 3 = 25 - 33 = -8" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Restar es <strong>sumar el opuesto</strong>: <strong>a − b = a + (−b)</strong>. De 16 °C a −12 °C la temperatura baja{" "}
                      <strong>16 − (−12) = 28 °C</strong>.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fichas +1 y -1 que se anulan y resta en la recta numérica">
                    <Sketch
                      src={TERMOMETRO_SRC}
                      x={42}
                      y={248}
                      w={38}
                      h={88}
                      fallback={<TermometroFallback x={42} y={248} />}
                    />
                    <text x={36} y={36} fontSize={13.5} fontWeight={600} fill={C.ink}>
                      (+7) + (−5) = +2 (5 parejas se anulan)
                    </text>
                    {Array.from({ length: 7 }, (_, i) => {
                      const paired = i < 5;
                      return (
                        <g key={`p${i}`} opacity={paired && beat >= 1 ? 0.25 : 1}>
                          <circle cx={56 + i * 44} cy={66} r={14} fill={`${C.curve}26`} stroke={C.curve} strokeWidth={1.6} />
                          <text x={56 + i * 44} y={71} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.curve}>
                            +1
                          </text>
                        </g>
                      );
                    })}
                    {Array.from({ length: 5 }, (_, i) => (
                      <g key={`n${i}`} opacity={beat >= 1 ? 0.25 : 1}>
                        <circle cx={56 + i * 44} cy={104} r={14} fill={`${INK.red}24`} stroke={INK.red} strokeWidth={1.6} />
                        <text x={56 + i * 44} y={109} textAnchor="middle" fontSize={13} fontWeight={600} fill={INK.red}>
                          −1
                        </text>
                        {beat >= 1 && (
                          <line x1={42 + i * 44} y1={116} x2={70 + i * 44} y2={54} stroke={C.muted} strokeWidth={1.5} />
                        )}
                      </g>
                    ))}
                    {beat >= 1 && (
                      <text x={384} y={88} fontSize={15} fontWeight={700} fill={C.curve}>
                        sobran +2
                      </text>
                    )}

                    {beat >= 2 && (
                      <g>
                        <line x1={76} y1={244} x2={446} y2={244} stroke={C.ink} strokeWidth={1.8} />
                        {[-2, 0, 3, 8].map((v) => (
                          <g key={v}>
                            <line x1={lx(v)} y1={238} x2={lx(v)} y2={250} stroke={C.ink} strokeWidth={1.4} />
                            <text x={lx(v)} y={268} textAnchor="middle" fontSize={12.5} fill={C.muted}>
                              {nat(v)}
                            </text>
                          </g>
                        ))}
                        <circle cx={lx(3)} cy={244} r={5} fill={C.ink} />
                        <circle cx={lx(8)} cy={244} r={5.5} fill={C.tangent} />
                        <path
                          d={`M${lx(3)},236 Q${lx(5.5)},184 ${lx(8)},236`}
                          fill="none"
                          stroke={C.tangent}
                          strokeWidth={2.2}
                        />
                        <text x={lx(5.5)} y={196} textAnchor="middle" fontSize={13.5} fontWeight={600} fill={C.tangent}>
                          3 − (−5) = 3 + 5 = 8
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
          const terms = [4, -13, 6, -11];
          return (
            <>
              <PageHeading eyebrow="Explicar · paréntesis y regla de signos">Quitar paréntesis y regla de signos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Con <strong>+</strong> delante de un paréntesis, los signos quedan igual. Con <strong>−</strong> delante,{" "}
                    <strong>cambian todos los términos de dentro</strong>:
                  </p>
                  <Formula tex="3 - 5 + 8 - (4 - 13 + 6 - 11) = 3 - 5 + 8 - 4 + 13 - 6 + 11 = 20" />
                  <Reveal at={1} beat={beat}>
                    <p>
                      Al <strong>multiplicar</strong> o <strong>dividir</strong>: signos iguales dan <strong>+</strong>; signos distintos dan{" "}
                      <strong>−</strong>.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">
                      Con varios factores, cuenta los negativos: una cantidad <strong>par</strong> da resultado positivo; una{" "}
                      <strong>impar</strong> da negativo.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cambio de todos los signos tras un menos y tabla de la regla de signos">
                    <text x={32} y={40} fontSize={13.5} fontWeight={600} fill={C.muted}>
                      −(4 − 13 + 6 − 11) → invierte los 4 signos
                    </text>
                    <text x={44} y={88} fontSize={26} fontWeight={700} fill={INK.red}>
                      − (
                    </text>
                    {terms.map((t, i) => {
                      const val = beat >= 1 ? -t : t;
                      const x = 92 + i * 86;
                      return (
                        <g key={i}>
                          <rect
                            x={x}
                            y={56}
                            width={74}
                            height={44}
                            rx={8}
                            fill={beat >= 1 ? "#f5d85a4d" : "#264e8210"}
                            stroke={beat >= 1 ? "#d4a62a" : "#264e8238"}
                            strokeWidth={1.6}
                          />
                          <text x={x + 37} y={85} textAnchor="middle" fontSize={21} fontWeight={600} fill={val < 0 ? INK.red : C.curve}>
                            {signChar(val)}
                            {Math.abs(t)}
                          </text>
                        </g>
                      );
                    })}
                    <text x={442} y={88} fontSize={26} fontWeight={700} fill={INK.red}>
                      )
                    </text>

                    {beat >= 1 && (
                      <g>
                        {[
                          { text: "(+) · (+) = +", x: 136, y: 162, col: C.tangent },
                          { text: "(−) · (−) = +", x: 344, y: 162, col: C.tangent },
                          { text: "(+) · (−) = −", x: 136, y: 214, col: INK.red },
                          { text: "(−) · (+) = −", x: 344, y: 214, col: INK.red },
                        ].map((cell) => (
                          <g key={cell.text}>
                            <rect
                              x={cell.x - 92}
                              y={cell.y - 24}
                              width={184}
                              height={38}
                              rx={8}
                              fill={`${cell.col}14`}
                              stroke={cell.col}
                              strokeWidth={1.4}
                            />
                            <text x={cell.x} y={cell.y} textAnchor="middle" fontSize={16} fontWeight={600} fill={cell.col}>
                              {cell.text}
                            </text>
                          </g>
                        ))}
                      </g>
                    )}

                    {beat >= 2 && (
                      <text x={240} y={278} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.point}>
                        (−2) · (−3) · (−5) = −30 (3 negativos → impar → −)
                      </text>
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
              <PageHeading eyebrow="Ejemplo desarrollado · jerarquía">Operaciones combinadas</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Orden de cálculo: 1) paréntesis y corchetes de dentro hacia fuera; 2) potencias; 3) productos y cocientes de izquierda a derecha; 4) sumas y restas.
                  </p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="[(1-4) - (5-3) - (-6)] \cdot [-3 + (-7)]" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="= [(-3) - 2 + 6] \cdot (-10) = 1 \cdot (-10) = -10" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="purple">
                      Con valor absoluto: <strong>|3 − 3·(−7) − |5·(−8)||</strong> = |3 + 21 − 40| = |−16| = <strong>16</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Evaluación paso a paso de una operación combinada con corchetes">
                    <rect x={32} y={26} width={416} height={54} rx={8} fill="#264e8210" stroke={C.curve} strokeWidth={1.5} />
                    <text x={240} y={58} textAnchor="middle" fontSize={17} fontWeight={600} fill={C.ink}>
                      [(1 − 4) − (5 − 3) − (−6)] · [−3 + (−7)]
                    </text>

                    {beat >= 1 && (
                      <g>
                        <line x1={148} y1={80} x2={148} y2={112} stroke={C.muted} strokeWidth={1.5} />
                        <line x1={368} y1={80} x2={368} y2={112} stroke={C.muted} strokeWidth={1.5} />
                        <rect x={44} y={112} width={208} height={48} rx={8} fill={`${C.point}16`} stroke={C.point} strokeWidth={1.6} />
                        <text x={148} y={142} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.point}>
                          (−3) − 2 + 6 = 1
                        </text>
                        <rect x={284} y={112} width={156} height={48} rx={8} fill={`${INK.red}16`} stroke={INK.red} strokeWidth={1.6} />
                        <text x={362} y={142} textAnchor="middle" fontSize={16} fontWeight={600} fill={INK.red}>
                          −3 − 7 = −10
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <line x1={148} y1={160} x2={240} y2={198} stroke={C.tangent} strokeWidth={1.6} />
                        <line x1={362} y1={160} x2={240} y2={198} stroke={C.tangent} strokeWidth={1.6} />
                        <rect x={128} y={198} width={224} height={50} rx={10} fill={`${C.tangent}1c`} stroke={C.tangent} strokeWidth={2} />
                        <text x={240} y={229} textAnchor="middle" fontSize={19} fontWeight={700} fill={C.tangent}>
                          1 · (−10) = −10
                        </text>
                        <text x={240} y={282} textAnchor="middle" fontSize={13.5} fill={C.muted}>
                          −3(4 − 2) − 4(3 − 8) − [4·(−5)]·[(−3)·11] = −6 + 20 − 660 = −646
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const rPx = xR(state.r);
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Paréntesis, signos y recta</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Simplifica manipulando los signos y lleva <strong>R</strong> hasta el resultado en la recta:
                </p>
                <Formula tex="12 - (5 - 8 + 4) + (-3)\cdot(-2)" />
                <div
                  data-notebook-interactive="true"
                  role="group"
                  aria-label="Términos sin paréntesis y signo del producto"
                  style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.35em", margin: "0.4em 0 0.7em", fontSize: "1.15em" }}
                >
                  <span>12</span>
                  {INSIDE_TERMS.map((t, i) => {
                    const idx = i as 0 | 1 | 2;
                    const val = state.flipped[idx] ? -t : t;
                    return (
                      <button
                        key={i}
                        type="button"
                        aria-label={`Cambiar signo del término ${i + 1}`}
                        aria-pressed={state.flipped[idx]}
                        onClick={() => setState((s) => toggleTermFlip(s, idx))}
                        style={{
                          font: "inherit",
                          padding: "0.18em 0.45em",
                          borderRadius: 7,
                          border: `2px solid ${state.flipped[idx] ? "#d4a62a" : `${C.point}66`}`,
                          background: state.flipped[idx] ? "#f5d85a44" : "#7e3fa012",
                          color: val < 0 ? INK.red : C.curve,
                          cursor: "pointer",
                        }}
                      >
                        {signChar(val)} {Math.abs(t)}
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    aria-label={`Signo del producto: ${state.prodSign > 0 ? "+" : "−"}`}
                    onClick={() => setState((s) => toggleProductSign(s))}
                    style={{
                      font: "inherit",
                      padding: "0.18em 0.5em",
                      borderRadius: 7,
                      border: `2px solid ${state.prodSign > 0 ? C.tangent : INK.red}`,
                      background: state.prodSign > 0 ? `${C.tangent}18` : `${INK.red}18`,
                      color: state.prodSign > 0 ? C.tangent : INK.red,
                      cursor: "pointer",
                    }}
                  >
                    {state.prodSign > 0 ? "+ 6" : "− 6"}
                  </button>
                </div>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: situar el resultado R en la recta numérica">
                  <g pointerEvents="none">
                    <text x={240} y={56} textAnchor="middle" fontSize={14} fill={C.muted}>
                      Pulsa los términos del paréntesis y el signo de (−3) · (−2) a la izquierda,
                    </text>
                    <text x={240} y={76} textAnchor="middle" fontSize={14} fill={C.muted}>
                      y arrastra R en la recta hasta el resultado exacto.
                    </text>
                    <line x1={LEFT - 14} y1={210} x2={RIGHT + 14} y2={210} stroke={C.ink} strokeWidth={1.8} />
                    <path d={`M${RIGHT + 14},210 l-8,-4 v8 z`} fill={C.ink} />
                    {Array.from({ length: MAX_R - MIN_R + 1 }, (_, i) => {
                      const v = MIN_R + i;
                      const major = v % 4 === 0 || v === 17;
                      const showLabel = v % 4 === 0;
                      const px = xR(v);
                      return (
                        <g key={v}>
                          <line x1={px} y1={130} x2={px} y2={210} stroke="#dbe2f0" strokeWidth={showLabel ? 1.3 : 0.7} />
                          <line
                            x1={px}
                            y1={210 - (major && showLabel ? 8 : 4)}
                            x2={px}
                            y2={210 + (major && showLabel ? 8 : 4)}
                            stroke={C.ink}
                            strokeWidth={showLabel ? 1.5 : 0.9}
                          />
                          {showLabel && (
                            <text x={px} y={238} textAnchor="middle" fontSize={12.5} fill={C.muted}>
                              {nat(v)}
                            </text>
                          )}
                        </g>
                      );
                    })}
                    <line x1={xR(0)} y1={124} x2={xR(0)} y2={218} stroke={C.ink} strokeWidth={1.8} />
                    <text x={rPx} y={144} textAnchor="middle" fontSize={15} fontWeight={700} fill={solved ? C.tangent : C.point}>
                      R = {nat(state.r)}
                    </text>
                    <line x1={rPx} y1={154} x2={rPx} y2={210} stroke={solved ? C.tangent : C.point} strokeDasharray="4 4" strokeWidth={1.5} />
                  </g>
                  <DraggablePoint
                    x={rPx}
                    y={210}
                    label="R"
                    color={solved ? C.tangent : C.point}
                    step={STEP_PX}
                    onMove={(mx) => {
                      const next = clampR(MIN_R + ((mx - LEFT) / (RIGHT - LEFT)) * (MAX_R - MIN_R), state.r);
                      setState((s) => ({ ...s, r: next, checked: false }));
                    }}
                  />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

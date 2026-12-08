"use client";

import type { KeyboardEvent } from "react";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { C, Line, Tag } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";

/* ---------- Balanza de dos platos con cajas x, cajas y y pesas de 1 ---------- */

/** Lo que hay en un plato: cajas x, cajas y, `u` pesas sueltas o `g` grupos «y + n» que vienen de sustituir una x. */
type Tok = "x" | "y" | { u: number } | { g: number };

const BOX = 22;
const CUBE = 11;
const CG = 2;
const GAP = 6;
const PAD = 4;

const cubesW = (n: number) => Math.max(1, Math.ceil(n / 2)) * (CUBE + CG) - CG;
const tokW = (t: Tok) =>
  t === "x" || t === "y" ? BOX : "u" in t ? (t.u ? cubesW(t.u) : 0) : BOX + 4 + cubesW(t.g) + 2 * PAD;

function Cubes({ n, x0, base }: { n: number; x0: number; base: number }) {
  const rows = n > 1 ? 2 : 1;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const col = Math.floor(i / rows);
        const row = i % rows;
        return (
          <rect
            key={i}
            x={x0 + col * (CUBE + CG)}
            y={base - CUBE - row * (CUBE + CG)}
            width={CUBE}
            height={CUBE}
            rx={2}
            fill={`${C.secant}77`}
            stroke={C.secant}
          />
        );
      })}
    </g>
  );
}

const pressKey = (fn: () => void) => (event: KeyboardEvent) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  event.preventDefault();
  event.stopPropagation();
  fn();
};

function Box({ x0, base, kind, onPress, label }: { x0: number; base: number; kind: "x" | "y"; onPress?: () => void; label?: string }) {
  const color = kind === "x" ? C.point : C.curve;
  const body = (
    <>
      <rect x={x0} y={base - BOX} width={BOX} height={BOX} rx={4} fill={`${color}40`} stroke={color} strokeWidth={onPress ? 2.4 : 1.6} />
      <text x={x0 + BOX / 2} y={base - BOX / 2 + 5} textAnchor="middle" fontSize={15} fontWeight={700} fill={color} pointerEvents="none">
        {kind}
      </text>
    </>
  );
  if (!onPress) return body;
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={label}
      data-notebook-interactive="true"
      style={{ cursor: "pointer" }}
      onClick={onPress}
      onKeyDown={pressKey(onPress)}
    >
      {body}
    </g>
  );
}

function PanItems({
  items,
  cx,
  base,
  onX,
  onY,
  xLabel,
  yLabel,
}: {
  items: Tok[];
  cx: number;
  base: number;
  onX?: () => void;
  onY?: () => void;
  xLabel?: string;
  yLabel?: string;
}) {
  const shown = items.filter((t) => tokW(t) > 0);
  const total = shown.reduce((acc, t) => acc + tokW(t), 0) + GAP * Math.max(0, shown.length - 1);
  const starts = shown.map((_, i) =>
    shown.slice(0, i).reduce((acc, t) => acc + tokW(t) + GAP, cx - total / 2),
  );
  return (
    <g>
      {shown.map((t, i) => {
        const x0 = starts[i]!;
        if (t === "x" || t === "y") {
          const press = t === "x" ? onX : onY;
          return <Box key={i} x0={x0} base={base} kind={t} onPress={press} label={t === "x" ? xLabel : yLabel} />;
        }
        if ("u" in t) return <Cubes key={i} n={t.u} x0={x0} base={base} />;
        return (
          <g key={i}>
            <rect
              x={x0}
              y={base - BOX - PAD}
              width={tokW(t)}
              height={BOX + PAD + 2}
              rx={6}
              fill={`${C.point}12`}
              stroke={C.point}
              strokeDasharray="4 3"
            />
            <Box x0={x0 + PAD} base={base} kind="y" />
            <Cubes n={t.g} x0={x0 + PAD + BOX + 4} base={base} />
          </g>
        );
      })}
    </g>
  );
}

/** Balanza de mesa (platos apoyados sobre el brazo); siempre en equilibrio porque solo mostramos igualdades. */
function Balance({
  cx,
  beamY,
  arm,
  half,
  left,
  right,
  caption,
  onLeftX,
  onRightY,
  xLabel,
  yLabel,
}: {
  cx: number;
  beamY: number;
  arm: number;
  half: number;
  left: Tok[];
  right: Tok[];
  caption: string;
  onLeftX?: () => void;
  onRightY?: () => void;
  xLabel?: string;
  yLabel?: string;
}) {
  const plateY = beamY - 24;
  const lx = cx - arm;
  const rx = cx + arm;
  return (
    <g>
      <path d={`M${cx},${beamY} L${cx - 22},${beamY + 30} H${cx + 22} Z`} fill="#264e8218" stroke={C.ink} />
      <line x1={cx - 40} y1={beamY + 30} x2={cx + 40} y2={beamY + 30} stroke={C.ink} strokeWidth={2} />
      <line x1={lx} y1={beamY} x2={rx} y2={beamY} stroke={C.ink} strokeWidth={5} strokeLinecap="round" />
      <circle cx={cx} cy={beamY} r={5} fill={C.ink} />
      {[lx, rx].map((px) => (
        <g key={px}>
          <line x1={px} y1={plateY} x2={px} y2={beamY} stroke={C.ink} strokeWidth={3} />
          <line x1={px - half} y1={plateY} x2={px + half} y2={plateY} stroke={C.ink} strokeWidth={4} strokeLinecap="round" />
        </g>
      ))}
      <text x={cx} y={plateY + 4} textAnchor="middle" fontSize={15} fill={C.muted}>
        {caption}
      </text>
      <PanItems items={left} cx={lx} base={plateY - 3} onX={onLeftX} xLabel={xLabel} />
      <PanItems items={right} cx={rx} base={plateY - 3} onY={onRightY} yLabel={yLabel} />
    </g>
  );
}

const MAIN = { cx: 240, beamY: 146, arm: 150, half: 78 };
const SECOND = { cx: 240, beamY: 284, arm: 110, half: 62 };

/* ---------- Reto: 2x + y = 12 y x = y + 3 en la balanza ---------- */

const K = 3; // x = y + 3
export type SubState = { lx: number; ly: number; lu: number; ru: number; back: boolean; wrong: string | null; checked: boolean };
export const INITIAL_SUB: SubState = { lx: 2, ly: 1, lu: 0, ru: 12, back: false, wrong: null, checked: false };

const isInt = (v: unknown, hi: number): v is number => typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= hi;

/** Acepta solo estados coherentes (la balanza en equilibrio con x = 5 e y = 2); cualquier otro, también los antiguos, vuelve al inicio. */
const validate = (raw: unknown): SubState => {
  const s = (raw ?? {}) as Partial<SubState>;
  if (!isInt(s.lx, 2) || !isInt(s.ly, 3) || !isInt(s.lu, 6) || !isInt(s.ru, 12)) return INITIAL_SUB;
  if (s.ly < 1 || 5 * s.lx + 2 * s.ly + s.lu !== s.ru) return INITIAL_SUB;
  const solvedMain = s.lx === 0 && s.lu === 0 && s.ly === 1;
  return {
    lx: s.lx,
    ly: s.ly,
    lu: s.lu,
    ru: s.ru,
    back: s.back === true && solvedMain,
    wrong: typeof s.wrong === "string" ? s.wrong : null,
    checked: s.checked === true,
  };
};

const term = (n: number, letter: string) => (n === 1 ? letter : `${n}${letter}`);
export const leftTex = (s: Pick<SubState, "lx" | "ly" | "lu">) =>
  [s.lx ? term(s.lx, "x") : "", s.ly ? term(s.ly, "y") : "", s.lu ? String(s.lu) : ""].filter(Boolean).join(" + ");

/** Corrección del reto: dice qué paso de la sustitución falta. */
export function checkSubstitutionScale(s: Pick<SubState, "lx" | "ly" | "lu" | "ru" | "back">) {
  if (s.lx > 0) {
    return {
      ok: false,
      message: `Quedan ${s.lx === 1 ? "una caja x" : `${s.lx} cajas x`} en la 1.ª balanza. La 2.ª dice x = y + 3: cambia cada caja x por una caja y y 3 pesas.`,
    };
  }
  if (s.lu > 0) {
    return {
      ok: false,
      message: `Ya no hay x: la balanza dice ${leftTex(s)} = ${s.ru}. Quita pesas de los dos platos hasta que junto a las cajas y no quede ninguna.`,
    };
  }
  if (s.ly > 1) {
    return {
      ok: false,
      message: `La balanza dice ${s.ly}y = ${s.ru}. Reparte los dos platos en ${s.ly} grupos iguales para dejar una caja y sola.`,
    };
  }
  if (!s.back) {
    return {
      ok: false,
      message: `Ya sabes que y = ${s.ru}. Falta x: en la 2.ª balanza, cambia la caja y por las ${s.ru} pesas que vale.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: y = 2 y x = 2 + 3 = 5. Comprobación: 2 · 5 + 2 = 12 y 5 − 2 = 3.",
  };
}

const mainLeft = (s: SubState): Tok[] => [
  ...Array.from({ length: s.lx }, () => "x" as const),
  ...Array.from({ length: s.ly }, () => "y" as const),
  { u: s.lu },
];

export default function E39MetodoSustitucion() {
  const [state, setState] = useNotebookState("n2e-39", INITIAL_SUB, validate);
  const result = state.checked ? checkSubstitutionScale(state) : state.wrong ? { ok: false, message: state.wrong } : null;
  const solved = state.checked && result?.ok === true;

  const act = (next: Partial<SubState>) => setState((s) => ({ ...s, ...next, wrong: null, checked: false }));
  const fail = (wrong: string) => setState((s) => ({ ...s, wrong, checked: false }));

  const substituteX = () => {
    if (state.lx === 0) return;
    act({ lx: state.lx - 1, ly: state.ly + 1, lu: state.lu + K });
  };
  const removeUnit = () => {
    if (state.lu === 0) {
      fail(
        state.lx > 0
          ? "En el plato de las cajas no hay pesas que quitar. Primero cambia una caja x por y + 3."
          : "Junto a las cajas y ya no quedan pesas que quitar.",
      );
      return;
    }
    act({ lu: state.lu - 1, ru: state.ru - 1 });
  };
  const divide = () => {
    if (state.lx > 0) return fail("Aún hay cajas x: las cajas no son todas iguales y no se pueden repartir en grupos.");
    if (state.lu > 0) return fail("Antes de repartir, quita las pesas que acompañan a las cajas y.");
    if (state.ly === 1) return fail("Ya hay una sola caja y en el plato.");
    act({ ly: 1, ru: state.ru / state.ly });
  };
  const backSubstitute = () => {
    if (!(state.lx === 0 && state.lu === 0 && state.ly === 1)) {
      fail("Aún no sabes cuánto pesa una caja y: termina antes la 1.ª balanza.");
      return;
    }
    act({ back: true });
  };

  const pages: NotebookPage[] = [
    {
      title: "Sustituir: cambiar x por lo que vale",
      beats: 3,
      tutor: {
        say: ["Si una ecuación dice cuánto vale x en función de y, cámbiala en la otra para quedarte con una sola letra."],
        doubts: [
          {
            id: "objetivo",
            label: "¿Por qué sustituimos?",
            message: "Porque una ecuación con una sola incógnita ya sabemos resolverla.",
          },
        ],
      },
    },
    {
      title: "El método en cuatro pasos",
      tutor: {
        say: ["Despeja, sustituye, resuelve y vuelve. Elige la incógnita con coeficiente 1 o −1 para no tener fracciones."],
        doubts: [
          {
            id: "parentesis",
            label: "¿Son obligatorios los paréntesis?",
            message: "Sí: si sustituyes x = 8 − 2y en 3x, el 3 multiplica a toda la expresión: 3(8 − 2y).",
          },
        ],
      },
    },
    {
      title: "Paréntesis: cada x trae su + 2",
      beats: 3,
      tutor: {
        say: ["El número de fuera multiplica a cada sumando del paréntesis."],
        doubts: [
          {
            id: "error",
            label: "¿Cuál es el fallo más habitual?",
            message: "Escribir 2y + 2 en lugar de 2(y + 2) = 2y + 4, olvidando multiplicar el 2 por el término independiente.",
          },
        ],
      },
    },
    {
      title: "Reto: resuelve sustituyendo en la balanza",
      done: solved,
      tutor: {
        say: ["Cambia cada caja x por y + 3, quita pesas iguales de los dos platos, reparte y, al final, vuelve a la 2.ª balanza para hallar x."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Al cambiar las dos x queda 3y + 6 = 12. Quita 6 pesas de cada plato y reparte en 3 grupos.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n2e-39"
      title="Método de sustitución"
      level="2.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL_SUB)}
    >
      {(page, beat) => {
        if (page === 0) {
          const left: Tok[] = beat === 0 ? ["x", "y"] : beat === 1 ? [{ g: 2 }, "y"] : ["y", "y"];
          const right: Tok[] = [{ u: beat >= 2 ? 6 : 8 }];
          return (
            <>
              <PageHeading eyebrow="Explicar · cambiar una letra por su valor">Sustituir: cambiar x por lo que vale</PageHeading>
              <div className="nb-columns">
                <div>
                  <Formula tex="\begin{cases} x + y = 8 \\ x = y + 2 \end{cases}" />
                  <p>La 2.ª balanza dice que una caja x pesa lo mismo que una caja y y 2 pesas.</p>
                  <Reveal at={1} beat={beat}>
                    <p>En la 1.ª cambiamos la caja x por eso mismo. Sigue en equilibrio y ya solo hay y:</p>
                    <Formula tex="(y + 2) + y = 8" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Quitamos 2 pesas de cada plato: 2y = 6, así que y = 3. Volvemos a la 2.ª:</p>
                    <Formula tex="x = 3 + 2 = 5" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Balanzas de x + y = 8 y x = y + 2: la caja x se cambia por y + 2">
                    <Balance {...MAIN} left={left} right={right} caption="1.ª ecuación" />
                    <Balance {...SECOND} left={["x"]} right={["y", { u: 2 }]} caption="x = y + 2" />
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          return (
            <>
              <PageHeading eyebrow="Ejemplo desarrollado · despejar, sustituir, resolver, volver">El método en cuatro pasos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Formula tex="\begin{cases} 3x - y = 3 \\ x + 2y = 8 \end{cases}" />
                  <WorkedSteps
                    id="e39-sustitucion"
                    steps={[
                      { tex: "x = 8 - 2y", reason: "1. Despejamos x en la 2.ª ecuación: tiene coeficiente 1 y no salen fracciones." },
                      { tex: "3(8 - 2y) - y = 3", reason: "2. Sustituimos en la 1.ª, con paréntesis: el 3 multiplica a todo." },
                      { tex: "24 - 6y - y = 3 \\;\\Rightarrow\\; -7y = -21 \\;\\Rightarrow\\; y = 3", reason: "3. Resolvemos la ecuación, que ya tiene una sola incógnita." },
                      { tex: "x = 8 - 2 \\cdot 3 = 2", reason: "4. Volvemos a la expresión despejada para hallar x." },
                      { tex: "3 \\cdot 2 - 3 = 3, \\qquad 2 + 2 \\cdot 3 = 8", reason: "Comprobamos en las dos ecuaciones del sistema." },
                    ]}
                  />
                </div>
                <div>
                  <CartesianPlane label="Las rectas 3x − y = 3 y x + 2y = 8 se cortan en (2, 3)" xMin={-1} xMax={5} yMin={-1} yMax={6}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Line plot={plot} through={[1, 0]} slope={3} color={C.curve} />
                        <Tag plot={plot} x={2.8} y={5.4} text="3x − y = 3" color={C.curve} side={-1} dy={-6} />
                        <Line plot={plot} through={[0, 4]} slope={-0.5} color={C.secant} />
                        <Tag plot={plot} x={-0.5} y={4.25} text="x + 2y = 8" color={C.secant} side={1} dy={-10} />
                        <circle cx={plot.x(2)} cy={plot.y(3)} r={6} fill={C.tangent} />
                        <Tag plot={plot} x={2} y={3} text="(2, 3)" color={C.tangent} side={1} dy={-4} />
                      </g>
                    )}
                  </CartesianPlane>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          const left: Tok[] = beat === 0 ? ["x", "x", "y"] : beat === 1 ? [{ g: 2 }, { g: 2 }, "y"] : ["y", "y", "y"];
          const right: Tok[] = [{ u: beat >= 2 ? 3 : 7 }];
          return (
            <>
              <PageHeading eyebrow="Explicar · error frecuente">Paréntesis: cada x trae su + 2</PageHeading>
              <div className="nb-columns">
                <div>
                  <Formula tex="\begin{cases} 2x + y = 7 \\ x = y + 2 \end{cases}" />
                  <p>Ahora hay dos cajas x en la 1.ª balanza.</p>
                  <Reveal at={1} beat={beat}>
                    <p>Las dos se cambian por y + 2, y cada una trae sus 2 pesas:</p>
                    <Formula tex="2(y + 2) + y = 7 \;\Rightarrow\; 3y + 4 = 7" />
                    <Note tone="red">2(y + 2) = 2y + 4, no 2y + 2: el 2 multiplica también al 2 del paréntesis.</Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Quitamos 4 pesas de cada plato: 3y = 3, y = 1. Y x = 1 + 2 = 3.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Balanzas de 2x + y = 7 y x = y + 2: cada caja x se cambia por y + 2">
                    <Balance {...MAIN} left={left} right={right} caption="1.ª ecuación" />
                    <Balance {...SECOND} left={["x"]} right={["y", { u: 2 }]} caption="x = y + 2" />
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const secondRight: Tok[] = state.back ? [{ u: state.ru + K }] : ["y", { u: K }];
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reto: resuelve sustituyendo en la balanza</PageHeading>
            <div className="nb-columns">
              <div>
                <Formula tex="\begin{cases} 2x + y = 12 \\ x - y = 3 \end{cases}" />
                <p>
                  Despejada, la 2.ª es <strong>x = y + 3</strong> (balanza de abajo). Pulsa una caja <strong>x</strong> de la balanza de arriba
                  para sustituirla. Cuando sepas y, pulsa la caja <strong>y</strong> de abajo.
                </p>
                <Formula tex={`${leftTex(state)} = ${state.ru}`} />
                <div className="nb-controls" data-notebook-interactive="true" style={{ flexWrap: "wrap" }}>
                  <button type="button" onClick={removeUnit}>
                    Quitar una pesa de cada plato
                  </button>
                  <button type="button" onClick={divide}>
                    Repartir en grupos iguales
                  </button>
                  <button type="button" onClick={() => setState((s) => ({ ...s, wrong: null, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: balanzas de 2x + y = 12 y x = y + 3" data-notebook-interactive="true">
                  <Balance
                    {...MAIN}
                    left={mainLeft(state)}
                    right={[{ u: state.ru }]}
                    caption="1.ª ecuación"
                    onLeftX={substituteX}
                    xLabel="Cambiar esta caja x por una caja y y 3 pesas"
                  />
                  <Balance
                    {...SECOND}
                    left={["x"]}
                    right={secondRight}
                    caption="x = y + 3"
                    onRightY={state.back ? undefined : backSubstitute}
                    yLabel="Cambiar la caja y por su valor"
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

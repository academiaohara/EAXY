"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";

/** Medidas de las fichas: x es largo, 1 es corto. */
const X = 70,
  U = 18;

/** Fichas en fila: `sq` cuadrados x², `x` tiras x, `u` cuadraditos 1. */
function Tiles({ x0, y0, sq = 0, x = 0, u = 0, color = C.curve }: { x0: number; y0: number; sq?: number; x?: number; u?: number; color?: string }) {
  let cx = x0;
  const out = [];
  for (let i = 0; i < sq; i += 1) {
    out.push(<rect key={`s${i}`} x={cx} y={y0} width={X} height={X} fill={`${C.point}44`} stroke={C.point} strokeWidth={1.6} />);
    cx += X + 6;
  }
  for (let i = 0; i < x; i += 1) {
    out.push(<rect key={`x${i}`} x={cx} y={y0} width={U} height={X} fill={`${color}55`} stroke={color} strokeWidth={1.6} />);
    cx += U + 5;
  }
  for (let i = 0; i < u; i += 1) {
    out.push(<rect key={`u${i}`} x={cx + (i % 2) * (U + 3)} y={y0 + X - U - Math.floor(i / 2) * (U + 3)} width={U} height={U} fill={`${C.secant}66`} stroke={C.secant} />);
  }
  return <g>{out}</g>;
}

type State = { x: number; u: number; checked: boolean };
const INITIAL: State = { x: 0, u: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { x: Math.round(num(s.x, 0, 0, 6)), u: Math.round(num(s.u, 0, 0, 12)), checked: s.checked === true };
};

/** Reto: construir 2(x + 3) = 2x + 6 con fichas. */
export function checkDouble(x: number, u: number) {
  if (x === 2 && u === 6) return { ok: true, message: "Conseguido: 2(x + 3) = 2 · x + 2 · 3 = 2x + 6. El 2 multiplica a los dos sumandos." };
  if (x === 2 && u === 3) return { ok: false, message: "Tienes 2x + 3: has duplicado la x pero no el 3. El doble afecta a todo el paréntesis." };
  if (x === 1 && u === 3) return { ok: false, message: "Eso es x + 3, una sola vez. Te piden el doble." };
  const expr =
    x === 0 && u === 0
      ? "0"
      : [x ? (x === 1 ? "x" : `${x}x`) : "", u ? String(u) : ""].filter(Boolean).join(" + ");
  return { ok: false, message: `Tienes ${expr}. El doble de x + 3 son dos tiras x y dos veces 3 cuadraditos.` };
}

export default function N38Monomios() {
  const [state, setState] = useNotebookState("n1e-38", INITIAL, validate);
  const result = state.checked ? checkDouble(state.x, state.u) : null;

  const pages: NotebookPage[] = [
    {
      title: "Expresiones algebraicas",
      beats: 3,
      tutor: {
        say: ["Como no sabemos cuánto vale x, las operaciones quedan indicadas."],
        doubts: [
          {
            id: "fichas",
            label: "¿Qué son las fichas?",
            message: "Una tira larga vale x; un cuadradito vale 1. Así se ve lo que dice la expresión.",
          },
        ],
      },
    },
    {
      title: "Sumar semejantes",
      beats: 3,
      tutor: {
        say: ["Solo se suman monomios semejantes: los de la misma parte literal."],
        doubts: [
          {
            id: "grado",
            label: "¿Qué es el grado?",
            message: "La suma de los exponentes de la parte literal: 5xy³ tiene grado 4.",
          },
        ],
      },
    },
    {
      title: "Multiplicar monomios",
      beats: 3,
      tutor: {
        say: ["Se multiplican los coeficientes y se suman los exponentes de cada letra."],
        doubts: [
          {
            id: "suma",
            label: "¿Al sumar también se suman exponentes?",
            message: "No: 3x + 2x = 5x. Los exponentes solo se suman al multiplicar.",
          },
        ],
      },
    },
    {
      title: "Reto: construye 2(x + 3)",
      done: result?.ok === true,
      tutor: {
        say: ["Añade o quita fichas hasta tener el doble de x + 3."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "x + 3 es una tira y tres cuadraditos. El doble es eso dos veces.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-38"
      title="Expresiones algebraicas y monomios"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · operaciones indicadas">Expresiones algebraicas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un número: x. Una tira.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El siguiente: x + 1. La tira y un cuadradito.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>El doble del siguiente: 2(x + 1) = 2x + 2.</p>
                    <Note tone="green">El paréntesis indica que el doble afecta a todo: no es 2x + 1.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fichas de x, x + 1 y 2(x + 1)">
                    <Tiles x0={40} y0={30} x={1} />
                    <text x={100} y={70} fontSize={18} fill={C.ink}>
                      x
                    </text>
                    {beat >= 1 && (
                      <>
                        <Tiles x0={180} y0={30} x={1} u={1} />
                        <text x={240} y={70} fontSize={18} fill={C.ink}>
                          x + 1
                        </text>
                      </>
                    )}
                    {beat >= 2 && (
                      <>
                        <rect x={30} y={140} width={150} height={96} rx={8} fill="none" stroke={C.muted} strokeDasharray="4 4" />
                        <Tiles x0={40} y0={153} x={1} u={1} />
                        <Tiles x0={100} y0={153} x={1} u={1} />
                        <text x={200} y={195} fontSize={18} fill={C.ink}>
                          2(x + 1) = 2x + 2
                        </text>
                      </>
                    )}
                  </svg>
                  <p className="nb-caption">Tira: x. Cuadradito: 1.</p>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · misma parte literal">Sumar semejantes</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>3x + 2x: tres tiras y dos tiras son cinco tiras.</p>
                    <Formula tex="3x + 2x = 5x" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>x² y x no son semejantes: un cuadrado grande no es una tira.</p>
                    <Formula tex="x^2 + 3x \text{ no se reduce}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Se suman los coeficientes; la parte literal se queda igual.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tres tiras más dos tiras, y un cuadrado con tres tiras">
                    <Tiles x0={40} y0={30} x={3} />
                    <Tiles x0={130} y0={30} x={2} color={C.tangent} />
                    <text x={200} y={70} fontSize={18} fill={C.ink}>
                      = 5x
                    </text>
                    {beat >= 1 && (
                      <>
                        <Tiles x0={40} y0={170} sq={1} x={3} />
                        <text x={210} y={210} fontSize={18} fill={C.ink}>
                          x² + 3x
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · área de un rectángulo">Multiplicar monomios</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">2x · 3x</p>
                  <Reveal at={0} beat={beat}>
                    <p>Un rectángulo de lados 2x y 3x.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Dentro caben 2 · 3 = 6 cuadrados de lado x.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="2x \cdot 3x = (2 \cdot 3)(x \cdot x) = 6x^2" />
                    <Note tone="green">Coeficientes multiplicados; exponentes de la x sumados: x¹ · x¹ = x².</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Rectángulo de 2x por 3x con seis cuadrados x²">
                    {Array.from({ length: 6 }, (_, k) => (
                      <rect
                        key={k}
                        x={120 + (k % 3) * X}
                        y={60 + Math.floor(k / 3) * X}
                        width={X}
                        height={X}
                        fill={beat >= 1 ? `${C.point}44` : "#fffef7"}
                        stroke={C.point}
                        strokeWidth={beat >= 1 ? 1.6 : 0}
                      />
                    ))}
                    <rect x={120} y={60} width={3 * X} height={2 * X} fill="none" stroke={C.ink} strokeWidth={2} />
                    <text x={120 + 1.5 * X} y={50} textAnchor="middle" fontSize={18} fill={C.ink}>
                      3x
                    </text>
                    <text x={110} y={60 + X + 6} textAnchor="end" fontSize={18} fill={C.ink}>
                      2x
                    </text>
                    {beat >= 2 && (
                      <text x={120 + 1.5 * X} y={60 + 2 * X + 36} textAnchor="middle" fontSize={20} fontWeight={600} fill={C.point}>
                        6x²
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        const btn = (label: string, key: "x" | "u", d: number, max: number) => (
          <button
            type="button"
            disabled={(d < 0 && state[key] <= 0) || (d > 0 && state[key] >= max)}
            onClick={() => setState((s) => ({ ...s, [key]: s[key] + d, checked: false }))}
          >
            {label}
          </button>
        );
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Construye 2(x + 3)</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Añade o quita fichas hasta que la mesa muestre 2(x + 3).</p>
                <div className="nb-controls" data-notebook-interactive>
                  {btn("+ tira x", "x", 1, 6)}
                  {btn("− tira x", "x", -1, 6)}
                </div>
                <div className="nb-controls" data-notebook-interactive>
                  {btn("+ cuadradito 1", "u", 1, 12)}
                  {btn("− cuadradito 1", "u", -1, 12)}
                </div>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: mesa de fichas">
                  <rect x={20} y={30} width={440} height={200} rx={10} fill="#264e8208" stroke="#264e8233" />
                  <Tiles x0={40} y0={90} x={state.x} u={state.u} color={solved ? C.tangent : C.curve} />
                  <text x={240} y={270} textAnchor="middle" fontSize={20} fontWeight={600} fill={solved ? C.tangent : C.ink}>
                    {state.x === 0 && state.u === 0
                      ? "mesa vacía"
                      : [state.x ? (state.x === 1 ? "x" : `${state.x}x`) : "", state.u ? String(state.u) : ""].filter(Boolean).join(" + ")}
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

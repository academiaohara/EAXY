"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, INK, PageHeading, type Plot } from "../primitives";
import { useNotebookState } from "../state";
import { C, Line, Tag } from "../kit";
import { useTween } from "../tween";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const X_MIN = -1;
const X_MAX = 7;
const Y_MIN = -2;
const Y_MAX = 6;

/** P es el punto solución; A y B construyen la recta de x − y = 1. */
type State = { x: number; y: number; ax: number; ay: number; bx: number; by: number; checked: boolean };
const INITIAL: State = { x: 1, y: 1, ax: 1, ay: 3, bx: 4, by: 1, checked: false };

const clampX = (v: number) => Math.max(X_MIN, Math.min(X_MAX, Math.round(v)));
const clampY = (v: number) => Math.max(Y_MIN, Math.min(Y_MAX, Math.round(v)));

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    x: Math.round(num(s.x, INITIAL.x, X_MIN, X_MAX)),
    y: Math.round(num(s.y, INITIAL.y, Y_MIN, Y_MAX)),
    ax: Math.round(num(s.ax, INITIAL.ax, X_MIN, X_MAX)),
    ay: Math.round(num(s.ay, INITIAL.ay, Y_MIN, Y_MAX)),
    bx: Math.round(num(s.bx, INITIAL.bx, X_MIN, X_MAX)),
    by: Math.round(num(s.by, INITIAL.by, Y_MIN, Y_MAX)),
    checked: s.checked === true,
  };
};

/** Comprueba solo el punto P frente a x + y = 5 y x − y = 1. */
export function checkSystemPoint(x: number, y: number) {
  const sum = x + y;
  const diff = x - y;
  const ok1 = Math.abs(sum - 5) < 1e-9;
  const ok2 = Math.abs(diff - 1) < 1e-9;

  if (!ok1 && !ok2) {
    return {
      ok: false,
      message: `En P(${es(x)}, ${es(y)}), ${es(x)} + ${es(y)} = ${es(sum)} ≠ 5 y ${es(x)} − ${es(y)} = ${es(diff)} ≠ 1. P no está en ninguna de las dos rectas: busca su cruce.`,
    };
  }
  if (!ok1) {
    return {
      ok: false,
      message: `P(${es(x)}, ${es(y)}) cumple x − y = 1, pero ${es(x)} + ${es(y)} = ${es(sum)} ≠ 5. Sigue la recta naranja hasta cortar a la azul.`,
    };
  }
  if (!ok2) {
    return {
      ok: false,
      message: `P(${es(x)}, ${es(y)}) cumple x + y = 5, pero ${es(x)} − ${es(y)} = ${es(diff)} ≠ 1. Sigue la recta azul hasta cortar a la naranja.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: el punto de corte P(3, 2) cumple 3 + 2 = 5 y 3 − 2 = 1 a la vez.",
  };
}

/** Reto completo: primero la recta de x − y = 1 (puntos A y B) y después el punto P. */
export function checkSystemBuild(s: Omit<State, "checked">) {
  for (const [name, px, py] of [
    ["A", s.ax, s.ay],
    ["B", s.bx, s.by],
  ] as const) {
    if (px - py !== 1) {
      return {
        ok: false,
        message: `${name}(${es(px)}, ${es(py)}) no está en la recta de x − y = 1: ${es(px)} − ${es(py)} = ${es(px - py)}.`,
      };
    }
  }
  if (s.ax === s.bx && s.ay === s.by) {
    return { ok: false, message: "A y B coinciden: para trazar la recta naranja hacen falta dos puntos distintos." };
  }
  return checkSystemPoint(s.x, s.y);
}

/* ---------- Hoja 1: dos condiciones sobre la misma barra de 50 años ---------- */

const SPLITS = [25, 30];
const BAR_L = 70;
const YEAR = 340 / 50;

function TwoConditions({ beat }: { beat: number }) {
  const x = useTween(SPLITS[Math.min(beat, SPLITS.length - 1)]!, beat, 800);
  const shown = Math.round(x);
  const cut = BAR_L + x * YEAR;
  const end = BAR_L + 50 * YEAR;
  const yEnd = BAR_L + (50 - x) * YEAR;
  const diffOk = shown - (50 - shown) === 10;
  const diffCol = diffOk ? INK.green : INK.red;
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label={`Suma y diferencia de x = ${shown} e y = ${50 - shown}`}>
      {/* 1.ª condición: la barra entera mide 50 */}
      <text x={BAR_L} y={40} fontSize={15} fill={C.muted}>
        x + y = 50
      </text>
      <rect x={BAR_L} y={52} width={cut - BAR_L} height={34} fill={`${C.curve}2e`} stroke={C.curve} strokeWidth={1.7} />
      <rect x={cut} y={52} width={end - cut} height={34} fill={`${C.point}26`} stroke={C.point} strokeWidth={1.7} />
      <text x={(BAR_L + cut) / 2} y={75} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.curve}>
        {shown}
      </text>
      <text x={(cut + end) / 2} y={75} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.point}>
        {50 - shown}
      </text>
      <text x={end + 10} y={75} fontSize={15} fill={INK.green}>
        50 ✓
      </text>

      {/* 2.ª condición: x supera a y en 10 */}
      <text x={BAR_L} y={140} fontSize={15} fill={C.muted}>
        x − y = 10
      </text>
      <text x={BAR_L - 12} y={175} textAnchor="end" fontSize={16} fontWeight={700} fill={C.curve}>
        x
      </text>
      <rect x={BAR_L} y={154} width={cut - BAR_L} height={30} fill={`${C.curve}2e`} stroke={C.curve} strokeWidth={1.7} />
      <text x={BAR_L - 12} y={219} textAnchor="end" fontSize={16} fontWeight={700} fill={C.point}>
        y
      </text>
      <rect x={BAR_L} y={198} width={yEnd - BAR_L} height={30} fill={`${C.point}26`} stroke={C.point} strokeWidth={1.7} />
      {cut - yEnd > 2 && (
        <rect x={yEnd} y={198} width={cut - yEnd} height={30} fill="none" stroke={diffCol} strokeWidth={1.7} strokeDasharray="5 4" />
      )}
      <line x1={cut} y1={150} x2={cut} y2={236} stroke={diffCol} strokeDasharray="3 3" />
      <text x={Math.max(cut, yEnd) + 12} y={219} fontSize={15} fontWeight={700} fill={diffCol}>
        {diffOk ? "10 más ✓" : `diferencia ${shown - (50 - shown)}, no 10`}
      </text>
    </svg>
  );
}

/* ---------- Hoja 3: tres posiciones de dos rectas ---------- */

const SECOND = [
  { slope: 1, through: [0, -1] as [number, number], tex: "x − y = 1", color: C.secant },
  { slope: -1, through: [0, 5] as [number, number], tex: "x + y = 5", color: INK.red },
  { slope: -1, through: [0, 3] as [number, number], tex: "2x + 2y = 6", color: C.point },
];

export default function E38SistemasEcuaciones() {
  const [state, setState] = useNotebookState("n2e-38", INITIAL, validate);
  const result = state.checked ? checkSystemBuild(state) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Dos condiciones a la vez",
      beats: 2,
      tutor: {
        say: ["Un sistema reúne dos ecuaciones que deben cumplirse al mismo tiempo para la misma pareja (x, y)."],
        doubts: [
          {
            id: "llave",
            label: "¿Qué indica la llave?",
            message: "La llave agrupa las dos ecuaciones para señalar que se buscan soluciones comunes a ambas.",
          },
        ],
      },
    },
    {
      title: "Solución gráfica: el punto de corte",
      beats: 3,
      tutor: {
        say: ["Cada ecuación es una recta. El punto donde se cortan pertenece a ambas rectas y resuelve el sistema."],
        doubts: [
          {
            id: "corte",
            label: "¿Por qué sirve el punto de corte?",
            message: "Porque al estar sobre la recta azul cumple la 1.ª ecuación y al estar sobre la naranja cumple la 2.ª.",
          },
        ],
      },
    },
    {
      title: "Secantes, paralelas o coincidentes",
      beats: 3,
      tutor: {
        say: ["Dos rectas en el plano pueden cortarse en un punto, ser paralelas o coincidir por completo."],
        doubts: [
          {
            id: "coeficientes",
            label: "¿Cómo distinguirlos sin dibujar?",
            message:
              "Si una ecuación es la otra multiplicada por un número, son la misma recta (infinitas soluciones). Si solo son proporcionales los coeficientes de x e y, y no el término independiente, son paralelas.",
          },
        ],
      },
    },
    {
      title: "Reto: dibuja la 2.ª recta y halla el corte",
      done: solved,
      tutor: {
        say: ["Coloca A y B en dos soluciones de x − y = 1; la recta naranja aparece al unirlos. Después lleva P al cruce con la azul."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "En x − y = 1, la y vale una unidad menos que la x: (1, 0), (2, 1), (5, 4)… Para P, busca dos números que sumen 5 y se diferencien en 1.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n2e-38"
      title="Sistemas de ecuaciones"
      level="2.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · un sistema">Dos condiciones a la vez</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Alba (<strong>x</strong>) y Mario (<strong>y</strong>) suman 50 años, y Alba tiene 10 años más que Mario.
                  </p>
                  <Formula tex="\begin{cases} x + y = 50 \\ x - y = 10 \end{cases}" />
                  <p>
                    Dos ecuaciones juntas forman un <strong>sistema</strong>. Su solución cumple <strong>las dos</strong> a la vez.
                  </p>
                  <p>(25, 25) suma 50, pero su diferencia es 0: no sirve.</p>
                  <Reveal at={1} beat={beat}>
                    <p>
                      (30, 20) suma 50 y la diferencia es 10: es <strong>la solución</strong> del sistema.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <TwoConditions beat={beat} />
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          return (
            <>
              <PageHeading eyebrow="Explicar · una recta por ecuación">Solución gráfica: el punto de corte</PageHeading>
              <div className="nb-columns">
                <div>
                  <Formula tex="\begin{cases} x + 2y = 4 \\ x + y = 3 \end{cases}" />
                  <p>La 1.ª ecuación es la recta azul: pasa por (0, 2) y (4, 0).</p>
                  <Reveal at={1} beat={beat}>
                    <p>La 2.ª es la recta naranja: pasa por (0, 3) y (3, 0).</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Se cortan en <strong>(2, 1)</strong>, el único punto de las dos: 2 + 2 · 1 = 4 y 2 + 1 = 3.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Solución gráfica de x + 2y = 4 y x + y = 3" xMin={-2} xMax={5} yMin={-1} yMax={4}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Line plot={plot} through={[0, 2]} slope={-0.5} color={C.curve} />
                        <Tag plot={plot} x={-1.5} y={2.75} text="x + 2y = 4" color={C.curve} side={1} dy={-12} />
                        {beat >= 1 && (
                          <>
                            <Line plot={plot} through={[0, 3]} slope={-1} color={C.secant} />
                            <Tag plot={plot} x={0.3} y={2.7} text="x + y = 3" color={C.secant} side={1} dy={-10} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <line x1={plot.x(2)} y1={plot.y(1)} x2={plot.x(2)} y2={plot.y(0)} stroke={C.tangent} strokeDasharray="4 4" />
                            <line x1={plot.x(0)} y1={plot.y(1)} x2={plot.x(2)} y2={plot.y(1)} stroke={C.tangent} strokeDasharray="4 4" />
                            <circle cx={plot.x(2)} cy={plot.y(1)} r={6} fill={C.tangent} />
                            <Tag plot={plot} x={2} y={1} text="(2, 1)" color={C.tangent} side={1} dy={-12} />
                          </>
                        )}
                      </g>
                    )}
                  </CartesianPlane>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          const second = SECOND[Math.min(beat, 2)]!;
          return (
            <>
              <PageHeading eyebrow="Explicar · tres posiciones">Secantes, paralelas o coincidentes</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Fijamos la recta azul <strong>x + y = 3</strong> y cambiamos la segunda ecuación.
                  </p>
                  <p>
                    Con <strong>x − y = 1</strong> las rectas se cortan: <strong>una</strong> solución, (2, 1). Sistema compatible determinado.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Con <strong>x + y = 5</strong> son paralelas: <strong>ninguna</strong> solución. Sistema incompatible.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Con <strong>2x + 2y = 6</strong>, que es la 1.ª multiplicada por 2, la recta es la misma: <strong>infinitas</strong>{" "}
                      soluciones. Sistema compatible indeterminado.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label={`La recta x + y = 3 frente a ${second.tex}`} xMin={-1} xMax={6} yMin={-1} yMax={6}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Line plot={plot} through={[0, 3]} slope={-1} color={C.curve} width={beat === 2 ? 7 : 2.5} />
                        <Tag plot={plot} x={-0.6} y={3.6} text="x + y = 3" color={C.curve} side={1} dy={-10} />
                        <Line plot={plot} through={second.through} slope={second.slope} color={second.color} dashed={beat === 2} />
                        {beat === 0 && (
                          <>
                            <Tag plot={plot} x={4.5} y={3.5} text={second.tex} color={second.color} side={-1} dy={-10} />
                            <circle cx={plot.x(2)} cy={plot.y(1)} r={6} fill={C.tangent} />
                            <text x={plot.x(2)} y={plot.y(1) + 36} textAnchor="middle" fontSize={15} fill={C.tangent}>
                              (2, 1)
                            </text>
                          </>
                        )}
                        {beat === 1 && <Tag plot={plot} x={2.5} y={2.5} text={second.tex} color={second.color} side={1} dy={-10} />}
                        {beat === 2 && <Tag plot={plot} x={1.5} y={1.5} text={second.tex} color={second.color} side={-1} dy={22} />}
                      </g>
                    )}
                  </CartesianPlane>
                </div>
              </div>
            </>
          );
        }

        const pCol = solved ? C.tangent : C.point;
        const same = state.ax === state.bx && state.ay === state.by;
        const slope = state.ax === state.bx ? null : (state.by - state.ay) / (state.bx - state.ax);
        // Rótulo fuera del asa: a la izquierda cerca del borde derecho; junto al punto en la fila de arriba.
        const tag = (plot: Plot, name: string, x: number, y: number, color: string, below: boolean) => (
          <Tag
            plot={plot}
            x={x}
            y={y}
            text={`${name}(${es(x)}, ${es(y)})`}
            color={color}
            side={x >= X_MAX - 2 ? -1 : 1}
            dy={below ? 22 : y >= Y_MAX - 1 ? 5 : -10}
          />
        );
        const move = (key: "a" | "b" | "p") => (px: number, py: number, plot: Plot) =>
          setState((s) => {
            const nx = clampX(plot.unx(px));
            const ny = clampY(plot.uny(py));
            if (key === "a") return { ...s, ax: nx, ay: ny, checked: false };
            if (key === "b") return { ...s, bx: nx, by: ny, checked: false };
            return { ...s, x: nx, y: ny, checked: false };
          });

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reto: dibuja la 2.ª recta y halla el corte</PageHeading>
            <div className="nb-columns">
              <div>
                <Formula tex="\begin{cases} x + y = 5 \\ x - y = 1 \end{cases}" />
                <p>
                  La recta azul es la 1.ª ecuación. Construye la de la 2.ª: coloca <strong>A</strong> y <strong>B</strong> en dos soluciones
                  de x − y = 1.
                </p>
                <p>
                  Después lleva <strong>P</strong> al punto que cumple las dos ecuaciones.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane label="Reto: construye la recta x − y = 1 y sitúa P en el corte" xMin={X_MIN} xMax={X_MAX} yMin={Y_MIN} yMax={Y_MAX}>
                  {(plot) => (
                    <>
                      <g pointerEvents="none">
                        <Line plot={plot} through={[0, 5]} slope={-1} color={C.curve} />
                        <Tag plot={plot} x={-0.6} y={5.6} text="x + y = 5" color={C.curve} side={1} dy={-6} />
                        {!same && slope !== null && (
                          <Line plot={plot} through={[state.ax, state.ay]} slope={slope} color={C.secant} dashed={!solved} />
                        )}
                        {!same && slope === null && (
                          <line
                            x1={plot.x(state.ax)}
                            y1={plot.top}
                            x2={plot.x(state.ax)}
                            y2={plot.bottom}
                            stroke={C.secant}
                            strokeWidth={2.5}
                            strokeDasharray={solved ? undefined : "8 5"}
                          />
                        )}
                        {tag(plot, "A", state.ax, state.ay, C.secant, false)}
                        {tag(plot, "B", state.bx, state.by, C.secant, same)}
                        {tag(plot, "P", state.x, state.y, pCol, (state.x === state.ax && state.y === state.ay) || (state.x === state.bx && state.y === state.by))}
                      </g>
                      <DraggablePoint
                        x={plot.x(state.ax)}
                        y={plot.y(state.ay)}
                        label="Punto A de la recta x − y = 1"
                        color={C.secant}
                        step={30}
                        onMove={(px, py) => move("a")(px, py, plot)}
                      />
                      <DraggablePoint
                        x={plot.x(state.bx)}
                        y={plot.y(state.by)}
                        label="Punto B de la recta x − y = 1"
                        color={C.secant}
                        step={30}
                        onMove={(px, py) => move("b")(px, py, plot)}
                      />
                      <DraggablePoint
                        x={plot.x(state.x)}
                        y={plot.y(state.y)}
                        label="Punto P solución del sistema"
                        color={pCol}
                        step={30}
                        onMove={(px, py) => move("p")(px, py, plot)}
                      />
                    </>
                  )}
                </CartesianPlane>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

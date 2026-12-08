"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C, Line, Tag } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";
import { notebookNumber } from "../format";
import { FacturaFallback } from "./A70LinealProblemas";

const FACTURA_SRC = "/lesson/notebook/lineales-2-4esoa/factura-llamada.png";

const X_MIN = -4;
const X_MAX = 6;
const Y_MIN = -6;
const Y_MAX = 6;

type State = { bx: number; by: number; hy: number; cx: number; cy: number; checked: boolean };
const INITIAL: State = { bx: 2, by: -1, hy: 1, cx: 0, cy: 1, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    bx: Math.round(num(s.bx, INITIAL.bx, X_MIN, X_MAX)),
    by: Math.round(num(s.by, INITIAL.by, Y_MIN, Y_MAX)),
    hy: Math.round(num(s.hy, INITIAL.hy, Y_MIN, Y_MAX)),
    cx: Math.round(num(s.cx, INITIAL.cx, X_MIN, X_MAX)),
    cy: Math.round(num(s.cy, INITIAL.cy, Y_MIN, Y_MAX)),
    checked: s.checked === true,
  };
};

/**
 * Validador puro del reto de repaso:
 * - Recta r por A(−2, −5) y B con pendiente m = 2 (y = 2x − 1)
 * - Recta horizontal s de ecuación 2y − 6 = 0 (y = 3)
 * - Punto de corte C(2, 3)
 */
export function checkRepasoLineales4Eso(
  bx: number,
  by: number,
  hy: number,
  cx: number,
  cy: number,
) {
  if (bx === -2 && by === -5) {
    return {
      ok: false,
      message: "Separa el punto B de A(−2, −5) para determinar la recta r.",
    };
  }
  if (bx === -2) {
    return {
      ok: false,
      message: "A y B están en la misma vertical: desplaza B hacia la derecha para formar pendiente 2.",
    };
  }
  const slope = (by + 5) / (bx + 2);
  if (Math.abs(slope - 2) > 1e-6) {
    return {
      ok: false,
      message: `Desde A(−2, −5) hasta B(${es(bx)}, ${es(by)}) la pendiente es ${es(slope, 2)} en lugar de 2 (y = 2x − 1).`,
    };
  }
  if (hy !== 3) {
    return {
      ok: false,
      message: `Despeja 2y − 6 = 0: la recta horizontal s está en y = 3, pero la has situado en y = ${es(hy)}.`,
    };
  }
  if (cx !== 2 || cy !== 3) {
    return {
      ok: false,
      message: `Las rectas y = 2x − 1 e y = 3 se cortan en C(2, 3), no en (${es(cx)}, ${es(cy)}).`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: r tiene ecuación y = 2x − 1, s es la horizontal y = 3 y ambas se cortan en C(2, 3).",
  };
}

function texLineFromA(bx: number, by: number) {
  if (bx === -2 && by === -5) return String.raw`\text{Separa B de A}`;
  if (bx === -2) return "x = -2";
  const m = (by + 5) / (bx + 2);
  const n = -5 - m * -2;
  const mm = notebookNumber(m, 2);
  const absNn = notebookNumber(Math.abs(n), 2);
  if (m === 0) return "y = -5";
  const slope = m === 1 ? "x" : m === -1 ? "-x" : `${mm.tex}x`;
  if (n === 0) return `y = ${slope}`;
  return `y = ${slope} ${n > 0 ? "+" : "-"} ${absNn.tex}`;
}

export default function A72LinealRepaso() {
  const [state, setState] = useNotebookState("n4a-72", INITIAL, validate);
  const result = state.checked
    ? checkRepasoLineales4Eso(state.bx, state.by, state.hy, state.cx, state.cy)
    : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Lo que sabes de la recta",
      beats: 3,
      tutor: {
        say: ["Con dos puntos calculas m y aplicas y = y₀ + m(x − x₀) para llegar a y = mx + n."],
        doubts: [
          {
            id: "dos-puntos",
            label: "¿Cómo paso de (−2, −5) y (1, 1) a y = 2x − 1?",
            message: "Pendiente m = (1 − (−5)) / (1 − (−2)) = 6/3 = 2; luego y = 1 + 2(x − 1) = 2x − 1.",
          },
        ],
      },
    },
    {
      title: "¿Crece, decrece o es horizontal?",
      beats: 3,
      tutor: {
        say: ["Despeja y si hace falta y lee el signo del coeficiente de x: positivo crece, negativo decrece, cero es horizontal."],
        doubts: [
          {
            id: "desordenada",
            label: "¿Cuál es la pendiente en y = 7 − 3x?",
            message: "Es −3, porque es el coeficiente que multiplica a x aunque aparezca escrito en segundo lugar.",
          },
        ],
      },
    },
    {
      title: "Modelos y comparación de tarifas",
      beats: 3,
      tutor: {
        say: ["Evalúa ambas tarifas para el tiempo dado y compara sus precios por encima y por debajo del corte."],
        doubts: [
          {
            id: "a-20-min",
            label: "¿Cuál conviene a los 20 minutos?",
            message: "En B cuesta 0,22 · 20 = 4,40 €; en A cuesta 0,30 + 0,20 · 20 = 4,30 €, así que ya compensa A.",
          },
        ],
      },
    },
    {
      title: "Reto: dos rectas y su punto de corte",
      done: solved,
      tutor: {
        say: ["Traza la recta y = 2x − 1 moviendo B, coloca la horizontal 2y − 6 = 0 y marca el corte C."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Desde A(−2, −5) sube con pendiente 2 pasando por B(1, 1); despeja 2y − 6 = 0 → y = 3; igualando 2x − 1 = 3 sale C(2, 3).",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-72"
      title="Repaso de funciones lineales"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Repaso · formas de la ecuación">Lo que sabes de la recta</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Las tres fórmulas clave para la recta por <strong>(−2, −5)</strong> y <strong>(1, 1)</strong>:
                  </p>
                  <Formula tex="m = \dfrac{y_2 - y_1}{x_2 - x_1} = \dfrac{1 - (-5)}{1 - (-2)} = 2" />
                  <Reveal at={1} beat={beat}>
                    <Formula tex="y = y_0 + m(x - x_0) \;\Rightarrow\; y = 1 + 2(x - 1)" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="y = 2x - 1" />
                    <Note tone="green">
                      Con el otro punto sale igual: y = −5 + 2(x + 2) = 2x − 1.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Recta por (−2, −5) y (1, 1)" xMin={-3} xMax={4} yMin={-6} yMax={5}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <circle cx={plot.x(-2)} cy={plot.y(-5)} r={5.5} fill={C.point} />
                        <Tag plot={plot} x={-2} y={-5} text="(−2, −5)" color={C.point} side={1} dy={-8} />
                        <circle cx={plot.x(1)} cy={plot.y(1)} r={5.5} fill={C.secant} />
                        <Tag plot={plot} x={1} y={1} text="(1, 1)" color={C.secant} side={-1} dy={-10} />
                        {beat >= 1 && (
                          <>
                            <path
                              d={`M ${plot.x(-2)} ${plot.y(-5)} H ${plot.x(1)} V ${plot.y(1)}`}
                              fill="none"
                              stroke={C.secant}
                              strokeDasharray="4 4"
                              strokeWidth={2}
                            />
                            <Line plot={plot} through={[1, 1]} slope={2} color={C.curve} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <circle cx={plot.x(0)} cy={plot.y(-1)} r={5} fill={C.tangent} />
                            <Tag plot={plot} x={0} y={-1} text="n = −1" color={C.tangent} side={-1} dy={-10} />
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

        if (page === 1) {
          return (
            <>
              <PageHeading eyebrow="Repaso · lectura de coeficientes">¿Crece, decrece o es horizontal?</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>El coeficiente de <strong>x</strong> tras despejar <strong>y</strong> decide la dirección:</p>
                  <Note tone="green">
                    <strong>Crece (m &gt; 0):</strong> y = 4x − 2 (m = 4), y = ½x + 8 (m = ½).
                  </Note>
                  <Reveal at={1} beat={beat}>
                    <Note tone="red">
                      <strong>Decrece (m &lt; 0):</strong> y = 7 − 3x (m = −3), y = −(4/5)x.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="purple">
                      <strong>Horizontal (m = 0):</strong> y = 2,5 y también <strong>3y − 12 = 0 ⇒ y = 4</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Rectas creciente, decreciente y horizontal" xMin={-3} xMax={5} yMin={-4} yMax={8}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Line plot={plot} through={[0, -2]} slope={4} color={C.tangent} />
                        <Tag plot={plot} x={1.5} y={4} text="4x − 2" color={C.tangent} side={1} dy={14} />
                        {beat >= 1 && (
                          <>
                            <Line plot={plot} through={[0, 7]} slope={-3} color={INK.red} />
                            <Tag plot={plot} x={2.5} y={-0.5} text="7 − 3x" color={INK.red} side={1} dy={-8} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <Line plot={plot} through={[0, 4]} slope={0} color={C.point} />
                            <Tag plot={plot} x={-1.5} y={4} text="y = 4" color={C.point} side={1} dy={-10} />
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
          return (
            <>
              <PageHeading eyebrow="Repaso · lectura de gráficas">Modelos y comparación de tarifas</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Con las tarifas <strong>A: 0,30 + 0,20t</strong> y <strong>B: 0,22t</strong>:
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="0{,}30 + 0{,}20t = 0{,}22t \;\Rightarrow\; t = 15\text{ min (3{,}30 €)}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">
                      Para <strong>20 min</strong>: en B pagas <strong>0,22 · 20 = 4,40 €</strong> y en A pagas{" "}
                      <strong>4,30 €</strong>. Superados los 15 min, compensa A.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Tarifas A y B hasta 25 minutos" xMin={0} xMax={25} yMin={0} yMax={6} xLabel="min" yLabel="€">
                    {(plot) => (
                      <g pointerEvents="none">
                        <Sketch
                          src={FACTURA_SRC}
                          x={plot.right - 30}
                          y={plot.bottom - 30}
                          w={36}
                          h={48}
                          fallback={<FacturaFallback x={plot.right - 30} y={plot.bottom - 30} />}
                        />
                        <Line plot={plot} through={[0, 0.3]} slope={0.2} color={C.curve} />
                        <Line plot={plot} through={[0, 0]} slope={0.22} color={C.point} />
                        {beat >= 1 && (
                          <>
                            <circle cx={plot.x(15)} cy={plot.y(3.3)} r={5.5} fill={C.tangent} />
                            <Tag plot={plot} x={15} y={3.3} text="(15; 3,30)" color={C.tangent} side={-1} dy={-12} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <circle cx={plot.x(20)} cy={plot.y(4.3)} r={4.5} fill={C.curve} />
                            <circle cx={plot.x(20)} cy={plot.y(4.4)} r={4.5} fill={C.point} />
                            <Tag plot={plot} x={20} y={4.4} text="B: 4,40 €" color={C.point} side={-1} dy={-12} />
                            <Tag plot={plot} x={20} y={4.3} text="A: 4,30 €" color={C.curve} side={-1} dy={18} />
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

        const sameAB = state.bx === -2 && state.by === -5;
        const vertAB = !sameAB && state.bx === -2;
        const slopeAB = state.bx === -2 ? null : (state.by + 5) / (state.bx + 2);
        const colR = solved ? C.tangent : C.curve;
        const colS = solved ? C.tangent : C.point;
        const colC = solved ? C.tangent : INK.red;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">
              Dos rectas y su punto de corte
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p>Construye en los mismos ejes:</p>
                <Note tone="blue">
                  1. Mueve <strong>B</strong> para que la recta <em>r</em> por <strong>A(−2, −5)</strong> tenga pendiente{" "}
                  <strong>2</strong>.
                  <br />
                  2. Ajusta <strong>H</strong> (en x = 4) para dibujar la horizontal <strong>2y − 6 = 0</strong>.
                  <br />
                  3. Sitúa <strong>C</strong> en el punto donde se cortan.
                </Note>
                <Formula tex={`r:\\; ${texLineFromA(state.bx, state.by)} \\qquad s:\\; y = ${state.hy}`} />
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane
                  label="Reto de repaso: construye r, s y su corte C"
                  xMin={X_MIN}
                  xMax={X_MAX}
                  yMin={Y_MIN}
                  yMax={Y_MAX}
                >
                  {(plot) => (
                    <>
                      <g pointerEvents="none">
                        <line x1={plot.x(4)} y1={plot.top} x2={plot.x(4)} y2={plot.bottom} stroke="#5856d61f" />
                        {!sameAB && slopeAB !== null && (
                          <Line plot={plot} through={[-2, -5]} slope={slopeAB} color={colR} dashed={!solved} />
                        )}
                        {vertAB && (
                          <line
                            x1={plot.x(-2)}
                            y1={plot.top}
                            x2={plot.x(-2)}
                            y2={plot.bottom}
                            stroke={INK.red}
                            strokeWidth={2.5}
                            strokeDasharray="7 5"
                          />
                        )}
                        <Line plot={plot} through={[4, state.hy]} slope={0} color={colS} dashed={!solved} />
                        <circle cx={plot.x(-2)} cy={plot.y(-5)} r={5.5} fill={C.ink} />
                        <Tag plot={plot} x={-2} y={-5} text="A(−2, −5)" color={C.ink} side={1} dy={-8} />
                        <Tag
                          plot={plot}
                          x={state.bx}
                          y={state.by}
                          text={`B(${es(state.bx)}, ${es(state.by)})`}
                          color={colR}
                          side={state.bx >= 4 ? -1 : 1}
                          dy={state.bx === state.cx && state.by === state.cy ? 18 : state.by >= 5 ? 18 : -10}
                        />
                        <Tag
                          plot={plot}
                          x={4}
                          y={state.hy}
                          text={`H(4, ${es(state.hy)})`}
                          color={colS}
                          side={1}
                          dy={state.hy >= 5 ? 18 : -10}
                        />
                        <Tag
                          plot={plot}
                          x={state.cx}
                          y={state.cy}
                          text={`C(${es(state.cx)}, ${es(state.cy)})`}
                          color={colC}
                          side={-1}
                          dy={state.cy >= 5 ? 18 : -10}
                        />
                      </g>
                      <DraggablePoint
                        x={plot.x(state.bx)}
                        y={plot.y(state.by)}
                        label="Punto B de la recta r"
                        color={colR}
                        step={25}
                        onMove={(mx, my) =>
                          setState((s) => ({
                            ...s,
                            bx: Math.max(X_MIN, Math.min(X_MAX, Math.round(plot.unx(mx)))),
                            by: Math.max(Y_MIN, Math.min(Y_MAX, Math.round(plot.uny(my)))),
                            checked: false,
                          }))
                        }
                      />
                      <DraggablePoint
                        x={plot.x(4)}
                        y={plot.y(state.hy)}
                        label="Altura H de la recta horizontal s"
                        color={colS}
                        step={Math.abs(plot.y(0) - plot.y(1))}
                        onMove={(_, my) =>
                          setState((s) => ({
                            ...s,
                            hy: Math.max(Y_MIN, Math.min(Y_MAX, Math.round(plot.uny(my)))),
                            checked: false,
                          }))
                        }
                      />
                      <DraggablePoint
                        x={plot.x(state.cx)}
                        y={plot.y(state.cy)}
                        label="Punto de corte C"
                        color={colC}
                        step={25}
                        onMove={(mx, my) =>
                          setState((s) => ({
                            ...s,
                            cx: Math.max(X_MIN, Math.min(X_MAX, Math.round(plot.unx(mx)))),
                            cy: Math.max(Y_MIN, Math.min(Y_MAX, Math.round(plot.uny(my)))),
                            checked: false,
                          }))
                        }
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

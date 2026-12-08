"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C, Line, Tag } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";
import { notebookNumber } from "../format";

const RAMPA_SRC = "/lesson/notebook/lineales-1-4esoa/rampa-escalon.png";

export function RampaEscalonFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <polygon
        points={`${x - 22},${y + 13} ${x + 22},${y + 13} ${x + 22},${y - 11}`}
        fill="#fef3c7"
        stroke={C.ink}
        strokeWidth={1.7}
        strokeLinejoin="round"
      />
      <line x1={x - 16} y1={y + 7} x2={x + 15} y2={y - 10} stroke={INK.amber} strokeWidth={2} strokeLinecap="round" />
      <path d={`M ${x + 10} ${y - 11} L ${x + 16} ${y - 10} L ${x + 13} ${y - 4}`} fill="none" stroke={INK.amber} strokeWidth={1.8} strokeLinecap="round" />
    </g>
  );
}

const X_MIN = -4;
const X_MAX = 6;
const Y_MIN = -2;
const Y_MAX = 7;

export type PendienteGraficaState = {
  ax: number;
  ay: number;
  bx: number;
  by: number;
  checked: boolean;
};

export const INITIAL_PENDIENTE_GRAFICA_4ESO: PendienteGraficaState = {
  ax: 0,
  ay: 2,
  bx: 3,
  by: 4,
  checked: false,
};

const validate = (raw: unknown): PendienteGraficaState => {
  const s = (raw ?? {}) as Partial<PendienteGraficaState>;
  return {
    ax: Math.round(num(s.ax, INITIAL_PENDIENTE_GRAFICA_4ESO.ax, X_MIN, X_MAX)),
    ay: Math.round(num(s.ay, INITIAL_PENDIENTE_GRAFICA_4ESO.ay, Y_MIN, Y_MAX)),
    bx: Math.round(num(s.bx, INITIAL_PENDIENTE_GRAFICA_4ESO.bx, X_MIN, X_MAX)),
    by: Math.round(num(s.by, INITIAL_PENDIENTE_GRAFICA_4ESO.by, Y_MIN, Y_MAX)),
    checked: s.checked === true,
  };
};

/** Validador puro del reto de pendiente gráfica m = −2/3 desde A(−2, 6). */
export function checkPendienteGrafica4Eso(ax: number, ay: number, bx: number, by: number) {
  if (ax !== -2 || ay !== 6) {
    return {
      ok: false,
      message: `Has colocado A en (${es(ax)}, ${es(ay)}). Sitúa primero el origen del escalón A en (−2, 6).`,
    };
  }
  if (bx <= ax) {
    return {
      ok: false,
      message: "Coloca B a la derecha de A (x > −2) para medir el avance horizontal Δx > 0.",
    };
  }
  const dx = bx - ax;
  const dy = by - ay;
  const slope = dy / dx;
  if (Math.abs(slope - -2 / 3) > 1e-6) {
    if (Math.abs(slope - -1.5) < 1e-6) {
      return {
        ok: false,
        message: `Cuidado: tienes pendiente ${notebookNumber(slope, 2).plain} (has intercambiado Δy y Δx). Recuerda que m = Δy / Δx = −2/3: baja 2 cada 3 que avanzas.`,
      };
    }
    return {
      ok: false,
      message: `Desde A(−2, 6) hasta B(${es(bx)}, ${es(by)}) hay Δx = ${es(dx)} y Δy = ${es(dy)}, por lo que m = ${notebookNumber(slope, 2).plain} en lugar de −2/3. Avanza 3 y baja 2 (o avanza 6 y baja 4).`,
    };
  }
  return {
    ok: true,
    message: `Conseguido: de A(−2, 6) a B(${es(bx)}, ${es(by)}) es Δx = ${es(dx)} y Δy = ${es(dy)}, que simplifica a m = −2/3.`,
  };
}

function texSlopeRatio(ax: number, ay: number, bx: number, by: number) {
  const dx = bx - ax;
  const dy = by - ay;
  if (dx === 0) return String.raw`\Delta x = 0 \;\text{(recta vertical)}`;
  const m = dy / dx;
  return String.raw`m = \dfrac{\Delta y}{\Delta x} = \dfrac{${es(dy)}}{${es(dx)}} = ${notebookNumber(m, 2).tex}`;
}

export default function A67LinealPendienteGrafica() {
  const [state, setState] = useNotebookState("n4a-67", INITIAL_PENDIENTE_GRAFICA_4ESO, validate);
  const result = state.checked
    ? checkPendienteGrafica4Eso(state.ax, state.ay, state.bx, state.by)
    : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Cuánto sube cuando avanzas uno",
      beats: 3,
      tutor: {
        say: ["La pendiente es el cambio de y por cada unidad que avanza x: m = Δy / Δx."],
        doubts: [
          {
            id: "signo",
            label: "¿Qué indica el signo de la pendiente?",
            message: "Si m > 0 la recta sube de izquierda a derecha; si m < 0 baja; si m = 0 es horizontal.",
          },
        ],
      },
    },
    {
      title: "Leer un escalón en la cuadrícula",
      beats: 3,
      tutor: {
        say: ["Elige dos puntos exactos de la cuadrícula y divide la variación vertical entre la horizontal."],
        doubts: [
          {
            id: "orden-cociente",
            label: "¿Por qué va Δy arriba y Δx abajo?",
            message: "Porque mide cuánto varía y por cada unidad de x. Intercambiarlos daría 3/2 en vez de 2/3.",
          },
        ],
      },
    },
    {
      title: "Pendiente positiva y negativa",
      beats: 3,
      tutor: {
        say: ["Si la recta desciende hacia la derecha, Δy es negativo y la pendiente lleva signo menos."],
        doubts: [
          {
            id: "simplificar",
            label: "¿Se simplifica la fracción de la pendiente?",
            message: "Sí: por ejemplo (−4)/6 = −2/3 y 6/8 = 3/4 representan el mismo escalón reducido.",
          },
        ],
      },
    },
    {
      title: "Reto: pendiente −2/3",
      done: solved,
      tutor: {
        say: ["Sitúa A en (−2, 6) y arrastra B hacia la derecha formando un escalón de pendiente −2/3."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Desde (−2, 6) avanza 3 y baja 2 hasta (1, 4), o avanza 6 y baja 4 hasta (4, 2).",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-67"
      title="3. Pendiente de una recta"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL_PENDIENTE_GRAFICA_4ESO)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · significado de m">Cuánto sube cuando avanzas uno</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    La <strong>pendiente</strong> de una recta es la variación de <strong>y</strong> cuando{" "}
                    <strong>x</strong> aumenta <strong>una unidad</strong>. Con dos puntos de la gráfica:
                  </p>
                  <Formula tex="m = \dfrac{\text{variaci\'on de } y}{\text{variaci\'on de } x} = \dfrac{\Delta y}{\Delta x}" />
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">
                      Con <strong>m = 2</strong>: por cada unidad que avanza x, y sube 2 (si avanza 3, sube 6).
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="purple">
                      <strong>m &gt; 0</strong>: sube · <strong>m = 0</strong>: horizontal ·{" "}
                      <strong>m &lt; 0</strong>: baja. Cuanto mayor es |m|, más inclinada está.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane
                    label="Pendientes positiva, nula y negativa en el plano"
                    xMin={-1}
                    xMax={5}
                    yMin={-2}
                    yMax={6}
                  >
                    {(plot) => (
                      <g pointerEvents="none">
                        <Sketch
                          src={RAMPA_SRC}
                          x={plot.left + 44}
                          y={plot.bottom - 26}
                          w={48}
                          h={32}
                          fallback={<RampaEscalonFallback x={plot.left + 44} y={plot.bottom - 26} />}
                        />
                        <Line plot={plot} through={[1, 1]} slope={2} color={C.curve} />
                        <Tag plot={plot} x={3} y={5} text="m = 2" color={C.curve} side={-1} dy={-10} />
                        {beat >= 1 && (
                          <>
                            <path
                              d={`M ${plot.x(1)} ${plot.y(1)} H ${plot.x(2)} V ${plot.y(3)}`}
                              fill="none"
                              stroke={C.secant}
                              strokeDasharray="4 4"
                              strokeWidth={2}
                            />
                            <Tag plot={plot} x={1.5} y={1} text="+1" color={C.secant} side={1} dy={16} />
                            <Tag plot={plot} x={2} y={2} text="+2" color={C.secant} side={1} dy={4} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <Line plot={plot} through={[0, 1]} slope={0} color={C.tangent} />
                            <Tag plot={plot} x={4} y={1} text="m = 0" color={C.tangent} side={-1} dy={-10} />
                            <Line plot={plot} through={[0, 4]} slope={-1} color={INK.red} />
                            <Tag plot={plot} x={4} y={0} text="m = −1" color={INK.red} side={-1} dy={16} />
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
              <PageHeading eyebrow="Explicar · lectura sobre la gráfica">Leer un escalón en la cuadrícula</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Si la recta pasa por <strong>(−2, 1)</strong> y <strong>(4, 5)</strong>, medimos su escalón:
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="m = \dfrac{5 - 1}{4 - (-2)} = \dfrac{4}{6} = \dfrac{2}{3}" />
                    <Note tone="green">
                      Cuando x avanza <strong>3</strong> unidades, y sube <strong>2</strong>.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      No pongas el avance horizontal arriba: <strong>3/2</strong> sería la inversa. Siempre va{" "}
                      <strong>Δy / Δx</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane
                    label="Escalón entre (−2, 1) y (4, 5) con pendiente 2/3"
                    xMin={-3}
                    xMax={5}
                    yMin={-1}
                    yMax={6}
                  >
                    {(plot) => (
                      <g pointerEvents="none">
                        <circle cx={plot.x(-2)} cy={plot.y(1)} r={5.5} fill={C.point} />
                        <Tag plot={plot} x={-2} y={1} text="(−2, 1)" color={C.point} side={1} dy={-10} />
                        <circle cx={plot.x(4)} cy={plot.y(5)} r={5.5} fill={C.point} />
                        <Tag plot={plot} x={4} y={5} text="(4, 5)" color={C.point} side={-1} dy={-10} />
                        {beat >= 1 && (
                          <>
                            <path
                              d={`M ${plot.x(-2)} ${plot.y(1)} H ${plot.x(4)} V ${plot.y(5)}`}
                              fill="none"
                              stroke={C.secant}
                              strokeDasharray="4 4"
                              strokeWidth={2}
                            />
                            <Tag plot={plot} x={1} y={1} text="Δx = 6" color={C.secant} side={1} dy={18} />
                            <Tag plot={plot} x={4} y={3} text="Δy = 4" color={C.secant} side={-1} dy={4} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <Line plot={plot} through={[-2, 1]} slope={2 / 3} color={C.curve} />
                            <circle cx={plot.x(1)} cy={plot.y(3)} r={4.5} fill={C.tangent} />
                            <Tag plot={plot} x={1} y={3} text="(1, 3)" color={C.tangent} side={-1} dy={-10} />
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
              <PageHeading eyebrow="Comparar · signo de Δy">Pendiente positiva y negativa</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Compara dos rectas leídas entre puntos exactos:</p>
                  <Reveal at={1} beat={beat}>
                    <Note tone="green">
                      Por <strong>(−3, −2)</strong> y <strong>(5, 4)</strong>: avanza 8 y sube 6 →{" "}
                      <strong>m = 6/8 = 3/4 &gt; 0</strong>.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      Por <strong>(−2, 6)</strong> y <strong>(4, 2)</strong>: avanza 6 y <strong>baja</strong> 4 →{" "}
                      <strong>m = −4/6 = −2/3 &lt; 0</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane
                    label="Comparación entre pendiente 3/4 y pendiente −2/3"
                    xMin={-4}
                    xMax={6}
                    yMin={-3}
                    yMax={7}
                  >
                    {(plot) => (
                      <g pointerEvents="none">
                        {beat >= 1 && (
                          <>
                            <Line plot={plot} through={[-3, -2]} slope={0.75} color={C.tangent} />
                            <path
                              d={`M ${plot.x(-3)} ${plot.y(-2)} H ${plot.x(5)} V ${plot.y(4)}`}
                              fill="none"
                              stroke={C.tangent}
                              strokeDasharray="4 4"
                              strokeWidth={1.8}
                            />
                            <circle cx={plot.x(-3)} cy={plot.y(-2)} r={5} fill={C.tangent} />
                            <circle cx={plot.x(5)} cy={plot.y(4)} r={5} fill={C.tangent} />
                            <Tag plot={plot} x={5} y={4} text="m = 3/4" color={C.tangent} side={-1} dy={-10} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <Line plot={plot} through={[-2, 6]} slope={-2 / 3} color={INK.red} />
                            <path
                              d={`M ${plot.x(-2)} ${plot.y(6)} H ${plot.x(4)} V ${plot.y(2)}`}
                              fill="none"
                              stroke={INK.red}
                              strokeDasharray="4 4"
                              strokeWidth={1.8}
                            />
                            <circle cx={plot.x(-2)} cy={plot.y(6)} r={5} fill={INK.red} />
                            <circle cx={plot.x(4)} cy={plot.y(2)} r={5} fill={INK.red} />
                            <Tag plot={plot} x={-2} y={6} text="m = −2/3" color={INK.red} side={1} dy={16} />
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

        const dx = state.bx - state.ax;
        const dy = state.by - state.ay;
        const slope = dx === 0 ? null : dy / dx;
        const lineCol = solved ? C.tangent : C.curve;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">
              Reto: pendiente −2/3
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Traza una recta que pase por <strong>(−2, 6)</strong> con pendiente <strong>m = −2/3</strong>{" "}
                  ajustando su escalón:
                </p>
                <Note tone="blue">
                  1. Lleva <strong>A</strong> al punto <strong>(−2, 6)</strong>.
                  <br />
                  2. Sitúa <strong>B</strong> a la derecha de A formando un escalón con{" "}
                  <strong>Δy / Δx = −2/3</strong>.
                </Note>
                <Formula tex={texSlopeRatio(state.ax, state.ay, state.bx, state.by)} />
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane
                  label="Reto: construye pendiente −2/3 desde (−2, 6)"
                  xMin={X_MIN}
                  xMax={X_MAX}
                  yMin={Y_MIN}
                  yMax={Y_MAX}
                >
                  {(plot) => (
                    <>
                      <g pointerEvents="none">
                        <Sketch
                          src={RAMPA_SRC}
                          x={plot.left + 42}
                          y={plot.bottom - 24}
                          w={44}
                          h={30}
                          fallback={<RampaEscalonFallback x={plot.left + 42} y={plot.bottom - 24} />}
                        />
                        {slope !== null && (
                          <Line plot={plot} through={[state.ax, state.ay]} slope={slope} color={lineCol} dashed={!solved} />
                        )}
                        {dx === 0 && state.ay !== state.by && (
                          <line
                            x1={plot.x(state.ax)}
                            y1={plot.top}
                            x2={plot.x(state.ax)}
                            y2={plot.bottom}
                            stroke={INK.red}
                            strokeWidth={2.3}
                            strokeDasharray="6 4"
                          />
                        )}
                        <path
                          d={`M ${plot.x(state.ax)} ${plot.y(state.ay)} H ${plot.x(state.bx)} V ${plot.y(state.by)}`}
                          fill="none"
                          stroke={C.secant}
                          strokeDasharray="4 4"
                          strokeWidth={1.8}
                        />
                        {dx !== 0 && (
                          <Tag
                            plot={plot}
                            x={(state.ax + state.bx) / 2}
                            y={state.ay}
                            text={`Δx = ${es(dx)}`}
                            color={C.secant}
                            side={1}
                            dy={state.ay >= 6 ? 16 : -8}
                          />
                        )}
                        {dy !== 0 && (
                          <Tag
                            plot={plot}
                            x={state.bx}
                            y={(state.ay + state.by) / 2}
                            text={`Δy = ${es(dy)}`}
                            color={C.secant}
                            side={state.bx >= 4 ? -1 : 1}
                            dy={4}
                          />
                        )}
                        <Tag
                          plot={plot}
                          x={state.ax}
                          y={state.ay}
                          text={`A(${es(state.ax)}, ${es(state.ay)})`}
                          color={lineCol}
                          side={state.ax >= 4 ? -1 : 1}
                          dy={state.ay >= 6 ? 18 : -10}
                        />
                        <Tag
                          plot={plot}
                          x={state.bx}
                          y={state.by}
                          text={`B(${es(state.bx)}, ${es(state.by)})`}
                          color={solved ? C.tangent : C.point}
                          side={state.bx >= 4 ? -1 : 1}
                          dy={state.by >= 6 ? 18 : -10}
                        />
                      </g>
                      <DraggablePoint
                        x={plot.x(state.ax)}
                        y={plot.y(state.ay)}
                        label="Punto A"
                        color={lineCol}
                        step={28}
                        onMove={(mx, my) =>
                          setState((s) => ({
                            ...s,
                            ax: Math.max(X_MIN, Math.min(X_MAX, Math.round(plot.unx(mx)))),
                            ay: Math.max(Y_MIN, Math.min(Y_MAX, Math.round(plot.uny(my)))),
                            checked: false,
                          }))
                        }
                      />
                      <DraggablePoint
                        x={plot.x(state.bx)}
                        y={plot.y(state.by)}
                        label="Punto B"
                        color={solved ? C.tangent : C.point}
                        step={28}
                        onMove={(mx, my) =>
                          setState((s) => ({
                            ...s,
                            bx: Math.max(X_MIN, Math.min(X_MAX, Math.round(plot.unx(mx)))),
                            by: Math.max(Y_MIN, Math.min(Y_MAX, Math.round(plot.uny(my)))),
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

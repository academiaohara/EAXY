"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C, Line, Tag } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";
import { notebookNumber } from "../format";

const CICLISTA_SRC = "/lesson/notebook/lineales-1-4esoa/ciclista-ruta.png";

function CiclistaFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <circle cx={x - 12} cy={y + 6} r={7} fill="none" stroke={C.ink} strokeWidth={1.7} />
      <circle cx={x + 12} cy={y + 6} r={7} fill="none" stroke={C.ink} strokeWidth={1.7} />
      <path
        d={`M ${x - 12} ${y + 6} L ${x - 2} ${y - 4} L ${x + 9} ${y - 4} L ${x + 12} ${y + 6} M ${x - 2} ${y - 4} L ${x + 2} ${y + 6}`}
        fill="none"
        stroke={C.tangent}
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
      <circle cx={x + 3} cy={y - 11} r={3} fill={C.ink} />
    </g>
  );
}

const X_MIN = -3;
const X_MAX = 5;
const Y_MIN = -4;
const Y_MAX = 7;

export type LinealTiposState = {
  ky: number;
  ny: number;
  py: number;
  checked: boolean;
};

export const INITIAL_TIPOS_4ESO: LinealTiposState = {
  ky: 2,
  ny: 1,
  py: -1,
  checked: false,
};

const validate = (raw: unknown): LinealTiposState => {
  const s = (raw ?? {}) as Partial<LinealTiposState>;
  return {
    ky: Math.round(num(s.ky, INITIAL_TIPOS_4ESO.ky, Y_MIN, Y_MAX)),
    ny: Math.round(num(s.ny, INITIAL_TIPOS_4ESO.ny, Y_MIN, Y_MAX)),
    py: Math.round(num(s.py, INITIAL_TIPOS_4ESO.py, Y_MIN, Y_MAX)),
    checked: s.checked === true,
  };
};

/** Validador puro del reto de tipos: constante y = 5 y general y = 2x − 3. */
export function checkLinealTipos4Eso(ky: number, ny: number, py: number) {
  if (ky !== 5) {
    return {
      ok: false,
      message: `La función constante y = 5 es una recta horizontal a altura 5, pero has situado K a altura ${es(ky)}.`,
    };
  }
  if (ny !== -3) {
    return {
      ok: false,
      message: `La recta general y = 2x − 3 corta al eje Y en (0, −3), pero has situado N en (0, ${es(ny)}).`,
    };
  }
  if (py !== 3) {
    return {
      ok: false,
      message: `En x = 3, y = 2x − 3 vale 2 · 3 − 3 = 3, pero has situado P en (3, ${es(py)}).`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: K(−2, 5) fija la constante y = 5, mientras N(0, −3) y P(3, 3) trazan y = 2x − 3.",
  };
}

function texGeneral(m: number, n: number) {
  const mm = notebookNumber(m, 2);
  const nn = notebookNumber(Math.abs(n), 2);
  if (m === 0) return `y = ${notebookNumber(n, 2).tex}`;
  const slope = m === 1 ? "x" : m === -1 ? "-x" : `${mm.tex}x`;
  if (n === 0) return `y = ${slope}`;
  return `y = ${slope} ${n > 0 ? "+" : "-"} ${nn.tex}`;
}

export default function A66LinealTipos() {
  const [state, setState] = useNotebookState("n4a-66", INITIAL_TIPOS_4ESO, validate);
  const result = state.checked ? checkLinealTipos4Eso(state.ky, state.ny, state.py) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Tres tipos de función lineal",
      beats: 3,
      tutor: {
        say: ["Todas responden a y = mx + n: si n = 0 es proporcionalidad y si m = 0 es constante."],
        doubts: [
          {
            id: "incluye",
            label: "¿y = mx + n incluye a las otras dos?",
            message: "Sí: cuando n = 0 queda y = mx (pasa por el origen), y cuando m = 0 queda y = n (recta horizontal).",
          },
        ],
      },
    },
    {
      title: "Cortes con el eje Y y altura fija",
      beats: 3,
      tutor: {
        say: ["Al sustituir x = 0 en y = mx + n sale y = n, luego el corte con el eje Y es siempre (0, n)."],
        doubts: [
          {
            id: "corte-y",
            label: "¿Por qué y = 2x − 3 corta en (0, −3) y no en (−3, 0)?",
            message: "En el eje Y la primera coordenada siempre es x = 0: sustituimos x = 0 y obtenemos y = −3, punto (0, −3).",
          },
        ],
      },
    },
    {
      title: "Dos modelos reales",
      beats: 3,
      tutor: {
        say: ["Un movimiento a velocidad constante es proporcionalidad (e = 12t) y un precio fijo es constante (y = 14)."],
        doubts: [
          {
            id: "buffet",
            label: "¿Por qué un buffet libre es una función constante?",
            message: "Porque pagas siempre 14 € independientemente de la cantidad x que comas: la pendiente es 0.",
          },
        ],
      },
    },
    {
      title: "Reto: constante y general",
      done: solved,
      tutor: {
        say: ["Lleva K a altura 5 para y = 5, y sitúa N(0, −3) y P(3, 3) para trazar y = 2x − 3."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "y = 5 pasa por (−2, 5). En y = 2x − 3, si x = 0 → y = −3 y si x = 3 → y = 3.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-66"
      title="2. Tipos de funciones lineales"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL_TIPOS_4ESO)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · clasificación">Tres tipos de función lineal</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Toda función lineal tiene por ecuación <strong>y = mx + n</strong>, con tres casos:
                  </p>
                  <Note tone="blue">
                    • <strong>Proporcionalidad</strong> (<strong>y = mx</strong>, n = 0): recta por el origen (0, 0).
                    Ejemplo: <strong>y = −(3/2)x</strong>.
                  </Note>
                  <Reveal at={1} beat={beat}>
                    <Note tone="green">
                      • <strong>Constante</strong> (<strong>y = n</strong>, m = 0): recta horizontal paralela al eje X.
                      Ejemplo: <strong>y = 5</strong>.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="purple">
                      • <strong>General</strong> (<strong>y = mx + n</strong>): pendiente m, corta al eje Y en{" "}
                      <strong>(0, n)</strong>. Ejemplo: <strong>y = 2x − 3</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane
                    label="Los tres tipos de función lineal en el plano"
                    xMin={-3}
                    xMax={4}
                    yMin={-4}
                    yMax={6}
                  >
                    {(plot) => (
                      <g pointerEvents="none">
                        <Line plot={plot} through={[0, 0]} slope={-1.5} color={C.curve} />
                        <circle cx={plot.x(0)} cy={plot.y(0)} r={5} fill={C.curve} />
                        <Tag plot={plot} x={-2} y={3} text="y = −(3/2)x" color={C.curve} side={1} dy={-8} />
                        {beat >= 1 && (
                          <>
                            <Line plot={plot} through={[0, 5]} slope={0} color={C.tangent} />
                            <Tag plot={plot} x={2} y={5} text="y = 5" color={C.tangent} side={1} dy={-10} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <Line plot={plot} through={[0, -3]} slope={2} color={C.point} />
                            <circle cx={plot.x(0)} cy={plot.y(-3)} r={5.5} fill={C.point} />
                            <Tag plot={plot} x={2.5} y={2} text="y = 2x − 3" color={C.point} side={1} dy={16} />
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
              <PageHeading eyebrow="Comparar · leer m y n">Cortes con el eje Y y altura fija</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    En <strong>y = 2x − 3</strong>, al hacer x = 0 queda y = −3: la recta corta al eje Y en{" "}
                    <strong>(0, −3)</strong>.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Note tone="red">
                      No confundas la ordenada en el origen con la pendiente (0, 2) ni intercambies las coordenadas a
                      (−3, 0).
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      En la recta horizontal <strong>y = 5</strong> todos los puntos tienen ordenada <strong>5</strong>:
                      (2, 5), (6, 5), (11, 5)…
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane
                    label="Corte con el eje Y en y = 2x − 3 y puntos de y = 5"
                    xMin={-2}
                    xMax={7}
                    yMin={-4}
                    yMax={7}
                  >
                    {(plot) => (
                      <g pointerEvents="none">
                        <Line plot={plot} through={[0, -3]} slope={2} color={C.curve} />
                        <circle cx={plot.x(0)} cy={plot.y(-3)} r={5.5} fill={C.point} />
                        <Tag plot={plot} x={0} y={-3} text="(0, −3)" color={C.point} side={1} dy={14} />
                        {beat >= 1 && (
                          <>
                            <circle cx={plot.x(-3)} cy={plot.y(0)} r={4} fill="none" stroke={INK.red} strokeWidth={1.8} />
                            <Tag plot={plot} x={3.5} y={4} text="m = 2" color={C.curve} side={1} dy={14} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <Line plot={plot} through={[0, 5]} slope={0} color={C.tangent} />
                            <circle cx={plot.x(2)} cy={plot.y(5)} r={5} fill={C.tangent} />
                            <circle cx={plot.x(6)} cy={plot.y(5)} r={5} fill={C.tangent} />
                            <Tag plot={plot} x={2} y={5} text="(2, 5)" color={C.tangent} side={-1} dy={-10} />
                            <Tag plot={plot} x={6} y={5} text="(6, 5)" color={C.tangent} side={-1} dy={16} />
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
              <PageHeading eyebrow="Relacionar · modelos cotidianos">Dos modelos reales</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Un ciclista va a velocidad constante de <strong>12 m/s</strong>: su recorrido es{" "}
                    <strong>e = 12t</strong>.
                  </p>
                  <Formula tex="e = 12t \quad (m = 12,\; n = 0)" />
                  <Reveal at={1} beat={beat}>
                    <Note tone="green">
                      En un buffet libre se paga <strong>14 €</strong> comas lo que comas: es una función{" "}
                      <strong>constante</strong> (<strong>y = 14</strong>, m = 0).
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">
                      La recta creciente pasa por (0, 0) con pendiente 12; la tarifa fija queda plana en altura 14.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane
                    label="Movimiento uniforme e = 12t frente a tarifa constante y = 14"
                    xMin={0}
                    xMax={4}
                    yMin={0}
                    yMax={40}
                    xLabel="x"
                    yLabel="y"
                  >
                    {(plot) => (
                      <g pointerEvents="none">
                        <Sketch
                          src={CICLISTA_SRC}
                          x={plot.left + 44}
                          y={plot.top + 26}
                          w={48}
                          h={32}
                          fallback={<CiclistaFallback x={plot.left + 44} y={plot.top + 26} />}
                        />
                        <Line plot={plot} through={[0, 0]} slope={12} color={C.curve} />
                        <circle cx={plot.x(2)} cy={plot.y(24)} r={5} fill={C.curve} />
                        <Tag plot={plot} x={2} y={24} text="e = 12t" color={C.curve} side={-1} dy={-10} />
                        {beat >= 1 && (
                          <>
                            <Line plot={plot} through={[0, 14]} slope={0} color={C.tangent} />
                            <Tag plot={plot} x={3.2} y={14} text="y = 14 (constante)" color={C.tangent} side={-1} dy={-10} />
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

        const slope = (state.py - state.ny) / 3;
        const genCol = solved ? C.tangent : C.point;
        const cteCol = state.ky === 5 ? C.tangent : C.curve;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">
              Reto: constante y general
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Construye a la vez la función constante <strong>y = 5</strong> y la lineal general{" "}
                  <strong>y = 2x − 3</strong>:
                </p>
                <Note tone="blue">
                  1. Arrastra <strong>K</strong> (en x = −2) hasta fijar la recta horizontal <strong>y = 5</strong>.
                  <br />
                  2. Sitúa <strong>N</strong> sobre el eje Y en la ordenada en el origen de <strong>y = 2x − 3</strong>.
                  <br />
                  3. Arrastra <strong>P</strong> (en x = 3) hasta su punto de la recta.
                </Note>
                <Formula tex={`\\text{Constante: } y = ${es(state.ky)} \\quad|\\quad \\text{General: } ${texGeneral(slope, state.ny)}`} />
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane
                  label="Reto: construye y = 5 e y = 2x − 3"
                  xMin={X_MIN}
                  xMax={X_MAX}
                  yMin={Y_MIN}
                  yMax={Y_MAX}
                >
                  {(plot) => (
                    <>
                      <g pointerEvents="none">
                        <line x1={plot.x(-2)} y1={plot.top} x2={plot.x(-2)} y2={plot.bottom} stroke="#5856d61c" />
                        <line x1={plot.x(3)} y1={plot.top} x2={plot.x(3)} y2={plot.bottom} stroke="#5856d61c" />
                        <Line plot={plot} through={[-2, state.ky]} slope={0} color={cteCol} dashed={!solved} />
                        <Line plot={plot} through={[0, state.ny]} slope={slope} color={genCol} dashed={!solved} />
                        <Tag
                          plot={plot}
                          x={-2}
                          y={state.ky}
                          text={`K(−2, ${es(state.ky)})`}
                          color={cteCol}
                          side={1}
                          dy={state.ky >= 6 ? 18 : -10}
                        />
                        <Tag
                          plot={plot}
                          x={0}
                          y={state.ny}
                          text={`N(0, ${es(state.ny)})`}
                          color={genCol}
                          side={1}
                          dy={state.ny >= 6 ? 18 : -10}
                        />
                        <Tag
                          plot={plot}
                          x={3}
                          y={state.py}
                          text={`P(3, ${es(state.py)})`}
                          color={genCol}
                          side={1}
                          dy={state.py >= 6 ? 18 : -10}
                        />
                      </g>
                      <DraggablePoint
                        x={plot.x(-2)}
                        y={plot.y(state.ky)}
                        label="Altura de la función constante K"
                        color={cteCol}
                        step={Math.abs(plot.y(0) - plot.y(1))}
                        onMove={(_, my) =>
                          setState((s) => ({
                            ...s,
                            ky: Math.max(Y_MIN, Math.min(Y_MAX, Math.round(plot.uny(my)))),
                            checked: false,
                          }))
                        }
                      />
                      <DraggablePoint
                        x={plot.x(0)}
                        y={plot.y(state.ny)}
                        label="Ordenada en el origen N"
                        color={genCol}
                        step={Math.abs(plot.y(0) - plot.y(1))}
                        onMove={(_, my) =>
                          setState((s) => ({
                            ...s,
                            ny: Math.max(Y_MIN, Math.min(Y_MAX, Math.round(plot.uny(my)))),
                            checked: false,
                          }))
                        }
                      />
                      <DraggablePoint
                        x={plot.x(3)}
                        y={plot.y(state.py)}
                        label="Punto P en x = 3"
                        color={genCol}
                        step={Math.abs(plot.y(0) - plot.y(1))}
                        onMove={(_, my) =>
                          setState((s) => ({
                            ...s,
                            py: Math.max(Y_MIN, Math.min(Y_MAX, Math.round(plot.uny(my)))),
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

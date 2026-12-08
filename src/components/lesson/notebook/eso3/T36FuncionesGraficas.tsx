"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve, PointOnCurve, Tag } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const TERMOMETRO_SRC = "/lesson/notebook/funciones-3eso/termometro.png";

function TermometroFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 5} y={y - 22} width={10} height={34} rx={5} fill="#ffffff" stroke={C.ink} strokeWidth={1.7} />
      <circle cx={x} cy={y + 15} r={8.5} fill={INK.red} fillOpacity={0.8} stroke={C.ink} strokeWidth={1.7} />
      <rect x={x - 2.5} y={y - 7} width={5} height={20} rx={2.5} fill={INK.red} fillOpacity={0.8} />
    </g>
  );
}

const TEMP_PTS: [number, number][] = [
  [0, 12],
  [4, 8],
  [9, 14],
  [14, 22],
  [18, 19],
  [24, 13],
];

function tempFn(x: number): number {
  if (x <= 0) return 12;
  if (x >= 24) return 13;
  for (let i = 0; i < TEMP_PTS.length - 1; i += 1) {
    const [x0, y0] = TEMP_PTS[i]!;
    const [x1, y1] = TEMP_PTS[i + 1]!;
    if (x >= x0 && x <= x1) return y0 + ((x - x0) / (x1 - x0)) * (y1 - y0);
  }
  return 13;
}

const EAGLE_PTS: [number, number][] = [
  [0, 20],
  [3, 80],
  [5, 120],
  [10, 100],
  [14, 40],
  [18, 0],
];

function eagleFn(x: number): number {
  if (x < 0 || x > 18) return NaN;
  for (let i = 0; i < EAGLE_PTS.length - 1; i += 1) {
    const [x0, y0] = EAGLE_PTS[i]!;
    const [x1, y1] = EAGLE_PTS[i + 1]!;
    if (x >= x0 && x <= x1) return y0 + ((x - x0) / (x1 - x0)) * (y1 - y0);
  }
  return NaN;
}

/**
 * Rótulo de un punto de la gráfica de f: a la derecha (o a la izquierda junto
 * al borde) y por encima o por debajo según hacia dónde va la curva, para no
 * escribir encima del trazo.
 */
function labelSide(f: (x: number) => number, x: number, toLeft: boolean, d: number) {
  const side: 1 | -1 = toLeft ? -1 : 1;
  const next = f(x + side * d);
  const dy = Number.isFinite(next) && next > f(x) ? 24 : -12;
  return { side, dy };
}

/** Parábola (es función) y curva tumbada x = (y − 1)²/2 − 2 (no lo es). */
const parabola = (x: number) => (x * x) / 2 - 1;
const tumbadaX = (y: number) => ((y - 1) * (y - 1)) / 2 - 2;
const tumbadaCortes = (x: number): number[] => {
  if (x < -2) return [];
  if (x === -2) return [1];
  const r = Math.sqrt(2 * (x + 2));
  return [1 + r, 1 - r];
};

const X_MIN = 0;
const X_MAX = 10;
const Y_MIN = 0;
const Y_MAX = 8;

type State = {
  inspectT: number;
  /** Abscisa de la recta vertical que el alumno arrastra en la hoja 2. */
  vx: number;
  ax: number;
  ay: number;
  bx: number;
  by: number;
  cx: number;
  cy: number;
  dx: number;
  dy: number;
  checked: boolean;
};

const INITIAL: State = {
  inspectT: 6,
  vx: 1,
  ax: 2,
  ay: 3,
  bx: 2,
  by: 6,
  cx: 6,
  cy: 5,
  dx: 8,
  dy: 3,
  checked: false,
};

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    inspectT: Math.round(num(s.inspectT, INITIAL.inspectT, 0, 18)),
    vx: Math.round(num(s.vx, INITIAL.vx, -3.5, 3.5) * 2) / 2,
    ax: Math.round(num(s.ax, INITIAL.ax, X_MIN, X_MAX)),
    ay: Math.round(num(s.ay, INITIAL.ay, Y_MIN, Y_MAX)),
    bx: Math.round(num(s.bx, INITIAL.bx, X_MIN, X_MAX)),
    by: Math.round(num(s.by, INITIAL.by, Y_MIN, Y_MAX)),
    cx: Math.round(num(s.cx, INITIAL.cx, X_MIN, X_MAX)),
    cy: Math.round(num(s.cy, INITIAL.cy, Y_MIN, Y_MAX)),
    dx: Math.round(num(s.dx, INITIAL.dx, X_MIN, X_MAX)),
    dy: Math.round(num(s.dy, INITIAL.dy, Y_MIN, Y_MAX)),
    checked: s.checked === true,
  };
};

/**
 * Validador puro del reto de funciones, dominio y recorrido:
 * cuatro puntos con abscisas distintas, dominio [1, 9], recorrido [2, 7]
 * y un vértice en (5, 4).
 */
export function checkFuncionesGraficas(
  ax: number,
  ay: number,
  bx: number,
  by: number,
  cx: number,
  cy: number,
  dx: number,
  dy: number,
) {
  const pts = [
    { x: ax, y: ay },
    { x: bx, y: by },
    { x: cx, y: cy },
    { x: dx, y: dy },
  ];
  const xs = pts.map((p) => p.x);
  const dupX = xs.find((x, i) => xs.indexOf(x) !== i);
  if (dupX !== undefined) {
    return {
      ok: false,
      message: `Hay dos puntos en la misma vertical x = ${es(dupX)}. En una función, cada valor de x tiene un único valor de y.`,
    };
  }
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  if (minX !== 1 || maxX !== 9) {
    return {
      ok: false,
      message: `El dominio actual abarca de ${es(minX)} a ${es(maxX)}. Ajusta los extremos horizontales para que el dominio sea [1, 9].`,
    };
  }
  const ys = pts.map((p) => p.y);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  if (minY !== 2 || maxY !== 7) {
    return {
      ok: false,
      message: `El recorrido actual va de ${es(minY)} a ${es(maxY)}. Ajusta las alturas mínima y máxima para que el recorrido sea [2, 7].`,
    };
  }
  const hasControl = pts.some((p) => p.x === 5 && p.y === 4);
  if (!hasControl) {
    return {
      ok: false,
      message: "Falta colocar uno de los vértices en (5, 4) para que la función valga 4 en x = 5.",
    };
  }
  return {
    ok: true,
    message: "Conseguido: ninguna vertical corta dos puntos, el dominio es [1, 9], el recorrido es [2, 7] y pasa por (5, 4).",
  };
}

export default function T36FuncionesGraficas() {
  const [state, setState] = useNotebookState("n3e-36", INITIAL, validate);
  const result = state.checked
    ? checkFuncionesGraficas(
        state.ax,
        state.ay,
        state.bx,
        state.by,
        state.cx,
        state.cy,
        state.dx,
        state.dy,
      )
    : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Dos variables, dos ejes",
      beats: 3,
      tutor: {
        say: ["En el eje horizontal (abscisas) va la variable independiente x; en el vertical (ordenadas), la dependiente y."],
        doubts: [
          {
            id: "escalas",
            label: "¿Por qué mirar la escala de cada eje?",
            message: "Un cuadrito puede representar 2 h en horizontal y 5 °C en vertical: sin leer la escala no se pueden cuantificar los cambios.",
          },
        ],
      },
    },
    {
      title: "Un único valor para cada x",
      beats: 3,
      tutor: {
        say: ["Una función asocia a cada valor de x un único valor de y. Dos x distintos sí pueden compartir la misma y."],
        doubts: [
          {
            id: "vertical",
            label: "¿Cómo aplico el criterio de la vertical?",
            message: "Pasa una recta vertical por toda la gráfica: si en algún sitio la corta en dos o más puntos, no es una función.",
          },
          {
            id: "horizontal",
            label: "¿Y si una horizontal la corta dos veces?",
            message: "No pasa nada: significa que dos valores de x tienen la misma y, y eso una función lo permite.",
          },
        ],
      },
    },
    {
      title: "Dominio y recorrido",
      beats: 3,
      tutor: {
        say: ["El dominio se lee en el eje X (para qué valores existe la función); el recorrido, en el eje Y (valores que alcanza)."],
        doubts: [
          {
            id: "vuelo",
            label: "¿Cuál es el dominio y el recorrido del águila?",
            message: "La observación dura de 0 a 18 min (dominio [0, 18]) y su altura oscila entre 0 y 120 m (recorrido [0, 120]).",
          },
        ],
      },
    },
    {
      title: "Reto: dominio, recorrido y función",
      done: solved,
      tutor: {
        say: ["Coloca A, B, C y D en verticales distintas para formar una función con dominio [1, 9], recorrido [2, 7] y que pase por (5, 4)."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "El dominio es la sombra de la gráfica sobre el eje X: fíjate en el punto más a la izquierda y en el más a la derecha. El recorrido es la sombra sobre el eje Y: el punto más bajo y el más alto.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-36"
      title="Las funciones y sus gráficas"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · variables y escalas">Dos variables, dos ejes</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Una gráfica relaciona dos variables: en el eje de <strong>abscisas</strong> (<strong>x</strong>) va
                    la variable <strong>independiente</strong>, y en el de <strong>ordenadas</strong> (<strong>y</strong>
                    ), la <strong>dependiente</strong>.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Se lee siempre <strong>de izquierda a derecha</strong>, viendo cómo cambia <strong>y</strong> al
                      aumentar <strong>x</strong>.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">
                      Fíjate en la <strong>escala</strong> de cada eje: aquí cada marca horizontal son{" "}
                      <strong>5 h</strong> y en vertical cada marca son <strong>5 °C</strong>. De 4 h a 14 h sube{" "}
                      <strong>14 °C</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Temperatura según la hora del día" xMin={0} xMax={24} yMin={0} yMax={25} xLabel="h" yLabel="°C">
                    {(plot) => (
                      <g pointerEvents="none">
                        <Sketch
                          src={TERMOMETRO_SRC}
                          x={plot.right - 26}
                          y={plot.top + 34}
                          w={26}
                          h={52}
                          fallback={<TermometroFallback x={plot.right - 26} y={plot.top + 34} />}
                        />
                        <Curve plot={plot} f={tempFn} color={C.curve} />
                        {beat >= 1 && (
                          <>
                            <line
                              x1={plot.x(4)}
                              y1={plot.y(8)}
                              x2={plot.x(14)}
                              y2={plot.y(8)}
                              stroke={C.point}
                              strokeDasharray="4 4"
                              strokeWidth={1.8}
                            />
                            <line
                              x1={plot.x(14)}
                              y1={plot.y(8)}
                              x2={plot.x(14)}
                              y2={plot.y(22)}
                              stroke={C.point}
                              strokeDasharray="4 4"
                              strokeWidth={1.8}
                            />
                            <circle cx={plot.x(4)} cy={plot.y(8)} r={5} fill={C.point} />
                            <circle cx={plot.x(14)} cy={plot.y(22)} r={5} fill={C.point} />
                            <Tag plot={plot} x={4} y={8} text="(4, 8)" color={C.point} side={1} dy={16} />
                            <Tag plot={plot} x={14} y={22} text="(14, 22)" color={C.point} side={-1} dy={-8} />
                          </>
                        )}
                        {beat >= 2 && (
                          <Tag plot={plot} x={14} y={15} text="+14 °C en 10 h" color={C.tangent} side={1} dy={0} />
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
              <PageHeading eyebrow="Explicar · criterio de la vertical">Un único valor para cada x</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Una <strong>función</strong> asocia a cada valor de <strong>x</strong> un <strong>único valor</strong>{" "}
                    de <strong>y</strong>. En la gráfica: cada recta vertical la corta <strong>como mucho una vez</strong>.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">
                      Dos valores de <strong>x</strong> sí pueden tener la misma <strong>y</strong>: la horizontal{" "}
                      <strong>y = 1</strong> corta la parábola en x = −2 y en x = 2. Sigue siendo función.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      Esta curva tumbada <strong>no es función</strong>: casi todas las verticales la cortan dos veces.
                      Arrastra la vertical para verlo.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Criterio de la recta vertical" xMin={-4} xMax={4} yMin={-4} yMax={5}>
                    {(plot) => {
                      const cortes = beat >= 2 ? tumbadaCortes(state.vx) : [parabola(state.vx)];
                      const tumbada = Array.from({ length: 181 }, (_, i) => -4 + i * 0.05)
                        .map((y, i) => `${i === 0 ? "M" : "L"}${plot.x(tumbadaX(y)).toFixed(2)},${plot.y(y).toFixed(2)}`)
                        .join(" ");
                      const corteColor = beat >= 2 ? INK.red : C.tangent;
                      return (
                        <>
                          <g pointerEvents="none">
                            {beat < 2 ? (
                              <Curve plot={plot} f={parabola} color={C.curve} />
                            ) : (
                              <path d={tumbada} fill="none" stroke={C.curve} strokeWidth={3} />
                            )}
                            {beat === 1 && (
                              <>
                                <line x1={plot.left} y1={plot.y(1)} x2={plot.right} y2={plot.y(1)} stroke={C.secant} strokeWidth={1.8} strokeDasharray="5 4" />
                                <circle cx={plot.x(-2)} cy={plot.y(1)} r={5.5} fill={C.secant} />
                                <circle cx={plot.x(2)} cy={plot.y(1)} r={5.5} fill={C.secant} />
                              </>
                            )}
                            <line x1={plot.x(state.vx)} y1={plot.top} x2={plot.x(state.vx)} y2={plot.bottom} stroke={C.point} strokeWidth={1.8} strokeDasharray="5 4" />
                            {cortes.map((y) => (
                              <circle key={y} cx={plot.x(state.vx)} cy={plot.y(y)} r={5.5} fill={corteColor} />
                            ))}
                          </g>
                          <DraggablePoint
                            x={plot.x(state.vx)}
                            y={plot.y(-3.5)}
                            label="Recta vertical"
                            color={C.point}
                            step={Math.abs(plot.x(0.5) - plot.x(0))}
                            onMove={(px) =>
                              setState((s) => ({
                                ...s,
                                vx: Math.max(-3.5, Math.min(3.5, Math.round(plot.unx(px) * 2) / 2)),
                              }))
                            }
                          />
                        </>
                      );
                    }}
                  </CartesianPlane>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          const yVal = eagleFn(state.inspectT);
          const tag = labelSide(eagleFn, state.inspectT, false, 0.6);
          return (
            <>
              <PageHeading eyebrow="Explorar · ejes X e Y">Dominio y recorrido</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    El <strong>dominio</strong> es el conjunto de valores de <strong>x</strong> para los que la función
                    está definida. El <strong>recorrido</strong> son los valores de <strong>y</strong> que alcanza.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Note tone="green">
                      Vuelo del águila: dominio <strong>[0, 18] min</strong> (eje X) y recorrido{" "}
                      <strong>[0, 120] m</strong> (eje Y).
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="purple">
                      Arrastra el punto por la gráfica: en <strong>t = {es(state.inspectT)} min</strong> el águila está a{" "}
                      <strong>{es(yVal)} m</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Dominio y recorrido del vuelo de un águila" xMin={0} xMax={20} yMin={0} yMax={140} xLabel="min" yLabel="m">
                    {(plot) => (
                      <>
                        <g pointerEvents="none">
                          <line x1={plot.x(0)} y1={plot.y(0)} x2={plot.x(18)} y2={plot.y(0)} stroke={C.secant} strokeWidth={5} />
                          <Tag plot={plot} x={9} y={0} text="Dominio [0, 18]" color={C.secant} side={1} dy={-10} />
                          {beat >= 1 && (
                            <>
                              <line x1={plot.x(0)} y1={plot.y(0)} x2={plot.x(0)} y2={plot.y(120)} stroke={C.point} strokeWidth={5} />
                              <line x1={plot.x(0)} y1={plot.y(120)} x2={plot.x(5)} y2={plot.y(120)} stroke={C.point} strokeWidth={1.4} strokeDasharray="3 4" />
                              <Tag plot={plot} x={0} y={132} text="Recorrido [0, 120]" color={C.point} side={1} dy={4} />
                            </>
                          )}
                          <Curve plot={plot} f={eagleFn} color={C.curve} />
                          <line
                            x1={plot.x(state.inspectT)}
                            y1={plot.y(0)}
                            x2={plot.x(state.inspectT)}
                            y2={plot.y(yVal)}
                            stroke={C.point}
                            strokeDasharray="4 4"
                          />
                          <line
                            x1={plot.x(0)}
                            y1={plot.y(yVal)}
                            x2={plot.x(state.inspectT)}
                            y2={plot.y(yVal)}
                            stroke={C.point}
                            strokeDasharray="4 4"
                          />
                        </g>
                        <Tag plot={plot} x={state.inspectT} y={yVal} text="P" color={C.point} side={tag.side} dy={tag.dy} />
                        <DraggablePoint
                          x={plot.x(state.inspectT)}
                          y={plot.y(yVal)}
                          label="Punto P del vuelo"
                          color={C.point}
                          step={Math.abs(plot.x(1) - plot.x(0))}
                          onMove={(px) =>
                            setState((s) => ({ ...s, inspectT: Math.max(0, Math.min(18, Math.round(plot.unx(px)))) }))
                          }
                        />
                      </>
                    )}
                  </CartesianPlane>
                </div>
              </div>
            </>
          );
        }

        const pts = [
          { key: "a", name: "A", x: state.ax, y: state.ay },
          { key: "b", name: "B", x: state.bx, y: state.by },
          { key: "c", name: "C", x: state.cx, y: state.cy },
          { key: "d", name: "D", x: state.dx, y: state.dy },
        ];
        const xs = pts.map((p) => p.x);
        const dupX = xs.find((x, i) => xs.indexOf(x) !== i);
        const minX = Math.min(...xs);
        const maxX = Math.max(...xs);
        const ys = pts.map((p) => p.y);
        const minY = Math.min(...ys);
        const maxY = Math.max(...ys);
        const sorted = [...pts].sort((p, q) => p.x - q.x);
        const colorOf = (base: string) => (solved ? C.tangent : base);

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Dominio, recorrido y función</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Arrastra los cuatro vértices para construir una <strong>función</strong> (sin dos puntos en la misma
                  vertical) que cumpla:
                </p>
                <Note tone="blue">
                  • <strong>Dominio:</strong> de x = 1 a x = 9 ([1, 9]).
                  <br />• <strong>Recorrido:</strong> de y = 2 a y = 7 ([2, 7]).
                  <br />• Pasa con un vértice por <strong>(5, 4)</strong>.
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane label="Reto: construye una función con dominio [1, 9] y recorrido [2, 7]" xMin={X_MIN} xMax={X_MAX} yMin={Y_MIN} yMax={Y_MAX}>
                  {(plot) => (
                    <>
                      <g pointerEvents="none">
                        {/* Proyección actual de dominio y recorrido sobre los ejes */}
                        <line
                          x1={plot.x(minX)}
                          y1={plot.y(0)}
                          x2={plot.x(maxX)}
                          y2={plot.y(0)}
                          stroke={minX === 1 && maxX === 9 ? C.tangent : C.curve}
                          strokeWidth={5}
                        />
                        <line
                          x1={plot.x(0)}
                          y1={plot.y(minY)}
                          x2={plot.x(0)}
                          y2={plot.y(maxY)}
                          stroke={minY === 2 && maxY === 7 ? C.tangent : C.point}
                          strokeWidth={5}
                        />
                        {/* Marca objetivo (5, 4) */}
                        <circle cx={plot.x(5)} cy={plot.y(4)} r={7} fill="none" stroke={C.secant} strokeWidth={1.8} strokeDasharray="3 3" />
                        {dupX !== undefined ? (
                          <line
                            x1={plot.x(dupX)}
                            y1={plot.top}
                            x2={plot.x(dupX)}
                            y2={plot.bottom}
                            stroke={INK.red}
                            strokeWidth={2}
                            strokeDasharray="6 4"
                          />
                        ) : (
                          <polyline
                            points={sorted.map((p) => `${plot.x(p.x)},${plot.y(p.y)}`).join(" ")}
                            fill="none"
                            stroke={solved ? C.tangent : C.curve}
                            strokeWidth={2.5}
                            strokeDasharray={solved ? undefined : "6 4"}
                          />
                        )}
                        <Tag plot={plot} x={state.ax} y={state.ay} text={`A(${es(state.ax)}, ${es(state.ay)})`} color={colorOf(C.curve)} side={state.ax >= 8 ? -1 : 1} />
                        <Tag plot={plot} x={state.bx} y={state.by} text={`B(${es(state.bx)}, ${es(state.by)})`} color={colorOf(C.point)} side={state.bx >= 8 ? -1 : 1} dy={state.ax === state.bx && state.ay === state.by ? 18 : -10} />
                        <Tag plot={plot} x={state.cx} y={state.cy} text={`C(${es(state.cx)}, ${es(state.cy)})`} color={colorOf(C.secant)} side={state.cx >= 8 ? -1 : 1} />
                        <Tag plot={plot} x={state.dx} y={state.dy} text={`D(${es(state.dx)}, ${es(state.dy)})`} color={colorOf(INK.amber)} side={state.dx >= 8 ? -1 : 1} />
                      </g>
                      <DraggablePoint
                        x={plot.x(state.ax)}
                        y={plot.y(state.ay)}
                        label="Vértice A"
                        color={colorOf(C.curve)}
                        step={30}
                        onMove={(px, py) =>
                          setState((s) => ({
                            ...s,
                            ax: Math.max(X_MIN, Math.min(X_MAX, Math.round(plot.unx(px)))),
                            ay: Math.max(Y_MIN, Math.min(Y_MAX, Math.round(plot.uny(py)))),
                            checked: false,
                          }))
                        }
                      />
                      <DraggablePoint
                        x={plot.x(state.bx)}
                        y={plot.y(state.by)}
                        label="Vértice B"
                        color={colorOf(C.point)}
                        step={30}
                        onMove={(px, py) =>
                          setState((s) => ({
                            ...s,
                            bx: Math.max(X_MIN, Math.min(X_MAX, Math.round(plot.unx(px)))),
                            by: Math.max(Y_MIN, Math.min(Y_MAX, Math.round(plot.uny(py)))),
                            checked: false,
                          }))
                        }
                      />
                      <DraggablePoint
                        x={plot.x(state.cx)}
                        y={plot.y(state.cy)}
                        label="Vértice C"
                        color={colorOf(C.secant)}
                        step={30}
                        onMove={(px, py) =>
                          setState((s) => ({
                            ...s,
                            cx: Math.max(X_MIN, Math.min(X_MAX, Math.round(plot.unx(px)))),
                            cy: Math.max(Y_MIN, Math.min(Y_MAX, Math.round(plot.uny(py)))),
                            checked: false,
                          }))
                        }
                      />
                      <DraggablePoint
                        x={plot.x(state.dx)}
                        y={plot.y(state.dy)}
                        label="Vértice D"
                        color={colorOf(INK.amber)}
                        step={30}
                        onMove={(px, py) =>
                          setState((s) => ({
                            ...s,
                            dx: Math.max(X_MIN, Math.min(X_MAX, Math.round(plot.unx(px)))),
                            dy: Math.max(Y_MIN, Math.min(Y_MAX, Math.round(plot.uny(py)))),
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

"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, INK, Note, PageHeading, Sketch, type Plot } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve, Tag } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";
import { notebookNumber } from "../format";
import { useTween } from "../tween";

const PIEDRA_SRC = "/lesson/notebook/elementales-1-4esoa/piedra-lanzada.png";

function PiedraFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <path
        d={`M ${x - 10} ${y + 8} Q ${x - 13} ${y - 2} ${x - 4} ${y - 7} Q ${x + 7} ${y - 9} ${x + 11} ${y + 1} Q ${x + 9} ${y + 10} ${x - 10} ${y + 8} Z`}
        fill="#e2e8f0"
        stroke={C.ink}
        strokeWidth={1.7}
      />
      <line x1={x} y1={y - 11} x2={x} y2={y - 22} stroke={C.curve} strokeWidth={1.8} strokeLinecap="round" />
      <path d={`M ${x - 4} ${y - 18} L ${x} ${y - 23} L ${x + 4} ${y - 18}`} fill="none" stroke={C.curve} strokeWidth={1.7} strokeLinecap="round" />
    </g>
  );
}

const T_MIN = 0;
const T_MAX = 5;
const H_MIN = 0;
const H_MAX = 24;

export type CuadAplicacionesState = {
  mx: number;
  my: number;
  sx: number;
  px: number;
  checked: boolean;
};

export const INITIAL_APLICACIONES_4ESO: CuadAplicacionesState = {
  mx: 1.5,
  my: 14,
  sx: 3,
  px: 2,
  checked: false,
};

const snapHalf = (v: unknown, fb: number, lo: number, hi: number) =>
  Math.max(lo, Math.min(hi, Math.round(num(v, fb, lo, hi) * 2) / 2));

const nextY2D = (
  curX: number,
  curY: number,
  mx: number,
  my: number,
  plot: Plot,
  xStep: number,
  lo: number,
  hi: number,
) => {
  const dy = my - plot.y(curY);
  if (Math.abs(mx - plot.x(curX)) < 0.5 && Math.abs(Math.abs(dy) - xStep) < 0.5) {
    return Math.round(num(curY + (dy < 0 ? 1 : -1), curY, lo, hi));
  }
  return Math.round(num(plot.uny(my), curY, lo, hi));
};

const validate = (raw: unknown): CuadAplicacionesState => {
  const s = (raw ?? {}) as Partial<CuadAplicacionesState>;
  return {
    mx: snapHalf(s.mx, INITIAL_APLICACIONES_4ESO.mx, 0.5, 4.5),
    my: Math.round(num(s.my, INITIAL_APLICACIONES_4ESO.my, 5, 23)),
    sx: snapHalf(s.sx, INITIAL_APLICACIONES_4ESO.sx, 1, 4.5),
    px: snapHalf(s.px, INITIAL_APLICACIONES_4ESO.px, 0.5, 4),
    checked: s.checked === true,
  };
};

/** Validador puro del reto h = 20t − 5t²: máximo M(2, 20), suelo S(4, 0) y paso por 15 m en P(1, 15). */
export function checkCuadAplicaciones4Eso(mx: number, my: number, sx: number, px: number) {
  if (mx !== 2) {
    return {
      ok: false,
      message: `La piedra alcanza la altura máxima en t_v = −20 / (2 · (−5)) = 2 s, pero has situado M en t = ${es(mx)} s.`,
    };
  }
  if (my !== 20) {
    return {
      ok: false,
      message: `En t = 2 s la altura máxima es h(2) = 20 · 2 − 5 · 4 = 20 m, pero M marca ${es(my)} m.`,
    };
  }
  if (sx !== 4) {
    return {
      ok: false,
      message: `La piedra cae al suelo cuando 20t − 5t² = 0 (t > 0), es decir en t = 4 s, pero S está en t = ${es(sx)} s.`,
    };
  }
  if (px !== 1) {
    if (px === 3) {
      return {
        ok: false,
        message: "En t = 3 s la piedra pasa por 15 m bajando; coloca P en el primer instante en que llega a 15 m (subiendo).",
      };
    }
    return {
      ok: false,
      message: `Al resolver 20t − 5t² = 15 (t² − 4t + 3 = 0), el primer instante es t = 1 s, no t = ${es(px)} s.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: máximo M(2, 20), llegada al suelo S(4, 0) y primer paso por 15 m en P(1, 15) sobre h = 20t − 5t².",
  };
}

function texHeightModel(mx: number, my: number) {
  const a = -my / (mx * mx);
  const b = (2 * my) / mx;
  return `h(t) = ${notebookNumber(b, 2).tex}t - ${notebookNumber(Math.abs(a), 2).tex}t^2`;
}

function PiedraTrayectoriaGraph({ beat }: { beat: number }) {
  const endT = useTween(beat >= 2 ? 4 : beat === 1 ? 2 : 1, beat);
  return (
    <CartesianPlane
      label="Altura h = 20t − 5t² en el dominio [0, 4]"
      xMin={-0.5}
      xMax={5}
      yMin={-4}
      yMax={24}
      xLabel="t (s)"
      yLabel="h (m)"
    >
      {(plot) => (
        <g pointerEvents="none">
          <Sketch
            src={PIEDRA_SRC}
            x={plot.left + 38}
            y={plot.top + 32}
            w={36}
            h={36}
            fallback={<PiedraFallback x={plot.left + 38} y={plot.top + 32} />}
          />
          {beat >= 2 && (
            <Curve
              plot={plot}
              f={(t) => (t < 0 || t > 4 ? 20 * t - 5 * t * t : NaN)}
              color={INK.red}
              width={2.2}
              dashed
            />
          )}
          <Curve
            plot={plot}
            f={(t) => (t >= 0 && t <= endT ? 20 * t - 5 * t * t : NaN)}
            color={C.curve}
          />
          <circle cx={plot.x(0)} cy={plot.y(0)} r={5} fill={C.ink} />
          {beat >= 1 && (
            <>
              <circle cx={plot.x(2)} cy={plot.y(20)} r={5.5} fill={C.tangent} />
              <Tag plot={plot} x={2} y={20} text="Máx (2, 20)" color={C.tangent} side={1} dy={-8} />
            </>
          )}
          {beat >= 2 && (
            <>
              <circle cx={plot.x(4)} cy={plot.y(0)} r={5.5} fill={C.point} />
              <Tag plot={plot} x={4} y={0} text="(4, 0)" color={C.point} side={1} dy={-10} />
            </>
          )}
        </g>
      )}
    </CartesianPlane>
  );
}

export default function A75CuadAplicaciones() {
  const [state, setState] = useNotebookState("n4a-75", INITIAL_APLICACIONES_4ESO, validate);
  const result = state.checked
    ? checkCuadAplicaciones4Eso(state.mx, state.my, state.sx, state.px)
    : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Una piedra lanzada hacia arriba",
      beats: 3,
      tutor: {
        say: ["La altura h = 20t − 5t² es una parábola invertida (a = −5 < 0) cuyo dominio físico va de t = 0 a t = 4 s."],
        doubts: [
          {
            id: "dominio-piedra",
            label: "¿Por qué el dominio termina en t = 4 s?",
            message: "Porque 20t − 5t² = 5t(4 − t) = 0 en t = 0 (lanzamiento) y t = 4 (llega al suelo). Para t > 4 la piedra ya está en tierra.",
          },
        ],
      },
    },
    {
      title: "¿Cuándo supera los 15 metros?",
      beats: 3,
      tutor: {
        say: ["Igualar h(t) = 15 da dos instantes: t = 1 s al subir y t = 3 s al bajar. Entre ambos está por encima de 15 m."],
        doubts: [
          {
            id: "dos-veces",
            label: "¿Por qué pasa dos veces por 15 m?",
            message: "Porque la altura máxima es 20 m: primero alcanza 15 m subiendo (t = 1 s) y después vuelve a pasar por 15 m bajando (t = 3 s).",
          },
        ],
      },
    },
    {
      title: "Cortes con los ejes y punto medio",
      beats: 3,
      tutor: {
        say: ["El corte con el eje Y es (0, c), los cortes con el eje X salen de ax² + bx + c = 0, y el vértice está justo en su punto medio."],
        doubts: [
          {
            id: "punto-medio",
            label: "¿Siempre está el vértice entre los dos cortes?",
            message: "Sí: por la simetría de la parábola, si corta al eje X en x₁ y x₂, el vértice tiene abscisa x_v = (x₁ + x₂) / 2.",
          },
        ],
      },
    },
    {
      title: "Reto: trayectoria de h = 20t − 5t²",
      done: solved,
      tutor: {
        say: ["Coloca M en el punto más alto, S cuando la piedra cae al suelo y P en el primer instante en que alcanza 15 m."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "t_v = −20 / (−10) = 2 s y h(2) = 20 m. Cae en t = 4 s y pasa por 15 m subiendo en t = 1 s.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-75"
      title="3. Parábolas en la vida real"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL_APLICACIONES_4ESO)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explorar · tiro vertical">Una piedra lanzada hacia arriba</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Lanzamos una piedra a <strong>20 m/s</strong>. Su altura (en metros) tras <strong>t</strong> segundos
                    es:
                  </p>
                  <Formula tex="h = 20t - 5t^2" />
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">
                      El vértice da la <strong>altura máxima</strong>: t_v = −20 / (2 · (−5)) = <strong>2 s</strong>,{" "}
                      h(2) = <strong>20 m</strong>.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      En el suelo h = 0 ⇒ 5t(4 − t) = 0 ⇒ <strong>t = 4 s</strong>. Fuera de <strong>[0, 4]</strong>{" "}
                      (tramo rojo), la fórmula sigue pero la piedra no atraviesa el suelo.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <PiedraTrayectoriaGraph beat={beat} />
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          return (
            <>
              <PageHeading eyebrow="Analizar · ecuación cuadrática">¿Cuándo supera los 15 metros?</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Queremos saber durante qué intervalo de tiempo se cumple <strong>h &gt; 15 m</strong>:
                  </p>
                  <Formula tex="20t - 5t^2 = 15 \;\Longrightarrow\; t^2 - 4t + 3 = 0" />
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">
                      Las soluciones son <strong>t = 1 s</strong> (subiendo) y <strong>t = 3 s</strong> (bajando).
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      Entre <strong>t = 1 s</strong> y <strong>t = 3 s</strong> la parábola queda por encima de la recta{" "}
                      <strong>h = 15</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Tramo con h > 15 m entre t = 1 s y t = 3 s" xMin={0} xMax={4.5} yMin={0} yMax={24} xLabel="t (s)" yLabel="h (m)">
                    {(plot) => (
                      <g pointerEvents="none">
                        <Curve plot={plot} f={(t) => (t <= 4 ? 20 * t - 5 * t * t : NaN)} color={C.curve} />
                        {beat >= 1 && (
                          <>
                            <line
                              x1={plot.left}
                              y1={plot.y(15)}
                              x2={plot.right}
                              y2={plot.y(15)}
                              stroke={C.secant}
                              strokeDasharray="5 4"
                              strokeWidth={2}
                            />
                            <Tag plot={plot} x={3.8} y={15} text="h = 15 m" color={C.secant} side={-1} dy={-8} />
                            <circle cx={plot.x(1)} cy={plot.y(15)} r={5} fill={C.point} />
                            <circle cx={plot.x(3)} cy={plot.y(15)} r={5} fill={C.point} />
                            <Tag plot={plot} x={1} y={15} text="(1, 15)" color={C.point} side={-1} dy={-8} />
                            <Tag plot={plot} x={3} y={15} text="(3, 15)" color={C.point} side={1} dy={-8} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <Curve
                              plot={plot}
                              f={(t) => (t >= 1 && t <= 3 ? 20 * t - 5 * t * t : NaN)}
                              color={C.tangent}
                              width={4}
                            />
                            <line
                              x1={plot.x(1)}
                              y1={plot.y(0)}
                              x2={plot.x(3)}
                              y2={plot.y(0)}
                              stroke={C.tangent}
                              strokeWidth={4}
                            />
                            <Tag plot={plot} x={2} y={0} text="1 < t < 3" color={C.tangent} side={1} dy={-10} />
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
              <PageHeading eyebrow="Relacionar · cortes y simetría">Cortes con los ejes y punto medio</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    En <strong>y = x² − 6x + 8</strong> los cortes con los ejes sitúan toda la parábola:
                  </p>
                  <Note tone="blue">
                    <strong>Eje Y</strong> (x = 0): y = <strong>8</strong> ⇒ <strong>(0, 8)</strong>.
                  </Note>
                  <Reveal at={1} beat={beat}>
                    <Note tone="green">
                      <strong>Eje X</strong> (y = 0): x² − 6x + 8 = 0 ⇒ <strong>(2, 0)</strong> y <strong>(4, 0)</strong>.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="purple">
                      El vértice queda en el <strong>punto medio</strong> de los cortes: x_v = (2 + 4) / 2 ={" "}
                      <strong>3</strong> ⇒ <strong>V(3, −1)</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Cortes con los ejes y vértice de y = x² − 6x + 8" xMin={-1} xMax={6} yMin={-2} yMax={9}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Curve plot={plot} f={(x) => x * x - 6 * x + 8} color={C.curve} />
                        <circle cx={plot.x(0)} cy={plot.y(8)} r={5.5} fill={C.curve} />
                        <Tag plot={plot} x={0} y={8} text="(0, 8)" color={C.curve} side={1} dy={6} />
                        {beat >= 1 && (
                          <>
                            <circle cx={plot.x(2)} cy={plot.y(0)} r={5.5} fill={C.tangent} />
                            <circle cx={plot.x(4)} cy={plot.y(0)} r={5.5} fill={C.tangent} />
                            <Tag plot={plot} x={2} y={0} text="(2, 0)" color={C.tangent} side={-1} dy={-10} />
                            <Tag plot={plot} x={4} y={0} text="(4, 0)" color={C.tangent} side={1} dy={-10} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <line
                              x1={plot.x(3)}
                              y1={plot.top}
                              x2={plot.x(3)}
                              y2={plot.bottom}
                              stroke={C.point}
                              strokeDasharray="4 4"
                            />
                            <circle cx={plot.x(3)} cy={plot.y(-1)} r={5.5} fill={C.point} />
                            <Tag plot={plot} x={3} y={-1} text="V(3, −1)" color={C.point} side={1} dy={16} />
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

        const curveColor = solved ? C.tangent : C.curve;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">
              Reto: trayectoria de h = 20t − 5t²
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Ajusta los puntos clave de la piedra lanzada según <strong>h = 20t − 5t²</strong>:
                </p>
                <Note tone="blue">
                  1. Lleva <strong>M</strong> al punto de altura máxima.
                  <br />
                  2. Sitúa <strong>S</strong> en el instante en que cae al suelo.
                  <br />
                  3. Coloca <strong>P</strong> en el primer instante en que alcanza <strong>15 m</strong>.
                </Note>
                <Formula tex={texHeightModel(state.mx, state.my)} />
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane
                  label="Reto: construye h = 20t − 5t²"
                  xMin={T_MIN}
                  xMax={T_MAX}
                  yMin={H_MIN}
                  yMax={H_MAX}
                  xLabel="t (s)"
                  yLabel="h (m)"
                >
                  {(plot) => {
                    const xStep = Math.abs(plot.x(0.5) - plot.x(0));
                    return (
                    <>
                      <g pointerEvents="none">
                        <Sketch
                          src={PIEDRA_SRC}
                          x={plot.left + 36}
                          y={plot.top + 30}
                          w={34}
                          h={34}
                          fallback={<PiedraFallback x={plot.left + 36} y={plot.top + 30} />}
                        />
                        <line
                          x1={plot.left}
                          y1={plot.y(15)}
                          x2={plot.right}
                          y2={plot.y(15)}
                          stroke="#5856d626"
                          strokeDasharray="4 4"
                        />
                        <Curve
                          plot={plot}
                          f={(t) => {
                            if (t < 0 || t > 2 * state.mx) return NaN;
                            const h = state.my * (1 - ((t - state.mx) / state.mx) ** 2);
                            return h >= 0 ? h : NaN;
                          }}
                          color={curveColor}
                          dashed={!solved}
                        />
                        <Tag
                          plot={plot}
                          x={state.mx}
                          y={state.my}
                          text={`M(${es(state.mx)}, ${es(state.my)})`}
                          color={curveColor}
                          side={1}
                          dy={-10}
                        />
                        <Tag
                          plot={plot}
                          x={state.sx}
                          y={0}
                          text={`S(${es(state.sx)}, 0)`}
                          color={solved ? C.tangent : C.secant}
                          side={state.sx >= 4 ? -1 : 1}
                          dy={-10}
                        />
                        <Tag
                          plot={plot}
                          x={state.px}
                          y={15}
                          text={`P(${es(state.px)}, 15)`}
                          color={solved ? C.tangent : C.point}
                          side={-1}
                          dy={-10}
                        />
                      </g>
                      <DraggablePoint
                        x={plot.x(state.mx)}
                        y={plot.y(state.my)}
                        label="Máximo M"
                        color={curveColor}
                        step={xStep}
                        onMove={(mx, my) =>
                          setState((s) => ({
                            ...s,
                            mx: snapHalf(plot.unx(mx), s.mx, 0.5, 4.5),
                            my: nextY2D(s.mx, s.my, mx, my, plot, xStep, 5, 23),
                            checked: false,
                          }))
                        }
                      />
                      <DraggablePoint
                        x={plot.x(state.sx)}
                        y={plot.y(0)}
                        label="Suelo S"
                        color={solved ? C.tangent : C.secant}
                        step={xStep}
                        onMove={(mx) =>
                          setState((s) => ({
                            ...s,
                            sx: snapHalf(plot.unx(mx), s.sx, 1, 4.5),
                            checked: false,
                          }))
                        }
                      />
                      <DraggablePoint
                        x={plot.x(state.px)}
                        y={plot.y(15)}
                        label="Punto P a 15 m"
                        color={solved ? C.tangent : C.point}
                        step={xStep}
                        onMove={(mx) =>
                          setState((s) => ({
                            ...s,
                            px: snapHalf(plot.unx(mx), s.px, 0.5, 4),
                            checked: false,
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
      }}
    </Notebook>
  );
}

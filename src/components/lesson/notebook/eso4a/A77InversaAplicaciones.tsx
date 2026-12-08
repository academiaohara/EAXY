"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve, Tag } from "../kit";
import { es, Feedback, num, tx } from "../derivadas-1bach/shared";
import { useTween } from "../tween";

const SOBRES_SRC = "/lesson/notebook/elementales-2-4esoa/sobres-lote.png";

function SobresFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <rect x={x - 19} y={y - 11} width={34} height={22} rx={2} fill="#eff6ff" stroke={C.ink} strokeWidth={1.5} />
      <rect x={x - 15} y={y - 15} width={34} height={22} rx={2} fill="#ffffff" stroke={C.ink} strokeWidth={1.6} />
      <path d={`M ${x - 15} ${y - 15} L ${x + 2} ${y - 3} L ${x + 19} ${y - 15}`} fill="none" stroke={C.curve} strokeWidth={1.5} />
    </g>
  );
}

const H_MIN = -3;
const H_MAX = 3;
const V_MIN = -3;
const V_MAX = 4;
const PY_MIN = -3;
const PY_MAX = 6;

const snapInt = (v: number, lo: number, hi: number) =>
  Math.max(lo, Math.min(hi, Math.round(v)));

export type HiperbolaState = {
  h: number;
  v: number;
  py: number;
  checked: boolean;
};

export const INITIAL_HIPERBOLA_4ESO: HiperbolaState = {
  h: -1,
  v: -1,
  py: 5,
  checked: false,
};

const validate = (raw: unknown): HiperbolaState => {
  const s = (raw ?? {}) as Partial<HiperbolaState>;
  return {
    h: snapInt(num(s.h, INITIAL_HIPERBOLA_4ESO.h, H_MIN, H_MAX), H_MIN, H_MAX),
    v: snapInt(num(s.v, INITIAL_HIPERBOLA_4ESO.v, V_MIN, V_MAX), V_MIN, V_MAX),
    py: snapInt(num(s.py, INITIAL_HIPERBOLA_4ESO.py, PY_MIN, PY_MAX), PY_MIN, PY_MAX),
    checked: s.checked === true,
  };
};

/**
 * Validador puro del reto de hipérbola desplazada y = 4/(x − 2) + 1:
 * - asíntota vertical x = h = 2;
 * - asíntota horizontal y = v = 1;
 * - punto P(4, py) con py = 4/(4 − 2) + 1 = 3.
 */
export function checkHiperbolaDesplazada4Eso(h: number, v: number, py: number) {
  if (h !== 2) {
    return {
      ok: false,
      message: `El denominador x − 2 se anula en x = 2, así que la asíntota vertical es x = 2 (has situado V en x = ${es(h)}).`,
    };
  }
  if (v !== 1) {
    return {
      ok: false,
      message: `El término independiente +1 sube la asíntota horizontal a y = 1, pero has situado H en y = ${es(v)}.`,
    };
  }
  if (py !== 3) {
    return {
      ok: false,
      message: `Para x = 4, y = 4/(4 − 2) + 1 = 3, pero has colocado P en (4, ${es(py)}).`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: asíntotas x = 2 e y = 1, y punto P(4, 3) sobre y = 4/(x − 2) + 1.",
  };
}

function hyperbolaFn(k: number, h: number, v: number) {
  return (x: number) => (Math.abs(x - h) < 0.14 ? NaN : k / (x - h) + v);
}

function texHyperbola(k: number, h: number, v: number) {
  const denom = h === 0 ? "x" : h > 0 ? `x - ${tx(h)}` : `x + ${tx(-h)}`;
  const shift = v === 0 ? "" : v > 0 ? ` + ${tx(v)}` : ` - ${tx(-v)}`;
  return `y = \\dfrac{${tx(k)}}{${denom}}${shift}`;
}

function ShiftedHyperbolaPage0({ beat }: { beat: number }) {
  const h = useTween(beat >= 1 ? -3 : 0, beat);
  const v = useTween(beat >= 2 ? 2 : 0, beat);
  return (
    <CartesianPlane
      label="Desplazamiento de la hipérbola y = 3/(x − h) + v"
      xMin={-8}
      xMax={6}
      yMin={-5}
      yMax={7}
    >
      {(plot) => (
        <g pointerEvents="none">
          <line
            x1={plot.x(h)}
            y1={plot.top}
            x2={plot.x(h)}
            y2={plot.bottom}
            stroke={INK.red}
            strokeDasharray="6 4"
            strokeWidth={2}
          />
          <line
            x1={plot.left}
            y1={plot.y(v)}
            x2={plot.right}
            y2={plot.y(v)}
            stroke={C.tangent}
            strokeDasharray="6 4"
            strokeWidth={2}
          />
          <Curve plot={plot} f={hyperbolaFn(3, h, v)} color={C.curve} />
          <circle cx={plot.x(h)} cy={plot.y(v)} r={5} fill={C.point} />
          {beat >= 1 && (
            <Tag plot={plot} x={-3} y={-4} text="x = −3" color={INK.red} side={1} dy={-4} />
          )}
          {beat >= 2 && (
            <Tag plot={plot} x={4} y={2} text="y = 2" color={C.tangent} side={-1} dy={-10} />
          )}
        </g>
      )}
    </CartesianPlane>
  );
}

export default function A77InversaAplicaciones() {
  const [state, setState] = useNotebookState("n4a-77", INITIAL_HIPERBOLA_4ESO, validate);
  const result = state.checked
    ? checkHiperbolaDesplazada4Eso(state.h, state.v, state.py)
    : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "y = k/(x − h) + v",
      beats: 3,
      tutor: {
        say: ["Cambiar x por x − h traslada la asíntota vertical a x = h; sumar v traslada la horizontal a y = v."],
        doubts: [
          {
            id: "signo",
            label: "¿Por qué en 3/(x + 3) la asíntota está en x = −3?",
            message: "Porque la función falla donde el denominador vale 0: x + 3 = 0 ⇒ x = −3. Y en 5/(1 − x), 1 − x = 0 ⇒ x = 1.",
          },
        ],
      },
    },
    {
      title: "Calcular asíntotas y valores",
      beats: 3,
      tutor: {
        say: ["Iguala el denominador a cero para la asíntota vertical y observa a qué tiende y cuando x crece."],
        doubts: [
          {
            id: "horizontal",
            label: "¿Por qué la asíntota horizontal de 1/x + 1 es y = 1?",
            message: "Cuando |x| es muy grande, 1/x se acerca a 0, así que y = 1/x + 1 se acerca a 1.",
          },
        ],
      },
    },
    {
      title: "El coste de fabricar sobres",
      beats: 3,
      tutor: {
        say: ["El coste fijo de 1 000 € se reparte entre x sobres: por eso el coste unitario baja al producir más."],
        doubts: [
          {
            id: "limite",
            label: "¿Puede bajar el coste por sobre de 0,30 €?",
            message: "No: 1 000/x siempre es positivo para x > 0, así que y = 0,3 + 1 000/x se acerca a 0,30 € sin alcanzarlo.",
          },
        ],
      },
    },
    {
      title: "Reto: construye y = 4/(x − 2) + 1",
      done: solved,
      tutor: {
        say: ["Coloca V en la asíntota vertical x = 2, H en la horizontal y = 1 y P en (4, 3)."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "x − 2 = 0 da x = 2. El +1 da y = 1. En x = 4, y = 4/(4 − 2) + 1 = 2 + 1 = 3.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-77"
      title="5. Hipérbolas desplazadas y aplicaciones"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL_HIPERBOLA_4ESO)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · traslaciones">y = k/(x − h) + v</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Al trasladar la hipérbola <strong>y = k/x</strong>, el centro pasa del origen a{" "}
                    <strong>(h, v)</strong> y las dos asíntotas la acompañan:
                  </p>
                  <Formula tex="y = \dfrac{k}{x - h} + v" />
                  <Reveal at={1} beat={beat}>
                    <Note tone="red">
                      <strong style={{ color: INK.red }}>Asíntota vertical (x = h):</strong> donde se anula el denominador. En{" "}
                      <strong>y = 3/(x + 3)</strong> es <strong>x = −3</strong>; en <strong>y = 5/(1 − x)</strong> es{" "}
                      <strong>x = 1</strong>.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      <strong>Asíntota horizontal (y = v):</strong> para |x| muy grande, k/(x − h) → 0, luego{" "}
                      <strong>y → v</strong> (aquí <strong>y = 2</strong>).
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <ShiftedHyperbolaPage0 beat={beat} />
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          return (
            <>
              <PageHeading eyebrow="Ejemplo desarrollado · asíntotas y puntos">Calcular asíntotas y valores</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Estudiamos la función <strong>y = 8/(x − 5)</strong> paso a paso:
                  </p>
                  <Formula tex="y = \dfrac{8}{x - 5}" />
                  <Reveal at={1} beat={beat}>
                    <Note tone="red">
                      <strong style={{ color: INK.red }}>Denominador 0:</strong> x − 5 = 0 ⇒ asíntota vertical{" "}
                      <strong>x = 5</strong>. Sin término sumado, la horizontal es <strong>y = 0</strong>.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">
                      Para <strong>x = 7</strong>: y = 8/(7 − 5) = <strong>4</strong> → punto <strong>(7, 4)</strong>.
                      <br />
                      Para <strong>x = 3</strong>: y = 8/(3 − 5) = <strong>−4</strong> → simétrico <strong>(3, −4)</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane
                    label="Gráfica de y = 8/(x − 5) con asíntota x = 5"
                    xMin={-1}
                    xMax={11}
                    yMin={-6}
                    yMax={6}
                  >
                    {(plot) => (
                      <g pointerEvents="none">
                        <line
                          x1={plot.x(5)}
                          y1={plot.top}
                          x2={plot.x(5)}
                          y2={plot.bottom}
                          stroke={INK.red}
                          strokeDasharray="6 4"
                          strokeWidth={2}
                        />
                        <Curve plot={plot} f={hyperbolaFn(8, 5, 0)} color={C.curve} />
                        {beat >= 1 && (
                          <Tag plot={plot} x={5} y={-5} text="x = 5" color={INK.red} side={1} dy={-4} />
                        )}
                        {beat >= 2 && (
                          <>
                            <circle cx={plot.x(7)} cy={plot.y(4)} r={5.5} fill={C.tangent} />
                            <Tag plot={plot} x={7} y={4} text="(7, 4)" color={C.tangent} side={1} dy={-10} />
                            <circle cx={plot.x(3)} cy={plot.y(-4)} r={5.5} fill={C.point} />
                            <Tag plot={plot} x={3} y={-4} text="(3, −4)" color={C.point} side={-1} dy={14} />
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
              <PageHeading eyebrow="Aplicar · reparto de un coste fijo">El coste de fabricar sobres</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Fabricar <strong>x</strong> sobres cuesta <strong>0,30 €</strong> de material por unidad más{" "}
                    <strong>1 000 €</strong> fijos de maquinaria. El coste <strong>por sobre</strong> es:
                  </p>
                  <Formula tex="y = 0{,}3 + \dfrac{1\,000}{x} \quad (x > 0)" />
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">
                      Con <strong>10 sobres</strong>: y = 0,3 + 1 000/10 = <strong>100,30 €/sobre</strong> (total 1 003 €).
                      <br />
                      Con <strong>50 sobres</strong>: y = 0,3 + 20 = <strong>20,30 €/sobre</strong>.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      Con <strong>100 000 sobres</strong>: y = 0,3 + 0,01 = <strong>0,31 €/sobre</strong>. Al crecer x,
                      1 000/x → 0 y el coste tiende a la asíntota <strong>y = 0,30 €</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane
                    label="Coste unitario y = 0,3 + 1 000/x según el número de sobres"
                    xMin={0}
                    xMax={120}
                    yMin={0}
                    yMax={115}
                    xLabel="sobres"
                    yLabel="€"
                  >
                    {(plot) => (
                      <g pointerEvents="none">
                        <Sketch
                          src={SOBRES_SRC}
                          x={plot.right - 34}
                          y={plot.top + 24}
                          w={48}
                          h={32}
                          fallback={<SobresFallback x={plot.right - 34} y={plot.top + 24} />}
                        />
                        <Curve
                          plot={plot}
                          f={(x) => (x >= 9 ? 0.3 + 1000 / x : NaN)}
                          color={C.curve}
                        />
                        {beat >= 1 && (
                          <>
                            <circle cx={plot.x(10)} cy={plot.y(100.3)} r={5.5} fill={C.point} />
                            <Tag plot={plot} x={10} y={100.3} text="(10; 100,3)" color={C.point} side={1} dy={-8} />
                            <circle cx={plot.x(50)} cy={plot.y(20.3)} r={5.5} fill={C.point} />
                            <Tag plot={plot} x={50} y={20.3} text="(50; 20,3)" color={C.point} side={1} dy={-10} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <line
                              x1={plot.left}
                              y1={plot.y(0.3)}
                              x2={plot.right}
                              y2={plot.y(0.3)}
                              stroke={C.tangent}
                              strokeDasharray="6 4"
                              strokeWidth={2}
                            />
                            <Tag plot={plot} x={95} y={4} text="tiende a 0,30 €" color={C.tangent} side={-1} dy={-8} />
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

        const k = (state.py - state.v) * (4 - state.h);
        const colMain = solved ? C.tangent : C.curve;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">
              Reto: construye y = 4/(x − 2) + 1
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Ajusta las asíntotas y el punto de paso para construir la hipérbola{" "}
                  <strong>y = 4/(x − 2) + 1</strong>:
                </p>
                <Note tone="blue">
                  1. Desliza <strong>V</strong> hasta la asíntota vertical <strong>x = 2</strong>.
                  <br />
                  2. Sube <strong>H</strong> hasta la asíntota horizontal <strong>y = 1</strong>.
                  <br />
                  3. Coloca <strong>P</strong> en la altura que corresponde a <strong>x = 4</strong>.
                </Note>
                <Formula tex={texHyperbola(k, state.h, state.v)} />
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane
                  label="Reto: construye y = 4/(x − 2) + 1"
                  xMin={-4}
                  xMax={8}
                  yMin={-4}
                  yMax={6}
                >
                  {(plot) => (
                    <>
                      <g pointerEvents="none">
                        <line
                          x1={plot.x(state.h)}
                          y1={plot.top}
                          x2={plot.x(state.h)}
                          y2={plot.bottom}
                          stroke={solved ? C.tangent : INK.red}
                          strokeDasharray="6 4"
                          strokeWidth={2}
                        />
                        <line
                          x1={plot.left}
                          y1={plot.y(state.v)}
                          x2={plot.right}
                          y2={plot.y(state.v)}
                          stroke={solved ? C.tangent : C.secant}
                          strokeDasharray="6 4"
                          strokeWidth={2}
                        />
                        <Curve
                          plot={plot}
                          f={hyperbolaFn(k, state.h, state.v)}
                          color={colMain}
                          dashed={!solved}
                        />
                        <Tag
                          plot={plot}
                          x={state.h}
                          y={0}
                          text={`V: x=${es(state.h)}`}
                          color={solved ? C.tangent : INK.red}
                          side={1}
                          dy={18}
                        />
                        <Tag
                          plot={plot}
                          x={0}
                          y={state.v}
                          text={`H: y=${es(state.v)}`}
                          color={solved ? C.tangent : C.secant}
                          side={-1}
                          dy={-10}
                        />
                        <Tag
                          plot={plot}
                          x={4}
                          y={state.py}
                          text={`P(4, ${es(state.py)})`}
                          color={solved ? C.tangent : C.point}
                          side={1}
                          dy={state.py >= 5 ? 18 : -10}
                        />
                      </g>
                      <DraggablePoint
                        x={plot.x(state.h)}
                        y={plot.y(0)}
                        label="Asíntota vertical V"
                        color={solved ? C.tangent : INK.red}
                        step={Math.abs(plot.x(1) - plot.x(0))}
                        onMove={(mx) =>
                          setState((s) => ({
                            ...s,
                            h: snapInt(plot.unx(mx), H_MIN, H_MAX),
                            checked: false,
                          }))
                        }
                      />
                      <DraggablePoint
                        x={plot.x(0)}
                        y={plot.y(state.v)}
                        label="Asíntota horizontal H"
                        color={solved ? C.tangent : C.secant}
                        step={Math.abs(plot.y(0) - plot.y(1))}
                        onMove={(_, my) =>
                          setState((s) => ({
                            ...s,
                            v: snapInt(plot.uny(my), V_MIN, V_MAX),
                            checked: false,
                          }))
                        }
                      />
                      <DraggablePoint
                        x={plot.x(4)}
                        y={plot.y(state.py)}
                        label="Punto P en x = 4"
                        color={solved ? C.tangent : C.point}
                        step={Math.abs(plot.y(0) - plot.y(1))}
                        onMove={(_, my) =>
                          setState((s) => ({
                            ...s,
                            py: snapInt(plot.uny(my), PY_MIN, PY_MAX),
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

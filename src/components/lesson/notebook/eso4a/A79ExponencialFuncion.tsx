"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve, Tag } from "../kit";
import { es, Feedback, num, tx } from "../derivadas-1bach/shared";

const PLACA_SRC = "/lesson/notebook/elementales-2-4esoa/placa-bacterias.png";

function PlacaFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <circle cx={x} cy={y} r={16} fill="#ecfdf5" stroke={C.ink} strokeWidth={1.6} />
      <circle cx={x} cy={y} r={12.5} fill="none" stroke={C.tangent} strokeWidth={1.1} strokeDasharray="3 2" />
      <circle cx={x - 4} cy={y - 3} r={2.3} fill={C.curve} />
      <circle cx={x + 4} cy={y - 1} r={2.3} fill={C.curve} />
      <circle cx={x - 1} cy={y + 4} r={2.3} fill={C.point} />
      <circle cx={x + 5} cy={y + 5} r={2} fill={C.point} />
    </g>
  );
}

const snapStep = (v: number, step: number, lo: number, hi: number) =>
  Math.max(lo, Math.min(hi, Number((Math.round(v / step) * step).toFixed(4))));

export type ExponencialState = {
  ym1: number;
  y0: number;
  y1: number;
  y3: number;
  checked: boolean;
};

export const INITIAL_EXPONENCIAL_4ESO: ExponencialState = {
  ym1: 1,
  y0: 1.5,
  y1: 3,
  y3: 5,
  checked: false,
};

const validate = (raw: unknown): ExponencialState => {
  const s = (raw ?? {}) as Partial<ExponencialState>;
  return {
    ym1: snapStep(num(s.ym1, INITIAL_EXPONENCIAL_4ESO.ym1, 0.25, 2), 0.25, 0.25, 2),
    y0: snapStep(num(s.y0, INITIAL_EXPONENCIAL_4ESO.y0, 0.5, 2.5), 0.5, 0.5, 2.5),
    y1: snapStep(num(s.y1, INITIAL_EXPONENCIAL_4ESO.y1, 0.5, 4), 0.5, 0.5, 4),
    y3: snapStep(num(s.y3, INITIAL_EXPONENCIAL_4ESO.y3, 1, 9), 1, 1, 9),
    checked: s.checked === true,
  };
};

/**
 * Validador puro del reto de función exponencial y = 2ˣ:
 * - A(0, 1) (toda exponencial aˣ cumple a⁰ = 1);
 * - B(1, 2) (base a = 2);
 * - D(−1; 0,5) (2⁻¹ = 1/2 = 0,5);
 * - C(3, 8) (2³ = 8).
 */
export function checkExponencial4Eso(ym1: number, y0: number, y1: number, y3: number) {
  if (y0 !== 1) {
    return {
      ok: false,
      message: `Como 2⁰ = 1, la gráfica pasa siempre por A(0, 1), pero has puesto A en (0; ${es(y0)}).`,
    };
  }
  if (y1 !== 2) {
    return {
      ok: false,
      message: `En x = 1 vale 2¹ = 2, así que B debe estar en (1, 2), no en (1; ${es(y1)}).`,
    };
  }
  if (ym1 !== 0.5) {
    return {
      ok: false,
      message: `Con exponente negativo, 2⁻¹ = 1/2 = 0,5, pero has situado D en altura ${es(ym1)}.`,
    };
  }
  if (y3 !== 8) {
    return {
      ok: false,
      message: `En x = 3 vale 2³ = 8, pero C está en (3, ${es(y3)}).`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: y = 2ˣ pasa por D(−1; 0,5), A(0, 1), B(1, 2) y C(3, 8).",
  };
}

export default function A79ExponencialFuncion() {
  const [state, setState] = useNotebookState("n4a-79", INITIAL_EXPONENCIAL_4ESO, validate);
  const result = state.checked
    ? checkExponencial4Eso(state.ym1, state.y0, state.y1, state.y3)
    : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "y = aˣ: la x en el exponente",
      beats: 3,
      tutor: {
        say: ["En y = aˣ (a > 0, a ≠ 1) la variable está en el exponente: pasa por (0, 1) y (1, a), y siempre es positiva."],
        doubts: [
          {
            id: "asintota",
            label: "¿Por qué y = 2ˣ nunca llega a 0 ni es negativa?",
            message: "Porque una potencia de base positiva (2⁻⁴ = 1/16 = 0,0625) es siempre positiva: se acerca a y = 0 sin tocarlo.",
          },
        ],
      },
    },
    {
      title: "Base mayor o menor que 1",
      beats: 3,
      tutor: {
        say: ["Si a > 1, la función es creciente; si 0 < a < 1, cada paso divide y la función es decreciente."],
        doubts: [
          {
            id: "clasifica",
            label: "¿Cómo sé rápido si y = 0,4ˣ o y = 1,5ˣ crece o decrece?",
            message: "Compara la base con 1: 1,5 > 1 y 3 > 1 crecen; 0,4, 0,7 y 1/2 están entre 0 y 1 y decrecen.",
          },
        ],
      },
    },
    {
      title: "Identificar la base y calcular valores",
      beats: 3,
      tutor: {
        say: ["El valor en x = 1 te da directamente la base a, porque a¹ = a."],
        doubts: [
          {
            id: "potencia-negativa",
            label: "¿Cuánto vale 1,5⁻³?",
            message: "Como 1,5³ = 3,375, su inverso es 1/3,375 ≈ 0,296.",
          },
        ],
      },
    },
    {
      title: "Reto: construye y = 2ˣ",
      done: solved,
      tutor: {
        say: ["Coloca D(−1; 0,5), A(0, 1), B(1, 2) y C(3, 8) sobre la exponencial de base 2."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "2⁻¹ = 0,5; 2⁰ = 1; 2¹ = 2 y 2³ = 8.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-79"
      title="7. Funciones exponenciales"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL_EXPONENCIAL_4ESO)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · definición y recorrido">y = aˣ: la x en el exponente</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Una función <strong>exponencial</strong> tiene la forma <strong>y = aˣ</strong>, con base{" "}
                    <strong>a &gt; 0</strong> y <strong>a ≠ 1</strong>. Es continua en todo <strong>ℝ</strong>.
                  </p>
                  <Formula tex="y = 2^x \;\Rightarrow\; (0, 1) \;\text{ y }\; (1, 2)" />
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">
                      Cuando x avanza 1 unidad, <strong>y se multiplica por a</strong>: en y = 2ˣ pasa de 1 → 2 → 4 → 8.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      Con exponentes negativos: <strong>2⁻⁴ = 1/16 = 0,0625</strong>. Nunca vale 0 ni es negativa: recorrido{" "}
                      <strong>(0, +∞)</strong> y asíntota <strong>y = 0</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane
                    label="Gráfica de y = 2ˣ y su asíntota horizontal y = 0"
                    xMin={-4}
                    xMax={4}
                    yMin={-1}
                    yMax={9}
                  >
                    {(plot) => (
                      <g pointerEvents="none">
                        <Sketch
                          src={PLACA_SRC}
                          x={plot.left + 38}
                          y={plot.top + 28}
                          w={36}
                          h={36}
                          fallback={<PlacaFallback x={plot.left + 38} y={plot.top + 28} />}
                        />
                        <Curve plot={plot} f={(x) => 2 ** x} color={C.curve} />
                        <circle cx={plot.x(0)} cy={plot.y(1)} r={5.5} fill={C.ink} />
                        <Tag plot={plot} x={0} y={1} text="(0, 1)" color={C.ink} side={-1} dy={-10} />
                        <circle cx={plot.x(1)} cy={plot.y(2)} r={5} fill={C.curve} />
                        {beat >= 1 && (
                          <>
                            <circle cx={plot.x(2)} cy={plot.y(4)} r={5} fill={C.point} />
                            <circle cx={plot.x(3)} cy={plot.y(8)} r={5} fill={C.point} />
                            <Tag plot={plot} x={3} y={8} text="(3, 8)" color={C.point} side={-1} dy={-8} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <line
                              x1={plot.left}
                              y1={plot.y(0)}
                              x2={plot.right}
                              y2={plot.y(0)}
                              stroke={C.tangent}
                              strokeDasharray="6 4"
                              strokeWidth={2}
                            />
                            <Tag plot={plot} x={-2.5} y={0.5} text="y > 0 (y = 0 asíntota)" color={C.tangent} side={1} dy={-10} />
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
              <PageHeading eyebrow="Comparar · crecimiento frente a decrecimiento">Base mayor o menor que 1</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    El comportamiento de <strong>y = aˣ</strong> depende de si la base supera o no a 1:
                  </p>
                  <Note tone="blue">
                    <strong>a &gt; 1 (creciente):</strong> y = 2ˣ, 3ˣ, 1,5ˣ crecen cada vez más deprisa.
                  </Note>
                  <Reveal at={1} beat={beat}>
                    <Note tone="red">
                      <strong style={{ color: INK.red }}>0 &lt; a &lt; 1 (decreciente):</strong> y = (1/2)ˣ, 0,4ˣ, 0,7ˣ
                      dividen en cada paso: para x = 3, <strong>(1/2)³ = 1/8 = 0,125</strong>.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="purple">
                      Ambas cruzan <strong>(0, 1)</strong> y son simétricas respecto al eje Y, pues{" "}
                      <strong>(1/2)ˣ = 2⁻ˣ</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane
                    label="Comparación entre y = 2ˣ (creciente) e y = (1/2)ˣ (decreciente)"
                    xMin={-3}
                    xMax={3}
                    yMin={-0.5}
                    yMax={8.5}
                  >
                    {(plot) => (
                      <g pointerEvents="none">
                        <Curve plot={plot} f={(x) => 2 ** x} color={C.curve} />
                        <Tag plot={plot} x={2} y={4} text="2ˣ" color={C.curve} side={-1} dy={-10} />
                        {beat >= 1 && (
                          <>
                            <Curve plot={plot} f={(x) => 0.5 ** x} color={INK.red} />
                            <Tag plot={plot} x={-2} y={4} text="(1/2)ˣ" color={INK.red} side={1} dy={-10} />
                            <circle cx={plot.x(3)} cy={plot.y(0.125)} r={4.5} fill={INK.red} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <circle cx={plot.x(0)} cy={plot.y(1)} r={5.5} fill={C.point} />
                            <Tag plot={plot} x={0} y={1} text="(0, 1)" color={C.point} side={1} dy={-12} />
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
              <PageHeading eyebrow="Ejemplo desarrollado · leer la base">Identificar la base y calcular valores</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Si la gráfica de <strong>y = aˣ</strong> pasa por <strong>(1, 3)</strong>, entonces a¹ = 3 ⇒{" "}
                    <strong>a = 3</strong> (y = 3ˣ).
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">
                      En <strong>y = 3ˣ</strong>: para x = 2 vale <strong>9</strong> y para x = −1 vale{" "}
                      <strong>1/3 ≈ 0,33</strong>.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      En <strong>y = 1,5ˣ</strong>: para x = 3 vale <strong>1,5³ = 3,375</strong>; para x = −3 vale{" "}
                      <strong>1/3,375 ≈ 0,30</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane
                    label="Comparación de y = 3ˣ e y = 1,5ˣ"
                    xMin={-3}
                    xMax={3.5}
                    yMin={-0.5}
                    yMax={9.5}
                  >
                    {(plot) => (
                      <g pointerEvents="none">
                        <Curve plot={plot} f={(x) => 3 ** x} color={C.curve} />
                        <circle cx={plot.x(0)} cy={plot.y(1)} r={5} fill={C.ink} />
                        <circle cx={plot.x(1)} cy={plot.y(3)} r={5.5} fill={C.curve} />
                        <Tag plot={plot} x={1} y={3} text="(1, 3)" color={C.curve} side={-1} dy={-10} />
                        {beat >= 1 && (
                          <>
                            <circle cx={plot.x(2)} cy={plot.y(9)} r={5} fill={C.point} />
                            <Tag plot={plot} x={2} y={9} text="(2, 9)" color={C.point} side={-1} dy={8} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <Curve plot={plot} f={(x) => 1.5 ** x} color={C.tangent} />
                            <circle cx={plot.x(3)} cy={plot.y(3.375)} r={5.5} fill={C.tangent} />
                            <Tag plot={plot} x={3} y={3.375} text="(3; 3,375)" color={C.tangent} side={-1} dy={-12} />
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

        const base = state.y1 / state.y0;
        const colMain = solved ? C.tangent : C.curve;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">
              Reto: construye y = 2ˣ
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Coloca los cuatro puntos clave para construir la exponencial <strong>y = 2ˣ</strong>:
                </p>
                <Note tone="blue">
                  1. Lleva <strong>A</strong> (x = 0) y <strong>B</strong> (x = 1) a sus alturas en y = 2ˣ.
                  <br />
                  2. Ajusta <strong>D</strong> en <strong>x = −1</strong> y <strong>C</strong> en <strong>x = 3</strong>.
                </Note>
                <Formula tex={`y = ${tx(state.y0, 2)} \\cdot (${tx(base, 2)})^x`} />
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane
                  label="Reto: construye y = 2ˣ"
                  xMin={-2}
                  xMax={4}
                  yMin={0}
                  yMax={9}
                >
                  {(plot) => (
                    <>
                      <g pointerEvents="none">
                        <line x1={plot.x(-1)} y1={plot.top} x2={plot.x(-1)} y2={plot.bottom} stroke="#5856d61f" />
                        <line x1={plot.x(1)} y1={plot.top} x2={plot.x(1)} y2={plot.bottom} stroke="#5856d61f" />
                        <line x1={plot.x(3)} y1={plot.top} x2={plot.x(3)} y2={plot.bottom} stroke="#5856d61f" />
                        <Curve
                          plot={plot}
                          f={(x) => state.y0 * base ** x}
                          color={colMain}
                          dashed={!solved}
                        />
                        <Tag
                          plot={plot}
                          x={-1}
                          y={state.ym1}
                          text={`D(−1; ${es(state.ym1)})`}
                          color={solved ? C.tangent : C.secant}
                          side={1}
                          dy={-12}
                        />
                        <Tag
                          plot={plot}
                          x={0}
                          y={state.y0}
                          text={`A(0; ${es(state.y0)})`}
                          color={solved ? C.tangent : C.ink}
                          side={1}
                          dy={-10}
                        />
                        <Tag
                          plot={plot}
                          x={1}
                          y={state.y1}
                          text={`B(1; ${es(state.y1)})`}
                          color={colMain}
                          side={1}
                          dy={-10}
                        />
                        <Tag
                          plot={plot}
                          x={3}
                          y={state.y3}
                          text={`C(3, ${es(state.y3)})`}
                          color={solved ? C.tangent : C.point}
                          side={-1}
                          dy={state.y3 >= 8.5 ? 18 : -10}
                        />
                      </g>
                      <DraggablePoint
                        x={plot.x(-1)}
                        y={plot.y(state.ym1)}
                        label="Punto D en x = −1"
                        color={solved ? C.tangent : C.secant}
                        step={Math.abs(plot.y(0) - plot.y(0.25))}
                        onMove={(_, my) =>
                          setState((s) => ({
                            ...s,
                            ym1: snapStep(plot.uny(my), 0.25, 0.25, 2),
                            checked: false,
                          }))
                        }
                      />
                      <DraggablePoint
                        x={plot.x(0)}
                        y={plot.y(state.y0)}
                        label="Punto A en x = 0"
                        color={solved ? C.tangent : C.ink}
                        step={Math.abs(plot.y(0) - plot.y(0.5))}
                        onMove={(_, my) =>
                          setState((s) => ({
                            ...s,
                            y0: snapStep(plot.uny(my), 0.5, 0.5, 2.5),
                            checked: false,
                          }))
                        }
                      />
                      <DraggablePoint
                        x={plot.x(1)}
                        y={plot.y(state.y1)}
                        label="Punto B en x = 1"
                        color={colMain}
                        step={Math.abs(plot.y(0) - plot.y(0.5))}
                        onMove={(_, my) =>
                          setState((s) => ({
                            ...s,
                            y1: snapStep(plot.uny(my), 0.5, 0.5, 4),
                            checked: false,
                          }))
                        }
                      />
                      <DraggablePoint
                        x={plot.x(3)}
                        y={plot.y(state.y3)}
                        label="Punto C en x = 3"
                        color={solved ? C.tangent : C.point}
                        step={Math.abs(plot.y(0) - plot.y(1))}
                        onMove={(_, my) =>
                          setState((s) => ({
                            ...s,
                            y3: snapStep(plot.uny(my), 1, 1, 9),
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

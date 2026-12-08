"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve, Line, Tag } from "../kit";
import { es, Feedback, num, tx } from "../derivadas-1bach/shared";

const FURGO_SRC = "/lesson/notebook/elementales-2-4esoa/furgoneta.png";

function FurgonetaFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <rect x={x - 18} y={y - 9} width={25} height={15} rx={2} fill="#e0f2fe" stroke={C.ink} strokeWidth={1.6} />
      <path d={`M ${x + 7} ${y - 9} H ${x + 14} L ${x + 18} ${y - 2} V ${y + 6} H ${x + 7} Z`} fill="#eff6ff" stroke={C.ink} strokeWidth={1.6} strokeLinejoin="round" />
      <circle cx={x - 10} cy={y + 8} r={4} fill="#ffffff" stroke={C.ink} strokeWidth={1.6} />
      <circle cx={x + 11} cy={y + 8} r={4} fill="#ffffff" stroke={C.ink} strokeWidth={1.6} />
    </g>
  );
}

const snapInt = (v: number, lo: number, hi: number) =>
  Math.max(lo, Math.min(hi, Math.round(v)));

export type CrecimientoState = {
  y1: number;
  y2: number;
  y3: number;
  t: number;
  checked: boolean;
};

export const INITIAL_CRECIMIENTO_4ESO: CrecimientoState = {
  y1: 10,
  y2: 14,
  y3: 20,
  t: 2,
  checked: false,
};

const validate = (raw: unknown): CrecimientoState => {
  const s = (raw ?? {}) as Partial<CrecimientoState>;
  return {
    y1: snapInt(num(s.y1, INITIAL_CRECIMIENTO_4ESO.y1, 8, 28), 8, 28),
    y2: snapInt(num(s.y2, INITIAL_CRECIMIENTO_4ESO.y2, 8, 28), 8, 28),
    y3: snapInt(num(s.y3, INITIAL_CRECIMIENTO_4ESO.y3, 8, 30), 8, 30),
    t: snapInt(num(s.t, INITIAL_CRECIMIENTO_4ESO.t, 1, 4), 1, 4),
    checked: s.checked === true,
  };
};

/**
 * Validador puro del reto de crecimiento exponencial y = 8 · 1,5ˣ (+50 % anual):
 * - P₁(1, 12): 8 · 1,5 = 12;
 * - P₂(2, 18): 12 · 1,5 = 18;
 * - P₃(3, 27): 18 · 1,5 = 27;
 * - T = 3: primer año entero que supera 25.
 */
export function checkCrecimiento4Eso(y1: number, y2: number, y3: number, t: number) {
  if (y1 !== 12) {
    return {
      ok: false,
      message: `Subir un 50 % desde 8 es multiplicar por 1,5: 8 · 1,5 = 12, pero P₁ está en ${es(y1)}.`,
    };
  }
  if (y2 !== 18) {
    return {
      ok: false,
      message: `El segundo año el 50 % se aplica sobre 12 (no una suma fija): 12 · 1,5 = 18, no ${es(y2)}.`,
    };
  }
  if (y3 !== 27) {
    return {
      ok: false,
      message: `El tercer año multiplica por 1,5 otra vez: 18 · 1,5 = 27, pero P₃ está en ${es(y3)}.`,
    };
  }
  if (t !== 3) {
    return {
      ok: false,
      message: `En x = 2 vale 18 (< 25); el primer año entero que supera 25 es x = 3 (27), no x = ${es(t)}.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: y = 8 · 1,5ˣ pasa por (1, 12), (2, 18), (3, 27) y supera 25 en el año 3.",
  };
}

export default function A80ExponencialCrecimiento() {
  const [state, setState] = useNotebookState("n4a-80", INITIAL_CRECIMIENTO_4ESO, validate);
  const result = state.checked
    ? checkCrecimiento4Eso(state.y1, state.y2, state.y3, state.t)
    : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Variaciones porcentuales repetidas",
      beats: 3,
      tutor: {
        say: ["Subir un r % cada año multiplica por 1 + r/100; bajar un r % multiplica por 1 − r/100."],
        doubts: [
          {
            id: "multiplicador",
            label: "¿Por qué 450 · 1,05ˣ y no 450 + 0,05x?",
            message: "Porque el 5 % se calcula cada año sobre el alquiler ya subido: 0,05 sería solo el incremento del primer año si fuera 1 €.",
          },
        ],
      },
    },
    {
      title: "Una furgoneta que pierde valor",
      beats: 3,
      tutor: {
        say: ["Perder un 12 % anual equivale a conservar el 88 %: y = 20 000 · 0,88ˣ es decreciente."],
        doubts: [
          {
            id: "tanteo",
            label: "¿Cómo hallamos cuándo baja de la mitad (10 000 €)?",
            message: "Por tanteo: 0,88⁵ ≈ 0,528 (unos 10 555 €) y 0,88⁶ ≈ 0,464 (unos 9 288 €). Tarda 6 años enteros.",
          },
        ],
      },
    },
    {
      title: "Lineal frente a exponencial",
      beats: 3,
      tutor: {
        say: ["Una subida porcentual acumula aumentos sobre lo anterior y acaba superando a cualquier subida fija."],
        doubts: [
          {
            id: "sueldo",
            label: "¿Cuánta diferencia hay a los 10 años entre +2 400 € fijos y +10 % anual?",
            message: "Con subida fija gana 48 000 €; con el 10 % exponencial gana ≈ 62 249,82 €, más de 14 200 € de diferencia.",
          },
        ],
      },
    },
    {
      title: "Reto: crecimiento del 50 % anual",
      done: solved,
      tutor: {
        say: ["Parte de 8 y multiplica por 1,5 cada año: P₁(1, 12), P₂(2, 18), P₃(3, 27), y marca el año T > 25."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "8 · 1,5 = 12; 12 · 1,5 = 18; 18 · 1,5 = 27. En x = 2 aún vale 18 (< 25); en x = 3 ya vale 27 (> 25).",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-80"
      title="8. Crecimiento y decrecimiento exponencial"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL_CRECIMIENTO_4ESO)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · multiplicador porcentual">Variaciones porcentuales repetidas</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Un alquiler de <strong>450 €</strong> sube un <strong>5 %</strong> cada año (multiplicador{" "}
                    <strong>1 + 0,05 = 1,05</strong>):
                  </p>
                  <Formula tex="y = 450 \cdot 1{,}05^x" />
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">
                      Dentro de <strong>5 años</strong>: y = 450 · 1,05⁵ ≈ <strong>574,33 €</strong>.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="purple">
                      En general, <strong>y = C · aˣ</strong>: si sube r %, <strong>a = 1 + r/100</strong> (&gt; 1); si
                      baja r %, <strong>a = 1 − r/100</strong> (&lt; 1).
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane
                    label="Evolución de un alquiler de 450 € al 5 % anual"
                    xMin={0}
                    xMax={10}
                    yMin={400}
                    yMax={760}
                    xLabel="años"
                    yLabel="€"
                  >
                    {(plot) => (
                      <g pointerEvents="none">
                        <Curve plot={plot} f={(x) => 450 * 1.05 ** x} color={C.curve} />
                        <circle cx={plot.x(0)} cy={plot.y(450)} r={5} fill={C.ink} />
                        <Tag plot={plot} x={0} y={450} text="450 €" color={C.ink} side={1} dy={-10} />
                        {beat >= 1 && (
                          <>
                            <circle cx={plot.x(5)} cy={plot.y(450 * 1.05 ** 5)} r={5.5} fill={C.tangent} />
                            <Tag
                              plot={plot}
                              x={5}
                              y={450 * 1.05 ** 5}
                              text="5 años ≈ 574,33 €"
                              color={C.tangent}
                              side={-1}
                              dy={-12}
                            />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <Line plot={plot} through={[0, 450]} slope={22.5} color={C.muted} dashed width={1.8} />
                            <Tag plot={plot} x={8} y={630} text="lineal +22,5 €/año" color={C.muted} side={-1} dy={18} />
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
              <PageHeading eyebrow="Ejemplo desarrollado · depreciación">Una furgoneta que pierde valor</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Una furgoneta de <strong>20 000 €</strong> pierde un <strong>12 %</strong> cada año (conserva el
                    88 %, <strong>a = 0,88</strong>):
                  </p>
                  <Formula tex="y = 20\,000 \cdot 0{,}88^x" />
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">
                      A los <strong>4 años</strong>: 20 000 · 0,88⁴ ≈ <strong>11 993,91 €</strong>.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      <strong style={{ color: INK.red }}>¿Cuándo baja de 10 000 €?</strong> Por tanteo: a los 5 años
                      vale ≈ 10 555 €; a los <strong>6 años</strong> vale ≈ 9 288 € (baja de la mitad).
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane
                    label="Depreciación y = 20 · 0,88ˣ (en miles de euros)"
                    xMin={0}
                    xMax={8}
                    yMin={0}
                    yMax={22}
                    xLabel="años"
                    yLabel="k€"
                  >
                    {(plot) => (
                      <g pointerEvents="none">
                        <Sketch
                          src={FURGO_SRC}
                          x={plot.right - 34}
                          y={plot.top + 22}
                          w={48}
                          h={30}
                          fallback={<FurgonetaFallback x={plot.right - 34} y={plot.top + 22} />}
                        />
                        <Curve plot={plot} f={(x) => 20 * 0.88 ** x} color={C.curve} />
                        <circle cx={plot.x(0)} cy={plot.y(20)} r={5} fill={C.ink} />
                        {beat >= 1 && (
                          <>
                            <circle cx={plot.x(4)} cy={plot.y(20 * 0.88 ** 4)} r={5.5} fill={C.point} />
                            <Tag plot={plot} x={4} y={12} text="(4; 11,99 k€)" color={C.point} side={1} dy={-10} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <line
                              x1={plot.left}
                              y1={plot.y(10)}
                              x2={plot.right}
                              y2={plot.y(10)}
                              stroke={INK.red}
                              strokeDasharray="6 4"
                              strokeWidth={2}
                            />
                            <circle cx={plot.x(6)} cy={plot.y(20 * 0.88 ** 6)} r={5.5} fill={INK.red} />
                            <Tag plot={plot} x={6} y={9.29} text="6 años ≈ 9,29 k€" color={INK.red} side={-1} dy={20} />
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
              <PageHeading eyebrow="Comparar · recta frente a exponencial">Lineal frente a exponencial</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Un sueldo inicial de <strong>24 000 €</strong> sube un <strong>10 %</strong> anual (
                    <strong>y = 24 000 · 1,1ˣ</strong>).
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Note tone="purple">
                      Si subiera <strong>2 400 € fijos</strong> al año (lineal), a los 10 años ganaría{" "}
                      <strong>48 000 €</strong>.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      Con el <strong>10 % exponencial</strong>, a los 10 años gana 24 000 · 1,1¹⁰ ≈{" "}
                      <strong>62 249,82 €</strong>: crece cada vez más deprisa que cualquier recta.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane
                    label="Sueldo exponencial (10 % anual) frente a lineal (+2 400 €/año)"
                    xMin={0}
                    xMax={11}
                    yMin={20}
                    yMax={68}
                    xLabel="años"
                    yLabel="k€"
                  >
                    {(plot) => (
                      <g pointerEvents="none">
                        <Curve plot={plot} f={(x) => 24 * 1.1 ** x} color={C.curve} />
                        <circle cx={plot.x(0)} cy={plot.y(24)} r={5} fill={C.ink} />
                        {beat >= 1 && (
                          <>
                            <Line plot={plot} through={[0, 24]} slope={2.4} color={INK.red} dashed />
                            <circle cx={plot.x(10)} cy={plot.y(48)} r={5.5} fill={INK.red} />
                            <Tag plot={plot} x={10} y={48} text="48 k€" color={INK.red} side={-1} dy={16} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <circle cx={plot.x(10)} cy={plot.y(24 * 1.1 ** 10)} r={5.5} fill={C.tangent} />
                            <Tag plot={plot} x={10} y={62.25} text="≈ 62,25 k€" color={C.tangent} side={-1} dy={-10} />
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

        const mult = state.y1 / 8;
        const colMain = solved ? C.tangent : C.curve;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">
              Reto: crecimiento del 50 % anual
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Una población inicial de <strong>8</strong> miles crece un <strong>50 %</strong> cada año (
                  <strong>y = 8 · 1,5ˣ</strong>):
                </p>
                <Note tone="blue">
                  1. Sitúa <strong>P₁</strong> (x = 1), <strong>P₂</strong> (x = 2) y <strong>P₃</strong> (x = 3) con el
                  multiplicador 1,5.
                  <br />
                  2. Mueve <strong>T</strong> sobre la línea 25 al primer año entero que supera <strong>25</strong>.
                </Note>
                <Formula tex={`y = 8 \\cdot (${tx(mult, 2)})^x`} />
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane
                  label="Reto: crecimiento exponencial y = 8 · 1,5ˣ"
                  xMin={0}
                  xMax={4}
                  yMin={0}
                  yMax={30}
                  xLabel="años"
                  yLabel="k"
                >
                  {(plot) => (
                    <>
                      <g pointerEvents="none">
                        <line x1={plot.x(1)} y1={plot.top} x2={plot.x(1)} y2={plot.bottom} stroke="#5856d61f" />
                        <line x1={plot.x(2)} y1={plot.top} x2={plot.x(2)} y2={plot.bottom} stroke="#5856d61f" />
                        <line x1={plot.x(3)} y1={plot.top} x2={plot.x(3)} y2={plot.bottom} stroke="#5856d61f" />
                        <line
                          x1={plot.left}
                          y1={plot.y(25)}
                          x2={plot.right}
                          y2={plot.y(25)}
                          stroke={INK.red}
                          strokeDasharray="6 4"
                          strokeWidth={1.8}
                        />
                        <Curve
                          plot={plot}
                          f={(x) => 8 * mult ** x}
                          color={colMain}
                          dashed={!solved}
                        />
                        <circle cx={plot.x(0)} cy={plot.y(8)} r={5.5} fill={C.ink} />
                        <Tag plot={plot} x={0} y={8} text="(0, 8)" color={C.ink} side={1} dy={-10} />
                        <Tag
                          plot={plot}
                          x={1}
                          y={state.y1}
                          text={`P₁(1, ${es(state.y1)})`}
                          color={colMain}
                          side={1}
                          dy={-10}
                        />
                        <Tag
                          plot={plot}
                          x={2}
                          y={state.y2}
                          text={`P₂(2, ${es(state.y2)})`}
                          color={solved ? C.tangent : C.point}
                          side={1}
                          dy={-10}
                        />
                        <Tag
                          plot={plot}
                          x={3}
                          y={state.y3}
                          text={`P₃(3, ${es(state.y3)})`}
                          color={solved ? C.tangent : C.secant}
                          side={-1}
                          dy={state.y3 >= 28 ? 18 : -10}
                        />
                        <Tag
                          plot={plot}
                          x={state.t}
                          y={25}
                          text={`T: año ${es(state.t)}`}
                          color={solved ? C.tangent : INK.red}
                          side={state.t >= 4 ? -1 : 1}
                          dy={18}
                        />
                      </g>
                      <DraggablePoint
                        x={plot.x(1)}
                        y={plot.y(state.y1)}
                        label="Punto P1 en x = 1"
                        color={colMain}
                        step={Math.abs(plot.y(0) - plot.y(1))}
                        onMove={(_, my) =>
                          setState((s) => ({
                            ...s,
                            y1: snapInt(plot.uny(my), 8, 28),
                            checked: false,
                          }))
                        }
                      />
                      <DraggablePoint
                        x={plot.x(2)}
                        y={plot.y(state.y2)}
                        label="Punto P2 en x = 2"
                        color={solved ? C.tangent : C.point}
                        step={Math.abs(plot.y(0) - plot.y(1))}
                        onMove={(_, my) =>
                          setState((s) => ({
                            ...s,
                            y2: snapInt(plot.uny(my), 8, 28),
                            checked: false,
                          }))
                        }
                      />
                      <DraggablePoint
                        x={plot.x(3)}
                        y={plot.y(state.y3)}
                        label="Punto P3 en x = 3"
                        color={solved ? C.tangent : C.secant}
                        step={Math.abs(plot.y(0) - plot.y(1))}
                        onMove={(_, my) =>
                          setState((s) => ({
                            ...s,
                            y3: snapInt(plot.uny(my), 8, 30),
                            checked: false,
                          }))
                        }
                      />
                      <DraggablePoint
                        x={plot.x(state.t)}
                        y={plot.y(25)}
                        label="Año umbral T"
                        color={solved ? C.tangent : INK.red}
                        step={Math.abs(plot.x(1) - plot.x(0))}
                        onMove={(mx) =>
                          setState((s) => ({
                            ...s,
                            t: snapInt(plot.unx(mx), 1, 4),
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

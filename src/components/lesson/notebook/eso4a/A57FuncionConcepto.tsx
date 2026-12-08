"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve, PointOnCurve, Tag } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const PLANTA_SRC = "/lesson/notebook/funciones-1-4esoa/planta-montana.png";

function PlantaFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <path d={`M${x - 16},${y + 18} L${x - 4},${y - 12} L${x + 6},${y + 4} L${x + 14},${y - 4} L${x + 22},${y + 18} Z`} fill="#e2e8f0" stroke={C.ink} strokeWidth={1.6} strokeLinejoin="round" />
      <line x1={x - 6} y1={y + 18} x2={x - 6} y2={y + 2} stroke={C.tangent} strokeWidth={2} />
      <ellipse cx={x - 11} cy={y + 6} rx={5} ry={3} transform={`rotate(-28 ${x - 11} ${y + 6})`} fill={C.tangent} fillOpacity={0.75} />
      <ellipse cx={x - 1} cy={y + 4} rx={5} ry={3} transform={`rotate(26 ${x - 1} ${y + 4})`} fill={C.tangent} fillOpacity={0.75} />
    </g>
  );
}

const salaryFn = (x: number) => (x >= 0 && x <= 20 ? (2100 + 25 * x) * 0.85 : NaN);

// Curva suave de ejemplares por hectárea según la altitud x ∈ [400, 1700] m.
function plantsFn(alt: number): number {
  if (alt < 400 || alt > 1700) return NaN;
  const t = (alt - 400) / 1300;
  return 260 * Math.pow(4 * t * (1 - t), 1.15);
}

const X_MIN = 0;
const X_MAX = 10;
const Y_MIN = 0;
const Y_MAX = 8;

export type ConceptoState = {
  hours: number;
  alt: number;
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

export const INITIAL_CONCEPTO_4ESO: ConceptoState = {
  hours: 10,
  alt: 1050,
  ax: 2,
  ay: 3,
  bx: 2,
  by: 5,
  cx: 5,
  cy: 4,
  dx: 7,
  dy: 2,
  checked: false,
};

const validate = (raw: unknown): ConceptoState => {
  const s = (raw ?? {}) as Partial<ConceptoState>;
  return {
    hours: Math.round(num(s.hours, INITIAL_CONCEPTO_4ESO.hours, 0, 20)),
    alt: Math.round(num(s.alt, INITIAL_CONCEPTO_4ESO.alt, 400, 1700) / 50) * 50,
    ax: Math.round(num(s.ax, INITIAL_CONCEPTO_4ESO.ax, X_MIN, X_MAX)),
    ay: Math.round(num(s.ay, INITIAL_CONCEPTO_4ESO.ay, Y_MIN, Y_MAX)),
    bx: Math.round(num(s.bx, INITIAL_CONCEPTO_4ESO.bx, X_MIN, X_MAX)),
    by: Math.round(num(s.by, INITIAL_CONCEPTO_4ESO.by, Y_MIN, Y_MAX)),
    cx: Math.round(num(s.cx, INITIAL_CONCEPTO_4ESO.cx, X_MIN, X_MAX)),
    cy: Math.round(num(s.cy, INITIAL_CONCEPTO_4ESO.cy, Y_MIN, Y_MAX)),
    dx: Math.round(num(s.dx, INITIAL_CONCEPTO_4ESO.dx, X_MIN, X_MAX)),
    dy: Math.round(num(s.dy, INITIAL_CONCEPTO_4ESO.dy, Y_MIN, Y_MAX)),
    checked: s.checked === true,
  };
};

/**
 * Validador puro del reto de concepto de función, dominio y recorrido:
 * cuatro vértices con abscisas distintas, dominio [1, 8], recorrido [1, 6]
 * y un máximo en (4, 6).
 */
export function checkFuncionConcepto4Eso(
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
  if (minX !== 1 || maxX !== 8) {
    return {
      ok: false,
      message: `El dominio actual es [${es(minX)}, ${es(maxX)}]. Ajusta los extremos horizontales para que sea [1, 8].`,
    };
  }
  const ys = pts.map((p) => p.y);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  if (minY !== 1 || maxY !== 6) {
    return {
      ok: false,
      message: `El recorrido actual es [${es(minY)}, ${es(maxY)}]. Ajusta la altura mínima y la máxima para que sea [1, 6].`,
    };
  }
  const hasMax = pts.some((p) => p.x === 4 && p.y === 6);
  if (!hasMax) {
    return {
      ok: false,
      message: "Falta colocar uno de los vértices en (4, 6) para que el máximo se alcance en x = 4.",
    };
  }
  return {
    ok: true,
    message: "Conseguido: cumple el test de la recta vertical, su dominio es [1, 8], su recorrido [1, 6] y alcanza el máximo en (4, 6).",
  };
}

export default function A57FuncionConcepto() {
  const [state, setState] = useNotebookState("n4a-57", INITIAL_CONCEPTO_4ESO, validate);
  const result = state.checked
    ? checkFuncionConcepto4Eso(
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
      title: "Una función liga dos variables",
      beats: 3,
      tutor: {
        say: ["La variable independiente x es la que eliges o controlas; la dependiente y = f(x) se calcula a partir de ella."],
        doubts: [
          {
            id: "sueldo",
            label: "¿Por qué x son las horas y no el sueldo?",
            message: "Porque primero trabajas x horas extra y a partir de ese número se calcula el sueldo S = (2 100 + 25x) · 0,85.",
          },
        ],
      },
    },
    {
      title: "Un único valor para cada x",
      beats: 3,
      tutor: {
        say: ["Traza rectas verticales imaginarias: si alguna corta la gráfica en dos o más puntos, no es función."],
        doubts: [
          {
            id: "circunferencia",
            label: "¿Por qué una circunferencia no es función?",
            message: "Porque para cualquier x interior hay dos valores de y (uno en el arco superior y otro en el inferior).",
          },
        ],
      },
    },
    {
      title: "Dominio y recorrido",
      beats: 3,
      tutor: {
        say: ["El dominio es la proyección sobre el eje horizontal (valores de x); el recorrido, la proyección sobre el vertical (valores de y)."],
        doubts: [
          {
            id: "formula-dom",
            label: "¿Cuál es el recorrido de e = 0,1 t² en [0, 10]?",
            message: "Como e(0) = 0 y e(10) = 0,1 · 100 = 10 m (y crece todo el tramo), el recorrido es [0, 10] m.",
          },
        ],
      },
    },
    {
      title: "Construye y comprueba: dominio y recorrido",
      done: solved,
      tutor: {
        say: ["Coloca los cuatro puntos en abscisas distintas con dominio [1, 8], recorrido [1, 6] y un máximo en (4, 6)."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Por ejemplo: coloca los cuatro vértices en (1, 1), (4, 6), (6, 3) y (8, 4).",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-57"
      title="Concepto de función"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL_CONCEPTO_4ESO)}
    >
      {(page, beat) => {
        if (page === 0) {
          const sueldo = salaryFn(state.hours);
          return (
            <>
              <PageHeading eyebrow="Explicar · variables y notación">Una función liga dos variables</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Una <strong>función</strong> <strong>y = f(x)</strong> asocia a cada valor de la variable{" "}
                    <strong>independiente</strong> (<strong>x</strong>, abscisas) <strong>un único</strong> valor de la{" "}
                    <strong>dependiente</strong> (<strong>y</strong>, ordenadas).
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="S(x) = (2\,100 + 25x)\cdot 0{,}85" />
                    <Note tone="blue">
                      Tú eliges las horas extra <strong>x</strong> y se obtiene el sueldo neto <strong>S</strong>: para{" "}
                      <strong>x = 15 h</strong> resulta <strong>S = 2 103,75 €</strong>.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="purple">
                      Arrastra el punto por la recta: con <strong>x = {es(state.hours)} h</strong> extra el sueldo es{" "}
                      <strong>S = {es(sueldo, 2)} €</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Sueldo neto según las horas extraordinarias" xMin={0} xMax={22} yMin={1700} yMax={2300} xLabel="h" yLabel="€">
                    {(plot) => (
                      <>
                        <g pointerEvents="none">
                          <Curve plot={plot} f={salaryFn} color={C.curve} />
                          {beat >= 1 && (
                            <>
                              <line x1={plot.x(15)} y1={plot.y(1700)} x2={plot.x(15)} y2={plot.y(2103.75)} stroke={C.tangent} strokeDasharray="4 4" strokeWidth={1.6} />
                              <line x1={plot.x(0)} y1={plot.y(2103.75)} x2={plot.x(15)} y2={plot.y(2103.75)} stroke={C.tangent} strokeDasharray="4 4" strokeWidth={1.6} />
                              <circle cx={plot.x(15)} cy={plot.y(2103.75)} r={5} fill={C.tangent} />
                              <Tag plot={plot} x={15} y={2103.75} text="(15; 2 103,75)" color={C.tangent} side={-1} dy={-12} />
                            </>
                          )}
                          <line x1={plot.x(state.hours)} y1={plot.y(1700)} x2={plot.x(state.hours)} y2={plot.y(sueldo)} stroke={C.point} strokeDasharray="3 3" />
                          <line x1={plot.x(0)} y1={plot.y(sueldo)} x2={plot.x(state.hours)} y2={plot.y(sueldo)} stroke={C.point} strokeDasharray="3 3" />
                        </g>
                        <PointOnCurve
                          plot={plot}
                          f={salaryFn}
                          x={state.hours}
                          name={`(${es(state.hours)}; ${es(sueldo, 2)})`}
                          color={C.point}
                          side={state.hours > 12 ? -1 : 1}
                          min={0}
                          max={20}
                          step={1}
                          onMove={(x) => setState((s) => ({ ...s, hours: Math.round(x) }))}
                        />
                      </>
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
              <PageHeading eyebrow="Explicar · test de la recta vertical">Un único valor para cada x</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Una gráfica representa una <strong>función</strong> si <strong>toda recta vertical</strong> la corta, como mucho, en{" "}
                    <strong>un punto</strong>.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Note tone="red">
                      Una circunferencia <span style={{ color: INK.red }}>no es función</span>: una vertical la corta en{" "}
                      <strong>dos puntos</strong> (un mismo x tendría dos y).
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      En cambio, una recta horizontal sí puede cortar dos veces: dos valores distintos de <strong>x</strong> pueden compartir la misma <strong>y</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Test de la recta vertical en una parábola y una circunferencia">
                    <g pointerEvents="none">
                      <rect x={22} y={26} width={206} height={240} rx={10} fill="#ffffff" stroke={C.tangent} strokeWidth={1.6} />
                      <line x1={38} y1={206} x2={212} y2={206} stroke="#cbd5e1" strokeWidth={1.3} />
                      <line x1={125} y1={46} x2={125} y2={240} stroke="#cbd5e1" strokeWidth={1.3} />
                      <path d="M52,184 Q125,56 198,184" fill="none" stroke={C.curve} strokeWidth={2.8} />
                      <line x1={96} y1={50} x2={96} y2={230} stroke={C.tangent} strokeWidth={1.8} strokeDasharray="5 4" />
                      <circle cx={96} cy={134} r={5.5} fill={C.tangent} />
                      {beat >= 2 && (
                        <>
                          <line x1={54} y1={134} x2={196} y2={134} stroke={C.point} strokeWidth={1.6} strokeDasharray="3 3" />
                          <circle cx={154} cy={134} r={5} fill={C.point} />
                        </>
                      )}
                      <text x={125} y={254} textAnchor="middle" fontSize={14} fill={C.tangent}>
                        1 corte vertical → Sí es función
                      </text>

                      {beat >= 1 && (
                        <>
                          <rect x={252} y={26} width={206} height={240} rx={10} fill="#ffffff" stroke={INK.red} strokeWidth={1.6} />
                          <line x1={268} y1={142} x2={442} y2={142} stroke="#cbd5e1" strokeWidth={1.3} />
                          <line x1={355} y1={46} x2={355} y2={240} stroke="#cbd5e1" strokeWidth={1.3} />
                          <circle cx={355} cy={142} r={54} fill="none" stroke={C.point} strokeWidth={2.8} />
                          <line x1={382} y1={50} x2={382} y2={230} stroke={INK.red} strokeWidth={1.8} strokeDasharray="5 4" />
                          <circle cx={382} cy={95} r={5.5} fill={INK.red} />
                          <circle cx={382} cy={189} r={5.5} fill={INK.red} />
                          <text x={355} y={254} textAnchor="middle" fontSize={14} fill={INK.red}>
                            2 cortes → No es función
                          </text>
                        </>
                      )}

                      {beat >= 2 && (
                        <text x={240} y={298} textAnchor="middle" fontSize={13} fill={C.muted}>
                          A cada x le corresponde un solo y; dos x distintos sí pueden compartir y.
                        </text>
                      )}
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          const ej = Math.round(plantsFn(state.alt));
          return (
            <>
              <PageHeading eyebrow="Explorar · proyección sobre los ejes">Dominio y recorrido</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    El <strong>dominio</strong> de <strong>f</strong> son los valores de <strong>x</strong> donde existe la función. El{" "}
                    <strong>recorrido</strong> son los valores que toma <strong>y</strong>.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Note tone="green">
                      En la gráfica de las plantas por hectárea: dominio <strong>[400, 1 700] m</strong> y recorrido{" "}
                      <strong>[0, 260] ejemplares/ha</strong>.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="purple">
                      Arrastra el punto: a <strong>{es(state.alt)} m</strong> hay unos <strong>{es(ej)} ej./ha</strong>. Para{" "}
                      <strong>e = 0,1 t²</strong> en [0, 10] s, el recorrido es <strong>[0, 10] m</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Plantas por hectárea según la altitud" xMin={0} xMax={1900} yMin={0} yMax={290} xLabel="m" yLabel="ej./ha">
                    {(plot) => (
                      <>
                        <g pointerEvents="none">
                          <Sketch
                            src={PLANTA_SRC}
                            x={plot.right - 28}
                            y={plot.top + 28}
                            w={42}
                            h={42}
                            fallback={<PlantaFallback x={plot.right - 28} y={plot.top + 28} />}
                          />
                          <line x1={plot.x(400)} y1={plot.y(0)} x2={plot.x(1700)} y2={plot.y(0)} stroke={C.tangent} strokeWidth={5} />
                          <Tag plot={plot} x={1050} y={0} text="Dominio [400, 1 700]" color={C.tangent} side={1} dy={-10} />
                          {beat >= 1 && (
                            <>
                              <line x1={plot.x(0)} y1={plot.y(0)} x2={plot.x(0)} y2={plot.y(260)} stroke={C.point} strokeWidth={5} />
                              <Tag plot={plot} x={0} y={260} text="Recorrido [0, 260]" color={C.point} side={1} dy={-8} />
                            </>
                          )}
                          <Curve plot={plot} f={plantsFn} color={C.curve} />
                          <line x1={plot.x(state.alt)} y1={plot.y(0)} x2={plot.x(state.alt)} y2={plot.y(ej)} stroke={C.point} strokeDasharray="4 4" />
                          <line x1={plot.x(0)} y1={plot.y(ej)} x2={plot.x(state.alt)} y2={plot.y(ej)} stroke={C.point} strokeDasharray="4 4" />
                        </g>
                        <PointOnCurve
                          plot={plot}
                          f={plantsFn}
                          x={state.alt}
                          name={`(${es(state.alt)}; ${es(ej)})`}
                          color={C.point}
                          side={state.alt > 1200 ? -1 : 1}
                          min={400}
                          max={1700}
                          step={50}
                          onMove={(x) => setState((s) => ({ ...s, alt: Math.round(x / 50) * 50 }))}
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
                  Arrastra los cuatro vértices para construir una <strong>función</strong> (sin dos puntos en la misma vertical) que cumpla:
                </p>
                <Note tone="blue">
                  • <strong>Dominio:</strong> [1, 8] (de x = 1 a x = 8).
                  <br />• <strong>Recorrido:</strong> [1, 6] (de y = 1 a y = 6).
                  <br />• El valor <strong>máximo</strong> se alcanza en <strong>(4, 6)</strong>.
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane label="Reto: construye una función con dominio [1, 8] y recorrido [1, 6]" xMin={X_MIN} xMax={X_MAX} yMin={Y_MIN} yMax={Y_MAX}>
                  {(plot) => (
                    <>
                      <g pointerEvents="none">
                        <line
                          x1={plot.x(minX)}
                          y1={plot.y(0)}
                          x2={plot.x(maxX)}
                          y2={plot.y(0)}
                          stroke={minX === 1 && maxX === 8 ? C.tangent : C.curve}
                          strokeWidth={5}
                        />
                        <line
                          x1={plot.x(0)}
                          y1={plot.y(minY)}
                          x2={plot.x(0)}
                          y2={plot.y(maxY)}
                          stroke={minY === 1 && maxY === 6 ? C.tangent : C.point}
                          strokeWidth={5}
                        />
                        <circle cx={plot.x(4)} cy={plot.y(6)} r={7} fill="none" stroke={C.secant} strokeWidth={1.8} strokeDasharray="3 3" />
                        {dupX !== undefined ? (
                          <line x1={plot.x(dupX)} y1={plot.top} x2={plot.x(dupX)} y2={plot.bottom} stroke={INK.red} strokeWidth={2} strokeDasharray="6 4" />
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

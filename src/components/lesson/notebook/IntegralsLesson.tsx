"use client";

import { Notebook } from "./notebook";
import { useNotebookState } from "./state";
import {
  CartesianPlane,
  DraggablePoint,
  EditableNumber,
  Formula,
  Note,
  PageHeading,
  WorkedSteps,
  type Plot,
} from "./primitives";
import {
  checkIntegralChallenge,
  formatCalculusNumber,
  geometricArea,
  INITIAL_INTEGRAL,
  integrand,
  integralValue,
  MAX_RECTANGLES,
  primitive,
  refineAll,
  refinePartition,
  riemannEstimate,
  snap,
  validateIntegralState,
  type IntegralState,
} from "./calculus";
import { plainRelationFine as prel, texRelationFine as rel } from "./format";

const BLUE = "#1d5bbf";
const PURPLE = "#7e3fa0";
const GREEN = "#167a3f";
const RED = "#b34e49";
const fmt = (n: number) => formatCalculusNumber(n).plain;
const tex = (n: number) => formatCalculusNumber(n).tex;
const PAGES = [
  "Un intervalo orientado",
  "Integral y área geométrica",
  "Rectángulos que se refinan",
  "Acumular y derivar",
  "Calcular y justificar",
  "Construye un balance negativo",
];

function regionPath(plot: Plot, lo: number, hi: number): string {
  const points = Array.from({ length: 41 }, (_, i) => {
    const x = lo + ((hi - lo) * i) / 40;
    return `L ${plot.x(x)} ${plot.y(integrand(x))}`;
  }).join(" ");
  return `M ${plot.x(lo)} ${plot.y(0)} ${points} L ${plot.x(hi)} ${plot.y(0)} Z`;
}

function IntegralGraph({
  state,
  onChange,
  rectangles = false,
  onRefine,
}: {
  state: IntegralState;
  onChange: (patch: Partial<IntegralState>) => void;
  rectangles?: boolean;
  onRefine?: (index: number) => void;
}) {
  const lo = Math.min(state.a, state.b);
  const hi = Math.max(state.a, state.b);
  const cuts = [lo, ...[-1, 1].filter((x) => lo < x && x < hi), hi];
  return (
    <CartesianPlane
      label="Regiones de f(x)=x²−1 y límites orientados a y b"
      xMin={-3}
      xMax={3}
      yMin={-2.5}
      yMax={6}
    >
      {(plot) => (
        <>
          {cuts.slice(1).map((end, i) => (
            <path
              key={i}
              d={regionPath(plot, cuts[i]!, end)}
              fill={integrand((cuts[i]! + end) / 2) >= 0 ? GREEN : RED}
              fillOpacity={rectangles ? 0.08 : 0.2}
            />
          ))}
          {rectangles &&
            state.partition.slice(1).map((end, i) => {
              const x0 = state.a + (state.b - state.a) * state.partition[i]!;
              const x1 = state.a + (state.b - state.a) * end;
              const height = integrand((x0 + x1) / 2);
              const left = Math.min(plot.x(x0), plot.x(x1));
              const width = Math.abs(plot.x(x1) - plot.x(x0));
              const top = Math.min(plot.y(height), plot.y(0));
              const h = Math.abs(plot.y(height) - plot.y(0));
              const color = height >= 0 ? GREEN : RED;
              return (
                <g
                  key={state.partition[i]}
                  role="button"
                  tabIndex={0}
                  aria-label={`Subdividir rectángulo ${i + 1}`}
                  aria-disabled={state.partition.length > MAX_RECTANGLES}
                  data-notebook-interactive="true"
                  style={{ cursor: "crosshair" }}
                  onClick={() => onRefine?.(i)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      event.stopPropagation();
                      onRefine?.(i);
                    }
                  }}
                >
                  <title>{`Rectángulo ${i + 1}: altura ${fmt(height)}. Pulsa para partirlo en dos.`}</title>
                  <rect
                    x={left}
                    y={top}
                    width={width}
                    height={h}
                    fill={color}
                    fillOpacity={0.23}
                    stroke={color}
                    strokeWidth={1}
                  />
                  <rect
                    x={left}
                    y={top - (h < 12 ? (12 - h) / 2 : 0)}
                    width={Math.max(width, 0.2)}
                    height={Math.max(h, 12)}
                    fill="transparent"
                  />
                </g>
              );
            })}
          <path
            d={plot.path(integrand)}
            stroke={BLUE}
            strokeWidth={3}
            fill="none"
            pointerEvents="none"
          />
          <line
            x1={plot.x(state.a)}
            x2={plot.x(state.a)}
            y1={plot.y(0) - 12}
            y2={plot.y(integrand(state.a))}
            stroke={PURPLE}
            strokeDasharray="4 4"
            pointerEvents="none"
          />
          <line
            x1={plot.x(state.b)}
            x2={plot.x(state.b)}
            y1={plot.y(0) + 12}
            y2={plot.y(integrand(state.b))}
            stroke={BLUE}
            strokeDasharray="4 4"
            pointerEvents="none"
          />
          <line
            x1={plot.x(state.a)}
            x2={plot.x(state.a)}
            y1={plot.y(0) - 6}
            y2={plot.y(0) + 6}
            stroke={PURPLE}
            strokeWidth={2}
            pointerEvents="none"
          />
          <line
            x1={plot.x(state.b)}
            x2={plot.x(state.b)}
            y1={plot.y(0) - 6}
            y2={plot.y(0) + 6}
            stroke={BLUE}
            strokeWidth={2}
            pointerEvents="none"
          />
          <text
            x={plot.x(state.a) - 16}
            y={plot.y(0) - 20}
            fill={PURPLE}
            fontSize={15}
            pointerEvents="none"
          >
            a
          </text>
          <text
            x={plot.x(state.b) + 12}
            y={plot.y(0) + 28}
            fill={BLUE}
            fontSize={15}
            pointerEvents="none"
          >
            b
          </text>
          <DraggablePoint
            x={plot.x(state.a)}
            y={plot.y(0) - 12}
            label="Límite a"
            color={PURPLE}
            step={(plot.x(1) - plot.x(0)) * 0.05}
            onMove={(x) => onChange({ a: snap(plot.unx(x)) })}
          />
          <DraggablePoint
            x={plot.x(state.b)}
            y={plot.y(0) + 12}
            label="Límite b"
            color={BLUE}
            step={(plot.x(1) - plot.x(0)) * 0.05}
            onMove={(x) => onChange({ b: snap(plot.unx(x)) })}
          />
        </>
      )}
    </CartesianPlane>
  );
}

function Bounds({
  state,
  onChange,
}: {
  state: IntegralState;
  onChange: (patch: Partial<IntegralState>) => void;
}) {
  return (
    <div className="nb-controls" data-notebook-interactive>
      <EditableNumber
        label="Límite a"
        value={state.a}
        min={-2.5}
        max={2.5}
        step={0.05}
        onChange={(a) => onChange({ a })}
      />
      <EditableNumber
        label="Límite b"
        value={state.b}
        min={-2.5}
        max={2.5}
        step={0.05}
        onChange={(b) => onChange({ b })}
      />
      <button
        type="button"
        onClick={() => onChange({ a: state.b, b: state.a })}
      >
        Invertir límites
      </button>
    </div>
  );
}

export function IntegralsLesson() {
  const [state, setState] = useNotebookState(
    "integrales",
    INITIAL_INTEGRAL,
    validateIntegralState,
  );
  const [checked, setChecked] = useNotebookState(
    "integrales:check",
    { signature: null as string | null },
    (raw) => {
      const value = (raw as { signature?: unknown } | null)?.signature;
      return {
        signature:
          typeof value === "string" && value.length <= 2000 ? value : null,
      };
    },
  );
  const change = (patch: Partial<IntegralState>) =>
    setState((previous) => validateIntegralState({ ...previous, ...patch }));
  const refine = (index: number) =>
    setState((previous) => ({
      ...previous,
      partition: refinePartition(previous.partition, index),
    }));
  const refineEvery = () =>
    setState((previous) => ({
      ...previous,
      partition: refineAll(previous.partition),
    }));
  const signature = JSON.stringify([state.a, state.b, state.partition]);
  const result =
    checked.signature === signature
      ? checkIntegralChallenge(state.a, state.b, state.partition)
      : null;
  const exact = integralValue(state.a, state.b);
  const area = geometricArea(state.a, state.b);
  const estimate = riemannEstimate(state.a, state.b, state.partition);
  const error = Math.abs(estimate - exact);
  const reset = () => {
    setState(INITIAL_INTEGRAL);
    setChecked({ signature: null });
  };

  return (
    <Notebook
      lessonId="integrales"
      title="Integrales"
      level="2.º de Bachillerato"
      pages={PAGES}
      onReset={reset}
    >
      {(page) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explorar · límites y orientación">
                El recorrido también tiene signo
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">
                    Arrastra los límites de f(x)=x²−1 sobre el eje. a indica
                    dónde empiezas; b, dónde terminas. Puedes invertirlos o
                    hacerlos coincidir.
                  </p>
                  <Formula
                    tex={String.raw`\int_{${tex(state.a)}}^{${tex(state.b)}}f(x)\,dx${rel(exact)}`}
                  />
                  <Note tone={state.a === state.b ? "purple" : "blue"}>
                    {state.a === state.b
                      ? "Los límites coinciden: no hay recorrido, la integral es 0 y el área encerrada también."
                      : state.a > state.b
                        ? "Vas de derecha a izquierda: la integral cambia de signo frente al recorrido contrario. El área conserva su magnitud."
                        : "Vas de izquierda a derecha. Las regiones verdes aportan signo positivo; las rojas, negativo."}
                  </Note>
                </div>
                <div>
                  <IntegralGraph state={state} onChange={change} />
                  <Bounds state={state} onChange={change} />
                  <p className="nb-caption">
                    Los dos asideros están separados verticalmente para que
                    puedas agarrarlos incluso con a=b. Las marcas señalan su
                    posición en el eje.
                  </p>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Distinguir · balance y superficie">
                El área no resta regiones
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">
                    La función cambia de signo en −1 y en 1. La integral combina
                    contribuciones con signo; el <mark>área geométrica</mark>{" "}
                    suma todas sus magnitudes.
                  </p>
                  <Formula tex={String.raw`I${rel(exact)}`} />
                  <Formula
                    tex={String.raw`A=\int_{\min(a,b)}^{\max(a,b)}|f(x)|\,dx`}
                  />
                  <Formula tex={String.raw`A${rel(area)}`} />
                  <Note tone="red">
                    Las contribuciones opuestas se compensan. Por eso |I| puede
                    ser menor que A.
                  </Note>
                </div>
                <div>
                  <IntegralGraph state={state} onChange={change} />
                  <Bounds state={state} onChange={change} />
                  <p className="nb-caption">
                    Verde: f≥0. Rojo: f&lt;0. Invertir límites cambia I, pero no
                    la superficie dibujada.
                  </p>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Aproximar · subdivisión local">
                Parte un rectángulo y observa el error
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">
                    Cada altura se toma en el punto medio de su tramo. Pulsa
                    cualquier rectángulo para sustituirlo por dos más estrechos,
                    o refina todos.
                  </p>
                  <Formula tex={String.raw`S${rel(estimate)}`} />
                  <Formula tex={String.raw`I${rel(exact)}`} />
                  <Formula tex={String.raw`|S-I|${rel(error)}`} />
                  <p className="nb-caption">
                    Las anchuras llevan el signo de b−a. S aproxima la integral
                    orientada. Aquí subdividir reduce el error; con límites
                    iguales, todo vale 0.
                  </p>
                </div>
                <div>
                  <IntegralGraph
                    state={state}
                    onChange={change}
                    rectangles
                    onRefine={refine}
                  />
                  <div className="nb-controls" data-notebook-interactive>
                    <span>
                      {state.partition.length - 1} rectángulos · máximo{" "}
                      {MAX_RECTANGLES}
                    </span>
                    <button
                      type="button"
                      disabled={state.partition.length > MAX_RECTANGLES}
                      onClick={refineEvery}
                    >
                      Refinar todos
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        change({ partition: [...INITIAL_INTEGRAL.partition] })
                      }
                    >
                      Volver a 4
                    </button>
                  </div>
                  <p className="nb-caption">
                    Selecciona un rectángulo con Tab y pulsa Intro para partirlo
                    con teclado. La altura se vuelve a calcular en cada nuevo
                    punto medio.
                  </p>
                </div>
              </div>
            </>
          );

        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Conectar · integral y derivada">
                Una función que acumula
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">
                    A(t) acumula desde 0 hasta t el balance bajo f(x)=x²−1.
                    Mueve T: la pendiente de la acumulación en t coincide con la
                    altura de f en t.
                  </p>
                  <Formula
                    tex={String.raw`A(t)=\int_0^t f(x)\,dx=\frac{t^3}{3}-t`}
                  />
                  <Formula tex={String.raw`F_C(t)=A(t)+C`} />
                  <Note tone="purple">
                    C desplaza la primitiva sin cambiar su derivada. La
                    acumulación A queda fijada por A(0)=0.
                  </Note>
                </div>
                <div>
                  <CartesianPlane
                    label="Función f azul, primitiva morada F y tangente verde en T"
                    xMin={-3}
                    xMax={3}
                    yMin={-5.5}
                    yMax={6.5}
                  >
                    {(plot) => (
                      <>
                        <path
                          d={plot.path(integrand)}
                          stroke={BLUE}
                          strokeWidth={2.5}
                          fill="none"
                        />
                        <path
                          d={plot.path((x) => primitive(x) + state.c)}
                          stroke={PURPLE}
                          strokeWidth={3}
                          fill="none"
                        />
                        <path
                          d={plot.path(
                            (x) =>
                              primitive(state.t) +
                              state.c +
                              integrand(state.t) * (x - state.t),
                          )}
                          stroke={GREEN}
                          strokeWidth={2}
                          strokeDasharray="7 5"
                          fill="none"
                        />
                        <line
                          x1={plot.x(state.t)}
                          x2={plot.x(state.t)}
                          y1={plot.y(primitive(state.t) + state.c)}
                          y2={plot.y(integrand(state.t))}
                          stroke="#8191a6"
                          strokeDasharray="4 4"
                        />
                        <circle
                          cx={plot.x(state.t)}
                          cy={plot.y(integrand(state.t))}
                          r={5}
                          fill={BLUE}
                        />
                        <text
                          x={plot.x(state.t) + 12}
                          y={plot.y(primitive(state.t) + state.c) - 10}
                          fill={PURPLE}
                          fontSize={15}
                        >
                          T
                        </text>
                        <DraggablePoint
                          x={plot.x(state.t)}
                          y={plot.y(primitive(state.t) + state.c)}
                          label="T, punto de la primitiva"
                          color={PURPLE}
                          step={4}
                          onMove={(x) => change({ t: snap(plot.unx(x)) })}
                        />
                      </>
                    )}
                  </CartesianPlane>
                  <div className="nb-controls">
                    <EditableNumber
                      label="t"
                      value={state.t}
                      min={-2.5}
                      max={2.5}
                      step={0.05}
                      onChange={(t) => change({ t })}
                    />
                    <EditableNumber
                      label="Constante C"
                      value={state.c}
                      min={-3}
                      max={3}
                      step={0.25}
                      onChange={(c) => change({ c })}
                    />
                  </div>
                  <p className="nb-caption">
                    Azul: f. Morado: F<sub>C</sub>. Verde: tangente a F
                    <sub>C</sub>. Ahora A(t) {prel(primitive(state.t))} y F
                    <sub>C</sub>′(t) = f(t) {prel(integrand(state.t))}.
                  </p>
                </div>
              </div>
            </>
          );

        if (page === 4)
          return (
            <>
              <PageHeading eyebrow="Desarrollar · regla de Barrow">
                El mismo intervalo, dos cálculos
              </PageHeading>
              <p className="nb-lead">
                En [−2,2], la función tiene regiones positivas a los lados y una
                negativa en el centro. Una primitiva permite calcular cada
                contribución exactamente.
              </p>
              <WorkedSteps
                id="integral-con-signo"
                steps={[
                  {
                    tex: String.raw`F(x)=\frac{x^3}{3}-x,\qquad F'(x)=x^2-1`,
                    reason:
                      "Comprueba la primitiva derivándola: la potencia baja y se multiplica por el exponente.",
                  },
                  {
                    tex: String.raw`I=F(2)-F(-2)=\frac23-\left(-\frac23\right)=\frac43`,
                    reason:
                      "Barrow da la integral orientada. Los límites están en orden creciente.",
                  },
                  {
                    tex: String.raw`I_{[-2,-1]}=\frac43,\quad I_{[-1,1]}=-\frac43,\quad I_{[1,2]}=\frac43`,
                    reason:
                      "Para el área, separa el intervalo en los ceros de la función: −1 y 1.",
                  },
                  {
                    tex: String.raw`A=\left|\frac43\right|+\left|-\frac43\right|+\left|\frac43\right|=4`,
                    reason:
                      "El área suma magnitudes. No coincide con |I|=4/3 porque hay compensación de signos.",
                  },
                ]}
              />
              <Note tone="purple">
                Invertir los límites daría I=−4/3, mientras que el área seguiría
                siendo 4.
              </Note>
            </>
          );

        return (
          <>
            <PageHeading eyebrow="Tu construcción · explorar y comprobar">
              Dos signos, un balance negativo
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Arrastra los límites: a entre 0 y 1, y b a la derecha de 1,
                  de modo que la región negativa pese más que la positiva.
                  Después refina los rectángulos hasta que el error sea como
                  máximo 0,025 y comprueba la construcción.
                </p>
                <p className="nb-caption">
                  I {prel(exact)} · A {prel(area)}
                  <br />
                  Error {prel(error)} · {state.partition.length - 1} rectángulos
                </p>
                {result ? (
                  <div
                    className="nb-feedback"
                    role="status"
                    data-correct={result.ok}
                  >
                    <Note tone={result.ok ? "green" : "purple"}>
                      {result.message}
                    </Note>
                  </div>
                ) : (
                  <p className="nb-caption">
                    Mueve las piezas y vuelve a intentarlo. La corrección se
                    refiere a la construcción actual.
                  </p>
                )}
              </div>
              <div>
                <IntegralGraph
                  state={state}
                  onChange={change}
                  rectangles
                  onRefine={refine}
                />
                <div className="nb-controls" data-notebook-interactive>
                  <button
                    type="button"
                    disabled={state.partition.length > MAX_RECTANGLES}
                    onClick={refineEvery}
                  >
                    Refinar todos
                  </button>
                  <button
                    type="button"
                    onClick={() => setChecked({ signature })}
                  >
                    Comprobar construcción
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      change({
                        a: 0,
                        b: 2,
                        partition: [...INITIAL_INTEGRAL.partition],
                      });
                      setChecked({ signature: null });
                    }}
                  >
                    Reiniciar reto
                  </button>
                </div>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

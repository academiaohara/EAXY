"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { decimalNumber, texRelation as rel } from "../format";
import {
  AxisMark,
  C,
  Curve,
  Increments,
  Line,
  PointOnCurve,
  secantSlope,
  Tag,
} from "../kit";

/** Distancia recorrida (km) en función del tiempo (h): 446,2 km en 5 h. */
const trip = (t: number) =>
  t < 0 || t > 5 ? NaN : 89.24 * t + 30 * Math.sin((2 * Math.PI * t) / 5);
const tripSpeed = (t: number) =>
  89.24 + 30 * ((2 * Math.PI) / 5) * Math.cos((2 * Math.PI * t) / 5);
const f = (x: number) => x * x + 3 * x;
const tn = (n: number) => decimalNumber(n).tex;
const line = (x: number) => 3 * x - 4;

type State = { a: number; b: number; ra: number; rb: number; checked: boolean };
const INITIAL: State = { a: -2, b: 1, ra: -1, rb: 0, checked: false };
const num = (v: unknown, d: number, lo: number, hi: number) =>
  typeof v === "number" && Number.isFinite(v) ? Math.max(lo, Math.min(hi, v)) : d;
function validate(raw: unknown): State {
  const s = (raw ?? {}) as Partial<State>;
  return {
    a: num(s.a, INITIAL.a, -4, 2.5),
    b: num(s.b, INITIAL.b, -4, 2.5),
    ra: num(s.ra, INITIAL.ra, -4, 2.5),
    rb: num(s.rb, INITIAL.rb, -4, 2.5),
    checked: s.checked === true,
  };
}

/** Reto: intervalo de longitud 2 en el que la TVM de x² + 3x vale 7. */
export function checkTvmChallenge(a: number, b: number) {
  const lo = Math.min(a, b),
    hi = Math.max(a, b);
  const width = hi - lo;
  const slope = secantSlope(f, lo, hi);
  if (slope === null)
    return { ok: false, message: "A y B coinciden: no hay intervalo. Sepáralos." };
  if (Math.abs(width - 2) > 1e-9)
    return {
      ok: false,
      message: `El intervalo mide ${String(width).replace(".", ",")}; tiene que medir 2. Separa o acerca los puntos.`,
    };
  if (Math.abs(slope - 7) > 1e-9)
    return {
      ok: false,
      message:
        slope < 7
          ? `La secante tiene pendiente ${String(slope).replace(".", ",")}, menos de 7. Desplaza el intervalo a la derecha, donde la curva es más empinada.`
          : `La secante tiene pendiente ${String(slope).replace(".", ",")}, más de 7. Desplaza el intervalo a la izquierda.`,
    };
  return {
    ok: true,
    message: "Conseguido: en [1, 3], (18 − 4) / 2 = 7. La secante sube 7 por cada unidad que avanza.",
  };
}

export default function L01TasaMedia() {
  const [state, setState] = useNotebookState("d1b-01", INITIAL, validate);
  const result = state.checked ? checkTvmChallenge(state.ra, state.rb) : null;
  const set = (patch: Partial<State>) =>
    setState((s) => ({ ...s, ...patch, checked: patch.checked ?? false }));

  const pages: NotebookPage[] = [
    {
      title: "La velocidad media",
      beats: 3,
      tutor: {
        say: ["Empezamos con algo conocido: la velocidad media de un viaje."],
        doubts: [
          {
            id: "media",
            label: "¿Por qué la media no basta?",
            message: "Porque reparte por igual lo que pasó de forma desigual.",
            detail: [
              "Si en un tramo vas muy deprisa y en otro muy despacio, la media queda en medio. Para saber la velocidad en un instante hará falta la derivada.",
            ],
          },
        ],
      },
    },
    {
      title: "Tasa de variación media",
      beats: 2,
      tutor: {
        say: ["Ahora con una función cualquiera. Mueve A y B y mira la secante."],
        doubts: [
          {
            id: "negativa",
            label: "¿Por qué a veces sale negativa?",
            message: "Porque la función baja entre A y B.",
            detail: ["Si f(b) < f(a), el numerador es negativo y la secante baja de izquierda a derecha."],
          },
          {
            id: "orden",
            label: "¿Importa cuál de los dos es a?",
            message: "No: si cambias el orden, cambian de signo numerador y denominador.",
            detail: ["El cociente queda igual: la pendiente de una recta no depende de por qué punto empieces."],
          },
        ],
      },
    },
    {
      title: "En una recta, siempre la misma",
      beats: 3,
      tutor: {
        say: ["¿Y si la gráfica ya es una recta? Fíjate en los dos intervalos."],
        doubts: [
          {
            id: "por-que",
            label: "¿Por qué no depende del intervalo?",
            message: "Porque n se cancela y b − a se simplifica.",
            detail: ["(mb + n) − (ma + n) = m(b − a). Al dividir entre b − a queda m, sea cual sea el intervalo."],
          },
        ],
      },
    },
    {
      title: "Reto: una secante de pendiente 7",
      done: result?.ok === true,
      tutor: {
        say: ["Te toca: busca un intervalo de longitud 2 donde la TVM valga 7."],
        doubts: [
          {
            id: "pista",
            label: "No sé hacia dónde moverlo",
            message: "Mira la pendiente que marca la secante y compárala con 7.",
            detail: [
              "La parábola se empina hacia la derecha: si la pendiente es menor que 7, desplaza los dos puntos a la derecha manteniendo la separación de 2.",
            ],
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="d1b-01"
      title="Tasa de variación media"
      level="1.º de Bachillerato"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) return <TripSheet beat={beat} />;
        if (page === 1) {
          const slope = secantSlope(f, state.a, state.b);
          return (
            <>
              <PageHeading eyebrow="Explorar · una razón de cambios">
                La pendiente de la secante
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">
                    Entre dos valores a y b, la tasa de variación media compara
                    lo que cambia la función con lo que cambia x.
                  </p>
                  <Formula tex={String.raw`\text{TVM}[a,b]=\frac{f(b)-f(a)}{b-a}`} />
                  <Formula
                    tex={String.raw`f(a)${rel(f(state.a))}\qquad f(b)${rel(f(state.b))}`}
                  />
                  <Reveal at={1} beat={beat}>
                    {slope === null ? (
                      <Note tone="red">A y B coinciden: no hay intervalo.</Note>
                    ) : (
                      <>
                        <Formula
                          tex={String.raw`\text{TVM}=\frac{${tn(f(state.b))}-(${tn(f(state.a))})}{${tn(state.b)}-(${tn(state.a)})}${rel(slope)}`}
                        />
                        <Note tone="purple">
                          Es la pendiente de la recta secante que pasa por A y B.
                        </Note>
                      </>
                    )}
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane
                    label="Gráfica de f(x) = x² + 3x con dos puntos A y B que se arrastran"
                    xMin={-4.5}
                    xMax={3}
                    yMin={-4}
                    yMax={16}
                  >
                    {(plot) => (
                      <>
                        <Curve plot={plot} f={f} />
                        {beat >= 1 && slope !== null && (
                          <Line plot={plot} through={[state.a, f(state.a)]} slope={slope} color={C.secant} />
                        )}
                        {slope !== null && <Increments plot={plot} f={f} a={state.a} b={state.b} />}
                        <AxisMark plot={plot} x={state.a} text="a" />
                        <AxisMark plot={plot} x={state.b} text="b" />
                        <PointOnCurve plot={plot} f={f} x={state.a} name="A" color={C.curve} side={-1} min={-4} max={2.5} onMove={(a) => set({ a })} />
                        <PointOnCurve plot={plot} f={f} x={state.b} name="B" min={-4} max={2.5} onMove={(b) => set({ b })} />
                      </>
                    )}
                  </CartesianPlane>
                  <p className="nb-caption">
                    f(x) = x² + 3x. Arrastra A y B por la curva.
                  </p>
                </div>
              </div>
            </>
          );
        }
        if (page === 2) return <LineSheet beat={beat} />;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">
              Una secante de pendiente 7
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  En f(x) = x² + 3x, coloca A y B de forma que el intervalo
                  mida 2 y la tasa de variación media sea 7.
                </p>
                <p className="nb-caption">
                  Los puntos se mueven de 0,5 en 0,5. La secante te dice su
                  pendiente mientras los arrastras.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => set({ checked: true })}>
                    Comprobar construcción
                  </button>
                </div>
                {result && (
                  <div className="nb-feedback" role="status" data-correct={result.ok}>
                    <Note tone={result.ok ? "green" : "purple"}>{result.message}</Note>
                  </div>
                )}
              </div>
              <div>
                <CartesianPlane
                  label="Reto: colocar A y B sobre x² + 3x"
                  xMin={-4.5}
                  xMax={3.5}
                  yMin={-4}
                  yMax={20}
                >
                  {(plot) => {
                    const slope = secantSlope(f, state.ra, state.rb);
                    return (
                      <>
                        <Curve plot={plot} f={f} />
                        {slope !== null && (
                          <>
                            <Line plot={plot} through={[state.ra, f(state.ra)]} slope={slope} color={C.secant} />
                            <text x={plot.right - 6} y={plot.top + 18} textAnchor="end" fill={C.secant} fontSize={15}>
                              pendiente {slope.toLocaleString("es-ES", { maximumFractionDigits: 2 })}
                            </text>
                          </>
                        )}
                        <AxisMark plot={plot} x={state.ra} text="a" />
                        <AxisMark plot={plot} x={state.rb} text="b" />
                        <PointOnCurve plot={plot} f={f} x={state.ra} name="A" color={C.curve} side={-1} step={0.5} min={-4} max={3} onMove={(ra) => set({ ra })} />
                        <PointOnCurve plot={plot} f={f} x={state.rb} name="B" step={0.5} min={-4} max={3} onMove={(rb) => set({ rb })} />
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

function TripSheet({ beat }: { beat: number }) {
  return (
    <>
      <PageHeading eyebrow="Explicar · de lo conocido a lo nuevo">
        De la velocidad media a la tasa de variación media
      </PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">
            En un viaje de 5 h se recorren 446,2 km. La gráfica da la distancia
            recorrida en cada momento.
          </p>
          <Reveal at={1} beat={beat}>
            <Formula tex={String.raw`v_{\text{media}}=\frac{\Delta e}{\Delta t}=\frac{446{,}2}{5}=89{,}24\ \text{km/h}`} />
            <p>
              Es la pendiente de la recta que une el principio y el final: la
              <mark> secante</mark>.
            </p>
          </Reveal>
          <Reveal at={2} beat={beat}>
            <Note tone="red">
              La media no dice qué velocidad se llevaba en cada instante: al
              final del viaje la curva es más empinada y se iba a unos{" "}
              {Math.round(tripSpeed(5))} km/h.
            </Note>
            <p className="nb-caption">
              Si la función fuera velocidad–tiempo, la misma cuenta daría la
              aceleración media: de 0 a 20 m/s en 5 s son 4 m/s².
            </p>
          </Reveal>
        </div>
        <div>
          <CartesianPlane
            label="Distancia recorrida en función del tiempo durante un viaje de 5 horas"
            xMin={-0.4}
            xMax={5.6}
            yMin={-40}
            yMax={500}
            xLabel="t"
            yLabel="e"
          >
            {(plot) => (
              <>
                <Curve plot={plot} f={trip} />
                {beat >= 1 && (
                  <>
                    <Line plot={plot} through={[0, 0]} slope={89.24} color={C.secant} />
                    <Increments plot={plot} f={trip} a={0} b={5} labels={["Δt = 5 h", "Δe = 446,2 km"]} />
                  </>
                )}
                {beat >= 2 && (
                  <>
                    <Line plot={plot} through={[5, trip(5)]} slope={tripSpeed(5)} color={C.tangent} dashed />
                    <Tag plot={plot} x={4.4} y={trip(4.4)} text={`≈ ${Math.round(tripSpeed(5))} km/h`} color={C.tangent} side={-1} dy={-24} />
                  </>
                )}
                <circle cx={plot.x(0)} cy={plot.y(0)} r={5} fill={C.point} />
                <circle cx={plot.x(5)} cy={plot.y(trip(5))} r={5} fill={C.point} />
              </>
            )}
          </CartesianPlane>
          <p className="nb-caption">t en horas · e en kilómetros.</p>
        </div>
      </div>
    </>
  );
}

function LineSheet({ beat }: { beat: number }) {
  const intervals: [number, number][] = [
    [-3, 2],
    [1, 5],
  ];
  return (
    <>
      <PageHeading eyebrow="Comparar · recta frente a curva">
        En una recta, la tasa media no cambia
      </PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">La función y = 3x − 4 es una recta.</p>
          <Reveal at={0} beat={beat}>
            <Formula tex={String.raw`\text{TVM}[-3,2]=\frac{2-(-13)}{2-(-3)}=\frac{15}{5}=3`} />
          </Reveal>
          <Reveal at={1} beat={beat}>
            <Formula tex={String.raw`\text{TVM}[1,5]=\frac{11-(-1)}{5-1}=\frac{12}{4}=3`} />
          </Reveal>
          <Reveal at={2} beat={beat}>
            <Formula tex={String.raw`\frac{(mb+n)-(ma+n)}{b-a}=\frac{m(b-a)}{b-a}=m`} />
            <Note tone="green">
              En y = mx + n la tasa media es siempre m, la pendiente. En una
              curva como x² cambia de un intervalo a otro.
            </Note>
          </Reveal>
        </div>
        <div>
          <CartesianPlane label="Recta y = 3x − 4 con dos intervalos" xMin={-4} xMax={6} yMin={-15} yMax={13}>
            {(plot) => (
              <>
                <Curve plot={plot} f={line} />
                {intervals.slice(0, Math.min(beat + 1, 2)).map(([a, b], i) => (
                  <Increments key={i} plot={plot} f={line} a={a} b={b} color={i === 0 ? C.point : C.secant} />
                ))}
              </>
            )}
          </CartesianPlane>
        </div>
      </div>
    </>
  );
}

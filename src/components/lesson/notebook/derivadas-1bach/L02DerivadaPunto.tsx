"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { useTween } from "../tween";
import { C, Curve, Increments, Line, PointOnCurve, Tag } from "../kit";
import { checkTangent, es, Feedback, num, QuotientHole, TangentBuilder } from "./shared";

const sq = (x: number) => x * x;
/** Distancia (km) de un tramo del viaje en función del tiempo (h). */
const car = (x: number) => 0.1 * x * x + 118 * x - 146.3;
const H = [1, 0.5, 0.2, 0.02];

type State = { a: number; slope: number; checked: boolean };
const INITIAL: State = { a: 1, slope: 2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    a: num(s.a, 1, -2, 2),
    slope: num(s.slope, 2, -20, 40),
    checked: s.checked === true,
  };
};

export default function L02DerivadaPunto() {
  const [state, setState] = useNotebookState("d1b-02", INITIAL, validate);
  const result = state.checked ? checkTangent(state.slope, 6, 0.05) : null;

  const pages: NotebookPage[] = [
    {
      title: "De la secante a la tangente",
      beats: 4,
      beatMs: 2600,
      tutor: {
        say: [
          "La policía mide la velocidad con dos fotos muy seguidas: una velocidad media en un intervalo diminuto.",
          "Aquí hacemos lo mismo con una gráfica: acercamos Q a P.",
        ],
        doubts: [
          {
            id: "llegar",
            label: "¿Por qué Q no llega a P?",
            message: "Porque con Q = P no hay recta secante: sale 0/0.",
            detail: ["Lo que nos interesa es a qué recta se acercan las secantes, no lo que pasa justo en P."],
          },
        ],
      },
    },
    {
      title: "La derivada en un punto",
      beats: 3,
      tutor: {
        say: ["Ahora le ponemos nombre: el límite de las tasas medias es la derivada."],
        doubts: [
          {
            id: "dos-formas",
            label: "¿Por qué hay dos fórmulas?",
            message: "Son la misma con otra letra: x = a + h.",
            detail: ["Cuando x se acerca a a, h = x − a se acerca a 0. Usa la que te resulte más cómoda."],
          },
          {
            id: "finito",
            label: "¿Qué significa «si existe y es finito»?",
            message: "Que hay funciones sin derivada en algunos puntos.",
            detail: ["Lo verás en la lección de derivabilidad: en una esquina las secantes de cada lado no se ponen de acuerdo."],
          },
        ],
      },
    },
    {
      title: "La velocidad a las 4 horas",
      beats: 4,
      beatMs: 3000,
      tutor: {
        say: ["Volvemos al coche: ¿a qué velocidad iba justo a las 4 h?"],
        doubts: [
          {
            id: "factor",
            label: "¿De dónde sale 0,1x + 118,4?",
            message: "De dividir el numerador entre x − 4.",
            detail: [
              "0,1x² + 118x − 473,6 se anula en x = 4, así que es divisible entre x − 4. Al dividir (por Ruffini) queda 0,1x + 118,4.",
            ],
          },
          {
            id: "hueco",
            label: "¿Qué es el hueco de la gráfica?",
            message: "Es x = 4, donde el cociente no está definido.",
            detail: ["El límite es la altura que tendría que tener ese punto para que la recta no se rompa: 118,8."],
          },
        ],
      },
    },
    {
      title: "Reto: la tangente a x² en x = 3",
      done: result?.ok === true,
      tutor: {
        say: ["Construye la tangente a y = x² en x = 3 girando la recta con el asa H."],
        doubts: [
          {
            id: "cuanto",
            label: "¿Qué pendiente tiene que tener?",
            message: "La derivada de x² en 3.",
            detail: ["Calcula (x² − 9)/(x − 3) = x + 3 para x ≠ 3 y haz x → 3. O fíjate en el dibujo hasta que la recta solo roce la curva."],
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="d1b-02"
      title="Derivada en un punto"
      level="1.º de Bachillerato"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <ApproachSheet
              a={state.a}
              beat={beat}
              onA={(a) => setState((s) => ({ ...s, a }))}
            />
          );
        if (page === 1) return <DefinitionSheet beat={beat} />;
        if (page === 2) return <CarSheet beat={beat} />;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">
              La tangente a y = x² en x = 3
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  La recta pasa siempre por P = (3, 9). Arrastra el asa H hasta
                  que sea la tangente.
                </p>
                <p className="nb-caption">
                  H está una unidad a la derecha de P: lo que sube es la
                  pendiente. Con H seleccionado también sirven ↑ y ↓.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <TangentBuilder
                  label="Reto: tangente a x² en x = 3"
                  f={sq}
                  a={3}
                  slope={state.slope}
                  onSlope={(slope) => setState((s) => ({ ...s, slope, checked: false }))}
                  xMin={-1}
                  xMax={5}
                  yMin={-4}
                  yMax={20}
                  slopeStep={0.5}
                />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

function ApproachSheet({
  a,
  beat,
  onA,
}: {
  a: number;
  beat: number;
  onA: (a: number) => void;
}) {
  const h = useTween(H[beat]!, beat, 900);
  const b = a + h;
  const last = beat === H.length - 1;
  return (
    <>
      <PageHeading eyebrow="Explicar · de la media al instante">
        De la secante a la tangente
      </PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">
            Dejamos P fijo y acercamos Q. En y = x², la pendiente de la secante
            PQ es exactamente 2a + h.
          </p>
          <table className="nb-table">
            <thead>
              <tr>
                <th>h</th>
                <th>pendiente de PQ</th>
              </tr>
            </thead>
            <tbody>
              {H.slice(0, -1).map((value, index) => (
                <Reveal key={index} at={index} beat={beat} as="tr">
                  <td>{es(value)}</td>
                  <td>{es(2 * a + value)}</td>
                </Reveal>
              ))}
              <Reveal at={H.length - 1} beat={beat} as="tr">
                <td>h → 0</td>
                <td>
                  <strong>{es(2 * a)}</strong>
                </td>
              </Reveal>
            </tbody>
          </table>
          <Reveal at={H.length - 1} beat={beat}>
            <Note tone="green">
              Las secantes se acercan a una recta: la tangente en P. Su
              pendiente es la tasa de variación instantánea.
            </Note>
          </Reveal>
        </div>
        <div>
          <CartesianPlane label="La secante PQ gira hacia la tangente al acercar Q a P" xMin={-3} xMax={3} yMin={-2} yMax={8}>
            {(plot) => (
              <>
                <Curve plot={plot} f={sq} />
                {last && <Line plot={plot} through={[a, sq(a)]} slope={2 * a} color={C.tangent} dashed />}
                <Line plot={plot} through={[a, sq(a)]} slope={2 * a + h} color={C.secant} />
                {h > 0.3 && <Increments plot={plot} f={sq} a={a} b={b} labels={["h", "Δy"]} />}
                <circle cx={plot.x(b)} cy={plot.y(sq(b))} r={5} fill={C.point} />
                <Tag plot={plot} x={b} y={sq(b)} text="Q" color={C.point} side={1} />
                <PointOnCurve plot={plot} f={sq} x={a} name="P" color={C.curve} side={-1} min={-2} max={2} onMove={onA} />
              </>
            )}
          </CartesianPlane>
          <p className="nb-caption">
            {last
              ? "Verde discontinua: la tangente en P. Mueve P y todo le sigue."
              : "Naranja: la secante PQ. Pulsa → o ▶ para acercar Q."}
          </p>
        </div>
      </div>
    </>
  );
}

function DefinitionSheet({ beat }: { beat: number }) {
  return (
    <>
      <PageHeading eyebrow="Definir · el límite de las tasas medias">
        La derivada en un punto
      </PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">
            La derivada de f en x = a es el límite, si existe y es finito, de
            las tasas de variación media cuando el intervalo se reduce a cero.
          </p>
          <Reveal at={0} beat={beat}>
            <Formula tex={String.raw`f'(a)=\lim_{x\to a}\frac{f(x)-f(a)}{x-a}`} />
          </Reveal>
          <Reveal at={1} beat={beat}>
            <Formula tex={String.raw`f'(a)=\lim_{h\to 0}\frac{f(a+h)-f(a)}{h}`} />
            <p className="nb-caption">Es la misma con x = a + h: cuando x → a, h → 0.</p>
          </Reveal>
          <Reveal at={2} beat={beat}>
            <p>
              Se escribe f′(a), Df(a) o df/dx (a). Es la <mark>pendiente de la
              tangente</mark> y, si f da la posición en cada instante, la
              <mark> velocidad instantánea</mark>.
            </p>
          </Reveal>
        </div>
        <div>
          <CartesianPlane label="Tasa media en [a, x] y tangente en a" xMin={-0.5} xMax={3} yMin={-1} yMax={7}>
            {(plot) => (
              <>
                <Curve plot={plot} f={sq} />
                <Line plot={plot} through={[1, 1]} slope={beat >= 2 ? 2 : 3.5} color={beat >= 2 ? C.tangent : C.secant} dashed={beat >= 2} />
                {beat < 2 && <Increments plot={plot} f={sq} a={1} b={2.5} labels={beat === 0 ? ["x − a", "f(x) − f(a)"] : ["h", "f(a + h) − f(a)"]} />}
                <circle cx={plot.x(1)} cy={plot.y(1)} r={5.5} fill={C.curve} />
                <Tag plot={plot} x={1} y={1} text="(a, f(a))" color={C.curve} side={-1} />
              </>
            )}
          </CartesianPlane>
        </div>
      </div>
    </>
  );
}

function CarSheet({ beat }: { beat: number }) {
  const rows: [string, string][] = [
    ["[4; 4,1]", "118,81"],
    ["[4; 4,01]", "118,801"],
    ["[4; 4,001]", "118,8001"],
  ];
  return (
    <>
      <PageHeading eyebrow="Ejemplo · velocidad instantánea">
        La velocidad a las 4 horas
      </PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">
            En un tramo del viaje, la distancia es f(x) = 0,1x² + 118x − 146,3
            (km, con x en horas).
          </p>
          <Reveal at={0} beat={beat}>
            <table className="nb-table">
              <thead>
                <tr>
                  <th>intervalo</th>
                  <th>velocidad media (km/h)</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(([i, v]) => (
                  <tr key={i}>
                    <td>{i}</td>
                    <td>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
          <Reveal at={1} beat={beat}>
            <Formula tex={String.raw`\begin{aligned}\frac{f(x)-f(4)}{x-4}&=\frac{0{,}1x^2+118x-473{,}6}{x-4}\\&=0{,}1x+118{,}4\qquad(x\neq4)\end{aligned}`} />
          </Reveal>
          <Reveal at={2} beat={beat}>
            <Formula tex={String.raw`f'(4)=\lim_{x\to4}(0{,}1x+118{,}4)=118{,}8\ \text{km/h}`} />
          </Reveal>
          <Reveal at={3} beat={beat}>
            <Note tone="green">
              A las 4 h iba a 118,8 km/h: por debajo de 120, pero muy cerca.
            </Note>
          </Reveal>
        </div>
        <div>
          <CartesianPlane
            label="Velocidad media en [4, x] como función de x: una recta con un hueco en x = 4"
            xMin={3}
            xMax={5}
            yMin={118.6}
            yMax={119}
            xLabel="x"
            yLabel="v"
          >
            {(plot) =>
              beat >= 1 ? (
                <QuotientHole plot={plot} q={(x) => 0.1 * x + 118.4} a={4} limit={118.8} showLimit={beat >= 2} />
              ) : (
                <>
                  {[4.1, 4.01].map((x) => (
                    <circle key={x} cx={plot.x(x)} cy={plot.y((car(x) - car(4)) / (x - 4))} r={4.5} fill={C.secant} />
                  ))}
                </>
              )
            }
          </CartesianPlane>
          <p className="nb-caption">
            {beat >= 1
              ? "El cociente es la recta naranja salvo en x = 4, donde no está definido. El límite rellena el hueco."
              : "Cada punto es una velocidad media en [4, x]."}
          </p>
        </div>
      </div>
    </>
  );
}

"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, Note, PageHeading, type Plot } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve, Line, PointOnCurve, type Fn } from "../kit";
import { es, Feedback, num } from "./shared";

const UP = C.tangent;
const DOWN = "#c0392b";

const hill = (x: number) => 2 * x - 0.1 * x * x;
const dHill = (x: number) => 2 - 0.2 * x;
const cubic = (x: number) => x ** 3 - 3 * x;
const dCubic = (x: number) => 3 * x * x - 3;
/** Reto: f(x) = x³/3 − x² − 3x, con f′(x) = (x + 1)(x − 3). */
const goal = (x: number) => x ** 3 / 3 - x * x - 3 * x;

type State = { a: number; b: [number, number]; checked: boolean };
const INITIAL: State = { a: 4, b: [0, 1.5], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const b = Array.isArray(s.b) && s.b.length === 2 ? s.b : INITIAL.b;
  return {
    a: num(s.a, 4, 0, 20),
    b: [num(b[0], 0, -3, 5.5), num(b[1], 1.5, -3, 5.5)],
    checked: s.checked === true,
  };
};

/** Reto: las fronteras donde cambia el crecimiento de x³/3 − x² − 3x son −1 y 3. */
export function checkBorders(borders: [number, number]) {
  const [l, r] = [...borders].sort((p, q) => p - q) as [number, number];
  if (Math.abs(l + 1) < 1e-6 && Math.abs(r - 3) < 1e-6)
    return {
      ok: true,
      message: "Conseguido: f′(x) = x² − 2x − 3 = (x + 1)(x − 3). Crece en (−∞, −1), decrece en (−1, 3) y crece en (3, +∞).",
    };
  if (Math.abs(l - r) < 1e-6)
    return { ok: false, message: "Las dos fronteras están en el mismo sitio. Hay dos cambios: separa una de otra." };
  const wrong = Math.abs(l + 1) < 1e-6 || Math.abs(l - 3) < 1e-6 ? r : l;
  return {
    ok: false,
    message: `En x = ${es(wrong)} la derivada vale ${es(wrong * wrong - 2 * wrong - 3, 2)}, no 0: ahí la función no cambia de crecer a decrecer.`,
  };
}

/** Tramo de una curva entre dos abscisas, con un color. */
function Piece({ plot, f, from, to, color }: { plot: Plot; f: Fn; from: number; to: number; color: string }) {
  return <Curve plot={plot} f={(x) => (x < from || x > to ? NaN : f(x))} color={color} width={4} />;
}

export default function L13Crecimiento() {
  const [state, setState] = useNotebookState("d1b-13", INITIAL, validate);
  const result = state.checked ? checkBorders(state.b) : null;

  const pages: NotebookPage[] = [
    {
      title: "El signo de la derivada",
      beats: 3,
      tutor: {
        say: ["Si la tangente sube, la función sube. Si baja, baja. Mueve P por la colina."],
        doubts: [
          {
            id: "por-que",
            label: "¿Por qué f′ > 0 implica que crece?",
            message: "Porque el cociente incremental es positivo cerca del punto.",
            detail: ["Si (f(a + h) − f(a))/h > 0 con h > 0, entonces f(a + h) > f(a): al avanzar, f sube."],
          },
        ],
      },
    },
    {
      title: "Crecimiento por intervalos",
      beats: 3,
      tutor: {
        say: ["La derivada solo puede cambiar de signo donde se anula (o donde no existe)."],
        doubts: [
          {
            id: "metodo",
            label: "¿Cuál es el método?",
            message: "Resolver f′(x) = 0 y mirar el signo de f′ en cada intervalo.",
            detail: ["Basta probar un punto de cada intervalo: el signo no cambia dentro."],
          },
        ],
      },
    },
    {
      title: "Funciones siempre crecientes",
      beats: 3,
      tutor: {
        say: ["A veces f′ nunca se anula. Entonces la función no cambia nunca de comportamiento."],
        doubts: [
          {
            id: "cuadrado",
            label: "¿Por qué 3x² + 3 es siempre positivo?",
            message: "Porque 3x² ≥ 0, y al sumar 3 queda al menos 3.",
          },
        ],
      },
    },
    {
      title: "Reto: dónde cambia el crecimiento",
      done: result?.ok === true,
      tutor: {
        say: ["Coloca las dos fronteras. La curva se pinta según lo que propones: verde sube, rojo baja."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "f′(x) = x² − 2x − 3. ¿Dónde se anula?",
            detail: ["Busca dos números que sumen 2 y multipliquen −3."],
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="d1b-13"
      title="Crecimiento y decrecimiento"
      level="1.º de Bachillerato"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const a = state.a,
            m = dHill(a);
          const tone = Math.abs(m) < 1e-9 ? C.point : m > 0 ? UP : DOWN;
          return (
            <>
              <PageHeading eyebrow="Explicar · subir o bajar">El signo de la derivada</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">
                    f(x) = 2x − 0,1x², con f′(x) = 2 − 0,2x. Mueve P.
                  </p>
                  <p>
                    f′({es(a)}) = {es(m, 2)}:{" "}
                    <strong style={{ color: tone }}>
                      {m > 1e-9 ? "f crece" : m < -1e-9 ? "f decrece" : "tangente horizontal"}
                    </strong>
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Formula tex={String.raw`\begin{aligned}f'(a)>0\ &\Rightarrow\ f\ \text{creciente en}\ a\\f'(a)<0\ &\Rightarrow\ f\ \text{decreciente en}\ a\end{aligned}`} />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="purple">Si f′(a) = 0 la tangente es horizontal y hay que estudiar más: aquí es la cima, en x = 10.</Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="La colina 2x − 0,1x² con la tangente en P" xMin={-1} xMax={21} yMin={-2} yMax={13}>
                    {(plot) => (
                      <>
                        <Curve plot={plot} f={(x) => (x < 0 || x > 20 ? NaN : hill(x))} />
                        <Line plot={plot} through={[a, hill(a)]} slope={m} color={tone} dashed width={3} />
                        <PointOnCurve plot={plot} f={hill} x={a} name="P" color={C.curve} side={-1} min={0} max={20} step={0.5} onMove={(a) => setState((s) => ({ ...s, a }))} />
                      </>
                    )}
                  </CartesianPlane>
                  <p className="nb-caption">Verde: la tangente sube. Rojo: baja. Morado: horizontal.</p>
                </div>
              </div>
            </>
          );
        }
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Método · el signo de f′ por intervalos">Crecimiento de x³ − 3x</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex={String.raw`f'(x)=3x^2-3=3\,(x-1)(x+1)`} />
                    <p className="nb-caption">Se anula en x = −1 y en x = 1.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <table className="nb-table">
                      <thead>
                        <tr>
                          <th>Intervalo</th>
                          <th>Prueba</th>
                          <th>f′</th>
                          <th>f</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>(−∞, −1)</td>
                          <td>f′(−2) = 9</td>
                          <td>+</td>
                          <td style={{ color: UP }}>crece</td>
                        </tr>
                        <tr>
                          <td>(−1, 1)</td>
                          <td>f′(0) = −3</td>
                          <td>−</td>
                          <td style={{ color: DOWN }}>decrece</td>
                        </tr>
                        <tr>
                          <td>(1, +∞)</td>
                          <td>f′(2) = 9</td>
                          <td>+</td>
                          <td style={{ color: UP }}>crece</td>
                        </tr>
                      </tbody>
                    </table>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Donde la curva naranja (f′) está sobre el eje, la azul sube.</Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="x³ − 3x coloreada según el signo de su derivada" xMin={-2.6} xMax={2.6} yMin={-4.5} yMax={7}>
                    {(plot) => (
                      <>
                        <Curve plot={plot} f={dCubic} color={C.derivative} width={2} dashed />
                        {beat >= 1 ? (
                          <>
                            <Piece plot={plot} f={cubic} from={-3} to={-1} color={UP} />
                            <Piece plot={plot} f={cubic} from={-1} to={1} color={DOWN} />
                            <Piece plot={plot} f={cubic} from={1} to={3} color={UP} />
                          </>
                        ) : (
                          <Curve plot={plot} f={cubic} />
                        )}
                        {[-1, 1].map((z) => (
                          <circle key={z} cx={plot.x(z)} cy={plot.y(0)} r={5} fill={C.derivative} />
                        ))}
                        <text x={plot.left + 8} y={plot.top + 16} fill={C.derivative} fontSize={14}>f′(x) = 3x² − 3</text>
                      </>
                    )}
                  </CartesianPlane>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Aplicar · dos casos">Siempre creciente, y una parábola</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">f(x) = x³ + 3x</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex={String.raw`f'(x)=3x^2+3\ \geq\ 3>0`} />
                    <Note tone="green">Creciente en todo ℝ: no tiene ni máximos ni mínimos.</Note>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p className="nb-lead">g(x) = x² − 4x + 3</p>
                    <Formula tex={String.raw`g'(x)=2x-4`} />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      g′(0) = −4 y g′(1) = −2: decrece. g′(2) = 0: el vértice.
                      g′(3) = 2 y g′(5) = 6: crece.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="x³ + 3x y x² − 4x + 3" xMin={-1.5} xMax={5.5} yMin={-2} yMax={9}>
                    {(plot) => (
                      <>
                        <Curve plot={plot} f={(x) => x ** 3 + 3 * x} color={UP} />
                        {beat >= 1 && (
                          <>
                            <Piece plot={plot} f={(x) => x * x - 4 * x + 3} from={-2} to={2} color={DOWN} />
                            <Piece plot={plot} f={(x) => x * x - 4 * x + 3} from={2} to={6} color={UP} />
                          </>
                        )}
                        {beat >= 2 && <circle cx={plot.x(2)} cy={plot.y(-1)} r={5.5} fill={C.point} />}
                        <text x={plot.left + 8} y={plot.top + 16} fill={UP} fontSize={14}>x³ + 3x</text>
                        {beat >= 1 && <text x={plot.left + 8} y={plot.top + 34} fill={C.ink} fontSize={14}>x² − 4x + 3</text>}
                      </>
                    )}
                  </CartesianPlane>
                </div>
              </div>
            </>
          );
        const [l, r] = [...state.b].sort((p, q) => p - q) as [number, number];
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">
              Dónde cambia el crecimiento
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  f(x) = x³/3 − x² − 3x. Arrastra las dos fronteras moradas por
                  el eje x hasta donde la función pasa de crecer a decrecer, y
                  al revés.
                </p>
                <p className="nb-caption">
                  La curva se pinta con tu propuesta: verde, crece; rojo,
                  decrece. Las fronteras se mueven de 0,5 en 0,5.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane label="Reto: fronteras del crecimiento de x³/3 − x² − 3x" xMin={-3} xMax={5.5} yMin={-11} yMax={9}>
                  {(plot) => (
                    <>
                      <Piece plot={plot} f={goal} from={-4} to={l} color={UP} />
                      <Piece plot={plot} f={goal} from={l} to={r} color={DOWN} />
                      <Piece plot={plot} f={goal} from={r} to={6} color={UP} />
                      {state.b.map((bx, i) => (
                        <g key={i}>
                          <line x1={plot.x(bx)} x2={plot.x(bx)} y1={plot.top} y2={plot.bottom} stroke={C.point} strokeDasharray="5 5" />
                          <DraggablePoint
                            x={plot.x(bx)}
                            y={plot.y(0)}
                            label={`Frontera ${i + 1}`}
                            color={C.point}
                            step={Math.abs(plot.x(0.5) - plot.x(0))}
                            onMove={(px) => {
                              const value = num(Math.round(plot.unx(px) / 0.5) * 0.5, 0, -3, 5.5);
                              setState((s) => {
                                const b: [number, number] = [...s.b];
                                b[i] = value;
                                return { ...s, b, checked: false };
                              });
                            }}
                          />
                        </g>
                      ))}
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

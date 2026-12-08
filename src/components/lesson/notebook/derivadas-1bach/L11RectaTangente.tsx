"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve, Line, PointOnCurve } from "../kit";
import { es, Feedback, num, texLine, tx } from "./shared";

const cubic = (x: number) => x ** 3 - 3 * x;
const dCubic = (x: number) => 3 * x * x - 3;
const hill = (x: number) => 0.05 * x - 0.01 * x * x;

type State = { a: number; m: number; p: number; checked: boolean };
const INITIAL: State = { a: 1.5, m: 1, p: 0.5, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    a: num(s.a, 1.5, -2.2, 2.2),
    m: num(s.m, 1, 0, 5),
    p: num(s.p, 0.5, -2.5, 2.5),
    checked: s.checked === true,
  };
};

/** Reto: la tangente a x³ − 3x en P debe ser paralela a y = 9x (P en x = 2 o x = −2). */
export function checkParallel(p: number) {
  const slope = dCubic(p);
  if (Math.abs(slope - 9) < 1e-6)
    return {
      ok: true,
      message: `Conseguido: en x = ${es(p)} la pendiente es 3 · ${es(p * p)} − 3 = 9. La tangente es ${p > 0 ? "y = 9x − 16" : "y = 9x + 16"}. En x = ${es(-p)} hay otra.`,
    };
  return {
    ok: false,
    message:
      slope < 9
        ? `Aquí la tangente tiene pendiente ${es(slope, 2)}: es menos empinada que la recta gris. Aleja P del centro.`
        : `Aquí la tangente tiene pendiente ${es(slope, 2)}: es más empinada que la recta gris. Acerca P al centro.`,
  };
}

export default function L11RectaTangente() {
  const [state, setState] = useNotebookState("d1b-11", INITIAL, validate);
  const result = state.checked ? checkParallel(state.p) : null;

  const pages: NotebookPage[] = [
    {
      title: "La ecuación de la tangente",
      beats: 3,
      tutor: {
        say: ["Para escribir una recta basta un punto y una pendiente. La derivada nos da la pendiente."],
        doubts: [
          {
            id: "punto-pendiente",
            label: "¿De dónde sale la fórmula?",
            message: "Es la ecuación punto-pendiente: y − y₀ = m(x − x₀).",
            detail: ["El punto es (a, f(a)) y la pendiente es m = f′(a). Despejando y: y = f(a) + f′(a)(x − a)."],
          },
        ],
      },
    },
    {
      title: "Dos tangentes calculadas",
      beats: 4,
      beatMs: 3200,
      tutor: {
        say: ["Siempre los mismos tres pasos: f(a), f′(a) y sustituir."],
        doubts: [
          {
            id: "n",
            label: "¿Cómo paso a la forma y = mx + n?",
            message: "Quita el paréntesis y agrupa los números.",
            detail: ["35 + 33(x − 2) = 35 + 33x − 66 = 33x − 31."],
          },
        ],
      },
    },
    {
      title: "Tangente horizontal",
      beats: 3,
      tutor: {
        say: ["Una recta horizontal tiene pendiente 0. ¿Dónde pasa eso en el perfil de una montaña?"],
        doubts: [
          {
            id: "cima",
            label: "¿Tangente horizontal es siempre una cima?",
            message: "No siempre. Lo verás en la lección de máximos y mínimos.",
            detail: ["En x³ la tangente en 0 es horizontal y no hay cima: la curva sigue subiendo."],
          },
        ],
      },
    },
    {
      title: "Reto: una tangente paralela",
      done: result?.ok === true,
      tutor: {
        say: ["Dos rectas son paralelas si tienen la misma pendiente."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Busca dónde f′(x) = 9.",
            detail: ["f′(x) = 3x² − 3 = 9 da x² = 4."],
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="d1b-11"
      title="La recta tangente"
      level="1.º de Bachillerato"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const a = state.a,
            fa = cubic(a),
            m = dCubic(a);
          return (
            <>
              <PageHeading eyebrow="Explicar · un punto y una pendiente">
                La ecuación de la recta tangente
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">
                    Mueve P por y = x³ − 3x. La tangente queda fijada por dos
                    datos.
                  </p>
                  <Reveal at={0} beat={beat}>
                    <p>
                      El punto: P = ({es(a, 2)}; {es(fa, 3)}).
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La pendiente: f′({es(a, 2)}) = {es(m, 2)}.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex={String.raw`y=f(a)+f'(a)\,(x-a)`} />
                    <Formula tex={texLine(m, fa - m * a)} />
                    <p className="nb-caption">La tangente en este P, ya simplificada.</p>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="x³ − 3x con su tangente en P" xMin={-2.6} xMax={2.6} yMin={-5} yMax={5}>
                    {(plot) => (
                      <>
                        <Curve plot={plot} f={cubic} />
                        <Line plot={plot} through={[a, fa]} slope={m} color={C.tangent} dashed />
                        {beat >= 1 && (
                          <>
                            <path
                              d={`M ${plot.x(a)} ${plot.y(fa)} H ${plot.x(a + 0.5)} V ${plot.y(fa + 0.5 * m)}`}
                              fill="none"
                              stroke={C.tangent}
                              strokeWidth={2}
                            />
                            <text x={plot.left + 8} y={plot.top + 16} fill={C.tangent} fontSize={15}>{`m = ${es(m, 2)}`}</text>
                          </>
                        )}
                        <PointOnCurve plot={plot} f={cubic} x={a} name="P" color={C.curve} side={-1} min={-2.2} max={2.2} step={0.1} onMove={(a) => setState((s) => ({ ...s, a }))} />
                      </>
                    )}
                  </CartesianPlane>
                  <p className="nb-caption">Verde: la tangente y su triángulo de pendiente.</p>
                </div>
              </div>
            </>
          );
        }
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Ejemplos · tres pasos">Dos tangentes calculadas</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">y = x³ + 3x en x = 1</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex={String.raw`f(1)=4\qquad f'(x)=3x^2+3,\ f'(1)=6`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex={String.raw`y=4+6\,(x-1)=6x-2`} />
                  </Reveal>
                </div>
                <div>
                  <p className="nb-lead">y = 7x² + 5x − 3 en x = 2</p>
                  <Reveal at={2} beat={beat}>
                    <Formula tex={String.raw`f(2)=35\qquad f'(x)=14x+5,\ f'(2)=33`} />
                  </Reveal>
                  <Reveal at={3} beat={beat}>
                    <Formula tex={String.raw`y=35+33\,(x-2)=33x-31`} />
                    <Note tone="green">La pendiente es 33 y la recta corta el eje y en −31.</Note>
                  </Reveal>
                </div>
              </div>
            </>
          );
        if (page === 2) {
          const mm = state.m,
            slope = 0.05 - 0.02 * mm;
          return (
            <>
              <PageHeading eyebrow="Aplicar · el perfil de una montaña">Tangente horizontal</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">
                    Un perfil de montaña es y = 0,05x − 0,01x² (en km). Mueve
                    el excursionista E.
                  </p>
                  <Formula tex={String.raw`y'=0{,}05-0{,}02x=${tx(slope, 3)}`} />
                  <Reveal at={1} beat={beat}>
                    <p>En x = 1 la pendiente es 0,03: sube 3 m por cada 100 m que avanza.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex={String.raw`f'(a)=0\iff\text{tangente horizontal}`} />
                    <Note tone="green">Aquí ocurre en x = 2,5: la cima.</Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Perfil de la montaña con la tangente en E" xMin={-0.3} xMax={5.3} yMin={-0.02} yMax={0.09}>
                    {(plot) => (
                      <>
                        <Curve plot={plot} f={(x) => (x < 0 || x > 5 ? NaN : hill(x))} />
                        <Line plot={plot} through={[mm, hill(mm)]} slope={slope} color={Math.abs(slope) < 1e-9 ? C.point : C.tangent} dashed />
                        <PointOnCurve plot={plot} f={hill} x={mm} name="E" color={C.curve} side={-1} min={0} max={5} step={0.25} onMove={(m) => setState((s) => ({ ...s, m }))} />
                      </>
                    )}
                  </CartesianPlane>
                  <p className="nb-caption">Los ejes no tienen la misma escala: la montaña está muy exagerada.</p>
                </div>
              </div>
            </>
          );
        }
        const p = state.p,
          fp = cubic(p);
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">
              Una tangente paralela a y = 9x
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Arrastra P por y = x³ − 3x hasta que su tangente sea paralela
                  a la recta gris, y = 9x.
                </p>
                <p className="nb-caption">P se mueve de 0,1 en 0,1.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane label="Reto: tangente a x³ − 3x paralela a y = 9x" xMin={-3} xMax={3} yMin={-8} yMax={8}>
                  {(plot) => (
                    <>
                      <Curve plot={plot} f={(x) => 9 * x} color={C.muted} width={2} dashed />
                      <Curve plot={plot} f={cubic} />
                      <Line plot={plot} through={[p, fp]} slope={dCubic(p)} color={C.point} />
                      <PointOnCurve plot={plot} f={cubic} x={p} name="P" color={C.curve} side={-1} min={-2.5} max={2.5} step={0.1} onMove={(p) => setState((s) => ({ ...s, p, checked: false }))} />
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

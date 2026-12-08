"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { useTween } from "../tween";
import { C, Curve } from "../kit";
import { checkTangent, Feedback, num, TangentBuilder } from "./shared";

const fifth = (x: number) => (2 * x + 1) ** 5;

type State = { slope: number; checked: boolean };
const INITIAL: State = { slope: 2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { slope: num(s.slope, 2, -10, 30), checked: s.checked === true };
};

export default function L07ReglaCadena() {
  const [state, setState] = useNotebookState("d1b-07", INITIAL, validate);
  const result = state.checked ? checkTangent(state.slope, 10, 0.01) : null;

  const pages: NotebookPage[] = [
    {
      title: "Cambios encadenados",
      beats: 4,
      beatMs: 3000,
      tutor: {
        say: ["Si u depende de x e y depende de u, los ritmos de cambio se multiplican."],
        doubts: [
          {
            id: "multiplica",
            label: "¿Por qué se multiplican y no se suman?",
            message: "Porque cada paso amplía lo que ya venía ampliado.",
            detail: ["Si u cambia el doble que x y y cambia seis veces lo que u, y cambia 2 · 6 = 12 veces lo que x."],
          },
        ],
      },
    },
    {
      title: "Ejemplos: de fuera hacia dentro",
      beats: 4,
      beatMs: 3200,
      tutor: {
        say: ["Primero la función de fuera, sin tocar lo de dentro; después, por la derivada de lo de dentro."],
        doubts: [
          {
            id: "sen",
            label: "¿Por qué sen(x²) y (sen x)² dan distinto?",
            message: "Porque el orden de la composición es distinto.",
            detail: [
              "En sen(x²) lo de fuera es el seno: cos(x²) · 2x. En (sen x)² lo de fuera es el cuadrado: 2 sen x · cos x.",
            ],
          },
        ],
      },
    },
    {
      title: "Con valores de una tabla",
      beats: 3,
      tutor: {
        say: ["A veces no tienes las fórmulas, solo valores. La regla funciona igual."],
      },
    },
    {
      title: "Reto: la tangente a (2x + 1)⁵",
      done: result?.ok === true,
      tutor: {
        say: ["Construye la tangente a y = (2x + 1)⁵ en x = 0."],
        doubts: [
          {
            id: "cuanto",
            label: "¿Qué pendiente busco?",
            message: "y′(0), con la regla de la cadena.",
            detail: ["y′ = 5(2x + 1)⁴ · 2. En x = 0: 5 · 1 · 2 = 10."],
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="d1b-07"
      title="La regla de la cadena"
      level="1.º de Bachillerato"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) return <ChainSheet beat={beat} />;
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Ejemplos · de fuera hacia dentro">
                Derivar una función compuesta
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">y = (x³ + 3)²</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex={String.raw`y'=2\,(x^3+3)\cdot3x^2=6x^5+18x^2`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex={String.raw`\begin{aligned}(x^3+3)^2&=x^6+6x^3+9\\ y'&=6x^5+18x^2\end{aligned}`} />
                    <p className="nb-caption">Comprobación desarrollando el cuadrado.</p>
                  </Reveal>
                  <Reveal at={3} beat={beat}>
                    <Formula tex={String.raw`(e^{2x})'=e^{2x}\cdot2=2e^{2x}`} />
                  </Reveal>
                </div>
                <div>
                  <Reveal at={2} beat={beat}>
                    <Formula tex={String.raw`\big(\sin(x^2)\big)'=\cos(x^2)\cdot2x`} />
                    <Formula tex={String.raw`\big((\sin x)^2\big)'=2\sin x\cdot\cos x`} />
                  </Reveal>
                  <CartesianPlane label="sen(x²) y (sen x)²: dos funciones distintas" xMin={-3} xMax={3} yMin={-1.4} yMax={1.6}>
                    {(plot) => (
                      <>
                        {beat >= 2 && (
                          <>
                            <Curve plot={plot} f={(x) => Math.sin(x * x)} />
                            <Curve plot={plot} f={(x) => Math.sin(x) ** 2} color={C.secant} />
                            <text x={plot.left + 8} y={plot.top + 16} fill={C.curve} fontSize={14}>sen(x²)</text>
                            <text x={plot.left + 8} y={plot.top + 34} fill={C.secant} fontSize={14}>(sen x)²</text>
                          </>
                        )}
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
              <PageHeading eyebrow="Aplicar · sin fórmulas">Con valores de una tabla</PageHeading>
              <div className="nb-columns">
                <div>
                  <table className="nb-table">
                    <thead>
                      <tr>
                        <th>x</th>
                        <th>g(x)</th>
                        <th>g′(x)</th>
                        <th>f′(x)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>1</td>
                        <td>2</td>
                        <td>3</td>
                        <td>4</td>
                      </tr>
                      <tr>
                        <td>2</td>
                        <td>5</td>
                        <td>−1</td>
                        <td>−2</td>
                      </tr>
                    </tbody>
                  </table>
                  <p>Queremos (f ∘ g)′(1).</p>
                </div>
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex={String.raw`(f\circ g)'(1)=f'\big(g(1)\big)\cdot g'(1)`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex={String.raw`=f'(2)\cdot g'(1)=(-2)\cdot3=-6`} />
                    <p className="nb-caption">f′ se evalúa en g(1) = 2, no en 1.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">El error típico es usar f′(1) = 4: daría 12.</Note>
                  </Reveal>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">
              La tangente a y = (2x + 1)⁵ en x = 0
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  La recta pasa por P = (0, 1). Arrastra el asa H, que está a
                  0,25 de P, hasta que sea la tangente.
                </p>
                <p className="nb-caption">La pendiente cambia de 0,5 en 0,5.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <TangentBuilder
                  label="Reto: tangente a (2x + 1)⁵ en x = 0"
                  f={fifth}
                  a={0}
                  slope={state.slope}
                  onSlope={(slope) => setState({ slope, checked: false })}
                  xMin={-0.8}
                  xMax={0.5}
                  yMin={-2}
                  yMax={8}
                  slopeStep={0.5}
                  slopeRange={[-10, 30]}
                  run={0.25}
                />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

const DX = 0.1;

/** Tres rectas numéricas a la misma escala: un tramo en x se estira al pasar a u y a y. */
function ChainSheet({ beat }: { beat: number }) {
  const grow = useTween(beat, beat, 900);
  const S = 140; // píxeles por unidad, igual en las tres rectas
  const lines = [
    { name: "x", value: 1, length: DX, color: C.curve, label: "Δx = 0,1" },
    { name: "u = 2x + 1", value: 3, length: 2 * DX, color: C.tangent, label: "Δu ≈ 2 · Δx" },
    { name: "y = u²", value: 9, length: 6 * 2 * DX, color: C.secant, label: "Δy ≈ 6 · Δu" },
  ];
  return (
    <>
      <PageHeading eyebrow="Explicar · ritmos que se multiplican">
        Cambios encadenados
      </PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">
            y = (2x + 1)² se calcula en dos pasos: u = 2x + 1 y después y = u².
            Miramos qué pasa cerca de x = 1.
          </p>
          <Reveal at={1} beat={beat}>
            <p>u cambia 2 veces más que x: u′ = 2.</p>
          </Reveal>
          <Reveal at={2} beat={beat}>
            <p>y cambia 2u = 6 veces más que u: en u = 3, (u²)′ = 6.</p>
          </Reveal>
          <Reveal at={3} beat={beat}>
            <Formula tex={String.raw`(f\circ g)'(x)=f'\big(g(x)\big)\cdot g'(x)`} />
            <Formula tex={String.raw`\frac{dy}{dx}=\frac{dy}{du}\cdot\frac{du}{dx}=6\cdot2=12`} />
          </Reveal>
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 300" role="img" aria-label="Tres rectas numéricas: un tramo de x se estira dos veces en u y doce veces en y">
            {lines.map((line, i) => {
              const y = 60 + i * 90;
              const shown = Math.max(0, Math.min(1, grow - i + 1));
              return (
                <g key={line.name} opacity={i <= beat ? 1 : 0.25}>
                  <line x1={30} x2={460} y1={y} y2={y} stroke={C.muted} strokeWidth={1.5} />
                  {[-1, 0, 1].map((k) => (
                    <g key={k}>
                      <line x1={130 + k * S} x2={130 + k * S} y1={y - 5} y2={y + 5} stroke={C.muted} />
                      <text x={130 + k * S} y={y + 22} textAnchor="middle" fontSize={13} fill={C.muted}>
                        {(line.value + k).toLocaleString("es-ES")}
                      </text>
                    </g>
                  ))}
                  <rect x={130} y={y - 7} width={line.length * S * shown} height={14} fill={line.color} opacity={0.8} rx={3} />
                  <text x={34} y={y - 14} fontSize={15} fill={line.color}>
                    {line.name}
                  </text>
                  {shown > 0.9 && (
                    <text x={136 + line.length * S} y={y - 12} fontSize={14} fill={line.color}>
                      {line.label}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
          <p className="nb-caption">Las tres rectas tienen la misma escala: compara las longitudes.</p>
        </div>
      </div>
    </>
  );
}

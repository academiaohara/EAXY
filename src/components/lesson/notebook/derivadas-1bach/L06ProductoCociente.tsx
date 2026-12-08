"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { useTween } from "../tween";
import { C } from "../kit";
import { checkTangent, Feedback, num, TangentBuilder } from "./shared";

/** Lados del rectángulo: f(x) = x + 1 (base) y g(x) = 0,5x + 1 (altura), con x = 2. */
const X0 = 2;
const fb = (x: number) => x + 1;
const gb = (x: number) => 0.5 * x + 1;
const STEPS_H = [0, 0.9, 0.9, 0.15];
const quotient = (x: number) => (x <= -0.9 ? NaN : x / (x + 1));

type State = { slope: number; checked: boolean };
const INITIAL: State = { slope: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { slope: num(s.slope, 1, -3, 3), checked: s.checked === true };
};

export default function L06ProductoCociente() {
  const [state, setState] = useNotebookState("d1b-06", INITIAL, validate);
  const result = state.checked ? checkTangent(state.slope, 0.25, 0.01) : null;

  const pages: NotebookPage[] = [
    {
      title: "El producto, como un rectángulo",
      beats: 4,
      beatMs: 3000,
      tutor: {
        say: ["Un producto es el área de un rectángulo. Mira qué pasa cuando crecen sus lados."],
        doubts: [
          {
            id: "error",
            label: "¿Por qué no es f′ · g′?",
            message: "Porque el rectángulo crece por dos lados a la vez.",
            detail: [
              "Prueba con x · x = x²: si fuera f′ · g′ saldría 1 · 1 = 1, pero (x²)′ = 2x. Las dos franjas, x · 1 y 1 · x, suman 2x.",
            ],
          },
          {
            id: "esquina",
            label: "¿Qué pasa con el cuadradito de la esquina?",
            message: "Mide Δf · Δg y al dividir entre h todavía lleva un factor pequeño.",
            detail: ["Δf · Δg / h = (Δf / h) · Δg, y Δg → 0. Por eso no aparece en la regla."],
          },
        ],
      },
    },
    {
      title: "El cociente, a partir del producto",
      beats: 3,
      tutor: {
        say: ["La regla del cociente no hay que memorizarla a ciegas: sale de la del producto."],
        doubts: [
          {
            id: "orden",
            label: "¿Importa el orden del numerador?",
            message: "Sí: f′g − fg′. Al revés cambia el signo.",
            detail: ["Un truco: empieza siempre derivando el de arriba."],
          },
        ],
      },
    },
    {
      title: "Dos ejemplos resueltos",
      beats: 4,
      beatMs: 3200,
      tutor: {
        say: ["Un producto y un cociente, paso a paso."],
        doubts: [
          {
            id: "multiplicar",
            label: "¿Y si multiplico primero?",
            message: "Sale lo mismo; a veces es más corto y a veces no.",
            detail: ["(4x + 2)(3x⁷ + 2) = 12x⁸ + 6x⁷ + 8x + 4, cuya derivada es 96x⁷ + 42x⁶ + 8, igual que con la regla."],
          },
        ],
      },
    },
    {
      title: "Reto: la tangente a x/(x + 1)",
      done: result?.ok === true,
      tutor: {
        say: ["Construye la tangente a h(x) = x/(x + 1) en x = 1."],
        doubts: [
          {
            id: "cuanto",
            label: "¿Qué pendiente busco?",
            message: "h′(1), con la regla del cociente.",
            detail: ["h′(x) = (1 · (x + 1) − x · 1)/(x + 1)² = 1/(x + 1)². En x = 1 vale 1/4."],
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="d1b-06"
      title="Derivada de un producto y de un cociente"
      level="1.º de Bachillerato"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) return <AreaSheet beat={beat} />;
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Deducir · sin memorizar">
                El cociente, a partir del producto
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Llamamos q = f/g. Entonces f = q · g.</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex={String.raw`f'=q'\,g+q\,g'`} />
                    <p className="nb-caption">Derivamos f = q · g con la regla del producto.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex={String.raw`q'=\frac{f'-q\,g'}{g}=\frac{f'-\frac{f}{g}g'}{g}`} />
                    <p className="nb-caption">Despejamos q′ y sustituimos q = f/g.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex={String.raw`\left(\frac{f}{g}\right)'=\frac{f'\,g-f\,g'}{g^2}`} />
                    <Note tone="green">Multiplicando arriba y abajo por g. Necesita g ≠ 0.</Note>
                  </Reveal>
                </div>
                <div>
                  <Formula tex={String.raw`(f\cdot g)'=f'\,g+f\,g'`} />
                  <Note tone="purple">
                    Las dos reglas en una línea: el producto suma las dos
                    franjas; el cociente las resta y divide entre g².
                  </Note>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Ejemplos · paso a paso">Dos ejemplos resueltos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">f(x) = (4x + 2)(3x⁷ + 2)</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex={String.raw`f'=4\,(3x^7+2)+(4x+2)\cdot21x^6`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex={String.raw`\begin{aligned}&=12x^7+8+84x^7+42x^6\\&=96x^7+42x^6+8\end{aligned}`} />
                  </Reveal>
                </div>
                <div>
                  <p className="nb-lead">h(x) = (3x + 1)/(2x)</p>
                  <Reveal at={2} beat={beat}>
                    <Formula tex={String.raw`h'=\frac{3\cdot2x-(3x+1)\cdot2}{(2x)^2}`} />
                  </Reveal>
                  <Reveal at={3} beat={beat}>
                    <Formula tex={String.raw`=\frac{-2}{4x^2}=-\frac{1}{2x^2}`} />
                    <Note tone="green">Siempre negativa: h decrece en cada uno de sus dos tramos.</Note>
                  </Reveal>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">
              La tangente a h(x) = x/(x + 1) en x = 1
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  La recta pasa por P = (1, ½). Arrastra el asa H hasta que sea
                  la tangente.
                </p>
                <p className="nb-caption">H se mueve de 0,05 en 0,05. Con H seleccionado sirven ↑ y ↓.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <TangentBuilder
                  label="Reto: tangente a x/(x + 1) en x = 1"
                  f={quotient}
                  a={1}
                  slope={state.slope}
                  onSlope={(slope) => setState({ slope, checked: false })}
                  xMin={-0.5}
                  xMax={3.5}
                  yMin={-0.5}
                  yMax={1.6}
                  slopeStep={0.05}
                  slopeRange={[-3, 3]}
                />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

function AreaSheet({ beat }: { beat: number }) {
  const h = useTween(STEPS_H[beat]!, beat, 1000);
  const f = fb(X0),
    g = gb(X0);
  const df = fb(X0 + h) - f,
    dg = gb(X0 + h) - g;
  const S = 46; // píxeles por unidad
  const ox = 40,
    oy = 250;
  return (
    <>
      <PageHeading eyebrow="Explicar · un área que crece">
        La derivada de un producto
      </PageHeading>
      <div className="nb-columns">
        <div>
          <Reveal at={0} beat={beat}>
            <p className="nb-lead">
              f · g es el área de un rectángulo de base f y altura g.
            </p>
          </Reveal>
          <Reveal at={1} beat={beat}>
            <Formula tex={String.raw`\Delta(fg)=\underbrace{\Delta f\cdot g}_{\text{azul}}+\underbrace{f\cdot\Delta g}_{\text{verde}}+\underbrace{\Delta f\,\Delta g}_{\text{esquina}}`} />
            <p className="nb-caption">Al pasar de x a x + h crecen los dos lados.</p>
          </Reveal>
          <Reveal at={2} beat={beat}>
            <Formula tex={String.raw`\frac{\Delta(fg)}{h}=\frac{\Delta f}{h}\,g+f\,\frac{\Delta g}{h}+\frac{\Delta f}{h}\,\Delta g`} />
          </Reveal>
          <Reveal at={3} beat={beat}>
            <Formula tex={String.raw`(f\cdot g)'=f'\,g+f\,g'`} />
            <Note tone="green">
              Con h → 0 la esquina desaparece. Ojo: no es f′ · g′.
            </Note>
          </Reveal>
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 300" role="img" aria-label="Rectángulo de lados f y g que crece en dos franjas y una esquina">
            <rect x={ox} y={oy - g * S} width={f * S} height={g * S} fill="#1d5bbf14" stroke={C.curve} strokeWidth={2} />
            {h > 0.01 && (
              <>
                <rect x={ox + f * S} y={oy - g * S} width={df * S} height={g * S} fill="#1d5bbf38" stroke={C.curve} />
                <rect x={ox} y={oy - (g + dg) * S} width={f * S} height={dg * S} fill="#167a3f38" stroke={C.tangent} />
                <rect x={ox + f * S} y={oy - (g + dg) * S} width={df * S} height={dg * S} fill="#b4530955" stroke={C.secant} />
              </>
            )}
            <text x={ox + (f * S) / 2} y={oy + 22} textAnchor="middle" fill={C.curve} fontSize={16}>
              f(x)
            </text>
            <text x={ox - 10} y={oy - (g * S) / 2} textAnchor="end" fill={C.curve} fontSize={16}>
              g(x)
            </text>
            <text x={ox + (f * S) / 2} y={oy - (g * S) / 2 + 6} textAnchor="middle" fill={C.ink} fontSize={18}>
              f · g
            </text>
            {h > 0.3 && (
              <>
                <text x={ox + f * S + (df * S) / 2} y={oy + 22} textAnchor="middle" fill={C.curve} fontSize={15}>
                  Δf
                </text>
                <text x={ox + f * S + df * S + 8} y={oy - (g + dg / 2) * S + 5} fill={C.tangent} fontSize={15}>
                  Δg
                </text>
              </>
            )}
          </svg>
          <p className="nb-caption">
            Azul: Δf · g. Verde: f · Δg. Naranja: la esquina Δf · Δg, que se
            hace despreciable.
          </p>
        </div>
      </div>
    </>
  );
}

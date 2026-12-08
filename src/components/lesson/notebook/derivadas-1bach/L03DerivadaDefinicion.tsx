"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { useTween } from "../tween";
import { texRelation as rel } from "../format";
import { C, Curve, Line, PointOnCurve, Tag, type Fn } from "../kit";
import { checkTangent, Feedback, num, QuotientHole, TangentBuilder } from "./shared";

const sq = (x: number) => x * x;
const fall = (t: number) => 4.9 * t * t;

type State = { a: number; p: number; slope: number; checked: boolean };
const INITIAL: State = { a: 1, p: 0.8, slope: 10, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    a: num(s.a, 1, -2, 2),
    p: num(s.p, 0.8, -1.6, 1.6),
    slope: num(s.slope, 10, -20, 40),
    checked: s.checked === true,
  };
};

/** Las cuatro funciones de la hoja 3, con su derivada. */
const BASICS: { name: string; f: Fn; d: Fn; rule: string; proof: string }[] = [
  {
    name: "f(x) = 3",
    f: () => 3,
    d: () => 0,
    rule: String.raw`f(x)=k\ \Rightarrow\ f'(x)=0`,
    proof: String.raw`\frac{k-k}{h}=0`,
  },
  {
    name: "f(x) = x",
    f: (x) => x,
    d: () => 1,
    rule: String.raw`f(x)=x\ \Rightarrow\ f'(x)=1`,
    proof: String.raw`\frac{(x+h)-x}{h}=1`,
  },
  {
    name: "f(x) = x²",
    f: sq,
    d: (x) => 2 * x,
    rule: String.raw`f(x)=x^2\ \Rightarrow\ f'(x)=2x`,
    proof: String.raw`\frac{(x+h)^2-x^2}{h}=2x+h\to 2x`,
  },
  {
    name: "f(x) = x³",
    f: (x) => x ** 3,
    d: (x) => 3 * x * x,
    rule: String.raw`f(x)=x^3\ \Rightarrow\ f'(x)=3x^2`,
    proof: String.raw`\frac{b^3-x^3}{b-x}=b^2+bx+x^2\xrightarrow{\,b\to x\,}3x^2`,
  },
];

export default function L03DerivadaDefinicion() {
  const [state, setState] = useNotebookState("d1b-03", INITIAL, validate);
  const result = state.checked ? checkTangent(state.slope, 19.6, 0.15) : null;

  const pages: NotebookPage[] = [
    {
      title: "x² en cualquier punto",
      beats: 4,
      beatMs: 2800,
      tutor: {
        say: ["En vez de calcular la derivada punto a punto, la calculamos en un punto cualquiera a."],
        doubts: [
          {
            id: "a",
            label: "¿Por qué la respuesta tiene una a?",
            message: "Porque vale para todos los puntos a la vez.",
            detail: ["f′(a) = 2a: en a = 1 la pendiente es 2; en a = 3, 6. Por eso escribimos f′(x) = 2x y la llamamos función derivada."],
          },
        ],
      },
    },
    {
      title: "Con x − a: factorizar",
      beats: 3,
      tutor: {
        say: ["La misma derivada, ahora con la otra forma de la definición."],
        doubts: [
          {
            id: "cual",
            label: "¿Cuál de las dos formas uso?",
            message: "La que simplifique antes.",
            detail: ["Con polinomios suele ser cómodo desarrollar (a + h)ⁿ. Si sabes factorizar f(x) − f(a), la forma con x − a es muy rápida."],
          },
        ],
      },
    },
    {
      title: "Más derivadas por la definición",
      beats: 4,
      beatMs: 3200,
      tutor: {
        say: ["Cuatro derivadas que usarás constantemente. Mueve P en cada una."],
        doubts: [
          {
            id: "recta",
            label: "¿Por qué la derivada de x es 1?",
            message: "Porque la tangente a una recta es la propia recta.",
            detail: ["y = x sube 1 por cada unidad que avanza, en todos sus puntos."],
          },
          {
            id: "cubo",
            label: "¿De dónde sale b² + bx + x²?",
            message: "De la diferencia de cubos.",
            detail: ["b³ − x³ = (b − x)(b² + bx + x²). Al dividir entre b − x queda b² + bx + x², que con b → x vale 3x²."],
          },
        ],
      },
    },
    {
      title: "Reto: caída libre",
      done: result?.ok === true,
      tutor: {
        say: ["Un objeto cae: recorre e(t) = 4,9t² metros en t segundos. Construye su velocidad a los 2 s."],
        doubts: [
          {
            id: "velocidad",
            label: "¿Qué tiene que ver la tangente con la velocidad?",
            message: "Su pendiente es la velocidad instantánea.",
            detail: ["e′(t) = 4,9 · 2t = 9,8t. En t = 2, la velocidad es 19,6 m/s: esa es la pendiente que buscas."],
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="d1b-03"
      title="Calcular derivadas con la definición"
      level="1.º de Bachillerato"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return <GeneralSheet a={state.a} beat={beat} onA={(a) => setState((s) => ({ ...s, a }))} />;
        if (page === 1) return <FactorSheet beat={beat} />;
        if (page === 2)
          return <BasicsSheet beat={beat} p={state.p} onP={(p) => setState((s) => ({ ...s, p }))} />;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">
              La velocidad en una caída libre
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Un objeto cae y recorre e(t) = 4,9t² metros en t segundos.
                  Construye la tangente en t = 2: su pendiente será la velocidad
                  a los 2 s.
                </p>
                <p className="nb-caption">Arrastra el asa H. Se mueve de 0,2 en 0,2.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <TangentBuilder
                  label="Reto: tangente a e(t) = 4,9t² en t = 2"
                  f={(t) => (t < 0 ? NaN : fall(t))}
                  a={2}
                  slope={state.slope}
                  onSlope={(slope) => setState((s) => ({ ...s, slope, checked: false }))}
                  xMin={-0.3}
                  xMax={3.5}
                  yMin={-5}
                  yMax={60}
                  xLabel="t"
                  yLabel="e"
                  slopeStep={0.2}
                />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

const GENERAL = [1, 1, 0.03, 0.03];

function GeneralSheet({ a, beat, onA }: { a: number; beat: number; onA: (a: number) => void }) {
  const h = useTween(GENERAL[beat]!, beat, 1000);
  const steps = [
    String.raw`\frac{f(a+h)-f(a)}{h}=\frac{(a+h)^2-a^2}{h}`,
    String.raw`=\frac{2ah+h^2}{h}=2a+h`,
    String.raw`f'(a)=\lim_{h\to0}(2a+h)=2a`,
    String.raw`f'(x)=2x`,
  ];
  const reasons = [
    "Sustituimos f en la definición. Mientras calculamos, h ≠ 0.",
    "Desarrollamos el cuadrado y simplificamos h.",
    "Ahora sí hacemos h → 0.",
    "Como a es cualquier punto, obtenemos una función nueva: la función derivada.",
  ];
  return (
    <>
      <PageHeading eyebrow="Desarrollar · un punto cualquiera">
        La derivada de x² en cualquier punto
      </PageHeading>
      <div className="nb-columns">
        <div>
          {steps.map((tex, i) => (
            <Reveal key={i} at={i} beat={beat}>
              <div className="nb-step" data-current={i === beat || undefined}>
                <Formula tex={tex} />
                <p className="nb-caption">{reasons[i]}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <div>
          <CartesianPlane label="Secante en el punto a que tiende a la tangente de pendiente 2a" xMin={-2.5} xMax={3} yMin={-1.5} yMax={7}>
            {(plot) => (
              <>
                <Curve plot={plot} f={sq} />
                {beat >= 2 && <Line plot={plot} through={[a, sq(a)]} slope={2 * a} color={C.tangent} dashed />}
                {beat < 3 && <Line plot={plot} through={[a, sq(a)]} slope={2 * a + h} color={C.secant} />}
                {beat < 3 && <circle cx={plot.x(a + h)} cy={plot.y(sq(a + h))} r={5} fill={C.point} />}
                <PointOnCurve plot={plot} f={sq} x={a} name="P" color={C.curve} side={-1} min={-2} max={2} onMove={onA} />
                <text x={plot.left + 8} y={plot.top + 18} fill={beat >= 2 ? C.tangent : C.secant} fontSize={15}>
                  {beat >= 2 ? `f′(${a.toLocaleString("es-ES")}) = ${(2 * a).toLocaleString("es-ES")}` : "pendiente 2a + h"}
                </text>
              </>
            )}
          </CartesianPlane>
          <p className="nb-caption">Mueve P: el cálculo vale para cualquier a.</p>
        </div>
      </div>
    </>
  );
}

function FactorSheet({ beat }: { beat: number }) {
  const a = 1;
  return (
    <>
      <PageHeading eyebrow="Desarrollar · otra forma">
        Con x − a: factorizar y simplificar
      </PageHeading>
      <div className="nb-columns">
        <div>
          <Reveal at={0} beat={beat}>
            <Formula tex={String.raw`\frac{f(x)-f(a)}{x-a}=\frac{x^2-a^2}{x-a}`} />
          </Reveal>
          <Reveal at={1} beat={beat}>
            <Formula tex={String.raw`=\frac{(x-a)(x+a)}{x-a}=x+a\qquad(x\neq a)`} />
            <p className="nb-caption">Diferencia de cuadrados. Se simplifica porque x ≠ a.</p>
          </Reveal>
          <Reveal at={2} beat={beat}>
            <Formula tex={String.raw`f'(a)=\lim_{x\to a}(x+a)=2a`} />
            <Note tone="green">El mismo resultado que desarrollando (a + h)².</Note>
          </Reveal>
        </div>
        <div>
          <CartesianPlane label="El cociente (x² − 1)/(x − 1) es la recta x + 1 con un hueco en x = 1" xMin={-1} xMax={3} yMin={-0.5} yMax={4.5}>
            {(plot) => (
              <>
                <QuotientHole plot={plot} q={(x) => x + a} a={a} limit={2 * a} showLimit={beat >= 2} />
                {beat >= 2 && <Tag plot={plot} x={a} y={2 * a} text="2" color={C.tangent} side={-1} />}
              </>
            )}
          </CartesianPlane>
          <p className="nb-caption">Con a = 1: el cociente vale x + 1 en todos los puntos menos en x = 1.</p>
        </div>
      </div>
    </>
  );
}

function BasicsSheet({ beat, p, onP }: { beat: number; p: number; onP: (p: number) => void }) {
  const item = BASICS[beat]!;
  const fp = item.f(p),
    slope = item.d(p);
  return (
    <>
      <PageHeading eyebrow="Resumir · cuatro derivadas básicas">
        Más derivadas por la definición
      </PageHeading>
      <div className="nb-columns">
        <div>
          {BASICS.map((entry, i) => (
            <Reveal key={i} at={i} beat={beat}>
              <div className="nb-step" data-current={i === beat || undefined}>
                <Formula tex={entry.rule} />
                {i === beat && <Formula tex={entry.proof} />}
              </div>
            </Reveal>
          ))}
        </div>
        <div>
          <CartesianPlane label={`${item.name} con su tangente en P`} xMin={-2} xMax={2} yMin={-3} yMax={5}>
            {(plot) => (
              <>
                <Curve plot={plot} f={item.f} />
                <Line plot={plot} through={[p, fp]} slope={slope} color={C.tangent} dashed />
                <PointOnCurve plot={plot} f={item.f} x={p} name="P" color={C.curve} side={-1} min={-1.6} max={1.6} onMove={onP} />
                <text x={plot.left + 8} y={plot.top + 18} fill={C.tangent} fontSize={15}>
                  {item.name} · pendiente {slope.toLocaleString("es-ES", { maximumFractionDigits: 2 })}
                </text>
              </>
            )}
          </CartesianPlane>
          <Formula tex={String.raw`f'(${p.toLocaleString("es-ES").replace(",", "{,}")})${rel(slope)}`} />
        </div>
      </div>
    </>
  );
}

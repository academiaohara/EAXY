"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve, Line, PointOnCurve, Tag } from "../kit";
import { checkTangent, es, Feedback, num, TangentBuilder } from "./shared";

const exp = Math.exp;
const ln = (x: number) => (x <= 0 ? NaN : Math.log(x));
const sqrt = (x: number) => (x < 0 ? NaN : Math.sqrt(x));

type State = { a: number; slope: number; checked: boolean };
const INITIAL: State = { a: 0.5, slope: 0.5, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    a: num(s.a, 0.5, -1.5, 1.2),
    slope: num(s.slope, 1, -2, 3),
    checked: s.checked === true,
  };
};

export default function L10InversaArcos() {
  const [state, setState] = useNotebookState("d1b-10", INITIAL, validate);
  const result = state.checked ? checkTangent(state.slope, 0.25, 0.01) : null;

  const pages: NotebookPage[] = [
    {
      title: "Simetría respecto de y = x",
      beats: 3,
      tutor: {
        say: ["La gráfica de la inversa es la reflejada respecto de la diagonal. ¿Qué le pasa a la tangente?"],
        doubts: [
          {
            id: "triangulo",
            label: "¿Por qué la pendiente se invierte?",
            message: "Porque al reflejar se intercambian lo que avanza y lo que sube.",
            detail: ["Un triángulo que avanza 1 y sube m pasa a avanzar m y subir 1: su pendiente es 1/m."],
          },
        ],
      },
    },
    {
      title: "La fórmula",
      beats: 3,
      tutor: {
        say: ["Ahora lo escribimos con fórmulas y lo usamos con ln x y con ∛x."],
        doubts: [
          {
            id: "condiciones",
            label: "¿Cuándo se puede usar?",
            message: "Si f es derivable, inyectiva y f′ no se anula en el punto.",
            detail: ["Si f′(a) = 0, la tangente de la inversa sería vertical: pendiente 1/0."],
          },
        ],
      },
    },
    {
      title: "Arco seno, arco coseno y arco tangente",
      beats: 3,
      tutor: {
        say: ["Las funciones arco son inversas de las trigonométricas en un intervalo donde son inyectivas."],
        doubts: [
          {
            id: "raiz",
            label: "¿De dónde sale √(1 − x²)?",
            message: "De cos y = √(1 − sen² y) = √(1 − x²).",
            detail: ["Si y = arcsen x, sen y = x. Derivando: cos y · y′ = 1, y′ = 1/cos y. En (−π/2, π/2) el coseno es positivo."],
          },
        ],
      },
    },
    {
      title: "Reto: la tangente a √x",
      done: result?.ok === true,
      tutor: {
        say: ["√x es la inversa de x² para x ≥ 0. Construye su tangente en (4, 2)."],
        doubts: [
          {
            id: "como",
            label: "¿Cómo uso la inversa?",
            message: "El punto (4, 2) de √x viene del (2, 4) de x².",
            detail: ["La pendiente de x² en x = 2 es 4. La de √x en (4, 2) es la inversa: 1/4."],
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="d1b-10"
      title="Derivada de la función inversa y de los arcos"
      level="1.º de Bachillerato"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const a = state.a,
            b = exp(a);
          return (
            <>
              <PageHeading eyebrow="Explicar · reflejar una gráfica">
                La tangente de la inversa
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">
                    eˣ y ln x son inversas: sus gráficas son simétricas respecto
                    de y = x. Mueve P.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>
                      En P = ({es(a, 2)}; {es(b, 2)}) la tangente a eˣ tiene
                      pendiente m = {es(b, 2)}.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      En el punto reflejado, la tangente a ln x tiene pendiente
                      1/m = {es(1 / b, 2)}.
                    </p>
                    <Note tone="green">El triángulo reflejado intercambia lo que avanza y lo que sube.</Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="eˣ y ln x reflejadas respecto de y = x, con sus tangentes" xMin={-2} xMax={4.2} yMin={-2} yMax={4.2}>
                    {(plot) => (
                      <>
                        <Curve plot={plot} f={(x) => x} color={C.muted} width={1.5} dashed />
                        <Curve plot={plot} f={exp} />
                        <Curve plot={plot} f={ln} color={C.secant} />
                        {beat >= 1 && (
                          <>
                            <Line plot={plot} through={[a, b]} slope={b} color={C.curve} dashed width={2} />
                            <path d={`M ${plot.x(a)} ${plot.y(b)} H ${plot.x(a + 1)} V ${plot.y(2 * b)}`} fill="none" stroke={C.curve} strokeWidth={2} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <Line plot={plot} through={[b, a]} slope={1 / b} color={C.secant} dashed width={2} />
                            <path d={`M ${plot.x(b)} ${plot.y(a)} V ${plot.y(a + 1)} H ${plot.x(2 * b)}`} fill="none" stroke={C.secant} strokeWidth={2} />
                            <circle cx={plot.x(b)} cy={plot.y(a)} r={5.5} fill={C.secant} />
                            <Tag plot={plot} x={b} y={a} text="P′" color={C.secant} side={1} dy={18} />
                          </>
                        )}
                        <PointOnCurve plot={plot} f={exp} x={a} name="P" color={C.curve} side={-1} min={-1.5} max={1.2} step={0.1} onMove={(a) => setState((s) => ({ ...s, a }))} />
                      </>
                    )}
                  </CartesianPlane>
                  <p className="nb-caption">Azul: eˣ. Naranja: ln x. Gris: la diagonal y = x.</p>
                </div>
              </div>
            </>
          );
        }
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Fórmula · y dos usos">La derivada de la inversa</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex={String.raw`(f^{-1})'(b)=\frac{1}{f'\big(f^{-1}(b)\big)}`} />
                    <p className="nb-caption">f derivable e inyectiva, con f′ ≠ 0 en el punto.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex={String.raw`(\ln)'(2)=\frac{1}{e^{\ln 2}}=\frac12`} />
                    <p className="nb-caption">f(x) = eˣ, f⁻¹(2) = ln 2. Es 1/x en x = 2.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex={String.raw`(\sqrt[3]{x})'(8)=\frac{1}{f'(2)}=\frac{1}{12}`} />
                    <p className="nb-caption">f(x) = x³, f⁻¹(8) = 2 y f′(2) = 3 · 4 = 12.</p>
                  </Reveal>
                </div>
                <div>
                  <Note tone="purple">
                    Una pendiente grande en f se convierte en una pendiente
                    pequeña en f⁻¹: x³ es muy empinada en 2, ∛x es casi plana
                    en 8.
                  </Note>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Reglas · funciones arco">Arco seno, arco coseno y arco tangente</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex={String.raw`\begin{aligned}\sin y=x\ &\Rightarrow\ \cos y\cdot y'=1\\&\Rightarrow\ y'=\frac{1}{\sqrt{1-x^2}}\end{aligned}`} />
                    <p className="nb-caption">Demostración de (arcsen x)′, en (−1, 1).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex={String.raw`(\arccos x)'=-\frac{1}{\sqrt{1-x^2}}`} />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex={String.raw`(\arctan x)'=\frac{1}{1+x^2}`} />
                    <Note tone="green">En x = 1: 1/2. Con la cadena: (arcsen x²)′ = 2x/√(1 − x⁴).</Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="arctan x y su derivada 1/(1 + x²)" xMin={-4} xMax={4} yMin={-1.8} yMax={1.8}>
                    {(plot) => (
                      <>
                        <Curve plot={plot} f={Math.atan} />
                        {beat >= 2 && <Curve plot={plot} f={(x) => 1 / (1 + x * x)} color={C.derivative} width={2.5} />}
                        <text x={plot.left + 8} y={plot.top + 16} fill={C.curve} fontSize={14}>arctan x</text>
                        {beat >= 2 && <text x={plot.left + 8} y={plot.top + 34} fill={C.derivative} fontSize={14}>1/(1 + x²)</text>}
                      </>
                    )}
                  </CartesianPlane>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">
              La tangente a √x en (4, 2)
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  √x es la inversa de x² para x ≥ 0. Arrastra el asa H hasta que
                  la recta sea tangente en P = (4, 2).
                </p>
                <p className="nb-caption">
                  H está 4 unidades a la derecha de P; lo que sube, dividido
                  entre 4, es la pendiente. Se mueve de 0,05 en 0,05.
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
                  label="Reto: tangente a √x en x = 4"
                  f={sqrt}
                  a={4}
                  slope={state.slope}
                  onSlope={(slope) => setState((s) => ({ ...s, slope, checked: false }))}
                  xMin={-0.5}
                  xMax={9}
                  yMin={-0.5}
                  yMax={5}
                  slopeStep={0.05}
                  slopeRange={[-1, 1.5]}
                  run={4}
                />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

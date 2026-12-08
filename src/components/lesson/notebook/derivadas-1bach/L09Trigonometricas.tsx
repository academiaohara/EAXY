"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve, Line, PointOnCurve } from "../kit";
import { checkMarksAgainst, es, Feedback, MarksChallenge, num } from "./shared";

const PI = Math.PI;
const XS = [0, PI / 2, PI, (3 * PI) / 2, 2 * PI];
const NAMES = ["x = 0", "x = π/2", "x = π", "x = 3π/2", "x = 2π"];
const sh = (x: number) => (Math.exp(x) - Math.exp(-x)) / 2;
const ch = (x: number) => (Math.exp(x) + Math.exp(-x)) / 2;

type State = { p: number; marks: number[]; checked: boolean };
const INITIAL: State = { p: 0.8, marks: [0, 0, 0, 0, 0], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const marks = Array.isArray(s.marks) && s.marks.length === 5 ? s.marks : INITIAL.marks;
  return {
    p: num(s.p, 0.8, -3, 6.2),
    marks: marks.map((m) => num(m, 0, -2, 2)),
    checked: s.checked === true,
  };
};

export const checkSineMarks = (marks: number[]) =>
  checkMarksAgainst(XS, marks, Math.cos, NAMES);

export default function L09Trigonometricas() {
  const [state, setState] = useNotebookState("d1b-09", INITIAL, validate);
  const result = state.checked ? checkSineMarks(state.marks) : null;

  const pages: NotebookPage[] = [
    {
      title: "La derivada del seno",
      beats: 3,
      tutor: {
        say: ["Mueve P por el seno y mira la pendiente de la tangente en cada punto."],
        doubts: [
          {
            id: "radianes",
            label: "¿Por qué tiene que ser en radianes?",
            message: "Porque (sen x)′ = cos x solo es cierto midiendo x en radianes.",
            detail: ["En grados las pendientes saldrían multiplicadas por π/180. Los radianes hacen que la fórmula sea limpia."],
          },
        ],
      },
    },
    {
      title: "Coseno y tangente",
      beats: 3,
      tutor: {
        say: ["El coseno lleva un signo menos. Míralo en el dibujo antes de memorizarlo."],
        doubts: [
          {
            id: "menos",
            label: "¿Por qué (cos x)′ = −sen x?",
            message: "Porque justo después de x = 0 el coseno baja.",
            detail: ["Donde el seno es positivo, el coseno está bajando: su pendiente es negativa, −sen x."],
          },
          {
            id: "tan",
            label: "¿De dónde sale 1 + tan² x?",
            message: "De la regla del cociente con tan x = sen x / cos x.",
            detail: ["(cos x · cos x − sen x · (−sen x))/cos² x = 1/cos² x = 1 + tan² x."],
          },
        ],
      },
    },
    {
      title: "Funciones hiperbólicas",
      beats: 3,
      tutor: {
        say: ["Seno y coseno hiperbólicos se construyen con exponenciales."],
        doubts: [
          {
            id: "signo",
            label: "¿Por qué (ch x)′ no lleva signo menos?",
            message: "Porque (e^(−x))′ = −e^(−x) y ese menos se compensa.",
            detail: ["(ch x)′ = (eˣ − e^(−x))/2 = sh x. Es una diferencia con las trigonométricas."],
          },
        ],
      },
    },
    {
      title: "Reto: dibuja la derivada del seno",
      done: result?.ok === true,
      tutor: {
        say: ["Coloca cada punto a la altura de la pendiente del seno en esa x."],
        doubts: [
          {
            id: "max",
            label: "¿Qué pasa en x = π/2?",
            message: "El seno alcanza su máximo y la tangente es horizontal.",
            detail: ["Por eso la derivada vale 0 ahí."],
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="d1b-09"
      title="Derivadas trigonométricas e hiperbólicas"
      level="1.º de Bachillerato"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const p = state.p;
          return (
            <>
              <PageHeading eyebrow="Explorar · la pendiente del seno">
                La derivada del seno es el coseno
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">
                    Mueve P sobre y = sen x. El punto naranja marca la pendiente
                    de la tangente.
                  </p>
                  <Formula tex={String.raw`\text{pendiente}\approx${es(Math.cos(p), 2).replace(",", "{,}").replace("−", "-")}`} />
                  <Reveal at={1} beat={beat}>
                    <p>Donde el seno tiene un máximo o un mínimo, la pendiente es 0.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex={String.raw`(\sin x)'=\cos x`} />
                    <Note tone="green">El naranja dibuja el coseno.</Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="sen x, su tangente en P y la derivada" xMin={-3.3} xMax={6.6} yMin={-1.6} yMax={1.6}>
                    {(plot) => (
                      <>
                        <Curve plot={plot} f={Math.sin} />
                        {beat >= 2 && <Curve plot={plot} f={Math.cos} color={C.derivative} width={2.5} />}
                        <Line plot={plot} through={[p, Math.sin(p)]} slope={Math.cos(p)} color={C.tangent} dashed />
                        <circle cx={plot.x(p)} cy={plot.y(Math.cos(p))} r={6} fill={C.derivative} />
                        {beat >= 1 &&
                          [PI / 2, (3 * PI) / 2, -PI / 2].map((x) => (
                            <line key={x} x1={plot.x(x - 0.6)} x2={plot.x(x + 0.6)} y1={plot.y(Math.sin(x))} y2={plot.y(Math.sin(x))} stroke={C.tangent} strokeWidth={2} />
                          ))}
                        <PointOnCurve plot={plot} f={Math.sin} x={p} name="P" color={C.curve} side={-1} min={-3} max={6.2} step={0.05} onMove={(p) => setState((s) => ({ ...s, p }))} />
                      </>
                    )}
                  </CartesianPlane>
                  <p className="nb-caption">Azul: sen x. Verde: la tangente en P. Naranja: su pendiente.</p>
                </div>
              </div>
            </>
          );
        }
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Reglas · coseno y tangente">Coseno y tangente</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex={String.raw`(\cos x)'=-\sin x`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex={String.raw`(\tan x)'=1+\tan^2x=\frac{1}{\cos^2x}`} />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex={String.raw`(\sin f)'=f'\cos f\qquad(\cos f)'=-f'\sin f`} />
                    <Formula tex={String.raw`\begin{aligned}(\sin 2x)'&=2\cos 2x\\(\cos x^2)'&=-2x\sin x^2\end{aligned}`} />
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="cos x y su derivada −sen x" xMin={-3.3} xMax={6.6} yMin={-1.6} yMax={1.6}>
                    {(plot) => (
                      <>
                        <Curve plot={plot} f={Math.cos} />
                        <Curve plot={plot} f={(x) => -Math.sin(x)} color={C.derivative} width={2.5} />
                        <text x={plot.left + 8} y={plot.top + 16} fill={C.curve} fontSize={14}>cos x</text>
                        <text x={plot.left + 8} y={plot.top + 34} fill={C.derivative} fontSize={14}>−sen x</text>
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
              <PageHeading eyebrow="Ampliar · con exponenciales">Funciones hiperbólicas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex={String.raw`\operatorname{sh}x=\frac{e^x-e^{-x}}{2}\qquad\operatorname{ch}x=\frac{e^x+e^{-x}}{2}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex={String.raw`(\operatorname{sh}x)'=\frac{e^x+e^{-x}}{2}=\operatorname{ch}x`} />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex={String.raw`(\operatorname{ch}x)'=\operatorname{sh}x`} />
                    <Note tone="purple">Sin signo menos, a diferencia del coseno.</Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="sh x y ch x" xMin={-2.5} xMax={2.5} yMin={-4} yMax={4.5}>
                    {(plot) => (
                      <>
                        <Curve plot={plot} f={sh} />
                        <Curve plot={plot} f={ch} color={C.derivative} width={2.5} />
                        <text x={plot.left + 8} y={plot.top + 16} fill={C.curve} fontSize={14}>sh x</text>
                        <text x={plot.left + 8} y={plot.top + 34} fill={C.derivative} fontSize={14}>ch x</text>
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
              Dibuja la derivada de sen x
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Coloca los cinco puntos naranjas a la altura de la pendiente
                  del seno en 0, π/2, π, 3π/2 y 2π.
                </p>
                <p className="nb-caption">Se mueven de 0,5 en 0,5.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <MarksChallenge
                  label="Reto: cinco puntos de la derivada de sen x"
                  f={Math.sin}
                  xs={XS}
                  xLabels={["0", "π/2", "π", "3π/2", "2π"]}
                  marks={state.marks}
                  onMark={(i, value) =>
                    setState((s) => {
                      const marks = [...s.marks];
                      marks[i] = value;
                      return { ...s, marks, checked: false };
                    })
                  }
                  reveal={result?.ok === true}
                  derivative={Math.cos}
                  xMin={-0.6}
                  xMax={6.9}
                  yMin={-2}
                  yMax={2}
                />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

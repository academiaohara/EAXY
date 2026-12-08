"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve, Line, PointOnCurve, Tag } from "../kit";
import { es, Feedback, num } from "./shared";

const f = (x: number) => x ** 3 - 9 * x * x + 24 * x;
const df = (x: number) => 3 * x * x - 18 * x + 24;
const d2f = (x: number) => 6 * x - 18;
/** Reto: g(x) = x³ − 6x² + 9x + 1 en [0; 4,5]. */
const g = (x: number) => x ** 3 - 6 * x * x + 9 * x + 1;

type State = { a: number; pts: [number, number, number]; checked: boolean };
const INITIAL: State = { a: 1, pts: [0.25, 2, 2.5], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const p = Array.isArray(s.pts) && s.pts.length === 3 ? s.pts : INITIAL.pts;
  return {
    a: num(s.a, 1, 0, 6),
    pts: [num(p[0], 0.25, 0, 4.5), num(p[1], 2, 0, 4.5), num(p[2], 2.5, 0, 4.5)],
    checked: s.checked === true,
  };
};

const NAMES = ["M (máximo relativo)", "m (mínimo relativo)", "A (máximo absoluto en [0; 4,5])"];
const TARGETS = [1, 3, 4.5];

/** Reto: M en el máximo relativo (1), m en el mínimo relativo (3) y A en el máximo absoluto (4,5). */
export function checkExtremes(pts: [number, number, number]) {
  const wrong = pts.findIndex((x, i) => Math.abs(x - TARGETS[i]!) > 1e-6);
  if (wrong < 0)
    return {
      ok: true,
      message: "Conseguido: g′ = 3(x − 1)(x − 3) se anula en 1 (máximo, g = 5) y en 3 (mínimo, g = 1). Pero el máximo absoluto está en el extremo: g(4,5) ≈ 11,13.",
    };
  const x = pts[wrong]!;
  const hint =
    wrong === 2
      ? `g(${es(x)}) ≈ ${es(g(x), 2)}. Compara con los extremos del intervalo.`
      : Math.abs(3 * (x - 1) * (x - 3)) > 1e-6
        ? `En x = ${es(x)} la tangente no es horizontal: g′ = ${es(3 * (x - 1) * (x - 3), 2)}.`
        : `En x = ${es(x)} la tangente es horizontal, pero mira si la curva sube o baja a cada lado.`;
  return { ok: false, message: `Revisa ${NAMES[wrong]}. ${hint}` };
}

export default function L14MaximosMinimos() {
  const [state, setState] = useNotebookState("d1b-14", INITIAL, validate);
  const result = state.checked ? checkExtremes(state.pts) : null;

  const pages: NotebookPage[] = [
    {
      title: "Puntos críticos",
      beats: 3,
      beatMs: 3000,
      tutor: {
        say: ["En una cima o en un valle suave la tangente es horizontal. Pero ojo con las dos excepciones."],
        doubts: [
          {
            id: "reciproco",
            label: "Si f′(a) = 0, ¿hay seguro un extremo?",
            message: "No. Es una condición necesaria, no suficiente.",
            detail: ["x³ tiene f′(0) = 0 y no tiene ni máximo ni mínimo: sigue subiendo."],
          },
          {
            id: "pico",
            label: "¿Puede haber un extremo sin f′ = 0?",
            message: "Sí, donde f no es derivable.",
            detail: ["|x| tiene su mínimo en 0, en una esquina: f′(0) no existe."],
          },
        ],
      },
    },
    {
      title: "¿Máximo, mínimo o ninguno?",
      beats: 3,
      tutor: {
        say: ["Hay dos formas de decidir: el signo de f′ a cada lado o el signo de f″ en el punto."],
        doubts: [
          {
            id: "segunda",
            label: "¿Por qué f″ > 0 da un mínimo?",
            message: "Porque f′ crece: pasa de negativa a positiva.",
            detail: ["La función baja, se para y sube: un valle. Con f″ < 0 es al revés: una cima."],
          },
          {
            id: "cero",
            label: "¿Y si f″(a) = 0?",
            message: "Ese criterio no decide: mira el signo de f′ a cada lado.",
            detail: ["Si f′ no cambia de signo, es un punto de inflexión de tangente horizontal."],
          },
        ],
      },
    },
    {
      title: "Máximo absoluto en un intervalo",
      beats: 3,
      tutor: {
        say: ["En un intervalo cerrado, el mayor valor puede estar en un extremo del intervalo."],
        doubts: [
          {
            id: "candidatos",
            label: "¿Qué puntos hay que mirar?",
            message: "Tres tipos de candidatos.",
            detail: ["Los puntos con f′ = 0, los puntos donde f no es derivable y los extremos del intervalo."],
          },
        ],
      },
    },
    {
      title: "Reto: coloca los extremos",
      done: result?.ok === true,
      tutor: {
        say: ["Lleva cada punto a su sitio sobre la curva."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "g′(x) = 3x² − 12x + 9 = 3(x − 1)(x − 3).",
            detail: ["Para el máximo absoluto compara g(1) con g(0) y g(4,5)."],
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="d1b-14"
      title="Máximos y mínimos"
      level="1.º de Bachillerato"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const cases = [
            { fn: f, label: "x³ − 9x² + 24x: tangentes horizontales en 2 y 4", box: [-0.5, 6.5, -3, 40] },
            { fn: (x: number) => x ** 3, label: "x³: tangente horizontal en 0, sin extremo", box: [-2, 2, -6, 6] },
            { fn: Math.abs, label: "|x|: mínimo en 0, sin derivada", box: [-3, 3, -1, 3.5] },
          ] as const;
          const c = cases[beat] ?? cases[0];
          const [x0, x1, y0, y1] = c.box;
          return (
            <>
              <PageHeading eyebrow="Explicar · dónde buscar">Puntos críticos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex={String.raw`\text{extremo en }a\ \text{y}\ \exists f'(a)\ \Rightarrow\ f'(a)=0`} />
                    <p className="nb-caption">Los puntos con f′(a) = 0 se llaman puntos críticos.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Note tone="purple">x³ en 0: f′(0) = 0 y no hay extremo.</Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">|x| en 0: hay mínimo y f′(0) no existe.</Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane key={beat} label={c.label} xMin={x0} xMax={x1} yMin={y0} yMax={y1}>
                    {(plot) => (
                      <>
                        <Curve plot={plot} f={c.fn} />
                        {beat === 0 &&
                          [2, 4].map((x) => (
                            <g key={x}>
                              <line x1={plot.x(x - 0.8)} x2={plot.x(x + 0.8)} y1={plot.y(f(x))} y2={plot.y(f(x))} stroke={C.tangent} strokeWidth={2.5} />
                              <circle cx={plot.x(x)} cy={plot.y(f(x))} r={5.5} fill={C.point} />
                            </g>
                          ))}
                        {beat === 1 && (
                          <>
                            <line x1={plot.x(-1)} x2={plot.x(1)} y1={plot.y(0)} y2={plot.y(0)} stroke={C.tangent} strokeWidth={2.5} />
                            <circle cx={plot.x(0)} cy={plot.y(0)} r={5.5} fill={C.point} />
                          </>
                        )}
                        {beat === 2 && <circle cx={plot.x(0)} cy={plot.y(0)} r={5.5} fill={C.point} />}
                      </>
                    )}
                  </CartesianPlane>
                  <p className="nb-caption">{c.label}.</p>
                </div>
              </div>
            </>
          );
        }
        if (page === 1) {
          const a = state.a,
            m = df(a);
          return (
            <>
              <PageHeading eyebrow="Criterios · f′ y f″">¿Máximo, mínimo o ninguno?</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">
                    f(x) = x³ − 9x² + 24x. Mueve P y mira cómo cambia el signo
                    de f′ = {es(m, 2)}.
                  </p>
                  <Reveal at={0} beat={beat}>
                    <p>f′ pasa de + a − : máximo. f′ pasa de − a + : mínimo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex={String.raw`\begin{aligned}f'(a)=0,\ f''(a)<0\ &\Rightarrow\ \text{máximo}\\f'(a)=0,\ f''(a)>0\ &\Rightarrow\ \text{mínimo}\end{aligned}`} />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex={String.raw`f''(x)=6x-18:\ \ f''(2)=-6,\ \ f''(4)=6`} />
                    <Note tone="green">Máximo en (2, 20) y mínimo en (4, 16).</Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="x³ − 9x² + 24x con la tangente en P" xMin={-0.5} xMax={6.5} yMin={-3} yMax={40}>
                    {(plot) => (
                      <>
                        <Curve plot={plot} f={f} />
                        <Line plot={plot} through={[a, f(a)]} slope={m} color={Math.abs(m) < 1e-9 ? C.point : m > 0 ? C.tangent : "#c0392b"} dashed width={3} />
                        {beat >= 2 && (
                          <>
                            <Tag plot={plot} x={2} y={f(2)} text="máx." color={C.point} side={-1} dy={-12} />
                            <Tag plot={plot} x={4} y={f(4)} text="mín." color={C.point} side={1} dy={24} />
                          </>
                        )}
                        <PointOnCurve plot={plot} f={f} x={a} name="P" color={C.curve} side={-1} min={0} max={6} step={0.25} onMove={(a) => setState((s) => ({ ...s, a }))} />
                      </>
                    )}
                  </CartesianPlane>
                  <p className="nb-caption">
                    f″(a) = {es(d2f(a), 2)}. Verde: f′ &gt; 0. Rojo: f′ &lt; 0.
                  </p>
                </div>
              </div>
            </>
          );
        }
        if (page === 2) {
          const candidates = [
            { x: 2, at: 0, name: "f(2) = 20" },
            { x: 4, at: 0, name: "f(4) = 16" },
            { x: 0, at: 1, name: "f(0) = 0" },
            { x: 7, at: 1, name: "f(7) = 70" },
          ];
          return (
            <>
              <PageHeading eyebrow="Aplicar · comparar candidatos">Máximo absoluto en [0, 7]</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">f(x) = x³ − 9x² + 24x en el intervalo [0, 7].</p>
                  <Reveal at={0} beat={beat}>
                    <p>Puntos críticos: f(2) = 20 y f(4) = 16.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Extremos del intervalo: f(0) = 0 y f(7) = 70.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      Máximo absoluto: 70, en x = 7. Mínimo absoluto: 0, en
                      x = 0. El máximo relativo de x = 2 no es el absoluto.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="x³ − 9x² + 24x en [0, 7] con sus candidatos" xMin={-0.5} xMax={7.5} yMin={-14} yMax={78}>
                    {(plot) => (
                      <>
                        <rect x={plot.x(0)} y={plot.top} width={plot.x(7) - plot.x(0)} height={plot.bottom - plot.top} fill="#5856d60d" />
                        <Curve plot={plot} f={(x) => (x < 0 || x > 7 ? NaN : f(x))} />
                        {candidates.map(
                          (c) =>
                            beat >= c.at && (
                              <g key={c.x}>
                                <circle cx={plot.x(c.x)} cy={plot.y(f(c.x))} r={6} fill={beat >= 2 && c.x === 7 ? C.tangent : C.point} />
                                <Tag plot={plot} x={c.x} y={f(c.x)} text={c.name} color={C.point} side={c.x === 7 ? -1 : 1} dy={c.x === 4 || c.x === 0 ? 24 : -10} />
                              </g>
                            ),
                        )}
                      </>
                    )}
                  </CartesianPlane>
                </div>
              </div>
            </>
          );
        }
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">
              Coloca los extremos de g
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  g(x) = x³ − 6x² + 9x + 1 en [0; 4,5]. Lleva M al máximo
                  relativo, m al mínimo relativo y A al máximo absoluto.
                </p>
                <p className="nb-caption">Los puntos se mueven de 0,25 en 0,25.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane label="Reto: extremos de x³ − 6x² + 9x + 1 en [0; 4,5]" xMin={-0.4} xMax={5} yMin={-1} yMax={12.5}>
                  {(plot) => (
                    <>
                      <Curve plot={plot} f={(x) => (x < 0 || x > 4.5 ? NaN : g(x))} />
                      {(["M", "m", "A"] as const).map((name, i) => (
                        <PointOnCurve
                          key={name}
                          plot={plot}
                          f={g}
                          x={state.pts[i]!}
                          name={name}
                          color={[C.point, C.derivative, C.tangent][i]}
                          side={i === 2 ? -1 : 1}
                          min={0}
                          max={4.5}
                          step={0.25}
                          onMove={(x) =>
                            setState((s) => {
                              const pts: [number, number, number] = [...s.pts];
                              pts[i] = x;
                              return { ...s, pts, checked: false };
                            })
                          }
                        />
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

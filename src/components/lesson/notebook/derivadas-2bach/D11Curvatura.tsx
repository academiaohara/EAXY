"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, Formula, Note, PageHeading, type Plot } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve, Line, PointOnCurve, Tag, type Fn } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const UP = C.tangent;
const DOWN = "#c0392b";

const cubic = (x: number) => x ** 3 - 3 * x;
const dCubic = (x: number) => 3 * x * x - 3;
const quartic = (x: number) => x ** 4 - 6 * x * x;
const dQuartic = (x: number) => 4 * x ** 3 - 12 * x;
/** Reto: x⁴ − 4x³, con f″(x) = 12x(x − 2). */
const g = (x: number) => x ** 4 - 4 * x ** 3;
const dg = (x: number) => 4 * x ** 3 - 12 * x * x;
const d2g = (x: number) => 12 * x * x - 24 * x;

type State = { p: number; i: [number, number]; checked: boolean };
const INITIAL: State = { p: 1.2, i: [-0.6, 3], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const i = Array.isArray(s.i) ? s.i : [];
  return {
    p: num(s.p, 1.2, -2, 2),
    i: [num(i[0], -0.6, -1, 3.9), num(i[1], 3, -1, 3.9)],
    checked: s.checked === true,
  };
};

/** Reto: colocar I₁ e I₂ en los puntos de inflexión de x⁴ − 4x³ (x = 0 y x = 2), en cualquier orden. */
export function checkInflections([a, b]: [number, number]) {
  if (Math.abs(a - b) < 1e-9)
    return { ok: false, message: "Los dos puntos están en el mismo sitio. Hay dos puntos de inflexión distintos." };
  const isInflection = (x: number) => Math.abs(x) < 1e-6 || Math.abs(x - 2) < 1e-6;
  if (isInflection(a) && isInflection(b))
    return {
      ok: true,
      message: "Conseguido: f″(x) = 12x(x − 2) cambia de signo en 0 y en 2. En x = 0 la tangente además es horizontal: es una inflexión, no un extremo.",
    };
  const wrong = isInflection(a) ? b : a;
  const v = d2g(wrong);
  const note = Math.abs(wrong - 3) < 1e-6 ? " Ahí la tangente es horizontal, pero es un mínimo: la curvatura no cambia." : "";
  return {
    ok: false,
    message: `En x = ${es(wrong)}, f″ = ${es(v, 2)}: la curva es ${v > 0 ? "convexa (∪)" : "cóncava (∩)"} y no cambia de curvatura.${note}`,
  };
}

/** Tramos de f coloreados según el signo de f″: verde convexa, rojo cóncava. */
function Pieces({ plot, f, cuts, signs }: { plot: Plot; f: Fn; cuts: number[]; signs: number[] }) {
  const bounds = [-Infinity, ...cuts, Infinity];
  return (
    <>
      {signs.map((s, k) => (
        <Curve key={k} plot={plot} f={(x) => (x < bounds[k]! || x > bounds[k + 1]! ? NaN : f(x))} color={s > 0 ? UP : DOWN} width={4} />
      ))}
    </>
  );
}

export default function D11Curvatura() {
  const [state, setState] = useNotebookState("d2b-11", INITIAL, validate);
  const result = state.checked ? checkInflections(state.i) : null;

  const pages: NotebookPage[] = [
    {
      title: "Convexa y cóncava",
      beats: 3,
      tutor: {
        say: ["La segunda derivada dice hacia dónde se curva la gráfica."],
        doubts: [
          {
            id: "nombres",
            label: "¿Convexa es ∪ o ∩?",
            message: "En este curso, convexa es ∪ (f″ > 0) y cóncava es ∩ (f″ < 0).",
            detail: ["Algunos libros lo dicen al revés. Fíjate siempre en el signo de f″."],
          },
          {
            id: "tangente",
            label: "¿Qué tiene que ver la tangente?",
            message: "Donde es convexa, la curva queda por encima de la tangente; donde es cóncava, por debajo.",
          },
        ],
      },
    },
    {
      title: "Puntos de inflexión",
      beats: 3,
      tutor: {
        say: ["Un punto de inflexión es donde la curvatura cambia. Ahí la tangente atraviesa la curva."],
        doubts: [
          {
            id: "cero",
            label: "¿Basta con f″(a) = 0?",
            message: "No: f″ tiene que cambiar de signo.",
            detail: ["En x⁴, f″(0) = 0 pero f″ ≥ 0 a los dos lados: es un mínimo, no una inflexión."],
          },
        ],
      },
    },
    {
      title: "Criterio de la segunda derivada",
      beats: 2,
      tutor: {
        say: ["Si la tangente es horizontal, la curvatura dice si es máximo o mínimo."],
        doubts: [
          {
            id: "u",
            label: "¿Cómo lo recuerdo?",
            message: "f″ > 0 es una ∪: el punto plano está abajo, es un mínimo.",
            detail: ["f″ < 0 es una ∩: el punto plano está arriba, es un máximo."],
          },
        ],
      },
    },
    {
      title: "Reto: las dos inflexiones",
      done: result?.ok === true,
      tutor: {
        say: ["Mira la tangente en cada punto: en una inflexión atraviesa la curva."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "f″(x) = 12x² − 24x = 12x(x − 2).",
            detail: ["Busca dónde se anula y comprueba que cambia de signo."],
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="d2b-11"
      title="Curvatura y puntos de inflexión"
      level="2.º de Bachillerato"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const p = state.p,
            fp = cubic(p),
            f2 = 6 * p;
          const kind = Math.abs(f2) < 1e-9 ? "cambia de curvatura" : f2 > 0 ? "es convexa (∪): queda por encima de la tangente" : "es cóncava (∩): queda por debajo de la tangente";
          return (
            <>
              <PageHeading eyebrow="Explicar · el signo de f″">Convexa y cóncava</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Mueve P por y = x³ − 3x y mira la tangente.</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex={String.raw`f''(x)=6x`} />
                    <p>
                      En x = {es(p)}, f″ = {es(f2)}: la curva {kind}.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <span style={{ color: UP }}>f″ &gt; 0: convexa</span> ·{" "}
                      <span style={{ color: DOWN }}>f″ &lt; 0: cóncava</span>
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">En x = 0 la curvatura cambia: punto de inflexión. La tangente atraviesa la curva.</Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="x³ − 3x con su tangente en P" xMin={-2.6} xMax={2.6} yMin={-4} yMax={4}>
                    {(plot) => (
                      <>
                        {beat >= 1 ? <Pieces plot={plot} f={cubic} cuts={[0]} signs={[-1, 1]} /> : <Curve plot={plot} f={cubic} />}
                        <Line plot={plot} through={[p, fp]} slope={dCubic(p)} color={C.point} dashed />
                        {beat >= 2 && <circle cx={plot.x(0)} cy={plot.y(0)} r={6} fill={C.point} />}
                        <PointOnCurve plot={plot} f={cubic} x={p} name="P" color={C.curve} side={p >= 0 ? 1 : -1} min={-2} max={2} step={0.1} onMove={(p) => setState((s) => ({ ...s, p }))} />
                      </>
                    )}
                  </CartesianPlane>
                  <p className="nb-caption">Morado: la tangente en P.</p>
                </div>
              </div>
            </>
          );
        }
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Calcular · donde cambia la curvatura">Puntos de inflexión</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">f(x) = x⁴ − 6x²</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex={String.raw`f''(x)=12x^2-12=0\ \Rightarrow\ x=\pm1`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <table className="nb-table">
                      <tbody>
                        <tr>
                          <th>x</th>
                          <td>x &lt; −1</td>
                          <td>−1 &lt; x &lt; 1</td>
                          <td>x &gt; 1</td>
                        </tr>
                        <tr>
                          <th>f″</th>
                          <td style={{ color: UP }}>+</td>
                          <td style={{ color: DOWN }}>−</td>
                          <td style={{ color: UP }}>+</td>
                        </tr>
                        <tr>
                          <th>f</th>
                          <td>∪</td>
                          <td>∩</td>
                          <td>∪</td>
                        </tr>
                      </tbody>
                    </table>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">f″ cambia de signo en ±1: inflexiones en (−1, −5) y (1, −5).</Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="x⁴ − 6x² coloreada según su curvatura" xMin={-3} xMax={3} yMin={-11} yMax={8}>
                    {(plot) => (
                      <>
                        {beat >= 1 ? <Pieces plot={plot} f={quartic} cuts={[-1, 1]} signs={[1, -1, 1]} /> : <Curve plot={plot} f={quartic} />}
                        {beat >= 2 &&
                          [-1, 1].map((x) => (
                            <g key={x}>
                              <Line plot={plot} through={[x, -5]} slope={dQuartic(x)} color={C.point} dashed width={2} />
                              <circle cx={plot.x(x)} cy={plot.y(-5)} r={6} fill={C.point} />
                            </g>
                          ))}
                      </>
                    )}
                  </CartesianPlane>
                  <p className="nb-caption">Verde: convexa. Rojo: cóncava. Morado: la tangente en cada inflexión.</p>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Aplicar · máximos y mínimos">Criterio de la segunda derivada</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">f(x) = x³ − 3x tiene tangente horizontal en x = −1 y x = 1.</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex={String.raw`f''(-1)=-6<0\ \Rightarrow\ \text{máximo en }(-1,2)`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex={String.raw`f''(1)=6>0\ \Rightarrow\ \text{mínimo en }(1,-2)`} />
                    <Note tone="green">Si f′(a) = 0 y f″(a) = 0, este criterio no decide.</Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="x³ − 3x con sus extremos" xMin={-2.6} xMax={2.6} yMin={-4} yMax={4}>
                    {(plot) => (
                      <>
                        <Pieces plot={plot} f={cubic} cuts={[0]} signs={[-1, 1]} />
                        <Line plot={plot} through={[-1, 2]} slope={0} color={C.muted} dashed width={2} />
                        <circle cx={plot.x(-1)} cy={plot.y(2)} r={6} fill={DOWN} />
                        <Tag plot={plot} x={-1} y={2} text="máx." color={DOWN} side={-1} dy={-12} />
                        {beat >= 1 && (
                          <>
                            <Line plot={plot} through={[1, -2]} slope={0} color={C.muted} dashed width={2} />
                            <circle cx={plot.x(1)} cy={plot.y(-2)} r={6} fill={UP} />
                            <Tag plot={plot} x={1} y={-2} text="mín." color={UP} side={1} dy={24} />
                          </>
                        )}
                      </>
                    )}
                  </CartesianPlane>
                  <p className="nb-caption">El máximo está en la parte cóncava; el mínimo, en la convexa.</p>
                </div>
              </div>
            </>
          );
        const [a, b] = state.i;
        const setPoint = (k: 0 | 1) => (x: number) =>
          setState((s) => {
            const i: [number, number] = [...s.i];
            i[k] = x;
            return { ...s, i, checked: false };
          });
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Las dos inflexiones</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Arrastra I₁ e I₂ por y = x⁴ − 4x³ hasta los dos puntos de
                  inflexión.
                </p>
                <p className="nb-caption">Los puntos se mueven de 0,1 en 0,1.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane label="Reto: puntos de inflexión de x⁴ − 4x³" xMin={-1.3} xMax={4.3} yMin={-30} yMax={12}>
                  {(plot) => (
                    <>
                      <Curve plot={plot} f={g} />
                      <Line plot={plot} through={[a, g(a)]} slope={dg(a)} color={C.point} dashed width={2} />
                      <Line plot={plot} through={[b, g(b)]} slope={dg(b)} color={C.point} dashed width={2} />
                      <PointOnCurve plot={plot} f={g} x={a} name="I₁" color={C.curve} side={-1} min={-1} max={3.9} step={0.1} onMove={setPoint(0)} />
                      <PointOnCurve plot={plot} f={g} x={b} name="I₂" color={C.curve} side={1} min={-1} max={3.9} step={0.1} onMove={setPoint(1)} />
                    </>
                  )}
                </CartesianPlane>
                <p className="nb-caption">Morado: la tangente en cada punto.</p>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

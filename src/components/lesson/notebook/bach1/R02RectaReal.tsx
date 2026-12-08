"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { checkRaiz13, es } from "./reales";

export { checkRaiz13 };

type State = { a: number; b: number; checked: boolean };
const INITIAL: State = { a: 1, b: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { a: Math.round(num(s.a, 1, 1, 5)), b: Math.round(num(s.b, 1, 1, 4)), checked: s.checked === true };
};

const X0 = 40,
  Y0 = 270,
  U = 60;
const px = (v: number) => X0 + v * U;

/** Recta de 0 a 6 con el triángulo de catetos a y b y el arco del compás hasta la recta. */
function Construction({ a, b, color, label, arc = true }: { a: number; b: number; color: string; label?: string; arc?: boolean }) {
  const h = Math.hypot(a, b);
  const ang = Math.atan2(b, a);
  return (
    <g pointerEvents="none">
      <line x1={X0 - 20} x2={px(6.6)} y1={Y0} y2={Y0} stroke={C.ink} strokeWidth={1.6} />
      {Array.from({ length: 7 }, (_, k) => (
        <g key={k}>
          <line x1={px(k)} x2={px(k)} y1={Y0 - 5} y2={Y0 + 5} stroke={C.ink} />
          <text x={px(k)} y={Y0 + 22} textAnchor="middle" fontSize={12} fill={C.muted}>
            {k}
          </text>
        </g>
      ))}
      <polygon points={`${px(0)},${Y0} ${px(a)},${Y0} ${px(a)},${Y0 - b * U}`} fill={`${color}18`} stroke={color} strokeWidth={2} />
      <polyline points={`${px(a) - 10},${Y0} ${px(a) - 10},${Y0 - 10} ${px(a)},${Y0 - 10}`} fill="none" stroke={C.ink} />
      {arc && (
        <>
          <path
            d={`M${px(0) + h * U * Math.cos(ang)},${Y0 - h * U * Math.sin(ang)} A${h * U},${h * U} 0 0 1 ${px(h)},${Y0}`}
            fill="none"
            stroke={C.secant}
            strokeWidth={1.6}
            strokeDasharray="6 4"
          />
          <circle cx={px(h)} cy={Y0} r={5} fill={C.secant} />
          <text x={px(h)} y={Y0 + 42} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.secant}>
            {label ?? `√${a * a + b * b}`}
          </text>
        </>
      )}
      <text x={(px(0) + px(a)) / 2} y={Y0 - 8} textAnchor="middle" fontSize={13} fill={color}>
        {a}
      </text>
      <text x={px(a) + 8} y={Y0 - (b * U) / 2} fontSize={13} fill={color}>
        {b}
      </text>
    </g>
  );
}

export default function R02RectaReal() {
  const [state, setState] = useNotebookState("n1b-02", INITIAL, validate);
  const result = state.checked ? checkRaiz13(state.a, state.b) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Un punto para cada número real",
      beats: 3,
      tutor: {
        say: ["Cada número real es un punto de la recta y cada punto es un número real: no queda ningún hueco."],
        doubts: [{ id: "huecos", label: "¿Los racionales no la llenan?", message: "No: entre ellos quedan huecos como √2 o π, que ocupan los irracionales." }],
      },
    },
    {
      title: "Situar una raíz con Pitágoras",
      beats: 3,
      tutor: {
        say: ["Si n es suma de dos cuadrados, n = a² + b², √n es la hipotenusa de un triángulo de catetos a y b."],
        doubts: [{ id: "compas", label: "¿Para qué el compás?", message: "Gira la hipotenusa con centro en 0 hasta tumbarla sobre la recta." }],
      },
    },
    {
      title: "Los reales son densos",
      beats: 3,
      tutor: {
        say: ["Entre dos números reales distintos siempre hay otro: por ejemplo, su media."],
        doubts: [{ id: "siguiente", label: "¿Qué número va después de 1?", message: "No hay «siguiente»: entre 1 y cualquier número mayor siempre cabe otro." }],
      },
    },
    {
      title: "Reto: situar √13",
      done: solved,
      tutor: {
        say: ["Arrastra el vértice del triángulo hasta que la hipotenusa mida √13. El compás la llevará a la recta."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Busca dos cuadrados que sumen 13." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-02" title="La recta real y la densidad" level="1.º de Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · la recta real">Un punto para cada número real</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">En la recta caben todos los reales.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Los enteros quedan separados una unidad.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Las fracciones rellenan muchos puntos intermedios…</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>…pero √2 no es ninguna fracción y también tiene su punto.</p>
                    <Note tone="blue">√2 es la diagonal de un cuadrado de lado 1.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="La diagonal del cuadrado de lado 1 llevada a la recta">
                    <Construction a={1} b={1} color={C.curve} arc={beat >= 2} />
                    {beat >= 1 &&
                      [0.5, 1.5, 2.25, 2.5, 3.75, 4.5, 5.2].map((v) => <circle key={v} cx={px(v)} cy={Y0} r={3} fill={C.point} pointerEvents="none" />)}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · regla y compás">Situar una raíz con Pitágoras</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Situar √5 en la recta.</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="5 = 2^2 + 1^2" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Triángulo rectángulo de catetos 2 (sobre la recta) y 1: la hipotenusa mide √5.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Con el compás en 0, se lleva la hipotenusa a la recta: √5 ≈ 2,24.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Construcción de raíz de 5">
                    <Construction a={2} b={1} color={C.curve} arc={beat >= 2} />
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · densidad">Los reales son densos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Entre 1,4 y 1,5:</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\dfrac{1{,}4 + 1{,}5}{2} = 1{,}45" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\dfrac{1{,}4 + 1{,}45}{2} = 1{,}425" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">El proceso no acaba nunca: entre dos reales hay infinitos reales.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Medias sucesivas entre 1,4 y 1,5">
                    <line x1={40} x2={440} y1={160} y2={160} stroke={C.ink} strokeWidth={1.6} />
                    {[
                      [1.4, -1],
                      [1.5, -1],
                      [1.45, 0],
                      [1.425, 1],
                      [1.4125, 2],
                    ].map(([v, at]) =>
                      beat >= at ? (
                        <g key={v}>
                          <line x1={40 + (v - 1.4) * 4000} x2={40 + (v - 1.4) * 4000} y1={150} y2={170} stroke={at < 0 ? C.ink : C.point} strokeWidth={2} />
                          <text x={40 + (v - 1.4) * 4000} y={at % 2 ? 140 : 192} textAnchor="middle" fontSize={12} fill={at < 0 ? C.ink : C.point}>
                            {es(v)}
                          </text>
                        </g>
                      ) : null,
                    )}
                  </svg>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Situar √13</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Arrastra el <strong>vértice</strong> del triángulo (sus catetos miden unidades enteras) hasta que la hipotenusa sea <strong>√13</strong>.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: situar raíz de 13" data-notebook-interactive="true">
                  <Construction a={state.a} b={state.b} color={ink} />
                  <DraggablePoint
                    x={px(state.a)}
                    y={Y0 - state.b * U}
                    label="Vértice del triángulo"
                    color={ink}
                    step={U}
                    onMove={(mx, my) =>
                      setState(() => ({
                        a: Math.max(1, Math.min(5, Math.round((mx - X0) / U))),
                        b: Math.max(1, Math.min(4, Math.round((Y0 - my) / U))),
                        checked: false,
                      }))
                    }
                  />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";

/** Reto: una relación inversa con producto 24. */
export const XS = [1, 2, 3, 4, 6] as const;
const PRODUCT = 24;

type State = { ys: number[]; checked: boolean };
const INITIAL: State = { ys: [6, 6, 6, 6, 6], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ys = Array.isArray(s.ys) && s.ys.length === XS.length ? s.ys.map((v) => Math.round(num(v, 6, 0, 26))) : INITIAL.ys;
  return { ys, checked: s.checked === true };
};

export function checkInverse(ys: number[]) {
  const bad = XS.map((x, i) => ({ x, y: ys[i]! })).filter((p) => p.x * p.y !== PRODUCT);
  if (!bad.length) return { ok: true, message: "Conseguido: 1 · 24 = 2 · 12 = 3 · 8 = 4 · 6 = 6 · 4 = 24. Doble de x, mitad de y." };
  const p = bad[0]!;
  return {
    ok: false,
    message: `En x = ${p.x}, el punto está a altura ${p.y}: ${p.x} · ${p.y} = ${p.x * p.y}. ${bad.length > 1 ? `Hay ${bad.length} puntos mal.` : "Es el único que falla."}`,
  };
}

export default function N33Proporcionalidad() {
  const [state, setState] = useNotebookState("n1e-33", INITIAL, validate);
  const result = state.checked ? checkInverse(state.ys) : null;

  const pages: NotebookPage[] = [
    {
      title: "Proporcionalidad directa",
      beats: 3,
      tutor: {
        say: ["Si una magnitud se duplica y la otra también, son directamente proporcionales: su cociente no cambia."],
        doubts: [
          {
            id: "grafica",
            label: "¿Cómo se ve en la gráfica?",
            message: "Los puntos quedan en una recta que pasa por el origen.",
          },
        ],
      },
    },
    {
      title: "Proporcionalidad inversa",
      beats: 3,
      tutor: {
        say: ["Si una se duplica y la otra se reduce a la mitad, son inversamente proporcionales: su producto no cambia."],
        doubts: [
          {
            id: "rectangulos",
            label: "¿Por qué rectángulos?",
            message: "Caballos por días es el heno total: todos los rectángulos tienen la misma área.",
          },
        ],
      },
    },
    {
      title: "Cómo reconocer cada relación",
      beats: 2,
      tutor: {
        say: ["No basta con que dos magnitudes crezcan a la vez: tiene que haber un cociente o un producto constante."],
        doubts: [
          {
            id: "edad",
            label: "¿La edad y la altura?",
            message: "Crecen juntas, pero a los 10 años no mides el doble que a los 5. No son proporcionales.",
          },
        ],
      },
    },
    {
      title: "Reto: una relación inversa",
      done: result?.ok === true,
      tutor: {
        say: ["Arrastra cada punto arriba o abajo para que x · y = 24 en todos."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "En x = 1, y = 24. Si x se duplica, y se reduce a la mitad.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-33"
      title="Proporcionalidad entre magnitudes"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const pts = [1, 2, 3, 4];
          return (
            <>
              <PageHeading eyebrow="Explicar · mismo cociente">Proporcionalidad directa</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Un balón cuesta 12 €.</p>
                  <Reveal at={0} beat={beat}>
                    <table className="nb-table">
                      <thead>
                        <tr>
                          <th>balones</th>
                          {pts.map((p) => (
                            <th key={p}>{p}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>euros</td>
                          {pts.map((p) => (
                            <td key={p}>{12 * p}</td>
                          ))}
                        </tr>
                      </tbody>
                    </table>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El doble de balones, el doble de euros. El cociente es siempre 12:</p>
                    <Formula tex="\frac{12}{1} = \frac{24}{2} = \frac{36}{3} = \frac{48}{4} = 12" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">En la gráfica, los puntos están en una recta que pasa por el origen.</Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Precio de los balones" xMin={0} xMax={5} yMin={0} yMax={60} xLabel="balones" yLabel="€">
                    {(plot) => (
                      <>
                        {beat >= 2 && <line x1={plot.x(0)} y1={plot.y(0)} x2={plot.x(5)} y2={plot.y(60)} stroke={C.tangent} strokeDasharray="5 4" />}
                        {pts.map((p) => (
                          <circle key={p} cx={plot.x(p)} cy={plot.y(12 * p)} r={6} fill={C.curve} />
                        ))}
                      </>
                    )}
                  </CartesianPlane>
                </div>
              </div>
            </>
          );
        }
        if (page === 1) {
          const rows: [number, number][] = [
            [1, 60],
            [2, 30],
            [3, 20],
            [4, 15],
            [6, 10],
          ];
          const shown = beat === 0 ? 2 : 5;
          return (
            <>
              <PageHeading eyebrow="Explicar · mismo producto">Proporcionalidad inversa</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">El heno de una granja da para 60 días a un caballo.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Con 2 caballos dura la mitad: 30 días.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con 3, 20 días; con 4, 15; con 6, 10.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="1 \cdot 60 = 2 \cdot 30 = 3 \cdot 20 = 4 \cdot 15 = 6 \cdot 10 = 60" />
                    <Note tone="green">El producto es constante: el heno total.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Rectángulos de caballos por días con la misma área">
                    {rows.slice(0, shown).map(([c, d], i) => {
                      const w = c * 13,
                        h = d * 3.6;
                      return (
                        <g key={c}>
                          <rect x={20 + i * 92} y={260 - h} width={w} height={h} fill={`${[C.curve, C.secant, C.point, C.tangent, C.derivative][i]}44`} stroke={[C.curve, C.secant, C.point, C.tangent, C.derivative][i]} strokeWidth={1.6} />
                          <text x={20 + i * 92 + w / 2} y={282} textAnchor="middle" fontSize={13} fill={C.ink}>
                            {c} · {d}
                          </text>
                        </g>
                      );
                    })}
                    <text x={240} y={308} textAnchor="middle" fontSize={13} fill={C.muted}>
                      ancho: caballos · alto: días
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · cociente o producto">Cómo reconocer cada relación</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      <strong>Directa:</strong> una se duplica y la otra también. y/x constante.
                    </p>
                    <p>
                      <strong>Inversa:</strong> una se duplica y la otra se reduce a la mitad. x · y constante.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Note tone="red">
                      Edad y altura crecen juntas, pero no son proporcionales: ni el cociente ni el producto se mantienen.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Directa, inversa y ninguna" xMin={0} xMax={8} yMin={0} yMax={8} xLabel="x" yLabel="y">
                    {(plot) => (
                      <>
                        <path d={plot.path((x) => x)} fill="none" stroke={C.curve} strokeWidth={2.4} />
                        <path d={plot.path((x) => (x < 0.6 ? NaN : 6 / x))} fill="none" stroke={C.secant} strokeWidth={2.4} />
                        {beat >= 1 && <path d={plot.path((x) => 2 + 3 * Math.sqrt(x) - 0.2 * x)} fill="none" stroke={C.derivative} strokeWidth={2} strokeDasharray="5 4" />}
                        <text x={plot.x(5.6)} y={plot.y(7.2)} textAnchor="end" fontSize={14} fill={C.curve}>
                          directa
                        </text>
                        <text x={plot.x(6)} y={plot.y(1.6)} fontSize={14} fill={C.secant}>
                          inversa
                        </text>
                      </>
                    )}
                  </CartesianPlane>
                  {beat >= 1 && <p className="nb-caption">Rojo discontinuo: crecen juntas, pero no es una recta por el origen.</p>}
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Una relación inversa</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Arrastra cada punto arriba o abajo para que en todos x · y = 24.</p>
                <p className="nb-caption">Los puntos se mueven de 1 en 1.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane label="Reto: puntos con producto 24" xMin={0} xMax={7} yMin={0} yMax={26} xLabel="x" yLabel="y">
                  {(plot) => (
                    <>
                      {solved && <path d={plot.path((x) => (x < 0.9 ? NaN : 24 / x))} fill="none" stroke={C.tangent} strokeWidth={2} strokeDasharray="5 4" />}
                      {XS.map((x, i) => {
                        const y = state.ys[i]!;
                        const good = x * y === PRODUCT;
                        return (
                          <g key={x}>
                            <rect x={plot.x(0)} y={plot.y(y)} width={plot.x(x) - plot.x(0)} height={plot.y(0) - plot.y(y)} fill={good ? `${C.tangent}14` : "none"} stroke={good ? C.tangent : "none"} strokeOpacity={0.4} pointerEvents="none" />
                            <DraggablePoint
                              x={plot.x(x)}
                              y={plot.y(y)}
                              label={`Punto de x = ${x}`}
                              color={good ? C.tangent : C.point}
                              step={plot.y(0) - plot.y(1)}
                              onMove={(_, py) => {
                                const v = Math.max(0, Math.min(26, Math.round(plot.uny(py))));
                                setState((s) => ({ ...s, ys: s.ys.map((w, j) => (j === i ? v : w)), checked: false }));
                              }}
                            />
                          </g>
                        );
                      })}
                    </>
                  )}
                </CartesianPlane>
                <p className="nb-caption">Verde: el punto ya cumple x · y = 24 (su rectángulo tiene área 24).</p>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

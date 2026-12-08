"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { Axis, AxisHandle, DotPlot, Mark, scale } from "./estadistica-dibujo";
import { checkCuartiles, DATOS_Q, es } from "./estadistica";

export { checkCuartiles };

type State = { q1: number; me: number; q3: number; checked: boolean };
const INITIAL: State = { q1: 1, me: 6, q3: 13, checked: false };
const half = (v: number) => Math.round(v * 2) / 2;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    q1: half(num(s.q1, INITIAL.q1, 0, 14)),
    me: half(num(s.me, INITIAL.me, 0, 14)),
    q3: half(num(s.q3, INITIAL.q3, 0, 14)),
    checked: s.checked === true,
  };
};

/** Fila de datos ordenados como fichas numeradas; resalta las posiciones de `hi`. */
function Cards({ values, y, hi = [], half: halfAt }: { values: number[]; y: number; hi?: number[]; half?: [number, number] }) {
  const w = Math.min(38, 420 / values.length);
  const x0 = 240 - (values.length * w) / 2;
  return (
    <g pointerEvents="none">
      {values.map((v, i) => {
        const on = hi.includes(i) || (halfAt && (i === halfAt[0] || i === halfAt[1]));
        return (
          <g key={i}>
            <rect x={x0 + i * w + 2} y={y} width={w - 4} height={30} rx={5} fill={on ? `${C.point}33` : "#fff"} stroke={on ? C.point : C.muted} strokeWidth={on ? 2 : 1} />
            <text x={x0 + i * w + w / 2} y={y + 20} textAnchor="middle" fontSize={14} fontWeight={on ? 700 : 500} fill={on ? C.point : C.ink}>
              {v}
            </text>
            <text x={x0 + i * w + w / 2} y={y + 46} textAnchor="middle" fontSize={10} fill={C.muted}>
              {i + 1}.º
            </text>
          </g>
        );
      })}
    </g>
  );
}

const ODD = [6, 7, 7, 7, 8, 9, 10, 12, 15];
const EVEN = [...ODD, 16];
const TWELVE = [2, 3, 3, 4, 5, 6, 6, 7, 8, 9, 10, 12];

export default function A102EstadisticaPosicion() {
  const [state, setState] = useNotebookState("n4a-102", INITIAL, validate);
  const result = state.checked ? checkCuartiles(state.q1, state.me, state.q3) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "La mediana",
      beats: 3,
      tutor: {
        say: ["La mediana es el valor central de los datos ordenados: deja la mitad por debajo y la mitad por encima."],
        doubts: [{ id: "ordenar", label: "¿Hay que ordenar?", message: "Siempre. Sin ordenar, el dato del medio no significa nada." }],
      },
    },
    {
      title: "Los cuartiles",
      beats: 3,
      tutor: {
        say: ["Los cuartiles parten los datos ordenados en cuatro partes con el mismo número de datos."],
        doubts: [{ id: "q2", label: "¿Y Q₂?", message: "Q₂ es la mediana: deja el 50 % por debajo." }],
      },
    },
    {
      title: "Cómo se calculan",
      beats: 3,
      tutor: {
        say: ["Se calcula la posición N · k/100. Si no es entera, se toma el dato siguiente; si es entera, la media de ese dato y el siguiente."],
        doubts: [{ id: "otros", label: "¿Todos los libros lo hacen igual?", message: "Hay varios criterios que dan valores un poco distintos. En este curso se usa este." }],
      },
    },
    {
      title: "Reto: Q₁, Me y Q₃",
      done: solved,
      tutor: {
        say: ["Arrastra los tres marcadores sobre el eje hasta Q₁, la mediana y Q₃ de los 11 datos."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Posiciones: 11 · 0,25 = 2,75; 11 · 0,5 = 5,5; 11 · 0,75 = 8,25. Ninguna es entera." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4a-102" title="Mediana y cuartiles" level="4.º de ESO A" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · mediana">La mediana</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Nueve datos ya ordenados.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Con N impar, la mediana es el dato central, el 5.º:</p>
                    <Formula tex="Me = 8" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si se añade un décimo dato, 16, hay dos centrales, el 5.º y el 6.º:</p>
                    <Formula tex="Me = \dfrac{8 + 9}{2} = 8{,}5" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">La mediana no se mueve si el dato mayor se hace enorme. La media, sí.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Mediana de 9 y de 10 datos">
                    <Cards values={ODD} y={60} hi={beat >= 0 ? [4] : []} />
                    {beat >= 1 && <Cards values={EVEN} y={170} half={[4, 5]} />}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1) {
          const s = scale(0, 13);
          return (
            <>
              <PageHeading eyebrow="Explicar · cuartiles">Los cuartiles</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Doce datos ordenados.</p>
                  <Reveal at={0} beat={beat}>
                    <p>
                      <strong>Q₁</strong> deja por debajo el 25 % (3 datos); <strong>Q₃</strong>, el 75 % (9 datos).
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Junto con la mediana (Q₂), parten los datos en cuatro grupos de 3.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="Q_1 = 3{,}5 \qquad Me = 6 \qquad Q_3 = 8{,}5" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Doce datos partidos en cuatro grupos por los cuartiles">
                    <DotPlot s={s} y={250} values={TWELVE} r={7} />
                    <Axis s={s} y={250} />
                    {beat >= 0 && (
                      <>
                        <Mark s={s} y={250} value={3.5} text="Q₁" height={150} color={C.secant} />
                        <Mark s={s} y={250} value={8.5} text="Q₃" height={150} color={C.secant} />
                      </>
                    )}
                    {beat >= 1 && <Mark s={s} y={250} value={6} text="Me" height={150} color={C.point} />}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · posiciones">Cómo se calculan</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Con los nueve datos de antes, N = 9:</p>
                  <Reveal at={0} beat={beat}>
                    <p>Q₁: posición 9 · 0,25 = 2,25, no entera → dato 3.º: Q₁ = 7.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Q₃: posición 9 · 0,75 = 6,75, no entera → dato 7.º: Q₃ = 10.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Con 12 datos, Q₁ está en la posición 12 · 0,25 = 3, entera: media de los datos 3.º y 4.º.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Posiciones de los cuartiles en nueve datos">
                    <Cards values={ODD} y={110} hi={[...(beat >= 0 ? [2] : []), ...(beat >= 1 ? [6] : [])]} />
                    {beat >= 0 && (
                      <text x={240 - 4.5 * 38 + 2.5 * 38} y={96} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.point}>
                        Q₁
                      </text>
                    )}
                    {beat >= 1 && (
                      <text x={240 - 4.5 * 38 + 6.5 * 38} y={96} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.point}>
                        Q₃
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );

        const s = scale(0, 14);
        const ink = solved ? C.tangent : C.point;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Q₁, Me y Q₃</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Arrastra los marcadores <strong>Q₁</strong>, <strong>Me</strong> y <strong>Q₃</strong> sobre el eje hasta su valor para estos 11 datos.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((st) => ({ ...st, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: colocar los cuartiles y la mediana" data-notebook-interactive="true">
                  <Cards values={DATOS_Q} y={20} />
                  <DotPlot s={s} y={260} values={DATOS_Q} r={6} />
                  <Axis s={s} y={260} />
                  {(
                    [
                      ["q1", "Q₁", 120],
                      ["me", "Me", 160],
                      ["q3", "Q₃", 200],
                    ] as const
                  ).map(([k, name, y]) => (
                    <g key={k}>
                      <line x1={s.sx(state[k])} x2={s.sx(state[k])} y1={y} y2={260} stroke={ink} strokeDasharray="4 4" pointerEvents="none" />
                      <text x={s.sx(state[k]) + 12} y={y - 6} fontSize={13} fontWeight={700} fill={ink} pointerEvents="none">
                        {name} {state.checked ? "" : `(${es(state[k], 1)})`}
                      </text>
                      <AxisHandle
                        s={s}
                        y={y}
                        value={state[k]}
                        label={`Marcador ${name}`}
                        color={ink}
                        snap={0.5}
                        onChange={(v) => setState((st) => ({ ...st, [k]: v, checked: false }))}
                      />
                    </g>
                  ))}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

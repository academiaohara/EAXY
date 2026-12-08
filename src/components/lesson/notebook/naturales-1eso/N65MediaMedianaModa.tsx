"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { dec } from "./shared";

const fmt = (v: number) => dec(v, Number.isInteger(v) ? 0 : Number.isInteger(v * 10) ? 1 : 2);

/** Media, mediana y modas (todas las que empatan; ninguna si no se repite nada). */
export function stats(data: number[]) {
  const sum = data.reduce((a, b) => a + b, 0);
  const s = [...data].sort((a, b) => a - b);
  const n = s.length;
  const median = n % 2 ? s[(n - 1) / 2]! : (s[n / 2 - 1]! + s[n / 2]!) / 2;
  const counts = new Map<number, number>();
  for (const d of s) counts.set(d, (counts.get(d) ?? 0) + 1);
  const top = Math.max(...counts.values());
  const modes = top > 1 ? [...counts.entries()].filter(([, c]) => c === top).map(([v]) => v) : [];
  return { sum, mean: sum / n, median, modes, sorted: s };
}

/** Reto: cinco datos con media 6, mediana 5 y moda 4. */
export function checkStats(data: number[]) {
  const { sum, mean, median, modes, sorted } = stats(data);
  const list = sorted.join(", ");
  if (mean !== 6) return { ok: false, message: `La media es ${fmt(mean)}: para que sea 6, los cinco datos tienen que sumar 30, y ahora suman ${sum}.` };
  if (median !== 5) return { ok: false, message: `Ordenados: ${list}. La mediana es ${median}, y tiene que ser 5.` };
  if (modes.length === 0) return { ok: false, message: `Ordenados: ${list}. Ningún dato se repite: no hay moda.` };
  if (modes.length > 1) return { ok: false, message: `Ordenados: ${list}. Hay ${modes.length} modas: ${modes.join(" y ")}. Tiene que haber solo una, el 4.` };
  if (modes[0] !== 4) return { ok: false, message: `Ordenados: ${list}. La moda es ${modes[0]}, y tiene que ser 4.` };
  return { ok: true, message: `Conseguido: ${list}. Media 30 : 5 = 6, mediana 5 y moda 4.` };
}

const U = 22,
  OY = 280,
  W = 44;
const colX = (i: number) => 90 + i * 70;

function Tower({ i, n, color, from = 0 }: { i: number; n: number; color: string; from?: number }) {
  return (
    <g pointerEvents="none">
      {Array.from({ length: n - from }, (_, k) => (
        <rect key={k} x={colX(i) - W / 2} y={OY - (from + k + 1) * U} width={W} height={U} fill={`${color}55`} stroke={color} strokeWidth={1.4} />
      ))}
    </g>
  );
}

function Chip({ x, y, v, on }: { x: number; y: number; v: string; on?: boolean }) {
  return (
    <g>
      <circle cx={x} cy={y} r={18} fill={on ? `${C.secant}66` : "#fffef7"} stroke={on ? C.secant : C.ink} strokeWidth={1.6} />
      <text x={x} y={y + 5} textAnchor="middle" fontSize={15} fill={C.ink}>
        {v}
      </text>
    </g>
  );
}

const MEAN_DATA = [4, 6, 8, 8, 9];
const DICE = [1, 5, 3, 1, 2, 6, 4, 1, 4, 3];

type State = { d: number[]; checked: boolean };
const INITIAL: State = { d: [2, 4, 6, 8, 10], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const d = Array.isArray(s.d) && s.d.length === 5 ? s.d.map((v, i) => Math.round(num(v, INITIAL.d[i]!, 1, 10))) : INITIAL.d;
  return { d, checked: s.checked === true };
};

export default function N65MediaMedianaModa() {
  const [state, setState] = useNotebookState("n1e-65", INITIAL, validate);
  const result = state.checked ? checkStats(state.d) : null;

  const pages: NotebookPage[] = [
    {
      title: "La media",
      beats: 3,
      tutor: {
        say: ["La media es lo que tocaría a cada uno si se repartiera todo por igual."],
        doubts: [
          {
            id: "dato",
            label: "¿Tiene que ser uno de los datos?",
            message: "No. La media de 1 y 2 es 1,5, que no está entre los datos.",
          },
        ],
      },
    },
    {
      title: "La mediana",
      beats: 3,
      tutor: {
        say: ["La mediana es el dato del centro cuando los datos están ordenados."],
        doubts: [
          {
            id: "ordenar",
            label: "¿Y si no los ordeno?",
            message: "El del centro de la lista desordenada no significa nada. Primero se ordena.",
          },
        ],
      },
    },
    {
      title: "La moda",
      beats: 2,
      tutor: {
        say: ["La moda es el valor que más se repite."],
        doubts: [
          {
            id: "dos",
            label: "¿Puede haber dos modas?",
            message: "Sí, si dos valores empatan con la mayor frecuencia. Y si no se repite ninguno, no hay moda.",
          },
        ],
      },
    },
    {
      title: "Reto: tres condiciones",
      done: result?.ok === true,
      tutor: {
        say: ["Ajusta las cinco torres para que la media sea 6, la mediana 5 y la moda 4."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Media 6 con cinco datos: suman 30. Moda 4: el 4 aparece dos veces. Mediana 5: ordenados, el del centro es 5.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-65"
      title="Media, mediana y moda"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · repartir por igual">La media</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Cinco datos: 4, 6, 8, 8 y 9. Cada torre tiene tantos bloques como su dato.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Los bloques que sobresalen de 7 (naranja) llenan justo los huecos que faltan hasta 7.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Igualadas, todas las torres miden 7: es la media.</p>
                    <Formula tex="\bar{x} = \dfrac{4 + 6 + 8 + 8 + 9}{5} = \dfrac{35}{5} = 7" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Torres de bloques que se igualan a la media">
                    {MEAN_DATA.map((n, i) => {
                      const h = beat >= 2 ? 7 : n;
                      return (
                        <g key={i}>
                          <Tower i={i} n={Math.min(h, beat >= 1 ? 7 : h)} color={C.curve} />
                          {beat === 1 && n > 7 && <Tower i={i} n={n} from={7} color={C.secant} />}
                          {beat === 1 &&
                            n < 7 &&
                            Array.from({ length: 7 - n }, (_, k) => (
                              <rect key={k} x={colX(i) - W / 2} y={OY - (n + k + 1) * U} width={W} height={U} fill="none" stroke={C.secant} strokeDasharray="4 3" />
                            ))}
                          <text x={colX(i)} y={OY + 20} textAnchor="middle" fontSize={15} fill={C.ink}>
                            {beat >= 2 ? 7 : n}
                          </text>
                        </g>
                      );
                    })}
                    {beat >= 1 && <line x1={50} x2={400} y1={OY - 7 * U} y2={OY - 7 * U} stroke={C.ink} strokeWidth={1.6} strokeDasharray="6 4" />}
                    {beat >= 1 && (
                      <text x={410} y={OY - 7 * U + 5} fontSize={15} fill={C.ink}>
                        7
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1) {
          const odd = [9, 3, 7, 1, 5, 8, 2];
          const sorted = [...odd].sort((a, b) => a - b);
          const even = [4, 6, 8, 8, 9, 10, 10, 10];
          return (
            <>
              <PageHeading eyebrow="Explicar · el dato del centro">La mediana</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Siete datos, desordenados.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se ordenan. El del centro deja tres a cada lado: la mediana es 5.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Con un número par de datos hay dos centrales: la mediana es su media.</p>
                    <Formula tex="Me = \dfrac{8 + 9}{2} = 8{,}5" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Datos ordenados y su valor central">
                    {odd.map((v, i) => (
                      <Chip key={`o${i}`} x={84 + i * 52} y={50} v={String(v)} />
                    ))}
                    {beat >= 1 && sorted.map((v, i) => <Chip key={`s${i}`} x={84 + i * 52} y={140} v={String(v)} on={i === 3} />)}
                    {beat >= 2 && (
                      <>
                        {even.map((v, i) => (
                          <Chip key={`e${i}`} x={58 + i * 52} y={240} v={String(v)} on={i === 3 || i === 4} />
                        ))}
                        <text x={58 + 3.5 * 52} y={290} textAnchor="middle" fontSize={15} fill={C.secant}>
                          8,5
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 2) {
          const f = [1, 2, 3, 4, 5, 6].map((v) => DICE.filter((d) => d === v).length);
          return (
            <>
              <PageHeading eyebrow="Explicar · el que más se repite">La moda</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Diez tiradas de un dado: 1, 5, 3, 1, 2, 6, 4, 1, 4, 3. Cada barra cuenta cuántas veces salió cada cara.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La barra más alta es la del 1: la moda es 1.</p>
                    <Note tone="green">Con variables cualitativas, como el color favorito, la moda es el único de los tres que tiene sentido.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Frecuencias de las caras de un dado">
                    <line x1={40} x2={450} y1={270} y2={270} stroke={C.ink} strokeWidth={1.6} />
                    {f.map((c, i) => {
                      const x = 80 + i * 64;
                      const on = beat >= 1 && i === 0;
                      return (
                        <g key={i}>
                          <rect x={x - 20} y={270 - c * 60} width={40} height={c * 60} fill={on ? `${C.secant}77` : `${C.curve}44`} stroke={on ? C.secant : C.curve} strokeWidth={2} />
                          <text x={x} y={290} textAnchor="middle" fontSize={15} fill={C.ink}>
                            {i + 1}
                          </text>
                          <text x={x} y={262 - c * 60} textAnchor="middle" fontSize={13} fill={C.muted}>
                            {c}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Tres condiciones</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Arrastra la parte de arriba de cada torre para conseguir cinco datos con:</p>
                <Formula tex="\bar{x} = 6 \qquad Me = 5 \qquad Mo = 4" />
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: cinco torres de bloques">
                  <line x1={50} x2={430} y1={OY} y2={OY} stroke={C.ink} strokeWidth={1.6} />
                  {state.d.map((n, i) => (
                    <g key={i}>
                      <Tower i={i} n={n} color={solved ? C.tangent : C.curve} />
                      <text x={colX(i)} y={OY + 20} textAnchor="middle" fontSize={15} fill={C.ink}>
                        {n}
                      </text>
                      <DraggablePoint
                        x={colX(i)}
                        y={OY - n * U}
                        label={`Torre ${i + 1}`}
                        color={solved ? C.tangent : C.point}
                        step={U}
                        onMove={(_, my) => setState((s) => ({ d: s.d.map((v, j) => (j === i ? Math.max(1, Math.min(10, Math.round((OY - my) / U))) : v)), checked: false }))}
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

"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { FractionBar, NotebookFigure } from "./shared";

/** Reto: en la máquina n → 2n + 3, qué entrada da 17. */
type State = { n: number; checked: boolean };
const INITIAL: State = { n: 2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { n: Math.round(num(s.n, 2, 0, 11)), checked: s.checked === true };
};

export const machine = (n: number) => 2 * n + 3;

export function checkMachine(n: number) {
  if (machine(n) === 17) return { ok: true, message: "Conseguido: 2 · 7 + 3 = 17. Para deshacer: 17 − 3 = 14 y 14 : 2 = 7." };
  return { ok: false, message: `Con n = ${n} sale 2 · ${n} + 3 = ${machine(n)}. ${machine(n) < 17 ? "Falta" : "Te pasas"}.` };
}

export default function N37LetrasNumeros() {
  const [state, setState] = useNotebookState("n1e-37", INITIAL, validate);
  const result = state.checked ? checkMachine(state.n) : null;

  const pages: NotebookPage[] = [
    {
      title: "El montón egipcio",
      beats: 3,
      tutor: {
        say: ["Una letra puede guardar el sitio de un número que todavía no conocemos."],
        doubts: [
          {
            id: "algebra",
            label: "¿De dónde viene «álgebra»?",
            message: "Del árabe. Los matemáticos de los siglos VIII y IX llamaban a la incógnita «la cosa».",
          },
        ],
      },
    },
    {
      title: "Una fórmula para todos los casos",
      beats: 3,
      tutor: {
        say: ["Con letras, una sola fórmula sirve para cualquier rectángulo."],
        doubts: [
          {
            id: "suma",
            label: "¿2x + 2y es lo mismo que 2xy?",
            message: "No: el perímetro suma los lados; el área los multiplica.",
          },
        ],
      },
    },
    {
      title: "La regla de una máquina",
      beats: 3,
      tutor: {
        say: ["Con n se describe cualquier número que entre en la máquina: una expresión recoge todos los casos."],
        doubts: [
          {
            id: "sube",
            label: "¿Cuánto sube la salida?",
            message: "Si n sube 1, la salida sube 2: lo que vale el número que multiplica a n.",
          },
        ],
      },
    },
    {
      title: "Reto: deshacer la máquina",
      done: result?.ok === true,
      tutor: {
        say: ["La máquina hace n → 2n + 3. Mueve la entrada n hasta que salga 17."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Deshaz al revés: quita 3 y divide entre 2.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-37"
      title="Letras en vez de números"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · una cantidad desconocida">El montón egipcio</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Un papiro de hacia 1650 a. C.: el montón y un séptimo del montón suman 24. ¿Cuánto es el montón?</p>
                  <Reveal at={0} beat={beat}>
                    <p>Hoy al montón lo llamamos x:</p>
                    <Formula tex="x + \frac{x}{7} = 24" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El montón son 7 séptimos; con un séptimo más, 8 séptimos valen 24. Cada séptimo, 3.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="x = 7 \cdot 3 = 21" />
                    <Note tone="green">Comprobación: 21 + 3 = 24.</Note>
                  </Reveal>
                  <NotebookFigure src="/lesson/algebra/papiro-monton.png" alt="Escriba egipcio con papiro y un montón de grano" />
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="El montón en séptimos más un séptimo">
                    <FractionBar x={30} y={110} w={350} h={54} d={7} n={7} color={C.curve} />
                    <rect x={380} y={110} width={50} height={54} fill={`${C.secant}66`} stroke={C.secant} strokeWidth={2} />
                    <text x={205} y={98} textAnchor="middle" fontSize={15} fill={C.curve}>
                      x (el montón)
                    </text>
                    <text x={405} y={98} textAnchor="middle" fontSize={15} fill={C.secant}>
                      x/7
                    </text>
                    <path d="M30,186 H430" stroke={C.ink} />
                    <text x={230} y={210} textAnchor="middle" fontSize={16} fill={C.ink}>
                      24
                    </text>
                    {beat >= 1 &&
                      Array.from({ length: 8 }, (_, k) => (
                        <text key={k} x={55 + k * 50} y={143} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.ink}>
                          3
                        </text>
                      ))}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · generalizar">Una fórmula para todos los casos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Un campo rectangular mide x de largo e y de ancho.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Para rodearlo con una valla, se suman los cuatro lados:</p>
                    <Formula tex="P = x + y + x + y = 2x + 2y" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Para cubrirlo de césped, se multiplica largo por ancho:</p>
                    <Formula tex="A = x \cdot y" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">2x + 2y no es 2xy: perímetro y área son cosas distintas.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Rectángulo de largo x y ancho y">
                    <rect x={90} y={70} width={300} height={170} fill={beat >= 1 ? `${C.tangent}33` : "#fffef7"} stroke={beat === 0 ? C.secant : C.ink} strokeWidth={beat === 0 ? 5 : 2} />
                    <text x={240} y={60} textAnchor="middle" fontSize={20} fontStyle="italic" fill={C.ink}>
                      x
                    </text>
                    <text x={76} y={162} textAnchor="end" fontSize={20} fontStyle="italic" fill={C.ink}>
                      y
                    </text>
                    <text x={240} y={162} textAnchor="middle" fontSize={20} fill={beat >= 1 ? C.tangent : C.secant}>
                      {beat >= 1 ? "área: x · y" : "valla: 2x + 2y"}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2) {
          const rows = [1, 2, 3, 4, 5];
          return (
            <>
              <PageHeading eyebrow="Explicar · la regla general">La regla de una máquina</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Una máquina devuelve el doble del número que entra, más 3.</p>
                  <Reveal at={0} beat={beat}>
                    <table className="nb-table">
                      <thead>
                        <tr>
                          <th>entra</th>
                          {rows.map((r) => (
                            <th key={r}>{r}</th>
                          ))}
                          <th>n</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>sale</td>
                          {rows.map((r) => (
                            <td key={r}>{machine(r)}</td>
                          ))}
                          <td>{beat >= 1 ? "2n + 3" : "?"}</td>
                        </tr>
                      </tbody>
                    </table>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="n \longrightarrow 2n + 3" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Cada vez que n sube 1, la salida sube 2.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Máquina que dobla y suma 3">
                    <image href="/lesson/notebook/maquina-algebra.png" x={115} y={40} width={250} height={240} preserveAspectRatio="xMidYMid meet" />
                    <text x={240} y={162} textAnchor="middle" fontSize={22} fontWeight={700} fill={C.point}>
                      ·2 +3
                    </text>
                    <path d="M54,158 H126" stroke={C.curve} strokeWidth={3} />
                    <path d="M126,158 l-10,-6 v12 z" fill={C.curve} />
                    <path d="M352,188 H402" stroke={C.secant} strokeWidth={3} />
                    <path d="M402,188 l-10,-6 v12 z" fill={C.secant} />
                    <text x={44} y={165} textAnchor="end" fontSize={22} fontWeight={600} fill={C.curve}>
                      {beat >= 1 ? "n" : "4"}
                    </text>
                    <text x={408} y={195} textAnchor="start" fontSize={20} fontWeight={600} fill={C.secant}>
                      {beat >= 1 ? "2n + 3" : "11"}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        }
        const n = state.n;
        const out = machine(n);
        const solved = result?.ok === true;
        const x0 = 40,
          w = 400;
        const xIn = (v: number) => Math.round((x0 + (v / 11) * w) * 100) / 100;
        const xOut = (v: number) => Math.round((x0 + (v / 25) * w) * 100) / 100;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Deshacer la máquina</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">La máquina hace n → 2n + 3. Arrastra la entrada n hasta que la salida sea 17.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: entrada y salida de la máquina">
                  {[
                    { y: 80, max: 11, f: xIn, label: "entrada n", every: 1 },
                    { y: 230, max: 25, f: xOut, label: "salida", every: 5 },
                  ].map((ax) => (
                    <g key={ax.y}>
                      <line x1={x0 - 10} x2={x0 + w + 14} y1={ax.y} y2={ax.y} stroke={C.ink} strokeWidth={1.6} />
                      {Array.from({ length: ax.max + 1 }, (_, k) => (
                        <g key={k}>
                          <line x1={ax.f(k)} x2={ax.f(k)} y1={ax.y - (k % ax.every === 0 ? 6 : 3)} y2={ax.y + (k % ax.every === 0 ? 6 : 3)} stroke={C.ink} />
                          {k % ax.every === 0 && (
                            <text x={ax.f(k)} y={ax.y + 24} textAnchor="middle" fontSize={13} fill={C.muted}>
                              {k}
                            </text>
                          )}
                        </g>
                      ))}
                      <text x={x0 - 10} y={ax.y - 16} fontSize={13} fill={C.muted}>
                        {ax.label}
                      </text>
                    </g>
                  ))}
                  <line x1={xOut(17)} x2={xOut(17)} y1={214} y2={246} stroke={C.tangent} strokeWidth={3} />
                  <text x={xOut(17)} y={208} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.tangent}>
                    17
                  </text>
                  <line x1={xIn(n)} y1={80} x2={xOut(out)} y2={230} stroke={solved ? C.tangent : C.point} strokeDasharray="5 4" strokeWidth={2} />
                  <circle cx={xOut(out)} cy={230} r={6} fill={solved ? C.tangent : C.secant} />
                  <DraggablePoint
                    x={xIn(n)}
                    y={80}
                    label="n"
                    color={solved ? C.tangent : C.point}
                    step={w / 11}
                    onMove={(px) => {
                      const v = Math.max(0, Math.min(11, Math.round(((px - x0) / w) * 11)));
                      setState((s) => ({ ...s, n: v, checked: false }));
                    }}
                  />
                </svg>
                <p className="nb-caption">La línea une la entrada con su salida. Verde: la salida que buscas.</p>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

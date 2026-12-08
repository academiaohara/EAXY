"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { Ball, DieFace } from "./azar";

const COLORS = [
  { key: "r", name: "roja", plural: "rojas", color: C.derivative },
  { key: "a", name: "azul", plural: "azules", color: C.curve },
  { key: "v", name: "verde", plural: "verdes", color: C.tangent },
] as const;

/** Bolas de una bolsa colocadas en filas de `per` dentro de un tarro. */
function Jar({ counts, x, y, w, h, per = 6, r = 13 }: { counts: number[]; x: number; y: number; w: number; h: number; per?: number; r?: number }) {
  const balls = counts.flatMap((n, c) => Array.from({ length: n }, () => c));
  const gap = (w - 20) / per;
  return (
    <g>
      <path d={`M${x},${y} L${x},${y + h - 16} Q${x},${y + h} ${x + 16},${y + h} L${x + w - 16},${y + h} Q${x + w},${y + h} ${x + w},${y + h - 16} L${x + w},${y}`} fill="#fffef7" stroke={C.muted} strokeWidth={2} />
      {balls.map((c, i) => (
        <Ball key={i} x={x + 10 + gap / 2 + (i % per) * gap} y={y + h - 8 - r - Math.floor(i / per) * (2 * r + 4)} r={r} color={COLORS[c]!.color} />
      ))}
    </g>
  );
}

type State = { n: number[]; checked: boolean };
const INITIAL: State = { n: [1, 1, 1], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const n = Array.isArray(s.n) && s.n.length === 3 ? s.n.map((v) => Math.round(num(v, 1, 0, 10))) : INITIAL.n;
  return { n, checked: s.checked === true };
};

/** Reto: P(roja) = 3/8 y P(azul) = 1/2. */
export function checkBag(n: number[]) {
  const [r, a, v] = n as [number, number, number];
  const total = r + a + v;
  if (total === 0) return { ok: false, message: "La bolsa está vacía." };
  if (r * 8 !== 3 * total) return { ok: false, message: `P(roja) = ${r}/${total}, y tiene que ser 3/8.` };
  if (a * 2 !== total) return { ok: false, message: `P(azul) = ${a}/${total}, y tiene que ser 1/2.` };
  return {
    ok: true,
    message: `Conseguido: ${r} rojas, ${a} azules y ${v} ${v === 1 ? "verde" : "verdes"}. P(roja) = ${total === 8 ? "3/8" : `${r}/${total} = 3/8`} y P(azul) = ${a}/${total} = 1/2.`,
  };
}

export default function N71Laplace() {
  const [state, setState] = useNotebookState("n1e-71", INITIAL, validate);
  const result = state.checked ? checkBag(state.n) : null;

  const pages: NotebookPage[] = [
    {
      title: "Regla de Laplace",
      beats: 2,
      tutor: {
        say: ["Si todos los resultados tienen las mismas opciones, la probabilidad es casos favorables entre casos posibles."],
        doubts: [
          {
            id: "equi",
            label: "¿Y si no son equiprobables?",
            message: "Entonces no vale. Por ejemplo, las sumas de dos dados: el 7 sale mucho más que el 2.",
          },
        ],
      },
    },
    {
      title: "«O» frente a «y»",
      beats: 3,
      tutor: {
        say: ["«A o B» se cumple si pasa al menos uno; «A y B», solo si pasan los dos a la vez."],
        doubts: [
          {
            id: "doble",
            label: "¿Por qué no sumar 3 + 2?",
            message: "Porque el 6 está en los dos: se contaría dos veces.",
          },
        ],
      },
    },
    {
      title: "Una bolsa de bolas",
      beats: 2,
      tutor: {
        say: ["Cada bola es un caso posible; las del color que buscas, los favorables."],
        doubts: [
          {
            id: "anadir",
            label: "¿Qué pasa si añado bolas?",
            message: "Si son de otro color, aumentan los posibles pero no los favorables: la probabilidad baja.",
          },
        ],
      },
    },
    {
      title: "Reto: la bolsa pedida",
      done: result?.ok === true,
      tutor: {
        say: ["Mete y saca bolas hasta que P(roja) = 3/8 y P(azul) = 1/2."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Con 8 bolas: 3 rojas y la mitad azules. ¿Cuántas quedan para el verde?",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-71"
      title="Probabilidad y regla de Laplace"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · favorables entre posibles">Regla de Laplace</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un dado tiene 6 caras con las mismas opciones: son equiprobables. Hay 6 casos posibles.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Para A = «sale par», hay 3 casos favorables:</p>
                    <Formula tex="P(A) = \dfrac{\text{favorables}}{\text{posibles}} = \dfrac{3}{6} = \dfrac{1}{2}" />
                    <Note tone="green">Siempre 0 ≤ P(A) ≤ 1: los favorables nunca superan a los posibles.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Caras del dado con las pares marcadas">
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <DieFace key={n} x={60 + ((n - 1) % 3) * 130} y={50 + Math.floor((n - 1) / 3) * 130} s={90} n={n} on={beat >= 1 && n % 2 === 0} />
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1) {
          const rows = [
            { tex: "A = \\{2, 4, 6\\}", test: (n: number) => n % 2 === 0, color: C.secant },
            { tex: "B = \\{3, 6\\}", test: (n: number) => n % 3 === 0, color: C.curve },
            { tex: "A \\text{ o } B = \\{2, 3, 4, 6\\}", test: (n: number) => n % 2 === 0 || n % 3 === 0, color: C.tangent },
            { tex: "A \\text{ y } B = \\{6\\}", test: (n: number) => n % 6 === 0, color: C.point },
          ];
          const shown = beat === 0 ? [0, 1] : beat === 1 ? [0, 1, 2] : [0, 1, 2, 3];
          return (
            <>
              <PageHeading eyebrow="Explicar · al menos uno o los dos">«O» frente a «y»</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>A = «sale par» y B = «sale múltiplo de 3».</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>«A o B»: vale cualquiera de los dos. El 6, que está en ambos, se cuenta una vez.</p>
                    <Formula tex="P(A \text{ o } B) = \dfrac{4}{6} = \dfrac{2}{3}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>«A y B»: tienen que cumplirse los dos.</p>
                    <Formula tex="P(A \text{ y } B) = \dfrac{1}{6}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Sucesos A, B, A o B y A y B sobre las caras del dado">
                    {shown.map((k, i) => {
                      const r = rows[k]!;
                      return (
                        <g key={r.tex}>
                          <text x={24} y={50 + i * 74} fontSize={18} fontWeight={600} fill={r.color}>
                            {["A", "B", "A o B", "A y B"][k]}
                          </text>
                          {[1, 2, 3, 4, 5, 6].map((n) => (
                            <DieFace key={n} x={110 + (n - 1) * 58} y={24 + i * 74} s={46} n={n} on={r.test(n)} color={r.color} />
                          ))}
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · cada bola, un caso">Una bolsa de bolas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>3 rojas y 2 azules. Se saca una sin mirar:</p>
                    <Formula tex="P(\text{roja}) = \dfrac{3}{5}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si se añaden 5 azules, hay 10 casos posibles y siguen siendo 3 favorables:</p>
                    <Formula tex="P(\text{roja}) = \dfrac{3}{10}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Bolsa con bolas rojas y azules">
                    <Jar counts={beat >= 1 ? [3, 7, 0] : [3, 2, 0]} x={130} y={60} w={220} h={220} per={5} r={18} />
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        const total = state.n.reduce((a, b) => a + b, 0);
        const change = (c: number, d: number) => setState((s) => ({ n: s.n.map((v, j) => (j === c ? Math.max(0, Math.min(10, v + d)) : v)), checked: false }));
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">La bolsa pedida</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Mete y saca bolas para que, al sacar una sin mirar:</p>
                <Formula tex="P(\text{roja}) = \dfrac{3}{8} \qquad P(\text{azul}) = \dfrac{1}{2}" />
                {COLORS.map((c, i) => (
                  <div key={c.key} className="nb-controls" data-notebook-interactive>
                    <button type="button" disabled={state.n[i]! <= 0} onClick={() => change(i, -1)}>
                      Sacar una {c.name}
                    </button>
                    <button type="button" disabled={state.n[i]! >= 10} onClick={() => change(i, 1)}>
                      Meter una {c.name}
                    </button>
                  </div>
                ))}
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: bolsa de bolas de tres colores">
                  <Jar counts={state.n} x={110} y={80} w={260} h={200} per={7} r={14} />
                  <text x={240} y={308} textAnchor="middle" fontSize={14} fill={solved ? C.tangent : C.muted}>
                    {total} {total === 1 ? "bola" : "bolas"}
                  </text>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

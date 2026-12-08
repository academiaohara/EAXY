"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, INK, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { add, div, fr, mul, same, show, sub, type Fr, FracText } from "./frac";

type Op = "+" | "−" | "·" | ":";
/** Calcula una lista de fracciones y operaciones: primero · y :, después + y −. */
export function evaluate(vals: Fr[], ops: Op[]): Fr {
  const v = [...vals],
    o = [...ops];
  for (let i = 0; i < o.length; ) {
    if (o[i] === "·" || o[i] === ":") {
      v.splice(i, 2, o[i] === "·" ? mul(v[i]!, v[i + 1]!) : div(v[i]!, v[i + 1]!));
      o.splice(i, 1);
    } else i++;
  }
  return o.reduce((acc, op, i) => (op === "+" ? add(acc, v[i + 1]!) : sub(acc, v[i + 1]!)), v[0]!);
}

/** Valor con un paréntesis desde el término `a` hasta el `b` (incluidos). */
export function withParens(vals: Fr[], ops: Op[], a: number | null, b: number | null): Fr {
  if (a === null || b === null || b <= a) return evaluate(vals, ops);
  const inner = evaluate(vals.slice(a, b + 1), ops.slice(a, b));
  return evaluate([...vals.slice(0, a), inner, ...vals.slice(b + 1)], [...ops.slice(0, a), ...ops.slice(b)]);
}

/** Reto: 1/2 + 1/3 · 6/5 − 1/5 tiene que valer 4/5. */
export const VALS: Fr[] = [fr(1, 2), fr(1, 3), fr(6, 5), fr(1, 5)];
export const OPS: Op[] = ["+", "·", "−"];
const TARGET = fr(4, 5);

type State = { a: number | null; b: number | null; checked: boolean };
const INITIAL: State = { a: null, b: null, checked: false };
const idx = (v: unknown) => (typeof v === "number" && v >= 0 && v < 4 ? v : null);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const a = idx(s.a),
    b = idx(s.b);
  return { a, b: a !== null && b !== null && b > a ? b : null, checked: s.checked === true };
};

/** Árbol de una operación: las hojas son fracciones y cada nudo, una operación. Lo de abajo se calcula antes. */
type Tree = { v: Fr; hot?: boolean } | { op: Op; l: Tree; r: Tree; hot?: boolean };
const leaf = (n: number, d: number, hot = false): Tree => ({ v: fr(n, d), hot });

function TreeLeaf({ x, y, v, hot }: { x: number; y: number; v: Fr; hot?: boolean }) {
  const color = hot ? C.tangent : C.ink;
  if (v[1] === 1)
    return (
      <text x={x} y={y + 12} textAnchor="middle" fontSize={34} fontWeight={700} fill={color}>
        {show(v)}
      </text>
    );
  return <FracText x={x} y={y} n={v[0]} d={v[1]} size={24} color={color} />;
}

/** Dibuja el árbol con la raíz en (x, y); `spread` separa los hijos del primer nivel. */
function ExprTree({ t, x, y, spread }: { t: Tree; x: number; y: number; spread: number }) {
  if ("v" in t) return <TreeLeaf x={x} y={y} v={t.v} hot={t.hot} />;
  const dy = 80;
  const kids = [
    { c: t.l, cx: x - spread },
    { c: t.r, cx: x + spread },
  ];
  return (
    <g>
      {kids.map(({ c, cx }, i) => {
        // La arista sale del borde del círculo y llega por encima del hijo, sin tocar sus números.
        const ey = y + dy - ("v" in c ? 36 : 19);
        const len = Math.hypot(cx - x, ey - y);
        return (
          <g key={i}>
            <line x1={x + ((cx - x) * 19) / len} y1={y + ((ey - y) * 19) / len} x2={cx} y2={ey} stroke={C.muted} strokeWidth={1.6} />
            <ExprTree t={c} x={cx} y={y + dy} spread={spread / 2} />
          </g>
        );
      })}
      <circle cx={x} cy={y} r={19} fill={t.hot ? `${C.secant}44` : "#fffef7"} stroke={t.hot ? C.secant : C.ink} strokeWidth={t.hot ? 2.6 : 1.6} />
      <text x={x} y={y + 8} textAnchor="middle" fontSize={22} fontWeight={700} fill={t.hot ? C.secant : C.ink}>
        {t.op}
      </text>
    </g>
  );
}

/** Prioridad: 1/2 + 3/4 · 2/3, un árbol por paso. */
const TREES_PRIORITY: Tree[] = [
  { op: "+", l: leaf(1, 2), r: { op: "·", l: leaf(3, 4), r: leaf(2, 3), hot: true } },
  { op: "+", l: leaf(1, 2), r: leaf(1, 2, true), hot: true },
  leaf(1, 1, true),
];
/** Con paréntesis: (1/2 + 1/3) · 6/5. */
const TREES_PARENS: Tree[] = [
  { op: "·", l: { op: "+", l: leaf(1, 2), r: leaf(1, 3), hot: true }, r: leaf(6, 5) },
  { op: "·", l: leaf(5, 6, true), r: leaf(6, 5), hot: true },
  leaf(1, 1, true),
];

export function checkParens(a: number | null, b: number | null) {
  const v = withParens(VALS, OPS, a, b);
  if (same(v, TARGET)) return { ok: true, message: "Conseguido: (1/2 + 1/3) · 6/5 − 1/5 = 5/6 · 6/5 − 1/5 = 1 − 1/5 = 4/5." };
  return {
    ok: false,
    message: `${a === null || b === null ? "Sin paréntesis" : "Así"} vale ${show(v)}, no 4/5. El paréntesis tiene que cambiar qué operación se hace primero.`,
  };
}

export default function E21Combinadas() {
  const [state, setState] = useNotebookState("n2e-21", INITIAL, validate);
  const result = state.checked ? checkParens(state.a, state.b) : null;

  const pages: NotebookPage[] = [
    {
      title: "Prioridad",
      beats: 3,
      tutor: { say: ["Primero paréntesis, después productos y cocientes, y al final sumas y restas. En el árbol, lo que cuelga más abajo se calcula antes."], doubts: [{ id: "izq", label: "¿Y si hay dos productos?", message: "De izquierda a derecha." }] },
    },
    {
      title: "Con paréntesis",
      beats: 3,
      tutor: { say: ["Lo que está entre paréntesis se calcula antes, aunque sea una suma."], doubts: [{ id: "distrib", label: "¿Puedo repartir el producto?", message: "Sí: (1/2 + 1/3) · 6/5 = 1/2 · 6/5 + 1/3 · 6/5. Da lo mismo." }] },
    },
    {
      title: "Con una división",
      beats: 2,
      tutor: { say: ["La división tiene la misma prioridad que el producto."], doubts: [{ id: "cruz", label: "¿Cómo divido?", message: "Producto en cruz: a/b : c/d = (a · d)/(b · c)." }] },
    },
    {
      title: "Reto: dónde va el paréntesis",
      done: result?.ok === true,
      tutor: { say: ["Coloca un paréntesis para que la expresión valga 4/5."], doubts: [{ id: "pista", label: "Dame una pista", message: "Sin paréntesis vale 7/10. Prueba a sumar antes de multiplicar." }] },
    },
  ];

  return (
    <Notebook lessonId="n2e-21" title="Operaciones combinadas" level="2.º de ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · el orden">Prioridad</PageHeading>
              <div className="nb-columns">
                <div>
                  <Formula tex="\dfrac{1}{2} + \dfrac{3}{4} \cdot \dfrac{2}{3}" />
                  <Reveal at={0} beat={beat}>
                    <p>El producto va antes que la suma. En el árbol cuelga más abajo: se calcula primero.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>3/4 · 2/3 = 6/12 = 1/2. Queda 1/2 + 1/2.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>1/2 + 1/2 = 1.</p>
                    <Note tone="red">Sumar primero sería calcular (1/2 + 3/4) · 2/3 = 5/6: otra operación.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Árbol de la operación un medio más tres cuartos por dos tercios">
                    <ExprTree t={TREES_PRIORITY[Math.min(beat, 2)]!} x={220} y={60} spread={100} />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · antes lo de dentro">Con paréntesis</PageHeading>
              <div className="nb-columns">
                <div>
                  <Formula tex="\left(\dfrac{1}{2} + \dfrac{1}{3}\right) \cdot \dfrac{6}{5}" />
                  <Reveal at={0} beat={beat}>
                    <p>El paréntesis baja la suma en el árbol: ahora va antes que el producto.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Dentro: 1/2 + 1/3 = 3/6 + 2/6 = 5/6.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Después: 5/6 · 6/5 = 30/30 = 1.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Árbol de la operación con paréntesis">
                    <ExprTree t={TREES_PARENS[Math.min(beat, 2)]!} x={260} y={60} spread={100} />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2) {
          const x0 = 60,
            w = 360;
          return (
            <>
              <PageHeading eyebrow="Explicar · paréntesis y división">Con una división</PageHeading>
              <div className="nb-columns">
                <div>
                  <Formula tex="\left(\dfrac{2}{3} - \dfrac{1}{6}\right) : \dfrac{1}{4}" />
                  <Reveal at={0} beat={beat}>
                    <p>Dentro: 2/3 − 1/6 = 4/6 − 1/6 = 3/6 = 1/2.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>1/2 : 1/4 = 2: un cuarto cabe dos veces en un medio.</p>
                    <Note tone="green">La división tiene la misma prioridad que el producto.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dos tercios menos un sexto es un medio, y un cuarto cabe dos veces en él">
                    {Array.from({ length: 6 }, (_, k) => (
                      <rect
                        key={k}
                        x={x0 + (k * w) / 6}
                        y={90}
                        width={w / 6}
                        height={44}
                        fill={k < 3 ? `${C.curve}55` : "#fffef7"}
                        stroke={k === 3 ? INK.red : C.ink}
                        strokeOpacity={k === 3 ? 1 : 0.5}
                        strokeDasharray={k === 3 ? "5 4" : undefined}
                      />
                    ))}
                    <rect x={x0} y={90} width={w} height={44} fill="none" stroke={C.ink} strokeWidth={2} />
                    <text x={x0 + (3.5 * w) / 6} y={76} textAnchor="middle" fontSize={14} fontWeight={700} fill={INK.red}>
                      − 1/6
                    </text>
                    <text x={x0 + w / 4} y={76} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.curve}>
                      1/2
                    </text>
                    {beat >= 1 &&
                      [0, 1].map((i) => (
                        <g key={i}>
                          <rect x={x0 + (i * w) / 4} y={170} width={w / 4} height={44} fill={`${C.secant}${i ? "33" : "55"}`} stroke={C.secant} strokeWidth={2} />
                          <text x={x0 + ((i + 0.5) * w) / 4} y={238} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.secant}>
                            {i + 1}
                          </text>
                        </g>
                      ))}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        const { a, b } = state;
        const solved = result?.ok === true;
        const xs = [62, 186, 310, 434];
        const pick = (i: number) =>
          setState((s) => {
            if (s.a === null || s.b !== null || i <= s.a) return { a: i, b: null, checked: false };
            return { ...s, b: i, checked: false };
          });
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reto: dónde va el paréntesis</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Coloca un paréntesis para que la expresión valga 4/5.</p>
                <p className="nb-caption">Pulsa la fracción donde abre el paréntesis y después la fracción donde cierra.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState({ a: null, b: null, checked: false })}>
                    Quitar el paréntesis
                  </button>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: expresión con cuatro fracciones">
                  <g data-notebook-interactive>
                    {VALS.map((v, i) => {
                      const inside = a !== null && (b === null ? i === a : i >= a && i <= b);
                      return (
                        <g
                          key={i}
                          role="button"
                          tabIndex={0}
                          aria-label={`Fracción ${show(v)}`}
                          style={{ cursor: "pointer" }}
                          onClick={() => pick(i)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              pick(i);
                            }
                          }}
                        >
                          <rect x={xs[i]! - 34} y={110} width={68} height={100} rx={10} fill={inside ? `${solved ? C.tangent : C.secant}22` : "#fffef7"} stroke={inside ? (solved ? C.tangent : C.secant) : C.muted} />
                          <FracText x={xs[i]!} y={160} n={v[0]} d={v[1]} size={28} />
                        </g>
                      );
                    })}
                  </g>
                  {OPS.map((o, i) => (
                    <text key={i} x={(xs[i]! + xs[i + 1]!) / 2} y={168} textAnchor="middle" fontSize={28} fill={C.ink}>
                      {o}
                    </text>
                  ))}
                  {a !== null && (
                    <text x={xs[a]! - 41} y={174} textAnchor="middle" fontSize={50} fill={C.secant}>
                      (
                    </text>
                  )}
                  {a !== null && b !== null && (
                    <text x={xs[b]! + 41} y={174} textAnchor="middle" fontSize={50} fill={C.secant}>
                      )
                    </text>
                  )}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

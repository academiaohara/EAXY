"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";

/** Química 2.º Bachillerato · 6 Equilibrio químico · 1. Constante de equilibrio Kc y cociente de reacción Q. */

/** H₂ + I₂ ⇌ 2 HI con 1 mol/L de H₂ y de I₂ al principio; a esta temperatura Kc = 64. */
export const KC = 64;
/** Reto: el avance x (mol/L) en el que Q = Kc → 0,8. */
export const TARGET = 0.8;

type State = { x: number; checked: boolean };
const INITIAL: State = { x: 0.2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.x === "number" && s.x >= 0.05 && s.x <= 0.95 && Math.abs(Math.round(s.x * 20) - s.x * 20) < 1e-9;
  return { x: ok ? (s.x as number) : 0.2, checked: s.checked === true };
};

export const quotient = (x: number) => (2 * x) ** 2 / (1 - x) ** 2;

export function checkEquilibrium(x: number) {
  const q = quotient(x);
  if (Math.abs(x - TARGET) < 1e-9) return { ok: true, message: "Conseguido: con x = 0,8 queda [H₂] = [I₂] = 0,2 y [HI] = 1,6 mol/L. Q = 1,6² / (0,2·0,2) = 64 = Kc: el sistema está en equilibrio y las concentraciones ya no cambian." };
  return { ok: false, message: `Q = ${num(q, 1)} ${q < KC ? "< Kc: todavía hay pocos productos; la reacción sigue hacia la derecha." : "> Kc: demasiados productos; la reacción iría hacia la izquierda."}` };
}

/** Indicador de Q frente a K en escala logarítmica. */
export function QGauge({ x, y, width, q, k, color }: { x: number; y: number; width: number; q: number; k: number; color: string }) {
  const span = 3;
  const t = Math.max(-span, Math.min(span, Math.log10(Math.max(q, 1e-9) / k)));
  const px = x + width / 2 + (t / span) * (width / 2);
  return (
    <g>
      <line x1={x} y1={y} x2={x + width} y2={y} stroke={C.muted} strokeWidth={2} />
      <line x1={x + width / 2} y1={y - 12} x2={x + width / 2} y2={y + 12} stroke={C.ink} strokeWidth={2} />
      <text x={x + width / 2} y={y + 28} textAnchor="middle" fontSize={11} fill={C.ink}>Q = K</text>
      <text x={x} y={y + 28} fontSize={10} fill={C.muted}>Q &lt; K: → derecha</text>
      <text x={x + width} y={y + 28} textAnchor="end" fontSize={10} fill={C.muted}>Q &gt; K: ← izquierda</text>
      <path d={`M${px},${y - 4} l-7,-12 h14 z`} fill={color} />
    </g>
  );
}

export default function L24Kc() {
  const [state, setState] = useNotebookState("qui2b-24", INITIAL, validate);
  const result = state.checked ? checkEquilibrium(state.x) : null;
  const solved = result?.ok === true;
  const color = solved ? C.tangent : C.point;
  const x = state.x;
  const q = quotient(x);
  const B = 100;

  const pages: NotebookPage[] = [
    {
      title: "El equilibrio es dinámico",
      beats: 3,
      tutor: {
        say: ["En una reacción reversible llega un momento en que las dos reacciones van igual de rápido."],
        doubts: [{ id: "para", label: "¿Se para la reacción?", message: "No. Las moléculas siguen reaccionando en los dos sentidos; solo que tantas se forman como se gastan, y las concentraciones dejan de cambiar." }],
      },
    },
    {
      title: "Kc y el cociente Q",
      beats: 3,
      tutor: {
        say: ["Kc es un número fijo a cada temperatura; Q tiene la misma forma pero con las concentraciones del momento."],
        doubts: [{ id: "solidos", label: "¿Entran sólidos y líquidos?", message: "No: su concentración es constante y queda incluida en K. Solo entran gases y especies disueltas." }],
      },
    },
    {
      title: "Hasta que Q = Kc",
      done: solved,
      tutor: {
        say: ["Avanza la reacción del H₂ con el I₂ hasta que el sistema llegue al equilibrio."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Si avanza x, quedan 1 − x de H₂ y de I₂ y se forman 2x de HI. Mira la flecha del indicador." }],
      },
    },
  ];

  return (
    <Notebook lessonId="qui2b-24" title="Constante de equilibrio" level="Química; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explorar; dos sentidos">El equilibrio es dinámico</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Al mezclar H₂ e I₂, la reacción directa empieza rápida y se va frenando a medida que se gastan.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Mientras, la inversa (2 HI → H₂ + I₂) arranca de cero y se acelera.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Cuando las dos velocidades se igualan, se alcanza el <strong>equilibrio</strong>: las concentraciones se mantienen constantes.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Velocidades directa e inversa frente al tiempo">
                    <line x1={60} y1={30} x2={60} y2={260} stroke={C.muted} />
                    <line x1={60} y1={260} x2={440} y2={260} stroke={C.muted} />
                    <text x={66} y={28} fontSize={10} fill={C.muted}>velocidad</text>
                    <text x={440} y={278} textAnchor="end" fontSize={10} fill={C.muted}>t</text>
                    <path d={Array.from({ length: 39 }, (_, i) => `${i ? "L" : "M"}${60 + i * 10},${(260 - (60 + 150 * Math.exp(-i / 7))).toFixed(1)}`).join(" ")} fill="none" stroke={C.secant} strokeWidth={2.4} />
                    <text x={80} y={50} fontSize={11} fill={C.secant}>directa</text>
                    {beat >= 1 && (
                      <g>
                        <path d={Array.from({ length: 39 }, (_, i) => `${i ? "L" : "M"}${60 + i * 10},${(260 - 60 * (1 - Math.exp(-i / 7))).toFixed(1)}`).join(" ")} fill="none" stroke={C.curve} strokeWidth={2.4} />
                        <text x={100} y={250} fontSize={11} fill={C.curve}>inversa</text>
                      </g>
                    )}
                    {beat >= 2 && (
                      <g>
                        <line x1={300} y1={30} x2={300} y2={260} stroke={C.muted} strokeDasharray="4 3" />
                        <text x={370} y={180} textAnchor="middle" fontSize={12} fill={C.ink}>equilibrio</text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Demostrar; ley de acción de masas">Kc y el cociente Q</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Para a A + b B ⇌ c C + d D, en el equilibrio:</p>
                    <Formula tex="K_c = \dfrac{[\text{C}]^c\,[\text{D}]^d}{[\text{A}]^a\,[\text{B}]^b}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El cociente <em>Q</em> se calcula igual con las concentraciones de cualquier momento.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Q &lt; K: avanza hacia los productos. Q &gt; K: retrocede hacia los reactivos. Q = K: equilibrio.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Indicador del cociente de reacción frente a la constante">
                    <QGauge x={60} y={150} width={360} q={beat >= 2 ? 64 : beat >= 1 ? 4 : 0.5} k={64} color={beat >= 2 ? C.tangent : C.point} />
                    <text x={240} y={80} textAnchor="middle" fontSize={13} fill={C.ink}>{beat >= 2 ? "Q = K: equilibrio" : "Q < K: avanza →"}</text>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Hasta que Q = Kc</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">En un recipiente de 1 L se ponen 1 mol de H₂ y 1 mol de I₂. Para H₂ + I₂ ⇌ 2 HI, a esta temperatura Kc = 64. Avanza la reacción hasta el equilibrio.</p>
                <p className="nb-caption">Arrastra el punto de la escala del avance x (mol/L).</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: avance de la reacción hasta el equilibrio">
                  <line x1={80} y1={200} x2={400} y2={200} stroke={C.muted} />
                  {[
                    ["H₂", 1 - x, C.secant],
                    ["I₂", 1 - x, C.point],
                    ["HI", 2 * x, C.curve],
                  ].map(([name, c, col], i) => (
                    <g key={name as string}>
                      <rect x={110 + i * 100} y={200 - (c as number) * B} width={50} height={(c as number) * B} fill={`${col}99`} />
                      <text x={135 + i * 100} y={194 - (c as number) * B} textAnchor="middle" fontSize={11} fill={C.ink}>{num(c as number, 2)}</text>
                      <text x={135 + i * 100} y={216} textAnchor="middle" fontSize={12} fill={C.ink}>{hsub(name as string)}</text>
                    </g>
                  ))}
                  <text x={440} y={40} textAnchor="end" fontSize={14} fill={color}>{`Q = ${num(q, 1)}`}</text>
                  <QGauge x={70} y={248} width={340} q={q} k={KC} color={color} />
                  <Scale x0={180} y={306} width={180} min={0.05} max={0.95} step={0.05} value={x} label="x" unit="mol/L" color={C.point} onChange={(v) => { const r = Math.round(v * 20) / 20; setState((s) => (s.x === r ? s : { x: r, checked: false })); }} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

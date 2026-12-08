"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "./movimiento";
import { Arrow, Block } from "./fuerzas";

/** Física y Química 2.º ESO · 07 Las fuerzas · 5. Resultante y equilibrio de fuerzas. */

/** Fuerzas fijas sobre la caja (positivas hacia la derecha) y escala del dibujo. */
export const FIXED = [-70, 40] as const;
const PXN = 2.5;
const CX = 240;

type State = { third: number; checked: boolean };
const INITIAL: State = { third: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.third === "number" && Number.isInteger(s.third / 10) && s.third >= -60 && s.third <= 60;
  return { third: ok ? (s.third as number) : 0, checked: s.checked === true };
};

export const resultant = (forces: readonly number[]) => forces.reduce((a, b) => a + b, 0);

const sense = (v: number) => (v > 0 ? "hacia la derecha" : "hacia la izquierda");

export function checkBalance(third: number) {
  const r = resultant([...FIXED, third]);
  if (r === 0) return { ok: true, message: "Conseguido: 30 N hacia la derecha. 40 + 30 = 70: las fuerzas de cada lado se compensan y la resultante es 0." };
  return { ok: false, message: `La resultante es de ${Math.abs(r)} N ${sense(r)}: la caja aún no está en equilibrio.` };
}

/** Caja con fuerzas horizontales aplicadas en su centro. */
function Box({ forces, labels, y = 170 }: { forces: number[]; labels?: string[]; y?: number }) {
  return (
    <g>
      <Block x={CX} y={y + 28} />
      {forces.map((f, i) =>
        f === 0 ? null : (
          <Arrow key={i} x1={CX + Math.sign(f) * 40} y1={y - 8 + i * 16} x2={CX + Math.sign(f) * 40 + f * PXN} y2={y - 8 + i * 16} color={i === 2 ? C.secant : C.curve} label={labels?.[i] ?? `${Math.abs(f)} N`} />
        ),
      )}
    </g>
  );
}

export default function L34Resultante() {
  const [state, setState] = useNotebookState("fq2-34", INITIAL, validate);
  const result = state.checked ? checkBalance(state.third) : null;
  const r = resultant([...FIXED, state.third]);

  const pages: NotebookPage[] = [
    {
      title: "Fuerzas en la misma dirección",
      beats: 2,
      tutor: {
        say: ["La resultante es la única fuerza que produce el mismo efecto que todas juntas."],
        doubts: [{ id: "sentido", label: "¿Hacia dónde va la resultante?", message: "Si las fuerzas son opuestas, hacia el lado de la mayor." }],
      },
    },
    {
      title: "Equilibrio",
      beats: 2,
      tutor: {
        say: ["Si la resultante es cero, las fuerzas se compensan: el cuerpo está en equilibrio."],
        doubts: [{ id: "quieto", label: "¿Equilibrio es estar quieto?", message: "Quieto o moviéndose en línea recta a velocidad constante. Lo que no cambia es su movimiento." }],
      },
    },
    {
      title: "Equilibra la caja",
      done: result?.ok === true,
      tutor: {
        say: ["Sobre la caja tiran 70 N hacia la izquierda y 40 N hacia la derecha. Añade una tercera fuerza que la deje en equilibrio."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Calcula primero la resultante de las dos fuerzas. La tercera tiene que ser igual y de sentido contrario." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-34" title="Resultante y equilibrio de fuerzas" level="Física y Química · 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · sumar y restar">Fuerzas en la misma dirección</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Mismo sentido:</strong> se suman.</p>
                    <Formula tex="R = 30 + 20 = 50\ \text{N}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Sentidos opuestos:</strong> se restan y la resultante va hacia el lado de la mayor.</p>
                    <Formula tex="R = 50 - 20 = 30\ \text{N}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Suma de fuerzas en la misma dirección">
                    {beat === 0 ? (
                      <>
                        <Box forces={[30, 20]} y={110} />
                        <Arrow x1={CX + 40} y1={250} x2={CX + 40 + 50 * PXN} y2={250} color={C.tangent} label="R = 50 N" />
                      </>
                    ) : (
                      <>
                        <Box forces={[50, -20]} y={110} />
                        <Arrow x1={CX + 40} y1={250} x2={CX + 40 + 30 * PXN} y2={250} color={C.tangent} label="R = 30 N" />
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · resultante nula">Equilibrio</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En una cuerda tiran dos equipos con 300 N cada uno. La resultante es 300 − 300 = 0 N.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La cuerda no se mueve: está en <strong>equilibrio</strong>. Si un equipo tira más, gana su lado.</p>
                    <Note tone="green">Equilibrio: resultante igual a cero.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Juego de la cuerda en equilibrio">
                    <line x1={80} x2={400} y1={160} y2={160} stroke={C.ink} strokeWidth={3} />
                    <line x1={CX} x2={CX} y1={140} y2={180} stroke={C.secant} strokeWidth={3} />
                    <Arrow x1={140} y1={130} x2={60} y2={130} color={C.curve} label="300 N" />
                    <Arrow x1={340} y1={130} x2={420} y2={130} color={C.derivative} label="300 N" />
                    {beat >= 1 && (
                      <text x={CX} y={220} textAnchor="middle" fontSize={15} fill={C.tangent}>
                        R = 0 N
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Equilibra la caja</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Sobre la caja tiran 70 N hacia la izquierda y 40 N hacia la derecha. Añade una tercera fuerza que la deje en equilibrio.</p>
                <p className="nb-caption">Arrastra a izquierda o derecha la punta de la flecha de arriba, la tercera fuerza. La resultante aparece abajo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: tercera fuerza para equilibrar la caja">
                  <Box forces={[...FIXED]} y={150} />
                  <line x1={CX} x2={CX} y1={62} y2={122} stroke={C.muted} strokeDasharray="4 4" />
                  <circle cx={CX} cy={62} r={4} fill={C.muted} />
                  <Arrow x1={CX} y1={62} x2={CX + state.third * PXN} y2={62} color={C.secant} label={state.third === 0 ? undefined : `${Math.abs(state.third)} N`} />
                  {r === 0 ? (
                    <text x={CX} y={260} textAnchor="middle" fontSize={15} fill={solved ? C.tangent : C.ink}>
                      R = 0 N
                    </text>
                  ) : (
                    <Arrow x1={CX} y1={260} x2={CX + r * PXN} y2={260} color={C.derivative} label={`R = ${num(Math.abs(r))} N`} />
                  )}
                  <DraggablePoint
                    x={CX + state.third * PXN}
                    y={62}
                    label={`Tercera fuerza: ${Math.abs(state.third)} N ${state.third === 0 ? "" : sense(state.third)}`.trim()}
                    color={C.secant}
                    step={10 * PXN}
                    onMove={(mx) => {
                      const v = Math.max(-60, Math.min(60, Math.round((mx - CX) / PXN / 10) * 10));
                      setState((s) => (s.third === v ? s : { third: v, checked: false }));
                    }}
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

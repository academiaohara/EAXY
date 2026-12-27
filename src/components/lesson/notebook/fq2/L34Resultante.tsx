"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "./movimiento";
import { Arrow, Block } from "./fuerzas";

/** Física y Química 2.º ESO · 07 Las fuerzas · 5. Resultante y equilibrio de fuerzas. */

/** Fuerzas fijas sobre la caja (positivas hacia la derecha) y escala del dibujo. */
export const FIXED = [-70, 40] as const;
const PXN = 2.1;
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

/** Caja con fuerzas horizontales aplicadas y etiquetas sin solape. */
function Box({ forces, labels, y = 148 }: { forces: number[]; labels?: string[]; y?: number }) {
  const sameSideRight = forces.length === 2 && forces[0] > 0 && forces[1] > 0;
  return (
    <g>
      <line x1={34} x2={446} y1={y + 28} y2={y + 28} stroke={C.ink} strokeOpacity={0.25} strokeWidth={1.5} />
      <Block x={CX} y={y + 28} w={76} h={54} label="caja" />
      {forces.map((f, i) => {
        if (f === 0) return null;
        const dir = Math.sign(f);
        const x1 = CX + dir * 38;
        const x2 = x1 + f * PXN;
        const fy = sameSideRight ? (i === 0 ? y - 10 : y + 12) : y;
        const side = sameSideRight && i === 1 ? "right" : "above";
        return <Arrow key={i} x1={x1} y1={fy} x2={x2} y2={fy} color={dir < 0 ? C.derivative : C.curve} label={labels?.[i] ?? `${Math.abs(f)} N`} labelSide={side} />;
      })}
    </g>
  );
}

/** Persona esquemática tirando de la cuerda en (x, y) orientada hacia `dir` (-1 izq, +1 der). */
function Puller({ x, y, dir, color }: { x: number; y: number; dir: 1 | -1; color: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${dir} 1)`} stroke={C.ink} strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d="M-7 -7 L-16 11 H-10 M-7 -7 L4 0 L9 11 H14" strokeWidth={5} />
      <path d="M-7 -8 L-13 -26" stroke={color} strokeWidth={13} />
      <circle cx={-15} cy={-37} r={7} fill="#f3bf97" strokeWidth={1.5} />
      <path d="M-22 -35 Q-25 -45 -16 -46 Q-9 -46 -8 -40 H-17 V-35 Z" fill={C.ink} />
      <path d="M-12 -24 L1 -15 L15 -12" stroke={color} strokeWidth={6} />
      <circle cx={17} cy={-12} r={3.5} fill="#f3bf97" />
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
    <Notebook lessonId="fq2-34" title="Resultante y equilibrio de fuerzas" level="Física y Química; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; sumar y restar">Fuerzas en la misma dirección</PageHeading>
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
                    <text x={240} y={32} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink}>
                      {beat === 0 ? "Mismo sentido: se suman" : "Sentidos opuestos: se restan"}
                    </text>

                    {beat === 0 ? <Box forces={[30, 20]} y={108} /> : <Box forces={[50, -20]} y={108} />}

                    {/* Separador */}
                    <line x1={40} x2={440} y1={178} y2={178} stroke={C.muted} strokeDasharray="5 4" strokeOpacity={0.55} />
                    <rect x={118} y={166} width={244} height={24} rx={12} fill="#fffef7" stroke={`${C.tangent}77`} />
                    <text x={240} y={182} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.tangent}>
                      equivale a una sola fuerza (resultante)
                    </text>

                    {/* Caja equivalente abajo */}
                    <line x1={34} x2={446} y1={266} y2={266} stroke={C.ink} strokeOpacity={0.25} strokeWidth={1.5} />
                    <Block x={CX} y={266} w={70} h={46} label="caja" />
                    <Arrow x1={CX + 35} y1={242} x2={CX + 35 + (beat === 0 ? 50 : 30) * PXN} y2={242} color={C.tangent} label={beat === 0 ? "R = 50 N" : "R = 30 N"} labelSide="above" width={3.4} />
                    <text x={240} y={298} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink}>
                      {beat === 0 ? "R = 30 + 20 = 50 N →" : "R = 50 − 20 = 30 N →"}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; resultante nula">Equilibrio</PageHeading>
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
                    <line x1={CX} x2={CX} y1={52} y2={212} stroke={C.muted} strokeDasharray="5 4" />
                    <text x={CX} y={42} textAnchor="middle" fontSize={12} fill={C.muted}>
                      marca central (no se mueve)
                    </text>

                    {/* Cuerda trenzada */}
                    <line x1={76} x2={404} y1={154} y2={154} stroke="#8a6d4b" strokeWidth={5} strokeLinecap="round" />
                    <line x1={76} x2={404} y1={154} y2={154} stroke="#d4b483" strokeWidth={2} strokeDasharray="6 6" />
                    <path d={`M${CX},138 v34 l-7,-7 v-20 z`} fill={C.derivative} stroke={C.ink} strokeWidth={1.2} />

                    {/* Tiradores de cada equipo */}
                    <Puller x={96} y={166} dir={1} color={C.curve} />
                    <Puller x={384} y={166} dir={-1} color={C.derivative} />

                    {/* Equipos y fuerzas */}
                    <text x={96} y={204} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.curve}>
                      Equipo A
                    </text>
                    <Arrow x1={174} y1={104} x2={64} y2={104} color={C.curve} label="300 N" labelSide="above" width={3.4} />

                    <text x={384} y={204} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.derivative}>
                      Equipo B
                    </text>
                    <Arrow x1={306} y1={104} x2={416} y2={104} color={C.derivative} label="300 N" labelSide="above" width={3.4} />

                    {beat >= 1 && (
                      <g>
                        <rect x={98} y={240} width={284} height={34} rx={17} fill="#e7f5ec" stroke={C.tangent} strokeWidth={1.5} />
                        <text x={CX} y={262} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.tangent}>
                          R = 300 − 300 = 0 N · equilibrio
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Equilibra la caja</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Sobre la caja tiran 70 N hacia la izquierda y 40 N hacia la derecha. Añade una tercera fuerza que la deje en equilibrio.</p>
                <p className="nb-caption">Arrastra a izquierda o derecha la punta de la flecha de arriba, la tercera fuerza. La resultante aparece abajo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: tercera fuerza para equilibrar la caja">
                  {/* Tercera fuerza arriba */}
                  <rect x={96} y={12} width={288} height={24} rx={12} fill="#fffef7" stroke={`${C.secant}77`} />
                  <text x={CX} y={28} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.secant}>
                    {`3.ª fuerza: ${state.third === 0 ? "0 N (arrastra)" : `${Math.abs(state.third)} N ${sense(state.third)}`}`}
                  </text>

                  <line x1={CX} x2={CX} y1={60} y2={116} stroke={C.muted} strokeDasharray="4 4" />
                  <circle cx={CX} cy={60} r={4.5} fill={C.ink} />
                  {[-6, -4, -2, 0, 2, 4, 6].map((step) => (
                    <g key={step} transform={`translate(${CX + step * 10 * PXN} 78)`}>
                      <path d="M0 -5 V0" stroke={C.muted} />
                      <text y={15} textAnchor="middle" fontSize={12} fill={C.muted}>{step > 0 ? "+" : ""}{step * 10}</text>
                    </g>
                  ))}
                  <Arrow x1={CX} y1={60} x2={CX + state.third * PXN} y2={60} color={C.secant} width={3.2} />

                  {/* Fuerzas fijas */}
                  <Box forces={[...FIXED]} y={146} />

                  {/* Resultante abajo */}
                  <rect x={28} y={214} width={424} height={86} rx={12} fill={r === 0 ? "#e7f5ec" : "#fffef7"} stroke={r === 0 ? C.tangent : `${C.muted}66`} />
                  {r === 0 ? (
                    <g>
                      <circle cx={CX} cy={244} r={11} fill="#fffef7" stroke={C.tangent} strokeWidth={2.2} />
                      <text x={CX} y={248} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.tangent}>
                        0
                      </text>
                      <text x={CX} y={282} textAnchor="middle" fontSize={14} fontWeight={700} fill={solved ? C.tangent : C.ink}>
                        R = 0 N · caja en equilibrio
                      </text>
                    </g>
                  ) : (
                    <g>
                      <Arrow x1={CX} y1={244} x2={CX + r * PXN} y2={244} color={C.derivative} width={3.2} />
                      <text x={CX} y={282} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.derivative}>
                        {`resultante: ${num(Math.abs(r))} N ${sense(r)}`}
                      </text>
                    </g>
                  )}

                  <DraggablePoint
                    x={CX + state.third * PXN}
                    y={60}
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

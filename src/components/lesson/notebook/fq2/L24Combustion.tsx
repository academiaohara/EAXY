"use client";

import type { ReactNode } from "react";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Rail } from "./atomo";

/** Física y Química 2.º ESO · 05 Cambios físicos y químicos · 4. Combustión y oxidación. */

/** Reto: 5 g de hierro se oxidan y dan 7 g de óxido. ¿Cuánto oxígeno se ha unido? */
export const IRON = 5;
export const OXIDE = 7;
type State = { oxygen: number; checked: boolean };
const INITIAL: State = { oxygen: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const o = typeof s.oxygen === "number" && Number.isInteger(s.oxygen) && s.oxygen >= 0 && s.oxygen <= 5 ? s.oxygen : 0;
  return { oxygen: o, checked: s.checked === true };
};

export function checkOxygen(oxygen: number) {
  if (IRON + oxygen === OXIDE) return { ok: true, message: "Conseguido: 5 g de hierro + 2 g de oxígeno = 7 g de óxido. El óxido pesa más porque el hierro ha tomado oxígeno del aire." };
  if (IRON + oxygen < OXIDE) return { ok: false, message: `Con ${oxygen} g de oxígeno el platillo derecho suma ${IRON + oxygen} g: aún pesa menos que el óxido.` };
  return { ok: false, message: `Con ${oxygen} g de oxígeno el platillo derecho suma ${IRON + oxygen} g: ahora pesa más que el óxido.` };
}

/** Balanza de dos platillos: inclina según la diferencia de masas. */
function Balance({ left, right, leftLabel, children }: { left: number; right: number; leftLabel: string; children?: ReactNode }) {
  const tilt = Math.max(-1, Math.min(1, (right - left) / 3)) * 18;
  const ly = 120 - tilt;
  const ry = 120 + tilt;
  return (
    <g>
      <path d="M240,120 v130 M200,250 h80" stroke={C.ink} strokeWidth={3} />
      <line x1={110} y1={ly} x2={370} y2={ry} stroke={C.ink} strokeWidth={3} />
      <circle cx={240} cy={120} r={5} fill={C.ink} />
      <path d={`M110,${ly} l-30,50 h60 z`} fill="none" stroke={C.muted} />
      <path d={`M370,${ry} l-30,50 h60 z`} fill="none" stroke={C.muted} />
      <rect x={82} y={ly + 22} width={56} height={26} rx={4} fill={`${C.derivative}55`} stroke={C.derivative} />
      <text x={110} y={ly + 40} textAnchor="middle" fontSize={12} fill={C.ink}>
        {leftLabel}
      </text>
      <g transform={`translate(0 ${ry - 120})`}>{children}</g>
    </g>
  );
}

export default function L24Combustion() {
  const [state, setState] = useNotebookState("fq2-24", INITIAL, validate);
  const result = state.checked ? checkOxygen(state.oxygen) : null;

  const pages: NotebookPage[] = [
    {
      title: "La combustión",
      beats: 2,
      tutor: {
        say: ["Una combustión es una reacción rápida con oxígeno que desprende energía en forma de luz y calor."],
        doubts: [{ id: "productos", label: "¿Qué sale al quemar?", message: "Al quemar combustibles con carbono e hidrógeno salen dióxido de carbono y agua." }],
      },
    },
    {
      title: "El triángulo del fuego",
      beats: 3,
      tutor: {
        say: ["Para que haya fuego hacen falta tres cosas a la vez."],
        doubts: [{ id: "apagar", label: "¿Cómo se apaga un fuego?", message: "Quitando un lado del triángulo: tapar quita el oxígeno, el agua enfría y cortar el gas retira el combustible." }],
      },
    },
    {
      title: "Pesa la oxidación",
      done: result?.ok === true,
      tutor: {
        say: ["Un clavo de 5 g se oxida y el óxido pesa 7 g. Equilibra la balanza con pesas de oxígeno."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "La masa se conserva: hierro + oxígeno = óxido." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-24" title="Combustión y oxidación" level="Física y Química · 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · arder">La combustión</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El gas de la cocina es metano. Al arder reacciona con el oxígeno del aire:</p>
                    <Formula tex="\mathrm{CH_4} + 2\,\mathrm{O_2} \to \mathrm{CO_2} + 2\,\mathrm{H_2O}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Es rápida y desprende mucha energía: luz y calor. Por eso se usa para cocinar, calentar o mover motores.</p>
                    <Note tone="blue">El CO₂ que sale contribuye al efecto invernadero.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Llama de un quemador de gas">
                    <rect x={190} y={240} width={100} height={24} rx={4} fill="#fffef7" stroke={C.ink} strokeWidth={2} />
                    <path d="M240,236 c-40,-30 -30,-80 0,-130 c30,50 40,100 0,130 z" fill={`${C.secant}44`} stroke={C.secant} strokeWidth={2} />
                    <path d="M240,232 c-16,-16 -12,-40 0,-64 c12,24 16,48 0,64 z" fill={`${C.curve}55`} stroke={C.curve} />
                    {beat >= 1 && (
                      <>
                        <text x={330} y={120} fontSize={14} fill={C.ink}>
                          CO₂ + H₂O
                        </text>
                        <path d="M270,130 l50,-14" stroke={C.muted} />
                        <text x={120} y={160} fontSize={14} fill={C.secant}>
                          luz y calor
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1) {
          const sides = [
            { label: "combustible", x1: 240, y1: 50, x2: 90, y2: 270, tx: 130, ty: 150 },
            { label: "comburente (O₂)", x1: 240, y1: 50, x2: 390, y2: 270, tx: 350, ty: 150 },
            { label: "energía de activación", x1: 90, y1: 270, x2: 390, y2: 270, tx: 240, ty: 300 },
          ];
          return (
            <>
              <PageHeading eyebrow="Explicar · tres condiciones">El triángulo del fuego</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Combustible:</strong> lo que arde (madera, gas, papel).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Comburente:</strong> el oxígeno del aire.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p><strong>Energía de activación:</strong> una chispa o una llama que inicie la reacción.</p>
                    <Note tone="green">Si falta uno de los tres, el fuego se apaga.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Triángulo del fuego">
                    {sides.map((s, i) => (
                      <g key={s.label} opacity={beat >= i ? 1 : 0.15}>
                        <line x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} stroke={C.secant} strokeWidth={5} strokeLinecap="round" />
                        <text x={s.tx} y={s.ty} textAnchor="middle" fontSize={14} fill={C.ink}>
                          {s.label}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Pesa la oxidación</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">La oxidación es una reacción lenta con oxígeno. Un clavo de 5 g se ha oxidado y el óxido pesa 7 g.</p>
                <p className="nb-caption">Arrastra el punto del carril para poner pesas de 1 g de oxígeno junto al hierro hasta equilibrar la balanza.</p>
                <Formula tex={`${IRON}\\ \\text{g} + ${state.oxygen}\\ \\text{g} \\;\\text{frente a}\\; ${OXIDE}\\ \\text{g}`} />
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: balanza con óxido de hierro frente a hierro y oxígeno">
                  <Balance left={OXIDE} right={IRON + state.oxygen} leftLabel="óxido 7 g">
                    <rect x={330} y={142} width={34} height={26} rx={4} fill={`${C.ink}22`} stroke={C.ink} />
                    <text x={347} y={160} textAnchor="middle" fontSize={11} fill={C.ink}>
                      Fe 5
                    </text>
                    {Array.from({ length: state.oxygen }, (_, i) => (
                      <rect key={i} x={368 + (i % 3) * 12} y={156 - Math.floor(i / 3) * 12} width={10} height={10} fill={solved ? C.tangent : C.curve} />
                    ))}
                  </Balance>
                  <Rail x0={300} y={290} width={120} value={state.oxygen} max={5} label="O (g)" color={solved ? C.tangent : C.curve} onChange={(v) => setState((s) => (s.oxygen === v ? s : { oxygen: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

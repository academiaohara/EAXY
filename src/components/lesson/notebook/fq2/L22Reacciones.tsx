"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { arrowHeadPath, C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { Piece } from "./atomo";

/** Física y Química 2.º ESO · 05 Cambios físicos y químicos · 2. Las reacciones químicas: reactivos y productos. */

/** Reto: con 4 moléculas de H₂, ¿cuántas de O₂ hacen falta y cuántas de H₂O salen? (2 H₂ + O₂ → 2 H₂O) */
export const H2 = 4;
type State = { o2: number; h2o: number; checked: boolean };
const INITIAL: State = { o2: 4, h2o: 2, checked: false };
const n = (v: unknown, d: number) => (typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= 8 ? v : d);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { o2: n(s.o2, 4), h2o: n(s.h2o, 2), checked: s.checked === true };
};

export function checkAmounts(o2: number, h2o: number) {
  if (o2 === 2 && h2o === 4) return { ok: true, message: "Conseguido: 4 H₂ + 2 O₂ → 4 H₂O. Es la ecuación multiplicada por 2: 8 H y 4 O a cada lado." };
  if (o2 !== 2) return { ok: false, message: `Por cada 2 H₂ se gasta 1 O₂. Con 4 H₂ hacen falta 2 O₂, y has puesto ${o2}.` };
  return { ok: false, message: `Cada H₂ da una H₂O: con 4 H₂ salen 4 H₂O, y has puesto ${h2o}.` };
}

/** Molécula pequeña: dos bolas iguales (H₂, O₂) o un O con dos H (H₂O) con enlaces y brillo 3D. */
function Mol({ x, y, kind }: { x: number; y: number; kind: "H2" | "O2" | "H2O" }) {
  if (kind === "H2")
    return (
      <g>
        <line x1={x - 7} y1={y} x2={x + 7} y2={y} stroke="#6b5a45" strokeWidth={2.8} strokeLinecap="round" />
        <circle cx={x - 7} cy={y} r={6.5} fill={C.curve} stroke="#123a7a" strokeWidth={1} />
        <circle cx={x - 9} cy={y - 2} r={1.8} fill="#ffffff" opacity={0.45} />
        <circle cx={x + 7} cy={y} r={6.5} fill={C.curve} stroke="#123a7a" strokeWidth={1} />
        <circle cx={x + 5} cy={y - 2} r={1.8} fill="#ffffff" opacity={0.45} />
      </g>
    );
  if (kind === "O2")
    return (
      <g>
        <line x1={x - 9} y1={y - 2.2} x2={x + 9} y2={y - 2.2} stroke="#6b5a45" strokeWidth={2} strokeLinecap="round" />
        <line x1={x - 9} y1={y + 2.2} x2={x + 9} y2={y + 2.2} stroke="#6b5a45" strokeWidth={2} strokeLinecap="round" />
        <circle cx={x - 9} cy={y} r={9} fill="#d0482f" stroke="#8f2918" strokeWidth={1.1} />
        <circle cx={x - 11.8} cy={y - 2.8} r={2.5} fill="#ffffff" opacity={0.4} />
        <circle cx={x + 9} cy={y} r={9} fill="#d0482f" stroke="#8f2918" strokeWidth={1.1} />
        <circle cx={x + 6.2} cy={y - 2.8} r={2.5} fill="#ffffff" opacity={0.4} />
      </g>
    );
  return (
    <g>
      <line x1={x} y1={y - 2} x2={x - 10} y2={y + 8} stroke="#6b5a45" strokeWidth={2.6} strokeLinecap="round" />
      <line x1={x} y1={y - 2} x2={x + 10} y2={y + 8} stroke="#6b5a45" strokeWidth={2.6} strokeLinecap="round" />
      <circle cx={x} cy={y - 2} r={9} fill="#d0482f" stroke="#8f2918" strokeWidth={1.1} />
      <circle cx={x - 2.8} cy={y - 4.8} r={2.4} fill="#ffffff" opacity={0.4} />
      <circle cx={x - 10} cy={y + 8} r={5.8} fill={C.curve} stroke="#123a7a" strokeWidth={1} />
      <circle cx={x - 11.8} cy={y + 6.2} r={1.6} fill="#ffffff" opacity={0.45} />
      <circle cx={x + 10} cy={y + 8} r={5.8} fill={C.curve} stroke="#123a7a" strokeWidth={1} />
      <circle cx={x + 8.2} cy={y + 6.2} r={1.6} fill="#ffffff" opacity={0.45} />
    </g>
  );
}

function Group({ x, count, kind, label, w = 88 }: { x: number; count: number; kind: "H2" | "O2" | "H2O"; label: string; w?: number }) {
  const rows = Math.ceil(count / 2);
  const stepY = rows > 3 ? 34 : 50;
  const cx = x + w / 2;
  const y0 = 117 - (rows - 1) * stepY / 2;
  return (
    <g>
      <rect x={x} y={40} width={w} height={154} rx={10} fill="#fffef7" stroke={`${C.muted}44`} strokeWidth={1.1} />
      {Array.from({ length: count }, (_, i) => (
        <Mol key={i} x={count % 2 && i === count - 1 ? cx : cx - 21 + (i % 2) * 42} y={y0 + Math.floor(i / 2) * stepY} kind={kind} />
      ))}
      <text x={cx} y={214} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink}>
        {hsub(label)}
      </text>
    </g>
  );
}

export default function L22Reacciones() {
  const [state, setState] = useNotebookState("fq2-22", INITIAL, validate);
  const result = state.checked ? checkAmounts(state.o2, state.h2o) : null;

  const pages: NotebookPage[] = [
    {
      title: "Reactivos y productos",
      beats: 2,
      tutor: {
        say: ["En una reacción química, unas sustancias, los reactivos, se transforman en otras, los productos."],
        doubts: [{ id: "flecha", label: "¿Qué indica la flecha?", message: "Se lee «se transforman en»: a la izquierda lo que había, a la derecha lo que aparece." }],
      },
    },
    {
      title: "La ecuación química",
      beats: 2,
      tutor: {
        say: ["Los coeficientes de la ecuación dicen en qué proporción reaccionan las moléculas."],
        doubts: [{ id: "coef", label: "¿Coeficiente o subíndice?", message: "El coeficiente va delante y cuenta moléculas: 2 H₂O son dos moléculas. El subíndice va dentro de la fórmula y no se toca." }],
      },
    },
    {
      title: "Cuenta las moléculas",
      done: result?.ok === true,
      tutor: {
        say: ["Hay 4 moléculas de H₂. Pon las de O₂ que se gastan y las de H₂O que se forman."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "2 H₂ + O₂ → 2 H₂O. Con el doble de hidrógeno, todo se duplica." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-22" title="Las reacciones químicas: reactivos y productos" level="Física y Química; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; antes y después">Reactivos y productos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El hidrógeno arde con el oxígeno: H₂ y O₂ son los <strong>reactivos</strong>.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se forma agua, el <strong>producto</strong>. Los enlaces se rompen y se forman otros: los átomos se reordenan.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Hidrógeno y oxígeno forman agua">
                    <rect x={22} y={10} width={196} height={22} rx={6} fill={`${C.curve}14`} />
                    <text x={120} y={25} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.curve}>
                      reactivos
                    </text>
                    <g opacity={beat >= 1 ? 1 : 0.2}>
                      <rect x={324} y={10} width={120} height={22} rx={6} fill={`${C.derivative}14`} />
                      <text x={384} y={25} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.derivative}>
                        productos
                      </text>
                    </g>

                    <Group x={22} count={2} kind="H2" label="2 H₂" />
                    <text x={120} y={122} textAnchor="middle" fontSize={22} fontWeight={700} fill={C.muted}>
                      +
                    </text>
                    <Group x={130} count={1} kind="O2" label="O₂" />

                    <g opacity={beat >= 1 ? 1 : 0.2}>
                      <text x={270} y={102} textAnchor="middle" fontSize={11.5} fill={C.muted}>
                        se transforman en
                      </text>
                      <line x1={232} x2={302} y1={116} y2={116} stroke={C.ink} strokeWidth={1.8} />
                      <path d={arrowHeadPath(232, 116, 310, 116, 8)} fill={C.ink} />
                      <Group x={324} w={120} count={2} kind="H2O" label="2 H₂O" />
                      <rect x={58} y={248} width={364} height={36} rx={9} fill="#fffef7" stroke={`${C.muted}55`} strokeWidth={1.1} />
                      <text x={240} y={271} textAnchor="middle" fontSize={13} fill={C.ink}>
                        4 H + 2 O  →  4 H + 2 O  (mismos átomos, distinto orden)
                      </text>
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; escribir la reacción">La ecuación química</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="2\,\mathrm{H_2} + \mathrm{O_2} \to 2\,\mathrm{H_2O}" />
                    <p>Se lee: dos moléculas de hidrógeno reaccionan con una de oxígeno y forman dos de agua.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La proporción se mantiene con cualquier cantidad: con 10 H₂ se gastan 5 O₂ y salen 10 H₂O.</p>
                    <Note tone="blue">Si sobra un reactivo, se queda sin reaccionar.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ecuación química del agua">
                    <rect x={144} y={8} width={192} height={24} rx={8} fill={beat >= 1 ? `${C.tangent}18` : `${C.curve}12`} stroke={beat >= 1 ? C.tangent : C.curve} strokeWidth={1} />
                    <text x={240} y={25} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={beat >= 1 ? C.tangent : C.curve}>
                      {beat >= 1 ? "Proporción doble (×2)" : "Proporción base (×1)"}
                    </text>
                    <Group x={22} count={beat >= 1 ? 4 : 2} kind="H2" label={beat >= 1 ? "4 H₂" : "2 H₂"} />
                    <text x={120} y={122} textAnchor="middle" fontSize={22} fontWeight={700} fill={C.muted}>
                      +
                    </text>
                    <Group x={130} count={beat >= 1 ? 2 : 1} kind="O2" label={beat >= 1 ? "2 O₂" : "O₂"} />
                    <line x1={232} x2={302} y1={116} y2={116} stroke={C.ink} strokeWidth={1.8} />
                    <path d={arrowHeadPath(232, 116, 310, 116, 8)} fill={C.ink} />
                    <Group x={324} w={120} count={beat >= 1 ? 4 : 2} kind="H2O" label={beat >= 1 ? "4 H₂O" : "2 H₂O"} />
                    <text x={240} y={264} textAnchor="middle" fontSize={13.5} fill={C.muted}>
                      {hsub(beat >= 1 ? "4 H₂ + 2 O₂ → 4 H₂O" : "2 H₂ + O₂ → 2 H₂O")}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Cuenta las moléculas</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Reaccionan 4 moléculas de H₂ según 2 H₂ + O₂ → 2 H₂O. ¿Cuántas de O₂ se gastan y cuántas de H₂O salen?</p>
                <p className="nb-caption">Toma moléculas de las bandejas inferiores. Pulsa sobre el recipiente de arriba para devolver una. Compara los átomos a ambos lados de la flecha.</p>
                <Formula tex={`4\\,\\mathrm{H_2} + ${state.o2}\\,\\mathrm{O_2} \\to ${state.h2o}\\,\\mathrm{H_2O}`} />
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: moléculas de oxígeno y de agua">
                  <Group x={20} count={H2} kind="H2" label="4 H₂" />
                  <text x={118} y={122} textAnchor="middle" fontSize={22} fontWeight={700} fill={C.muted}>
                    +
                  </text>
                  <Piece label="Devolver una molécula de oxígeno" disabled={!state.o2}
                    act={() => setState((s) => ({ ...s, o2: Math.max(0, s.o2 - 1), checked: false }))}>
                    <Group x={128} count={state.o2} kind="O2" label={`${state.o2} O₂`} />
                  </Piece>
                  <line x1={228} x2={294} y1={116} y2={116} stroke={C.ink} strokeWidth={1.8} />
                  <path d={arrowHeadPath(228, 116, 302, 116, 8)} fill={C.ink} />
                  <Piece label="Devolver una molécula de agua" disabled={!state.h2o}
                    act={() => setState((s) => ({ ...s, h2o: Math.max(0, s.h2o - 1), checked: false }))}>
                    <Group x={316} w={132} count={state.h2o} kind="H2O" label={`${state.h2o} H₂O`} />
                  </Piece>
                  {(["o2", "h2o"] as const).map((key, side) => (
                    <g key={key} transform={`translate(${side ? 255 : 15} 0)`}>
                      <text x={105} y={240} fontSize={15} textAnchor="middle" fill={solved ? C.tangent : C.ink}>
                        {side ? `Productos · ${2 * state.h2o} H y ${state.h2o} O` : `Reactivos · 8 H y ${2 * state.o2} O`}
                      </text>
                      <Piece label={side ? "Tomar una molécula de agua" : "Tomar una molécula de oxígeno"}
                        disabled={state[key] === 8} act={() => setState((s) => ({ ...s, [key]: Math.min(8, s[key] + 1), checked: false }))}>
                        <rect y={256} width={210} height={56} rx={10} fill={side ? "#edf5ff" : "#fff3eb"} stroke={side ? C.curve : C.derivative} />
                        <Mol x={34} y={282} kind={side ? "H2O" : "O2"} />
                        <text x={64} y={289} fontSize={16} fill={C.ink}>
                          {state[key] === 8 ? "Bandeja vacía" : hsub(side ? "Tomar H₂O" : "Tomar O₂")}
                        </text>
                      </Piece>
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

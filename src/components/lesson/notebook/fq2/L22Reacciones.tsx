"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Rail } from "./atomo";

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

/** Molécula pequeña: dos bolas iguales (H₂, O₂) o un O con dos H (H₂O). */
function Mol({ x, y, kind }: { x: number; y: number; kind: "H2" | "O2" | "H2O" }) {
  if (kind === "H2")
    return (
      <g>
        <circle cx={x - 6} cy={y} r={7} fill="#fffef7" stroke={C.ink} />
        <circle cx={x + 6} cy={y} r={7} fill="#fffef7" stroke={C.ink} />
      </g>
    );
  if (kind === "O2")
    return (
      <g>
        <circle cx={x - 9} cy={y} r={10} fill={C.derivative} />
        <circle cx={x + 9} cy={y} r={10} fill={C.derivative} />
      </g>
    );
  return (
    <g>
      <circle cx={x} cy={y} r={10} fill={C.derivative} />
      <circle cx={x - 11} cy={y + 8} r={6} fill="#fffef7" stroke={C.ink} />
      <circle cx={x + 11} cy={y + 8} r={6} fill="#fffef7" stroke={C.ink} />
    </g>
  );
}

function Group({ x, count, kind, label }: { x: number; count: number; kind: "H2" | "O2" | "H2O"; label: string }) {
  return (
    <g>
      {Array.from({ length: count }, (_, i) => (
        <Mol key={i} x={x + (i % 2) * 36} y={60 + Math.floor(i / 2) * 36} kind={kind} />
      ))}
      <text x={x + 18} y={200} textAnchor="middle" fontSize={14} fill={C.ink}>
        {label}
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
    <Notebook lessonId="fq2-22" title="Las reacciones químicas: reactivos y productos" level="Física y Química · 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · antes y después">Reactivos y productos</PageHeading>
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
                    <Group x={40} count={2} kind="H2" label="2 H₂" />
                    <text x={120} y={80} fontSize={22} fill={C.ink}>
                      +
                    </text>
                    <Group x={150} count={1} kind="O2" label="O₂" />
                    <g opacity={beat >= 1 ? 1 : 0.2}>
                      <path d="M240,76 h60 l-8,-6 m8,6 l-8,6" stroke={C.muted} strokeWidth={2} fill="none" />
                      <Group x={330} count={2} kind="H2O" label="2 H₂O" />
                    </g>
                    <text x={100} y={250} textAnchor="middle" fontSize={14} fill={C.curve}>
                      reactivos
                    </text>
                    <text x={348} y={250} textAnchor="middle" fontSize={14} fill={C.derivative} opacity={beat >= 1 ? 1 : 0.2}>
                      productos
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · escribir la reacción">La ecuación química</PageHeading>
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
                    <Group x={40} count={beat >= 1 ? 4 : 2} kind="H2" label={beat >= 1 ? "4 H₂" : "2 H₂"} />
                    <Group x={150} count={beat >= 1 ? 2 : 1} kind="O2" label={beat >= 1 ? "2 O₂" : "O₂"} />
                    <path d="M240,76 h60 l-8,-6 m8,6 l-8,6" stroke={C.muted} strokeWidth={2} fill="none" />
                    <Group x={330} count={beat >= 1 ? 4 : 2} kind="H2O" label={beat >= 1 ? "4 H₂O" : "2 H₂O"} />
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Cuenta las moléculas</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Reaccionan 4 moléculas de H₂ según 2 H₂ + O₂ → 2 H₂O. ¿Cuántas de O₂ se gastan y cuántas de H₂O salen?</p>
                <p className="nb-caption">Arrastra el punto de cada carril.</p>
                <Formula tex={`4\\,\\mathrm{H_2} + ${state.o2}\\,\\mathrm{O_2} \\to ${state.h2o}\\,\\mathrm{H_2O}`} />
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: moléculas de oxígeno y de agua">
                  <Group x={30} count={H2} kind="H2" label="4 H₂" />
                  <Group x={140} count={state.o2} kind="O2" label={`${state.o2} O₂`} />
                  <path d="M228,76 h50 l-8,-6 m8,6 l-8,6" stroke={C.muted} strokeWidth={2} fill="none" />
                  <Group x={320} count={state.h2o} kind="H2O" label={`${state.h2o} H₂O`} />
                  <Rail x0={140} y={250} width={100} value={state.o2} max={8} label="O₂" color={C.derivative} onChange={(v) => setState((s) => (s.o2 === v ? s : { ...s, o2: v, checked: false }))} />
                  <Rail x0={320} y={250} width={100} value={state.h2o} max={8} label="H₂O" color={solved ? C.tangent : C.curve} onChange={(v) => setState((s) => (s.h2o === v ? s : { ...s, h2o: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

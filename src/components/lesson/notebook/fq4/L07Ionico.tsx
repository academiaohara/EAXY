"use client";

import type { KeyboardEvent } from "react";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Arrow } from "../fq2/fuerzas";

/** Física y Química 4.º ESO · 03 Enlace químico · 1. Enlace iónico y redes cristalinas. */

/** Reto: a la misma distancia que en el NaCl, elegir las cargas de los iones para que se atraigan 4 veces más. */
export const TARGET_FACTOR = 4;

type State = { qp: number; qn: number; checked: boolean };
const INITIAL: State = { qp: 1, qn: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = (v: unknown) => typeof v === "number" && Number.isInteger(v) && v >= 1 && v <= 3;
  return ok(s.qp) && ok(s.qn) ? { qp: s.qp as number, qn: s.qn as number, checked: s.checked === true } : INITIAL;
};

/** Atracción relativa a la del NaCl (cargas 1 y 1) a la misma distancia: F ∝ q₊ · q₋. */
export const attraction = (qp: number, qn: number) => qp * qn;
/** Fórmula empírica MₐXᵦ con la proporción mínima de iones que deja el cristal neutro. */
export function empirical(qp: number, qn: number) {
  const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
  const g = gcd(qp, qn);
  const SUB = ["", "", "₂", "₃"];
  return `M${SUB[qn / g]}X${SUB[qp / g]}`;
}

const sup = (q: number, sign: "+" | "−") => `${q === 1 ? "" : q === 2 ? "²" : "³"}${sign === "+" ? "⁺" : "⁻"}`;

export function checkCharges(qp: number, qn: number) {
  const f = attraction(qp, qn);
  if (f === TARGET_FACTOR) return { ok: true, message: "Conseguido: un catión 2+ y un anión 2−, como el Mg²⁺ y el O²⁻: 2 · 2 = 4 veces la atracción del NaCl. Por eso el MgO funde a 2850 °C y el NaCl a 801 °C." };
  return { ok: false, message: `Con M${sup(qp, "+")} y X${sup(qn, "−")} la atracción es ${qp} · ${qn} = ${f} veces la del NaCl; tienen que ser 4.` };
}

/** Ion como círculo con su carga. */
function Ion({ x, y, q, sign, r = 28 }: { x: number; y: number; q: number; sign: "+" | "−"; r?: number }) {
  const color = sign === "+" ? C.derivative : C.curve;
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={`${color}33`} stroke={color} strokeWidth={2} />
      <text x={x} y={y + 6} textAnchor="middle" fontSize={17} fill={color}>
        {`${q === 1 ? "" : q}${sign}`}
      </text>
    </g>
  );
}

export default function L07Ionico() {
  const [state, setState] = useNotebookState("fq4-07", INITIAL, validate);
  const result = state.checked ? checkCharges(state.qp, state.qn) : null;
  const solved = result?.ok === true;
  const f = attraction(state.qp, state.qn);
  const cycle = (k: "qp" | "qn") => setState((s) => ({ ...s, [k]: (s[k] % 3) + 1, checked: false }));
  const press = (k: "qp" | "qn") => ({
    role: "button" as const,
    tabIndex: 0,
    style: { cursor: "pointer" },
    onClick: () => cycle(k),
    onKeyDown: (ev: KeyboardEvent) => {
      if (ev.key === "Enter" || ev.key === " ") {
        ev.preventDefault();
        cycle(k);
      }
    },
  });

  const pages: NotebookPage[] = [
    {
      title: "Por qué se enlazan los átomos",
      beats: 2,
      tutor: {
        say: ["Los átomos se unen porque así llegan a una situación de menor energía, casi siempre con la capa externa completa."],
        doubts: [{ id: "17", label: "¿Cuándo es iónico un enlace?", message: "Cuando la diferencia de electronegatividad es grande, de más de 1,7 aproximadamente: un metal y un no metal." }],
      },
    },
    {
      title: "Energía reticular",
      beats: 2,
      tutor: {
        say: ["La energía reticular es la que se libera al formarse un mol de cristal a partir de sus iones gaseosos."],
        doubts: [{ id: "formula", label: "¿Qué dice la fórmula MgCl₂?", message: "Solo la proporción: un Mg²⁺ por cada dos Cl⁻. En un cristal iónico no hay moléculas sueltas." }],
      },
    },
    {
      title: "Refuerza el cristal",
      done: solved,
      tutor: {
        say: ["A la misma distancia que en el NaCl, elige las cargas del catión y del anión para que se atraigan 4 veces más."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "La atracción va con el producto de las cargas: q₊ · q₋ = 4." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-07" title="Enlace iónico y redes cristalinas" level="Física y Química · 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · ceder y ganar">Por qué se enlazan los átomos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En el enlace iónico, un metal (baja electronegatividad) cede electrones a un no metal (alta electronegatividad).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Los iones de carga opuesta se atraen y se ordenan en una <strong>red cristalina</strong> de iones alternados, sin moléculas sueltas.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Red cristalina de iones alternados">
                    {Array.from({ length: beat >= 1 ? 20 : 2 }, (_, i) => (
                      <Ion key={i} x={110 + (i % 5) * 64} y={70 + Math.floor(i / 5) * 60} q={1} sign={(i + Math.floor(i / 5)) % 2 ? "−" : "+"} r={22} />
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · ley de Coulomb">Energía reticular</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="F \propto \dfrac{q_+ \cdot q_-}{d^2}" />
                    <p>La red es más estable cuanto mayores son las cargas y más cerca están los iones.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>A doble distancia, la cuarta parte de fuerza. Con cargas 2+ y 2−, cuatro veces más.</p>
                    <Note tone="blue">MgO funde a 2850 °C; NaCl, a 801 °C.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Atracción entre Na⁺ y Cl⁻ y entre Mg²⁺ y O²⁻">
                    <Ion x={160} y={100} q={1} sign="+" />
                    <Ion x={300} y={100} q={1} sign="−" />
                    <Arrow x1={192} y1={100} x2={226} y2={100} color={C.ink} width={2} />
                    <Arrow x1={268} y1={100} x2={234} y2={100} color={C.ink} width={2} />
                    {beat >= 1 && (
                      <>
                        <Ion x={160} y={220} q={2} sign="+" />
                        <Ion x={300} y={220} q={2} sign="−" />
                        <Arrow x1={192} y1={220} x2={228} y2={220} color={C.ink} width={6} />
                        <Arrow x1={268} y1={220} x2={232} y2={220} color={C.ink} width={6} />
                        <text x={400} y={225} fontSize={13} fill={C.ink}>
                          × 4
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Refuerza el cristal</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">A la misma distancia que en el NaCl, ¿qué cargas tienen que tener el catión y el anión para que se atraigan 4 veces más?</p>
                <p className="nb-caption">Pulsa cada ion para cambiar su carga.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: cargas de los iones para una atracción cuatro veces mayor">
                  <g {...press("qp")} aria-label={`Catión de carga ${state.qp}+. Pulsa para cambiarla`}>
                    <Ion x={150} y={140} q={state.qp} sign="+" r={36} />
                  </g>
                  <g {...press("qn")} aria-label={`Anión de carga ${state.qn}−. Pulsa para cambiarla`}>
                    <Ion x={330} y={140} q={state.qn} sign="−" r={36} />
                  </g>
                  <Arrow x1={190} y1={140} x2={190 + 10 + f * 4} y2={140} color={solved ? C.tangent : C.ink} width={2 + f} />
                  <Arrow x1={290} y1={140} x2={290 - 10 - f * 4} y2={140} color={solved ? C.tangent : C.ink} width={2 + f} />
                  <text x={240} y={230} textAnchor="middle" fontSize={16} fill={solved ? C.tangent : C.ink}>
                    {`M${sup(state.qp, "+")} y X${sup(state.qn, "−")}`}
                  </text>
                  <text x={240} y={258} textAnchor="middle" fontSize={13} fill={C.muted}>
                    {`fórmula: ${empirical(state.qp, state.qn)}`}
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

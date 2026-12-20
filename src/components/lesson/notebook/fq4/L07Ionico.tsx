"use client";

import type { KeyboardEvent } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Arrow } from "../fq2/fuerzas";
import { hsub } from "../svg-sub";
import { Atom, Salt } from "./laboratorio";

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

/** Atracción relativa a la del NaCl (cargas 1 y 1) a la misma distancia: F ∝ |q₊ · q₋|. */
export const attraction = (qp: number, qn: number) => qp * qn;
/** Fórmula empírica MₐXᵦ con la proporción mínima de iones que deja el cristal neutro. */
function ratio(qp: number, qn: number) {
  const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
  const g = gcd(qp, qn);
  return { cations: qn / g, anions: qp / g };
}

export function empirical(qp: number, qn: number) {
  const SUB = ["", "", "₂", "₃"];
  const { cations, anions } = ratio(qp, qn);
  return `M${SUB[cations]}X${SUB[anions]}`;
}

const sup = (q: number, sign: "+" | "−") => `${q === 1 ? "" : q === 2 ? "²" : "³"}${sign === "+" ? "⁺" : "⁻"}`;

export function checkCharges(qp: number, qn: number) {
  const f = attraction(qp, qn);
  if (f === TARGET_FACTOR) return { ok: true, message: "Conseguido: un catión 2+ y un anión 2−, como el Mg²⁺ y el O²⁻: 2 · 2 = 4 veces la atracción del NaCl. Por eso el MgO funde a 2850 °C y el NaCl a 801 °C." };
  return { ok: false, message: `Con M${sup(qp, "+")} y X${sup(qn, "−")} la atracción es ${qp} · ${qn} = ${f} veces la del NaCl; tienen que ser 4.` };
}

/** Ion como círculo con halo suave y su carga. */
function Ion({ x, y, q, sign, r = 28 }: { x: number; y: number; q: number; sign: "+" | "−"; r?: number }) {
  const color = sign === "+" ? C.derivative : C.curve;
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="#fffef7" />
      <circle cx={x} cy={y} r={r} fill={`${color}2c`} stroke={color} strokeWidth={2} />
      <text x={x} y={y + 6} textAnchor="middle" fontSize={r >= 26 ? 17 : 15} fontWeight={700} fill={color}>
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
  const { cations, anions } = ratio(state.qp, state.qn);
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
        doubts: [{ id: "pista", label: "Dame una pista", message: "La atracción va con el producto de las cargas: |q₊ · q₋| = 4." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-07" title="Enlace iónico y redes cristalinas" level="Física y Química; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; ceder y ganar">Por qué se enlazan los átomos</PageHeading>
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
                    <rect x={14} y={10} width={452} height={300} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.3} />
                    {beat === 0 ? (
                      <g>
                        <rect x={28} y={22} width={296} height={22} rx={11} fill={`${C.derivative}1a`} stroke={`${C.derivative}55`} />
                        <text x={176} y={37} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.derivative}>
                          CESIÓN DE ELECTRONES · metal → no metal
                        </text>
                        <Atom x={428} y={44} w={36} h={36} />

                        <circle cx={136} cy={148} r={44} fill="none" stroke={C.derivative} strokeOpacity={0.35} strokeDasharray="4 3" />
                        <Ion x={136} y={148} q={1} sign="+" r={28} />
                        <circle cx={344} cy={148} r={44} fill="none" stroke={C.curve} strokeOpacity={0.35} strokeDasharray="4 3" />
                        <Ion x={344} y={148} q={1} sign="−" r={28} />

                        <path d="M168,118 Q240,74 310,116" fill="none" stroke={C.curve} strokeWidth={2} strokeDasharray="5 4" />
                        <polygon points="316,120 305,119 310,111" fill={C.curve} />
                        <rect x={196} y={76} width={88} height={22} rx={10} fill={`${C.curve}1c`} stroke={`${C.curve}60`} />
                        <text x={240} y={91} textAnchor="middle" fontSize={11} fontWeight={700} fill={C.curve}>
                          {hsub("1 e⁻ cedido")}
                        </text>

                        <rect x={68} y={214} width={136} height={34} rx={8} fill="#faf6ec" stroke={`${C.derivative}55`} />
                        <text x={136} y={235} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.derivative}>
                          {hsub("Na⁺ (catión)")}
                        </text>

                        <rect x={276} y={214} width={136} height={34} rx={8} fill="#faf6ec" stroke={`${C.curve}55`} />
                        <text x={344} y={235} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.curve}>
                          {hsub("Cl⁻ (anión)")}
                        </text>

                        <text x={240} y={282} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.muted}>
                          cargas opuestas → atracción electrostática
                        </text>
                      </g>
                    ) : (
                      <g>
                        <rect x={28} y={22} width={334} height={22} rx={11} fill={`${C.curve}1c`} stroke={`${C.curve}60`} />
                        <text x={195} y={37} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.curve}>
                          RED CRISTALINA · iones alternados sin moléculas
                        </text>
                        {[0, 1, 2, 3].map((row) =>
                          [0, 1, 2, 3].map((col) => {
                            const x = 104 + col * 68;
                            const y = 84 + row * 60;
                            return (
                              <g key={`link-${row}-${col}`}>
                                {col < 3 && <line x1={x} x2={x + 68} y1={y} y2={y} stroke="#d9d0be" strokeWidth={2} />}
                                {row < 3 && <line x1={x} x2={x} y1={y} y2={y + 60} stroke="#d9d0be" strokeWidth={2} />}
                              </g>
                            );
                          }),
                        )}
                        {Array.from({ length: 16 }, (_, i) => {
                          const row = Math.floor(i / 4);
                          const col = i % 4;
                          return <Ion key={i} x={104 + col * 68} y={84 + row * 60} q={1} sign={(col + row) % 2 ? "−" : "+"} r={20} />;
                        })}
                        <Salt x={416} y={238} w={44} h={44} />
                        <text x={416} y={280} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.ink}>
                          NaCl
                        </text>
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
              <PageHeading eyebrow="Explicar; ley de Coulomb">Energía reticular</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="F \propto \dfrac{|q_+ \cdot q_-|}{d^2}" />
                    <p>La red es más estable cuanto mayores son las cargas y más cerca están los iones.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>A doble distancia, la cuarta parte de fuerza. Con cargas 2+ y 2−, cuatro veces más.</p>
                    <Note tone="blue">MgO funde a 2850 °C; NaCl, a 801 °C.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Atracción entre Na⁺ y Cl⁻ y entre Mg²⁺ y O²⁻">
                    <rect x={16} y={12} width={448} height={134} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.3} />
                    <rect x={28} y={22} width={226} height={20} rx={10} fill={`${C.curve}1c`} stroke={`${C.curve}55`} />
                    <text x={141} y={36} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.curve}>
                      CARGAS 1+ Y 1− · fusión 801 °C
                    </text>
                    <Ion x={136} y={92} q={1} sign="+" r={25} />
                    <text x={136} y={132} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.derivative}>
                      {hsub("Na⁺")}
                    </text>
                    <Ion x={292} y={92} q={1} sign="−" r={25} />
                    <text x={292} y={132} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.curve}>
                      {hsub("Cl⁻")}
                    </text>
                    <Arrow x1={168} y1={92} x2={178} y2={92} color={C.ink} width={2.2} />
                    <Arrow x1={260} y1={92} x2={250} y2={92} color={C.ink} width={2.2} />
                    <rect x={338} y={76} width={64} height={30} rx={8} fill="#faf6ec" stroke="#d9d0be" />
                    <text x={370} y={96} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.ink}>
                      1·1 = ×1
                    </text>
                    <Salt x={432} y={92} w={36} h={36} />

                    {beat >= 1 && (
                      <g>
                        <rect x={16} y={158} width={448} height={148} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.3} />
                        <rect x={28} y={168} width={236} height={20} rx={10} fill={`${C.derivative}1c`} stroke={`${C.derivative}55`} />
                        <text x={146} y={182} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.derivative}>
                          CARGAS 2+ Y 2− · fusión 2850 °C
                        </text>
                        <Ion x={136} y={232} q={2} sign="+" r={25} />
                        <text x={136} y={272} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.derivative}>
                          {hsub("Mg²⁺")}
                        </text>
                        <Ion x={292} y={232} q={2} sign="−" r={25} />
                        <text x={292} y={272} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.curve}>
                          {hsub("O²⁻")}
                        </text>
                        <Arrow x1={168} y1={232} x2={208} y2={232} color={C.derivative} width={6} />
                        <Arrow x1={260} y1={232} x2={220} y2={232} color={C.derivative} width={6} />
                        <rect x={338} y={214} width={98} height={34} rx={8} fill={`${C.derivative}1a`} stroke={C.derivative} />
                        <text x={387} y={236} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.derivative}>
                          2 · 2 = × 4
                        </text>
                        <text x={240} y={295} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.muted}>
                          misma distancia d → red mucho más difícil de fundir
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Refuerza el cristal</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">A la misma distancia que en el NaCl, ¿qué cargas tienen que tener el catión y el anión para que se atraigan 4 veces más?</p>
                <p className="nb-caption">La fuerza de referencia F₀ corresponde al NaCl. Pulsa cada ion para cambiar su carga. Observa cómo cambia la proporción de iones que neutraliza el cristal.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" data-notebook-interactive aria-label="Reto: cargas de los iones para una atracción cuatro veces mayor">
                  <g pointerEvents="none">
                    <rect x={14} y={10} width={452} height={300} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.3} />
                    <rect x={116} y={22} width={248} height={22} rx={11} fill={`${C.curve}1c`} stroke={`${C.curve}60`} />
                    <text x={240} y={37} textAnchor="middle" fontSize={11} fontWeight={700} fill={C.curve}>
                      {hsub("F ∝ |q₊ · q₋| (misma distancia d)")}
                    </text>

                    <text x={150} y={88} textAnchor="middle" fontSize={10.5} fill={C.muted}>
                      pulsa para cambiar
                    </text>
                    <text x={330} y={88} textAnchor="middle" fontSize={10.5} fill={C.muted}>
                      pulsa para cambiar
                    </text>

                    <line x1={150} x2={330} y1={196} y2={196} stroke={C.muted} strokeOpacity={0.6} strokeWidth={1.2} />
                    <line x1={150} x2={150} y1={191} y2={201} stroke={C.muted} strokeOpacity={0.6} strokeWidth={1.2} />
                    <line x1={330} x2={330} y1={191} y2={201} stroke={C.muted} strokeOpacity={0.6} strokeWidth={1.2} />
                    <rect x={202} y={187} width={76} height={18} rx={4} fill="#fffef7" />
                    <text x={240} y={200} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.muted}>
                      d constante
                    </text>

                    <text x={240} y={114} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={solved ? C.tangent : C.ink}>
                      {`F / F₀ = ${f}`}
                    </text>
                  </g>

                  <g {...press("qp")} aria-label={`Catión de carga ${state.qp}+. Pulsa para cambiarla`}>
                    <circle cx={150} cy={140} r={42} fill="none" stroke={C.derivative} strokeOpacity={0.35} strokeDasharray="3 3" />
                    <Ion x={150} y={140} q={state.qp} sign="+" r={36} />
                  </g>
                  <g {...press("qn")} aria-label={`Anión de carga ${state.qn}−. Pulsa para cambiarla`}>
                    <circle cx={330} cy={140} r={42} fill="none" stroke={C.curve} strokeOpacity={0.35} strokeDasharray="3 3" />
                    <Ion x={330} y={140} q={state.qn} sign="−" r={36} />
                  </g>

                  <g pointerEvents="none">
                    <Arrow x1={194} y1={140} x2={194 + f * 5} y2={140} color={solved ? C.tangent : C.ink} width={2 + f/3} />
                    <Arrow x1={286} y1={140} x2={286 - f * 5} y2={140} color={solved ? C.tangent : C.ink} width={2 + f/3} />

                    <rect x={44} y={220} width={392} height={76} rx={10} fill="#faf6ec" stroke={solved ? C.tangent : "#d9d0be"} strokeWidth={solved ? 1.5 : 1.2} />
                    {[cations, anions].map((n,row) => (
                      <g key={row}>
                        {Array.from({length:n},(_,i) => <Ion key={i} x={112+(i-(n-1)/2)*33} y={241+row*34} sign={row?"−":"+"} q={row?state.qn:state.qp} r={15}/>)}
                      </g>
                    ))}
                    <text x={304} y={250} textAnchor="middle" fontSize={16} fontWeight={700} fill={solved ? C.tangent : C.ink}>
                      {hsub(`M${sup(state.qp, "+")} y X${sup(state.qn, "−")}`)}
                    </text>
                    <text x={304} y={278} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.muted}>
                      {hsub(`${empirical(state.qp, state.qn)} · carga total 0`)}
                    </text>
                  </g>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

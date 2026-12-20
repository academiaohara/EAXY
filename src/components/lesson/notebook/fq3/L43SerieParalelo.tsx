"use client";

import type { KeyboardEvent } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { Bandeja } from "./electricidad";
import { hsub } from "../svg-sub";
import { Battery, Lamp, Resistor, Wire } from "./circuito";

/** Física y Química 3.º ESO · 09 Electricidad · 4. Circuitos en serie y en paralelo. */

/** Reto: con una resistencia de 10 Ω y otra a elegir, conseguir una resistencia equivalente de 8 Ω. */
export const R1 = 10;
export const TARGET_R = 8;
export type Mode = "serie" | "paralelo";

type State = { r2: number; mode: Mode; checked: boolean };
const INITIAL: State = { r2: 20, mode: "serie", checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const okR = typeof s.r2 === "number" && Number.isInteger(s.r2 / 10) && s.r2 >= 10 && s.r2 <= 60;
  const okM = s.mode === "serie" || s.mode === "paralelo";
  return okR && okM ? { r2: s.r2 as number, mode: s.mode as Mode, checked: s.checked === true } : INITIAL;
};

/** Resistencia equivalente de dos resistencias en serie o en paralelo. */
export const equivalent = (a: number, b: number, mode: Mode) => (mode === "serie" ? a + b : (a * b) / (a + b));

export function checkEquivalent(r2: number, mode: Mode) {
  const R = equivalent(R1, r2, mode);
  if (Math.abs(R - TARGET_R) < 1e-9) return { ok: true, message: "Conseguido: en paralelo, 1/R = 1/10 + 1/40 = 5/40, así que R = 8 Ω. Menor que la menor de las dos." };
  if (mode === "serie") return { ok: false, message: `En serie, R = 10 + ${r2} = ${R} Ω. En serie la resistencia total siempre es mayor que cada una: así no llegas a 8 Ω.` };
  return { ok: false, message: `En paralelo, 1/R = 1/10 + 1/${r2}, así que R ${plainRelation(R, 2)} Ω; tiene que ser 8 Ω.` };
}

/** Dos resistencias entre los puntos (60, 150) y (420, 150), en serie o en paralelo. */
function Pair({ r2, mode, color }: { r2: number; mode: Mode; color: string }) {
  return mode === "serie" ? (
    <g>
      <Wire points={[[60, 150], [420, 150]]} color={color} />
      <circle cx={60} cy={150} r={4} fill={color} />
      <circle cx={420} cy={150} r={4} fill={color} />
      <Resistor x={170} y={150} label={`${R1} Ω`} color={color} />
      <Resistor x={310} y={150} label={`${r2} Ω`} color={color} />
    </g>
  ) : (
    <g>
      <Wire points={[[60, 150], [140, 150], [140, 100], [340, 100], [340, 150], [420, 150]]} color={color} />
      <Wire points={[[140, 150], [140, 200], [340, 200], [340, 150]]} color={color} />
      {[60, 140, 340, 420].map((cx) => (
        <circle key={cx} cx={cx} cy={150} r={4} fill={color} />
      ))}
      <Resistor x={240} y={100} label={`${R1} Ω`} color={color} />
      <Resistor x={240} y={200} label={`${r2} Ω`} color={color} />
    </g>
  );
}

export default function L43SerieParalelo() {
  const [state, setState] = useNotebookState("fq3-43", INITIAL, validate);
  const result = state.checked ? checkEquivalent(state.r2, state.mode) : null;
  const solved = result?.ok === true;
  const R = equivalent(R1, state.r2, state.mode);
  const toggle = () => setState((s) => ({ ...s, mode: s.mode === "serie" ? "paralelo" : "serie", checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "En serie",
      beats: 2,
      tutor: {
        say: ["En serie, los receptores van uno detrás de otro: hay un solo camino para la corriente."],
        doubts: [{ id: "navidad", label: "¿Si se funde una bombilla?", message: "Se corta todo el circuito, como en las antiguas luces de Navidad." }],
      },
    },
    {
      title: "En paralelo",
      beats: 2,
      tutor: {
        say: ["En paralelo, los receptores se conectan entre los mismos dos puntos: hay varios caminos."],
        doubts: [{ id: "casa", label: "¿Cómo están los enchufes de casa?", message: "En paralelo: todos reciben la misma tensión y, si un aparato se estropea, los demás siguen funcionando." }],
      },
    },
    {
      title: "Consigue 8 Ω",
      done: solved,
      tutor: {
        say: ["Tienes una resistencia de 10 Ω y puedes elegir otra y cómo conectarlas. Consigue una resistencia equivalente de 8 Ω."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "8 Ω es menos que 10 Ω: ¿qué conexión da una resistencia menor que la menor?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-43" title="Circuitos en serie y en paralelo" level="Física y Química; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; un solo camino">En serie</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La intensidad es la misma en todos los receptores y la tensión se reparte: V = V₁ + V₂.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="R = R_1 + R_2" />
                    <p>10 Ω y 20 Ω en serie: 30 Ω. Con 12 V pasan 0,4 A.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dos bombillas en serie">
                    <Wire points={[[78, 134], [78, 80], [402, 80], [402, 214], [78, 214], [78, 174]]} />
                    <Battery x={78} y={154} label="V" />
                    <Lamp x={196} y={80} glow={0.5} label="V₁" />
                    <Lamp x={320} y={80} glow={0.5} label="V₂" />
                    <text x={240} y={204} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.secant}>
                      misma corriente I por todo el circuito
                    </text>
                    {beat >= 1 && (
                      <>
                        <rect x={68} y={252} width={344} height={32} rx={9} fill="#fffef7" stroke={C.ink} strokeWidth={1.2} />
                        <text x={240} y={272} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink}>
                          {hsub("Un solo camino · V = V₁ + V₂ · R = R₁ + R₂")}
                        </text>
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
              <PageHeading eyebrow="Explicar; varios caminos">En paralelo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La tensión es la misma en todos los receptores y la intensidad se reparte: I = I₁ + I₂.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\dfrac{1}{R} = \dfrac{1}{R_1} + \dfrac{1}{R_2}" />
                    <Note tone="blue">Dos de 20 Ω en paralelo: 10 Ω. La equivalente es menor que la menor.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dos bombillas en paralelo">
                    <Wire points={[[78, 140], [78, 120], [130, 120], [130, 160], [156, 160], [156, 94], [386, 94], [386, 160], [412, 160], [412, 246], [78, 246], [78, 180]]} />
                    <Wire points={[[156, 160], [156, 206], [386, 206], [386, 160]]} />
                    <circle cx={156} cy={160} r={4} fill={C.ink} />
                    <circle cx={386} cy={160} r={4} fill={C.ink} />
                    <Battery x={78} y={160} label="V" />
                    <Lamp x={270} y={94} glow={1} />
                    <Lamp x={270} y={206} glow={1} />
                    <text x={200} y={84} fontSize={12.5} fontWeight={600} fill={C.curve}>
                      {hsub("I₁")}
                    </text>
                    <text x={200} y={196} fontSize={12.5} fontWeight={600} fill={C.curve}>
                      {hsub("I₂")}
                    </text>
                    {beat >= 1 && (
                      <>
                        <rect x={68} y={268} width={344} height={32} rx={9} fill="#fffef7" stroke={C.curve} strokeWidth={1.2} />
                        <text x={240} y={288} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.curve}>
                          {hsub("Dos caminos · misma V · I = I₁ + I₂")}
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
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Consigue 8 Ω</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Tienes una resistencia de 10 Ω. Elige otra y cómo conectarlas para que el conjunto equivalga a 8 Ω.</p>
                <p className="nb-caption">Cambia la conexión con el conmutador y elige la segunda resistencia en la bandeja. La primera se mantiene en 10 Ω.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: resistencia equivalente de 8 ohmios">
                  <Pair r2={state.r2} mode={state.mode} color={solved ? C.tangent : C.ink} />
                  <g
                    role="button"
                    tabIndex={0}
                    aria-label={`Conexión en ${state.mode}. Pulsa para cambiarla`}
                    style={{ cursor: "pointer" }}
                    onClick={toggle}
                    onKeyDown={(ev: KeyboardEvent) => {
                      if (ev.key === "Enter" || ev.key === " ") {
                        ev.preventDefault();
                        toggle();
                      }
                    }}
                  >
                    <rect x={160} y={16} width={160} height={32} rx={16} fill="#efe6d2" stroke="#b9a988" strokeWidth={1.4} />
                    <text x={240} y={37} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.ink}>
                      {`en ${state.mode} ⇄`}
                    </text>
                  </g>
                  <rect x={126} y={226} width={228} height={32} rx={10} fill="#fffef7" stroke={solved ? C.tangent : "#d9d0be"} strokeWidth={1.2} />
                  <text x={240} y={247} textAnchor="middle" fontSize={15} fontWeight={700} fill={solved ? C.tangent : C.ink}>
                    {`R ${plainRelation(R, 2)} Ω · meta: 8 Ω`}
                  </text>
                  <Bandeja value={state.r2} choose={r2 => setState({...state,r2,checked:false})} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

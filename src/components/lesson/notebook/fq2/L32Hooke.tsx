"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { Agarre } from "../interactivos/Agarre";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "./movimiento";
import { hsub } from "../svg-sub";

/** Física y Química 2.º ESO · 07 Las fuerzas · 3. La fuerza elástica y la ley de Hooke. */

/** Regla vertical: 0 cm arriba (y = 36), 11,5 px por cm. */
const TOP = 36;
const PX = 11.5;
const Y = (cm: number) => TOP + cm * PX;
export const NATURAL = 10;
export const K = 2;
export const LOAD = 6;

/** Reto: un muelle de 10 cm y k = 2 N/cm; ¿cuánto mide con 6 N colgados? */
type State = { length: number; checked: boolean };
const INITIAL: State = { length: 10, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.length === "number" && Number.isInteger(s.length * 2) && s.length >= 5 && s.length <= 20;
  return { length: ok ? (s.length as number) : 10, checked: s.checked === true };
};

/** Alargamiento (cm) que produce una fuerza F con la constante k. */
export const stretchFor = (force: number, k: number) => force / k;

export function checkSpring(length: number) {
  const target = NATURAL + stretchFor(LOAD, K);
  if (length === target) return { ok: true, message: "Conseguido: Δx = F / k = 6 / 2 = 3 cm, así que el muelle pasa de 10 cm a 13 cm." };
  if (length === NATURAL + LOAD) return { ok: false, message: "Lo has alargado 6 cm, como si cada newton diera un centímetro. Con k = 2 N/cm hacen falta 2 N por cada centímetro." };
  return { ok: false, message: `Has estirado el muelle hasta ${num(length)} cm: se alarga ${num(length - NATURAL)} cm, y eso supone una fuerza de ${num((length - NATURAL) * K)} N, no de 6 N.` };
}

/** Muelle helicoidal suave con pesa colgada opcional. */
function Spring({ x, length, load, color = C.ink }: { x: number; length: number; load?: string; color?: string }) {
  const end = Y(length);
  const top = Y(0) + 8;
  const span = Math.max(24, end - top - 8);
  const turns = 7;
  let d = `M${x},${Y(0)} V${top}`;
  for (let i = 0; i < turns; i++) {
    const pitch = span / turns;
    const y = top + i * pitch;
    d += ` C${x - 18} ${y + pitch * 0.3},${x - 18} ${y + pitch * 0.55},${x} ${y + pitch * 0.6}`;
    d += ` C${x + 18} ${y + pitch * 0.65},${x + 18} ${y + pitch * 0.8},${x} ${y + pitch}`;
  }
  d += ` V${end}`;

  return (
    <g>
      <line x1={x - 26} x2={x + 26} y1={Y(0)} y2={Y(0)} stroke={C.ink} strokeWidth={2.8} strokeLinecap="round" />
      {[-18, -6, 6, 18].map((dx) => (
        <line key={dx} x1={x + dx} x2={x + dx + 5} y1={Y(0) - 6} y2={Y(0)} stroke={C.muted} strokeWidth={1.1} />
      ))}
      <path d={d} stroke={color} strokeWidth={1.9} fill="none" strokeLinecap="round" />
      {load && (
        <g>
          <path d={`M${x},${end} v5 a3,3 0 1,1 -4,2`} stroke={C.ink} strokeWidth={1.4} fill="none" />
          <rect x={x - 20} y={end + 8} width={40} height={27} rx={5} fill="#f7dfbd" stroke={C.secant} strokeWidth={1.5} />
          <text x={x} y={end + 25} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.ink}>
            {load}
          </text>
        </g>
      )}
    </g>
  );
}

/** Regla vertical limpia con marcas a la derecha y números a la izquierda. */
function Ruler({ x }: { x: number }) {
  return (
    <g>
      <rect x={x - 6} y={Y(0) - 6} width={14} height={Y(20) - Y(0) + 12} rx={3} fill="#fffef7" stroke={`${C.ink}44`} />
      <line x1={x + 8} x2={x + 8} y1={Y(0)} y2={Y(20)} stroke={C.ink} strokeWidth={1.4} />
      {Array.from({ length: 21 }, (_, cm) => (
        <g key={cm}>
          <line x1={x + 8} x2={x + (cm % 5 === 0 ? -1 : 3)} y1={Y(cm)} y2={Y(cm)} stroke={C.ink} strokeWidth={cm % 5 === 0 ? 1.4 : 1} />
          {cm % 5 === 0 && (
            <text x={x - 10} y={Y(cm) + 4} textAnchor="end" fontSize={11} fontWeight={600} fill={C.muted}>
              {`${cm} cm`}
            </text>
          )}
        </g>
      ))}
    </g>
  );
}

export default function L32Hooke() {
  const [state, setState] = useNotebookState("fq2-32", INITIAL, validate);
  const result = state.checked ? checkSpring(state.length) : null;

  const pages: NotebookPage[] = [
    {
      title: "Muelles que se alargan",
      beats: 2,
      tutor: {
        say: ["Un muelle se alarga más cuanto más fuerza se le aplica, y recupera su forma al soltarlo."],
        doubts: [{ id: "limite", label: "¿Se puede estirar sin fin?", message: "No: si se pasa del límite de elasticidad, queda deformado para siempre o se rompe." }],
      },
    },
    {
      title: "La ley de Hooke",
      beats: 2,
      tutor: {
        say: ["El alargamiento es proporcional a la fuerza. La constante k dice lo duro que es el muelle."],
        doubts: [{ id: "k", label: "¿Qué significa una k grande?", message: "Que el muelle es duro: hace falta mucha fuerza para alargarlo un poco." }],
      },
    },
    {
      title: "Estira el muelle",
      done: result?.ok === true,
      tutor: {
        say: ["Un muelle mide 10 cm sin carga y su constante es k = 2 N/cm. Estíralo hasta lo que medirá con una pesa de 6 N."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Δx = F / k. Y la longitud final es la inicial más el alargamiento." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-32" title="La fuerza elástica y la ley de Hooke" level="Física y Química; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; fuerza y alargamiento">Muelles que se alargan</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Colgamos pesas de un muelle de 10 cm. Con 2 N se alarga 1 cm.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con 4 N se alarga 2 cm; con 8 N, 4 cm. Doble de fuerza, doble de alargamiento: son proporcionales.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Muelles con distintas pesas colgadas">
                    {/* Línea de referencia sin carga */}
                    <line x1={82} x2={446} y1={Y(10)} y2={Y(10)} stroke={C.muted} strokeDasharray="5 4" strokeWidth={1.4} />
                    <rect x={8} y={Y(10) - 11} width={74} height={22} rx={6} fill="#fffef7" stroke={`${C.muted}88`} />
                    <text x={45} y={Y(10) + 4} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.muted}>
                      {hsub("L_0 = 10 cm")}
                    </text>

                    <Spring x={124} length={10} />
                    <text x={124} y={258} textAnchor="middle" fontSize={12} fill={C.muted}>
                      sin carga
                    </text>

                    <Spring x={212} length={11} load="2 N" />
                    <path d={`M238,${Y(10)} V${Y(11)}`} stroke={C.tangent} strokeWidth={2.5} />
                    <text x={212} y={258} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.tangent}>
                      +1 cm
                    </text>

                    <g opacity={beat >= 1 ? 1 : 0.2}>
                      <Spring x={300} length={12} load="4 N" />
                      <path d={`M326,${Y(10)} V${Y(12)}`} stroke={C.tangent} strokeWidth={2.5} />
                      <text x={300} y={258} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.tangent}>
                        +2 cm
                      </text>

                      <Spring x={388} length={14} load="8 N" />
                      <path d={`M414,${Y(10)} V${Y(14)}`} stroke={C.tangent} strokeWidth={2.5} />
                      <text x={388} y={258} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.tangent}>
                        +4 cm
                      </text>
                    </g>

                    {beat >= 1 && (
                      <g>
                        <rect x={92} y={278} width={296} height={28} rx={14} fill="#e7f5ec" stroke={`${C.tangent}66`} />
                        <text x={240} y={297} textAnchor="middle" fontSize={13} fill={C.ink}>
                          Doble fuerza → doble alargamiento (Δx)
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
              <PageHeading eyebrow="Explicar; una fórmula">La ley de Hooke</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="F = k \cdot \Delta x" />
                    <p>Δx es el alargamiento: lo que crece el muelle, no lo que mide.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con k = 50 N/m y una fuerza de 10 N:</p>
                    <Formula tex="\Delta x = \dfrac{10}{50} = 0{,}2\ \text{m} = 20\ \text{cm}" />
                    <Note tone="blue">Así funciona un dinamómetro: lee la fuerza en el alargamiento de un muelle.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Alargamiento de un muelle">
                    <Ruler x={62} />
                    <path d={`M72,${Y(10)} h182`} stroke={C.muted} strokeDasharray="5 4" />
                    <Spring x={196} length={beat >= 1 ? 16 : 10} load={beat >= 1 ? "F" : undefined} />

                    {/* Rótulo L_0 a la izquierda del muelle, sin tocar espiras */}
                    <rect x={80} y={Y(10) - 24} width={72} height={20} rx={5} fill="#fffef7" stroke={`${C.muted}66`} />
                    <text x={116} y={Y(10) - 10} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.muted}>
                      {hsub("L_0 = 10 cm")}
                    </text>

                    {beat >= 1 && (
                      <>
                        <path d={`M196,${Y(16)} h58`} stroke={C.tangent} strokeDasharray="5 4" />
                        <path d={`M246,${Y(10)} V${Y(16)}`} stroke={C.tangent} strokeWidth={2.5} />
                        <path d={`M242,${Y(10) + 5} L246,${Y(10)} L250,${Y(10) + 5}`} fill="none" stroke={C.tangent} strokeWidth={2} />
                        <path d={`M242,${Y(16) - 5} L246,${Y(16)} L250,${Y(16) - 5}`} fill="none" stroke={C.tangent} strokeWidth={2} />
                        <rect x={256} y={Y(13) - 12} width={38} height={24} rx={6} fill="#e7f5ec" stroke={`${C.tangent}88`} />
                        <text x={275} y={Y(13) + 4} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.tangent}>
                          Δx
                        </text>

                        <rect x={306} y={56} width={160} height={134} rx={10} fill="#fffef7" stroke={`${C.curve}55`} />
                        <text x={386} y={82} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={C.curve}>
                          Alargamiento
                        </text>
                        <text x={386} y={108} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.ink}>
                          {hsub("Δx = L − L_0")}
                        </text>
                        <text x={386} y={136} textAnchor="middle" fontSize={12} fill={C.muted}>
                          Solo lo que crece
                        </text>
                        <text x={386} y={154} textAnchor="middle" fontSize={12} fill={C.muted}>
                          al colgar la carga
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        const delta = state.length - NATURAL;
        const stretch = (value: number) => {
          const length = Math.max(5, Math.min(20, Math.round(value * 2) / 2));
          setState((s) => s.length === length ? s : { length, checked: false });
        };
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Estira el muelle</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un muelle mide 10 cm sin carga y su constante es k = 2 N/cm. Le colgamos una pesa de 6 N. ¿Cuánto medirá?</p>
                <p className="nb-caption">Agarra la pesa de 6 N y muévela hasta la posición de equilibrio. La línea discontinua señala la longitud sin carga.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: longitud del muelle con una pesa de 6 newtons">
                  <Ruler x={62} />
                  <path d={`M72,${Y(NATURAL)} h182`} stroke={C.muted} strokeDasharray="5 4" />
                  <Spring x={196} length={state.length} load="6 N" color={solved ? C.tangent : C.ink} />

                  {/* Etiqueta L_0 completamente a la izquierda del muelle */}
                  <rect x={78} y={Y(NATURAL) - 24} width={76} height={20} rx={5} fill="#fffef7" stroke={`${C.muted}66`} />
                  <text x={116} y={Y(NATURAL) - 10} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.muted}>
                    {hsub("sin carga: L_0")}
                  </text>

                  {/* Cota verde limpia sin invadir la tarjeta */}
                  {delta !== 0 && (
                    <g>
                      <path d={`M242,${Y(NATURAL)} V${Y(state.length)}`} stroke={delta > 0 ? C.tangent : C.derivative} strokeWidth={2.4} />
                      <rect x={250} y={(Y(NATURAL) + Y(state.length)) / 2 - 11} width={44} height={22} rx={6} fill={delta > 0 ? "#e7f5ec" : "#fdf2f0"} stroke={`${delta > 0 ? C.tangent : C.derivative}88`} />
                      <text x={272} y={(Y(NATURAL) + Y(state.length)) / 2 + 4} textAnchor="middle" fontSize={12} fontWeight={700} fill={delta > 0 ? C.tangent : C.derivative}>
                        Δx
                      </text>
                    </g>
                  )}

                  {/* Tarjeta de lectura derecha */}
                  <rect x={306} y={58} width={160} height={134} rx={10} fill={solved ? "#e7f5ec" : "#fffef7"} stroke={solved ? C.tangent : C.curve} strokeWidth={1.6} />
                  <text x={386} y={84} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={C.ink}>
                    Tu muelle
                  </text>
                  <text x={386} y={114} textAnchor="middle" fontSize={16} fontWeight={700} fill={solved ? C.tangent : C.curve}>
                    {`L = ${num(state.length)} cm`}
                  </text>
                  <text x={386} y={142} textAnchor="middle" fontSize={13} fontWeight={600} fill={delta > 0 ? C.tangent : C.muted}>
                    {`Δx = ${num(delta)} cm`}
                  </text>
                  <text x={386} y={170} textAnchor="middle" fontSize={11} fill={C.muted}>
                    Carga: 6 N · k = 2 N/cm
                  </text>

                  <Agarre x={196} y={Y(state.length) + 21} label={`Pesa de 6 N, longitud ${num(state.length)} cm`}
                    onMove={(_, y) => stretch((y - 21 - TOP) / PX)}
                    onStep={(d) => stretch(state.length - d / 2)}>
                    <rect x={-23} y={-15} width={46} height={31} rx={6} fill="transparent" stroke={solved ? C.tangent : C.secant} />
                    <path d="M-17 -5 v10 M17 -5 v10" stroke={C.secant} strokeWidth={2} strokeLinecap="round" />
                  </Agarre>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

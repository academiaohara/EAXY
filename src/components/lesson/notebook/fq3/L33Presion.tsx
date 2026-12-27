"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { hsub } from "../svg-sub";
import { Persona } from "./instrumentos";
import { RaquetaNieve } from "./fuerzas";

/** Física y Química 3.º ESO · 07 Las fuerzas y sus efectos · 4. La presión. */

/** Reto: una persona de 600 N sobre nieve que aguanta 2000 Pa. Cuadrícula de 10 cm × 10 cm (0,01 m²). */
export const WEIGHT = 600;
export const SNOW_MAX = 2000;
const CELL = 26;
const X0 = 196;
const Y0 = 50;
const MAX_W = 10;
const MAX_H = 8;

type State = { w: number; h: number; checked: boolean };
const INITIAL: State = { w: 3, h: 2, checked: false };
const size = (v: unknown, hi: number, d: number) => (typeof v === "number" && Number.isInteger(v) && v >= 1 && v <= hi ? v : d);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { w: size(s.w, MAX_W, 3), h: size(s.h, MAX_H, 2), checked: s.checked === true };
};

/** Superficie en m² de un rectángulo de w × h cuadros de 10 cm. */
export const area = (w: number, h: number) => (w * h) / 100;
/** Presión en pascales: P = F / S. */
export const pressure = (force: number, s: number) => Math.round((force / s) * 1000) / 1000;

export function checkSnowshoe(w: number, h: number) {
  const s = area(w, h);
  const p = pressure(WEIGHT, s);
  const pText = plainRelation(p, 0).replace(/^=\s/, "");
  if (w * h === 30) return { ok: true, message: `Conseguido: S = ${num(s)} m² y P = 600 / ${num(s)} = 2000 Pa, justo lo que aguanta la nieve. Una raqueta más pequeña se hundiría.` };
  if (p > SNOW_MAX) return { ok: false, message: `Con S = ${num(s)} m², P = 600 / ${num(s)} ${pText.startsWith("≈") ? pText : `= ${pText}`} Pa: más de 2000 Pa, se hunde.` };
  return { ok: false, message: `Con S = ${num(s)} m² la presión es ${pText} Pa y no se hunde, pero buscamos la raqueta más pequeña que aguanta.` };
}

export default function L33Presion() {
  const [state, setState] = useNotebookState("fq3-33", INITIAL, validate);
  const result = state.checked ? checkSnowshoe(state.w, state.h) : null;
  const solved = result?.ok === true;
  const s = area(state.w, state.h);
  const p = pressure(WEIGHT, s);
  const fill = solved ? C.tangent : p > SNOW_MAX ? C.derivative : C.curve;

  const pages: NotebookPage[] = [
    {
      title: "Fuerza y superficie",
      beats: 2,
      tutor: {
        say: ["La presión es la fuerza que se reparte sobre cada metro cuadrado: P = F / S."],
        doubts: [{ id: "pascal", label: "¿Cuánto es un pascal?", message: "Muy poco: una hoja de papel sobre la mesa ejerce alrededor de 1 Pa. Por eso se usan kPa, bar o atmósferas." }],
      },
    },
    {
      title: "Más o menos presión",
      beats: 2,
      tutor: {
        say: ["Con la misma fuerza, menos superficie es más presión, y más superficie es menos presión."],
        doubts: [{ id: "atm", label: "¿Qué es una atmósfera?", message: "La presión del aire a nivel del mar: 1 atm ≈ 101 300 Pa. Un bar son 100 000 Pa." }],
      },
    },
    {
      title: "Diseña la raqueta",
      done: solved,
      tutor: {
        say: ["Una persona de 600 N quiere andar sobre nieve que aguanta 2000 Pa. Dibuja la raqueta más pequeña con la que no se hunde."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Despeja S = F / P. Cada cuadro de la cuadrícula es de 10 cm × 10 cm, es decir, 0,01 m²." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-33" title="La presión" level="Física y Química; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; repartir la fuerza">Fuerza y superficie</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="P = \dfrac{F}{S}" />
                    <p>Se mide en pascales: 1 Pa = 1 N/m². Un ladrillo de 30 N tumbado sobre 0,03 m² ejerce 30 / 0,03 = 1000 Pa.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>De pie, sobre 0,01 m², el mismo ladrillo ejerce 30 / 0,01 = 3000 Pa: la fuerza no cambia, pero se reparte en menos superficie.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un ladrillo tumbado y de pie sobre arena">
                    {/* Lecho de arena */}
                    <rect x={36} y={218} width={408} height={50} rx={6} fill={`${C.secant}24`} stroke="#d9d0be" strokeWidth={1.1} />
                    {[62, 108, 174, 238, 286, 396, 422].map((gx, i) => (
                      <circle key={gx} cx={gx} cy={236 + (i % 3) * 10} r={1.6} fill={C.secant} opacity={0.55} />
                    ))}

                    {/* Ladrillo tumbado: poco hundido */}
                    <rect x={68} y={184} width={150} height={40} rx={4} fill={`${C.derivative}34`} stroke={C.ink} strokeWidth={1.6} />
                    <line x1={118} y1={184} x2={118} y2={224} stroke={`${C.derivative}66`} strokeWidth={1.1} />
                    <line x1={168} y1={184} x2={168} y2={224} stroke={`${C.derivative}66`} strokeWidth={1.1} />
                    <Arrow x1={143} y1={128} x2={143} y2={178} color={C.curve} label="30 N" labelSide="right" />
                    <rect x={54} y={276} width={178} height={28} rx={9} fill="#fffef7" stroke={C.curve} strokeWidth={1.2} />
                    <text x={143} y={294} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.curve}>
                      {hsub("S = 0,03 m² → 1000 Pa")}
                    </text>

                    {/* Ladrillo de pie: más hundido */}
                    <g opacity={beat >= 1 ? 1 : 0.15}>
                      <rect x={316} y={94} width={50} height={150} rx={4} fill={`${C.derivative}34`} stroke={C.ink} strokeWidth={1.6} />
                      <line x1={316} y1={144} x2={366} y2={144} stroke={`${C.derivative}66`} strokeWidth={1.1} />
                      <line x1={316} y1={194} x2={366} y2={194} stroke={`${C.derivative}66`} strokeWidth={1.1} />
                      <Arrow x1={341} y1={38} x2={341} y2={88} color={C.curve} label="30 N" labelSide="right" />
                      <text x={380} y={236} fontSize={11.5} fontWeight={600} fill={C.derivative}>
                        se hunde más
                      </text>
                      <rect x={252} y={276} width={178} height={28} rx={9} fill="#fffef7" stroke={C.derivative} strokeWidth={1.2} />
                      <text x={341} y={294} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.derivative}>
                        {hsub("S = 0,01 m² → 3000 Pa")}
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
              <PageHeading eyebrow="Explicar; elegir la superficie">Más o menos presión</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Para clavar o cortar</strong> se reduce la superficie: la punta de un clavo, el filo de un cuchillo, una aguja.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Para no hundirse</strong> se agranda: esquís, raquetas de nieve, las orugas de un tractor o los cimientos anchos.</p>
                    <Note tone="blue">La fuerza que cuenta es la perpendicular a la superficie, casi siempre el peso.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un clavo que se hunde y una raqueta que no">
                    {/* Izquierda: clavo */}
                    <rect x={40} y={196} width={170} height={74} rx={5} fill={`${C.secant}26`} stroke="#d9d0be" strokeWidth={1.1} />
                    <line x1={52} y1={222} x2={198} y2={222} stroke={`${C.secant}55`} strokeWidth={1} />
                    <line x1={52} y1={248} x2={198} y2={248} stroke={`${C.secant}55`} strokeWidth={1} />
                    <rect x={109} y={88} width={32} height={6} rx={2} fill={C.muted} stroke={C.ink} strokeWidth={1.3} />
                    <polygon points="122,94 128,94 128,214 125,226 122,214" fill="#fffef7" stroke={C.ink} strokeWidth={1.5} strokeLinejoin="round" />
                    <Arrow x1={125} y1={30} x2={125} y2={82} color={C.curve} label="F" labelSide="right" />
                    <rect x={54} y={280} width={142} height={26} rx={9} fill={`${C.derivative}14`} stroke={C.derivative} strokeWidth={1.1} />
                    <text x={125} y={297} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.derivative}>
                      clava · S mínima
                    </text>

                    {/* Derecha: raqueta */}
                    <g opacity={beat >= 1 ? 1 : 0.15}>
                      <rect x={268} y={196} width={174} height={74} rx={5} fill={`${C.curve}12`} stroke="#d9d0be" strokeWidth={1.1} />
                      <g pointerEvents="none">
                        <RaquetaNieve x={355} y={178} w={146} h={64} />
                      </g>
                      <Arrow x1={355} y1={28} x2={355} y2={142} color={C.curve} label="F" labelSide="right" />
                      <rect x={282} y={280} width={146} height={26} rx={9} fill={`${C.tangent}14`} stroke={C.tangent} strokeWidth={1.1} />
                      <text x={355} y={297} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.tangent}>
                        no se hunde · S amplia
                      </text>
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        const rw = state.w * CELL;
        const rh = state.h * CELL;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Diseña la raqueta</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una persona de 600 N quiere cruzar nieve que aguanta como mucho 2000 Pa. Dibuja la superficie de apoyo más pequeña con la que no se hunde.</p>
                <p className="nb-caption">Arrastra la esquina de la raqueta. Cada cuadro mide 10 cm × 10 cm. Cuanto mayor sea la presión, más grandes serán los puntos.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((st) => ({ ...st, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: superficie de la raqueta para no hundirse en la nieve">
                  {/* Panel izquierdo de datos vivos */}
                  <rect x={16} y={36} width={136} height={252} rx={12} fill="#fffef7" stroke={solved ? C.tangent : "#d9d0be"} strokeWidth={1.3} />
                  <g pointerEvents="none">
                    <path d="M24 86Q48 81 66 86T144 86V98H24Z" fill="#d2edff" />
                    <g transform={`translate(0 ${p > SNOW_MAX ? 11 : 0})`}>
                      <Persona x={84} y={61} w={44} h={44} />
                      <rect x={84 - 3*state.w} y={82} width={6*state.w} height={4} rx={2} fill={fill} />
                    </g>
                    {p > SNOW_MAX && <path d="M24 89Q65 84 85 89T144 89V99H24Z" fill="#acd9f4" />}
                  </g>
                  <text x={84} y={114} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.ink}>
                    peso: 600 N
                  </text>
                  <text x={84} y={134} textAnchor="middle" fontSize={11.5} fill={C.muted}>
                    límite: 2000 Pa
                  </text>
                  <line x1={28} y1={148} x2={140} y2={148} stroke="#d9d0be" strokeWidth={1} />
                  <text x={84} y={176} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink}>
                    {hsub(`S = ${num(s)} m²`)}
                  </text>
                  <text x={84} y={206} textAnchor="middle" fontSize={14} fontWeight={700} fill={fill}>
                    {`P ${plainRelation(p, 0)} Pa`}
                  </text>
                  <rect x={28} y={230} width={112} height={26} rx={9} fill={p > SNOW_MAX ? `${C.derivative}18` : `${C.tangent}18`} stroke={p > SNOW_MAX ? C.derivative : C.tangent} strokeWidth={1.1} />
                  <text x={84} y={247} textAnchor="middle" fontSize={12} fontWeight={600} fill={p > SNOW_MAX ? C.derivative : C.tangent}>
                    {solved ? "¡límite exacto!" : p > SNOW_MAX ? "se hunde" : "no se hunde"}
                  </text>

                  {/* Cuadrícula de nieve */}
                  <rect x={X0} y={Y0} width={MAX_W * CELL} height={MAX_H * CELL} rx={4} fill={`${C.curve}08`} stroke="#d9d0be" strokeWidth={1} />
                  {Array.from({ length: MAX_W + 1 }, (_, i) => (
                    <line key={`v${i}`} x1={X0 + i * CELL} x2={X0 + i * CELL} y1={Y0} y2={Y0 + MAX_H * CELL} stroke={C.muted} strokeOpacity={0.22} />
                  ))}
                  {Array.from({ length: MAX_H + 1 }, (_, i) => (
                    <line key={`h${i}`} x1={X0} x2={X0 + MAX_W * CELL} y1={Y0 + i * CELL} y2={Y0 + i * CELL} stroke={C.muted} strokeOpacity={0.22} />
                  ))}

                  {/* Raqueta seleccionada */}
                  <rect x={X0} y={Y0} width={rw} height={rh} rx={8} fill={`${fill}30`} stroke={fill} strokeWidth={2.2} />
                  {Array.from({ length:state.w*state.h }, (_,i) =>
                    <circle key={i} cx={X0+(i%state.w+0.5)*CELL} cy={Y0+(Math.floor(i/state.w)+0.5)*CELL}
                      r={Math.min(7, 2+Math.sqrt(p/1000))} fill={fill} opacity={0.55} pointerEvents="none" />)}
                  <text x={X0 + rw / 2} y={Y0 - 10} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                    {`${state.w * 10} cm`}
                  </text>
                  <text x={X0 - 7} y={Y0 + rh / 2 + 4} textAnchor="end" fontSize={12} fontWeight={600} fill={C.ink}>
                    {`${state.h * 10} cm`}
                  </text>
                  <text x={X0 + (MAX_W * CELL) / 2} y={Y0 + MAX_H * CELL + 24} textAnchor="middle" fontSize={11.5} fill={C.muted}>
                    {hsub("1 cuadro = 10 × 10 cm = 0,01 m²")}
                  </text>

                  <DraggablePoint
                    x={X0 + rw}
                    y={Y0 + rh}
                    label={`Esquina de la raqueta: ${state.w * 10} cm por ${state.h * 10} cm`}
                    color={solved ? C.tangent : C.secant}
                    step={CELL}
                    onMove={(mx, my) => {
                      const w = Math.max(1, Math.min(MAX_W, Math.round((mx - X0) / CELL)));
                      const h = Math.max(1, Math.min(MAX_H, Math.round((my - Y0) / CELL)));
                      setState((st) => (st.w === w && st.h === h ? st : { w, h, checked: false }));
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

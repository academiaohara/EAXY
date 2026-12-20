"use client";

import { useRef, type ReactNode } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Arrow } from "../fq2/fuerzas";
import { Pesa } from "./fuerzas";

/** Física y Química 3.º ESO · 07 Las fuerzas y sus efectos · 5. Presión en los fluidos y principio de Arquímedes. */

/** Reto: cubo de madera de 10 cm de arista y 600 kg/m³ en agua (g = 10 N/kg). Pesa 6 N. */
export const SIDE = 10;
export const WOOD = 600;
export const WATER_RHO = 1000;
export const G = 10;
const PX = 10;
const SURFACE = 140;
const CX = 240;

type State = { depth: number; checked: boolean };
const INITIAL: State = { depth: 2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.depth === "number" && Number.isInteger(s.depth) && s.depth >= 0 && s.depth <= SIDE;
  return { depth: ok ? (s.depth as number) : 2, checked: s.checked === true };
};

/** Peso del cubo en newtons: ρ · V · g, con V en m³. */
export const cubeWeight = (rho = WOOD) => Math.round(rho * (SIDE / 100) ** 3 * G * 1000) / 1000;
/** Empuje en newtons con `depth` cm sumergidos: ρ(agua) · g · V(sumergido). */
export const buoyancy = (depth: number) => Math.round(WATER_RHO * G * (SIDE / 100) ** 2 * (depth / 100) * 1000) / 1000;
/** Presión hidrostática en pascales a h metros de profundidad. */
export const hydrostatic = (h: number, rho = WATER_RHO) => rho * G * h;

export function checkFloat(depth: number) {
  const p = cubeWeight();
  const e = buoyancy(depth);
  if (e === p) return { ok: true, message: "Conseguido: con 6 cm sumergidos desaloja 0,6 L de agua, que pesan 6 N. El empuje iguala al peso: flota con el 60 % dentro, igual que 600 / 1000." };
  if (e < p) return { ok: false, message: `Con ${depth} cm sumergidos el empuje es ${e} N, menor que el peso de 6 N: el cubo se hundiría más.` };
  return { ok: false, message: `Con ${depth} cm sumergidos el empuje es ${e} N, mayor que el peso de 6 N: el cubo subiría.` };
}

function Tank({ children }: { children?: ReactNode }) {
  return (
    <g>
      <rect x={110} y={SURFACE} width={260} height={160} fill={`${C.curve}20`} />
      <rect x={110} y={SURFACE + 80} width={260} height={80} fill={`${C.curve}12`} />
      <path d="M110,42 V300 H370 V42" stroke={C.ink} strokeWidth={1.7} fill="none" strokeLinejoin="round" />
      <path d={`M110,${SURFACE} q26,-4 52,0 t52,0 t52,0 t52,0 t52,0`} stroke={C.curve} strokeWidth={2} fill="none" />
      {children}
    </g>
  );
}

const DIRS: [number, number][] = [
  [1, 0],
  [0, 1],
  [-1, 0],
  [0, -1],
];

export default function L34Arquimedes() {
  const grabOffset = useRef(0);
  const [state, setState] = useNotebookState("fq3-34", INITIAL, validate);
  const result = state.checked ? checkFloat(state.depth) : null;
  const solved = result?.ok === true;
  const top = SURFACE - (SIDE - state.depth) * PX;
  const mid = top + (SIDE * PX) / 2;
  const e = buoyancy(state.depth);
  const w = cubeWeight();

  const pages: NotebookPage[] = [
    {
      title: "Presión dentro de un líquido",
      beats: 2,
      tutor: {
        say: ["En un líquido, la presión crece con la profundidad y empuja en todas las direcciones."],
        doubts: [{ id: "oidos", label: "¿Por qué duelen los oídos al bucear?", message: "Porque el agua aprieta el tímpano desde fuera más que el aire desde dentro. Por eso se compensa soplando con la nariz tapada." }],
      },
    },
    {
      title: "Principio de Arquímedes",
      beats: 2,
      tutor: {
        say: ["Un cuerpo sumergido recibe un empuje hacia arriba igual al peso del fluido que desaloja."],
        doubts: [{ id: "barco", label: "¿Cómo flota un barco de acero?", message: "Su casco encierra mucho aire, así que su densidad media es menor que la del agua y desaloja mucha agua." }],
      },
    },
    {
      title: "Deja flotar el cubo",
      done: solved,
      tutor: {
        say: ["Un cubo de madera de 10 cm de arista y 600 kg/m³ pesa 6 N. Colócalo a la altura a la que flota en equilibrio."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Cada centímetro sumergido desaloja 0,1 L de agua, que pesa 1 N. ¿Cuántos centímetros hacen 6 N?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-34" title="Presión en los fluidos y principio de Arquímedes" level="Física y Química; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; más hondo, más presión">Presión dentro de un líquido</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="P = \rho \cdot g \cdot h" />
                    <p>A 5 m de profundidad en agua: 1000 · 10 · 5 = 50 000 Pa.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>A 10 m, 100 000 Pa: casi una atmósfera más que en la superficie.</p>
                    <Note tone="blue">La presión del aire también es la de un fluido: disminuye al subir una montaña.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Presión del agua a 5 y a 10 metros de profundidad">
                    <rect x={54} y={44} width={376} height={250} rx={6} fill={`${C.curve}1c`} />
                    <rect x={54} y={164} width={376} height={130} rx={4} fill={`${C.curve}14`} />
                    <path d="M54,44 q31,-4 62,0 t62,0 t62,0 t62,0 t64,0 t64,0" stroke={C.curve} strokeWidth={2.2} fill="none" />
                    <text x={118} y={32} fontSize={11.5} fontWeight={600} fill={C.curve}>
                      superficie · 0 m
                    </text>

                    {[5, 10].map((h) => (
                      <g key={h}>
                        <line x1={54} x2={70} y1={44 + h * 22} y2={44 + h * 22} stroke={C.ink} strokeWidth={1.3} />
                        <text x={76} y={48 + h * 22} fontSize={12} fontWeight={600} fill={C.muted}>
                          {`${h} m`}
                        </text>
                      </g>
                    ))}
                    {[5, 10].map((h, i) => {
                      const cy = 44 + h * 22;
                      const len = h * 2.8;
                      return (
                        <g key={h} opacity={beat >= i ? 1 : 0.15}>
                          <circle cx={210} cy={cy} r={8} fill={`${C.secant}66`} stroke={C.secant} strokeWidth={1.5} />
                          {DIRS.map(([ux, uy], dIdx) => (
                            <Arrow key={dIdx} x1={210 + ux * (13 + len)} y1={cy + uy * (13 + len)} x2={210 + ux * 11} y2={cy + uy * 11} color={C.derivative} width={2} />
                          ))}
                          <rect x={268} y={cy - 14} width={148} height={28} rx={9} fill="#fffef7" stroke={C.curve} strokeWidth={1.2} />
                          <text x={342} y={cy + 4} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.ink}>
                            {`${String(hydrostatic(h)).replace(/\B(?=(\d{3})+(?!\d))/g, " ")} Pa`}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; el empuje">Principio de Arquímedes</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="E = \rho_{\text{fluido}} \cdot g \cdot V_{\text{sumergido}}" />
                    <p>Si el empuje alcanza al peso antes de que el cuerpo se sumerja del todo, <strong>flota</strong>.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si ni sumergido del todo el empuje llega al peso, se <strong>hunde</strong>. Flota lo que es menos denso que el fluido.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un corcho flota y un trozo de hierro se hunde">
                    <Tank>
                      {/* Bloque que flota */}
                      <rect x={136} y={64} width={88} height={22} rx={8} fill={`${C.tangent}18`} stroke={C.tangent} strokeWidth={1.1} />
                      <text x={180} y={79} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.tangent}>
                        flota (E = P)
                      </text>
                      <rect x={150} y={SURFACE - 42} width={60} height={58} rx={4} fill={`${C.secant}44`} stroke={C.ink} strokeWidth={1.6} />
                      <line x1={156} y1={SURFACE - 26} x2={204} y2={SURFACE - 26} stroke={`${C.secant}77`} strokeWidth={1} />
                      <Arrow x1={168} y1={SURFACE - 14} x2={168} y2={SURFACE - 58} color={C.tangent} label="E" labelSide="left" />
                      <Arrow x1={192} y1={SURFACE - 14} x2={192} y2={SURFACE + 30} color={C.derivative} label="P" labelSide="right" />

                      {/* Bloque que se hunde */}
                      <g opacity={beat >= 1 ? 1 : 0.15}>
                        <rect x={256} y={206} width={96} height={22} rx={8} fill={`${C.derivative}18`} stroke={C.derivative} strokeWidth={1.1} />
                        <text x={304} y={221} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.derivative}>
                          se hunde (E &lt; P)
                        </text>
                        <rect x={280} y={239} width={48} height={50} rx={4} fill={`${C.muted}66`} stroke={C.ink} strokeWidth={1.6} />
                        <g pointerEvents="none">
                          <Pesa x={304} y={264} w={32} h={36} opacity={0.85} />
                        </g>
                        <Arrow x1={266} y1={264} x2={266} y2={242} color={C.tangent} label="E" labelSide="left" />
                        <Arrow x1={339} y1={256} x2={339} y2={294} color={C.derivative} label="P" labelSide="right" />
                      </g>
                    </Tank>
                  </svg>
                </div>
              </div>
            </>
          );
        const submergedColor = e === w ? C.tangent : e < w ? C.derivative : C.curve;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Deja flotar el cubo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un cubo de madera de 10 cm de arista y 600 kg/m³ pesa 6 N. ¿Cuánto se hunde cuando flota en agua?</p>
                <p className="nb-caption">Arrastra el cubo hacia arriba o hacia abajo. La flecha verde es el empuje y la roja, el peso.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: profundidad a la que flota un cubo de madera">
                  {/* Tarjeta lateral izquierda */}
                  <rect x={10} y={70} width={92} height={178} rx={11} fill="#fffef7" stroke={solved ? C.tangent : "#d9d0be"} strokeWidth={1.3} />
                  <text x={56} y={94} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.muted}>
                    sumergido
                  </text>
                  <text x={56} y={114} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.ink}>
                    {`${state.depth} cm`}
                  </text>
                  <text x={56} y={134} textAnchor="middle" fontSize={11.5} fill={C.muted}>
                    {`${String(state.depth / 10).replace(".", ",")} L agua`}
                  </text>
                  <line x1={22} y1={146} x2={90} y2={146} stroke="#d9d0be" strokeWidth={1} />
                  <text x={56} y={168} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.tangent}>
                    {`E = ${e} N`}
                  </text>
                  <text x={56} y={188} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.derivative}>
                    P = 6 N
                  </text>
                  <rect x={18} y={206} width={76} height={24} rx={8} fill={`${submergedColor}18`} stroke={submergedColor} strokeWidth={1} />
                  <text x={56} y={222} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={submergedColor}>
                    {e === w ? "equilibrio" : e < w ? "se hunde" : "sube"}
                  </text>

                  <Tank>
                    {[2, 4, 6, 8, 10].map((cm) => (
                      <line key={cm} x1={363} x2={370} y1={SURFACE + cm * PX} y2={SURFACE + cm * PX} stroke={C.muted} strokeWidth={1.1} />
                    ))}
                    <rect x={CX - 50} y={top} width={100} height={100} rx={4} fill="#f3c586" stroke={solved ? C.tangent : C.ink} strokeWidth={1.7} />
                    {state.depth > 0 && <rect x={CX - 50} y={SURFACE} width={100} height={state.depth * PX} fill={`${C.curve}34`} />}
                    <g transform={`translate(${CX} ${top})`} stroke="#a0632d" strokeWidth={1.2} opacity={0.45} fill="none">
                      {[12,35,60,80].map(y => <path key={y} d={`M-48 ${y}q20 -7 45 0t51 0`} />)}
                      <ellipse cx={-29} cy={50} rx={10} ry={4} />
                    </g>
                    <Arrow x1={CX - 18} y1={mid} x2={CX - 18} y2={mid - e * 10} color={C.tangent} label={`E = ${e} N`} labelSide="left" />
                    <Arrow x1={CX + 18} y1={mid} x2={CX + 18} y2={mid + w * 10} color={C.derivative} label="P = 6 N" labelSide="right" />

                    <line x1={378} y1={SURFACE} x2={378} y2={SURFACE + state.depth * PX} stroke={C.ink} strokeWidth={1.6} />
                    <line x1={374} y1={SURFACE} x2={382} y2={SURFACE} stroke={C.ink} strokeWidth={1.4} />
                    <line x1={374} y1={SURFACE + state.depth * PX} x2={382} y2={SURFACE + state.depth * PX} stroke={C.ink} strokeWidth={1.4} />
                    <text x={390} y={SURFACE + (state.depth * PX) / 2 + 4} fontSize={13} fontWeight={600} fill={C.ink}>
                      {`${state.depth} cm`}
                    </text>
                  </Tank>
                  <g onPointerDownCapture={ev => {
                    const matrix = ev.currentTarget.ownerSVGElement?.getScreenCTM();
                    if (!matrix) return;
                    const localY = new DOMPoint(ev.clientX,ev.clientY).matrixTransform(matrix.inverse()).y;
                    grabOffset.current = localY - top;
                  }} onKeyDownCapture={() => {grabOffset.current = 0;}}>
                  <DraggablePoint
                    hitArea={{x:CX-50,y:top,width:100,height:100}}
                    x={CX}
                    y={top}
                    label={`Cubo sumergido ${state.depth} cm`}
                    color={solved ? C.tangent : C.secant}
                    step={PX}
                    onMove={(_, my) => {
                      const d = Math.max(0, Math.min(SIDE, Math.round(SIDE - (SURFACE - my + grabOffset.current) / PX)));
                      setState((s) => (s.depth === d ? s : { depth: d, checked: false }));
                    }}
                  />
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

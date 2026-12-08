"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import type { ReactNode } from "react";
import { Arrow } from "../fq2/fuerzas";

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
      <rect x={110} y={SURFACE} width={260} height={160} fill={`${C.curve}22`} />
      <path d={`M110,40 V300 H370 V40`} stroke={C.ink} strokeWidth={1.6} fill="none" />
      <line x1={110} x2={370} y1={SURFACE} y2={SURFACE} stroke={C.curve} strokeWidth={2} />
      {children}
    </g>
  );
}

export default function L34Arquimedes() {
  const [state, setState] = useNotebookState("fq3-34", INITIAL, validate);
  const result = state.checked ? checkFloat(state.depth) : null;
  const solved = result?.ok === true;
  const top = SURFACE - (SIDE - state.depth) * PX;
  const mid = top + (SIDE * PX) / 2;
  const e = buoyancy(state.depth);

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
    <Notebook lessonId="fq3-34" title="Presión en los fluidos y principio de Arquímedes" level="Física y Química · 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · más hondo, más presión">Presión dentro de un líquido</PageHeading>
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
                    <rect x={60} y={40} width={360} height={260} fill={`${C.curve}22`} />
                    <line x1={60} x2={420} y1={40} y2={40} stroke={C.curve} strokeWidth={2} />
                    {[0, 5, 10].map((h) => (
                      <g key={h}>
                        <line x1={60} x2={74} y1={40 + h * 24} y2={40 + h * 24} stroke={C.ink} />
                        <text x={80} y={44 + h * 24} fontSize={12} fill={C.muted}>
                          {`${h} m`}
                        </text>
                      </g>
                    ))}
                    {[5, 10].map((h, i) => (
                      <g key={h} opacity={beat >= i ? 1 : 0.15}>
                        <circle cx={260} cy={40 + h * 24} r={8} fill={`${C.secant}66`} stroke={C.secant} />
                        {[0, 90, 180, 270].map((a) => {
                          const len = h * 3;
                          const ux = Math.cos((a * Math.PI) / 180);
                          const uy = Math.sin((a * Math.PI) / 180);
                          return <Arrow key={a} x1={260 + ux * (12 + len)} y1={40 + h * 24 + uy * (12 + len)} x2={260 + ux * 11} y2={40 + h * 24 + uy * 11} color={C.derivative} width={2} />;
                        })}
                        <text x={310} y={44 + h * 24} fontSize={13} fill={C.ink}>
                          {`${String(hydrostatic(h)).replace(/\B(?=(\d{3})+(?!\d))/g, " ")} Pa`}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · el empuje">Principio de Arquímedes</PageHeading>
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
                      <rect x={150} y={SURFACE - 44} width={60} height={60} rx={3} fill={`${C.secant}44`} stroke={C.ink} strokeWidth={1.6} />
                      <Arrow x1={170} y1={SURFACE - 14} x2={170} y2={SURFACE - 64} color={C.tangent} label="E" />
                      <Arrow x1={190} y1={SURFACE - 14} x2={190} y2={SURFACE + 36} color={C.derivative} label="P" />
                      <g opacity={beat >= 1 ? 1 : 0.15}>
                        <rect x={280} y={250} width={50} height={50} rx={3} fill={`${C.muted}88`} stroke={C.ink} strokeWidth={1.6} />
                        <Arrow x1={296} y1={275} x2={296} y2={235} color={C.tangent} label="E" />
                        <Arrow x1={314} y1={275} x2={314} y2={315} color={C.derivative} label="P" />
                      </g>
                    </Tank>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Deja flotar el cubo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un cubo de madera de 10 cm de arista y 600 kg/m³ pesa 6 N. ¿Cuánto se hunde cuando flota en agua?</p>
                <p className="nb-caption">Arrastra el cubo hacia arriba o hacia abajo. La flecha verde es el empuje y la roja, el peso.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: profundidad a la que flota un cubo de madera">
                  <Tank>
                    <rect x={CX - 50} y={top} width={100} height={100} rx={3} fill={`${C.secant}44`} stroke={solved ? C.tangent : C.ink} strokeWidth={1.6} />
                    <rect x={CX - 50} y={SURFACE} width={100} height={state.depth * PX} fill={`${C.curve}33`} />
                    <Arrow x1={CX - 18} y1={mid} x2={CX - 18} y2={mid - e * 10} color={C.tangent} label={`E = ${e} N`} />
                    <Arrow x1={CX + 18} y1={mid} x2={CX + 18} y2={mid + cubeWeight() * 10} color={C.derivative} label="P = 6 N" />
                    <text x={390} y={SURFACE + (state.depth * PX) / 2 + 4} fontSize={13} fill={C.ink}>
                      {`${state.depth} cm`}
                    </text>
                    <path d={`M376,${SURFACE} V${SURFACE + state.depth * PX}`} stroke={C.ink} strokeWidth={1.6} />
                  </Tank>
                  <DraggablePoint
                    x={CX}
                    y={top}
                    label={`Cubo sumergido ${state.depth} cm`}
                    color={solved ? C.tangent : C.secant}
                    step={PX}
                    onMove={(_, my) => {
                      const d = Math.max(0, Math.min(SIDE, Math.round(SIDE - (SURFACE - my) / PX)));
                      setState((s) => (s.depth === d ? s : { depth: d, checked: false }));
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

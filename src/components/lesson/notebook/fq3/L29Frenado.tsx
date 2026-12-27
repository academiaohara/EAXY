"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { num } from "../fq2/movimiento";
import { hsub } from "../svg-sub";
import { useState } from "react";
import { Piedra, Trayecto } from "./mecanica";
import { Piece } from "../fq2/atomo";
import { Coche, Persona } from "./instrumentos";

/** Física y Química 3.º ESO · 06 El movimiento · 5. Caída libre, lanzamientos y distancia de frenado. */

/** Reto: tiempo de reacción 0,5 s y frenada a 5 m/s²: velocidad para pararse justo en el paso de cebra, a 50 m. */
export const REACTION = 0.5;
export const DECEL = 5;
export const ZEBRA = 50;

type State = { v: number; checked: boolean };
const INITIAL: State = { v: 26, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.v === "number" && Number.isInteger(s.v / 2) && s.v >= 10 && s.v <= 30;
  return { v: ok ? (s.v as number) : 26, checked: s.checked === true };
};

/** Distancias (m) de reacción y de frenado, y su suma, a v m/s. */
export function stopping(v: number, tr = REACTION, a = DECEL) {
  const reaction = v * tr;
  const braking = (v * v) / (2 * a);
  return { reaction, braking, total: reaction + braking };
}

export function checkStop(v: number) {
  const s = stopping(v);
  if (s.total === ZEBRA) return { ok: true, message: "Conseguido: a 20 m/s (72 km/h), 20 · 0,5 = 10 m de reacción y 20² / 10 = 40 m de frenado: 50 m justos." };
  return {
    ok: false,
    message: `A ${v} m/s recorre ${num(s.reaction)} m mientras reacciona y ${v}² / 10 ${plainRelation(s.braking, 1)} m frenando: se para a ${plainRelation(s.total, 1).replace(/^=\s/, "")} m. ${s.total > ZEBRA ? "Invade el paso de cebra." : "Se para antes: puede ir algo más deprisa."}`,
  };
}

/** Carretera de 0 a 110 m con el paso de cebra en 50 m. */
const RX = (m: number) => 60 + m * 3.6;

function Road({ v, color, run }: { v: number; color: string; run: number }) {
  const s = stopping(v);
  const stopX = Math.min(RX(110), RX(s.total));
  return (
    <g>
      {/* Calzada y líneas */}
      <rect x={RX(0) - 20} y={118} width={RX(110) - RX(0) + 32} height={60} rx={4} fill="#a9bccb" stroke="#d9d0be" strokeWidth={1} />
      <line x1={RX(0) - 16} x2={RX(ZEBRA) - 10} y1={148} y2={148} stroke="#fffef7" strokeWidth={2} strokeDasharray="10 8" />
      <line x1={RX(ZEBRA)} x2={RX(ZEBRA)} y1={118} y2={178} stroke={C.ink} strokeWidth={1.6} strokeDasharray="4 3" />
      <text x={RX(ZEBRA)} y={84} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
        Paso de cebra · 50 m
      </text>
      {Array.from({ length: 6 }, (_, i) => (
        <rect key={i} x={RX(ZEBRA) + 3} y={122 + i * 9} width={18} height={5} fill="white" />
      ))}
      <g pointerEvents="none">
        <Persona x={RX(ZEBRA) + 92} y={77} w={30} h={42} />
      </g>

      {/* Barras de distancia */}
      <rect x={RX(0)} y={190} width={Math.min(RX(110), RX(s.reaction)) - RX(0)} height={14} rx={3} fill={`${C.secant}88`} />
      <rect x={RX(s.reaction)} y={190} width={Math.max(0, stopX - RX(s.reaction))} height={14} rx={3} fill={`${color}88`} />
      <circle cx={RX(0) + 6} cy={220} r={4} fill={C.secant} />
      <text x={RX(0) + 15} y={224} fontSize={12} fontWeight={600} fill={C.secant}>
        {`reacción: ${num(s.reaction)} m`}
      </text>
      <circle cx={210} cy={220} r={4} fill={color} />
      <text x={219} y={224} fontSize={12} fontWeight={600} fill={color}>
        {`frenado: ${num(s.braking, 1)} m`}
      </text>

      <g key={run} transform={`translate(${stopX} 0)`} pointerEvents="none">
        {run>0 && <Trayecto from={RX(0)} to={stopX} reaction={{x:RX(s.reaction),seconds:REACTION}} seconds={REACTION + v/DECEL} />}
        <Coche x={-23} y={148} w={48} h={30} />
      </g>
      {[0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110].map((m) => (
        <g key={m}>
          <line x1={RX(m)} x2={RX(m)} y1={114} y2={118} stroke={C.muted} strokeWidth={1} />
          <text x={RX(m)} y={108} textAnchor="middle" fontSize={11} fill={C.muted}>
            {m}
          </text>
        </g>
      ))}
    </g>
  );
}

export default function L29Frenado() {
  const [run, replay] = useState(0);
  const [state, setState] = useNotebookState("fq3-29", INITIAL, validate);
  const result = state.checked ? checkStop(state.v) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "La gravedad como aceleración",
      beats: 2,
      tutor: {
        say: ["Cerca del suelo y sin rozamiento, todo cae con la misma aceleración: g ≈ 9,8 m/s²."],
        doubts: [{ id: "pluma", label: "¿Una pluma cae como una piedra?", message: "En el vacío, sí. En el aire, el rozamiento frena mucho más a la pluma." }],
      },
    },
    {
      title: "Distancia de parada",
      beats: 2,
      tutor: {
        say: ["Para parar, el coche recorre primero la distancia de reacción y después la de frenado."],
        doubts: [{ id: "alcohol", label: "¿Qué la alarga?", message: "El cansancio, el alcohol o el móvil alargan el tiempo de reacción; la lluvia o unos neumáticos gastados reducen la frenada." }],
      },
    },
    {
      title: "Párate en el paso de cebra",
      done: solved,
      tutor: {
        say: ["Un conductor tarda 0,5 s en reaccionar y frena a 5 m/s². Elige la velocidad con la que se detiene justo en el paso de cebra, a 50 m."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Distancia de parada = v · 0,5 + v² / (2 · 5). Prueba velocidades y mira dónde se para el coche." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-29" title="Caída libre, lanzamientos y distancia de frenado" level="Física y Química; 3.º ESO" pages={pages} onReset={() => { replay(0);setState(INITIAL); }}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; un MRUA vertical">La gravedad como aceleración</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La caída libre es un MRUA con a = g. Desde el reposo (con g ≈ 10 m/s² para simplificar):</p>
                    <Formula tex="v = g\,t \qquad h = \tfrac{1}{2}\,g\,t^2" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si se lanza hacia arriba a v₀, frena 10 m/s cada segundo hasta pararse a una altura v₀² / (2g). A 20 m/s, sube 20 m.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Posición de una piedra que cae, cada segundo">
                    {/* Suelo */}
                    <rect x={24} y={292} width={432} height={12} rx={3} fill={`${C.muted}24`} />
                    <line x1={24} y1={292} x2={456} y2={292} stroke={C.ink} strokeWidth={1.6} />

                    {/* Columna izquierda: caída libre */}
                    <rect x={30} y={14} width={196} height={24} rx={10} fill={`${C.secant}18`} stroke={C.secant} strokeWidth={1.1} />
                    <text x={128} y={30} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.secant}>
                      {hsub("Caída libre · g ≈ 10 m/s²")}
                    </text>
                    <line x1={82} y1={54} x2={82} y2={288} stroke="#d9d0be" strokeWidth={1.5} strokeDasharray="4 3" />
                    <g pointerEvents="none">
                      <Piedra x={118} y={54} w={26} h={26} />
                    </g>
                    {[0, 1, 2, 3].map((t) => {
                      const cy = 54 + 5 * t * t * 4.8;
                      const arrowLen = t === 0 ? 0 : 8 + t * 4;
                      return (
                        <g key={t}>
                          {t > 0 && <circle cx={118} cy={cy} r={8} fill={`${C.secant}55`} stroke={C.secant} strokeWidth={1.5} />}
                          {t > 0 && (
                            <path d={`M97 ${cy-8}v${arrowLen}m-4 -5l4 5 4-5`} fill="none" stroke={C.derivative} strokeWidth={1.6} strokeLinecap="round" />
                          )}
                          <text x={142} y={cy + 4} fontSize={12} fontWeight={600} fill={C.ink}>
                            {`${t} s · ${5 * t * t} m · ${10 * t} m/s`}
                          </text>
                        </g>
                      );
                    })}

                    {/* Columna derecha: lanzamiento vertical */}
                    <g opacity={beat >= 1 ? 1 : 0.15}>
                      <rect x={264} y={14} width={186} height={24} rx={10} fill={`${C.curve}18`} stroke={C.curve} strokeWidth={1.1} />
                      <text x={357} y={30} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.curve}>
                        Lanzamiento hacia arriba
                      </text>
                      <line x1={314} y1={286} x2={314} y2={118} stroke={C.curve} strokeWidth={2.2} strokeDasharray="5 4" />
                      <polygon points="314,112 309,124 319,124" fill={C.curve} />
                      <g pointerEvents="none">
                        <Piedra x={314} y={96} w={26} h={26} />
                      </g>
                      <text x={338} y={100} fontSize={12} fontWeight={600} fill={C.curve}>
                        v = 0 · h = 20 m
                      </text>
                      <text x={338} y={278} fontSize={12} fontWeight={600} fill={C.curve}>
                        sale a 20 m/s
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
              <PageHeading eyebrow="Explicar; reacción más frenado">Distancia de parada</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="d = v \cdot t_r + \dfrac{v^2}{2\,a}" />
                    <p>Con t_r = 0,5 s y a = 5 m/s², a 10 m/s: 5 + 10 = 15 m.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>A doble velocidad, la frenada se cuadruplica: a 20 m/s son 10 + 40 = 50 m.</p>
                    <Note tone="red">Por eso los límites de velocidad importan tanto cerca de los pasos de peatones.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Distancias de parada a 10 y a 20 metros por segundo">
                    {/* Leyenda superior */}
                    <rect x={36} y={18} width={408} height={32} rx={10} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.2} />
                    <rect x={60} y={28} width={14} height={12} rx={3} fill={`${C.secant}88`} />
                    <text x={82} y={38} fontSize={12.5} fontWeight={600} fill={C.ink}>
                      {hsub("reacción (v · tᵣ)")}
                    </text>
                    <rect x={242} y={28} width={14} height={12} rx={3} fill={`${C.derivative}88`} />
                    <text x={264} y={38} fontSize={12.5} fontWeight={600} fill={C.ink}>
                      {hsub("frenado (v² / 2a)")}
                    </text>

                    {[10, 20].map((v, i) => {
                      const s = stopping(v);
                      const y = 78 + i * 90;
                      const x0 = 96;
                      const rw = s.reaction * 5.6;
                      const bw = s.braking * 5.6;
                      return (
                        <g key={v} opacity={beat >= i ? 1 : 0.15}>
                          <g pointerEvents="none">
                            <Coche x={56} y={y + 26} w={48} h={32} />
                          </g>
                          <text x={x0} y={y + 12} fontSize={13} fontWeight={700} fill={C.ink}>
                            {`${v} m/s (${v * 3.6} km/h)`}
                          </text>
                          <rect x={x0} y={y + 20} width={rw} height={22} rx={3} fill={`${C.secant}88`} stroke={C.secant} strokeWidth={1} />
                          <text x={x0 + rw / 2} y={y + 35} textAnchor="middle" fontSize={11} fontWeight={700} fill={C.ink}>
                            {`${s.reaction} m`}
                          </text>
                          <rect x={x0 + rw} y={y + 20} width={bw} height={22} rx={3} fill={`${C.derivative}88`} stroke={C.derivative} strokeWidth={1} />
                          <text x={x0 + rw + bw / 2} y={y + 35} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.ink}>
                            {`${s.braking} m`}
                          </text>
                          <text x={x0 + rw + bw + 10} y={y + 35} fontSize={13} fontWeight={700} fill={C.ink}>
                            {`= ${s.total} m`}
                          </text>
                        </g>
                      );
                    })}

                    <g opacity={beat >= 1 ? 1 : 0.15}>
                      <rect x={44} y={262} width={392} height={32} rx={10} fill={`${C.derivative}14`} stroke={C.derivative} strokeWidth={1.2} />
                      <text x={240} y={282} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.derivative}>
                        ×2 velocidad (10 → 20 m/s)  ⇒  ×4 frenado (10 → 40 m)
                      </text>
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        const s = stopping(state.v);
        const roadColor = solved ? C.tangent : C.derivative;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Párate en el paso de cebra</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un conductor ve un peatón y tarda 0,5 s en reaccionar; después frena a 5 m/s². ¿A qué velocidad tiene que ir para detenerse justo en el paso de cebra, a 50 m?</p>
                <p className="nb-caption">Ajusta la velocidad con los pedales y pulsa «Ensayar». Observa el tramo de reacción en naranja y la distancia que necesita el coche para frenar.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((st) => ({ ...st, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: velocidad para detenerse en el paso de cebra">
                  <rect x={40} y={14} width={400} height={42} rx={11} fill="#fffef7" stroke={solved ? C.tangent : "#d9d0be"} strokeWidth={1.3} />
                  <text x={134} y={40} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={C.ink}>
                    {`${state.v} m/s = ${num(state.v * 3.6)} km/h`}
                  </text>
                  <line x1={238} y1={22} x2={238} y2={48} stroke="#d9d0be" strokeWidth={1.2} />
                  <text x={340} y={40} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={solved ? C.tangent : s.total > ZEBRA ? C.derivative : C.ink}>
                    {`parada: ${num(s.total, 1)} m / 50 m`}
                  </text>

                  <Road v={state.v} color={roadColor} run={run} />
                  {[-2,0,2].map((delta,i) => {
                    const v = state.v+delta;
                    const disabled = v<10 || v>30;
                    const label = delta<0 ? "Reducir velocidad" : delta>0 ? "Aumentar velocidad" : "Ensayar";
                    return (
                      <Piece key={i} label={label} disabled={disabled} act={() => {
                        if (!delta) replay(n=>n+1);
                        else { replay(0); setState({v,checked:false}); }
                      }}>
                        <g transform={`translate(${22+i*150} 243)`} opacity={disabled ? 0.4 : 1}>
                          <rect width={136} height={66} rx={14} stroke={delta ? "#a5bbcc" : C.curve} fill={delta ? "#edf4fa" : C.curve} />
                          {delta ? <>
                            <g transform={delta<0 ? "translate(12 17)" : "translate(18 9) skewX(-8)"}>
                              <rect width={delta<0 ? 38 : 25} height={delta<0 ? 32 : 48} rx={6} fill={C.ink} />
                              {[0,1,2].map(j=><path key={j} d={`M5 ${8+j*(delta<0 ? 8:16)}h${delta<0 ? 28:15}`} stroke="#bacedc" strokeWidth={3} />)}
                            </g>
                            <text x={91} y={39} textAnchor="middle" fill={C.ink} fontWeight={700} fontSize={17}>{delta<0 ? "−2" : "+2"} m/s</text>
                          </> : <>
                            <path d="M17 22L33 33L17 44Z" fill="white" />
                            <text x={80} y={39} textAnchor="middle" fill="white" fontWeight={700} fontSize={18}>Ensayar</text>
                          </>}
                        </g>
                      </Piece>
                    );
                  })}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

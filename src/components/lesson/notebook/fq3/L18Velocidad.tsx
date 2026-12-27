"use client";

import { useState } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { arrowHeadPath, C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { Cronometro, Pieza } from "./instrumentos";
import { hsub } from "../svg-sub";

/** Física y Química 3.º ESO · 04 La reacción química · 3. Velocidad de reacción. */

/** Modelo sencillo: la reacción tarda 12 min a 20 °C y va el doble de rápido cada 10 °C más. */
export const BASE = { t: 12, T: 20 };
export const TARGET_MIN = 3;

const r2 = (n: number) => Math.round(n * 100) / 100;

type State = { T: number; checked: boolean };
const INITIAL: State = { T: 20, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.T === "number" && Number.isInteger(s.T / 10) && s.T >= 0 && s.T <= 60;
  return { T: ok ? (s.T as number) : 20, checked: s.checked === true };
};

/** Factor de velocidad respecto de 20 °C y tiempo de reacción (min) a la temperatura T. */
export const speedFactor = (T: number) => 2 ** ((T - BASE.T) / 10);
export const reactionTime = (T: number) => BASE.t / speedFactor(T);

export function checkTemperature(T: number) {
  const t = reactionTime(T);
  if (t === TARGET_MIN) return { ok: true, message: "Conseguido: de 20 °C a 40 °C hay dos saltos de 10 °C. La velocidad se multiplica por 2 · 2 = 4 y el tiempo pasa de 12 a 3 min." };
  return { ok: false, message: `A ${T} °C la velocidad se multiplica por ${num(speedFactor(T))} respecto a 20 °C. La reacción tarda ${num(t)} min y buscamos 3 min. ${t > TARGET_MIN ? "Calienta más." : "Te has pasado: enfría."}` };
}

/** Partículas con flechas de velocidad de largo proporcional a `speed`. */
function Particles({ x, y, speed, color }: { x: number; y: number; speed: number; color: string }) {
  const pts = [
    [0, 16, 0.45],
    [70, 18, 2.2],
    [122, 18, 1.8],
    [22, 65, 3.9],
    [94, 64, 5.9],
  ];
  return (
    <g pointerEvents="none">
      {pts.map(([dx, dy, a], i) => {
        const x1 = x + dx;
        const y1 = y + dy;
        const x2 = r2(x1 + Math.cos(a) * speed);
        const y2 = r2(y1 + Math.sin(a) * speed);
        return (
          <g key={i}>
            <Arrow x1={x1} y1={y1} x2={x2} y2={y2} color={color} width={2} />
            <circle cx={x1} cy={y1} r={7.5} fill="#fffef7" />
            <circle cx={x1} cy={y1} r={7.5} fill={`${color}44`} stroke={color} strokeWidth={1.6} />
            <circle cx={x1 - 2.3} cy={y1 - 2.3} r={2} fill="#fffef7" opacity={0.75} />
          </g>
        );
      })}
    </g>
  );
}

const iniciarEnsayo = (el: SVGElement | null) => { (el as SVGAnimateElement | null)?.beginElement?.(); };

export default function L18Velocidad() {
  const [trial, repeat] = useState(0);
  const [state, setState] = useNotebookState("fq3-18", INITIAL, validate);
  const result = state.checked ? checkTemperature(state.T) : null;
  const solved = result?.ok === true;
  const t = reactionTime(state.T);

  const pages: NotebookPage[] = [
    {
      title: "Choques entre partículas",
      beats: 2,
      tutor: {
        say: ["Para reaccionar, las partículas tienen que chocar con energía suficiente y con la orientación adecuada."],
        doubts: [{ id: "velocidad", label: "¿Qué es la velocidad de reacción?", message: "Cuánto reactivo se gasta, o cuánto producto se forma, por unidad de tiempo." }],
      },
    },
    {
      title: "Factores que aceleran",
      beats: 3,
      tutor: {
        say: ["Todo lo que aumenta los choques eficaces acelera la reacción."],
        doubts: [{ id: "nevera", label: "¿Por eso se usa la nevera?", message: "Sí: a baja temperatura las reacciones que estropean los alimentos van mucho más despacio." }],
      },
    },
    {
      title: "Acelera la reacción",
      done: solved,
      tutor: {
        say: ["A 20 °C la reacción tarda 12 min. Calienta hasta que tarde solo 3 min."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "En este modelo, cada 10 °C más la reacción va el doble de rápido: tarda la mitad." }],
      },
    },
  ];

  const boxTint = state.T >= 40 ? C.derivative : state.T >= 30 ? C.secant : C.curve;

  return (
    <Notebook lessonId="fq3-18" title="Velocidad de reacción" level="Física y Química; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; teoría de colisiones">Choques entre partículas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Hay reacciones muy rápidas, como una explosión, y otras muy lentas, como la oxidación de un clavo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Solo los choques con energía suficiente rompen enlaces: son los <strong>choques eficaces</strong>. Cuantos más haya por segundo, más rápida es la reacción.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Choque ineficaz frente a choque eficaz">
                    {/* Tarjeta 1: choque ineficaz */}
                    <g pointerEvents="none">
                      <rect x={22} y={16} width={436} height={126} rx={11} fill="#fffef7" stroke={C.muted} strokeOpacity={0.5} strokeWidth={1.3} />
                      <text x={38} y={38} fontSize={12.5} fontWeight={700} fill={C.muted}>
                        Choque suave (ineficaz)
                      </text>
                      <circle cx={154} cy={76} r={18} fill={`${C.curve}30`} stroke={C.curve} strokeWidth={1.7} />
                      <circle cx={292} cy={76} r={18} fill={`${C.derivative}30`} stroke={C.derivative} strokeWidth={1.7} />
                      <Arrow x1={176} y1={76} x2={208} y2={76} color={C.curve} />
                      <Arrow x1={270} y1={76} x2={238} y2={76} color={C.derivative} />
                      <text x={223} y={81} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.muted}>
                        ×
                      </text>
                      <text x={240} y={124} textAnchor="middle" fontSize={12.5} fill={C.muted}>
                        energía baja → rebotan sin reaccionar
                      </text>
                    </g>

                    {/* Tarjeta 2: choque eficaz */}
                    {beat >= 1 && (
                      <g pointerEvents="none">
                        <rect x={22} y={156} width={436} height={146} rx={11} fill={`${C.tangent}0c`} stroke={C.tangent} strokeOpacity={0.5} strokeWidth={1.4} />
                        <text x={38} y={178} fontSize={12.5} fontWeight={700} fill={C.tangent}>
                          Choque eficaz
                        </text>
                        <circle cx={72} cy={222} r={14} fill={`${C.curve}38`} stroke={C.curve} strokeWidth={1.6} />
                        <circle cx={96} cy={222} r={14} fill={`${C.curve}38`} stroke={C.curve} strokeWidth={1.6} />
                        <circle cx={224} cy={222} r={14} fill={`${C.derivative}38`} stroke={C.derivative} strokeWidth={1.6} />
                        <circle cx={248} cy={222} r={14} fill={`${C.derivative}38`} stroke={C.derivative} strokeWidth={1.6} />
                        <Arrow x1={114} y1={222} x2={156} y2={222} color={C.curve} />
                        <Arrow x1={206} y1={222} x2={164} y2={222} color={C.derivative} />
                        <polygon points="160,204 165,216 177,218 167,226 170,238 160,230 150,238 153,226 143,218 155,216" fill={`${C.secant}77`} stroke={C.derivative} strokeWidth={1.1} />

                        <line x1={276} y1={222} x2={310} y2={222} stroke={C.tangent} strokeWidth={1.8} />
                        <path d={arrowHeadPath(276, 222, 314, 222, 6.5)} fill={C.tangent} />
                        <circle cx={346} cy={222} r={14} fill={`${C.curve}38`} stroke={C.curve} strokeWidth={1.6} />
                        <circle cx={370} cy={222} r={14} fill={`${C.derivative}38`} stroke={C.derivative} strokeWidth={1.6} />
                        <circle cx={404} cy={222} r={14} fill={`${C.curve}38`} stroke={C.curve} strokeWidth={1.6} />
                        <circle cx={428} cy={222} r={14} fill={`${C.derivative}38`} stroke={C.derivative} strokeWidth={1.6} />

                        <text x={240} y={282} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.tangent}>
                          energía suficiente + orientación → se forman productos ✓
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
              <PageHeading eyebrow="Explicar; más choques eficaces">Factores que aceleran</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Temperatura</strong>: las partículas se mueven más deprisa y chocan con más energía.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Concentración</strong> y <strong>superficie de contacto</strong>: más partículas expuestas, más choques. El polvo reacciona antes que el trozo.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p><strong>Catalizador</strong>: acelera la reacción sin gastarse. Las enzimas son catalizadores biológicos.</p>
                    <Formula tex="\text{velocidad} \times 2 \ \text{cada}\ 10\ ^\circ\text{C (modelo sencillo)}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Temperatura, superficie de contacto y catalizador">
                    {/* Panel Temperatura */}
                    <g pointerEvents="none">
                      <rect x={16} y={16} width={206} height={288} rx={10} fill="#fffef7" stroke="#264e8238" strokeWidth={1.3} />
                      <text x={119} y={36} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.ink}>
                        Temperatura
                      </text>
                      <rect x={28} y={46} width={182} height={106} rx={8} fill={`${C.curve}0e`} stroke={C.curve} strokeOpacity={0.35} />
                      <Particles x={56} y={48} speed={19} color={C.curve} />
                      <text x={119} y={142} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.curve}>
                        frío (lento)
                      </text>

                      <rect x={28} y={162} width={182} height={114} rx={8} fill={`${C.derivative}0e`} stroke={C.derivative} strokeOpacity={0.35} />
                      <Particles x={56} y={164} speed={34} color={C.derivative} />
                      <text x={119} y={266} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.derivative}>
                        caliente (rápido)
                      </text>
                      <text x={119} y={294} textAnchor="middle" fontSize={11} fill={C.muted}>
                        más T → más choques
                      </text>
                    </g>

                    {/* Panel Superficie de contacto */}
                    {beat >= 1 && (
                      <g pointerEvents="none">
                        <rect x={236} y={16} width={228} height={134} rx={10} fill="#fffef7" stroke={C.secant} strokeOpacity={0.45} strokeWidth={1.3} />
                        <text x={350} y={36} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.secant}>
                          Superficie de contacto
                        </text>
                        <rect x={264} y={50} width={52} height={52} rx={4} fill={`${C.secant}44`} stroke={C.secant} strokeWidth={1.5} />
                        <text x={290} y={120} textAnchor="middle" fontSize={11.5} fill={C.ink}>
                          trozo
                        </text>
                        {Array.from({ length: 9 }, (_, i) => (
                          <rect key={i} x={372 + (i % 3) * 20} y={50 + Math.floor(i / 3) * 18} width={13} height={13} rx={2} fill={`${C.secant}44`} stroke={C.secant} strokeWidth={1.3} />
                        ))}
                        <text x={400} y={120} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.tangent}>
                          polvo (más rápido)
                        </text>
                      </g>
                    )}

                    {/* Panel Catalizador */}
                    {beat >= 2 && (
                      <g pointerEvents="none">
                        <rect x={236} y={162} width={228} height={142} rx={10} fill="#fffef7" stroke={C.tangent} strokeOpacity={0.45} strokeWidth={1.3} />
                        <text x={350} y={182} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.tangent}>
                          Catalizador
                        </text>
                        <path d="M254,282 C292,282 316,204 350,204 C384,204 408,286 446,286" fill="none" stroke={C.muted} strokeDasharray="4 3" strokeWidth={1.8} />
                        <path d="M254,282 C292,282 316,246 350,246 C384,246 408,286 446,286" fill="none" stroke={C.tangent} strokeWidth={2.4} />
                        <line x1={350} y1={208} x2={350} y2={240} stroke={C.tangent} strokeWidth={1.4} />
                        <path d={arrowHeadPath(350, 210, 350, 243, 5)} fill={C.tangent} />
                        <text x={350} y={197} textAnchor="middle" fontSize={11} fill={C.muted}>
                          sin catalizador
                        </text>
                        <text x={350} y={266} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.tangent}>
                          {hsub("con catalizador (↓ E_a)")}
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
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Acelera la reacción</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">A 20 °C una reacción tarda 12 min. Si la velocidad se duplica cada 10 °C, ¿a qué temperatura tarda 3 min?</p>
                <p className="nb-caption">Pulsa un tubo para iniciar dos ensayos a la vez. Compara cuánto tarda en llenarse cada indicador. Puedes repetirlos.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: temperatura para que la reacción tarde 3 minutos">
                  <Cronometro x={43} y={31} w={46} />
                  <text x={82} y={37} fill={C.ink} fontSize={17} fontWeight={700}>Tiempo de reacción</text>
                  <text x={452} y={37} textAnchor="end" fill={C.muted} fontSize={14}>Objetivo · 3 min</text>
                  <g key={trial}>
                    {[BASE.t,t].map((time,i) => {
                      const tint = i ? (solved ? C.tangent : boxTint) : C.muted;
                      return (
                        <g key={i} transform={`translate(0 ${88+i*60})`}>
                          <text x={20} y={5} fontSize={16} fontWeight={700} fill={tint}>{i ? state.T : BASE.T} °C</text>
                          <rect x={86} y={-19} width={275} height={38} rx={10} stroke={tint} fill="#eef5fb" />
                          <rect x={90} y={-15} width={267} height={30} rx={7} fill={tint}>
                            {trial > 0 && <animate attributeName="width" from="0" to="267" dur={`${time/6}s`} begin="indefinite"
                              ref={iniciarEnsayo} fill="freeze" />}
                          </rect>
                          <text x={456} y={6} textAnchor="end" fontSize={18} fontWeight={700} fill={tint}>{num(time)} min</text>
                        </g>
                      );
                    })}
                  </g>
                  <text x={240} y={197} textAnchor="middle" fill={C.ink} fontSize={14}>
                    {state.T} °C · velocidad × {num(speedFactor(state.T))} respecto a 20 °C
                  </text>
                  {Array.from({length:7},(_,i) => {
                    const T = 10*i;
                    const selected = T === state.T;
                    const tint = ["#4c83bf","#53adce","#53bbaa","#9cb253","#eca83c","#ee8148","#dc5342"][i];
                    return (
                      <Pieza key={T} label={`Ensayar a ${T} °C`} pressed={selected}
                        onPress={() => {repeat(n=>n+1);setState({T,checked:false});}}>
                        <g transform={`translate(${48+i*64} 210)`}>
                          <rect x={-28} width={56} height={102} rx={10} fill={selected ? "#eaf3ff" : "#fffef8"}
                            stroke={selected ? C.curve : "#c5d3dd"} strokeWidth={selected ? 2.5 : 1} />
                          <path d="M-12 14v44a12 12 0 0 0 24 0V14M-16 14H16" stroke={C.ink} fill="#e7f6fc" strokeWidth={2} />
                          <path d="M-9 33Q0 29 9 33V58a9 9 0 0 1-18 0Z" fill={tint} />
                          <path d="M-5 38V56" stroke="white" strokeWidth={3} strokeLinecap="round" opacity={0.75} />
                          <text y={91} textAnchor="middle" fill={C.ink} fontWeight={700} fontSize={15}>{T} °C</text>
                        </g>
                      </Pieza>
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

"use client";

import { useRef } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, curvedArrow } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { num } from "../fq2/movimiento";
import { Pendulum } from "./ciencia";
import { Cronometro, Pieza } from "./instrumentos";

/** Física y Química 3.º ESO · 01 El trabajo científico · 1. Investigar: variables y control. */

/** Péndulo de referencia A: 1 m, 100 g, 10°. El alumno prepara el B para estudiar la masa. */
export const REF = { L: 1, m: 100, ang: 10 };

type State = { L: number; m: number; ang: number; checked: boolean };
const INITIAL: State = { L: 0.5, m: 100, ang: 20, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const okL = typeof s.L === "number" && Number.isInteger(s.L * 4) && s.L >= 0.25 && s.L <= 1.5;
  const okM = typeof s.m === "number" && Number.isInteger(s.m / 50) && s.m >= 50 && s.m <= 300;
  const okA = typeof s.ang === "number" && Number.isInteger(s.ang / 5) && s.ang >= 5 && s.ang <= 30;
  return { L: okL ? (s.L as number) : INITIAL.L, m: okM ? (s.m as number) : INITIAL.m, ang: okA ? (s.ang as number) : INITIAL.ang, checked: s.checked === true };
};

/** Periodo de un péndulo simple (s) de longitud L (m). No depende de la masa. */
export const period = (L: number) => 2 * Math.PI * Math.sqrt(L / 9.8);

export function checkFair(L: number, m: number, ang: number) {
  const changed = [L !== REF.L && "la longitud", ang !== REF.ang && "el ángulo"].filter(Boolean) as string[];
  if (changed.length > 0)
    return { ok: false, message: `Has cambiado ${changed.join(" y ")}${m === REF.m ? ", pero la masa sigue igual" : " además de la masa"}. Si los periodos salen distintos, no sabrás qué variable ha influido.` };
  if (m === REF.m) return { ok: false, message: "Los dos péndulos son iguales: así no estás probando nada. Cambia la masa del B." };
  return { ok: true, message: `Conseguido: solo cambia la masa (${m} g frente a 100 g). Los dos tardan lo mismo, T ${plainRelation(period(1), 1)} s: la masa no influye en el periodo.` };
}

const PXM = 100;
const masses = [50, 100, 150, 200, 250, 300];
const PXM_CMP = 110;
const bob = (m: number) => 6 + m / 30;

function Callout({
  x,
  y,
  title,
  subtitle,
  color,
}: {
  x: number;
  y: number;
  title: string;
  subtitle: string;
  color: string;
}) {
  return (
    <g pointerEvents="none">
      <rect x={x} y={y} width={198} height={44} rx={8} fill={`${color}12`} stroke={color} strokeOpacity={0.45} strokeWidth={1.3} />
      <text x={x + 12} y={y + 19} fontSize={13} fontWeight={600} fill={color}>
        {title}
      </text>
      <text x={x + 12} y={y + 35} fontSize={11.5} fill={C.muted}>
        {subtitle}
      </text>
    </g>
  );
}

function Banco({ state, solved, change }: {
  state: State; solved: boolean; change: (patch: Partial<State>) => void;
}) {
  const rig = useRef<SVGGElement>(null);
  const { L, ang, m } = state;
  function adjust(length: number, angle: number) {
    const nextL = Math.max(0.25, Math.min(1.5, Math.round(length * 4) / 4));
    const nextAngle = Math.max(5, Math.min(30, Math.round(angle / 5) * 5));
    if (nextL !== L || nextAngle !== ang) change({ L: nextL, ang: nextAngle });
  }
  return (
    <g ref={rig} data-notebook-interactive="true">
      <path d="M37 34 H443" stroke="#506c85" strokeWidth={8} strokeLinecap="round" />
      <path d="M37 32 H443" stroke="#acc7d7" strokeWidth={2} />
      <path d="M60 138 H432" stroke={C.muted} strokeOpacity={0.45} strokeDasharray="4 4" />
      {[REF, state].map((p, i) => {
        const x = i ? 350 : 130;
        const color = i ? (solved ? C.tangent : C.derivative) : C.curve;
        const radius = bob(p.m);
        const length = p.L * PXM;
        const theta = p.ang * Math.PI / 180;
        return (
          <g key={x}>
            <text x={x} y={20} textAnchor="middle" fill={color} fontSize={14} fontWeight={700}>
              {i ? "B · tu montaje" : "A · referencia"}
            </text>
            <path d={`M${x} 38 v151`} stroke={C.muted} strokeDasharray="3 4" />
            <path d={`M${x} 38 v${length} A${length} ${length} 0 0 0 ${x + length*Math.sin(theta)} ${38 + length*Math.cos(theta)} Z`} fill={color} opacity={0.11} />
            <g transform={`rotate(${-p.ang} ${x} 38)`}>
              <animateTransform key={`${L}-${ang}-${m}`} attributeName="transform" type="rotate" begin="indefinite" dur={`${period(p.L)}s`}
                repeatCount="2" calcMode="spline" keyTimes="0;0.5;1" keySplines=".37 0 .63 1;.37 0 .63 1"
                values={[-p.ang, p.ang, -p.ang].map(a => `${a} ${x} 38`).join(";")} />
              <path d={`M${x} 38 v${length}`} stroke={C.ink} strokeWidth={2} />
              <circle cx={x} cy={38 + length} r={radius} fill={color} stroke={C.ink} strokeWidth={1.6} />
              <circle cx={x - radius*0.3} cy={35 + length} r={radius*0.24} fill="white" opacity={0.7} />
              {i === 1 && (
                <g onKeyDownCapture={e => {
                  if (!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(e.key)) return;
                  e.preventDefault();
                  e.stopPropagation();
                  adjust(L + (e.key === "ArrowDown" ? 0.25 : e.key === "ArrowUp" ? -0.25 : 0),
                    ang + (e.key === "ArrowRight" ? 5 : e.key === "ArrowLeft" ? -5 : 0));
                }}>
                  <DraggablePoint x={x} y={38 + length} color={color} label={`Bola B, ${num(L)} m y ${ang} grados`}
                    onMove={(mx, my) => adjust(Math.hypot(mx-x, my-38) / PXM, Math.atan2(mx-x, my-38)*180/Math.PI)} />
                </g>
              )}
            </g>
            <circle cx={x} cy={38} r={5} fill="#f3c373" stroke={C.ink} strokeWidth={2} />
            <text x={x} y={222} fill={color} textAnchor="middle" fontSize={14} fontWeight={700}>
              {num(p.L)} m · {p.ang}° · {p.m} g
            </text>
          </g>
        );
      })}
      <Pieza label="Soltar los dos péndulos" onPress={() => {
        rig.current?.querySelectorAll("animateTransform").forEach(a => a.beginElement());
      }}>
        <rect x={186} y={71} width={108} height={44} rx={22} fill="#e2eff9" stroke={C.curve} />
        <Cronometro x={207} y={92} w={28} />
        <text x={254} y={98} textAnchor="middle" fontWeight={700} fontSize={15} fill={C.curve}>Soltar</text>
      </Pieza>
      {masses.map((mass, i) => (
        <g key={mass} transform={`translate(${55 + i * 74} 274)`}>
          <Pieza label={`Pesa de ${mass} g`} pressed={mass === m} onPress={() => { if (mass !== m) change({m: mass}); }}>
            <rect x={-32} y={-34} width={64} height={68} rx={10} stroke={mass === m ? C.derivative : "#b5c9d6"}
              strokeWidth={mass === m ? 2 : 1} fill={mass === m ? "#fff0e3" : "#f4f8fc"} />
            <circle cy={-7} r={bob(mass)} fill={C.derivative} stroke={C.ink} strokeWidth={1.5} />
            <circle cx={-3} cy={-10} r={3} fill="white" opacity={0.65} />
            <text y={25} fill={C.ink} fontSize={13} textAnchor="middle">{mass} g</text>
          </Pieza>
        </g>
      ))}
    </g>
  );
}

export default function L01Pendulo() {
  const [state, setState] = useNotebookState("fq3-01", INITIAL, validate);
  const result = state.checked ? checkFair(state.L, state.m, state.ang) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Variables de una investigación",
      beats: 3,
      tutor: {
        say: ["Una investigación parte de una pregunta y de una hipótesis que se puede comprobar con un experimento."],
        doubts: [{ id: "repetir", label: "¿Por qué repetir la medida?", message: "Toda medida tiene error. Repetirla y hacer la media reduce el efecto de los errores al azar." }],
      },
    },
    {
      title: "Qué influye en el periodo",
      beats: 2,
      tutor: {
        say: ["El periodo es el tiempo que tarda el péndulo en hacer una oscilación completa, ida y vuelta."],
        doubts: [{ id: "angulo", label: "¿Y el ángulo?", message: "Para ángulos pequeños, de pocos grados, el periodo casi no depende del ángulo." }],
      },
    },
    {
      title: "Diseña un experimento justo",
      done: solved,
      tutor: {
        say: ["Quieres saber si la masa influye en el periodo. Prepara el péndulo B para compararlo con el A."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Solo puede cambiar la variable que estudias. Todo lo demás tiene que ser igual que en el A." }],
      },
    },
  ];

  const lenArrow = curvedArrow(258, 122, 224, 114, 194, 130, { size: 7 });
  const perArrow = curvedArrow(258, 184, 240, 198, 224, 212, { size: 7 });
  const ctlArrow = curvedArrow(258, 246, 240, 240, 227, 224, { size: 7 });

  return (
    <Notebook lessonId="fq3-01" title="Investigar: variables y control" level="Física y Química; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; qué se cambia y qué se mide">Variables de una investigación</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Pregunta: ¿de qué depende lo que tarda un péndulo en oscilar? Hipótesis: de su longitud.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La <strong>variable independiente</strong> es la que cambias a propósito (la longitud). La <strong>dependiente</strong>, la que mides (el periodo).</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Las <strong>variables controladas</strong> se mantienen fijas (la masa, el ángulo) para que la comparación sea justa.</p>
                    <Note tone="green">Una sola variable cambia cada vez.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Péndulo con sus variables">
                    <Pendulum
                      x={152}
                      y={46}
                      length={172}
                      angle={18}
                      r={14}
                      showSwing
                      showLength={beat >= 1}
                      lengthLabel="L"
                      showAngle={beat >= 2}
                      angleLabel="θ"
                      massLabel={beat >= 2 ? "m" : undefined}
                    />
                    <Cronometro x={412} y={54} w={54} />
                    {beat >= 1 && (
                      <g pointerEvents="none">
                        <Callout x={260} y={100} title="L — longitud (la cambias)" subtitle="variable independiente" color={C.curve} />
                        <path d={lenArrow.arc} fill="none" stroke={C.curve} strokeWidth={1.6} />
                        <path d={lenArrow.head} fill={C.curve} />
                        <Callout x={260} y={162} title="T — periodo (lo mides)" subtitle="variable dependiente" color={C.derivative} />
                        <path d={perArrow.arc} fill="none" stroke={C.derivative} strokeWidth={1.6} />
                        <path d={perArrow.head} fill={C.derivative} />
                        <line x1={382} y1={162} x2={402} y2={84} stroke={C.derivative} strokeOpacity={0.35} strokeDasharray="3 3" strokeWidth={1.3} />
                      </g>
                    )}
                    {beat >= 2 && (
                      <g pointerEvents="none">
                        <Callout x={260} y={224} title="masa y ángulo: fijos" subtitle="variables controladas" color={C.tangent} />
                        <path d={ctlArrow.arc} fill="none" stroke={C.tangent} strokeWidth={1.6} />
                        <path d={ctlArrow.head} fill={C.tangent} />
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1) {
          const isLen = beat === 0;
          const barW2 = isLen ? 120 : 240;
          const t2Label = isLen ? `T ${plainRelation(period(0.25), 1)} s` : `T ${plainRelation(period(1), 1)} s (igual)`;
          const bar2Color = isLen ? C.derivative : C.tangent;
          return (
            <>
              <PageHeading eyebrow="Explicar; una variable cada vez">Qué influye en el periodo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con la misma masa, un péndulo de 1 m tarda más que uno de 0,25 m:</p>
                    <Formula tex="T = 2\pi\sqrt{\dfrac{L}{g}}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con la misma longitud y distinta masa, tardan lo mismo. La masa no influye; la longitud, sí.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Péndulos de distinta longitud y de distinta masa">
                    {/* Regla vertical de referencia para comparar longitudes */}
                    <g pointerEvents="none">
                      <line x1={58} y1={46} x2={58} y2={156} stroke={C.muted} strokeWidth={1.4} />
                      <line x1={54} y1={46} x2={62} y2={46} stroke={C.muted} strokeWidth={1.4} />
                      <line x1={54} y1={46 + PXM_CMP / 4} x2={62} y2={46 + PXM_CMP / 4} stroke={C.muted} strokeWidth={1.4} />
                      <line x1={54} y1={46 + PXM_CMP} x2={62} y2={46 + PXM_CMP} stroke={C.muted} strokeWidth={1.4} />
                      <text x={50} y={50} textAnchor="end" fontSize={10.5} fill={C.muted}>
                        0 m
                      </text>
                      <text x={50} y={49 + PXM_CMP / 4} textAnchor="end" fontSize={10.5} fill={C.muted}>
                        0,25 m
                      </text>
                      <text x={50} y={49 + PXM_CMP} textAnchor="end" fontSize={10.5} fill={C.muted}>
                        1 m
                      </text>
                      <line x1={64} y1={46 + PXM_CMP / 4} x2={392} y2={46 + PXM_CMP / 4} stroke={C.muted} strokeOpacity={0.22} strokeDasharray="3 4" />
                      <line x1={64} y1={46 + PXM_CMP} x2={392} y2={46 + PXM_CMP} stroke={C.muted} strokeOpacity={0.22} strokeDasharray="3 4" />
                    </g>

                    {isLen ? (
                      <>
                        <Pendulum x={155} y={46} length={PXM_CMP} angle={10} r={10} showSwing showAngle label="L = 1 m" />
                        <Pendulum x={335} y={46} length={PXM_CMP / 4} angle={10} r={10} color={C.derivative} showSwing showAngle label="L = 0,25 m" />
                      </>
                    ) : (
                      <>
                        <Pendulum x={155} y={46} length={PXM_CMP} angle={10} r={bob(100)} showSwing showAngle massLabel="100 g" label="L = 1 m · 100 g" />
                        <Pendulum x={335} y={46} length={PXM_CMP} angle={10} r={bob(300)} color={C.derivative} showSwing showAngle massLabel="300 g" label="L = 1 m · 300 g" />
                      </>
                    )}

                    {/* Panel comparador de periodos */}
                    <g pointerEvents="none">
                      <rect x={24} y={208} width={432} height={96} rx={10} fill="#fffef7" stroke="#264e822e" strokeWidth={1.3} />
                      <Cronometro x={60} y={256} w={44} />
                      <line x1={146} y1={286} x2={386} y2={286} stroke={C.muted} strokeWidth={1.3} />
                      {[0, 1, 2].map((s) => (
                        <g key={s}>
                          <line x1={146 + s * 120} y1={282} x2={146 + s * 120} y2={290} stroke={C.muted} />
                          <text x={146 + s * 120} y={300} textAnchor="middle" fontSize={10.5} fill={C.muted}>
                            {`${s} s`}
                          </text>
                        </g>
                      ))}
                      <text x={138} y={236} textAnchor="end" fontSize={12} fontWeight={600} fill={C.curve}>
                        {isLen ? "1 m" : "100 g"}
                      </text>
                      <rect x={146} y={224} width={240} height={16} rx={5} fill={`${C.curve}30`} stroke={C.curve} strokeWidth={1.4} />
                      <text x={392} y={236} fontSize={11.5} fontWeight={600} fill={C.curve}>
                        {`T ${plainRelation(period(1), 1)} s`}
                      </text>

                      <text x={138} y={266} textAnchor="end" fontSize={12} fontWeight={600} fill={bar2Color}>
                        {isLen ? "0,25 m" : "300 g"}
                      </text>
                      <rect x={146} y={254} width={barW2} height={16} rx={5} fill={`${bar2Color}30`} stroke={bar2Color} strokeWidth={1.4} />
                      <text x={146 + barW2 + 6} y={266} fontSize={11.5} fontWeight={600} fill={bar2Color}>
                        {t2Label}
                      </text>
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        }
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Diseña un experimento justo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El péndulo A mide 1 m, tiene 100 g y se suelta desde 10°. Prepara el B para averiguar si la masa influye en el periodo.</p>
                <p className="nb-caption">Arrastra la bola B para ajustar el hilo y el ángulo. Elige una pesa y pulsa «Soltar» para ver dos oscilaciones. Con el teclado, ↑ ↓ cambian la longitud y ← → el ángulo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: preparar el péndulo B para estudiar la masa">
                  <Banco state={state} solved={solved} change={patch => setState(s => ({ ...s, ...patch, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

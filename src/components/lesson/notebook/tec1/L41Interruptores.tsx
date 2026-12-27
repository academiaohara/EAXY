"use client";

import type { Dispatch, KeyboardEvent, SetStateAction } from "react";
import { useState } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { Badge, CadBackdrop, TPAL, TecDefs, ToggleChip, q, useLiveClock, useTecId } from "./dibujo-tec";
import { CurrentFlow, Dot, PushButton, Switch, TechBattery, TechLamp } from "./circuitos";

/** Tecnología 1.º ESO · 06 Iniciación a la electricidad · 4. Interruptores, pulsadores y lámparas. */

/** Reto: luz de escalera con dos conmutadores. Los dos cables entre ellos salen de los bornes a1 y a2 del conmutador A
 *  y cada uno puede llegar al borne b1 o b2 de B. Funciona si llegan a bornes distintos. */
type State = { t1: 1 | 2; t2: 1 | 2; a: 1 | 2; b: 1 | 2; checked: boolean };
const INITIAL: State = { t1: 1, t2: 1, a: 1, b: 2, checked: false };
const side = (v: unknown, d: 1 | 2): 1 | 2 => (v === 1 || v === 2 ? v : d);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { t1: side(s.t1, 1), t2: side(s.t2, 1), a: side(s.a, 1), b: side(s.b, 2), checked: s.checked === true };
};

/** ¿Luce la lámpara? El conmutador A elige un cable y el B, un borne de llegada. */
export const lit = (t1: 1 | 2, t2: 1 | 2, a: 1 | 2, b: 1 | 2) => (a === 1 ? t1 : t2) === b;

export function checkStairs(t1: 1 | 2, t2: 1 | 2) {
  if (t1 !== t2) return { ok: true, message: "Conseguido: cada cable llega a un borne distinto de B. Al cambiar cualquiera de los dos conmutadores, la luz cambia: se enciende y se apaga desde los dos pisos." };
  return { ok: false, message: `Los dos cables llegan al borne b${t1}. Si el conmutador de arriba está en b${t1 === 1 ? 2 : 1}, la luz no se enciende nunca desde abajo.` };
}

/** Dibujo del reto. */
const AX = 152;
const BX = 328;
const Y = 154;
const A_OUT = { 1: [AX + 20, Y - 24], 2: [AX + 20, Y + 24] } as const;
const B_IN = { 1: [BX - 20, Y - 24], 2: [BX - 20, Y + 24] } as const;

const onKey = (fn: () => void) => (e: KeyboardEvent) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    e.stopPropagation();
    fn();
  }
};

function L41Body({
  page,
  beat,
  state,
  setState,
}: {
  page: number;
  beat: number;
  state: State;
  setState: Dispatch<SetStateAction<State>>;
}) {
  const id = useTecId();
  const [swOn, setSwOn] = useState(false);
  const [pbOn, setPbOn] = useState(false);
  const [commUpper, setCommUpper] = useState(true);

  const t = useLiveClock(true, 1.3);

  if (page === 0) {
    return (
      <>
        <PageHeading eyebrow="Explicar; se queda, vuelve o elige camino">Interruptor, pulsador y conmutador</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Interruptor: abre o cierra el circuito y se queda en esa posición. La luz de una habitación.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Pulsador: cierra el circuito solo mientras se mantiene pulsado. El timbre o el botón del ascensor.</p>
            </Reveal>
            <Reveal at={2} beat={beat}>
              <p>Conmutador: tiene dos salidas y manda la corriente por una de ellas. Con dos se controla una luz desde dos sitios.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Símbolos de interruptor, pulsador y conmutador">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="ELEMENTOS DE CONTROL · PRUÉBALOS" />

              {/* 1. Interruptor */}
              <rect x={22} y={42} width={436} height={78} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
              <CurrentFlow
                points={[
                  [46, 81],
                  [134, 81],
                ]}
                active={swOn}
                phase={t}
              />
              <CurrentFlow
                points={[
                  [162, 81],
                  [236, 81],
                ]}
                active={swOn}
                phase={t}
              />
              <Switch x={148} y={81} closed={swOn} />
              <TechLamp x={262} y={81} glow={swOn ? 0.9 : 0} />
              <ToggleChip
                x={306}
                y={69}
                w={136}
                h={24}
                label={swOn ? "Interruptor: ON" : "Interruptor: OFF"}
                ariaLabel="Probar interruptor de ejemplo"
                active={swOn}
                color={TPAL.blueprint}
                onClick={() => setSwOn((v) => !v)}
              />

              {/* 2. Pulsador */}
              {beat >= 1 && (
                <g>
                  <rect x={22} y={130} width={436} height={78} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
                  <CurrentFlow
                    points={[
                      [46, 169],
                      [134, 169],
                    ]}
                    active={pbOn}
                    phase={t}
                  />
                  <CurrentFlow
                    points={[
                      [162, 169],
                      [236, 169],
                    ]}
                    active={pbOn}
                    phase={t}
                  />
                  <PushButton x={148} y={169} pressed={pbOn} />
                  <TechLamp x={262} y={169} glow={pbOn ? 0.9 : 0} />
                  <ToggleChip
                    x={306}
                    y={157}
                    w={136}
                    h={24}
                    label={pbOn ? "Pulsador: activo" : "Mantener / soltar"}
                    ariaLabel="Probar pulsador de ejemplo"
                    active={pbOn}
                    color={TPAL.accent}
                    onClick={() => setPbOn((v) => !v)}
                  />
                </g>
              )}

              {/* 3. Conmutador */}
              {beat >= 2 && (
                <g>
                  <rect x={22} y={218} width={436} height={82} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
                  <CurrentFlow
                    points={[
                      [46, 259],
                      [122, 259],
                    ]}
                    active
                    phase={t}
                    color={TPAL.ok}
                  />
                  <CurrentFlow
                    points={[
                      [122, 259],
                      [158, 241],
                      [232, 241],
                    ]}
                    active={commUpper}
                    phase={t}
                    color={commUpper ? TPAL.ok : TPAL.muted}
                  />
                  <CurrentFlow
                    points={[
                      [122, 259],
                      [158, 277],
                      [232, 277],
                    ]}
                    active={!commUpper}
                    phase={t}
                    color={!commUpper ? TPAL.ok : TPAL.muted}
                  />
                  <Dot x={122} y={259} color={TPAL.ink} />
                  <Dot x={158} y={241} color={TPAL.ink} />
                  <Dot x={158} y={277} color={TPAL.ink} />
                  <circle cx={248} cy={241} r={8} fill={commUpper ? "#fef08a" : "#ffffff"} stroke={commUpper ? "#eab308" : TPAL.muted} strokeWidth={1.6} />
                  <circle cx={248} cy={277} r={8} fill={!commUpper ? "#fef08a" : "#ffffff"} stroke={!commUpper ? "#eab308" : TPAL.muted} strokeWidth={1.6} />
                  <ToggleChip
                    x={306}
                    y={247}
                    w={136}
                    h={24}
                    label={commUpper ? "Conmutador: vía 1" : "Conmutador: vía 2"}
                    ariaLabel="Probar conmutador de ejemplo"
                    active={commUpper}
                    color={TPAL.ok}
                    onClick={() => setCommUpper((v) => !v)}
                  />
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  if (page === 1) {
    const heatWave = Math.sin(t * 4) * 2;
    return (
      <>
        <PageHeading eyebrow="Explicar; incandescente frente a LED">Lámparas: luz y calor</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Incandescente: un filamento se calienta hasta brillar. La mayor parte de la energía se pierde en calor.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>LED: un diodo emite luz directamente. Una LED de 8 W da una luz parecida a una incandescente de 60 W.</p>
              <Note tone="blue">60 ÷ 8 = 7,5: la LED gasta unas siete veces y media menos.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Potencia de una lámpara incandescente de 60 W y de una LED de 8 W">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="EFICIENCIA LUMÍNICA · 60 W VS 8 W" />

              <rect x={28} y={44} width={424} height={248} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
              <line x1={68} x2={412} y1={246} y2={246} stroke={TPAL.steelStroke} strokeWidth={2} />

              {/* Columna Incandescente 60 W (52 W calor + 8 W luz) */}
              <rect x={116} y={76} width={76} height={146} rx={3} fill={`url(#${id}-warn-bar)`} fillOpacity={0.28} stroke={TPAL.warn} strokeWidth={1.5} />
              <rect x={116} y={76} width={76} height={146} fill={`url(#${id}-warn-hatch)`} />
              <rect x={116} y={222} width={76} height={24} fill="#facc15" stroke="#ca8a04" strokeWidth={1.4} />
              <Badge x={154} y={58} text="60 W" tone="warn" w={68} />
              <text x={154} y={266} textAnchor="middle" fontSize={12} fontWeight={700} fill={TPAL.ink}>
                incandescente
              </text>

              {/* Ondas de calor perdidas */}
              {[130, 154, 178].map((hx, idx) => (
                <path
                  key={hx}
                  d={`M${hx},120 Q${q(hx + 5 + heatWave * (idx % 2 ? 1 : -1))},106 ${hx},94`}
                  fill="none"
                  stroke={TPAL.warn}
                  strokeWidth={1.8}
                  strokeLinecap="round"
                />
              ))}

              <Badge x={236} y={148} text="calor perdido" tone="warn" w={88} />
              <Badge x={236} y={234} text="luz útil" tone="neutral" w={66} />

              {/* Columna LED 8 W */}
              {beat >= 1 && (
                <g>
                  <rect x={300} y={222} width={76} height={24} rx={3} fill="#facc15" stroke={TPAL.ok} strokeWidth={1.6} />
                  <circle cx={338} cy={186} r={16} fill="#fef08a" stroke={TPAL.ok} strokeWidth={1.6} />
                  <Badge x={338} y={154} text="8 W" tone="ok" w={60} />
                  <text x={338} y={266} textAnchor="middle" fontSize={12} fontWeight={700} fill={TPAL.ink}>
                    LED
                  </text>
                  <Badge x={338} y={78} text="7,5× menos gasto" tone="ok" w={122} />
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  const result = state.checked ? checkStairs(state.t1, state.t2) : null;
  const solved = result?.ok === true;
  const on = lit(state.t1, state.t2, state.a, state.b);
  const flipA = () => setState((s) => ({ ...s, a: s.a === 1 ? 2 : 1 }));
  const flipB = () => setState((s) => ({ ...s, b: s.b === 1 ? 2 : 1 }));
  const move = (k: 1 | 2) => setState((s) => (k === 1 ? { ...s, t1: s.t1 === 1 ? 2 : 1, checked: false } : { ...s, t2: s.t2 === 1 ? 2 : 1, checked: false }));
  const travellers = [
    { k: 1 as const, from: A_OUT[1], to: B_IN[state.t1], active: on && state.a === 1 },
    { k: 2 as const, from: A_OUT[2], to: B_IN[state.t2], active: on && state.a === 2 },
  ];

  return (
    <>
      <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Luz de escalera</PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">La luz de una escalera tiene un conmutador abajo (A) y otro arriba (B). Conecta los dos cables que van de A a B para que la luz se pueda encender y apagar desde cualquiera de los dos.</p>
          <p className="nb-caption">Pulsa un cable para cambiar el borne al que llega. Pulsa un conmutador para probarlo.</p>
          <div className="nb-controls" data-notebook-interactive>
            <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
          </div>
          <Feedback result={result} />
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: dos conmutadores que controlan una lámpara">
            <TecDefs id={id} />
            <CadBackdrop id={id} title="ESCALERA · DOS CONMUTADORES EN CONMUTADA" />

            <rect x={22} y={40} width={436} height={260} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />

            {/* Cables fijos de alimentación y retorno */}
            <CurrentFlow
              points={[
                [64, 212],
                [64, Y],
                [AX - 20, Y],
              ]}
              active={on}
              phase={t}
            />
            <CurrentFlow
              points={[
                [BX + 20, Y],
                [416, Y],
                [416, 199],
              ]}
              active={on}
              phase={t}
            />
            <CurrentFlow
              points={[
                [416, 225],
                [416, 274],
                [64, 274],
                [64, 212],
              ]}
              active={on}
              phase={t}
            />

            <TechBattery x={64} y={212} />
            <TechLamp x={416} y={212} glow={on ? 0.92 : 0} />

            {/* Cables viajeros clicables */}
            {travellers.map(({ k, from, to, active }) => (
              <g
                key={k}
                role="button"
                tabIndex={0}
                aria-label={`cable desde a${k}: llega a b${k === 1 ? state.t1 : state.t2}`}
                data-notebook-interactive="true"
                onClick={(e) => {
                  e.stopPropagation();
                  move(k);
                }}
                onKeyDown={onKey(() => move(k))}
                style={{ cursor: "pointer" }}
              >
                <line x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]} stroke="transparent" strokeWidth={16} />
                <CurrentFlow
                  points={[
                    [from[0], from[1]],
                    [to[0], to[1]],
                  ]}
                  active={active}
                  phase={t}
                  color={solved ? TPAL.ok : k === 1 ? TPAL.blueprint : TPAL.accent}
                  width={2.6}
                />
              </g>
            ))}

            {/* Conmutadores A y B */}
            {[
              { name: "A", x: AX, pos: state.a, flip: flipA, dir: 1 },
              { name: "B", x: BX, pos: state.b, flip: flipB, dir: -1 },
            ].map(({ name, x, pos, flip, dir }) => {
              const common = [x - 20 * dir, Y];
              const out = [x + 20 * dir, pos === 1 ? Y - 24 : Y + 24];
              return (
                <g
                  key={name}
                  role="button"
                  tabIndex={0}
                  aria-label={`conmutador ${name}: en el borne ${name.toLowerCase()}${pos}`}
                  data-notebook-interactive="true"
                  onClick={(e) => {
                    e.stopPropagation();
                    flip();
                  }}
                  onKeyDown={onKey(flip)}
                  style={{ cursor: "pointer" }}
                >
                  <rect x={x - 30} y={Y - 38} width={60} height={76} rx={7} fill={TPAL.panel} stroke={TPAL.blueprint} strokeDasharray="3 3" />
                  <line x1={common[0]} y1={common[1]} x2={out[0] - 3 * dir} y2={out[1]} stroke={TPAL.ink} strokeWidth={2.6} strokeLinecap="round" />
                  <Dot x={common[0]} y={common[1]} />
                  <Dot x={x + 20 * dir} y={Y - 24} />
                  <Dot x={x + 20 * dir} y={Y + 24} />
                  <text x={x} y={Y + 54} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TPAL.ink}>
                    {name === "A" ? "A · abajo" : "B · arriba"}
                  </text>
                </g>
              );
            })}

            <text x={AX + 26} y={Y - 28} fontSize={10} fontWeight={700} fill={TPAL.muted}>
              a1
            </text>
            <text x={AX + 26} y={Y + 34} fontSize={10} fontWeight={700} fill={TPAL.muted}>
              a2
            </text>
            <text x={BX - 26} y={Y - 28} textAnchor="end" fontSize={10} fontWeight={700} fill={TPAL.muted}>
              b1
            </text>
            <text x={BX - 26} y={Y + 34} textAnchor="end" fontSize={10} fontWeight={700} fill={TPAL.muted}>
              b2
            </text>

            <Badge x={416} y={292} text={on ? "luce" : "apagada"} tone={on ? "ok" : "neutral"} w={76} />
          </svg>
        </div>
      </div>
    </>
  );
}

export default function L41Interruptores() {
  const [state, setState] = useNotebookState("tec1-41", INITIAL, validate);
  const solved = state.checked && checkStairs(state.t1, state.t2).ok;

  const pages: NotebookPage[] = [
    {
      title: "Interruptor, pulsador y conmutador",
      beats: 3,
      tutor: {
        say: ["Los tres abren o cierran el paso de la corriente; cambia cómo se quedan al soltarlos."],
        doubts: [{ id: "nevera", label: "¿Y la luz de la nevera?", message: "Es un pulsador normalmente cerrado: en reposo deja pasar la corriente y al cerrar la puerta lo pulsa y la corta." }],
      },
    },
    {
      title: "Lámparas: luz y calor",
      beats: 2,
      tutor: {
        say: ["Dos lámparas que dan la misma luz pueden gastar energías muy distintas."],
        doubts: [{ id: "led", label: "¿Por qué el LED casi no se calienta?", message: "Emite luz directamente en el diodo, sin calentar un filamento al rojo blanco." }],
      },
    },
    {
      title: "Luz de escalera",
      done: solved,
      tutor: {
        say: ["Conecta los dos cables que van de un conmutador al otro."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Prueba los cuatro casos: cada vez que cambies un conmutador, la luz tiene que cambiar." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-41" title="Interruptores, pulsadores y lámparas" level="Tecnología; 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => <L41Body page={page} beat={beat} state={state} setState={setState} />}
    </Notebook>
  );
}

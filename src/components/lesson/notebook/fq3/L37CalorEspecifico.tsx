"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import { Piece } from "../fq2/atomo";
import { Arrow } from "../fq2/fuerzas";
import { Cronometro } from "./instrumentos";
import { TazaCafe } from "./termica";

/** Física y Química 3.º ESO · 08 Energía y calor · 3. Calor, temperatura y calor específico. */

/** Reto: calentador de 900 W que calienta 1 kg de hierro (c = 450 J/kg·°C) desde 20 °C hasta 120 °C. */
export const POWER = 900;
export const C_IRON = 450;
export const C_WATER = 4180;
export const T0 = 20;
export const TARGET_T = 120;

type State = { t: number; checked: boolean };
const INITIAL: State = { t: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.t === "number" && Number.isInteger(s.t / 10) && s.t >= 0 && s.t <= 100;
  return { t: ok ? (s.t as number) : 0, checked: s.checked === true };
};

/** Calor Q = m · c · ΔT, en julios. */
export const heat = (m: number, c: number, dT: number) => m * c * dT;
/** Temperatura de 1 kg de material de calor específico c tras t segundos con P vatios. */
export const tempAfter = (c: number, t: number, P = POWER, m = 1) => T0 + (P * t) / (m * c);

export function checkHeating(t: number) {
  const T = tempAfter(C_IRON, t);
  if (T === TARGET_T) return { ok: true, message: "Conseguido: Q = 1 · 450 · 100 = 45 000 J, y a 900 W se tarda 45 000 / 900 = 50 s." };
  return { ok: false, message: `En ${t} s el calentador da 900 · ${t} = ${POWER * t} J y el hierro llega a ${plainRelation(T, 1).replace(/^=\s/, "")} °C; tiene que llegar a 120 °C.` };
}

/** Termómetro vertical (0 a 250 °C) con la base en (x, y). */
function Thermo({ x, y, T, color, label, targetT }: { x: number; y: number; T: number; color: string; label: string; targetT?: number }) {
  const h = 152;
  const level = (Math.min(T, 250) / 250) * h;
  const targetY = targetT !== undefined ? y - (targetT / 250) * h : null;
  return (
    <g>
      {[50, 100, 150, 200].map((mark) => {
        const my = y - (mark / 250) * h;
        return (
          <g key={mark}>
            <line x1={x - 12} x2={x - 7} y1={my} y2={my} stroke={C.muted} strokeWidth={1.1} />
            {mark % 100 === 0 && (
              <text x={x - 15} y={my + 4} textAnchor="end" fontSize={10.5} fill={C.muted}>
                {mark}
              </text>
            )}
          </g>
        );
      })}
      <rect x={x - 7} y={y - h - 6} width={14} height={h + 6} rx={7} fill="#fffef7" stroke={C.ink} strokeWidth={1.4} />
      <rect x={x - 3} y={y - level} width={6} height={level} fill={color} />
      <circle cx={x} cy={y + 10} r={12} fill={color} stroke={C.ink} strokeWidth={1.4} />
      <circle cx={x - 4} cy={y + 6} r={2.5} fill="#fffef7" opacity={0.65} />
      {targetY !== null && (
        <g>
          <line x1={x - 11} x2={x + 14} y1={targetY} y2={targetY} stroke={C.tangent} strokeWidth={1.6} strokeDasharray="3 2" />
          <text x={x - 14} y={targetY - 6} textAnchor="end" fontSize={11} fontWeight={600} fill={C.tangent}>
            meta 120 °C
          </text>
        </g>
      )}
      <text x={x} y={y + 38} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.ink}>
        {label}
      </text>
      <text x={x + 16} y={y - level + 5} fontSize={12.5} fontWeight={700} fill={color}>
        {`T ${plainRelation(T, 1)} °C`}
      </text>
    </g>
  );
}

function Calentador({ state, setState, solved }: {
  state: State;
  setState: Dispatch<SetStateAction<State>>;
  solved: boolean;
}) {
  const [on, setOn] = useState(false);
  const running = on && state.t > 0 && state.t < 100 && !state.checked;
  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => {
      setState(s => s.checked || s.t !== state.t ? s : {t:s.t+10,checked:false});
    }, 1100);
    return () => window.clearTimeout(timer);
  },[running,state.t,setState]);
  const advance = (continuous: boolean) => {
    setOn(continuous);
    setState({t: Math.min(100,state.t+10),checked:false});
  };
  return <g>
    <rect x={32} y={260} width={90} height={46} rx={10} fill="#203d53" />
    <text x={77} y={289} fill="white" textAnchor="middle" fontSize={19} fontWeight={700}>{state.t} s</text>
    {[
      {label:running?"Pausar":"Calentar", disabled:state.t===100, act:()=>running?setOn(false):advance(true)},
      {label:"Pulso 10 s", disabled:state.t===100 || running, act:()=>advance(false)},
      ...(!solved ? [{
        label: "Reiniciar",
        disabled: state.t === 0,
        act: () => { setOn(false); setState(INITIAL); },
      }] : []),
    ].map(({label,disabled,act},i) => (
      <Piece key={i} label={label} disabled={disabled} act={act}>
        <g transform={`translate(${132+i*108} 260)`} opacity={disabled ? 0.4 : 1}>
          <rect width={99} height={46} rx={10} fill={i ? "#f5faff" : running ? C.derivative : C.curve} stroke={i ? "#aac2d0" : "none"} />
          <text x={49} y={29} textAnchor="middle" fontSize={16} fontWeight={700} fill={i ? C.ink : "white"}>{label}</text>
        </g>
      </Piece>
    ))}
  </g>;
}

export default function L37CalorEspecifico() {
  const [state, setState] = useNotebookState("fq3-37", INITIAL, validate);
  const result = state.checked ? checkHeating(state.t) : null;
  const solved = result?.ok === true;
  const Tfe = tempAfter(C_IRON, state.t);
  const Tw = tempAfter(C_WATER, state.t);

  const pages: NotebookPage[] = [
    {
      title: "Calor y temperatura",
      beats: 2,
      tutor: {
        say: ["La temperatura mide la agitación media de las partículas; el calor es la energía que pasa de un cuerpo a otro."],
        doubts: [{ id: "cal", label: "¿Qué es una caloría?", message: "Una unidad antigua de energía: 1 cal = 4,18 J. Es lo que cuesta calentar 1 g de agua 1 °C." }],
      },
    },
    {
      title: "La ecuación del calor",
      beats: 2,
      tutor: {
        say: ["El calor que hace falta depende de la masa, del material y de cuánto sube la temperatura."],
        doubts: [{ id: "agua", label: "¿Por qué el agua tarda tanto en calentarse?", message: "Su calor específico es muy alto, 4180 J/kg·°C: absorbe mucha energía subiendo poca temperatura. Por eso el mar suaviza el clima." }],
      },
    },
    {
      title: "Calienta el hierro",
      done: solved,
      tutor: {
        say: ["Un calentador de 900 W calienta 1 kg de hierro que está a 20 °C. Déjalo encendido el tiempo justo para que llegue a 120 °C."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Q = m · c · ΔT = 1 · 450 · 100. Un calentador de 900 W da 900 J cada segundo." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-37" title="Calor, temperatura y calor específico" level="Física y Química; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; energía en tránsito">Calor y temperatura</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La <strong>temperatura</strong> se mide en °C o en K (K = °C + 273). Indica lo agitadas que están las partículas.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El <strong>calor</strong> pasa del cuerpo caliente al frío hasta el equilibrio térmico. Un cuerpo no «tiene calor»: tiene energía interna.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Calor que pasa de un cuerpo caliente a uno frío">
                    <g pointerEvents="none">
                      <TazaCafe x={120} y={76} w={42} h={42} />
                    </g>
                    {/* Cuerpo caliente */}
                    <rect x={56} y={108} width={128} height={106} rx={12} fill={`${C.derivative}1e`} stroke={C.derivative} strokeWidth={1.6} />
                    {[
                      [88, 138],
                      [122, 132],
                      [152, 146],
                      [94, 178],
                      [134, 174],
                    ].map(([px, py], idx) => (
                      <g key={idx}>
                        <circle cx={px} cy={py} r={4.5} fill={C.derivative} />
                        <path d={`M${px - 9},${py - 6} q2,-3 0,-6 M${px + 9},${py + 6} q-2,-3 0,-6`} stroke={C.derivative} strokeWidth={1.2} fill="none" />
                      </g>
                    ))}
                    <text x={120} y={236} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.derivative}>
                      80 °C · muy agitadas
                    </text>

                    {/* Cuerpo frío */}
                    <rect x={296} y={108} width={128} height={106} rx={12} fill={`${C.curve}1e`} stroke={C.curve} strokeWidth={1.6} />
                    {[
                      [328, 140],
                      [360, 134],
                      [392, 146],
                      [336, 178],
                      [374, 174],
                    ].map(([px, py], idx) => (
                      <circle key={idx} cx={px} cy={py} r={4.5} fill={C.curve} />
                    ))}
                    <text x={360} y={236} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.curve}>
                      20 °C · menos agitación
                    </text>

                    {beat >= 1 && (
                      <>
                        <Arrow x1={192} y1={162} x2={288} y2={162} color={C.derivative} label="calor (Q)" labelSide="above" />
                        <rect x={54} y={266} width={372} height={28} rx={9} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.2} />
                        <text x={240} y={284} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.ink}>
                          Fluye del cuerpo caliente al frío hasta el equilibrio térmico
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
              <PageHeading eyebrow="Explicar; Q = m; c; ΔT">La ecuación del calor</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="Q = m \cdot c \cdot \Delta T" />
                    <p>c es el calor específico: los julios que sube 1 °C a 1 kg del material.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Calentar 2 kg de agua 50 °C: Q = 2 · 4180 · 50 = 418 000 J.</p>
                    <Note tone="blue">Agua: 4180 J/kg·°C · hierro: 450 J/kg·°C · cobre: 385 J/kg·°C.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Calor específico del agua, el hierro y el cobre">
                    <rect x={24} y={24} width={432} height={224} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.2} />
                    <text x={240} y={50} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={C.ink}>
                      Calor específico c (J/kg·°C)
                    </text>
                    {[
                      ["agua", 4180, C.curve],
                      ["hierro", 450, C.ink],
                      ["cobre", 385, C.secant],
                    ].map(([name, c, color], i) => {
                      const bw = Math.round(((c as number) / 4180) * 230);
                      const y = 84 + i * 54;
                      return (
                        <g key={name as string} opacity={i === 0 || beat >= 1 ? 1 : 0.15}>
                          <text x={96} y={y + 16} textAnchor="end" fontSize={13} fontWeight={600} fill={C.ink}>
                            {name as string}
                          </text>
                          <rect x={108} y={y} width={bw} height={24} rx={6} fill={`${color as string}55`} stroke={color as string} strokeWidth={1.2} />
                          <text x={116 + bw} y={y + 16} fontSize={12.5} fontWeight={600} fill={C.muted}>
                            {`${c} J/kg·°C`}
                          </text>
                        </g>
                      );
                    })}

                    <g opacity={beat >= 1 ? 1 : 0.15}>
                      <rect x={44} y={262} width={392} height={30} rx={9} fill={`${C.curve}14`} stroke={C.curve} strokeWidth={1.1} />
                      <text x={240} y={281} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.curve}>
                        El agua necesita ~9 veces más energía que el hierro para subir 1 °C
                      </text>
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Calienta el hierro</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un calentador de 900 W calienta 1 kg de hierro que está a 20 °C (c = 450 J/kg·°C). ¿Cuánto tiempo tiene que estar encendido para que el hierro llegue a 120 °C?</p>
                <p className="nb-caption">Enciende los dos calentadores y pausa al alcanzar la temperatura objetivo. También puedes dar pulsos de 10 s. Compara el hierro con el agua.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: tiempo para calentar el hierro hasta 120 grados">
                  <rect x={34} y={14} width={412} height={32} rx={10} fill="#fffef7" stroke={solved ? C.tangent : "#d9d0be"} strokeWidth={1.2} />
                  <g pointerEvents="none">
                    <Cronometro x={56} y={30} w={26} h={30} />
                  </g>
                  <text x={252} y={34} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={solved ? C.tangent : C.ink}>
                    {`Calentador 900 W · Q = ${POWER * state.t} J · meta hierro: 120 °C`}
                  </text>

                  <Thermo x={126} y={209} T={Tfe} targetT={TARGET_T} color={solved ? C.tangent : C.derivative} label="1 kg de hierro" />
                  <Thermo x={330} y={209} T={Tw} color={C.curve} label="1 kg de agua" />
                  <Calentador state={state} setState={setState} solved={solved} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

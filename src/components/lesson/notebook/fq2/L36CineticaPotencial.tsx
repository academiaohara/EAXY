"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { hsub } from "../svg-sub";
import { num } from "./movimiento";
import { Arrow } from "./fuerzas";
import { Ball, EnergyBar } from "./energia";

/** Física y Química 2.º ESO · 08 La energía · 2. Energía cinética y potencial. */

export const G = 9.8;
/** Maceta de 2 kg a 10 m: Ep = 196 J. */
export const POT_MASS = 2;
export const POT_HEIGHT = 10;
export const BALL_MASS = 2;

/** Reto: que la pelota de 2 kg tenga la misma energía cinética que la maceta tiene de potencial. */
type State = { v: number; checked: boolean };
const INITIAL: State = { v: 5, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.v === "number" && Number.isInteger(s.v) && s.v >= 0 && s.v <= 20;
  return { v: ok ? (s.v as number) : 5, checked: s.checked === true };
};

/** Energía cinética en julios (redondeada a décimas). */
export const kinetic = (m: number, v: number) => Math.round(0.5 * m * v * v * 10) / 10;
/** Energía potencial gravitatoria en julios (redondeada a décimas). */
export const potential = (m: number, h: number) => Math.round(m * G * h * 10) / 10;

export function checkBall(v: number) {
  const ec = kinetic(BALL_MASS, v);
  const ep = potential(POT_MASS, POT_HEIGHT);
  if (ec === ep) return { ok: true, message: "Conseguido: Ec = ½ · 2 · 14² = 196 J, igual que la Ep de la maceta (2 · 9,8 · 10 = 196 J)." };
  return { ok: false, message: `Con ${v} m/s, Ec = ½ · 2 · ${v}² = ${num(ec)} J; tiene que valer 196 J. ${ec < ep ? "Más deprisa." : "Más despacio."}` };
}

export default function L36CineticaPotencial() {
  const [state, setState] = useNotebookState("fq2-36", INITIAL, validate);
  const result = state.checked ? checkBall(state.v) : null;

  const pages: NotebookPage[] = [
    {
      title: "Energía de movimiento y de posición",
      beats: 2,
      tutor: {
        say: ["Un cuerpo en movimiento tiene energía cinética; uno a cierta altura, energía potencial gravitatoria."],
        doubts: [{ id: "mecanica", label: "¿Qué es la energía mecánica?", message: "La suma de las dos: Em = Ec + Ep." }],
      },
    },
    {
      title: "Doble velocidad, cuádruple energía",
      beats: 2,
      tutor: {
        say: ["La energía cinética depende del cuadrado de la velocidad; la potencial es proporcional a la altura."],
        doubts: [{ id: "frenar", label: "¿Por eso cuesta más frenar a 100 km/h?", message: "Sí: a doble velocidad, los frenos tienen que disipar cuatro veces más energía." }],
      },
    },
    {
      title: "Iguala las dos energías",
      done: result?.ok === true,
      tutor: {
        say: ["Una maceta de 2 kg está a 10 m del suelo. Lanza una pelota de 2 kg con la velocidad que le dé la misma energía cinética."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Con m = 2 kg, Ec = ½ · 2 · v² = v². ¿Qué número al cuadrado da 196?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-36" title="Energía cinética y potencial" level="Física y Química; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; dos fórmulas">Energía de movimiento y de posición</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La energía <strong>cinética</strong> depende de la masa y de la velocidad (m en kg, v en m/s):</p>
                    <Formula tex="E_c = \tfrac{1}{2}\, m \, v^2" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La energía <strong>potencial gravitatoria</strong> depende de la masa y de la altura (g = 9,8 N/kg):</p>
                    <Formula tex="E_p = m \, g \, h" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Una pelota rodando y otra a cierta altura">
                    {/* Suelo y divisor */}
                    <line x1={24} x2={456} y1={248} y2={248} stroke={C.ink} strokeWidth={2} />
                    <line x1={240} x2={240} y1={22} y2={288} stroke={C.muted} strokeDasharray="4 4" strokeOpacity={0.45} />

                    {/* Izquierda: cinética */}
                    <rect x={34} y={24} width={180} height={42} rx={9} fill="#fffef7" stroke={`${C.curve}66`} />
                    <text x={124} y={42} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={C.curve}>
                      {hsub("Energía cinética (E_c)")}
                    </text>
                    <text x={124} y={58} textAnchor="middle" fontSize={11} fill={C.muted}>
                      {hsub("depende de m y v²")}
                    </text>
                    <line x1={48} x2={76} y1={226} y2={226} stroke={C.curve} strokeWidth={1.5} strokeDasharray="3 3" />
                    <line x1={42} x2={72} y1={236} y2={236} stroke={C.curve} strokeWidth={1.5} strokeDasharray="3 3" />
                    <Ball x={96} y={232} r={15} color={C.curve} />
                    <Arrow x1={115} y1={232} x2={196} y2={232} color={C.curve} label="v" labelSide="above" />
                    <text x={124} y={276} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.curve}>
                      {hsub("E_c")}
                    </text>

                    {/* Derecha: potencial */}
                    <g opacity={beat >= 1 ? 1 : 0.2}>
                      <rect x={266} y={24} width={180} height={42} rx={9} fill="#fffef7" stroke={`${C.secant}66`} />
                      <text x={356} y={42} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={C.secant}>
                        {hsub("Energía potencial (E_p)")}
                      </text>
                      <text x={356} y={58} textAnchor="middle" fontSize={11} fill={C.muted}>
                        depende de m, g y h
                      </text>
                      {/* Repisa y soporte */}
                      <rect x={358} y={114} width={12} height={134} rx={2} fill="#eef3f8" stroke={`${C.ink}55`} />
                      <line x1={296} x2={370} y1={114} y2={114} stroke={C.ink} strokeWidth={2.5} strokeLinecap="round" />
                      <Ball x={330} y={98} r={15} color={C.secant} />
                      <line x1={398} x2={398} y1={98} y2={248} stroke={C.secant} strokeDasharray="5 4" strokeWidth={1.6} />
                      <rect x={384} y={160} width={28} height={24} rx={6} fill="#fffef7" stroke={`${C.secant}77`} />
                      <text x={398} y={176} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.secant}>
                        h
                      </text>
                      <text x={356} y={276} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.secant}>
                        {hsub("E_p")}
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
              <PageHeading eyebrow="Explicar; el cuadrado de la velocidad">Doble velocidad, cuádruple energía</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un coche de 1000 kg a 10 m/s:</p>
                    <Formula tex="E_c = \tfrac{1}{2} \cdot 1000 \cdot 10^2 = 50\,000\ \text{J}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El mismo coche a 20 m/s:</p>
                    <Formula tex="E_c = \tfrac{1}{2} \cdot 1000 \cdot 20^2 = 200\,000\ \text{J}" />
                    <Note tone="blue">Doble velocidad: cuatro veces más energía. En cambio, doble altura da solo el doble de Ep.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Energía cinética de un coche a 10 y a 20 metros por segundo">
                    {[134, 346].map((x, i) => (
                      <g key={x} transform={`translate(${x} 296)`} opacity={i === 0 || beat > 0 ? 1 : 0.16}>
                        <path d="M-39 4 V-7 L-24 -9 L-13 -19 H10 L23 -9 L38 -5 L40 4 Z" fill={i ? "#f69779" : "#76bfed"} stroke={C.ink} strokeWidth={1.6} />
                        <path d="M-18 -9 L-11 -16 H-3 V-9 Z M1 -16 H9 L18 -9 H1 Z" fill="#f3fbff" stroke={C.ink} />
                        {[-24,24].map(cx => <circle key={cx} cx={cx} cy={4} r={5} fill="white" stroke={C.ink} strokeWidth={4} />)}
                        <path d={i ? "M-45 0 H-75 M-45 -6 H-68 M-45 -12 H-58" : "M-45 0 H-59 M-45 -6 H-54"} stroke={C.muted} strokeWidth={2} strokeLinecap="round" />
                      </g>
                    ))}
                    {[50, 100, 150, 200].map((v) => {
                      const gy = 250 - (v / 200) * 170;
                      return <line key={v} x1={76} x2={416} y1={gy} y2={gy} stroke={C.muted} strokeOpacity={0.22} strokeDasharray="3 4" />;
                    })}
                    <EnergyBar x={134} y={250} value={50} max={200} unit="kJ" label="v = 10 m/s" color={C.curve} height={170} width={58} />
                    <g opacity={beat >= 1 ? 1 : 0.16}>
                      <EnergyBar x={346} y={250} value={200} max={200} unit="kJ" label="v = 20 m/s" color={C.derivative} height={170} width={58} />
                      {/* Flecha discontinua por debajo del recuadro y sin tocar la etiqueta */}
                      <path d="M172,200 Q244,182 304,141" fill="none" stroke={C.ink} strokeWidth={1.7} strokeDasharray="5 4" strokeLinecap="round" />
                      <path d="M310,137 L298,139 L304,148 z" fill={C.ink} />
                      <rect x={176} y={80} width={128} height={42} rx={9} fill="#fffef7" stroke={`${C.derivative}88`} />
                      <text x={240} y={97} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.derivative}>
                        ×2 velocidad
                      </text>
                      <text x={240} y={113} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                        → ×4 energía
                      </text>
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        const epTarget = potential(POT_MASS, POT_HEIGHT);
        const ecNow = kinetic(BALL_MASS, state.v);
        const targetBarY = 236 - (epTarget / 400) * 164;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Iguala las dos energías</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una maceta de 2 kg está en un balcón a 10 m del suelo. ¿A qué velocidad tiene que ir una pelota de 2 kg para tener la misma energía cinética?</p>
                <p className="nb-caption">Estira o acorta la flecha de la pelota hasta igualar las dos energías. Usa las teclas ← y → para afinar.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: velocidad de la pelota para igualar la energía potencial de la maceta">
                  <line x1={22} x2={256} y1={236} y2={236} stroke={C.ink} strokeWidth={1.8} />

                  {/* Fachada izquierda que sostiene el balcón */}
                  <rect x={24} y={40} width={22} height={196} rx={3} fill="#eef3f8" stroke={C.ink} strokeWidth={1.4} />
                  <line x1={46} x2={106} y1={78} y2={78} stroke={C.ink} strokeWidth={3} strokeLinecap="round" />
                  <path d="M54 78 L46 98 V78 M26 115 H44 M26 173 H44" fill="#ccdae6" stroke={C.ink} strokeWidth={1.5} />
                  <path d="M61 60 H87 L83 77 H65 Z" fill="#e58a5a" stroke="#984830" strokeWidth={1.5} />
                  <path d="M74 60 Q55 58 56 41 Q71 42 74 53 Q81 38 94 40 Q93 56 74 60" fill="#63b38c" stroke="#206852" strokeWidth={1.6} />
                  <rect x={58} y={56} width={32} height={6} rx={2} fill="#ffb182" stroke="#984830" />
                  <text x={80} y={32} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.secant}>
                    maceta 2 kg
                  </text>
                  <line x1={74} x2={74} y1={82} y2={236} stroke={C.muted} strokeDasharray="4 4" />
                  <rect x={44} y={142} width={60} height={22} rx={6} fill="#fffef7" stroke={`${C.muted}66`} />
                  <text x={74} y={157} textAnchor="middle" fontSize={11.5} fill={C.muted}>
                    h = 10 m
                  </text>

                  {/* Pelota móvil */}
                  <Ball x={79} y={221} r={14} color={solved ? C.tangent : C.curve} />
                  {state.v > 0 && <Arrow x1={95} y1={221} x2={95 + state.v * 8} y2={221} color={solved ? C.tangent : C.curve} width={2.8} />}
                  <text x={79} y={256} textAnchor="middle" fontSize={11.5} fill={C.muted}>
                    pelota 2 kg
                  </text>

                  {/* Línea guía a la altura de Ep = 196 J */}
                  <line x1={286} x2={446} y1={targetBarY} y2={targetBarY} stroke={C.secant} strokeDasharray="4 3" strokeOpacity={0.7} />
                  <EnergyBar x={318} y={236} value={epTarget} max={400} label="E_p maceta" color={C.secant} height={164} width={44} />
                  <EnergyBar x={412} y={236} value={ecNow} max={400} label="E_c pelota" color={solved ? C.tangent : C.curve} height={164} width={44} />

                  <text x={176} y={197} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.curve}>{state.v} m/s</text>
                  <DraggablePoint x={95 + state.v * 8} y={221} step={8} label={`Velocidad de la pelota, ${state.v} m/s`} color={C.curve}
                    onMove={(x) => {
                      const v = Math.max(0, Math.min(20, Math.round((x - 95) / 8)));
                      setState(s => s.v === v ? s : { v, checked: false });
                    }} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { plainRelation } from "../format";
import { CronometroPotenciaSketch, GruaPotenciaSketch } from "./tema11-sketches";

/** Física y Química 1.º Bachillerato · 11 Trabajo, energía y potencia · 5. Potencia y rendimiento. */

/** Reto (g = 10 m/s²): montacargas con motor de 2 kW y rendimiento del 80 % (1600 W útiles).
 *  ¿Qué carga sube 10 m en 20 s? m·g·h / t = 1600 → m = 320 kg. */
export const P_IN = 2000;
export const EFF = 0.8;
export const G = 10;
export const HEIGHT = 10;
export const TARGET_T = 20;
export const M_MAX = 600;

type State = { m: number; checked: boolean };
const INITIAL: State = { m: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.m === "number" && Number.isInteger(s.m) && s.m % 20 === 0 && s.m >= 0 && s.m <= M_MAX;
  return { m: ok ? (s.m as number) : 0, checked: s.checked === true };
};

export const usefulPower = Math.round(P_IN * EFF);
/** Tiempo en subir la carga 10 m con la potencia útil. */
export const liftTime = (m: number) => (m * G * HEIGHT) / usefulPower;

/** Miles separados con espacio, como en el resto del tema. */
const joules = (j: number) => String(j).replace(/\B(?=(\d{3})+(?!\d))/g, " ");

export function checkLift(m: number) {
  const t = liftTime(m);
  if (t === TARGET_T) return { ok: true, message: "Conseguido: subir 320 kg a 10 m son 32 000 J útiles; con 1600 W útiles tarda 20 s. El motor consume 40 000 J: 8000 J se pierden en calor." };
  if (m === 0) return { ok: false, message: "Sin carga no hay nada que subir." };
  return { ok: false, message: `${m} kg a 10 m son ${joules(m * G * HEIGHT)} J útiles: con 1600 W tarda ${num(t, 2)} s. ${t < TARGET_T ? "Cabe más carga." : "Demasiada carga."}` };
}

export default function L50Potencia() {
  const [state, setState] = useNotebookState("fq1b-50", INITIAL, validate);
  const result = state.checked ? checkLift(state.m) : null;
  const solved = result?.ok === true;
  const t = liftTime(state.m);
  const box = 22 + state.m / 18;
  const timeFillW = Math.min(t / 40, 1) * 164;

  const pages: NotebookPage[] = [
    {
      title: "Potencia",
      beats: 3,
      tutor: {
        say: ["La potencia mide lo deprisa que se hace un trabajo: el mismo trabajo en la mitad de tiempo es el doble de potencia."],
        doubts: [{ id: "kwh", label: "¿Qué es un kWh?", message: "Una energía: la que da 1 kW durante una hora, 3,6 millones de julios. Es lo que cobra la factura de la luz." }],
      },
    },
    {
      title: "Rendimiento",
      beats: 2,
      tutor: {
        say: ["Ninguna máquina convierte en trabajo útil toda la energía que consume: parte se pierde, casi siempre como calor."],
        doubts: [{ id: "cadena", label: "¿Y si hay varias máquinas seguidas?", message: "Los rendimientos se multiplican: una central del 40 % con una red del 90 % da un 36 % global." }],
      },
    },
    {
      title: "Carga el montacargas",
      done: solved,
      tutor: {
        say: ["Elige la carga que el montacargas sube 10 m en 20 s."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Potencia útil = 0,8 · 2000 W. En 20 s hace 32 000 J de trabajo útil, que es m·g·h." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq1b-50" title="Potencia y rendimiento" level="Física y Química; 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; P = W / t">Potencia</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Dos grúas suben la misma carga a la misma altura: hacen el mismo trabajo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La que tarda la mitad desarrolla el doble de potencia. Se mide en vatios, 1 W = 1 J/s.</p>
                    <Formula tex="P = \dfrac{W}{t}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Si la fuerza es constante y el cuerpo va a velocidad v, la potencia es P = F·v.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dos grúas que hacen el mismo trabajo en tiempos distintos">
                    <rect x={14} y={14} width={452} height={292} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                    <rect x={28} y={24} width={224} height={24} rx={8} fill="#efe6d2" stroke="#c8b896" />
                    <text x={140} y={40} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      Mismo trabajo en menos tiempo
                    </text>
                    <CronometroPotenciaSketch x={432} y={42} w={40} />
                    <rect x={28} y={56} width={424} height={236} rx={12} fill="#fffef7" stroke="#ddd0b8" />
                    <line x1={62} x2={418} y1={244} y2={244} stroke={C.ink} strokeWidth={1.6} />
                    {[0, 1].map((k) => {
                      const x = 148 + k * 184;
                      const topBox = beat >= 1 && k === 1 ? 124 : 196;
                      return (
                        <g key={k}>
                          <line x1={x} x2={x} y1={84} y2={topBox} stroke={C.ink} strokeWidth={2} />
                          <rect x={x - 22} y={topBox} width={44} height={30} rx={4} fill={`${C.secant}44`} stroke={C.ink} strokeWidth={1.6} />
                          <line x1={x - 40} x2={x + 14} y1={84} y2={84} stroke={C.ink} strokeWidth={4} strokeLinecap="round" />
                          <text x={x} y={266} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={k === 1 ? C.derivative : C.curve}>
                            {k === 0 ? "tarda 20 s" : "tarda 10 s"}
                          </text>
                        </g>
                      );
                    })}
                    {beat >= 1 && (
                      <g>
                        <rect x={274} y={64} width={116} height={20} rx={6} fill={`${C.derivative}1e`} stroke={`${C.derivative}66`} />
                        <text x={332} y={78} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.derivative}>
                          doble potencia
                        </text>
                      </g>
                    )}
                    {beat >= 2 && (
                      <g>
                        <rect x={174} y={146} width={132} height={26} rx={8} fill={`${C.tangent}1e`} stroke={`${C.tangent}66`} />
                        <text x={240} y={163} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.tangent}>
                          P = W / t = F · v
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
              <PageHeading eyebrow="Explicar; útil entre consumida">Rendimiento</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un motor consume 5000 J de energía eléctrica.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Solo 3500 J acaban como trabajo útil: rinde un 70 %. El resto se disipa en calor.</p>
                    <Formula tex="\eta = \dfrac{W_{\text{útil}}}{E_{\text{consumida}}}" />
                    <Note tone="blue">η nunca llega al 100 %.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Energía consumida repartida en útil y perdida">
                    <rect x={14} y={14} width={452} height={292} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                    <rect x={28} y={24} width={224} height={24} rx={8} fill="#efe6d2" stroke="#c8b896" />
                    <text x={140} y={40} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      Balance de energía (η = 70 %)
                    </text>
                    <rect x={28} y={56} width={424} height={236} rx={12} fill="#fffef7" stroke="#ddd0b8" />
                    <rect x={60} y={124} width={140} height={100} rx={6} fill={`${C.curve}38`} stroke={C.curve} strokeWidth={2} />
                    <text x={130} y={170} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.curve}>
                      5000 J
                    </text>
                    <text x={130} y={190} textAnchor="middle" fontSize={11} fill={C.muted}>
                      consumida
                    </text>
                    {beat >= 1 && (
                      <g>
                        <polygon points="200,124 294,102 294,172 200,194" fill={`${C.tangent}33`} stroke={C.tangent} strokeWidth={1.8} strokeLinejoin="round" />
                        <polygon points="200,194 294,224 294,254 200,224" fill={`${C.secant}33`} stroke={C.secant} strokeWidth={1.8} strokeLinejoin="round" />
                        <rect x={304} y={118} width={128} height={32} rx={8} fill={`${C.tangent}1e`} stroke={`${C.tangent}66`} />
                        <text x={368} y={138} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.tangent}>
                          útil 3500 J (70 %)
                        </text>
                        <rect x={304} y={218} width={128} height={32} rx={8} fill={`${C.secant}1e`} stroke={`${C.secant}66`} />
                        <text x={368} y={238} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.secant}>
                          calor 1500 J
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
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Carga el montacargas</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un montacargas tiene un motor de 2 kW con un rendimiento del 80 %. Elige la carga que sube 10 m en 20 s (g = 10 m/s²).</p>
                <p className="nb-caption">Arrastra el punto de la escala de carga. Se ve cuánto tarda en subirla.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: carga que el montacargas sube 10 metros en 20 segundos">
                  <rect x={14} y={6} width={452} height={260} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                  <rect x={28} y={40} width={190} height={214} rx={11} fill="#fffef7" stroke="#ddd0b8" />
                  <rect x={82} y={56} width={80} height={186} rx={4} fill="#faf6ec" stroke={C.muted} />
                  <rect x={90} y={44} width={64} height={18} rx={4} fill="#efe6d2" stroke={C.ink} />
                  <text x={122} y={32} textAnchor="middle" fontSize={11} fontWeight={700} fill={C.ink}>
                    motor 2 kW (η = 80 %)
                  </text>
                  <line x1={122} x2={122} y1={62} y2={242 - box} stroke={C.ink} strokeWidth={1.8} />
                  {state.m > 0 && (
                    <g>
                      <rect x={122 - box / 2} y={242 - box} width={box} height={box} rx={4} fill={solved ? `${C.tangent}55` : `${C.secant}44`} stroke={C.ink} strokeWidth={1.6} />
                      <text x={122} y={242 - box / 2 + 4} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.ink}>
                        {`${state.m} kg`}
                      </text>
                    </g>
                  )}
                  <line x1={174} x2={174} y1={242} y2={68} stroke={C.muted} strokeDasharray="3 3" />
                  <text x={180} y={78} fontSize={11} fontWeight={600} fill={C.muted}>
                    10 m
                  </text>

                  <rect x={232} y={40} width={220} height={214} rx={11} fill="#fffef7" stroke="#ddd0b8" />
                  <GruaPotenciaSketch x={422} y={66} w={42} />
                  <text x={246} y={70} fontSize={12} fontWeight={700} fill={C.ink}>
                    potencia útil = 1600 W
                  </text>
                  <text x={246} y={98} fontSize={12} fill={C.ink}>
                    {`trabajo útil = ${joules(state.m * G * HEIGHT)} J`}
                  </text>
                  <rect x={246} y={118} width={192} height={32} rx={8} fill={solved ? `${C.tangent}22` : "#faf6ec"} stroke={solved ? C.tangent : "#d8ccb4"} />
                  <text x={342} y={139} textAnchor="middle" fontSize={14} fontWeight={700} fill={solved ? C.tangent : C.derivative}>
                    {`tarda t ${plainRelation(t, 1)} s`}
                  </text>

                  <text x={246} y={178} fontSize={10.5} fontWeight={600} fill={C.muted}>
                    Objetivo: t = 20 s
                  </text>
                  <rect x={246} y={188} width={164} height={14} rx={7} fill="#faf6ec" stroke="#d8ccb4" />
                  {timeFillW > 0 && <rect x={246} y={188} width={timeFillW} height={14} rx={7} fill={solved ? C.tangent : C.derivative} />}
                  <line x1={246 + 82} x2={246 + 82} y1={184} y2={206} stroke={C.ink} strokeDasharray="2 2" strokeWidth={1.5} />

                  <Scale x0={150} y={300} width={210} min={0} max={M_MAX} step={20} value={state.m} label="carga" unit="kg" color={C.point} onChange={(v) => setState((s) => (s.m === v ? s : { m: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

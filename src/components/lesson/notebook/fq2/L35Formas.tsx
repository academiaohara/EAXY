"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Car, num } from "./movimiento";
import { Arrow } from "./fuerzas";
import { EnergyBar } from "./energia";

/** Física y Química 2.º ESO · 08 La energía · 1. Formas y transformaciones de la energía. */

export const HEATER_KW = 2;
export const TARGET_KWH = 6;

/** Reto: dejar la estufa de 2 kW encendida hasta que consuma 6 kWh. */
type State = { slots: boolean[]; checked: boolean };
const schedule = (hours: number) => Array.from({ length: 12 }, (_, i) => i < hours * 2);
const INITIAL: State = { slots: schedule(1), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State> & { hours?: number };
  const old = typeof s.hours === "number" && Number.isInteger(s.hours * 2) && s.hours >= 0 && s.hours <= 6 ? s.hours : 1;
  const slots = Array.isArray(s.slots) && s.slots.length === 12 && s.slots.every((v) => typeof v === "boolean")
    ? s.slots : schedule(old);
  return { slots, checked: s.checked === true };
};

/** Energía consumida, en kWh, por un aparato de `kw` kilovatios durante `hours` horas. */
export const consumed = (kw: number, hours: number) => kw * hours;

export function checkHeater(hours: number) {
  const e = consumed(HEATER_KW, hours);
  if (e === TARGET_KWH) return { ok: true, message: "Conseguido: E = P · t = 2 kW · 3 h = 6 kWh." };
  return { ok: false, message: `Con ${num(hours)} h la estufa consume 2 · ${num(hours)} = ${num(e)} kWh; tiene que consumir 6 kWh.` };
}

/** Caja ilustrada de una etapa en una cadena de transformación energética. */
function Stage({ x, y, title, form, color, kind }: { x: number; y: number; title: string; form: string; color: string; kind: "sun" | "panel" | "bulb" }) {
  return (
    <g>
      <rect x={x - 56} y={y - 42} width={112} height={84} rx={10} fill="#fffef7" stroke={color} strokeWidth={1.7} />
      {kind === "sun" && (
        <g>
          <circle cx={x} cy={y - 18} r={9} fill="#fce2a6" stroke={color} strokeWidth={1.5} />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            return <line key={deg} x1={x + 12 * Math.cos(rad)} y1={y - 18 + 12 * Math.sin(rad)} x2={x + 16 * Math.cos(rad)} y2={y - 18 + 16 * Math.sin(rad)} stroke={color} strokeWidth={1.4} strokeLinecap="round" />;
          })}
        </g>
      )}
      {kind === "panel" && (
        <g>
          <polygon points={`${x - 16},${y - 10} ${x - 8},${y - 26} ${x + 16},${y - 26} ${x + 8},${y - 10}`} fill="#dbeafe" stroke={color} strokeWidth={1.4} />
          <line x1={x - 4} x2={x + 4} y1={y - 10} y2={y - 26} stroke={color} strokeWidth={1} />
          <line x1={x - 12} x2={x + 12} y1={y - 18} y2={y - 18} stroke={color} strokeWidth={1} />
        </g>
      )}
      {kind === "bulb" && (
        <g>
          <circle cx={x} cy={y - 20} r={9} fill="#fef08a" stroke={color} strokeWidth={1.4} />
          {[-45, 0, 45].map((deg) => {
            const rad = ((deg - 90) * Math.PI) / 180;
            return <line key={deg} x1={x + 12 * Math.cos(rad)} y1={y - 20 + 12 * Math.sin(rad)} x2={x + 16 * Math.cos(rad)} y2={y - 20 + 16 * Math.sin(rad)} stroke={C.secant} strokeWidth={1.3} strokeLinecap="round" />;
          })}
          <rect x={x - 4} y={y - 11} width={8} height={5} rx={1} fill={C.muted} />
        </g>
      )}
      <text x={x} y={y + 12} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={C.ink}>
        {title}
      </text>
      <text x={x} y={y + 30} textAnchor="middle" fontSize={12} fontWeight={600} fill={color}>
        {form}
      </text>
    </g>
  );
}

export default function L35Formas() {
  const [state, setState] = useNotebookState("fq2-35", INITIAL, validate);
  const hours = state.slots.filter(Boolean).length / 2;
  const result = state.checked ? checkHeater(hours) : null;

  const pages: NotebookPage[] = [
    {
      title: "Qué es la energía",
      beats: 2,
      tutor: {
        say: ["La energía es la capacidad de un cuerpo para producir cambios: moverse, calentarse, iluminar."],
        doubts: [{ id: "escalar", label: "¿Tiene dirección?", message: "No. La energía es una magnitud escalar: basta un número y su unidad." }],
      },
    },
    {
      title: "Cadenas de transformación",
      beats: 3,
      tutor: {
        say: ["La energía no se crea ni se destruye: pasa de una forma a otra."],
        doubts: [{ id: "perdida", label: "¿Entonces no se pierde nada?", message: "La total se conserva, pero parte acaba como calor que ya no se puede aprovechar: se disipa." }],
      },
    },
    {
      title: "Enciende la estufa",
      done: result?.ok === true,
      tutor: {
        say: ["Una estufa de 2 kW tiene que consumir 6 kWh. Ajusta cuánto tiempo está encendida."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Cada hora encendida suma 2 kWh. ¿Cuántas horas hacen 6 kWh?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-35" title="Formas y transformaciones de la energía" level="Física y Química; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; capacidad de producir cambios">Qué es la energía</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un coche en marcha tiene energía <strong>cinética</strong>; una maceta en un balcón, <strong>potencial</strong>; la gasolina y los alimentos, <strong>química</strong>.</p>
                    <p>Otras formas: eléctrica, térmica, luminosa, sonora y nuclear.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En el Sistema Internacional se mide en <strong>julios (J)</strong>. En la factura de la luz se usa el kilovatio-hora:</p>
                    <Formula tex="E = P \cdot t \qquad 1\ \text{kW} \cdot 0{,}5\ \text{h} = 0{,}5\ \text{kWh}" />
                    <Note tone="blue">1 cal = 4,18 J · 1 kWh = 3 600 000 J</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un coche en marcha y una maceta en un balcón">
                    {/* Suelo */}
                    <line x1={24} x2={456} y1={252} y2={252} stroke={C.ink} strokeWidth={2} />

                    {/* Coche en marcha (izquierda) */}
                    <line x1={42} x2={72} y1={218} y2={218} stroke={C.curve} strokeWidth={1.6} strokeDasharray="4 3" />
                    <line x1={34} x2={68} y1={228} y2={228} stroke={C.curve} strokeWidth={1.6} strokeDasharray="4 3" />
                    <Car x={128} y={252} color={C.curve} />
                    <Arrow x1={174} y1={224} x2={232} y2={224} color={C.curve} width={2.8} />

                    {/* Edificio (bajo y = 74 para dejar 18 px limpios debajo de la pastilla superior) */}
                    <rect x={340} y={74} width={104} height={178} rx={4} fill="#eef3f8" stroke={C.ink} strokeWidth={1.6} />
                    {[0, 1].map((row) =>
                      [0, 1].map((col) => (
                        <rect key={`${row}-${col}`} x={358 + col * 42} y={92 + row * 54} width={24} height={28} rx={3} fill="#fffef7" stroke={`${C.ink}55`} />
                      )),
                    )}

                    {/* Barandilla detrás + balcón + maceta delante */}
                    <path d="M292,110 v16 M316,110 v16 M292,110 h48" fill="none" stroke={C.ink} strokeWidth={1.3} />
                    <line x1={292} x2={342} y1={126} y2={126} stroke={C.ink} strokeWidth={3} strokeLinecap="round" />
                    <path d="M303,126 l3,-20 h20 l3,20 z" fill="#f7dfbd" stroke={C.secant} strokeWidth={1.6} />
                    <path d="M316,106 q-6,-10 -12,-6 q6,-4 12,6 q6,-10 12,-6 q-6,-4 -12,6" fill="#e7f5ec" stroke={C.tangent} strokeWidth={1.4} />

                    {/* Cota de altura */}
                    <line x1={276} x2={276} y1={126} y2={252} stroke={C.secant} strokeDasharray="4 4" strokeWidth={1.4} />

                    {/* Pastillas en z-order superior */}
                    <rect x={60} y={142} width={136} height={38} rx={9} fill="#fffef7" stroke={`${C.curve}77`} />
                    <text x={128} y={159} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.curve}>
                      Energía cinética
                    </text>
                    <text x={128} y={174} textAnchor="middle" fontSize={11} fill={C.muted}>
                      por moverse
                    </text>

                    <rect x={224} y={14} width={144} height={38} rx={9} fill="#fffef7" stroke={`${C.secant}77`} />
                    <text x={296} y={31} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.secant}>
                      Energía potencial
                    </text>
                    <text x={296} y={46} textAnchor="middle" fontSize={11} fill={C.muted}>
                      por estar en alto
                    </text>

                    <text x={268} y={194} textAnchor="end" fontSize={12} fontWeight={600} fill={C.secant} paintOrder="stroke" stroke="#fffef7" strokeWidth={4}>
                      altura h
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={76} y={274} width={328} height={28} rx={14} fill="#eef5fc" stroke={`${C.curve}55`} />
                        <text x={240} y={292} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink}>
                          Las dos se miden en julios (J)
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
              <PageHeading eyebrow="Explicar; de una forma a otra">Cadenas de transformación</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un panel solar transforma la energía luminosa del Sol en energía eléctrica.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La bombilla transforma esa energía eléctrica en luz… y también en calor.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">La energía total se conserva, pero no toda es útil: parte se disipa como calor.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cadena de energía: Sol, panel solar y bombilla">
                    <Stage x={76} y={114} title="Sol" form="luminosa" color={C.secant} kind="sun" />
                    <Arrow x1={136} y1={114} x2={178} y2={114} color={C.muted} width={2.6} />
                    <Stage x={240} y={114} title="panel solar" form="eléctrica" color={C.curve} kind="panel" />

                    {beat >= 1 && (
                      <>
                        <Arrow x1={300} y1={114} x2={342} y2={114} color={C.muted} width={2.6} />
                        <Stage x={404} y={114} title="bombilla" form="luz útil" color={C.tangent} kind="bulb" />
                        <Arrow x1={404} y1={160} x2={404} y2={208} color={C.derivative} width={2.8} />
                        <rect x={342} y={214} width={124} height={38} rx={9} fill="#fffef7" stroke={C.derivative} strokeWidth={1.5} />
                        <text x={404} y={231} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.derivative}>
                          calor
                        </text>
                        <text x={404} y={245} textAnchor="middle" fontSize={11} fill={C.muted}>
                          se disipa al aire
                        </text>
                      </>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={80} y={272} width={320} height={30} rx={15} fill="#e7f5ec" stroke={`${C.tangent}77`} />
                        <text x={240} y={291} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink}>
                          energía que entra = luz útil + calor
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        const eConsumed = consumed(HEATER_KW, hours);
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Enciende la estufa</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una estufa eléctrica tiene una potencia de 2 kW. ¿Cuánto tiempo tiene que estar encendida para consumir 6 kWh?</p>
                <p className="nb-caption">Programa la estufa de 16 a 22 h. Cada casilla enciende o apaga media hora. Puedes repartir el tiempo como quieras.</p>
                <div data-notebook-interactive role="group" aria-label="Programador de la estufa"
                  style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 7 }}>
                  {Array.from({ length: 6 }, (_, hour) => (
                    <div key={hour} style={{ display: "flex", gap: 2 }}>
                      {[0, 1].map((half) => {
                        const index = hour * 2 + half;
                        const on = state.slots[index];
                        const start = `${16 + hour}:${half ? "30" : "00"}`;
                        return (
                          <button key={half} type="button" aria-pressed={on} aria-label={`Media hora desde las ${start}`}
                            onClick={() => setState((s) => ({ slots: s.slots.map((v, i) => index === i ? !v : v), checked: false }))}
                            style={{ flex: 1, cursor: "pointer", padding: "5px 1px", fontSize: "0.72em",
                              color: on ? "#fff" : C.ink, background: on ? C.derivative : "#edf2f7",
                              border: "1px solid #8799ac", borderRadius: half ? "0 7px 7px 0" : "7px 0 0 7px" }}>
                            {start}<br />{on ? "Sí" : "No"}
                          </button>
                        );
                      })}
                    </div>
                  ))}
                </div>
                <p role="status" className="nb-caption">{num(hours)} h de uso · {num(eConsumed)} kWh</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: horas de estufa para consumir 6 kilovatios-hora">
                  {/* Estufa ilustrada */}
                  {hours > 0 &&
                    [0, 1, 2].map((i) => (
                      <path
                        key={i}
                        d={`M${96 + i * 38},92 q-5,-9 0,-18 q5,-9 0,-18`}
                        fill="none"
                        stroke={C.derivative}
                        strokeOpacity={0.65}
                        strokeWidth={1.8}
                        strokeLinecap="round"
                      />
                    ))}
                  <line x1={74} x2={74} y1={212} y2={228} stroke={C.ink} strokeWidth={3} strokeLinecap="round" />
                  <line x1={194} x2={194} y1={212} y2={228} stroke={C.ink} strokeWidth={3} strokeLinecap="round" />
                  <rect x={54} y={98} width={160} height={114} rx={12} fill="#fffef7" stroke={C.ink} strokeWidth={1.8} />
                  <rect x={68} y={114} width={132} height={82} rx={8} fill={hours > 0 ? "#fdebe7" : "#f3f4f6"} stroke={`${C.ink}44`} />
                  {[0, 1, 2].map((i) => (
                    <line
                      key={i}
                      x1={84}
                      x2={184}
                      y1={134 + i * 21}
                      y2={134 + i * 21}
                      stroke={hours > 0 ? C.derivative : C.muted}
                      strokeWidth={5}
                      strokeLinecap="round"
                    />
                  ))}
                  <rect x={68} y={232} width={132} height={24} rx={12} fill="#fffef7" stroke={`${C.ink}33`} />
                  <text x={134} y={248} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink}>
                    estufa · 2 kW
                  </text>

                  {/* Marcas de referencia lateral en la barra */}
                  {[0, 6, 12].map((v) => {
                    const yMark = 234 - (v / 12) * 164;
                    return (
                      <g key={v}>
                        <line x1={328} x2={336} y1={yMark} y2={yMark} stroke={C.muted} strokeWidth={1.2} />
                        <text x={324} y={yMark + 4} textAnchor="end" fontSize={11} fontWeight={v === 6 ? 700 : 400} fill={v === 6 ? C.tangent : C.muted}>
                          {v}
                        </text>
                      </g>
                    );
                  })}

                  <EnergyBar x={364} y={234} value={eConsumed} max={12} unit="kWh" label="energía" color={solved ? C.tangent : C.curve} height={164} width={52} />
                  <text x={240} y={299} textAnchor="middle" fontSize={18} fill={solved ? C.tangent : C.ink}>
                    {HEATER_KW} kW × {num(hours)} h = {num(eConsumed)} kWh
                  </text>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

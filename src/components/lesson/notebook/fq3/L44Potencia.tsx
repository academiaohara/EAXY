"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Pieza } from "./instrumentos";
import { num } from "../fq2/movimiento";
import { EnergyBar } from "../fq2/energia";
import { BombillaLed, Hucha } from "./electricidad";

/** Física y Química 3.º ESO · 09 Electricidad · 5. Potencia y energía eléctrica. */

/** Reto: cambiar una bombilla de 60 W por una LED de 10 W ahorra 6 kWh en 30 días. ¿Cuántas horas al día luce? */
export const OLD_W = 60;
export const LED_W = 10;
export const DAYS = 30;
export const TARGET_SAVING = 6;
export const PRICE = 0.15;

type State = { slots: number[]; checked: boolean };
const INITIAL: State = {slots:[19,20],checked:false};
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State> & {h?:number};
  if (Array.isArray(s.slots) && s.slots.every(t=>Number.isInteger(t) && t>=16 && t<=23)
    && new Set(s.slots).size===s.slots.length) return {slots:s.slots,checked:s.checked===true};
  if (s.h && Number.isInteger(s.h) && s.h>=1 && s.h<=8)
    return {slots:Array.from({length:s.h},(_,i)=>16+i),checked:s.checked===true};
  return INITIAL;
};

/** Energía (kWh) de un aparato de `watts` encendido `h` horas al día durante `days` días. */
export const monthly = (watts: number, h: number, days = DAYS) => (watts * h * days) / 1000;
export const saving = (h: number) => monthly(OLD_W, h) - monthly(LED_W, h);

export function checkSaving(h: number) {
  const s = saving(h);
  if (Math.abs(s - TARGET_SAVING) < 1e-9) return { ok: true, message: "Conseguido: (60 − 10) W · 4 h · 30 días = 6000 Wh = 6 kWh. A 0,15 €/kWh, 0,90 € al mes por una sola bombilla." };
  return { ok: false, message: `Con ${h} h al día se ahorran 50 · ${h} · 30 = ${50 * h * 30} Wh = ${num(s)} kWh; tienen que ser 6 kWh.` };
}

export default function L44Potencia() {
  const [state, setState] = useNotebookState("fq3-44", INITIAL, validate);
  const result = state.checked ? checkSaving(state.slots.length) : null;
  const solved = result?.ok === true;
  const s = saving(state.slots.length);

  const pages: NotebookPage[] = [
    {
      title: "Potencia eléctrica",
      beats: 2,
      tutor: {
        say: ["La potencia de un aparato es la energía que consume por segundo."],
        doubts: [{ id: "joule", label: "¿Por qué se calientan las resistencias?", message: "Por el efecto Joule: la energía eléctrica se transforma en calor. Estufas, tostadoras y planchas lo aprovechan." }],
      },
    },
    {
      title: "Energía y factura",
      beats: 2,
      tutor: {
        say: ["La factura de la luz cobra la energía consumida, en kilovatios hora."],
        doubts: [{ id: "standby", label: "¿El «standby» gasta?", message: "Poco por aparato, pero muchas horas: en un año se nota. Apagar del todo es una forma sencilla de ahorrar." }],
      },
    },
    {
      title: "Calcula el ahorro de la LED",
      done: solved,
      tutor: {
        say: ["Cambias una bombilla de 60 W por una LED de 10 W. En 30 días ahorras 6 kWh. ¿Cuántas horas al día está encendida?"],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Cada hora se ahorran 60 − 10 = 50 Wh. En 30 días, 1500 Wh por cada hora diaria." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-44" title="Potencia y energía eléctrica" level="Física y Química; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; vatios">Potencia eléctrica</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="P = V \cdot I \quad (\text{W})" />
                    <p>Un aparato a 230 V que consume 5 A: P = 1150 W.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con la ley de Ohm también se escribe P = I² · R = V² / R.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Potencias de varios aparatos">
                    <rect x={24} y={24} width={432} height={264} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.2} />
                    <text x={220} y={52} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={C.ink}>
                      Potencia típica de aparatos (W)
                    </text>
                    <g pointerEvents="none">
                      <BombillaLed x={418} y={62} w={30} h={40} />
                    </g>
                    {[
                      ["LED", 10, C.tangent],
                      ["portátil", 60, C.curve],
                      ["plancha", 1150, C.secant],
                      ["horno", 2000, C.derivative],
                    ].map(([name, w, col], i) => {
                      const bw = Math.max(5, Math.round(((w as number) / 2000) * 240));
                      const y = 86 + i * 48;
                      return (
                        <g key={name as string} opacity={i < 2 || beat >= 1 ? 1 : 0.15}>
                          <text x={112} y={y + 17} textAnchor="end" fontSize={13} fontWeight={600} fill={C.ink}>
                            {name as string}
                          </text>
                          <rect x={124} y={y} width={bw} height={24} rx={5} fill={`${col as string}55`} stroke={col as string} strokeWidth={1.2} />
                          <text x={132 + bw} y={y + 17} fontSize={12.5} fontWeight={600} fill={C.muted}>
                            {`${w} W`}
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
              <PageHeading eyebrow="Explicar; kilovatios hora">Energía y factura</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="E = P \cdot t \qquad 1\ \text{kWh} = 3{,}6 \cdot 10^6\ \text{J}" />
                    <p>Una estufa de 2 kW encendida 3 h consume 6 kWh.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Coste = kWh · precio. A 0,15 €/kWh, esos 6 kWh cuestan 0,90 €.</p>
                    <Note tone="green">Ahorrar: bombillas LED, aparatos de clase A, apagar el «standby».</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Energía de una estufa de 2 kilovatios en 3 horas">
                    <g pointerEvents="none">
                      <Hucha x={86} y={204} w={50} h={44} />
                    </g>
                    <EnergyBar x={182} y={252} value={6} max={8} unit="kWh" label="2 kW; 3 h" color={C.derivative} />
                    <g opacity={beat >= 1 ? 1 : 0.15}>
                      <rect x={258} y={64} width={192} height={172} rx={12} fill="#fffef7" stroke={C.tangent} strokeWidth={1.4} />
                      <text x={354} y={92} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.muted}>
                        Factura eléctrica
                      </text>
                      <text x={354} y={124} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink}>
                        2 kW × 3 h = 6 kWh
                      </text>
                      <text x={354} y={150} textAnchor="middle" fontSize={13} fill={C.muted}>
                        × 0,15 €/kWh
                      </text>
                      <line x1={282} y1={168} x2={426} y2={168} stroke="#d9d0be" strokeWidth={1.2} />
                      <text x={354} y={204} textAnchor="middle" fontSize={20} fontWeight={700} fill={C.tangent}>
                        = 0,90 €
                      </text>
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Calcula el ahorro de la LED</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Cambias una bombilla de 60 W por una LED de 10 W que da la misma luz. En 30 días ahorras 6 kWh. ¿Cuántas horas al día está encendida?</p>
                <p className="nb-caption">Enciende o apaga las ventanas para programar un día. Cada ventana representa una hora y el horario se repite durante 30 días.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((st) => ({ ...st, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: horas diarias para ahorrar 6 kilovatios hora al mes">
                  <rect x={14} y={12} width={452} height={138} rx={14} fill="#203953" />
                  <text x={36} y={41} fill="#fffdf3" fontSize={16} fontWeight={700}>Horario de iluminación</text>
                  <text x={438} y={41} textAnchor="end" fill="#ffdf92" fontSize={16} fontWeight={700}>{state.slots.length} h al día</text>
                  {Array.from({length:8},(_,i)=>{
                    const hour=16+i;
                    const on=state.slots.includes(hour);
                    return (
                      <Pieza key={hour} label={`De ${hour} a ${hour+1} h`} pressed={on} onPress={()=>setState({
                        slots:on ? state.slots.filter(t=>t!==hour) : [...state.slots,hour],checked:false
                      })}>
                        <g transform={`translate(${33+53*i} 55)`}>
                          <rect width={43} height={55} rx={5} fill={on ? "#ffdc75" : "#385770"} stroke={on ? "#fff6cb" : "#90b2c9"} strokeWidth={2} />
                          <path d="M22 1V54M1 22H42" stroke="#203953" strokeWidth={3} />
                          <text x={21} y={78} textAnchor="middle" fill="white" fontSize={13}>{hour}–{hour+1}</text>
                        </g>
                      </Pieza>
                    );
                  })}
                  {([OLD_W,LED_W] as const).map((w,i)=>{
                    const usage=monthly(w,state.slots.length);
                    return <g key={w} transform={`translate(22 ${170+i*43})`}>
                      <text x={0} y={18} fill={C.ink} fontWeight={700} fontSize={15}>{i ? "LED " : ""}{w} W</text>
                      <rect x={85} width={255} height={23} rx={6} fill="#e2ecf4" />
                      <rect x={85} width={255*usage/monthly(OLD_W,8)} height={23} rx={5} fill={i ? C.curve : C.secant} />
                      <text x={437} y={18} textAnchor="end" fill={C.ink} fontSize={15}>{num(usage)} kWh</text>
                    </g>;
                  })}
                  <rect x={14} y={253} width={452} height={58} rx={12} fill={solved ? "#daf4eb":"#fff7e7"} />
                  <Hucha x={49} y={281} w={47} />
                  <text x={84} y={279} fontSize={17} fontWeight={700} fill={C.ink}>Ahorro mensual · {num(s)} kWh</text>
                  <text x={84} y={299} fontSize={14} fill={C.muted}>Objetivo · 6 kWh</text>
                  <text x={440} y={288} textAnchor="end" fontSize={18} fontWeight={700} fill={C.tangent}>{(s*PRICE).toFixed(2).replace(".",",")} €</text>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

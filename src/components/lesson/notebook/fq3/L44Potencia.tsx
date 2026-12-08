"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { Scale, num } from "../fq2/movimiento";
import { EnergyBar } from "../fq2/energia";

/** Física y Química 3.º ESO · 09 Electricidad · 5. Potencia y energía eléctrica. */

/** Reto: cambiar una bombilla de 60 W por una LED de 10 W ahorra 6 kWh en 30 días. ¿Cuántas horas al día luce? */
export const OLD_W = 60;
export const LED_W = 10;
export const DAYS = 30;
export const TARGET_SAVING = 6;
export const PRICE = 0.15;

type State = { h: number; checked: boolean };
const INITIAL: State = { h: 2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.h === "number" && Number.isInteger(s.h) && s.h >= 1 && s.h <= 8;
  return { h: ok ? (s.h as number) : 2, checked: s.checked === true };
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
  const result = state.checked ? checkSaving(state.h) : null;
  const solved = result?.ok === true;
  const s = saving(state.h);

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
    <Notebook lessonId="fq3-44" title="Potencia y energía eléctrica" level="Física y Química · 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · vatios">Potencia eléctrica</PageHeading>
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
                    {[
                      ["LED", 10],
                      ["portátil", 60],
                      ["plancha", 1150],
                      ["horno", 2000],
                    ].map(([name, w], i) => (
                      <g key={name as string} opacity={i < 2 || beat >= 1 ? 1 : 0.15}>
                        <text x={120} y={84 + i * 50} textAnchor="end" fontSize={13} fill={C.ink}>
                          {name as string}
                        </text>
                        <rect x={130} y={70 + i * 50} width={Math.max(3, ((w as number) / 2000) * 280)} height={20} fill={`${C.secant}88`} />
                        <text x={136 + Math.max(3, ((w as number) / 2000) * 280)} y={85 + i * 50} fontSize={12} fill={C.muted}>
                          {`${w} W`}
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
              <PageHeading eyebrow="Explicar · kilovatios hora">Energía y factura</PageHeading>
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
                    <EnergyBar x={240} y={250} value={6} max={8} unit="kWh" label="2 kW · 3 h" color={C.derivative} />
                    {beat >= 1 && (
                      <text x={330} y={150} fontSize={15} fill={C.ink}>
                        0,90 €
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Calcula el ahorro de la LED</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Cambias una bombilla de 60 W por una LED de 10 W que da la misma luz. En 30 días ahorras 6 kWh. ¿Cuántas horas al día está encendida?</p>
                <p className="nb-caption">Arrastra el punto de la escala de horas. Las barras son la energía de cada bombilla en el mes.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((st) => ({ ...st, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: horas diarias para ahorrar 6 kilovatios hora al mes">
                  <EnergyBar x={150} y={230} value={monthly(OLD_W, state.h)} max={15} unit="kWh" label="60 W" color={C.secant} />
                  <EnergyBar x={240} y={230} value={monthly(LED_W, state.h)} max={15} unit="kWh" label="LED 10 W" color={C.curve} />
                  <text x={350} y={130} textAnchor="middle" fontSize={15} fill={solved ? C.tangent : C.ink}>
                    {`ahorro: ${num(s)} kWh`}
                  </text>
                  <text x={350} y={156} textAnchor="middle" fontSize={13} fill={C.muted}>
                    {`${plainRelation(s * PRICE, 2)} € al mes`}
                  </text>
                  <Scale x0={110} y={285} width={240} min={1} max={8} step={1} value={state.h} label="h/día" unit="h" color={C.ink} onChange={(h) => setState((st) => (st.h === h ? st : { h, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

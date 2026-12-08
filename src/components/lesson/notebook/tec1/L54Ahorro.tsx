"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { plainRelation } from "../format";
import { Card } from "./piezas";
import { SvgButton } from "./robot";

/** Tecnología 1.º ESO · 08 Tecnología sostenible · 3. Ahorro de materiales y de energía. */

/** Reto: bombilla y horas al día para que la lámpara gaste 1,2 kWh al mes (LED de 8 W, 5 h). */
export const BULBS = [
  { name: "incandescente", w: 60 },
  { name: "bajo consumo", w: 15 },
  { name: "LED", w: 8 },
] as const;
export const DAYS = 30;
export const TARGET = 1.2;
/** Energía al mes en kWh. */
export const monthly = (watts: number, hours: number) => (watts * hours * DAYS) / 1000;

type State = { bulb: number; hours: number; checked: boolean };
const INITIAL: State = { bulb: 0, hours: 2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const bulb = s.bulb === 0 || s.bulb === 1 || s.bulb === 2 ? s.bulb : INITIAL.bulb;
  const hours = typeof s.hours === "number" && s.hours >= 0.5 && s.hours <= 8 && Number.isInteger(s.hours * 2) ? s.hours : INITIAL.hours;
  return { bulb, hours, checked: s.checked === true };
};

export function checkLamp(bulb: number, hours: number) {
  const { name, w } = BULBS[bulb];
  const e = monthly(w, hours);
  const calc = `${w} · ${num(hours)} · 30 ÷ 1000 ${plainRelation(e)} kWh`;
  if (Math.abs(e - TARGET) < 1e-9) return { ok: true, message: `Conseguido: con la ${name} de ${w} W encendida ${num(hours)} h al día, E = ${calc} al mes.` };
  return { ok: false, message: `Con la ${name} de ${w} W y ${num(hours)} h al día, E = ${calc} al mes, ${e > TARGET ? "más" : "menos"} de 1,2 kWh.` };
}

const MAX_BAR = 4;

export default function L54Ahorro() {
  const [state, setState] = useNotebookState("tec1-54", INITIAL, validate);
  const result = state.checked ? checkLamp(state.bulb, state.hours) : null;
  const solved = result?.ok === true;
  const { name, w } = BULBS[state.bulb];
  const e = monthly(w, state.hours);
  const barW = (Math.min(e, MAX_BAR) / MAX_BAR) * 300;

  const pages: NotebookPage[] = [
    {
      title: "Ahorrar materiales",
      beats: 2,
      tutor: {
        say: ["Se ahorra material desde el diseño: que cada pieza tenga lo que necesita y nada más."],
        doubts: [{ id: "hueco", label: "¿Un tubo hueco no es más débil?", message: "Algo menos, pero aguanta casi lo mismo con mucho menos material: por eso las bicis y las farolas son tubos." }],
      },
    },
    {
      title: "Energía = potencia × tiempo",
      beats: 2,
      tutor: {
        say: ["Un aparato gasta más cuanto más potente es y cuanto más tiempo está encendido."],
        doubts: [{ id: "espera", label: "¿El modo en espera gasta?", message: "Sí, poco cada hora, pero son muchas horas: al año se nota." }],
      },
    },
    {
      title: "Una lámpara de 1,2 kWh al mes",
      done: solved,
      tutor: {
        say: ["Puedes bajar la potencia, el tiempo o las dos cosas."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "1,2 kWh al mes son 40 Wh al día. ¿Qué potencia y qué horas multiplicadas dan 40?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-54" title="Ahorro de materiales y de energía" level="Tecnología · 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · ahorrar desde el diseño">Ahorrar materiales</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un perfil hueco tiene el mismo tamaño que uno macizo y gasta mucho menos material.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>También se ahorra aprovechando los recortes, eligiendo materiales reciclados o reciclables y haciendo productos duraderos y reparables.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Perfil macizo y perfil hueco del mismo tamaño">
                    <rect x={90} y={40} width={90} height={90} fill={`${C.secant}55`} stroke={C.secant} strokeWidth={2} />
                    <text x={135} y={150} textAnchor="middle" fontSize={12} fill={C.ink}>
                      macizo
                    </text>
                    <path d="M300,40 h90 v90 h-90 z M312,52 v66 h66 v-66 z" fill={`${C.tangent}55`} fillRule="evenodd" stroke={C.tangent} strokeWidth={2} />
                    <text x={345} y={150} textAnchor="middle" fontSize={12} fill={C.ink}>
                      hueco: menos material
                    </text>
                    {beat >= 1 && <Card x={130} y={210} w={170} h={40} label="aprovechar recortes" color={C.curve} />}
                    {beat >= 1 && <Card x={350} y={210} w={170} h={40} label="reciclado y reciclable" color={C.curve} />}
                    {beat >= 1 && <Card x={240} y={270} w={240} h={40} label="duradero y reparable" color={C.tangent} />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · vatios por horas">Energía = potencia × tiempo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La energía que gasta un aparato es su potencia por el tiempo que está encendido. Con la potencia en W y el tiempo en h, dividiendo entre 1000 sale en kilovatios hora (kWh).</p>
                    <Formula tex="E\ (\text{kWh}) = \dfrac{P\ (\text{W}) \cdot t\ (\text{h})}{1000}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Una bombilla de 60 W encendida 5 h al día: E = 60 · 5 ÷ 1000 = 0,3 kWh al día, y 0,3 · 30 = 9 kWh al mes.</p>
                    <Note tone="blue">Para gastar menos: menos potencia o menos horas.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Rectángulo de energía: potencia por tiempo">
                    <line x1={60} x2={60} y1={40} y2={260} stroke={C.muted} />
                    <line x1={60} x2={440} y1={260} y2={260} stroke={C.muted} />
                    <text x={50} y={44} textAnchor="end" fontSize={11} fill={C.muted}>
                      W
                    </text>
                    <text x={440} y={278} textAnchor="end" fontSize={11} fill={C.muted}>
                      h
                    </text>
                    <rect x={60} y={260 - 180} width={5 * 60} height={180} fill={`${C.secant}33`} stroke={C.secant} />
                    <text x={50} y={84} textAnchor="end" fontSize={11} fill={C.secant}>
                      60
                    </text>
                    <text x={360} y={278} textAnchor="middle" fontSize={11} fill={C.secant}>
                      5
                    </text>
                    {beat >= 1 && (
                      <text x={210} y={176} textAnchor="middle" fontSize={14} fill={C.ink}>
                        área = 300 Wh = 0,3 kWh
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Una lámpara de 1,2 kWh al mes</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">La lámpara del escritorio debe gastar 1,2 kWh al mes. Elige la bombilla y cuántas horas al día está encendida.</p>
                <p className="nb-caption">Pulsa la bombilla para cambiarla y mueve la escala de horas.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: bombilla y horas de una lámpara">
                  <circle cx={110} cy={90} r={26 + w * 0.5} fill={C.secant} opacity={0.12} />
                  <circle cx={110} cy={90} r={24} fill="#fffef7" stroke={C.ink} strokeWidth={1.8} />
                  <path d="M98,90 q6,-14 12,0 q6,14 12,0" fill="none" stroke={C.secant} strokeWidth={2} />
                  <SvgButton x={190} y={64} w={220} h={30} label={`${name} · ${w} W`} aria={`bombilla: ${name}, ${w} W`} onPress={() => setState((s) => ({ ...s, bulb: (s.bulb + 1) % 3, checked: false }))} color={C.secant} />
                  <text x={190} y={120} fontSize={11} fill={C.muted}>
                    las tres dan una luz parecida
                  </text>
                  <text x={60} y={176} fontSize={12} fill={C.ink}>
                    {`E = ${w} · ${num(state.hours)} · 30 ÷ 1000 ${plainRelation(e)} kWh al mes`}
                  </text>
                  <rect x={60} y={188} width={barW} height={26} fill={`${solved ? C.tangent : C.derivative}44`} stroke={solved ? C.tangent : C.derivative} />
                  {e > MAX_BAR && (
                    <text x={366} y={206} fontSize={11} fill={C.derivative}>
                      …
                    </text>
                  )}
                  <line x1={60 + (TARGET / MAX_BAR) * 300} x2={60 + (TARGET / MAX_BAR) * 300} y1={182} y2={220} stroke={C.tangent} strokeDasharray="4 3" />
                  <text x={60 + (TARGET / MAX_BAR) * 300} y={232} textAnchor="middle" fontSize={10} fill={C.tangent}>
                    1,2 kWh
                  </text>
                  <Scale x0={130} y={284} width={260} min={0.5} max={8} step={0.5} value={state.hours} label="horas al día" unit="h" color={C.point} onChange={(hours) => setState((s) => (s.hours === hours ? s : { ...s, hours, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

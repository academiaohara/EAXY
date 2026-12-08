"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Car, Scale, num } from "./movimiento";
import { Arrow } from "./fuerzas";
import { EnergyBar } from "./energia";

/** Física y Química 2.º ESO · 08 La energía · 1. Formas y transformaciones de la energía. */

export const HEATER_KW = 2;
export const TARGET_KWH = 6;

/** Reto: dejar la estufa de 2 kW encendida hasta que consuma 6 kWh. */
type State = { hours: number; checked: boolean };
const INITIAL: State = { hours: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.hours === "number" && Number.isInteger(s.hours * 2) && s.hours >= 0 && s.hours <= 6;
  return { hours: ok ? (s.hours as number) : 1, checked: s.checked === true };
};

/** Energía consumida, en kWh, por un aparato de `kw` kilovatios durante `hours` horas. */
export const consumed = (kw: number, hours: number) => kw * hours;

export function checkHeater(hours: number) {
  const e = consumed(HEATER_KW, hours);
  if (e === TARGET_KWH) return { ok: true, message: "Conseguido: E = P · t = 2 kW · 3 h = 6 kWh." };
  return { ok: false, message: `Con ${num(hours)} h la estufa consume 2 · ${num(hours)} = ${num(e)} kWh; tiene que consumir 6 kWh.` };
}

/** Caja de una cadena de energía. */
function Stage({ x, y, title, form, color }: { x: number; y: number; title: string; form: string; color: string }) {
  return (
    <g>
      <rect x={x - 58} y={y - 30} width={116} height={60} rx={8} fill={`${color}22`} stroke={color} strokeWidth={1.6} />
      <text x={x} y={y - 6} textAnchor="middle" fontSize={14} fill={C.ink}>
        {title}
      </text>
      <text x={x} y={y + 15} textAnchor="middle" fontSize={12} fill={color}>
        {form}
      </text>
    </g>
  );
}

export default function L35Formas() {
  const [state, setState] = useNotebookState("fq2-35", INITIAL, validate);
  const result = state.checked ? checkHeater(state.hours) : null;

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
    <Notebook lessonId="fq2-35" title="Formas y transformaciones de la energía" level="Física y Química · 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · capacidad de producir cambios">Qué es la energía</PageHeading>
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
                    <line x1={30} x2={450} y1={260} y2={260} stroke={C.ink} />
                    <Car x={200} y={260} color={C.curve} />
                    <Arrow x1={210} y1={226} x2={270} y2={226} color={C.curve} label="cinética" />
                    <rect x={330} y={80} width={110} height={180} fill={`${C.muted}22`} stroke={C.ink} />
                    <line x1={300} x2={340} y1={110} y2={110} stroke={C.ink} strokeWidth={3} />
                    <path d="M305,110 l4,-22 h22 l4,22 z" fill={`${C.secant}55`} stroke={C.secant} />
                    <text x={320} y={70} textAnchor="middle" fontSize={13} fill={C.secant}>
                      potencial
                    </text>
                    {beat >= 1 && (
                      <text x={240} y={300} textAnchor="middle" fontSize={14} fill={C.ink}>
                        las dos se miden en julios
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · de una forma a otra">Cadenas de transformación</PageHeading>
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
                    <Stage x={80} y={120} title="Sol" form="luminosa" color={C.secant} />
                    <Arrow x1={140} y1={120} x2={176} y2={120} color={C.muted} />
                    <Stage x={240} y={120} title="panel solar" form="eléctrica" color={C.curve} />
                    {beat >= 1 && (
                      <>
                        <Arrow x1={300} y1={120} x2={336} y2={120} color={C.muted} />
                        <Stage x={400} y={120} title="bombilla" form="luminosa" color={C.tangent} />
                        <Arrow x1={400} y1={152} x2={400} y2={210} color={C.derivative} />
                        <text x={400} y={232} textAnchor="middle" fontSize={13} fill={C.derivative}>
                          calor
                        </text>
                      </>
                    )}
                    {beat >= 2 && (
                      <text x={240} y={290} textAnchor="middle" fontSize={14} fill={C.ink}>
                        energía que entra = luz + calor
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Enciende la estufa</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una estufa eléctrica tiene una potencia de 2 kW. ¿Cuánto tiempo tiene que estar encendida para consumir 6 kWh?</p>
                <p className="nb-caption">Arrastra el punto de la escala de tiempo. La barra marca la energía consumida.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: horas de estufa para consumir 6 kilovatios-hora">
                  <rect x={70} y={120} width={130} height={110} rx={10} fill={`${C.derivative}18`} stroke={C.ink} strokeWidth={1.6} />
                  {[0, 1, 2, 3].map((i) => (
                    <line key={i} x1={90} x2={180} y1={145 + i * 20} y2={145 + i * 20} stroke={state.hours > 0 ? C.derivative : C.muted} strokeWidth={4} strokeLinecap="round" />
                  ))}
                  <text x={135} y={110} textAnchor="middle" fontSize={14} fill={C.ink}>
                    estufa · 2 kW
                  </text>
                  <EnergyBar x={340} y={240} value={consumed(HEATER_KW, state.hours)} max={12} unit="kWh" label="energía" color={solved ? C.tangent : C.curve} height={180} />
                  <Scale x0={90} y={295} width={240} min={0} max={6} step={0.5} value={state.hours} label="t" unit="h" color={C.ink} onChange={(hours) => setState((s) => (s.hours === hours ? s : { hours, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

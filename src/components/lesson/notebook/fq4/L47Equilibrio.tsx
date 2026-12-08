"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Beaker } from "../fq2/energia";
import { Arrow } from "../fq2/fuerzas";
import { plainRelation } from "../format";
import { Thermometer } from "./termico";

/** Física y Química 4.º ESO · 11 Calor y energía térmica · 1. Temperatura y equilibrio térmico. */

/** Reto: 1 kg de agua a 80 °C se mezcla con agua a 20 °C. ¿Cuánta agua fría deja la mezcla a 40 °C? 1 · 40 = m · 20 → 2 kg. */
export const HOT_M = 1;
export const HOT_T = 80;
export const COLD_T = 20;

type State = { m: number; checked: boolean };
const INITIAL: State = { m: 0.5, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.m === "number" && Number.isInteger(s.m * 2) && s.m >= 0.5 && s.m <= 4;
  return { m: ok ? (s.m as number) : 0.5, checked: s.checked === true };
};

/** Temperatura de equilibrio (°C) al mezclar agua: (m₁T₁ + m₂T₂) / (m₁ + m₂), redondeada a milésimas. */
export const mixTemp = (m: number) => Math.round(((HOT_M * HOT_T + m * COLD_T) / (HOT_M + m)) * 1000) / 1000;

export function checkMix(m: number) {
  const te = mixTemp(m);
  if (te === 40) return { ok: true, message: "Conseguido: el agua caliente cede 1 · c · 40 y la fría absorbe 2 · c · 20. Lo mismo: la mezcla queda a 40 °C." };
  return { ok: false, message: `Con ${num(m)} kg de agua fría, Te = (1 · 80 + ${num(m)} · 20) / (1 + ${num(m)}) ${plainRelation(te)} °C. Tiene que quedar a 40 °C.` };
}

export default function L47Equilibrio() {
  const [state, setState] = useNotebookState("fq4-47", INITIAL, validate);
  const result = state.checked ? checkMix(state.m) : null;
  const solved = result?.ok === true;
  const te = mixTemp(state.m);

  const pages: NotebookPage[] = [
    {
      title: "Temperatura y calor",
      beats: 3,
      tutor: {
        say: ["La temperatura mide la agitación media de las partículas. El calor es energía que pasa de un cuerpo caliente a uno frío."],
        doubts: [{ id: "frio", label: "¿El frío también pasa de un cuerpo a otro?", message: "No: solo hay flujo de calor, siempre del caliente al frío. Lo que notamos como frío es calor que perdemos." }],
      },
    },
    {
      title: "Equilibrio térmico",
      beats: 2,
      tutor: {
        say: ["Dos cuerpos en contacto intercambian calor hasta tener la misma temperatura."],
        doubts: [{ id: "medio", label: "¿Siempre queda a la mitad?", message: "Solo si las masas y los materiales son iguales. Si no, queda más cerca de la del cuerpo con más masa o más calor específico." }],
      },
    },
    {
      title: "Templa el agua",
      done: solved,
      tutor: {
        say: ["Tienes 1 kg de agua a 80 °C. Añade agua a 20 °C hasta que la mezcla quede a 40 °C."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "El agua caliente baja 40 °C y la fría sube 20 °C. Como el calor cedido y el absorbido son iguales, ¿cuánta masa fría hace falta?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-47" title="Temperatura y equilibrio térmico" level="Física y Química · 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · agitación de las partículas">Temperatura y calor</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Más temperatura = partículas que se agitan más deprisa.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El calor es la energía que pasa del cuerpo caliente al frío. Se mide en julios.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="T(\text{K}) = T(^\circ\text{C}) + 273{,}15" />
                    <Note tone="blue">0 K es el cero absoluto: no se puede bajar de ahí.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Partículas de un cuerpo caliente y de uno frío">
                    <rect x={60} y={80} width={150} height={150} fill={`${C.derivative}22`} stroke={C.derivative} />
                    <rect x={270} y={80} width={150} height={150} fill={`${C.curve}22`} stroke={C.curve} />
                    {[
                      [90, 110],
                      [160, 120],
                      [120, 170],
                      [180, 200],
                      [85, 205],
                    ].map(([x, y], i) => (
                      <g key={i}>
                        <circle cx={x} cy={y} r={6} fill={C.derivative} />
                        <line x1={x + 8} y1={y} x2={x + 26} y2={y - 10} stroke={C.derivative} />
                        <circle cx={x + 210} cy={y} r={6} fill={C.curve} />
                        <line x1={x + 218} y1={y} x2={x + 224} y2={y - 3} stroke={C.curve} />
                      </g>
                    ))}
                    {beat >= 1 && <Arrow x1={200} y1={260} x2={290} y2={260} color={C.secant} label="calor" />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · Q cedido = Q absorbido">Equilibrio térmico</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="m_1 c_1 (T_1 - T_e) = m_2 c_2 (T_e - T_2)" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>1 kg de agua a 80 °C con 1 kg a 20 °C: las dos acaban a 50 °C.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dos vasos de agua que llegan a la misma temperatura">
                    <Beaker x={150} y={240} fill={0.5} color={beat >= 1 ? C.secant : C.derivative} label="1 kg" />
                    <Beaker x={330} y={240} fill={0.5} color={beat >= 1 ? C.secant : C.curve} label="1 kg" />
                    <Thermometer x={215} y={240} t={beat >= 1 ? 50 : 80} height={150} color={beat >= 1 ? C.secant : C.derivative} />
                    <Thermometer x={395} y={240} t={beat >= 1 ? 50 : 20} height={150} color={beat >= 1 ? C.secant : C.curve} />
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Templa el agua</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Tienes 1 kg de agua a 80 °C. ¿Cuánta agua a 20 °C tienes que añadir para que la mezcla quede a 40 °C? No hay pérdidas.</p>
                <p className="nb-caption">Arrastra el punto de la escala de la masa de agua fría; el termómetro marca la mezcla.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: masa de agua fría para templar la mezcla">
                  <Beaker x={70} y={240} fill={0.25} color={C.derivative} label="1 kg · 80 °C" />
                  <Beaker x={175} y={240} fill={state.m / 4} color={C.curve} label="20 °C" />
                  <Arrow x1={222} y1={190} x2={262} y2={190} color={C.muted} />
                  <Beaker x={320} y={240} fill={(1 + state.m) / 5} color={solved ? C.tangent : C.secant} label="mezcla" />
                  <Thermometer x={400} y={240} t={te} height={150} color={solved ? C.tangent : C.secant} />
                  <Scale x0={90} y={300} width={210} min={0.5} max={4} step={0.5} value={state.m} label="m" unit="kg" color={C.point} onChange={(m) => setState((s) => (s.m === m ? s : { m, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

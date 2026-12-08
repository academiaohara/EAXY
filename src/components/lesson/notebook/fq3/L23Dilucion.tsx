"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";

/** Física y Química 3.º ESO · 05 Disoluciones · 3. Preparación y dilución de disoluciones. */

/** Reto: preparar 500 mL a 10 g/L tomando con la pipeta parte de una disolución de 100 g/L. */
export const STOCK = 100;
export const FINAL_V = 500;
export const TARGET_C = 10;

type State = { v1: number; checked: boolean };
const INITIAL: State = { v1: 20, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.v1 === "number" && Number.isInteger(s.v1 / 10) && s.v1 >= 10 && s.v1 <= 100;
  return { v1: ok ? (s.v1 as number) : 20, checked: s.checked === true };
};

/** C₂ = C₁ · V₁ / V₂: el soluto no cambia al añadir agua. */
export const diluted = (c1: number, v1: number, v2: number) => (c1 * v1) / v2;

export function checkDilution(v1: number) {
  const c = diluted(STOCK, v1, FINAL_V);
  if (c === TARGET_C) return { ok: true, message: "Conseguido: 100 · 50 = 10 · 500. Se toman 50 mL de la concentrada y se enrasa con 450 mL de agua." };
  return { ok: false, message: `Con ${v1} mL de la concentrada queda 100 · ${v1} / 500 = ${num(c)} g/L; tiene que quedar a 10 g/L.` };
}

/** Matraz aforado con el fondo en (x, y); el color se intensifica con la concentración. */
function Flask({ x, y, conc, max = 100, label, full = true }: { x: number; y: number; conc: number; max?: number; label: string; full?: boolean }) {
  const alpha = Math.round(20 + (Math.min(conc, max) / max) * 200)
    .toString(16)
    .padStart(2, "0");
  return (
    <g>
      {full && <path d={`M${x - 8},${y - 110} V${y - 80} C${x - 50},${y - 70} ${x - 50},${y} ${x},${y} C${x + 50},${y} ${x + 50},${y - 70} ${x + 8},${y - 80} V${y - 110} z`} fill={`${C.point}${alpha}`} />}
      <path d={`M${x - 8},${y - 150} V${y - 80} C${x - 50},${y - 70} ${x - 50},${y} ${x},${y} C${x + 50},${y} ${x + 50},${y - 70} ${x + 8},${y - 80} V${y - 150}`} fill="none" stroke={C.ink} strokeWidth={1.8} />
      <line x1={x - 12} x2={x + 12} y1={y - 110} y2={y - 110} stroke={C.ink} />
      <text x={x} y={y + 22} textAnchor="middle" fontSize={13} fill={C.ink}>
        {label}
      </text>
    </g>
  );
}

export default function L23Dilucion() {
  const [state, setState] = useNotebookState("fq3-23", INITIAL, validate);
  const result = state.checked ? checkDilution(state.v1) : null;
  const solved = result?.ok === true;
  const c = diluted(STOCK, state.v1, FINAL_V);

  const pages: NotebookPage[] = [
    {
      title: "Preparar una disolución",
      beats: 2,
      tutor: {
        say: ["Para preparar una disolución se calcula, se pesa, se disuelve y se enrasa."],
        doubts: [{ id: "menisco", label: "¿Cómo se enrasa bien?", message: "Con la vista a la altura de la marca: la parte baja del menisco tiene que quedar justo sobre ella." }],
      },
    },
    {
      title: "Diluir",
      beats: 2,
      tutor: {
        say: ["Al diluir se añade disolvente: el soluto es el mismo, el volumen crece y la concentración baja."],
        doubts: [{ id: "acido", label: "¿Y con un ácido concentrado?", message: "Siempre el ácido sobre el agua, despacio. Nunca el agua sobre el ácido: puede salpicar con violencia." }],
      },
    },
    {
      title: "Prepara la dilución",
      done: solved,
      tutor: {
        say: ["Prepara 500 mL de disolución de 10 g/L a partir de otra de 100 g/L."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "C₁ · V₁ = C₂ · V₂: 100 · V₁ = 10 · 500. Despeja V₁." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-23" title="Preparación y dilución de disoluciones" level="Física y Química · 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · cuatro pasos">Preparar una disolución</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Para 500 mL de sal a 20 g/L, la masa es m = 20 · 0,5 = 10 g. Se pesa en la balanza.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se disuelve en un vaso con algo de agua, se pasa al <strong>matraz aforado</strong> y se añade agua hasta la marca: se <strong>enrasa</strong>.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Pesar el soluto y enrasar en el matraz aforado">
                    <rect x={60} y={200} width={120} height={40} rx={6} fill="#fffef7" stroke={C.ink} />
                    <text x={120} y={226} textAnchor="middle" fontSize={15} fill={C.ink}>
                      10,0 g
                    </text>
                    <path d="M90,200 q30,-22 60,0 z" fill={`${C.secant}66`} stroke={C.secant} />
                    {beat >= 1 && (
                      <>
                        <Arrow x1={200} y1={190} x2={280} y2={190} color={C.muted} />
                        <Flask x={350} y={250} conc={20} label="500 mL" />
                        <text x={385} y={144} fontSize={12} fill={C.muted}>
                          marca de enrase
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
              <PageHeading eyebrow="Explicar · el soluto no cambia">Diluir</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="C_1 \cdot V_1 = C_2 \cdot V_2" />
                    <p>Soluto antes = soluto después.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>100 mL de 50 g/L diluidos hasta 250 mL:</p>
                    <Formula tex="C_2 = \dfrac{50 \cdot 100}{250} = 20\ \text{g/L}" />
                    <Note tone="blue">Se toma la concentrada con una pipeta y se enrasa en el matraz.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Una disolución concentrada y la misma diluida">
                    <Flask x={130} y={250} conc={50} label="50 g/L · 100 mL" />
                    {beat >= 1 && (
                      <>
                        <Arrow x1={190} y1={180} x2={270} y2={180} color={C.muted} label="+ agua" />
                        <Flask x={350} y={250} conc={20} label="20 g/L · 250 mL" />
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Prepara la dilución</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Tienes una disolución de 100 g/L. ¿Cuántos mililitros tienes que tomar con la pipeta para preparar 500 mL de una disolución de 10 g/L?</p>
                <p className="nb-caption">Arrastra el punto de la escala de la pipeta. El matraz se enrasa hasta 500 mL y su color muestra la concentración.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: volumen de disolución concentrada para preparar 10 gramos por litro">
                  <rect x={60} y={110} width={70} height={120} rx={8} fill={`${C.point}dd`} stroke={C.ink} />
                  <text x={95} y={250} textAnchor="middle" fontSize={13} fill={C.ink}>
                    100 g/L
                  </text>
                  <rect x={186} y={30} width={10} height={150} fill="#fffef7" stroke={C.ink} />
                  <rect x={186} y={180 - state.v1 * 1.5} width={10} height={state.v1 * 1.5} fill={`${C.point}dd`} />
                  <text x={210} y={60} fontSize={13} fill={C.ink}>
                    {`pipeta: ${state.v1} mL`}
                  </text>
                  <Arrow x1={210} y1={170} x2={290} y2={170} color={C.muted} />
                  <Flask x={360} y={240} conc={c} label={`500 mL · ${num(c)} g/L`} />
                  {solved && (
                    <text x={360} y={60} textAnchor="middle" fontSize={13} fill={C.tangent}>
                      + 450 mL de agua
                    </text>
                  )}
                  <Scale x0={110} y={295} width={240} min={10} max={100} step={10} value={state.v1} label="V₁" unit="mL" color={C.point} onChange={(v1) => setState((s) => (s.v1 === v1 ? s : { v1, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

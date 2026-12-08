"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";

/** Física y Química 3.º ESO · 10 Química y sociedad · 2. Seguridad y etiquetado de productos químicos. */

/** Reto: la etiqueta de la lejía dice 20 mL por litro de agua; preparar un cubo de 5 L. */
export const DOSE = 20;
export const BUCKET = 5;

type State = { ml: number; checked: boolean };
const INITIAL: State = { ml: 40, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.ml === "number" && Number.isInteger(s.ml / 20) && s.ml >= 0 && s.ml <= 200;
  return { ml: ok ? (s.ml as number) : 40, checked: s.checked === true };
};

/** mL de lejía por litro de agua. */
export const perLitre = (ml: number) => ml / BUCKET;

export function checkDose(ml: number) {
  const d = perLitre(ml);
  if (d === DOSE) return { ok: true, message: "Conseguido: 20 mL por litro · 5 L = 100 mL de lejía. Ni más ni menos de lo que dice la etiqueta." };
  if (d > DOSE) return { ok: false, message: `${ml} mL en 5 L son ${d} mL por litro: más de lo que indica la etiqueta. Gastas producto de más y la mezcla irrita más.` };
  return { ok: false, message: `${ml} mL en 5 L son ${d} mL por litro: menos de lo que indica la etiqueta, y no desinfecta bien.` };
}

/** Pictograma CLP: rombo de borde rojo con un símbolo sencillo dentro. */
function Pictogram({ x, y, symbol, size = 34 }: { x: number; y: number; symbol: "!" | "corrosivo" | "llama"; size?: number }) {
  return (
    <g>
      <path d={`M${x},${y - size} L${x + size},${y} L${x},${y + size} L${x - size},${y} z`} fill="#fffef7" stroke="#d0342c" strokeWidth={4} />
      {symbol === "!" && (
        <text x={x} y={y + 12} textAnchor="middle" fontSize={size} fontWeight={700} fill={C.ink}>
          !
        </text>
      )}
      {symbol === "corrosivo" && (
        <g stroke={C.ink} strokeWidth={2.4} fill="none">
          <path d={`M${x - 14},${y - 12} l6,10 M${x + 8},${y - 12} l6,10`} />
          <path d={`M${x - 16},${y + 10} h32`} />
        </g>
      )}
      {symbol === "llama" && <path d={`M${x},${y + 14} c-12,-4 -10,-18 0,-28 c2,10 12,12 8,22 c-2,4 -5,6 -8,6 z`} fill={C.ink} />}
    </g>
  );
}

export default function L47Etiquetado() {
  const [state, setState] = useNotebookState("fq3-47", INITIAL, validate);
  const result = state.checked ? checkDose(state.ml) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Leer la etiqueta",
      beats: 2,
      tutor: {
        say: ["Todo producto peligroso lleva una etiqueta con su nombre, sus pictogramas de peligro y cómo usarlo."],
        doubts: [{ id: "palabra", label: "¿«Peligro» o «Atención»?", message: "«Peligro» avisa de los riesgos más graves; «Atención», de los menos graves." }],
      },
    },
    {
      title: "Seguridad en casa",
      beats: 2,
      tutor: {
        say: ["Leer la etiqueta y seguirla es la primera norma de seguridad."],
        doubts: [{ id: "mezclar", label: "¿Por qué no se mezclan productos?", message: "La lejía con amoniaco o con un ácido desprende gases tóxicos, como el cloro." }],
      },
    },
    {
      title: "Prepara la dilución de la etiqueta",
      done: solved,
      tutor: {
        say: ["La etiqueta de la lejía dice: 20 mL por cada litro de agua. Prepara un cubo de 5 L."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Si un litro lleva 20 mL, cinco litros llevan cinco veces más." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-47" title="Seguridad y etiquetado de productos químicos" level="Física y Química · 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · pictogramas CLP">Leer la etiqueta</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La etiqueta lleva el nombre, el fabricante, los pictogramas de peligro, una palabra de advertencia y las instrucciones de uso.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En Europa, los pictogramas (sistema CLP) son rombos de borde rojo con un dibujo negro sobre fondo blanco.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Pictogramas de peligro">
                    <Pictogram x={120} y={140} symbol="corrosivo" />
                    <text x={120} y={200} textAnchor="middle" fontSize={12} fill={C.ink}>
                      corrosivo
                    </text>
                    {beat >= 1 && (
                      <>
                        <Pictogram x={240} y={140} symbol="llama" />
                        <text x={240} y={200} textAnchor="middle" fontSize={12} fill={C.ink}>
                          inflamable
                        </text>
                        <Pictogram x={360} y={140} symbol="!" />
                        <text x={360} y={200} textAnchor="middle" fontSize={12} fill={C.ink}>
                          irritante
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
              <PageHeading eyebrow="Explicar · normas sencillas">Seguridad en casa</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>No mezcles productos de limpieza. Usa guantes y gafas con los corrosivos, y ventila.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Guarda cada producto en su envase original, cerrado y lejos de los niños; nunca en una botella de agua.</p>
                    <Note tone="green">Pilas, disolventes, aceites y medicamentos van al punto limpio o a la farmacia.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="No mezclar lejía y amoniaco">
                    <rect x={80} y={100} width={70} height={120} rx={10} fill={`${C.curve}22`} stroke={C.ink} />
                    <text x={115} y={240} textAnchor="middle" fontSize={12} fill={C.ink}>
                      lejía
                    </text>
                    <rect x={330} y={100} width={70} height={120} rx={10} fill={`${C.tangent}22`} stroke={C.ink} />
                    <text x={365} y={240} textAnchor="middle" fontSize={12} fill={C.ink}>
                      amoniaco
                    </text>
                    <text x={240} y={170} textAnchor="middle" fontSize={40} fill="#d0342c">
                      ✕
                    </text>
                    {beat >= 1 && (
                      <text x={240} y={290} textAnchor="middle" fontSize={13} fill={C.ink}>
                        cada producto en su envase original
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Prepara la dilución de la etiqueta</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">La etiqueta de la lejía dice: «Diluir 20 mL por cada litro de agua». ¿Cuánta lejía echas en un cubo de 5 L?</p>
                <p className="nb-caption">Arrastra el punto de la escala del vaso medidor.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: lejía para un cubo de 5 litros">
                  <rect x={40} y={40} width={150} height={90} rx={6} fill="#fffef7" stroke={C.ink} />
                  <Pictogram x={80} y={85} symbol="corrosivo" size={24} />
                  <text x={112} y={78} fontSize={11} fill={C.ink}>
                    LEJÍA
                  </text>
                  <text x={112} y={94} fontSize={10} fill={C.ink}>
                    20 mL por
                  </text>
                  <text x={112} y={107} fontSize={10} fill={C.ink}>
                    litro de agua
                  </text>
                  <path d="M250,110 v120 h50 v-120" fill="none" stroke={C.ink} strokeWidth={1.6} />
                  <rect x={251} y={230 - (state.ml / 200) * 118} width={48} height={(state.ml / 200) * 118} fill={`${C.secant}77`} />
                  <text x={275} y={250} textAnchor="middle" fontSize={12} fill={C.ink}>
                    {`${state.ml} mL`}
                  </text>
                  <path d="M340,120 l10,110 h70 l10,-110 z" fill={`${C.curve}22`} stroke={C.ink} strokeWidth={1.6} />
                  <text x={385} y={180} textAnchor="middle" fontSize={13} fill={C.curve}>
                    5 L
                  </text>
                  <text x={385} y={250} textAnchor="middle" fontSize={12} fill={solved ? C.tangent : C.ink}>
                    {`${perLitre(state.ml)} mL/L`}
                  </text>
                  <Scale x0={110} y={295} width={240} min={0} max={200} step={20} value={state.ml} label="lejía" unit="mL" color={C.secant} onChange={(ml) => setState((s) => (s.ml === ml ? s : { ml, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

"use client";

import { Dispenser } from "./sociedad";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";

/** Física y Química 3.º ESO · 10 Química y sociedad · 2. Seguridad y etiquetado de productos químicos. */

/** Reto: la etiqueta ficticia dice 20 mL por litro de agua; preparar un cubo de 5 L. */
export const DOSE = 20;
export const BUCKET = 5;

type State = { ml: number; checked: boolean };
const INITIAL: State = { ml: 40, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.ml === "number" && Number.isInteger(s.ml / 20) && s.ml >= 0 && s.ml <= 200;
  return { ml: ok ? (s.ml as number) : 40, checked: s.checked === true };
};

/** mL de concentrado por litro de agua. */
export const perLitre = (ml: number) => ml / BUCKET;

export function checkDose(ml: number) {
  const d = perLitre(ml);
  if (d === DOSE) return { ok: true, message: "Conseguido: 20 mL por litro · 5 L = 100 mL de concentrado. Ni más ni menos de lo que dice la etiqueta." };
  if (d > DOSE) return { ok: false, message: `${ml} mL en 5 L son ${d} mL por litro: más de lo que indica la etiqueta. Retira una dosis y vuelve a comparar.` };
  return { ok: false, message: `${ml} mL en 5 L son ${d} mL por litro: menos de lo que indica la etiqueta. Añade otra dosis y compara.` };
}

/** Pictograma CLP: rombo de borde rojo con un símbolo sencillo dentro. */
function Pictogram({ x, y, symbol, size = 34 }: { x: number; y: number; symbol: "!" | "corrosivo" | "llama"; size?: number }) {
  return (
    <g>
      <path d={`M${x},${y - size} L${x + size},${y} L${x},${y + size} L${x - size},${y} z`} fill="#fffef7" stroke="#d0342c" strokeWidth={4} strokeLinejoin="round" />
      <g transform={`translate(${x} ${y}) scale(${size / 34})`} fill="#12191e">
        {symbol === "!" && <path d="M-4-19H4L2 6H-2ZM-4 14a4 4 0 1 0 8 0a4 4 0 1 0-8 0" />}
        {symbol === "corrosivo" && <>
          {[-9,9].map(dx=><g key={dx} transform={`translate(${dx} -4)`}>
            <path d="M6-9L-6-3Q-9 2-3 2L8-5" fill="none" stroke="#12191e" strokeWidth={2}/>
            <path d="M7-3Q3 4 7 4Q11 4 7-3" />
          </g>)}
          <path d="M-19 6H-4V11H-14ZM0 12L9 5H18L13 10H8L4 16Z" />
        </>}
        {symbol === "llama" && <path d="M-13 12Q-20 1-8-9Q-10-2-6 0Q1-8-2-22Q9-14 8-3L12-8Q21 9 8 13Q11 6 3 0Q4 6-4 13ZM-13 16H13V19H-13Z" />}
      </g>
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
        doubts: [{ id: "mezclar", label: "¿Por qué no se mezclan productos?", message: "La lejía con amoniaco o con un ácido desprende gases tóxicos." }],
      },
    },
    {
      title: "Prepara la dilución de la etiqueta",
      done: solved,
      tutor: {
        say: ["La etiqueta ficticia dice: 20 mL por cada litro de agua. Mide la cantidad para 5 L de agua en el simulador."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Si un litro lleva 20 mL, cinco litros llevan cinco veces más." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-47" title="Seguridad y etiquetado de productos químicos" level="Física y Química; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; pictogramas CLP">Leer la etiqueta</PageHeading>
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
                    <rect x={28} y={32} width={424} height={248} rx={12} fill="#fffef7" stroke={C.ink} strokeWidth={1.6} />
                    <rect x={28} y={32} width={424} height={36} rx={12} fill="#d0342c1c" />
                    <text x={240} y={55} textAnchor="middle" fontSize={13} fontWeight={700} fill="#d0342c">
                      ETIQUETA CLP · ADVERTENCIA: PELIGRO / ATENCIÓN
                    </text>

                    <Pictogram x={112} y={142} symbol="corrosivo" />
                    <text x={112} y={204} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.ink}>
                      corrosivo
                    </text>
                    <text x={112} y={222} textAnchor="middle" fontSize={11} fill={C.muted}>
                      daña piel y metal
                    </text>

                    <g opacity={beat >= 1 ? 1 : 0.15}>
                      <Pictogram x={240} y={142} symbol="llama" />
                      <text x={240} y={204} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.ink}>
                        inflamable
                      </text>
                      <text x={240} y={222} textAnchor="middle" fontSize={11} fill={C.muted}>
                        arde rápido
                      </text>

                      <Pictogram x={368} y={142} symbol="!" />
                      <text x={368} y={204} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.ink}>
                        irritante
                      </text>
                      <text x={368} y={222} textAnchor="middle" fontSize={11} fill={C.muted}>
                        irrita ojos o piel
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
              <PageHeading eyebrow="Explicar; normas sencillas">Seguridad en casa</PageHeading>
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
                    {/* Botella lejía */}
                    <rect x={92} y={64} width={26} height={14} rx={3} fill={C.muted} stroke={C.ink} strokeWidth={1.3} />
                    <path d="M92,78 L72,96 V206 q0,8 8,8 H130 q8,0 8,-8 V96 L118,78 Z" fill={`${C.curve}22`} stroke={C.ink} strokeWidth={1.6} strokeLinejoin="round" />
                    <rect x={80} y={126} width={50} height={34} rx={4} fill="#fffef7" stroke={C.ink} strokeWidth={1} />
                    <text x={105} y={147} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.ink}>
                      lejía
                    </text>

                    {/* Botella amoniaco */}
                    <rect x={362} y={64} width={26} height={14} rx={3} fill={C.muted} stroke={C.ink} strokeWidth={1.3} />
                    <path d="M362,78 L342,96 V206 q0,8 8,8 H400 q8,0 8,-8 V96 L388,78 Z" fill={`${C.tangent}22`} stroke={C.ink} strokeWidth={1.6} strokeLinejoin="round" />
                    <rect x={350} y={126} width={50} height={34} rx={4} fill="#fffef7" stroke={C.ink} strokeWidth={1} />
                    <text x={375} y={147} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.ink}>
                      amoniaco
                    </text>

                    {/* Prohibido mezclar */}
                    <circle cx={240} cy={144} r={30} fill="#fffef7" stroke="#d0342c" strokeWidth={3} />
                    <text x={240} y={156} textAnchor="middle" fontSize={34} fontWeight={700} fill="#d0342c">
                      ✕
                    </text>
                    <text x={240} y={196} textAnchor="middle" fontSize={12} fontWeight={700} fill="#d0342c">
                      NO MEZCLAR · gas tóxico
                    </text>

                    <g opacity={beat >= 1 ? 1 : 0.15}>
                      <rect x={44} y={248} width={392} height={34} rx={10} fill={`${C.tangent}14`} stroke={C.tangent} strokeWidth={1.2} />
                      <text x={240} y={269} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.tangent}>
                        Cada producto en su envase original · guantes y ventilación
                      </text>
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Prepara la dilución de la etiqueta</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">La etiqueta ficticia dice: «Diluir 20 mL por cada litro de agua». ¿Cuánto concentrado necesitas para 5 L de agua?</p>
                <p className="nb-caption">Pulsa el dosificador para llenar el vaso. Si te pasas, retira una dosis.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: dosificador virtual para 5 litros" data-notebook-interactive>
                  <Dispenser  value={state.ml} change={(ml) => setState((s) => s.ml === ml ? s : { ml, checked: false })} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

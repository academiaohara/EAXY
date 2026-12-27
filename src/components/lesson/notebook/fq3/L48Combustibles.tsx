"use client";

import { Railway, Vehicle, Tree } from "./sociedad";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { hsub } from "../svg-sub";

/** Física y Química 3.º ESO · 10 Química y sociedad · 3. Combustibles y contaminación atmosférica. */

/** Emisiones por viajero y kilómetro (g de CO₂). Reto: viajar en tren en vez de en coche y evitar 36 kg de CO₂. */
export const CAR = 120;
export const TRAIN = 30;
export const TARGET_KG = 36;

type State = { km: number; checked: boolean };
const INITIAL: State = { km: 200, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.km === "number" && Number.isInteger(s.km / 50) && s.km >= 50 && s.km <= 600;
  return { km: ok ? (s.km as number) : 200, checked: s.checked === true };
};

/** kg de CO₂ de un viaje de `km` kilómetros a `g` gramos por kilómetro. */
export const emissions = (km: number, g: number) => (km * g) / 1000;
export const avoided = (km: number) => emissions(km, CAR) - emissions(km, TRAIN);

export function checkTrip(km: number) {
  const a = avoided(km);
  if (Math.abs(a - TARGET_KG) < 1e-9) return { ok: true, message: "Conseguido: cada kilómetro en tren evita 120 − 30 = 90 g de CO₂, y 400 · 90 = 36 000 g = 36 kg." };
  return { ok: false, message: `En ${km} km se evitan ${km} · 90 = ${km * 90} g = ${num(a)} kg de CO₂; tienen que ser 36 kg.` };
}

export default function L48Combustibles() {
  const [state, setState] = useNotebookState("fq3-48", INITIAL, validate);
  const result = state.checked ? checkTrip(state.km) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Combustibles",
      beats: 2,
      tutor: {
        say: ["Un combustible reacciona con el oxígeno y desprende energía en forma de calor y luz."],
        doubts: [{ id: "hidrogeno", label: "¿Y el hidrógeno?", message: "Al arder solo produce agua, pero hay que fabricarlo, y eso también gasta energía." }],
      },
    },
    {
      title: "Contaminantes del aire",
      beats: 2,
      tutor: {
        say: ["La combustión emite CO₂ y, según el combustible y cómo se queme, otros gases contaminantes."],
        doubts: [{ id: "co", label: "¿Por qué es peligroso el CO?", message: "Se forma cuando falta oxígeno. Es tóxico e incoloro: por eso hay que ventilar estufas y calderas." }],
      },
    },
    {
      title: "Ve en tren",
      done: solved,
      tutor: {
        say: ["En coche se emiten unos 120 g de CO₂ por km y viajero; en tren, unos 30 g. ¿Qué viaje en tren evita 36 kg de CO₂?"],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Cada kilómetro en tren ahorra 90 g. ¿Cuántos kilómetros hacen 36 000 g?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-48" title="Combustibles y contaminación atmosférica" level="Física y Química; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; fósiles y alternativas">Combustibles</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Fósiles</strong>: carbón, petróleo y gas natural. Se formaron en millones de años, no son renovables y al quemarse emiten CO₂.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Biocombustibles</strong> y biomasa proceden de materia orgánica reciente; su balance de CO₂ puede ser menor.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Combustibles fósiles y biocombustibles">
                    {/* Tarjeta Fósiles */}
                    <rect x={22} y={22} width={436} height={126} rx={12} fill="#fffef7" stroke={C.ink} strokeWidth={1.3} />
                    <text x={240} y={48} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.ink}>
                      {hsub("Fósiles · no renovables · emiten CO₂")}
                    </text>
                    <g pointerEvents="none">
                      <g transform="translate(52 96)" stroke={C.ink} strokeWidth={1.6}>
                        <path d="M12-6Q20-7 19 9C19 20 29 18 27 6L23-14 17-21" fill="none" strokeWidth={3} />
                        <rect x={-15} y={-24} width={30} height={48} rx={4} fill="#f3a55d"/>
                        <rect x={-10} y={-18} width={20} height={14} rx={2} fill="white"/>
                        <path d="M0 1Q-12 16 0 17Q12 16 0 1" fill={C.ink} />
                        <path d="M-19 24H19" strokeWidth={4} />
                      </g>
                    </g>
                    {["carbón", "petróleo", "gas natural"].map((f, i) => (
                      <g key={f}>
                        <rect x={96 + i * 116} y={76} width={104} height={42} rx={9} fill={`${C.ink}14`} stroke={C.ink} strokeWidth={1.3} />
                        <text x={148 + i * 116} y={102} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink}>
                          {f}
                        </text>
                      </g>
                    ))}

                    {/* Tarjeta Biocombustibles */}
                    <g opacity={beat >= 1 ? 1 : 0.15}>
                      <rect x={22} y={168} width={436} height={126} rx={12} fill="#fffef7" stroke={C.tangent} strokeWidth={1.3} />
                      <text x={240} y={194} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.tangent}>
                        Biocombustibles y biomasa · origen orgánico
                      </text>
                      <g pointerEvents="none">
                        <Tree x={56} y={242} />
                      </g>
                      {["biodiésel", "bioetanol", "biomasa"].map((f, i) => (
                        <g key={f}>
                          <rect x={96 + i * 116} y={222} width={104} height={42} rx={9} fill={`${C.tangent}18`} stroke={C.tangent} strokeWidth={1.3} />
                          <text x={148 + i * 116} y={248} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink}>
                            {f}
                          </text>
                        </g>
                      ))}
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; CO, NOₓ, SO₂ y partículas">Contaminantes del aire</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Además de CO₂, la combustión puede emitir CO (si falta oxígeno), óxidos de nitrógeno, dióxido de azufre y partículas.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El SO₂ y los NOₓ forman ácidos con el agua del aire: la <strong>lluvia ácida</strong>, que acidifica lagos y corroe la piedra caliza.</p>
                    <Note tone="green">Filtros en las chimeneas, combustibles sin azufre y catalizadores en los coches la reducen.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tubo de escape con sus gases">
                    <g pointerEvents="none">
                      <g transform="translate(101 155) scale(-1.12 1.12)"><Vehicle /></g>
                    </g>
                    <rect x={44} y={172} width={116} height={22} rx={4} fill={`${C.muted}55`} stroke={C.ink} strokeWidth={1.4} />
                    {[
                      { g: "CO₂", x: 196, y: 156, col: C.ink, minBeat: 0 },
                      { g: "CO", x: 248, y: 186, col: C.derivative, minBeat: 0 },
                      { g: "NOₓ", x: 294, y: 146, col: C.derivative, minBeat: 1 },
                      { g: "SO₂", x: 332, y: 184, col: C.derivative, minBeat: 1 },
                    ].map((item) => (
                      <g key={item.g} opacity={beat >= item.minBeat ? 1 : 0.15}>
                        <circle cx={item.x} cy={item.y} r={20} fill="#fffef7" stroke={item.col} strokeWidth={1.2} />
                        <text x={item.x} y={item.y + 5} textAnchor="middle" fontSize={13} fontWeight={700} fill={item.col}>
                          {hsub(item.g)}
                        </text>
                      </g>
                    ))}

                    <g opacity={beat >= 1 ? 1 : 0.15}>
                      <path d="M360,72 q0,-16 16,-16 q8,-14 24,-12 q16,-2 22,12 q14,0 14,16 z" fill={`${C.muted}44`} stroke={C.ink} strokeWidth={1.3} />
                      {[378, 398, 418].map((rx) => (
                        <line key={rx} x1={rx} y1={84} x2={rx - 6} y2={114} stroke={C.derivative} strokeWidth={1.6} strokeDasharray="4 3" />
                      ))}
                      <text x={398} y={132} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.derivative}>
                        lluvia ácida
                      </text>
                      <g pointerEvents="none">
                        <Tree x={408} y={244} />
                      </g>
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Ve en tren</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">En coche se emiten unos 120 g de CO₂ por kilómetro y viajero; en tren, unos 30 g. ¿Qué distancia tiene que tener un viaje para que hacerlo en tren evite 36 kg de CO₂?</p>
                <p className="nb-caption">Elige la estación de destino. Compara las emisiones por viajero para el mismo trayecto.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: distancia en tren que evita 36 kilos de CO₂" data-notebook-interactive>
                  <Railway car={emissions(state.km, CAR)} train={emissions(state.km, TRAIN)} value={state.km} change={(km) => setState((s) => s.km === km ? s : { km, checked: false })} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { hsub } from "../svg-sub";
import { Scales, Watch, Balance, Ruler } from "./laboratorio";

/** Física y Química 4.º ESO · 01 La actividad científica · 2. Error e incertidumbre de una medida. */

/** Reto: una balanza mal calibrada marca 52,0 g con una pesa patrón de 50,0 g. Ajustar el cero. */
export const STANDARD = 50;
export const RAW = 52;

/** El ajuste se guarda en medios gramos (−8 a 8) para no arrastrar decimales. */
type State = { loaded: boolean; adj2: number; checked: boolean };
const INITIAL: State = { loaded: true, adj2: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.adj2 === "number" && Number.isInteger(s.adj2) && s.adj2 >= -8 && s.adj2 <= 8;
  return { loaded: s.loaded !== false, adj2: ok ? (s.adj2 as number) : 0, checked: s.checked === true };
};

/** Lectura de la balanza con el ajuste del cero (g). */
export const reading = (adj2: number) => RAW + adj2 / 2;
/** Errores absoluto (g) y relativo (%) respecto de la pesa patrón. */
export const absoluteError = (measured: number, truth = STANDARD) => Math.abs(measured - truth);
export const relativeError = (measured: number, truth = STANDARD) => (absoluteError(measured, truth) / truth) * 100;

/** Media de una lista de medidas. */
export const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;

const signed = (v: number) => (v > 0 ? `+${num(v)}` : v < 0 ? `−${num(-v)}` : "0");

export function checkCalibration(adj2: number) {
  const r = reading(adj2);
  const E = absoluteError(r);
  if (E === 0) return { ok: true, message: "Conseguido: con el cero bajado 2 g, la pesa de 50,0 g marca 50,0 g. Era un error sistemático: siempre 2 g de más, y se corrige calibrando." };
  return { ok: false, message: `Con el ajuste en ${signed(adj2 / 2)} g la balanza marca ${num(r)} g: error absoluto ${num(E)} g y relativo ${num(relativeError(r))} %. Tiene que marcar 50,0 g.` };
}

export default function L02Error() {
  const [state, setState] = useNotebookState("fq4-02", INITIAL, validate);
  const result = !state.checked ? null : state.loaded ? checkCalibration(state.adj2)
    : { ok: false, message: "Vuelve a colocar la pesa patrón para comprobar la lectura con 50,0 g." };
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Toda medida tiene error",
      beats: 2,
      tutor: {
        say: ["Ninguna medida es exacta: siempre hay una diferencia con el valor verdadero."],
        doubts: [{ id: "sensibilidad", label: "¿Qué es la sensibilidad?", message: "La menor división que distingue el instrumento. Fija la incertidumbre mínima de cualquier medida que hagas con él." }],
      },
    },
    {
      title: "Errores absoluto y relativo",
      beats: 3,
      tutor: {
        say: ["El error absoluto tiene las unidades de la medida; el relativo compara ese error con el valor verdadero."],
        doubts: [{ id: "cifras", label: "¿Cuántas cifras doy?", message: "La incertidumbre con 1 o 2 cifras significativas, y el resultado redondeado a esa misma posición: 9,8 ± 0,1 s." }],
      },
    },
    {
      title: "Calibra la balanza",
      done: solved,
      tutor: {
        say: ["Una pesa patrón de 50,0 g marca 52,0 g en la balanza. Ajusta el cero para corregir el error."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Es un error sistemático: siempre marca lo mismo de más. Mueve el cero justo esa cantidad en sentido contrario." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-02" title="Error e incertidumbre de una medida" level="Física y Química; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; sistemáticos y aleatorios">Toda medida tiene error</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Error sistemático</strong>: se repite siempre en el mismo sentido, como un instrumento mal calibrado. Se corrige.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Error aleatorio</strong>: cambia de una medida a otra, como el pulso al cronometrar. Se reduce repitiendo y haciendo la media.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Medidas desplazadas y medidas dispersas">
                    <rect x={16} y={12} width={448} height={138} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.3} />
                    <rect x={28} y={22} width={286} height={20} rx={10} fill={`${C.derivative}1c`} stroke={`${C.derivative}60`} />
                    <text x={171} y={36} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.derivative}>
                      ERROR SISTEMÁTICO · siempre en el mismo sentido
                    </text>

                    <Scales x={56} y={92} w={52} h={52} />

                    <circle cx={128} cy={92} r={25} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.2} />
                    <circle cx={128} cy={92} r={16} fill="none" stroke={C.muted} strokeOpacity={0.35} />
                    <circle cx={128} cy={92} r={7} fill={`${C.tangent}22`} stroke={C.tangent} strokeWidth={1.2} />
                    {[
                      [141, 82],
                      [145, 86],
                      [142, 91],
                      [147, 84],
                    ].map(([px, py]) => (
                      <circle key={`${px}-${py}`} cx={px} cy={py} r={3} fill={C.derivative} stroke="#fffef7" strokeWidth={0.8} />
                    ))}

                    <line x1={178} x2={442} y1={96} y2={96} stroke={C.ink} strokeWidth={1.3} />
                    <line x1={264} x2={264} y1={72} y2={116} stroke={C.tangent} strokeWidth={2.2} />
                    <text x={264} y={64} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={C.tangent}>
                      valor real
                    </text>
                    <line x1={268} x2={342} y1={79} y2={79} stroke={C.derivative} strokeWidth={1.5} />
                    <polygon points="346,79 339,75.5 339,82.5" fill={C.derivative} />
                    <text x={306} y={73} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={C.derivative}>
                      sesgo fijo
                    </text>
                    {[334, 341, 348, 355].map((x) => (
                      <circle key={x} cx={x} cy={96} r={4.5} fill={C.derivative} stroke="#fffef7" strokeWidth={1} />
                    ))}
                    <text x={310} y={136} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.derivative}>
                      todas desplazadas · se corrige calibrando
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={16} y={162} width={448} height={144} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.3} />
                        <rect x={28} y={172} width={296} height={20} rx={10} fill={`${C.curve}1c`} stroke={`${C.curve}60`} />
                        <text x={176} y={186} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.curve}>
                          ERROR ALEATORIO · cambia al azar en cada intento
                        </text>

                        <Watch x={56} y={246} w={48} h={48} />

                        <circle cx={128} cy={246} r={25} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.2} />
                        <circle cx={128} cy={246} r={16} fill="none" stroke={C.muted} strokeOpacity={0.35} />
                        <circle cx={128} cy={246} r={7} fill={`${C.tangent}22`} stroke={C.tangent} strokeWidth={1.2} />
                        {[
                          [115, 238],
                          [136, 235],
                          [123, 256],
                          [140, 252],
                          [130, 243],
                        ].map(([px, py]) => (
                          <circle key={`${px}-${py}`} cx={px} cy={py} r={3} fill={C.curve} stroke="#fffef7" strokeWidth={0.8} />
                        ))}

                        <line x1={178} x2={442} y1={248} y2={248} stroke={C.ink} strokeWidth={1.3} />
                        <line x1={310} x2={310} y1={222} y2={268} stroke={C.tangent} strokeWidth={2.2} />
                        <line x1={254} x2={358} y1={224} y2={224} stroke={C.curve} strokeWidth={1.3} strokeDasharray="3 3" />
                        <line x1={254} x2={254} y1={220} y2={228} stroke={C.curve} strokeWidth={1.3} />
                        <line x1={358} x2={358} y1={220} y2={228} stroke={C.curve} strokeWidth={1.3} />
                        <text x={306} y={217} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={C.curve}>
                          dispersión alrededor
                        </text>
                        {[254, 286, 306, 326, 358].map((x) => (
                          <circle key={x} cx={x} cy={248} r={4.5} fill={C.curve} stroke="#fffef7" strokeWidth={1} />
                        ))}
                        <text x={310} y={291} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.curve}>
                          dispersas · se reduce repitiendo y promediando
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
              <PageHeading eyebrow="Explicar; cuánto nos equivocamos">Errores absoluto y relativo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="E = |x - x_{\text{verdadero}}| \qquad E_r = \dfrac{E}{x_{\text{verdadero}}} \cdot 100\ \%" />
                    <p>Medir 49 cm algo que mide 50 cm: E = 1 cm, Eᵣ = 2 %.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con varias medidas se da la media: 9,6 s, 9,8 s y 10,0 s dan x̄ = 9,8 s.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>La incertidumbre de la media baja al repetir: se divide entre √n.</p>
                    <Note tone="blue">Se escribe x = x̄ ± incertidumbre: t = 9,8 ± 0,1 s.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tres medidas de tiempo y su media">
                    <rect x={16} y={12} width={448} height={86} rx={11} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.3} />
                    <Ruler x={54} y={55} w={54} h={40} />

                    <text x={102} y={32} fontSize={10.5} fontWeight={600} fill={C.tangent}>
                      real: 50 cm
                    </text>
                    <rect x={102} y={37} width={192} height={11} rx={3} fill={`${C.tangent}40`} stroke={C.tangent} strokeWidth={1.2} />
                    <rect x={102} y={58} width={174} height={11} rx={3} fill={`${C.curve}40`} stroke={C.curve} strokeWidth={1.2} />
                    <text x={102} y={84} fontSize={10.5} fontWeight={600} fill={C.curve}>
                      medida: 49 cm
                    </text>
                    <rect x={276} y={58} width={18} height={11} rx={2} fill={`${C.derivative}35`} stroke={C.derivative} strokeDasharray="2 2" />
                    <text x={285} y={84} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.derivative}>
                      1 cm
                    </text>

                    <rect x={318} y={22} width={132} height={28} rx={8} fill="#faf6ec" stroke="#d9d0be" />
                    <text x={384} y={40} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.derivative}>
                      E = 1 cm
                    </text>
                    <rect x={318} y={56} width={132} height={28} rx={8} fill="#faf6ec" stroke="#d9d0be" />
                    <text x={384} y={74} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.ink}>
                      {hsub("Eᵣ = 2 %")}
                    </text>

                    <rect x={16} y={108} width={448} height={198} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.3} />
                    <text x={32} y={132} fontSize={12} fontWeight={700} fill={C.ink}>
                      Medidas repetidas de tiempo
                    </text>
                    <Watch x={426} y={142} w={40} h={40} />

                    {beat >= 2 && (
                      <g>
                        <rect x={184} y={184} width={112} height={42} rx={6} fill={`${C.tangent}1f`} stroke={C.tangent} strokeOpacity={0.5} strokeDasharray="4 3" />
                        <text x={184} y={177} textAnchor="middle" fontSize={10} fontWeight={600} fill={C.tangent}>
                          −0,1 s
                        </text>
                        <text x={296} y={177} textAnchor="middle" fontSize={10} fontWeight={600} fill={C.tangent}>
                          +0,1 s
                        </text>
                        <rect x={156} y={266} width={168} height={26} rx={8} fill={`${C.tangent}20`} stroke={`${C.tangent}70`} />
                        <text x={240} y={283} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.tangent}>
                          t = 9,8 ± 0,1 s
                        </text>
                      </g>
                    )}

                    <line x1={62} x2={418} y1={214} y2={214} stroke={C.ink} strokeWidth={1.4} />
                    {[9.5, 9.6, 9.7, 9.8, 9.9, 10.0, 10.1].map((t) => {
                      const tx = Math.round(240 + (t - 9.8) * 560);
                      return <line key={t} x1={tx} x2={tx} y1={209} y2={219} stroke={C.muted} strokeWidth={1.2} />;
                    })}

                    {beat >= 1 && (
                      <g>
                        <line x1={240} x2={240} y1={164} y2={214} stroke={C.tangent} strokeWidth={2.6} />
                        <rect x={196} y={140} width={88} height={24} rx={8} fill={`${C.tangent}22`} stroke={C.tangent} />
                        <text x={240} y={156} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.tangent}>
                          {`x̄ = ${num(mean([9.6, 9.8, 10]))} s`}
                        </text>
                      </g>
                    )}

                    {[
                      [9.6, "t₁"],
                      [9.8, "t₂"],
                      [10, "t₃"],
                    ].map(([t, lbl]) => {
                      const cx = Math.round(240 + ((t as number) - 9.8) * 560);
                      return (
                        <g key={lbl}>
                          <circle cx={cx} cy={214} r={6} fill={C.curve} stroke="#fffef7" strokeWidth={1.8} />
                          <text x={cx} y={201} textAnchor="middle" fontSize={11} fontWeight={700} fill={C.curve}>
                            {hsub(lbl as string)}
                          </text>
                          <text x={cx} y={244} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                            {`${num(t as number)} s`}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Calibra la balanza</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Pones en la balanza una pesa patrón de 50,0 g y marca 52,0 g. Ajusta el cero para que mida bien.</p>
                <p className="nb-caption">Retira la pesa para observar el error en vacío. Pulsa − o + en la ruleta para ajustar de 0,5 en 0,5 g. Vuelve a colocar la pesa y comprueba la lectura.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" data-notebook-interactive aria-label="Reto: ajustar el cero de una balanza">
                  <Balance adj2={state.adj2} loaded={state.loaded} update={(adj2, loaded) => setState({ adj2, loaded, checked: false })} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

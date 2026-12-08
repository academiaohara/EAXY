"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";

/** Física y Química 4.º ESO · 01 La actividad científica · 2. Error e incertidumbre de una medida. */

/** Reto: una balanza mal calibrada marca 52,0 g con una pesa patrón de 50,0 g. Ajustar el cero. */
export const STANDARD = 50;
export const RAW = 52;

/** El ajuste se guarda en medios gramos (−8 a 8) para no arrastrar decimales. */
type State = { adj2: number; checked: boolean };
const INITIAL: State = { adj2: 2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.adj2 === "number" && Number.isInteger(s.adj2) && s.adj2 >= -8 && s.adj2 <= 8;
  return { adj2: ok ? (s.adj2 as number) : 2, checked: s.checked === true };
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

/** Balanza digital con la lectura en pantalla y una pesa encima. */
function Balance({ value, ok }: { value: number; ok?: boolean }) {
  return (
    <g>
      <rect x={120} y={150} width={240} height={90} rx={12} fill={`${C.muted}22`} stroke={C.ink} strokeWidth={1.6} />
      <rect x={150} y={70} width={180} height={14} rx={4} fill={`${C.muted}55`} stroke={C.ink} />
      <line x1={240} x2={240} y1={84} y2={150} stroke={C.ink} strokeWidth={4} />
      <path d="M215,70 v-30 h50 v30 z" fill={`${C.secant}66`} stroke={C.ink} />
      <text x={240} y={60} textAnchor="middle" fontSize={11} fill={C.ink}>
        50,0 g
      </text>
      <rect x={180} y={175} width={120} height={40} rx={4} fill="#1d2a22" />
      <text x={240} y={203} textAnchor="middle" fontSize={22} fontFamily="monospace" fill={ok ? "#7cf29a" : "#e9f5b0"}>
        {`${value.toFixed(1).replace(".", ",")} g`}
      </text>
    </g>
  );
}

export default function L02Error() {
  const [state, setState] = useNotebookState("fq4-02", INITIAL, validate);
  const result = state.checked ? checkCalibration(state.adj2) : null;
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
    <Notebook lessonId="fq4-02" title="Error e incertidumbre de una medida" level="Física y Química · 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · sistemáticos y aleatorios">Toda medida tiene error</PageHeading>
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
                    <line x1={60} x2={420} y1={110} y2={110} stroke={C.ink} />
                    <line x1={240} x2={240} y1={90} y2={130} stroke={C.tangent} strokeWidth={2} />
                    <text x={240} y={80} textAnchor="middle" fontSize={11} fill={C.tangent}>
                      valor verdadero
                    </text>
                    {[300, 304, 308, 312].map((x) => (
                      <circle key={x} cx={x} cy={110} r={5} fill={C.derivative} />
                    ))}
                    <text x={306} y={150} textAnchor="middle" fontSize={12} fill={C.derivative}>
                      sistemático: todas desplazadas
                    </text>
                    {beat >= 1 && (
                      <g>
                        <line x1={60} x2={420} y1={230} y2={230} stroke={C.ink} />
                        <line x1={240} x2={240} y1={210} y2={250} stroke={C.tangent} strokeWidth={2} />
                        {[190, 222, 251, 270, 236].map((x) => (
                          <circle key={x} cx={x} cy={230} r={5} fill={C.curve} />
                        ))}
                        <text x={240} y={275} textAnchor="middle" fontSize={12} fill={C.curve}>
                          aleatorio: dispersas alrededor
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
              <PageHeading eyebrow="Explicar · cuánto nos equivocamos">Errores absoluto y relativo</PageHeading>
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
                    <line x1={60} x2={420} y1={170} y2={170} stroke={C.ink} />
                    {[9.6, 9.8, 10].map((t) => (
                      <g key={t}>
                        <circle cx={240 + (t - 9.8) * 600} cy={170} r={6} fill={C.curve} />
                        <text x={240 + (t - 9.8) * 600} y={195} textAnchor="middle" fontSize={12} fill={C.ink}>
                          {num(t)}
                        </text>
                      </g>
                    ))}
                    {beat >= 1 && <line x1={240} x2={240} y1={130} y2={170} stroke={C.tangent} strokeWidth={3} />}
                    {beat >= 1 && (
                      <text x={240} y={120} textAnchor="middle" fontSize={13} fill={C.tangent}>
                        {`x̄ = ${num(mean([9.6, 9.8, 10]))} s`}
                      </text>
                    )}
                    {beat >= 2 && <rect x={180} y={160} width={120} height={20} fill={`${C.tangent}22`} />}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Calibra la balanza</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Pones en la balanza una pesa patrón de 50,0 g y marca 52,0 g. Ajusta el cero para que mida bien.</p>
                <p className="nb-caption">Arrastra el punto de la escala de ajuste del cero.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: ajustar el cero de una balanza">
                  <Balance value={reading(state.adj2)} ok={solved} />
                  <Scale
                    x0={130}
                    y={285}
                    width={220}
                    min={-4}
                    max={4}
                    step={0.5}
                    value={state.adj2 / 2}
                    label="cero"
                    unit="g"
                    color={C.ink}
                    onChange={(v) => {
                      const adj2 = Math.round(v * 2);
                      setState((s) => (s.adj2 === adj2 ? s : { adj2, checked: false }));
                    }}
                  />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

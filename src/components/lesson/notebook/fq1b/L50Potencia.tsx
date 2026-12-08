"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { plainRelation } from "../format";

/** Física y Química 1.º Bachillerato · 11 Trabajo, energía y potencia · 5. Potencia y rendimiento. */

/** Reto (g = 10 m/s²): montacargas con motor de 2 kW y rendimiento del 80 % (1600 W útiles).
 *  ¿Qué carga sube 10 m en 20 s? m·g·h / t = 1600 → m = 320 kg. */
export const P_IN = 2000;
export const EFF = 0.8;
export const G = 10;
export const HEIGHT = 10;
export const TARGET_T = 20;
export const M_MAX = 600;

type State = { m: number; checked: boolean };
const INITIAL: State = { m: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.m === "number" && Number.isInteger(s.m) && s.m % 20 === 0 && s.m >= 0 && s.m <= M_MAX;
  return { m: ok ? (s.m as number) : 0, checked: s.checked === true };
};

export const usefulPower = Math.round(P_IN * EFF);
/** Tiempo en subir la carga 10 m con la potencia útil. */
export const liftTime = (m: number) => (m * G * HEIGHT) / usefulPower;

/** Miles separados con espacio, como en el resto del tema. */
const joules = (j: number) => String(j).replace(/\B(?=(\d{3})+(?!\d))/g, " ");

export function checkLift(m: number) {
  const t = liftTime(m);
  if (t === TARGET_T) return { ok: true, message: "Conseguido: subir 320 kg a 10 m son 32 000 J útiles; con 1600 W útiles tarda 20 s. El motor consume 40 000 J: 8000 J se pierden en calor." };
  if (m === 0) return { ok: false, message: "Sin carga no hay nada que subir." };
  return { ok: false, message: `${m} kg a 10 m son ${joules(m * G * HEIGHT)} J útiles: con 1600 W tarda ${num(t, 2)} s. ${t < TARGET_T ? "Cabe más carga." : "Demasiada carga."}` };
}

export default function L50Potencia() {
  const [state, setState] = useNotebookState("fq1b-50", INITIAL, validate);
  const result = state.checked ? checkLift(state.m) : null;
  const solved = result?.ok === true;
  const t = liftTime(state.m);
  const box = 20 + state.m / 15;

  const pages: NotebookPage[] = [
    {
      title: "Potencia",
      beats: 3,
      tutor: {
        say: ["La potencia mide lo deprisa que se hace un trabajo: el mismo trabajo en la mitad de tiempo es el doble de potencia."],
        doubts: [{ id: "kwh", label: "¿Qué es un kWh?", message: "Una energía: la que da 1 kW durante una hora, 3,6 millones de julios. Es lo que cobra la factura de la luz." }],
      },
    },
    {
      title: "Rendimiento",
      beats: 2,
      tutor: {
        say: ["Ninguna máquina convierte en trabajo útil toda la energía que consume: parte se pierde, casi siempre como calor."],
        doubts: [{ id: "cadena", label: "¿Y si hay varias máquinas seguidas?", message: "Los rendimientos se multiplican: una central del 40 % con una red del 90 % da un 36 % global." }],
      },
    },
    {
      title: "Carga el montacargas",
      done: solved,
      tutor: {
        say: ["Elige la carga que el montacargas sube 10 m en 20 s."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Potencia útil = 0,8 · 2000 W. En 20 s hace 32 000 J de trabajo útil, que es m·g·h." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq1b-50" title="Potencia y rendimiento" level="Física y Química · 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · P = W / t">Potencia</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Dos grúas suben la misma carga a la misma altura: hacen el mismo trabajo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La que tarda la mitad desarrolla el doble de potencia. Se mide en vatios, 1 W = 1 J/s.</p>
                    <Formula tex="P = \dfrac{W}{t}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Si la fuerza es constante y el cuerpo va a velocidad v, la potencia es P = F·v.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dos grúas que hacen el mismo trabajo en tiempos distintos">
                    <line x1={40} x2={440} y1={260} y2={260} stroke={C.muted} />
                    {[0, 1].map((k) => {
                      const x = 140 + k * 200;
                      return (
                        <g key={k}>
                          <line x1={x} x2={x} y1={60} y2={beat >= 1 && k === 1 ? 110 : 190} stroke={C.ink} />
                          <rect x={x - 20} y={beat >= 1 && k === 1 ? 110 : 190} width={40} height={30} fill={`${C.secant}33`} stroke={C.ink} />
                          <line x1={x - 40} x2={x + 10} y1={60} y2={60} stroke={C.ink} strokeWidth={4} />
                          <text x={x} y={286} textAnchor="middle" fontSize={12} fill={k === 1 ? C.derivative : C.curve}>
                            {k === 0 ? "20 s" : "10 s"}
                          </text>
                        </g>
                      );
                    })}
                    {beat >= 1 && (
                      <text x={340} y={46} textAnchor="middle" fontSize={13} fill={C.derivative}>
                        doble potencia
                      </text>
                    )}
                    {beat >= 2 && (
                      <text x={240} y={160} textAnchor="middle" fontSize={14} fill={C.tangent}>
                        P = F · v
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
              <PageHeading eyebrow="Explicar · útil entre consumida">Rendimiento</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un motor consume 5000 J de energía eléctrica.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Solo 3500 J acaban como trabajo útil: rinde un 70 %. El resto se disipa en calor.</p>
                    <Formula tex="\eta = \dfrac{W_{\text{útil}}}{E_{\text{consumida}}}" />
                    <Note tone="blue">η nunca llega al 100 %.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Energía consumida repartida en útil y perdida">
                    <rect x={60} y={120} width={150} height={100} fill={`${C.curve}44`} stroke={C.curve} />
                    <text x={135} y={176} textAnchor="middle" fontSize={14} fill={C.curve}>
                      5000 J
                    </text>
                    {beat >= 1 && <polygon points="210,120 300,100 300,170 210,190" fill={`${C.tangent}33`} stroke={C.tangent} />}
                    {beat >= 1 && <polygon points="210,190 300,230 300,260 210,220" fill={`${C.secant}33`} stroke={C.secant} />}
                    {beat >= 1 && (
                      <text x={310} y={140} fontSize={14} fill={C.tangent}>
                        útil 3500 J
                      </text>
                    )}
                    {beat >= 1 && (
                      <text x={310} y={250} fontSize={14} fill={C.secant}>
                        calor 1500 J
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Carga el montacargas</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un montacargas tiene un motor de 2 kW con un rendimiento del 80 %. Elige la carga que sube 10 m en 20 s (g = 10 m/s²).</p>
                <p className="nb-caption">Arrastra el punto de la escala de carga. Se ve cuánto tarda en subirla.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: carga que el montacargas sube 10 metros en 20 segundos">
                  <rect x={140} y={30} width={80} height={240} fill="none" stroke={C.muted} />
                  <rect x={150} y={18} width={60} height={16} fill={`${C.ink}22`} stroke={C.ink} />
                  <text x={180} y={14} textAnchor="middle" fontSize={11} fill={C.ink}>
                    motor 2 kW
                  </text>
                  <line x1={180} x2={180} y1={34} y2={270 - box} stroke={C.ink} />
                  {state.m > 0 && <rect x={180 - box / 2} y={270 - box} width={box} height={box} fill={solved ? `${C.tangent}55` : `${C.secant}33`} stroke={C.ink} />}
                  <line x1={240} x2={240} y1={270} y2={50} stroke={C.muted} />
                  <text x={248} y={56} fontSize={12} fill={C.muted}>
                    10 m
                  </text>
                  <text x={280} y={120} fontSize={13} fill={C.ink}>
                    potencia útil = 1600 W
                  </text>
                  <text x={280} y={150} fontSize={13} fill={C.ink}>
                    {`trabajo útil = ${joules(state.m * G * HEIGHT)} J`}
                  </text>
                  <text x={280} y={180} fontSize={15} fill={solved ? C.tangent : C.derivative}>
                    {`tarda t ${plainRelation(t, 1)} s`}
                  </text>
                  <Scale x0={150} y={300} width={210} min={0} max={M_MAX} step={20} value={state.m} label="carga" unit="kg" color={C.point} onChange={(v) => setState((s) => (s.m === v ? s : { m: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

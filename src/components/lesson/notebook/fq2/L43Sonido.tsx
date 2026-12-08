"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "./movimiento";
import { Arrow } from "./fuerzas";
import { Wave } from "./luz";

/** Física y Química 2.º ESO · 09 La luz y el sonido · 4. El sonido. */

export const SOUND = 340;
export const TARGET_ECHO = 2;

/** Reto: colocar la pared para oír el eco a los 2 s. */
type State = { d: number; checked: boolean };
const INITIAL: State = { d: 170, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.d === "number" && Number.isInteger(s.d / 85) && s.d >= 85 && s.d <= 680;
  return { d: ok ? (s.d as number) : 170, checked: s.checked === true };
};

/** Tiempo que tarda el eco (ida y vuelta) con el obstáculo a `d` metros. */
export const echoTime = (d: number, v = SOUND) => (2 * d) / v;

export function checkEcho(d: number) {
  const t = echoTime(d);
  if (t === TARGET_ECHO) return { ok: true, message: "Conseguido: el sonido va y vuelve, 2 · 340 = 680 m, y tarda 680 / 340 = 2 s." };
  return { ok: false, message: `Con la pared a ${d} m, el sonido recorre 2 · ${d} = ${2 * d} m y tarda ${2 * d} / 340 = ${num(t)} s; el eco tiene que llegar a los 2 s.` };
}

/** Persona esquemática con los pies en (x, y). */
function Person({ x, y }: { x: number; y: number }) {
  return (
    <g stroke={C.ink} strokeWidth={2} fill="none">
      <circle cx={x} cy={y - 52} r={9} fill="#fffef7" />
      <path d={`M${x},${y - 43} V${y - 18} M${x},${y - 18} L${x - 9},${y} M${x},${y - 18} L${x + 9},${y} M${x - 12},${y - 34} H${x + 12}`} />
    </g>
  );
}

/** Escena del eco: persona en x = 50, pared a `d` m (0,55 px por metro). */
const X0 = 50;
const PXM = 380 / 680;

function EchoScene({ d, color = C.curve, done = false }: { d: number; color?: string; done?: boolean }) {
  const wx = X0 + d * PXM;
  return (
    <g>
      <line x1={20} x2={460} y1={230} y2={230} stroke={C.ink} />
      <Person x={X0} y={230} />
      <rect x={wx} y={90} width={16} height={140} fill={`${C.muted}66`} stroke={C.ink} />
      <Arrow x1={X0 + 20} y1={150} x2={wx - 6} y2={150} color={color} label="ida" />
      <Arrow x1={wx - 6} y1={190} x2={X0 + 20} y2={190} color={done ? C.tangent : C.derivative} label="vuelta" />
      <line x1={X0} x2={wx} y1={260} y2={260} stroke={C.muted} />
      <text x={(X0 + wx) / 2} y={254} textAnchor="middle" fontSize={12} fill={C.muted}>
        {`${d} m`}
      </text>
    </g>
  );
}

export default function L43Sonido() {
  const [state, setState] = useNotebookState("fq2-43", INITIAL, validate);
  const result = state.checked ? checkEcho(state.d) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Una onda que necesita un medio",
      beats: 2,
      tutor: {
        say: ["El sonido nace de una vibración que se propaga por un medio material: sólido, líquido o gas."],
        doubts: [{ id: "espacio", label: "¿Se oye algo en el espacio?", message: "No: en el vacío no hay partículas que vibren, así que el sonido no se propaga." }],
      },
    },
    {
      title: "Tono e intensidad",
      beats: 2,
      tutor: {
        say: ["La frecuencia decide si un sonido es grave o agudo; la amplitud, si es fuerte o débil."],
        doubts: [{ id: "timbre", label: "¿Y el timbre?", message: "Es lo que distingue una flauta de un violín aunque toquen la misma nota con la misma intensidad: la forma de la onda." }],
      },
    },
    {
      title: "El eco",
      beats: 2,
      tutor: {
        say: ["El eco es el sonido que rebota en un obstáculo y vuelve hasta ti."],
        doubts: [{ id: "trueno", label: "¿Por qué el trueno llega después del rayo?", message: "La luz llega casi al instante; el sonido va a unos 340 m/s. Si el trueno tarda 3 s, la tormenta está a unos 1020 m." }],
      },
    },
    {
      title: "Coloca la pared",
      done: solved,
      tutor: {
        say: ["Gritas frente a una pared. Colócala a la distancia justa para oír el eco a los 2 s."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "En 2 s el sonido recorre 680 m, pero es ida y vuelta." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-43" title="El sonido" level="Física y Química · 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · una onda mecánica">Una onda que necesita un medio</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una cuerda, una membrana o las cuerdas vocales vibran y empujan las partículas del aire. Se forman zonas apretadas y zonas separadas que avanzan: una onda <strong>longitudinal</strong>.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cuanto más rígido es el medio, más deprisa va el sonido:</p>
                    <Note tone="blue">Aire ≈ 343 m/s · agua ≈ 1500 m/s · acero ≈ 5000 m/s</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Altavoz que comprime y separa las partículas del aire">
                    <path d="M40,130 h20 l30,-30 v120 l-30,-30 h-20 z" fill={`${C.ink}22`} stroke={C.ink} strokeWidth={1.6} />
                    {Array.from({ length: 30 }, (_, k) => {
                      const x = 110 + k * 11 + 5 * Math.sin((k * 2 * Math.PI) / 8);
                      return <line key={k} x1={x} x2={x} y1={110} y2={210} stroke={C.curve} strokeWidth={1.6} />;
                    })}
                    <Arrow x1={200} y1={250} x2={320} y2={250} color={C.derivative} label="avance" />
                    {beat >= 1 && (
                      <text x={240} y={80} textAnchor="middle" fontSize={14} fill={C.ink}>
                        sin partículas, no hay sonido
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
              <PageHeading eyebrow="Explicar · frecuencia y amplitud">Tono e intensidad</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Tono</strong>: a más frecuencia (en hercios, Hz), más agudo. El oído humano oye de unos 20 Hz a 20 000 Hz.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Intensidad</strong>: a más amplitud, más fuerte suena. La distancia entre dos crestas es la longitud de onda:</p>
                    <Formula tex="\lambda = \dfrac{v}{f}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ondas grave y aguda, débil y fuerte">
                    {beat === 0 ? (
                      <g>
                        <Wave x0={60} x1={440} y={100} lambda={190} amp={30} />
                        <text x={60} y={50} fontSize={13} fill={C.curve}>
                          grave · frecuencia baja
                        </text>
                        <Wave x0={60} x1={440} y={230} lambda={48} amp={30} color={C.derivative} />
                        <text x={60} y={180} fontSize={13} fill={C.derivative}>
                          agudo · frecuencia alta
                        </text>
                      </g>
                    ) : (
                      <g>
                        <Wave x0={60} x1={440} y={100} lambda={95} amp={12} />
                        <text x={60} y={60} fontSize={13} fill={C.curve}>
                          débil · poca amplitud
                        </text>
                        <Wave x0={60} x1={440} y={230} lambda={95} amp={45} color={C.derivative} />
                        <text x={60} y={168} fontSize={13} fill={C.derivative}>
                          fuerte · mucha amplitud
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · ida y vuelta">El eco</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El sonido rebota en un obstáculo y vuelve. Recorre la distancia dos veces:</p>
                    <Formula tex="t = \dfrac{2\,d}{v}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con una pared a 170 m: t = 2 · 170 / 340 = 1 s.</p>
                    <Note tone="green">Murciélagos y delfines usan el eco para orientarse.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="El sonido va hasta la pared y vuelve">
                    <EchoScene d={beat >= 1 ? 170 : 340} />
                    {beat >= 1 && (
                      <text x={240} y={295} textAnchor="middle" fontSize={14} fill={C.ink}>
                        eco al cabo de 1 s
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Coloca la pared</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Gritas frente a una pared y quieres oír el eco a los 2 s. El sonido va a 340 m/s. ¿A qué distancia tiene que estar la pared?</p>
                <p className="nb-caption">Arrastra la pared. El cronómetro marca cuándo vuelve el eco.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: distancia de la pared para oír el eco a los 2 segundos">
                  <EchoScene d={state.d} done={solved} />
                  <text x={240} y={50} textAnchor="middle" fontSize={15} fill={solved ? C.tangent : C.ink}>
                    {`eco al cabo de ${num(echoTime(state.d))} s`}
                  </text>
                  <DraggablePoint
                    x={X0 + state.d * PXM + 8}
                    y={230}
                    label={`Pared a ${state.d} m`}
                    color={C.point}
                    step={85 * PXM}
                    onMove={(mx) => {
                      const d = Math.max(85, Math.min(680, Math.round((mx - 8 - X0) / PXM / 85) * 85));
                      setState((s) => (s.d === d ? s : { d, checked: false }));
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

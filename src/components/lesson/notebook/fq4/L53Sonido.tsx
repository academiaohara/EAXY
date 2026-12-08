"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { plainRelation } from "../format";
import { Arrow } from "../fq2/fuerzas";
import { Wave } from "../fq2/luz";

/** Física y Química 4.º ESO · 12 Ondas · 3. El sonido. */

/** Reto: el sonar de un barco oye el eco del fondo 0,4 s después (v = 1500 m/s en el agua). ¿A qué profundidad está? d = v t / 2 = 300 m. */
export const V_WATER = 1500;
export const ECHO = 0.4;

type State = { d: number; checked: boolean };
const INITIAL: State = { d: 100, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.d === "number" && Number.isInteger(s.d / 50) && s.d >= 50 && s.d <= 500;
  return { d: ok ? (s.d as number) : 100, checked: s.checked === true };
};

/** Tiempo (s) que tarda el eco desde una profundidad d (m), redondeado a milésimas. */
export const echoTime = (d: number) => Math.round(((2 * d) / V_WATER) * 1000) / 1000;

export function checkSonar(d: number) {
  const t = echoTime(d);
  if (t === ECHO) return { ok: true, message: "Conseguido: el sonido baja y sube 600 m en 0,4 s, a 1500 m/s. El fondo está a 600 / 2 = 300 m." };
  return { ok: false, message: `A ${d} m, el sonido recorre ${2 * d} m entre ida y vuelta y tarda ${2 * d} / 1500 ${plainRelation(t)} s. El eco llegó a los 0,4 s.` };
}

/** Escena: superficie en y = 70; 100 m = 40 px. */
const Y = (d: number) => 70 + (d / 100) * 40;

export default function L53Sonido() {
  const [state, setState] = useNotebookState("fq4-53", INITIAL, validate);
  const result = state.checked ? checkSonar(state.d) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Qué es el sonido",
      beats: 2,
      tutor: {
        say: ["El sonido es una onda mecánica longitudinal: compresiones y enrarecimientos del medio."],
        doubts: [{ id: "ultra", label: "¿Qué son los ultrasonidos?", message: "Sonidos de más de 20 000 Hz: no los oímos, pero los usan los murciélagos, los delfines y las ecografías." }],
      },
    },
    {
      title: "Cualidades y eco",
      beats: 2,
      tutor: {
        say: ["Tono, intensidad y timbre distinguen unos sonidos de otros. El sonido también se refleja: es el eco."],
        doubts: [{ id: "eco", label: "¿Por qué en casa no oigo eco?", message: "Si la pared está a menos de unos 17 m, el sonido reflejado llega antes de 0,1 s y se mezcla con el original: es reverberación." }],
      },
    },
    {
      title: "Mide el fondo",
      done: solved,
      tutor: {
        say: ["El sonar de un barco envía un pitido y oye el eco del fondo 0,4 s después. Baja el fondo hasta la profundidad correcta."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "En 0,4 s el sonido recorre 1500 · 0,4 m, pero eso es ida y vuelta." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-53" title="El sonido" level="Física y Química · 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · onda mecánica longitudinal">Qué es el sonido</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un cuerpo que vibra empuja el aire: se forman compresiones y enrarecimientos que avanzan.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Velocidad: 343 m/s en el aire, unos 1500 m/s en el agua y unos 5000 m/s en el acero.</p>
                    <Note tone="blue">Oímos de 20 Hz a 20 000 Hz.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Compresiones del aire delante de un altavoz">
                    <path d="M50,130 h20 l30,-30 v120 l-30,-30 h-20 z" fill={`${C.curve}33`} stroke={C.ink} />
                    {Array.from({ length: 26 }, (_, i) => {
                      const x = 120 + i * 12 + 5 * Math.sin((i / 6) * 2 * Math.PI);
                      return <line key={i} x1={x} x2={x} y1={110} y2={210} stroke={C.secant} strokeWidth={2} />;
                    })}
                    {beat >= 1 && (
                      <g>
                        <Arrow x1={120} y1={250} x2={200} y2={250} color={C.muted} label="aire" />
                        <Arrow x1={120} y1={280} x2={330} y2={280} color={C.curve} label="agua" />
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
              <PageHeading eyebrow="Explicar · tono, intensidad, timbre">Cualidades y eco</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Tono: depende de la frecuencia (grave o agudo). Intensidad: de la amplitud, en decibelios. Timbre: de la forma de la onda.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="d = \dfrac{v \cdot t}{2}" />
                    <p>El eco recorre el camino dos veces: ida y vuelta.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Sonido grave, agudo y eco">
                    <Wave x0={60} x1={420} y={80} lambda={120} amp={24} color={C.curve} />
                    <Wave x0={60} x1={420} y={170} lambda={40} amp={24} color={C.derivative} />
                    <text x={430} y={84} fontSize={12} fill={C.curve}>
                      grave
                    </text>
                    <text x={430} y={174} fontSize={12} fill={C.derivative}>
                      agudo
                    </text>
                    {beat >= 1 && (
                      <g>
                        <line x1={400} x2={400} y1={220} y2={300} stroke={C.ink} strokeWidth={4} />
                        <Arrow x1={80} y1={245} x2={392} y2={245} color={C.secant} />
                        <Arrow x1={392} y1={275} x2={80} y2={275} color={C.secant} label="eco" />
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Mide el fondo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El sonar de un barco envía un pitido y recibe el eco del fondo 0,4 s después. En el agua el sonido va a 1500 m/s. ¿A qué profundidad está el fondo?</p>
                <p className="nb-caption">Arrastra el punto de la escala de profundidad: el fondo baja o sube.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: profundidad del fondo marino">
                  <rect x={40} y={Y(0)} width={400} height={Y(state.d) - Y(0)} fill={`${C.curve}18`} />
                  <line x1={40} x2={440} y1={Y(0)} y2={Y(0)} stroke={C.curve} />
                  <path d={`M170,${Y(0)} h80 l-12,14 h-56 z`} fill="#fffef7" stroke={C.ink} />
                  <path d={`M40,${Y(state.d)} q100,-8 200,0 t200,0 V${Y(state.d) + 14} H40 z`} fill="#d8c79a" stroke={solved ? C.tangent : C.ink} />
                  <Arrow x1={200} y1={Y(0) + 18} x2={200} y2={Y(state.d) - 4} color={C.secant} />
                  <Arrow x1={220} y1={Y(state.d) - 4} x2={220} y2={Y(0) + 18} color={C.secant} />
                  {[100, 200, 300, 400, 500].map((d) => (
                    <text key={d} x={436} y={Y(d) + 4} textAnchor="end" fontSize={10} fill={C.muted}>
                      {`${d} m`}
                    </text>
                  ))}
                  <Scale x0={110} y={300} width={240} min={50} max={500} step={50} value={state.d} label="d" unit="m" color={C.point} onChange={(d) => setState((s) => (s.d === d ? s : { d, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

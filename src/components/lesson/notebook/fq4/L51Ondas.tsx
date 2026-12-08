"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { Wave } from "../fq2/luz";

/** Física y Química 4.º ESO · 12 Ondas · 1. Movimiento ondulatorio. */

/** Reto: en una cuerda la onda tiene λ = 2 m y debe avanzar 10 m en 1 s. ¿Con qué frecuencia hay que agitarla? v = λ f → 5 Hz. */
export const LAMBDA = 2;
export const TARGET = 10;

type State = { f: number; checked: boolean };
const INITIAL: State = { f: 2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.f === "number" && Number.isInteger(s.f) && s.f >= 1 && s.f <= 6;
  return { f: ok ? (s.f as number) : 2, checked: s.checked === true };
};

/** Velocidad de propagación (m/s): v = λ · f. */
export const speed = (f: number, lambda = LAMBDA) => lambda * f;

export function checkFrequency(f: number) {
  const v = speed(f);
  if (v === TARGET) return { ok: true, message: "Conseguido: v = λ · f = 2 · 5 = 10 m/s. En 1 s caben 5 longitudes de onda." };
  return { ok: false, message: `Con ${f} Hz, v = 2 · ${f} = ${v} m/s: en 1 s la onda avanza ${v} m. Tiene que llegar a la marca de 10 m.` };
}

/** Escena del reto: 1 m = 30 px desde x = 80. */
const X = (m: number) => 80 + m * 30;

export default function L51Ondas() {
  const [state, setState] = useNotebookState("fq4-51", INITIAL, validate);
  const result = state.checked ? checkFrequency(state.f) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Qué es una onda",
      beats: 2,
      tutor: {
        say: ["Una onda transporta energía de un sitio a otro sin transportar materia."],
        doubts: [{ id: "corcho", label: "¿Un corcho en el agua avanza con las olas?", message: "Casi no: sube y baja en su sitio. Lo que avanza es la perturbación." }],
      },
    },
    {
      title: "Magnitudes de una onda",
      beats: 3,
      tutor: {
        say: ["Amplitud, longitud de onda, periodo y frecuencia describen una onda. Su velocidad depende del medio."],
        doubts: [{ id: "medio", label: "¿Si agito más deprisa, va más rápida?", message: "No: en el mismo medio la velocidad no cambia. Si sube la frecuencia, baja la longitud de onda." }],
      },
    },
    {
      title: "Agita la cuerda",
      done: solved,
      tutor: {
        say: ["En esta cuerda las ondas tienen 2 m de longitud de onda. Ajusta la frecuencia para que el frente avance 10 m en 1 s."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "v = λ · f. ¿Cuántas veces cabe 2 m en 10 m?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-51" title="Movimiento ondulatorio" level="Física y Química · 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · energía sin materia">Qué es una onda</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una onda es una perturbación que se propaga transportando energía, pero no materia.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Transversal: el medio vibra perpendicular al avance (una cuerda, la luz). Longitudinal: vibra en la misma dirección (el sonido).</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Onda transversal y onda longitudinal">
                    <Wave x0={60} x1={420} y={100} lambda={120} amp={30} color={C.curve} />
                    <Arrow x1={300} y1={150} x2={400} y2={150} color={C.muted} label="avance" />
                    <Arrow x1={90} y1={115} x2={90} y2={60} color={C.derivative} />
                    {beat >= 1 &&
                      Array.from({ length: 24 }, (_, i) => {
                        const x = 60 + i * 15 + 6 * Math.sin((i / 8) * 2 * Math.PI);
                        return <line key={i} x1={x} x2={x} y1={210} y2={260} stroke={C.secant} strokeWidth={2} />;
                      })}
                    {beat >= 1 && <Arrow x1={60} y1={280} x2={110} y2={280} color={C.derivative} />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · v = λ f">Magnitudes de una onda</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Amplitud A: lo más que se separa el medio de su posición. Longitud de onda λ: distancia entre dos crestas.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Periodo T: tiempo de una oscilación. Frecuencia f = 1 / T, en hercios.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="v = \dfrac{\lambda}{T} = \lambda \cdot f" />
                    <Note tone="blue">En cada periodo, la onda avanza una longitud de onda.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Amplitud y longitud de onda">
                    <line x1={60} x2={420} y1={170} y2={170} stroke={C.muted} strokeDasharray="4 4" />
                    <Wave x0={60} x1={420} y={170} lambda={160} amp={60} color={C.curve} />
                    <Arrow x1={100} y1={170} x2={100} y2={112} color={C.derivative} label="A" />
                    <line x1={100} x2={100} y1={96} y2={84} stroke={C.ink} />
                    <line x1={260} x2={260} y1={96} y2={84} stroke={C.ink} />
                    <Arrow x1={100} y1={90} x2={260} y2={90} color={C.ink} label="λ" />
                    {beat >= 1 && (
                      <text x={240} y={280} textAnchor="middle" fontSize={13} fill={C.muted}>
                        una oscilación completa tarda T
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Agita la cuerda</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">En una cuerda, las ondas tienen una longitud de onda de 2 m. ¿Con qué frecuencia hay que agitarla para que el frente de la onda avance 10 m en 1 s?</p>
                <p className="nb-caption">Arrastra el punto de la escala de la frecuencia; el dibujo muestra la onda al cabo de 1 s.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: frecuencia para que la onda avance 10 metros en un segundo">
                  <line x1={X(0)} x2={X(12)} y1={150} y2={150} stroke={C.muted} strokeDasharray="4 4" />
                  <Wave x0={X(0)} x1={X(speed(state.f))} y={150} lambda={LAMBDA * 30} amp={30} color={solved ? C.tangent : C.curve} />
                  <circle cx={X(speed(state.f))} cy={150} r={4} fill={C.point} />
                  <line x1={X(TARGET)} x2={X(TARGET)} y1={90} y2={210} stroke={C.derivative} strokeWidth={2} />
                  <text x={X(TARGET)} y={82} textAnchor="middle" fontSize={12} fill={C.derivative}>
                    10 m
                  </text>
                  {[0, 2, 4, 6, 8, 10, 12].map((m) => (
                    <text key={m} x={X(m)} y={232} textAnchor="middle" fontSize={10} fill={C.muted}>
                      {m}
                    </text>
                  ))}
                  <Scale x0={110} y={285} width={240} min={1} max={6} step={1} value={state.f} label="f" unit="Hz" color={C.point} onChange={(f) => setState((s) => (s.f === f ? s : { f, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Arrow, Block } from "../fq2/fuerzas";

/** Física y Química 4.º ESO · 08 Dinámica · 1. Leyes de Newton. */

/** Reto: un bloque de 4 kg sin rozamiento, con 30 N hacia la derecha. ¿Qué F₂ hacia la izquierda deja a = 5 m/s²? → 10 N. */
export const MASS = 4;
export const F1 = 30;
export const TARGET_A = 5;

type State = { f2: number; checked: boolean };
const INITIAL: State = { f2: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.f2 === "number" && Number.isInteger(s.f2 / 5) && s.f2 >= 0 && s.f2 <= 40;
  return { f2: ok ? (s.f2 as number) : 0, checked: s.checked === true };
};

/** Aceleración (m/s², positiva hacia la derecha). */
export const accel = (f2: number) => (F1 - f2) / MASS;

export function checkForce(f2: number) {
  const a = accel(f2);
  if (a === TARGET_A) return { ok: true, message: "Conseguido: ΣF = 30 − 10 = 20 N, y a = 20 / 4 = 5 m/s² hacia la derecha." };
  const net = F1 - f2;
  const dir = a > 0 ? " hacia la derecha" : a < 0 ? " hacia la izquierda" : "";
  return { ok: false, message: `ΣF = 30 − ${f2} = ${net < 0 ? `−${-net}` : net} N, y a = ${num(Math.abs(a))} m/s²${dir}. Tiene que salir 5 m/s² hacia la derecha.` };
}

export default function L33Newton() {
  const [state, setState] = useNotebookState("fq4-33", INITIAL, validate);
  const result = state.checked ? checkForce(state.f2) : null;
  const solved = result?.ok === true;
  const k = 3;

  const pages: NotebookPage[] = [
    {
      title: "Inercia y fuerza neta",
      beats: 2,
      tutor: {
        say: ["Si la fuerza neta sobre un cuerpo es cero, sigue en reposo o con velocidad constante: es la ley de la inercia."],
        doubts: [{ id: "frenazo", label: "¿Por qué me voy hacia delante al frenar?", message: "Tu cuerpo tiende a seguir con su velocidad. El cinturón es la fuerza que te frena." }],
      },
    },
    {
      title: "Acción y reacción",
      beats: 2,
      tutor: {
        say: ["Si A empuja a B, B empuja a A con la misma fuerza y sentido contrario."],
        doubts: [{ id: "anulan", label: "¿Por qué no se anulan?", message: "Porque actúan sobre cuerpos distintos. Solo se suman las fuerzas que actúan sobre el mismo cuerpo." }],
      },
    },
    {
      title: "Ajusta la fuerza de frenado",
      done: solved,
      tutor: {
        say: ["Un bloque de 4 kg, sin rozamiento, recibe 30 N hacia la derecha. Ajusta la fuerza hacia la izquierda para que acelere a 5 m/s²."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "ΣF = m · a: la fuerza neta tiene que ser 4 · 5 = 20 N." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-33" title="Leyes de Newton" level="Física y Química · 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · primera y segunda ley">Inercia y fuerza neta</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Primera ley: sin fuerza neta, la velocidad no cambia.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Segunda ley: la fuerza neta produce una aceleración proporcional a ella.</p>
                    <Formula tex="\sum \vec F = m\,\vec a" />
                    <Note tone="blue">Para resolver un problema se aísla el cuerpo y se dibujan solo las fuerzas que actúan sobre él.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Bloque con dos fuerzas opuestas">
                    <line x1={60} x2={420} y1={200} y2={200} stroke={C.ink} />
                    <Block x={240} y={200} label="2 kg" />
                    <Arrow x1={280} y1={172} x2={beat >= 1 ? 380 : 340} y2={172} color={C.curve} label={beat >= 1 ? "20 N" : "12 N"} />
                    <Arrow x1={200} y1={172} x2={140} y2={172} color={C.derivative} label="12 N" />
                    <text x={240} y={250} textAnchor="middle" fontSize={14} fill={beat >= 1 ? C.tangent : C.ink}>
                      {beat >= 1 ? "ΣF = 8 N → a = 4 m/s²" : "ΣF = 0 → v constante"}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · tercera ley">Acción y reacción</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Al empujar una pared, la pared te empuja con la misma fuerza.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Un cohete expulsa gases hacia abajo; los gases empujan el cohete hacia arriba.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dos patinadores que se empujan">
                    <circle cx={190} cy={150} r={26} fill={`${C.curve}33`} stroke={C.curve} />
                    <circle cx={290} cy={150} r={26} fill={`${C.derivative}33`} stroke={C.derivative} />
                    <text x={190} y={155} textAnchor="middle" fontSize={13} fill={C.ink}>
                      A
                    </text>
                    <text x={290} y={155} textAnchor="middle" fontSize={13} fill={C.ink}>
                      B
                    </text>
                    <Arrow x1={290} y1={200} x2={370} y2={200} color={C.curve} label="A sobre B" />
                    {beat >= 1 && <Arrow x1={190} y1={200} x2={110} y2={200} color={C.derivative} label="B sobre A" />}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Ajusta la fuerza de frenado</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un bloque de 4 kg sobre una mesa sin rozamiento recibe 30 N hacia la derecha. ¿Qué fuerza F₂ hacia la izquierda hace que acelere a 5 m/s² hacia la derecha?</p>
                <p className="nb-caption">Arrastra el punto de la escala de F₂: la flecha cambia de tamaño.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: fuerza opuesta para una aceleración de 5 metros por segundo al cuadrado">
                  <line x1={40} x2={440} y1={190} y2={190} stroke={C.ink} />
                  <Block x={240} y={190} label="4 kg" />
                  <Arrow x1={280} y1={162} x2={280 + F1 * k} y2={162} color={C.curve} label="30 N" />
                  {state.f2 > 0 && <Arrow x1={200} y1={162} x2={200 - state.f2 * k} y2={162} color={solved ? C.tangent : C.derivative} label="F₂" />}
                  <Scale x0={110} y={265} width={240} min={0} max={40} step={5} value={state.f2} label="F₂" unit="N" color={C.derivative} onChange={(f2) => setState((s) => (s.f2 === f2 ? s : { f2, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

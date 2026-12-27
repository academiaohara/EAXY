"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { Arrow, Block } from "../fq2/fuerzas";

import { hsub } from "../svg-sub";
import { CajaTallerSketch } from "./tema8-sketches";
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
  return {
    ok: false,
    message: `ΣF = 30 − ${f2} = ${net < 0 ? `−${-net}` : net} N, y a = ${num(Math.abs(a))} m/s²${dir}. Tiene que salir 5 m/s² hacia la derecha.`,
  };
}

export default function L33Newton() {
  const [state, setState] = useNotebookState("fq4-33", INITIAL, validate);
  const result = state.checked ? checkForce(state.f2) : null;
  const solved = result?.ok === true;
  const k = 4;

  const pages: NotebookPage[] = [
    {
      title: "Inercia y fuerza neta",
      beats: 2,
      tutor: {
        say: ["Si la fuerza neta sobre un cuerpo es cero, sigue en reposo o con velocidad constante: es la ley de la inercia."],
        doubts: [
          {
            id: "frenazo",
            label: "¿Por qué me voy hacia delante al frenar?",
            message: "Tu cuerpo tiende a seguir con su velocidad. El cinturón es la fuerza que te frena.",
          },
        ],
      },
    },
    {
      title: "Acción y reacción",
      beats: 2,
      tutor: {
        say: ["Si A empuja a B, B empuja a A con la misma fuerza y sentido contrario."],
        doubts: [
          {
            id: "anulan",
            label: "¿Por qué no se anulan?",
            message: "Porque actúan sobre cuerpos distintos. Solo se suman las fuerzas que actúan sobre el mismo cuerpo.",
          },
        ],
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
    <Notebook lessonId="fq4-33" title="Leyes de Newton" level="Física y Química; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; primera y segunda ley">Inercia y fuerza neta</PageHeading>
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
                    <g pointerEvents="none">
                      <rect x={24} y={22} width={432} height={274} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                      <CajaTallerSketch x={76} y={76} w={52} opacity={0.85} />
                      <rect x={144} y={42} width={224} height={26} rx={13} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.1} />
                      <text x={256} y={59} textAnchor="middle" fontSize={12} fontWeight={600} fill={beat >= 1 ? C.tangent : C.muted}>
                        {beat >= 1 ? "Fuerza neta distinta de cero" : "Fuerzas opuestas equilibradas"}
                      </text>
                      <rect x={54} y={200} width={372} height={14} rx={4} fill="#e8dfd0" stroke="#d9d0be" strokeWidth={1} />
                      <line x1={54} x2={426} y1={200} y2={200} stroke={C.ink} strokeWidth={2} />
                      <Block x={240} y={200} label="2 kg" />
                      <Arrow x1={280} y1={172} x2={beat >= 1 ? 380 : 340} y2={172} color={C.curve} label={beat >= 1 ? "20 N" : "12 N"} />
                      <Arrow x1={200} y1={172} x2={140} y2={172} color={C.derivative} label="12 N" />
                      <rect
                        x={122}
                        y={236}
                        width={236}
                        height={28}
                        rx={14}
                        fill="#fffef7"
                        stroke={beat >= 1 ? C.tangent : "#d9d0be"}
                        strokeWidth={1.2}
                      />
                      <text x={240} y={255} textAnchor="middle" fontSize={13.5} fontWeight={600} fill={beat >= 1 ? C.tangent : C.ink}>
                        {hsub(beat >= 1 ? "ΣF = 8 N → a = 4 m/s²" : "ΣF = 0 → v constante")}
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
              <PageHeading eyebrow="Explicar; tercera ley">Acción y reacción</PageHeading>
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
                    <g pointerEvents="none">
                      <rect x={24} y={22} width={432} height={274} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                      <rect x="54" y="168" width="372" height="14" rx="7" fill="#cee6ed" />
                      {[0, 1].map((i) => (
                        <g
                          key={i}
                          transform={i ? "translate(480 0) scale(-1 1)" : undefined}
                          stroke={C.ink}
                          strokeWidth="2"
                          strokeLinejoin="round"
                          strokeLinecap="round"
                        >
                          <path d="M183 120l16 16 -9 24 M171 120l-13 18 -21 19" fill="none" strokeWidth="11" />
                          {[132, 185].map((x) => (
                            <g key={x} transform={`translate(${x} 160)`}>
                              <path d="M0 -7h10l4 4 10 3v5H0Z" fill="white" />
                              <path d="M4 5v5h19l4-3M17 5v5" fill="none" />
                            </g>
                          ))}
                          <path d="M159 120l11-40q15-9 28 1l-5 44Z" fill={i ? "#f18b58" : "#58a8da"} />
                          <circle cx="185" cy="61" r="15" fill={i ? "#b96d4d" : "#ffd2a5"} />
                          <path d="M169 66Q161 39 186 41Q200 41 202 55L180 56L179 67Z" fill={i ? "#f7b252" : "#72c6cd"} />
                          <circle cx="193" cy="61" r="1" />
                          <path d="M189 86l23 10 23-5" fill="none" strokeWidth="13" />
                          <path d="M189 86l23 10 23-5" fill="none" stroke={i ? "#f18b58" : "#58a8da"} strokeWidth="9" />
                          <path d="M236 86v10" strokeWidth="7" />
                        </g>
                      ))}
                      <text x="179" y="111" textAnchor="middle" fill={C.ink} fontSize="16">
                        A
                      </text>
                      <text x="301" y="111" textAnchor="middle" fill={C.ink} fontSize="16">
                        B
                      </text>
                      <Arrow x1={290} y1={202} x2={374} y2={202} color={C.curve} label="A sobre B" />
                      {beat >= 1 && <Arrow x1={190} y1={202} x2={106} y2={202} color={C.derivative} label="B sobre A" />}
                      <rect x={86} y={248} width={308} height={26} rx={13} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.1} />
                      <text x={240} y={265} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.muted}>
                        {beat >= 1 ? "Misma intensidad, cuerpos distintos → no se anulan" : "Al empujar, A ejerce fuerza sobre B"}
                      </text>
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Ajusta la fuerza de frenado</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Un bloque de 4 kg sobre una mesa sin rozamiento recibe 30 N hacia la derecha. ¿Qué fuerza F₂ hacia la izquierda hace que acelere a 5
                  m/s² hacia la derecha?
                </p>
                <p className="nb-caption">
                  Tira del punto naranja hacia la izquierda para alargar F₂. Observa qué le ocurre a la aceleración al cambiar la fuerza resultante.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg
                  className="nb-graph"
                  viewBox="0 0 480 320"
                  role="group"
                  aria-label="Reto: fuerza opuesta para una aceleración de 5 metros por segundo al cuadrado"
                >
                  <g pointerEvents="none">
                    <rect x={22} y={14} width={436} height={218} rx={15} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.4} />
                    <rect x={108} y={24} width={264} height={24} rx={12} fill="#fffef7" stroke={solved ? C.tangent : "#d9d0be"} strokeWidth={1.2} />
                    <text x={240} y={40} textAnchor="middle" fontSize={12} fontWeight={600} fill={solved ? C.tangent : C.ink}>
                      {hsub(`ΣF = ${F1 - state.f2 < 0 ? `−${-(F1 - state.f2)}` : F1 - state.f2} N · a = ${num(accel(state.f2))} m/s²`)}
                    </text>
                    <rect x={40} y={190} width={400} height={14} rx={4} fill="#e8dfd0" stroke="#d9d0be" strokeWidth={1} />
                    <line x1={40} x2={440} y1={190} y2={190} stroke={C.ink} strokeWidth={2} />
                    <Block x={240} y={190} label="4 kg" />
                    <Arrow x1={280} y1={162} x2={280 + F1 * k} y2={162} color={C.curve} />
                    {state.f2 > 0 && <Arrow x1={200} y1={162} x2={200 - state.f2 * k} y2={162} color={solved ? C.tangent : C.derivative} />}
                  </g>
                  <text x="132" y="127" textAnchor="middle" fill={C.derivative} fontSize="16">
                    {hsub(`F₂ = ${state.f2} N`)}
                  </text>
                  <text x="343" y="127" textAnchor="middle" fill={C.curve} fontSize="16">
                    {hsub("F₁ = 30 N")}
                  </text>
                  <DraggablePoint
                    x={200 - state.f2 * k}
                    y={162}
                    step={5 * k}
                    color={C.derivative}
                    label={`Fuerza izquierda de ${state.f2} N`}
                    onMove={(x) => {
                      const f2 = Math.max(0, Math.min(40, 5 * Math.round((200 - x) / (5 * k))));
                      if (f2 !== state.f2) setState({ f2, checked: false });
                    }}
                  />
                  <text x="240" y="258" textAnchor="middle" fontSize="15" fill={C.ink}>
                    Fuerza resultante
                  </text>
                  <circle cx="240" cy="282" r="4" fill={C.ink} />
                  {state.f2 === F1 ? (
                    <text x="240" y="306" textAnchor="middle" fill={C.tangent}>
                      Equilibrio
                    </text>
                  ) : (
                    <Arrow x1={240} y1={282} x2={240 + (F1 - state.f2) * k} y2={282} color={solved ? C.tangent : C.ink} />
                  )}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

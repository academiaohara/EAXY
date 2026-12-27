"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Arrow, Block } from "../fq2/fuerzas";
import { hsub } from "../svg-sub";
import { AscensorCabinaSketch, BalanzaEquilibrioSketch, PersonaAscensorSketch } from "./tema10-sketches";

/** Física y Química 1.º Bachillerato · 10 Estática y dinámica · 1. Fuerzas y leyes de Newton. */

/** Reto (g = 10 m/s²): persona de 60 kg sobre una báscula en un ascensor. ¿Qué aceleración hace que marque 720 N? → +2 m/s². */
export const MASS = 60;
export const G = 10;
export const TARGET_N = 720;

type State = { a: number; checked: boolean };
const INITIAL: State = { a: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.a === "number" && Number.isInteger(s.a) && s.a >= -5 && s.a <= 5;
  return { a: ok ? (s.a as number) : 0, checked: s.checked === true };
};

/** N − m·g = m·a, con a positiva hacia arriba. */
export const scaleReading = (a: number) => MASS * (G + a);

export function checkLift(a: number) {
  const n = scaleReading(a);
  if (n === TARGET_N) return { ok: true, message: "Conseguido: N − m·g = m·a → N = 60 · (10 + 2) = 720 N. Vale para un ascensor que sube acelerando o que baja frenando: en los dos casos a apunta hacia arriba." };
  return { ok: false, message: `Con a = ${num(a)} m/s², la báscula marca 60 · (10 ${a < 0 ? "−" : "+"} ${Math.abs(a)}) = ${n} N. ${n < TARGET_N ? "Hace falta más aceleración hacia arriba." : "Sobra aceleración hacia arriba."}` };
}

export default function L41Newton() {
  const [state, setState] = useNotebookState("fq1b-41", INITIAL, validate);
  const result = state.checked ? checkLift(state.a) : null;
  const solved = result?.ok === true;
  const n = scaleReading(state.a);

  const pages: NotebookPage[] = [
    {
      title: "Las leyes de Newton",
      beats: 3,
      tutor: {
        say: ["Las tres leyes relacionan las fuerzas con el cambio de movimiento. Antes de aplicarlas, dibuja todas las fuerzas sobre cada cuerpo."],
        doubts: [{ id: "reaccion", label: "¿Por qué no se anulan acción y reacción?", message: "Porque actúan sobre cuerpos distintos. Solo se suman las fuerzas que actúan sobre el mismo cuerpo." }],
      },
    },
    {
      title: "Equilibrio y momentos",
      beats: 3,
      tutor: {
        say: ["Un cuerpo rígido está en equilibrio si la fuerza resultante es nula y además no gira: los momentos se compensan."],
        doubts: [{ id: "brazo", label: "¿Qué es el brazo de una fuerza?", message: "La distancia perpendicular del punto de giro a la línea de la fuerza. Cuanto más brazo, más efecto de giro con la misma fuerza." }],
      },
    },
    {
      title: "La báscula del ascensor",
      done: solved,
      tutor: {
        say: ["Elige la aceleración del ascensor para que la báscula marque 720 N bajo una persona de 60 kg."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "La báscula mide la normal. Sobre la persona: N − m·g = m·a." }],
      },
    },
  ];

  const liftDir = state.a > 0 ? "a hacia arriba" : state.a < 0 ? "a hacia abajo" : "v constante / reposo";

  return (
    <Notebook lessonId="fq1b-41" title="Fuerzas y leyes de Newton" level="Física y Química; 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        const lawTag = beat === 0 ? "1.ª ley · Inercia" : beat === 1 ? "2.ª ley · ΣF = m·a" : "3.ª ley · Acción y reacción";
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; inercia, dinámica, acción y reacción">Las leyes de Newton</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>1.ª ley: si las fuerzas se compensan, el cuerpo sigue en reposo o en línea recta a velocidad constante.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>2.ª ley: la resultante produce una aceleración en su misma dirección.</p>
                    <Formula tex="\sum \vec F = m\,\vec a" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>3.ª ley: si A empuja a B, B empuja a A con la misma fuerza en sentido contrario.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fuerzas sobre un bloque y entre dos bloques">
                    <rect x={14} y={14} width={452} height={292} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                    <rect x={28} y={24} width={228} height={24} rx={8} fill="#efe6d2" stroke="#c8b896" />
                    <text x={142} y={40} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.ink}>
                      {lawTag}
                    </text>
                    <rect x={28} y={56} width={424} height={236} rx={12} fill="#fffef7" stroke="#ddd0b8" />
                    <line x1={48} x2={432} y1={beat < 2 ? 204 : 230} y2={beat < 2 ? 204 : 230} stroke={C.ink} strokeWidth={1.8} />
                    {Array.from({ length: 13 }, (_, i) => (
                      <line key={i} x1={56 + i * 30} x2={46 + i * 30} y1={beat < 2 ? 204 : 230} y2={beat < 2 ? 212 : 238} stroke={C.muted} />
                    ))}
                    {beat < 2 && <Block x={240} y={204} label="m" />}
                    {beat === 0 && (
                      <g>
                        <Arrow x1={278} y1={176} x2={364} y2={176} color={C.curve} label="F" />
                        <Arrow x1={202} y1={176} x2={116} y2={176} color={C.curve} label="F" />
                        <rect x={128} y={240} width={224} height={32} rx={9} fill={`${C.tangent}1c`} stroke={`${C.tangent}66`} />
                        <text x={240} y={261} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.tangent}>
                          ΣF = 0 → v constante
                        </text>
                      </g>
                    )}
                    {beat === 1 && (
                      <g>
                        <Arrow x1={278} y1={176} x2={398} y2={176} color={C.curve} label="F₁" />
                        <Arrow x1={202} y1={176} x2={148} y2={176} color={C.curve} label="F₂" />
                        <Arrow x1={206} y1={108} x2={290} y2={108} color={C.derivative} label="a" width={2.4} />
                        <rect x={124} y={240} width={232} height={32} rx={9} fill={`${C.derivative}1c`} stroke={`${C.derivative}66`} />
                        <text x={240} y={261} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.derivative}>
                          {hsub("a = (F₁ − F₂) / m")}
                        </text>
                      </g>
                    )}
                    {beat >= 2 && (
                      <g>
                        <Block x={198} y={230} label="A" />
                        <Block x={282} y={230} label="B" />
                        <Arrow x1={242} y1={142} x2={322} y2={142} color={C.curve} label="F de A sobre B" width={2.2} />
                        <Arrow x1={236} y1={102} x2={156} y2={102} color={C.derivative} label="F de B sobre A" width={2.2} />
                        <rect x={88} y={250} width={304} height={30} rx={9} fill={`${C.curve}16`} stroke={`${C.curve}55`} />
                        <text x={240} y={269} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                          {hsub("Mismo módulo y dirección, distinto cuerpo (F_AB = −F_BA)")}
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
              <PageHeading eyebrow="Explicar; ΣF = 0 y ΣM = 0">Equilibrio y momentos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una barra apoyada en un punto sostiene una carga de 200 N a 0,3 m del apoyo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El momento de una fuerza es M = F·d. La carga hace girar la barra con 200 · 0,3 = 60 N·m.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Al otro lado, a 1,2 m, bastan 50 N: los dos momentos se igualan.</p>
                    <Formula tex="F_1 d_1 = F_2 d_2" />
                    <Note tone="blue">El apoyo empuja hacia arriba con 250 N: así también ΣF = 0.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Palanca en equilibrio con una carga y una fuerza">
                    <rect x={14} y={14} width={452} height={292} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                    <rect x={28} y={24} width={224} height={24} rx={8} fill="#efe6d2" stroke="#c8b896" />
                    <text x={140} y={40} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      Palanca en equilibrio (ΣM = 0)
                    </text>
                    <BalanzaEquilibrioSketch x={432} y={42} w={42} />
                    <rect x={28} y={56} width={424} height={236} rx={12} fill="#fffef7" stroke="#ddd0b8" />
                    <polygon points="170,180 154,212 186,212" fill="#efe6d2" stroke={C.ink} strokeWidth={1.6} />
                    <line x1={96} x2={394} y1={176} y2={176} stroke={C.ink} strokeWidth={6} strokeLinecap="round" />
                    <rect x={94} y={132} width={36} height={38} rx={4} fill={`${C.secant}33`} stroke={C.ink} strokeWidth={1.5} />
                    <text x={112} y={155} textAnchor="middle" fontSize={11} fontWeight={700} fill={C.ink}>
                      carga
                    </text>
                    <Arrow x1={112} y1={176} x2={112} y2={242} color={C.curve} label="200 N" />
                    {beat >= 1 && (
                      <g>
                        <line x1={112} x2={170} y1={256} y2={256} stroke={C.curve} strokeWidth={1.8} />
                        <text x={141} y={271} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.curve}>
                          0,3 m
                        </text>
                      </g>
                    )}
                    {beat >= 2 && (
                      <g>
                        <Arrow x1={170} y1={174} x2={170} y2={112} color={C.tangent} label="250 N" width={2.2} />
                        <Arrow x1={394} y1={176} x2={394} y2={222} color={C.derivative} label="50 N" />
                        <line x1={170} x2={394} y1={256} y2={256} stroke={C.derivative} strokeWidth={1.8} />
                        <text x={282} y={271} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.derivative}>
                          1,2 m
                        </text>
                        <rect x={208} y={68} width={228} height={24} rx={7} fill={`${C.derivative}18`} stroke={`${C.derivative}66`} />
                        <text x={322} y={84} textAnchor="middle" fontSize={11} fontWeight={700} fill={C.derivative}>
                          200 · 0,3 = 50 · 1,2 = 60 N·m
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">La báscula del ascensor</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una persona de 60 kg está de pie sobre una báscula dentro de un ascensor. Elige la aceleración del ascensor para que la báscula marque 720 N (g = 10 m/s²).</p>
                <p className="nb-caption">Arrastra el punto de la escala de aceleración: positiva hacia arriba y negativa hacia abajo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: aceleración del ascensor para que la báscula marque 720 newtons">
                  <rect x={14} y={8} width={452} height={250} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                  <line x1={184} x2={184} y1={14} y2={42} stroke={C.ink} strokeWidth={2.4} />
                  <rect x={68} y={42} width={232} height={198} rx={10} fill="#fffef7" stroke={C.ink} strokeWidth={2} />
                  <rect x={122} y={220} width={86} height={16} rx={4} fill={solved ? `${C.tangent}55` : "#efe6d2"} stroke={C.ink} />
                  <text x={165} y={232} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.ink}>
                    {`${n} N`}
                  </text>
                  <PersonaAscensorSketch x={165} y={182} w={52} />
                  <Arrow x1={232} y1={142} x2={232} y2={202} color={C.curve} label="P = 600 N" width={2.4} />
                  <Arrow x1={232} y1={134} x2={232} y2={134 - n / 10} color={solved ? C.tangent : C.derivative} label={`N = ${n} N`} width={2.4} />

                  <rect x={312} y={18} width={142} height={224} rx={11} fill="#fffef7" stroke="#ddd0b8" />
                  <AscensorCabinaSketch x={383} y={48} w={42} />
                  <text x={383} y={86} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.muted}>
                    Objetivo: 720 N
                  </text>
                  <rect x={324} y={96} width={118} height={26} rx={7} fill={solved ? `${C.tangent}22` : "#faf6ec"} stroke={solved ? C.tangent : "#d8ccb4"} />
                  <text x={383} y={113} textAnchor="middle" fontSize={11} fontWeight={700} fill={solved ? C.tangent : C.ink}>
                    {liftDir}
                  </text>
                  {state.a !== 0 && <Arrow x1={383} y1={180} x2={383} y2={180 - state.a * 10} color={C.point} label={`a = ${state.a}`} width={2.4} />}
                  <Scale x0={150} y={292} width={200} min={-5} max={5} step={1} value={state.a} label="aceleración" unit="m/s²" color={C.point} onChange={(v) => setState((s) => (s.a === v ? s : { a: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

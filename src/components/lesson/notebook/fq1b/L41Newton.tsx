"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Arrow, Block } from "../fq2/fuerzas";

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

  return (
    <Notebook lessonId="fq1b-41" title="Fuerzas y leyes de Newton" level="Física y Química · 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · inercia, dinámica, acción y reacción">Las leyes de Newton</PageHeading>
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
                    <line x1={20} x2={460} y1={beat < 2 ? 200 : 260} y2={beat < 2 ? 200 : 260} stroke={C.ink} />
                    {beat < 2 && <Block x={240} y={200} label="m" />}
                    {beat === 0 && <Arrow x1={280} y1={172} x2={360} y2={172} color={C.curve} label="F" />}
                    {beat === 0 && <Arrow x1={200} y1={172} x2={120} y2={172} color={C.curve} label="F" />}
                    {beat === 0 && (
                      <text x={240} y={240} textAnchor="middle" fontSize={14} fill={C.tangent}>
                        ΣF = 0 → v constante
                      </text>
                    )}
                    {beat === 1 && <Arrow x1={280} y1={172} x2={400} y2={172} color={C.curve} label="F₁" />}
                    {beat === 1 && <Arrow x1={200} y1={172} x2={150} y2={172} color={C.curve} label="F₂" />}
                    {beat === 1 && <Arrow x1={210} y1={110} x2={290} y2={110} color={C.derivative} label="a" width={2} />}
                    {beat === 1 && (
                      <text x={240} y={240} textAnchor="middle" fontSize={14} fill={C.derivative}>
                        a = (F₁ − F₂) / m
                      </text>
                    )}
                    {beat >= 2 && <Block x={190} y={260} label="A" />}
                    {beat >= 2 && <Block x={270} y={260} label="B" />}
                    {beat >= 2 && <Arrow x1={234} y1={190} x2={300} y2={190} color={C.curve} label="F de A sobre B" width={2} />}
                    {beat >= 2 && <Arrow x1={226} y1={190} x2={160} y2={190} color={C.derivative} label="F de B sobre A" width={2} />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · ΣF = 0 y ΣM = 0">Equilibrio y momentos</PageHeading>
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
                    <polygon points="160,200 145,230 175,230" fill={`${C.muted}55`} stroke={C.ink} />
                    <line x1={100} x2={400} y1={196} y2={196} stroke={C.ink} strokeWidth={6} strokeLinecap="round" />
                    <rect x={92} y={150} width={36} height={40} fill={`${C.secant}33`} stroke={C.ink} />
                    <Arrow x1={110} y1={196} x2={110} y2={270} color={C.curve} label="200 N" />
                    {beat >= 1 && (
                      <g>
                        <line x1={110} x2={160} y1={290} y2={290} stroke={C.curve} />
                        <text x={135} y={306} textAnchor="middle" fontSize={12} fill={C.curve}>
                          0,3 m
                        </text>
                      </g>
                    )}
                    {beat >= 2 && <Arrow x1={400} y1={196} x2={400} y2={246} color={C.derivative} label="50 N" />}
                    {beat >= 2 && (
                      <g>
                        <line x1={160} x2={400} y1={290} y2={290} stroke={C.derivative} />
                        <text x={280} y={306} textAnchor="middle" fontSize={12} fill={C.derivative}>
                          1,2 m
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
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">La báscula del ascensor</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una persona de 60 kg está de pie sobre una báscula dentro de un ascensor. Elige la aceleración del ascensor para que la báscula marque 720 N (g = 10 m/s²).</p>
                <p className="nb-caption">Arrastra el punto de la escala de aceleración: positiva hacia arriba y negativa hacia abajo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: aceleración del ascensor para que la báscula marque 720 newtons">
                  <line x1={225} x2={225} y1={0} y2={40} stroke={C.muted} strokeWidth={2} />
                  <rect x={100} y={40} width={250} height={200} rx={6} fill="#fffef7" stroke={C.ink} strokeWidth={2} />
                  <rect x={160} y={222} width={80} height={14} rx={3} fill={solved ? `${C.tangent}55` : `${C.muted}55`} stroke={C.ink} />
                  <circle cx={200} cy={96} r={14} fill="none" stroke={C.ink} strokeWidth={2} />
                  <line x1={200} x2={200} y1={110} y2={170} stroke={C.ink} strokeWidth={2} />
                  <line x1={200} x2={180} y1={170} y2={222} stroke={C.ink} strokeWidth={2} />
                  <line x1={200} x2={220} y1={170} y2={222} stroke={C.ink} strokeWidth={2} />
                  <line x1={176} x2={224} y1={130} y2={130} stroke={C.ink} strokeWidth={2} />
                  <Arrow x1={250} y1={150} x2={250} y2={210} color={C.curve} label="P = 600 N" width={2.5} />
                  <Arrow x1={250} y1={140} x2={250} y2={140 - n / 10} color={solved ? C.tangent : C.derivative} label={`N = ${n} N`} width={2.5} />
                  {state.a !== 0 && <Arrow x1={400} y1={140} x2={400} y2={140 - state.a * 14} color={C.point} label="a" width={2} />}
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

"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Card, Link } from "./piezas";

/** Tecnología 1.º ESO · 01 La tecnología y el proceso tecnológico · 6. Planificación del trabajo y reparto de tareas. */

/** Reto: seis tareas (18 h) entre tres personas que trabajan a la vez. El proyecto acaba cuando termina quien más
 *  trabaja; el mejor reparto deja 6 h a cada una. */
export const PEOPLE = ["Alba", "Bruno", "Carla"] as const;
export const TASKS = [
  { name: "cortar", h: 4 },
  { name: "lijar", h: 3 },
  { name: "taladrar", h: 3 },
  { name: "compra", h: 2 },
  { name: "planos", h: 2 },
  { name: "memoria", h: 4 },
] as const;
export const BEST = 6;

type State = { who: number[]; checked: boolean };
const INITIAL: State = { who: TASKS.map(() => 0), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.who) && s.who.length === TASKS.length && s.who.every((w) => w === 0 || w === 1 || w === 2);
  return { who: ok ? (s.who as number[]) : INITIAL.who, checked: s.checked === true };
};

export const loads = (who: number[]) => PEOPLE.map((_, p) => TASKS.reduce((sum, t, i) => sum + (who[i] === p ? t.h : 0), 0));
export const finish = (who: number[]) => Math.max(...loads(who));

export function checkPlan(who: number[]) {
  const l = loads(who);
  const end = Math.max(...l);
  if (end === BEST) return { ok: true, message: "Conseguido: 6 h para cada una. Como trabajan a la vez, el proyecto dura 6 h, la tercera parte de las 18 h de trabajo." };
  const top = PEOPLE[l.indexOf(end)];
  return { ok: false, message: `El equipo acaba cuando termina ${top}, con ${end} h. Pasa alguna de sus tareas a quien tenga menos.` };
}

/** Diagrama de barras del reto: 20 px por hora. */
const X0 = 80;
const HX = 20;
const ROW = (p: number) => 70 + p * 72;

export default function L06Planificacion() {
  const [state, setState] = useNotebookState("tec1-06", INITIAL, validate);
  const result = state.checked ? checkPlan(state.who) : null;
  const solved = result?.ok === true;
  const l = loads(state.who);
  const end = Math.max(...l);
  const starts = TASKS.map((_, i) => TASKS.reduce((sum, t, j) => sum + (j < i && state.who[j] === state.who[i] ? t.h : 0), 0));
  const rotate = (i: number) => setState((s) => ({ who: s.who.map((w, j) => (j === i ? (w + 1) % 3 : w)), checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Planificar antes de actuar",
      beats: 3,
      tutor: {
        say: ["Planificar es decidir qué hay que hacer, en qué orden, quién lo hace y cuánto tarda."],
        doubts: [{ id: "roles", label: "¿Qué roles hay en un equipo?", message: "Coordinador, secretario, responsable de material y responsable de seguridad. Conviene que roten cada sesión." }],
      },
    },
    {
      title: "Trabajar a la vez",
      beats: 2,
      tutor: {
        say: ["Si varias personas trabajan a la vez, el proyecto no dura la suma de las horas: dura lo que tarda quien más trabajo tiene."],
        doubts: [{ id: "sumar", label: "¿Por qué no se suman las horas?", message: "Porque las tareas avanzan en paralelo. Sumar sirve para saber el trabajo total, no el tiempo que pasa." }],
      },
    },
    {
      title: "Reparte las tareas",
      done: solved,
      tutor: {
        say: ["Reparte las seis tareas entre Alba, Bruno y Carla para que el proyecto termine lo antes posible."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Son 18 h entre tres personas: lo mejor es que nadie pase de 6 h." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-06" title="Planificación del trabajo y reparto de tareas" level="Tecnología · 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · dividir, ordenar y asignar">Planificar antes de actuar</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El proyecto se divide en tareas pequeñas y concretas, y se estima cuánto dura cada una.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Algunas dependen de otras: no se puede pintar una pieza antes de lijarla.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Cada tarea tiene un responsable. Las que no dependen entre sí pueden hacerse a la vez.</p>
                    <Note tone="blue">Lijar → pintar es una dependencia: el orden no se puede cambiar.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tareas de un proyecto con sus dependencias">
                    <Card x={90} y={100} w={110} h={40} label="cortar" color={C.ink} />
                    <Card x={240} y={100} w={110} h={40} label="lijar" color={C.ink} />
                    <Card x={390} y={100} w={110} h={40} label="pintar" color={C.ink} />
                    <Card x={240} y={220} w={140} h={40} label="memoria" color={C.ink} />
                    {beat >= 1 && <Link x1={145} y1={100} x2={185} y2={100} color={C.curve} />}
                    {beat >= 1 && <Link x1={295} y1={100} x2={335} y2={100} color={C.curve} />}
                    {beat >= 2 && (
                      <text x={240} y={60} textAnchor="middle" fontSize={12} fill={C.tangent}>
                        Bruno: cortar, lijar y pintar, en este orden
                      </text>
                    )}
                    {beat >= 2 && (
                      <text x={240} y={268} textAnchor="middle" fontSize={12} fill={C.tangent}>
                        Carla, a la vez que Bruno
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
              <PageHeading eyebrow="Explicar · acaba quien más trabaja">Trabajar a la vez</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Alba trabaja 7 h, Bruno 5 h y Carla 4 h, las tres a la vez. Entre las tres suman 16 h de trabajo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Pero el equipo termina a las 7 h, cuando acaba Alba. Un reparto desigual alarga el proyecto.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Diagrama de barras con el trabajo de tres personas">
                    {[7, 5, 4].map((h, p) => (
                      <g key={p}>
                        <text x={X0 - 8} y={ROW(p) + 5} textAnchor="end" fontSize={13} fill={C.ink}>
                          {PEOPLE[p]}
                        </text>
                        <rect x={X0} y={ROW(p) - 16} width={h * 40} height={32} rx={4} fill={`${C.secant}44`} stroke={C.ink} />
                        <text x={X0 + h * 40 - 8} y={ROW(p) + 5} textAnchor="end" fontSize={12} fill={C.ink}>
                          {`${h} h`}
                        </text>
                      </g>
                    ))}
                    {beat >= 1 && <line x1={X0 + 280} x2={X0 + 280} y1={40} y2={260} stroke={C.curve} strokeWidth={2} strokeDasharray="5 4" />}
                    {beat >= 1 && (
                      <text x={X0 + 280} y={282} textAnchor="middle" fontSize={13} fill={C.curve}>
                        el equipo acaba a las 7 h
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reparte las tareas</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Seis tareas suman 18 h. Repártelas entre Alba, Bruno y Carla, que trabajan a la vez, para que el proyecto acabe lo antes posible.</p>
                <p className="nb-caption">Pulsa una tarea para pasarla a la persona de la fila de abajo (desde Carla vuelve a Alba).</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: reparto de seis tareas entre tres personas">
                  {PEOPLE.map((p, k) => (
                    <g key={p}>
                      <text x={X0 - 8} y={ROW(k) + 5} textAnchor="end" fontSize={13} fill={C.ink}>
                        {p}
                      </text>
                      <line x1={X0} x2={X0 + 18 * HX} y1={ROW(k) + 20} y2={ROW(k) + 20} stroke={C.muted} strokeWidth={0.8} />
                    </g>
                  ))}
                  {TASKS.map((t, i) => (
                    <g
                      key={t.name}
                      role="button"
                      tabIndex={0}
                      aria-label={`${t.name}, ${t.h} h: ${PEOPLE[state.who[i]]}`}
                      style={{ cursor: "pointer" }}
                      onClick={() => rotate(i)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          rotate(i);
                        }
                      }}
                    >
                      <rect x={X0 + starts[i] * HX + 1} y={ROW(state.who[i]) - 16} width={t.h * HX - 2} height={32} rx={4} fill={`${solved ? C.tangent : C.secant}44`} stroke={C.ink} />
                      <text x={X0 + (starts[i] + t.h / 2) * HX} y={ROW(state.who[i]) + 4} textAnchor="middle" fontSize={10} fill={C.ink}>
                        {t.name}
                      </text>
                    </g>
                  ))}
                  <line x1={X0 + end * HX} x2={X0 + end * HX} y1={40} y2={250} stroke={solved ? C.tangent : C.curve} strokeWidth={2} strokeDasharray="5 4" />
                  <text x={Math.min(X0 + end * HX, 440)} y={274} textAnchor="middle" fontSize={13} fill={solved ? C.tangent : C.curve}>
                    {`acaba a las ${end} h`}
                  </text>
                  <text x={X0} y={300} fontSize={12} fill={C.muted}>
                    {`Alba ${l[0]} h · Bruno ${l[1]} h · Carla ${l[2]} h`}
                  </text>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

"use client";

import type { PointerEvent } from "react";
import { useRef, useState } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import {
  Badge,
  CadBackdrop,
  ForceArrow,
  q,
  TecDefs,
  ToggleChip,
  TPAL,
  useLiveClock,
  useTecId,
} from "./dibujo-tec";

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

const TASK_COLORS = [TPAL.woodStroke, TPAL.woodStroke, TPAL.woodStroke, TPAL.blueprint, TPAL.blueprint, TPAL.accent] as const;
const TASK_BG = [TPAL.woodLight, TPAL.woodLight, TPAL.woodLight, TPAL.blueprintSoft, TPAL.blueprintSoft, TPAL.accentSoft] as const;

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

/** Diagrama Gantt del reto: 20 px por hora. */
const X0 = 78;
const HX = 20;
const ROW = (p: number) => 84 + p * 60;

function laneFromY(y: number): number {
  if (y < 114) return 0;
  if (y < 174) return 1;
  return 2;
}

export default function L06Planificacion() {
  const svgId = useTecId();
  const [state, setState] = useNotebookState("tec1-06", INITIAL, validate);
  const [simulating, setSimulating] = useState(false);

  const result = state.checked ? checkPlan(state.who) : null;
  const solved = result?.ok === true;
  const l = loads(state.who);
  const end = Math.max(...l);
  const starts = TASKS.map((_, i) => TASKS.reduce((sum, t, j) => sum + (j < i && state.who[j] === state.who[i] ? t.h : 0), 0));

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
        say: ["Arrastra las barras entre carriles o púlsalas para equilibrar las horas del equipo."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Son 18 h entre tres personas: lo mejor es que nadie pase de 6 h." }],
      },
    },
  ];

  const resetAll = () => {
    setSimulating(false);
    setState(INITIAL);
  };

  return (
    <Notebook lessonId="tec1-06" title="Planificación del trabajo y reparto de tareas" level="Tecnología; 1.º ESO" pages={pages} onReset={resetAll}>
      {(page, beat) => (
        <L06Body
          svgId={svgId}
          page={page}
          beat={beat}
          state={state}
          setState={setState}
          result={result}
          solved={solved}
          l={l}
          end={end}
          starts={starts}
          simulating={simulating}
          setSimulating={setSimulating}
        />
      )}
    </Notebook>
  );
}

function L06Body({
  svgId,
  page,
  beat,
  state,
  setState,
  result,
  solved,
  l,
  end,
  starts,
  simulating,
  setSimulating,
}: {
  svgId: string;
  page: number;
  beat: number;
  state: State;
  setState: (updater: State | ((prev: State) => State)) => void;
  result: { ok: boolean; message: string } | null;
  solved: boolean;
  l: number[];
  end: number;
  starts: number[];
  simulating: boolean;
  setSimulating: (v: boolean | ((p: boolean) => boolean)) => void;
}) {
  const dragRef = useRef<{ idx: number; startY: number; moved: boolean } | null>(null);
  const t = useLiveClock(page <= 1 || simulating, 1);

  const rotate = (i: number) =>
    setState((s) => ({ who: s.who.map((w, j) => (j === i ? (w + 1) % 3 : w)), checked: false }));

  const assignLane = (i: number, lane: number) =>
    setState((s) => (s.who[i] === lane ? s : { who: s.who.map((w, j) => (j === i ? lane : w)), checked: false }));

  const localY = (e: PointerEvent<SVGGElement>) => {
    const svg = e.currentTarget.ownerSVGElement;
    const matrix = svg?.getScreenCTM?.();
    if (!svg || !matrix) return null;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    return pt.matrixTransform(matrix.inverse()).y;
  };

  if (page === 0) {
    const progress = (t * 0.25) % 1;
    const seriesX = q(52 + progress * 374);
    return (
      <>
        <PageHeading eyebrow="Explicar; dividir, ordenar y asignar">Planificar antes de actuar</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>El proyecto se divide en tareas pequeñas y medibles, estimando cuánto tarda cada una.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Algunas tienen dependencia estricta: no se puede barnizar o pintar antes de lijar la pieza.</p>
            </Reveal>
            <Reveal at={2} beat={beat}>
              <p>Cada tarea tiene un responsable. Las que son independientes avanzan en paralelo y ahorran tiempo.</p>
              <Note tone="blue">Lijar → pintar es una dependencia: el orden no se puede invertir.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Secuencia de tareas dependientes frente a tarea en paralelo">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Dependencias y trabajo en paralelo" />

              {/* Carril 1: Bruno (dependencias secuenciales) */}
              <rect x={24} y={48} width={432} height={96} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1} />
              <text x={36} y={67} fontSize={10} fontWeight={700} fill={TPAL.woodStroke}>
                RUTA DE TALLER (ORDEN OBLIGATORIO)
              </text>

              {[
                { name: "1. Cortar", x: 96, c: TPAL.woodStroke },
                { name: "2. Lijar", x: 240, c: TPAL.woodStroke },
                { name: "3. Pintar", x: 384, c: TPAL.warn },
              ].map((step) => (
                <g key={step.name}>
                  <rect x={step.x - 48} y={82} width={96} height={44} rx={7} fill={TPAL.woodLight} stroke={step.c} strokeWidth={1.4} />
                  <text x={step.x} y={108} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TPAL.ink}>
                    {step.name}
                  </text>
                </g>
              ))}
              {beat >= 1 && (
                <g pointerEvents="none">
                  <ForceArrow x1={146} y1={104} x2={190} y2={104} color={TPAL.blueprint} width={2} />
                  <ForceArrow x1={290} y1={104} x2={334} y2={104} color={TPAL.blueprint} width={2} />
                </g>
              )}

              {/* Carril 2: Carla en paralelo */}
              <rect x={24} y={162} width={432} height={86} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1} />
              <text x={36} y={181} fontSize={10} fontWeight={700} fill={TPAL.ok}>
                EN PARALELO (SIN DEPENDENCIA CON EL CORTE)
              </text>
              <rect x={48} y={194} width={160} height={40} rx={7} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1.4} />
              <text x={128} y={218} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TPAL.ok}>
                Redactar memoria y planos
              </text>

              {beat >= 2 && (
                <g pointerEvents="none">
                  <Badge x={346} y={214} text="Bruno: taller · Carla: documentación" tone="ok" w={206} />
                  {/* Línea de tiempo viva */}
                  <line x1={seriesX} x2={seriesX} y1={74} y2={240} stroke={TPAL.blueprint} strokeWidth={1.6} strokeDasharray="4 3" />
                </g>
              )}

              <Badge x={240} y={282} text={beat >= 2 ? "Mientras se corta y lija, la memoria ya avanza" : "Cada tarea espera a su anterior"} tone="blue" />
            </svg>
          </div>
        </div>
      </>
    );
  }

  if (page === 1) {
    const sweepH = (t * 1.4) % 7;
    const sweepX = q(X0 + sweepH * 46);
    const data = [
      { name: "Alba", h: 7, c: TPAL.warn },
      { name: "Bruno", h: 5, c: TPAL.blueprint },
      { name: "Carla", h: 4, c: TPAL.ok },
    ];
    return (
      <>
        <PageHeading eyebrow="Explicar; acaba quien más trabaja">Trabajar a la vez</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Alba tiene 7 h de trabajo, Bruno 5 h y Carla 4 h, trabajando a la vez. Entre las tres suman 16 h de esfuerzo.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Pero el equipo termina a las 7 h, cuando acaba Alba. Carla y Bruno quedan parados esperando.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Diagrama Gantt animado mostrando el cuello de botella de un reparto desigual">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Diagrama de Gantt · cuello de botella" />

              {/* Regla horaria 0..7 h */}
              {Array.from({ length: 8 }, (_, hr) => {
                const x = X0 + hr * 46;
                return (
                  <g key={hr} pointerEvents="none">
                    <line x1={x} x2={x} y1={56} y2={244} stroke={TPAL.panelBorder} strokeDasharray="3 3" />
                    <text x={x} y={50} textAnchor="middle" fontSize={10} fontWeight={600} fill={TPAL.muted}>
                      {`${hr} h`}
                    </text>
                  </g>
                );
              })}

              {data.map((d, p) => {
                const y = 78 + p * 56;
                const w = d.h * 46;
                const waitW = (7 - d.h) * 46;
                return (
                  <g key={d.name}>
                    <text x={X0 - 10} y={y + 18} textAnchor="end" fontSize={12} fontWeight={700} fill={TPAL.ink}>
                      {d.name}
                    </text>
                    <rect x={X0} y={y} width={w} height={30} rx={5} fill={d.c} fillOpacity={0.22} stroke={d.c} strokeWidth={1.6} />
                    <text x={X0 + w / 2} y={y + 19} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={d.c}>
                      {`${d.h} h`}
                    </text>
                    {beat >= 1 && waitW > 0 && (
                      <g pointerEvents="none">
                        <rect x={X0 + w} y={y + 4} width={waitW} height={22} rx={4} fill={`url(#${svgId}-warn-hatch)`} stroke={TPAL.muted} strokeDasharray="3 3" />
                        <text x={X0 + w + waitW / 2} y={y + 18} textAnchor="middle" fontSize={9.5} fontWeight={600} fill={TPAL.muted}>
                          {`espera ${7 - d.h} h`}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}

              {beat >= 1 && (
                <g pointerEvents="none">
                  <line x1={X0 + 7 * 46} x2={X0 + 7 * 46} y1={56} y2={252} stroke={TPAL.warn} strokeWidth={2.2} />
                  <line x1={sweepX} x2={sweepX} y1={56} y2={244} stroke={TPAL.blueprint} strokeWidth={1.5} strokeDasharray="4 2" />
                  <Badge x={360} y={280} text="El proyecto dura 7 h (cuello de botella: Alba)" tone="warn" />
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  const clockH = simulating ? Math.min(end, (t * 2.2) % (end + 1.5)) : 0;
  const clockX = q(X0 + clockH * HX);

  return (
    <>
      <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reparte las tareas</PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">Seis tareas suman 18 h. Repártelas entre Alba, Bruno y Carla, que trabajan a la vez, para que el proyecto acabe lo antes posible.</p>
          <p className="nb-caption">Arrastra cualquier barra a otro carril o púlsala para cambiarla de persona.</p>
          <div className="nb-controls" data-notebook-interactive>
            <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
          </div>
          <Feedback result={result} />
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tablero Gantt interactivo para repartir 6 tareas entre 3 personas">
            <TecDefs id={svgId} />
            <CadBackdrop id={svgId} title="Tablero Gantt · arrastra o pulsa cada tarea" />

            {/* Rejilla de horas 0..18 h */}
            {[0, 3, 6, 9, 12, 15, 18].map((hr) => {
              const x = X0 + hr * HX;
              return (
                <g key={hr} pointerEvents="none">
                  <line x1={x} x2={x} y1={54} y2={242} stroke={hr === BEST ? TPAL.ok : TPAL.panelBorder} strokeWidth={hr === BEST ? 1.4 : 0.9} strokeDasharray={hr === BEST ? "4 3" : "3 3"} />
                  <text x={x} y={48} textAnchor="middle" fontSize={9.5} fontWeight={hr === BEST ? 700 : 500} fill={hr === BEST ? TPAL.ok : TPAL.muted}>
                    {`${hr} h`}
                  </text>
                </g>
              );
            })}

            {/* Carriles por persona */}
            {PEOPLE.map((p, k) => {
              const y = ROW(k);
              const load = l[k]!;
              return (
                <g key={p}>
                  <rect x={X0} y={y - 19} width={18 * HX} height={38} rx={6} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={0.9} />
                  <text x={X0 - 10} y={y + 4} textAnchor="end" fontSize={12} fontWeight={700} fill={TPAL.ink}>
                    {p}
                  </text>
                  <text x={X0 - 10} y={y + 17} textAnchor="end" fontSize={9.5} fontWeight={600} fill={load === BEST ? TPAL.ok : load > BEST ? TPAL.warn : TPAL.muted}>
                    {`${load} h`}
                  </text>
                </g>
              );
            })}

            {/* Bloques arrastrables y pulsables */}
            {TASKS.map((task, i) => {
              const lane = state.who[i]!;
              const bx = X0 + starts[i]! * HX + 2;
              const bw = task.h * HX - 4;
              const by = ROW(lane) - 15;
              const bg = solved ? TPAL.okSoft : TASK_BG[i]!;
              const border = solved ? TPAL.ok : TASK_COLORS[i]!;

              return (
                <g
                  key={task.name}
                  role="button"
                  tabIndex={0}
                  aria-label={`${task.name}, ${task.h} h: ${PEOPLE[lane]}`}
                  data-notebook-interactive="true"
                  style={{ cursor: "grab" }}
                  onPointerDown={(e) => {
                    e.stopPropagation();
                    e.currentTarget.setPointerCapture?.(e.pointerId);
                    dragRef.current = { idx: i, startY: e.clientY, moved: false };
                  }}
                  onPointerMove={(e) => {
                    if (!dragRef.current || dragRef.current.idx !== i) return;
                    if (!e.currentTarget.hasPointerCapture?.(e.pointerId)) return;
                    if (Math.abs(e.clientY - dragRef.current.startY) > 8) {
                      dragRef.current.moved = true;
                    }
                    if (dragRef.current.moved) {
                      const y = localY(e);
                      if (y !== null) assignLane(i, laneFromY(y));
                    }
                  }}
                  onPointerUp={(e) => {
                    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
                      e.currentTarget.releasePointerCapture?.(e.pointerId);
                    }
                    if (dragRef.current?.idx === i && dragRef.current.moved) {
                      // Evitar que onClick vuelva a rotar inmediatamente después de arrastrar
                      setTimeout(() => {
                        dragRef.current = null;
                      }, 0);
                    }
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (dragRef.current?.idx === i && dragRef.current.moved) {
                      dragRef.current = null;
                      return;
                    }
                    dragRef.current = null;
                    rotate(i);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      e.stopPropagation();
                      rotate(i);
                    }
                  }}
                >
                  <rect x={bx} y={by} width={bw} height={30} rx={5} fill={bg} stroke={border} strokeWidth={1.5} />
                  <text x={bx + bw / 2} y={by + 13} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.ink} pointerEvents="none">
                    {task.name}
                  </text>
                  <text x={bx + bw / 2} y={by + 25} textAnchor="middle" fontSize={9} fontWeight={600} fill={border} pointerEvents="none">
                    {`${task.h} h`}
                  </text>
                </g>
              );
            })}

            {/* Línea vertical de finalización del proyecto */}
            <line x1={X0 + end * HX} x2={X0 + end * HX} y1={52} y2={244} stroke={solved ? TPAL.ok : TPAL.warn} strokeWidth={2.2} strokeDasharray="5 3" pointerEvents="none" />

            {/* Aguja animada de simulación de jornada */}
            {simulating && (
              <line x1={clockX} x2={clockX} y1={54} y2={242} stroke={TPAL.blueprint} strokeWidth={2} pointerEvents="none" />
            )}

            <ToggleChip
              x={24}
              y={274}
              w={146}
              label={simulating ? "Detener reloj" : "Simular jornada"}
              active={simulating}
              color={TPAL.blueprint}
              ariaLabel="Simular el avance de la jornada laboral en el diagrama Gantt"
              onClick={() => setSimulating((v) => !v)}
            />
            <Badge
              x={456}
              y={286}
              text={`Duración total: ${end} h (objetivo ${BEST} h)`}
              tone={end === BEST ? "ok" : "warn"}
              anchor="end"
            />
          </svg>
        </div>
      </div>
    </>
  );
}

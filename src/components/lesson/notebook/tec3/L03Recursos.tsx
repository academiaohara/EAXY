"use client";

import type { KeyboardEvent } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, ForceArrow, TPAL, TecDefs, q, useTecId } from "../tec1/dibujo-tec";
import { euros } from "../tec1/piezas";
import { Caption, Press } from "./piezas";

/** Tecnología 3.º ESO · 01 Desarrollo de proyectos · 3. Gestión de recursos: tiempo, materiales y costes. */

export type Task = { name: string; short: string; dur: number; deps: number[]; color: string };
/** Proyecto del reto: un reloj de pared con electrónica, hecho por dos personas. */
export const TASKS: Task[] = [
  { name: "Diseñar", short: "Diseñar", dur: 2, deps: [], color: TPAL.blueprint },
  { name: "Comprar", short: "Comp.", dur: 1, deps: [0], color: "#0e7490" },
  { name: "Cortar", short: "Cortar", dur: 3, deps: [1], color: TPAL.woodDark },
  { name: "Electrónica", short: "Electrónica", dur: 2, deps: [1], color: TPAL.accent },
  { name: "Pintar", short: "Pintar", dur: 2, deps: [2], color: "#be185d" },
  { name: "Montar", short: "Mont.", dur: 1, deps: [3, 4], color: TPAL.ok },
];
export const PEOPLE = ["Ana", "Leo"] as const;
export const DAYS = 11;
export const DEADLINE = 9;

export type Plan = { start: number[]; lane: number[] };

export const planEnd = (p: Plan) => Math.max(...TASKS.map((t, i) => p.start[i] + t.dur));

export type Problem = { kind: "overlap"; a: number; b: number; lane: number } | { kind: "dep"; task: number; dep: number };

/** Primer problema del plan: una persona con dos tareas a la vez o una tarea que empieza antes que su predecesora. */
export function planProblems(p: Plan): Problem[] {
  const out: Problem[] = [];
  TASKS.forEach((t, i) => {
    for (const d of t.deps) if (p.start[i] < p.start[d] + TASKS[d].dur) out.push({ kind: "dep", task: i, dep: d });
  });
  for (let a = 0; a < TASKS.length; a += 1)
    for (let b = a + 1; b < TASKS.length; b += 1)
      if (p.lane[a] === p.lane[b] && p.start[a] < p.start[b] + TASKS[b].dur && p.start[b] < p.start[a] + TASKS[a].dur) out.push({ kind: "overlap", a, b, lane: p.lane[a] });
  return out;
}

export function checkPlan(p: Plan) {
  const problems = planProblems(p);
  const first = problems[0];
  if (first?.kind === "dep") {
    const t = TASKS[first.task];
    const d = TASKS[first.dep];
    return { ok: false, message: `${t.name} empieza el día ${p.start[first.task] + 1}, pero ${d.name} no acaba hasta el día ${p.start[first.dep] + d.dur}: no se puede empezar sin terminar lo anterior.` };
  }
  if (first?.kind === "overlap")
    return { ok: false, message: `${PEOPLE[first.lane]} tiene ${TASKS[first.a].name} y ${TASKS[first.b].name} a la vez: una persona no puede hacer dos tareas el mismo día.` };
  const end = planEnd(p);
  if (end > DEADLINE) return { ok: false, message: `El plan funciona, pero el reloj está listo el día ${end} y el plazo es el día ${DEADLINE}. Busca tareas que puedan ir en paralelo y dáselas a la otra persona.` };
  return { ok: true, message: `El reloj está listo el día ${end}. La electrónica va en paralelo con el corte y la pintura; el camino crítico es Diseñar, Comprar, Cortar, Pintar y Montar.` };
}

type State = Plan & { sel: number | null; checked: boolean };
const INITIAL: State = { start: [0, 2, 3, 6, 8, 10], lane: [0, 0, 0, 0, 0, 0], sel: null, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const okStart = Array.isArray(s.start) && s.start.length === TASKS.length && s.start.every((v, i) => Number.isInteger(v) && v >= 0 && v + TASKS[i].dur <= DAYS);
  const okLane = Array.isArray(s.lane) && s.lane.length === TASKS.length && s.lane.every((v) => v === 0 || v === 1);
  if (!okStart || !okLane) return INITIAL;
  const sel = typeof s.sel === "number" && Number.isInteger(s.sel) && s.sel >= 0 && s.sel < TASKS.length ? s.sel : null;
  return { start: s.start as number[], lane: s.lane as number[], sel, checked: s.checked === true };
};

function ResourcesScene({ beat }: { beat: number }) {
  const id = useTecId();
  const items = [
    { x: 40, y: 60, t: "Materiales", s: "madera; componentes; filamento", at: 0 },
    { x: 290, y: 60, t: "Humanos", s: "personas y horas", at: 0 },
    { x: 24, y: 160, t: "Técnicos", s: "máquinas; herramientas", at: 1 },
    { x: 306, y: 160, t: "Económicos", s: "presupuesto disponible", at: 1 },
    { x: 165, y: 266, t: "Tiempo", s: "plazo de entrega", at: 1 },
  ];
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Los cinco recursos de un proyecto alrededor del proyecto">
      <TecDefs id={id} />
      <circle cx={240} cy={160} r={46} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={1.6} />
      <text x={240} y={156} textAnchor="middle" fontSize={12} fontWeight={700} fill={TPAL.accent}>
        proyecto
      </text>
      <text x={240} y={172} textAnchor="middle" fontSize={10} fill={TPAL.accent}>
        reloj de pared
      </text>
      {items.map((it) =>
        beat >= it.at ? (
          <g key={it.t}>
            <rect x={it.x} y={it.y - 18} width={150} height={40} rx={7} fill="#ffffff" stroke={TPAL.blueprint} />
            <text x={it.x + 75} y={it.y - 2} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TPAL.blueprintDark}>
              {it.t}
            </text>
            <text x={it.x + 75} y={it.y + 14} textAnchor="middle" fontSize={9.5} fill={TPAL.muted}>
              {it.s}
            </text>
          </g>
        ) : null,
      )}
      {beat >= 2 && <Badge x={240} y={226} text="planificar; medir; ajustar" tone="accent" />}
    </svg>
  );
}

function CostScene({ beat }: { beat: number }) {
  const id = useTecId();
  const k = 1.1;
  const parts = [
    { v: 40, t: "materiales", c: TPAL.woodDark, at: 0 },
    { v: 240, t: "20 h × 12 €/h", c: TPAL.blueprint, at: 0 },
    { v: 28, t: "indirectos 10 %", c: TPAL.muted, at: 1 },
    { v: 61.6, t: "margen 20 %", c: TPAL.ok, at: 2 },
  ];
  let x = 36;
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Barra del coste: materiales, mano de obra, indirectos y margen hasta el precio de venta">
      <TecDefs id={id} />
      {parts.map((p) => {
        const w = q(p.v * k);
        const x0 = x;
        x += w;
        if (beat < p.at) return null;
        return (
          <g key={p.t}>
            <rect x={x0} y={110} width={w} height={40} fill={p.c} fillOpacity={0.85} stroke="#ffffff" />
            <text x={q(x0 + w / 2)} y={w >= 60 ? 135 : 100} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={w >= 60 ? "#ffffff" : p.c}>
              {euros(p.v)}
            </text>
            <text x={q(x0 + w / 2)} y={p.v === 28 ? 186 : 168} textAnchor="middle" fontSize={10} fill={TPAL.ink}>
              {p.t}
            </text>
          </g>
        );
      })}
      {beat >= 1 && <Badge x={36} y={226} anchor="start" text="coste = (40 + 240) × 1,10 = 308,00 €" tone="blue" />}
      {beat >= 2 && <Badge x={36} y={262} anchor="start" text="precio = 308 × 1,20 = 369,60 €" tone="ok" />}
    </svg>
  );
}

const MINI = [
  { name: "Diseñar", s: 0, d: 1, crit: true },
  { name: "Comprar", s: 1, d: 1, crit: true },
  { name: "Cortar", s: 2, d: 2, crit: true },
  { name: "Lijar", s: 4, d: 1, crit: true },
  { name: "Imprimir soportes", s: 1, d: 3, crit: false },
  { name: "Montar", s: 5, d: 1, crit: true },
];

function CriticalScene({ beat }: { beat: number }) {
  const id = useTecId();
  const x0 = 150;
  const dw = 46;
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Diagrama de Gantt de una estantería con el camino crítico marcado">
      <TecDefs id={id} />
      <Caption x={20} y={26} text="Gantt de una estantería" />
      {Array.from({ length: 6 }, (_, d) => (
        <g key={d}>
          <line x1={x0 + d * dw} x2={x0 + d * dw} y1={44} y2={270} stroke={TPAL.panelBorder} strokeWidth={0.8} />
          <text x={x0 + d * dw + dw / 2} y={52} textAnchor="middle" fontSize={10} fill={TPAL.muted}>
            {d + 1}
          </text>
        </g>
      ))}
      {MINI.map((t, k) => {
        const y = 64 + k * 34;
        const on = beat >= 1 && t.crit;
        return (
          <g key={t.name}>
            <text x={x0 - 8} y={y + 16} textAnchor="end" fontSize={10.5} fill={TPAL.ink}>
              {t.name}
            </text>
            <rect x={x0 + t.s * dw + 2} y={y} width={t.d * dw - 4} height={22} rx={4} fill={on ? TPAL.warn : TPAL.blueprint} fillOpacity={on ? 0.85 : 0.6} />
            {beat >= 2 && !t.crit && <rect x={x0 + (t.s + t.d) * dw + 2} y={y} width={dw - 4} height={22} rx={4} fill="none" stroke={TPAL.blueprint} strokeDasharray="4 3" />}
          </g>
        );
      })}
      {beat >= 1 && <Badge x={240} y={292} text="camino crítico: 6 días" tone="warn" />}
      {beat >= 2 && <Badge x={x0 + 5 * dw + 4} y={211} text="holgura" tone="blue" anchor="start" />}
    </svg>
  );
}

const X0 = 80;
const DW = 34;
const ROW = [62, 104];
const BH = 30;

function GanttScene({ state, onChange }: { state: State; onChange: (patch: Partial<State>) => void }) {
  const id = useTecId();
  const problems = planProblems(state);
  const bad = new Set<number>();
  for (const pr of problems) {
    if (pr.kind === "dep") bad.add(pr.task);
    else {
      bad.add(pr.a);
      bad.add(pr.b);
    }
  }
  const end = planEnd(state);
  const tested = state.checked;
  const sel = state.sel;
  const moveTo = (i: number, lane: number, day: number) => {
    const s = Math.max(0, Math.min(DAYS - TASKS[i].dur, day));
    const start = state.start.map((v, j) => (j === i ? s : v));
    const lanes = state.lane.map((v, j) => (j === i ? lane : v));
    onChange({ start, lane: lanes, sel: i });
  };
  const onKey = (i: number) => (e: KeyboardEvent<SVGGElement>) => {
    const k = e.key;
    if (k === "Enter" || k === " ") onChange({ sel: sel === i ? null : i });
    else if (k === "ArrowLeft") moveTo(i, state.lane[i], state.start[i] - 1);
    else if (k === "ArrowRight") moveTo(i, state.lane[i], state.start[i] + 1);
    else if (k === "ArrowUp") moveTo(i, 0, state.start[i]);
    else if (k === "ArrowDown") moveTo(i, 1, state.start[i]);
    else return;
    e.preventDefault();
    e.stopPropagation();
  };
  const bx = (i: number) => X0 + state.start[i] * DW;
  const by = (i: number) => ROW[state.lane[i]] + 5;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label={`Diagrama de Gantt del reloj; termina el día ${end}`}>
      <TecDefs id={id} />
      {Array.from({ length: DAYS }, (_, d) => (
        <text key={d} x={X0 + d * DW + DW / 2} y={54} textAnchor="middle" fontSize={10} fill={TPAL.muted}>
          {d + 1}
        </text>
      ))}
      <text x={X0 - 8} y={30} textAnchor="end" fontSize={9.5} fontWeight={700} fill={TPAL.muted}>
        DÍA
      </text>
      {PEOPLE.map((p, lane) => (
        <g key={p}>
          <text x={X0 - 10} y={ROW[lane] + 25} textAnchor="end" fontSize={12} fontWeight={700} fill={TPAL.ink}>
            {p}
          </text>
          {Array.from({ length: DAYS }, (_, d) => (
            <Press key={d} label={`${p}, día ${d + 1}`} disabled={sel === null} onPress={() => sel !== null && moveTo(sel, lane, d)}>
              <rect x={X0 + d * DW} y={ROW[lane]} width={DW} height={40} fill={sel !== null ? "#ffffff" : TPAL.panel} stroke={TPAL.panelBorder} strokeWidth={0.8} />
            </Press>
          ))}
        </g>
      ))}
      {/* plazo y fin */}
      <line x1={X0 + DEADLINE * DW} x2={X0 + DEADLINE * DW} y1={40} y2={152} stroke={TPAL.ok} strokeWidth={2} strokeDasharray="5 3" />
      <text x={X0 + DEADLINE * DW - 4} y={164} textAnchor="end" fontSize={10} fontWeight={700} fill={TPAL.ok}>
        plazo
      </text>
      <line x1={X0 + end * DW} x2={X0 + end * DW} y1={40} y2={168} stroke={tested ? (end <= DEADLINE && !problems.length ? TPAL.ok : TPAL.warn) : TPAL.ink} strokeWidth={1.6} />
      <text x={X0 + end * DW + (end >= 9 ? -4 : 4)} y={178} textAnchor={end >= 9 ? "end" : "start"} fontSize={10} fontWeight={700} fill={TPAL.ink}>
        {`fin: día ${end}`}
      </text>
      {/* flechas de dependencia de la tarea elegida */}
      {sel !== null &&
        TASKS.flatMap((t, i) => t.deps.filter((d) => i === sel || d === sel).map((d) => [d, i] as const)).map(([d, i]) => {
          const xa = bx(d) + TASKS[d].dur * DW;
          const ya = by(d) + BH / 2;
          const xb = bx(i);
          const yb = by(i) + BH / 2;
          const ok = xb >= xa;
          return <path key={`${d}-${i}`} d={`M${xa},${ya} C${xa + 14},${ya} ${xb - 14},${yb} ${xb},${yb}`} fill="none" stroke={ok ? TPAL.ink : TPAL.warn} strokeWidth={1.4} strokeDasharray={ok ? undefined : "4 3"} pointerEvents="none" />;
        })}
      {/* tareas */}
      {TASKS.map((t, i) => {
        const x = bx(i);
        const y = by(i);
        const w = t.dur * DW;
        const isBad = bad.has(i);
        return (
          <g
            key={t.name}
            role="button"
            tabIndex={0}
            aria-label={`${t.name}: ${PEOPLE[state.lane[i]]}, empieza el día ${state.start[i] + 1}`}
            aria-pressed={sel === i}
            data-notebook-interactive="true"
            style={{ cursor: "pointer" }}
            onClick={(e) => {
              e.stopPropagation();
              onChange({ sel: sel === i ? null : i });
            }}
            onKeyDown={onKey(i)}
          >
            <rect x={x + 2} y={y} width={w - 4} height={BH} rx={5} fill={t.color} fillOpacity={0.86} stroke={sel === i ? TPAL.ink : isBad ? TPAL.warn : "#ffffff"} strokeWidth={sel === i || isBad ? 2.4 : 1} />
            {isBad && <rect x={x + 2} y={y} width={w - 4} height={BH} rx={5} fill={`url(#${id}-warn-hatch)`} pointerEvents="none" />}
            <text x={x + w / 2} y={y + 19} textAnchor="middle" fontSize={t.dur === 1 ? 9 : 10.5} fontWeight={700} fill="#ffffff" pointerEvents="none">
              {t.short}
            </text>
          </g>
        );
      })}
      {/* tareas y dependencias */}
      <Caption x={28} y={190} text="Tareas; duración y orden" />
      {TASKS.map((t, i) => {
        const col = i % 2;
        const row = Math.floor(i / 2);
        const x = 28 + col * 222;
        const y = 200 + row * 30;
        return (
          <g key={t.name} pointerEvents="none">
            <rect x={x} y={y} width={12} height={12} rx={2} fill={t.color} />
            <text x={x + 18} y={y + 10.5} fontSize={10.5} fontWeight={700} fill={TPAL.ink}>
              {`${t.name}; ${t.dur} ${t.dur === 1 ? "día" : "días"}`}
            </text>
            <text x={x + 18} y={y + 23} fontSize={9.5} fill={TPAL.muted}>
              {t.deps.length ? `después de ${t.deps.map((d) => TASKS[d].name).join(" y ")}` : "primera tarea"}
            </text>
          </g>
        );
      })}
      {tested && problems.length === 0 && end <= DEADLINE && <ForceArrow x1={X0} y1={36} x2={q(X0 + end * DW)} y2={36} color={TPAL.ok} width={2} />}
    </svg>
  );
}

export default function L03Recursos() {
  const [state, setState] = useNotebookState("tec3-03", INITIAL, validate);
  const result = state.checked ? checkPlan(state) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Los recursos de un proyecto",
      beats: 3,
      tutor: { say: ["Gestionar un proyecto es repartir bien cinco recursos: materiales, personas, máquinas, dinero y tiempo."] },
    },
    {
      title: "Coste y precio de venta",
      beats: 3,
      tutor: {
        say: ["El coste suma lo que se gasta; el precio añade un margen sobre el coste."],
        doubts: [{ id: "indirectos", label: "¿Qué son los indirectos?", message: "Gastos que no son de una pieza concreta: luz del taller, desgaste de las máquinas, transporte." }],
      },
    },
    {
      title: "El camino crítico",
      beats: 3,
      tutor: {
        say: ["El camino crítico es la cadena de tareas que no puede retrasarse sin retrasar todo el proyecto."],
        doubts: [{ id: "holgura", label: "¿Qué es la holgura?", message: "Los días que una tarea puede retrasarse sin mover la fecha de entrega. Las tareas críticas no tienen holgura." }],
      },
    },
    {
      title: "Planifica el reloj entre dos personas",
      done: solved,
      tutor: {
        say: ["Pulsa una tarea y después la casilla donde quieres que empiece. Con Ejecutar se pone el plan en marcha."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "La electrónica solo necesita que esté comprado el material: puede hacerla Leo mientras Ana corta." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec3-03" title="Gestión de recursos" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; recursos">Los recursos de un proyecto</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Los <strong>materiales</strong> se consumen al fabricar. Los <strong>humanos</strong> son las personas y las horas que dedican.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Los <strong>técnicos</strong> son máquinas, herramientas y programas. Los <strong>económicos</strong>, el presupuesto. Y el <strong>tiempo</strong>, el plazo.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Gestionarlos es planificar, medir lo que se gasta y ajustar para cumplir el plazo y el presupuesto.</p>
                  </Reveal>
                </div>
                <div>
                  <ResourcesScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; costes">Coste y precio de venta</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Los costes directos son los materiales (40 €) y la mano de obra: 20 h a 12 €/h, 240 €.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Los indirectos se suman como un porcentaje. Con un 10 %, el coste total es 308 €.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>El precio de venta añade un margen sobre el coste: con un 20 %, 369,60 €.</p>
                    <Note tone="blue">Si el coste supera el presupuesto, primero se busca dónde ahorrar: material más barato, menos horas o un diseño más sencillo.</Note>
                  </Reveal>
                </div>
                <div>
                  <CostScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; el tiempo">El camino crítico</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En un <strong>diagrama de Gantt</strong>, cada tarea es una barra: empieza cuando acaban las tareas de las que depende.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La cadena más larga de tareas encadenadas es el <strong>camino crítico</strong>. Marca la duración mínima del proyecto: 6 días.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Imprimir los soportes va en paralelo y tiene un día de <strong>holgura</strong>: puede retrasarse uno sin mover la entrega.</p>
                  </Reveal>
                </div>
                <div>
                  <CriticalScene beat={beat} />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; planificar y ejecutar">Planifica el reloj entre dos personas</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Ana y Leo deben tener el reloj listo el día {DEADLINE}. Ahora Ana lo hace todo y acaba el día 11.</p>
                <p className="nb-caption">Pulsa una tarea y después la casilla de la persona y el día en que empieza. Con la tarea elegida, las flechas también la mueven.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton label="Ejecutar" onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <GanttScene state={state} onChange={(patch) => setState((s) => ({ ...s, ...patch, checked: false }))} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

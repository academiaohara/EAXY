"use client";

import { useState, type KeyboardEvent } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { euros } from "../tec1/piezas";
import { SvgButton } from "../tec1/robot";
import { Badge, CadBackdrop, TPAL, TecDefs, ToggleChip, q, useLiveClock, useTecId } from "../tec1/dibujo-tec";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";

/** Tecnología 2.º ESO · 01 Proyecto tecnológico · 4. Planificación: diagrama de Gantt y presupuesto. */

export function projectDuration(t3Start: number) {
  return Math.max(5, t3Start + 2) + 3;
}

export function projectCost(slats: number, motor: number) {
  return slats * 2 + (motor === 0 ? 5 : 8);
}

export function checkPlan(t3Start: number, slats: number, motor: number) {
  const dur = projectDuration(t3Start);
  const cost = projectCost(slats, motor);
  if (dur > 8) {
    return { ok: false, message: `El proyecto tarda ${dur} días y el plazo máximo es 8 días: adelanta el cableado para paralelizarlo con el corte.` };
  }
  if (slats < 6) {
    return { ok: false, message: `Con ${slats} listones falta estructura: se necesitan al menos 6 listones.` };
  }
  if (cost > 18) {
    return { ok: false, message: `Cuesta ${euros(cost)} y el límite es 18,00 €: ajusta los listones o cambia al motor estándar.` };
  }
  return { ok: true, message: `Conseguido: entrega en ${dur} días con ${slats} listones y coste total de ${euros(cost)}.` };
}

type State = { t3Start: number; slats: number; motor: number; checked: boolean };
const INITIAL: State = { t3Start: 5, slats: 8, motor: 1, checked: false };
const inRange = (v: unknown, lo: number, hi: number) => typeof v === "number" && Number.isInteger(v) && v >= lo && v <= hi;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    t3Start: inRange(s.t3Start, 2, 6) ? (s.t3Start as number) : INITIAL.t3Start,
    slats: inRange(s.slats, 4, 8) ? (s.slats as number) : INITIAL.slats,
    motor: s.motor === 0 || s.motor === 1 ? s.motor : INITIAL.motor,
    checked: s.checked === true,
  };
};

function ParallelScene({ beat }: { beat: number }) {
  const id = useTecId();
  const t = useLiveClock(true, 0.9);
  const dayCursor = (t * 1.4) % 7;
  const cx = q(140 + (dayCursor / 7) * 280);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comparación entre tareas en serie y tareas en paralelo en un diagrama de Gantt">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Planificación · serie frente a paralelo" />

      {/* Rejilla de días 0..7 */}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((d) => {
        const x = q(140 + (d / 7) * 280);
        return (
          <g key={d}>
            <line x1={x} x2={x} y1={42} y2={266} stroke={TPAL.blueprintGrid} strokeWidth={1} />
            <text x={x} y={282} textAnchor="middle" fontSize={10} fill={TPAL.muted}>
              {`D${d}`}
            </text>
          </g>
        );
      })}

      {/* Cursor animado de tiempo */}
      <line x1={cx} x2={cx} y1={42} y2={266} stroke={TPAL.ok} strokeWidth={1.6} strokeDasharray="3 2" />

      {/* Bloque superior: En serie (7 días) */}
      <text x={32} y={58} fontSize={10.5} fontWeight={700} fill={TPAL.warn}>
        EN SERIE (7 días)
      </text>
      <text x={32} y={84} fontSize={10.5} fill={TPAL.ink}>
        Plano (2 d)
      </text>
      <rect x={140} y={70} width={80} height={18} rx={4} fill={TPAL.blueprint} />
      <text x={32} y={110} fontSize={10.5} fill={TPAL.ink}>
        Cortar (3 d)
      </text>
      <rect x={220} y={96} width={120} height={18} rx={4} fill={TPAL.copperMid} />
      <text x={32} y={136} fontSize={10.5} fill={TPAL.ink}>
        Cablear (2 d)
      </text>
      <rect x={340} y={122} width={80} height={18} rx={4} fill={TPAL.warn} />

      {beat >= 1 && (
        <g>
          <text x={32} y={172} fontSize={10.5} fontWeight={700} fill={TPAL.ok}>
            EN PARALELO (5 días)
          </text>
          <text x={32} y={198} fontSize={10.5} fill={TPAL.ink}>
            Plano (2 d)
          </text>
          <rect x={140} y={184} width={80} height={18} rx={4} fill={TPAL.blueprint} />
          <text x={32} y={224} fontSize={10.5} fill={TPAL.ink}>
            Cortar (3 d)
          </text>
          <rect x={220} y={210} width={120} height={18} rx={4} fill={TPAL.copperMid} />
          <text x={32} y={250} fontSize={10.5} fill={TPAL.ink}>
            Cablear (2 d)
          </text>
          <rect x={220} y={236} width={80} height={18} rx={4} fill={TPAL.ok} />
          <Badge x={378} y={298} text="−2 días ahorrados" tone="ok" w={132} />
        </g>
      )}
    </svg>
  );
}

function CriticalPathScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [delayed, setDelayed] = useState(false);
  const dOffset = delayed ? 2 : 0;
  const total = 9 + dOffset;
  const sx = (d: number) => q(134 + (d / 12) * 300);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Camino crítico y holgura en un diagrama de Gantt">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Camino crítico · impacto de un retraso" />

      <ToggleChip
        x={248}
        y={34}
        w={202}
        h={24}
        label={delayed ? "Quitar retraso (+0 d)" : "Retrasar Construcción +2 d"}
        active={delayed}
        color={TPAL.warn}
        ariaLabel="Retrasar tarea crítica"
        onClick={() => setDelayed((v) => !v)}
      />

      {[0, 3, 6, 9, 12].map((d) => (
        <g key={d}>
          <line x1={sx(d)} x2={sx(d)} y1={68} y2={236} stroke={TPAL.blueprintGrid} />
          <text x={sx(d)} y={252} textAnchor="middle" fontSize={10} fill={TPAL.muted}>
            {`D${d}`}
          </text>
        </g>
      ))}

      {/* Tareas */}
      <text x={28} y={92} fontSize={10.5} fontWeight={700} fill={TPAL.ink}>
        1. Diseño (3 d)
      </text>
      <rect x={sx(0)} y={78} width={q(sx(3) - sx(0))} height={20} rx={4} fill={TPAL.warn} />

      <text x={28} y={132} fontSize={10.5} fontWeight={700} fill={TPAL.ink}>
        2. Construcción
      </text>
      <rect x={sx(3)} y={118} width={q(sx(4 + dOffset) - sx(0))} height={20} rx={4} fill={TPAL.warn} />
      {delayed && <Badge x={sx(5.5)} y={128} text="+2 d" tone="warn" w={44} />}

      <text x={28} y={172} fontSize={10.5} fontWeight={700} fill={TPAL.ink}>
        3. Pruebas (2 d)
      </text>
      <rect x={sx(7 + dOffset)} y={158} width={q(sx(2) - sx(0))} height={20} rx={4} fill={TPAL.warn} />

      <text x={28} y={212} fontSize={10.5} fill={TPAL.blueprint}>
        4. Memoria (con holgura)
      </text>
      <rect x={sx(3)} y={198} width={q(sx(3) - sx(0))} height={20} rx={4} fill={TPAL.blueprint} />
      <rect x={sx(6)} y={198} width={q(sx(3 + dOffset) - sx(0))} height={20} rx={4} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeDasharray="3 2" />

      {/* Meta final */}
      <line x1={sx(total)} x2={sx(total)} y1={68} y2={236} stroke={delayed ? TPAL.warn : TPAL.ok} strokeWidth={2} />
      <Badge x={240} y={286} text={beat >= 1 || delayed ? `Entrega final: día ${total} (${delayed ? "se retrasa todo" : "en camino crítico"})` : `Entrega: día ${total}`} tone={delayed ? "warn" : "ok"} w={320} />
    </svg>
  );
}

function BudgetScene({ beat }: { beat: number }) {
  const id = useTecId();

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cálculo de presupuesto por partidas">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Presupuesto · cantidad por precio" />

      <rect x={28} y={40} width={424} height={172} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.2} />
      <text x={44} y={62} fontSize={10} fontWeight={700} fill={TPAL.muted}>
        MATERIAL
      </text>
      <text x={228} y={62} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.muted}>
        CANT.
      </text>
      <text x={306} y={62} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.muted}>
        UNITARIO
      </text>
      <text x={402} y={62} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.blueprint}>
        SUBTOTAL
      </text>
      <line x1={38} x2={442} y1={70} y2={70} stroke={TPAL.panelBorder} />

      <text x={44} y={98} fontSize={12} fontWeight={600} fill={TPAL.ink}>
        Listones de pino
      </text>
      <text x={228} y={98} textAnchor="middle" fontSize={12} fill={TPAL.ink}>
        6
      </text>
      <text x={306} y={98} textAnchor="middle" fontSize={12} fill={TPAL.ink}>
        1,50 €
      </text>
      <text x={402} y={98} textAnchor="middle" fontSize={12} fontWeight={700} fill={TPAL.blueprint}>
        9,00 €
      </text>

      <text x={44} y={132} fontSize={12} fontWeight={600} fill={TPAL.ink}>
        Botes de cola blanca
      </text>
      <text x={228} y={132} textAnchor="middle" fontSize={12} fill={TPAL.ink}>
        2
      </text>
      <text x={306} y={132} textAnchor="middle" fontSize={12} fill={TPAL.ink}>
        3,00 €
      </text>
      <text x={402} y={132} textAnchor="middle" fontSize={12} fontWeight={700} fill={TPAL.ok}>
        6,00 €
      </text>

      <line x1={38} x2={442} y1={154} y2={154} stroke={TPAL.panelBorder} />
      <text x={44} y={184} fontSize={13} fontWeight={700} fill={TPAL.ink}>
        Total materiales
      </text>
      <Badge x={402} y={180} text="15,00 €" tone="ok" w={86} />

      {beat >= 1 && (
        <g>
          <text x={44} y={244} fontSize={10.5} fontWeight={700} fill={TPAL.muted}>
            REPARTO DEL COSTE
          </text>
          <rect x={44} y={256} width={235} height={18} rx={4} fill={TPAL.blueprint} />
          <rect x={283} y={256} width={155} height={18} rx={4} fill={TPAL.ok} />
          <text x={160} y={269} textAnchor="middle" fontSize={10} fontWeight={700} fill="#ffffff">
            madera 60 %
          </text>
          <text x={360} y={269} textAnchor="middle" fontSize={10} fontWeight={700} fill="#ffffff">
            cola 40 %
          </text>
        </g>
      )}
    </svg>
  );
}

function PlanChallengeScene({
  state,
  solved,
  onSet,
}: {
  state: State;
  solved: boolean;
  onSet: (patch: Partial<State>) => void;
}) {
  const id = useTecId();
  const dur = projectDuration(state.t3Start);
  const cost = projectCost(state.slats, state.motor);
  const sx = (d: number) => q(134 + (d / 11) * 290);
  const t4Start = Math.max(5, state.t3Start + 2);
  const planCard = (
    x: number,
    title: string,
    value: number,
    display: string,
    ariaLabel: string,
    min: number,
    max: number,
    stepLabel: string,
    color: string,
    apply: (next: number) => void,
  ) => {
    const cx = x + 104;
    const onKey = (e: KeyboardEvent<SVGGElement>) => {
      if (e.key === "ArrowRight" || e.key === "ArrowUp") {
        e.preventDefault();
        e.stopPropagation();
        apply(Math.min(max, value + 1));
      } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
        e.preventDefault();
        e.stopPropagation();
        apply(Math.max(min, value - 1));
      } else if (e.key === "Home") {
        e.preventDefault();
        e.stopPropagation();
        apply(min);
      } else if (e.key === "End") {
        e.preventDefault();
        e.stopPropagation();
        apply(max);
      }
    };
    return (
      <g key={title}>
        <rect x={x} y={246} width={208} height={50} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.2} />
        <text x={cx} y={261} textAnchor="middle" fontSize={9} fontWeight={700} fill={TPAL.muted}>
          {title}
        </text>
        <g
          role="button"
          tabIndex={value > min ? 0 : -1}
          aria-label={`Reducir ${title.toLowerCase()} ${stepLabel}`}
          aria-disabled={value <= min}
          data-notebook-interactive="true"
          style={{ cursor: value > min ? "pointer" : "default", opacity: value > min ? 1 : 0.45 }}
          onClick={(e) => {
            e.stopPropagation();
            if (value > min) apply(value - 1);
          }}
          onKeyDown={(e) => {
            if ((e.key === "Enter" || e.key === " ") && value > min) {
              e.preventDefault();
              e.stopPropagation();
              apply(value - 1);
            }
          }}
        >
          <rect x={x + 8} y={268} width={58} height={20} rx={5} fill="#ffffff" stroke={color} strokeWidth={1.3} />
          <text x={x + 37} y={282} textAnchor="middle" fontSize={10} fontWeight={700} fill={color} pointerEvents="none">
            {`− ${stepLabel}`}
          </text>
        </g>

        <g
          role="button"
          tabIndex={0}
          aria-label={ariaLabel}
          data-notebook-interactive="true"
          style={{ cursor: "ew-resize" }}
          onKeyDown={onKey}
        >
          <rect x={x + 72} y={268} width={64} height={20} rx={5} fill={`${color}18`} stroke={color} strokeWidth={1.1} />
          <text x={cx} y={282} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.ink} pointerEvents="none">
            {display}
          </text>
        </g>

        <g
          role="button"
          tabIndex={value < max ? 0 : -1}
          aria-label={`Aumentar ${title.toLowerCase()} ${stepLabel}`}
          aria-disabled={value >= max}
          data-notebook-interactive="true"
          style={{ cursor: value < max ? "pointer" : "default", opacity: value < max ? 1 : 0.45 }}
          onClick={(e) => {
            e.stopPropagation();
            if (value < max) apply(value + 1);
          }}
          onKeyDown={(e) => {
            if ((e.key === "Enter" || e.key === " ") && value < max) {
              e.preventDefault();
              e.stopPropagation();
              apply(value + 1);
            }
          }}
        >
          <rect x={x + 142} y={268} width={58} height={20} rx={5} fill="#ffffff" stroke={color} strokeWidth={1.3} />
          <text x={x + 171} y={282} textAnchor="middle" fontSize={10} fontWeight={700} fill={color} pointerEvents="none">
            {`+ ${stepLabel}`}
          </text>
        </g>
      </g>
    );
  };

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: ajustar Gantt y presupuesto del proyecto">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Planificación · ≤ 8 d y ≤ 18 €" />

      <Badge x={298} y={25} text={`plazo: ${dur} d`} tone={dur <= 8 ? "ok" : "warn"} w={82} />
      <Badge x={404} y={25} text={`coste: ${euros(cost)}`} tone={cost <= 18 && state.slats >= 6 ? "ok" : "warn"} w={106} />

      {/* Rejilla 0..11 días + límite 8 */}
      {[0, 2, 4, 6, 8, 10].map((d) => (
        <g key={d}>
          <line x1={sx(d)} x2={sx(d)} y1={46} y2={160} stroke={d === 8 ? TPAL.warn : TPAL.blueprintGrid} strokeWidth={d === 8 ? 1.8 : 1} strokeDasharray={d === 8 ? "4 3" : undefined} />
          <text x={sx(d)} y={174} textAnchor="middle" fontSize={9.5} fontWeight={d === 8 ? 700 : 400} fill={d === 8 ? TPAL.warn : TPAL.muted}>
            {`D${d}`}
          </text>
        </g>
      ))}

      {/* 4 tareas */}
      <text x={28} y={64} fontSize={10.5} fill={TPAL.ink}>
        1. Diseño (2 d)
      </text>
      <rect x={sx(0)} y={52} width={q(sx(2) - sx(0))} height={16} rx={3} fill={TPAL.blueprint} />

      <text x={28} y={90} fontSize={10.5} fill={TPAL.ink}>
        2. Cortar (3 d)
      </text>
      <rect x={sx(2)} y={78} width={q(sx(3) - sx(0))} height={16} rx={3} fill={TPAL.copperMid} />

      <text x={28} y={116} fontSize={10.5} fontWeight={700} fill={TPAL.accent}>
        3. Cablear (2 d)
      </text>
      <rect x={sx(state.t3Start)} y={104} width={q(sx(2) - sx(0))} height={16} rx={3} fill={TPAL.accent} />

      <text x={28} y={142} fontSize={10.5} fill={TPAL.ink}>
        4. Montar (3 d)
      </text>
      <rect x={sx(t4Start)} y={130} width={q(sx(3) - sx(0))} height={16} rx={3} fill={solved ? TPAL.ok : TPAL.steelStroke} />

      {/* Botón motor + barra presupuesto */}
      <SvgButton
        x={28}
        y={192}
        w={210}
        h={28}
        label={`motor: ${state.motor === 0 ? "estándar (5 €)" : "reforzado (8 €)"}`}
        aria={`motor: ${state.motor === 0 ? "estándar (5 €)" : "reforzado (8 €)"}`}
        onPress={() => onSet({ motor: state.motor === 0 ? 1 : 0 })}
        color={state.motor === 0 ? TPAL.ok : TPAL.warn}
      />
      <rect x={254} y={200} width={196} height={12} rx={4} fill="#e2e8f0" />
      <rect x={254} y={200} width={q(Math.min(196, (cost / 24) * 196))} height={12} rx={4} fill={cost <= 18 ? TPAL.ok : TPAL.warn} />
      <line x1={q(254 + (18 / 24) * 196)} x2={q(254 + (18 / 24) * 196)} y1={196} y2={216} stroke={TPAL.ink} strokeWidth={1.6} />
      <text x={q(254 + (18 / 24) * 196)} y={228} textAnchor="middle" fontSize={9} fontWeight={700} fill={TPAL.ink}>
        máx. 18 €
      </text>

      {planCard(24, "INICIO CABLEAR", state.t3Start, `Día ${state.t3Start}`, `inicio cablear: ${state.t3Start} d`, 2, 6, "1 d", TPAL.accent, (t3Start) => t3Start !== state.t3Start && onSet({ t3Start }))}
      {planCard(248, "LISTONES", state.slats, `${state.slats}`, `listones: ${state.slats}`, 4, 8, "1", TPAL.copperMid, (slats) => slats !== state.slats && onSet({ slats }))}
    </svg>
  );
}

export default function L04GanttPresupuesto() {
  const [state, setState] = useNotebookState("tec2-04", INITIAL, validate);
  const result = state.checked ? checkPlan(state.t3Start, state.slats, state.motor) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Tareas en serie y en paralelo",
      beats: 2,
      tutor: {
        say: ["Hacer en paralelo tareas independientes recorta el plazo sin trabajar más horas."],
        doubts: [{ id: "depende", label: "¿Todas pueden ir a la vez?", message: "No: no puedes montar piezas antes de cortarlas, pero sí cablear mientras otro miembro corta madera." }],
      },
    },
    {
      title: "El camino crítico",
      beats: 2,
      tutor: {
        say: ["Las tareas sin holgura forman el camino crítico: si una se retrasa, se retrasa toda la entrega."],
        doubts: [{ id: "holgura", label: "¿Qué es la holgura?", message: "Es el margen de días que puede retrasarse una tarea secundaria sin afectar a la fecha final." }],
      },
    },
    {
      title: "El presupuesto",
      beats: 2,
      tutor: {
        say: ["El presupuesto suma cantidad por precio unitario de cada material y permite ajustar antes de comprar."],
        doubts: [{ id: "imprevistos", label: "¿Conviene dejar margen?", message: "Sí, en taller siempre puede romperse una pieza o hacer falta un tornillo extra." }],
      },
    },
    {
      title: "Entrega en 8 días y ≤ 18 €",
      done: solved,
      tutor: {
        say: ["Paraleliza el cableado con el corte y ajusta listones (≥ 6) y motor para no pasar de 18,00 €."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Inicia el cableado en el día 2 o 3, usa 6 listones y elige el motor estándar (5 €)." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-04" title="Planificación: diagrama de Gantt y presupuesto" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; ordenar y simultanear">Tareas en serie y en paralelo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El diagrama de Gantt dibuja cada tarea como una barra horizontal sobre los días del proyecto.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si el equipo ejecuta tareas independientes al mismo tiempo (en paralelo), el proyecto termina días antes.</p>
                  </Reveal>
                </div>
                <div>
                  <ParallelScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; cadena sin holgura">El camino crítico</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El camino crítico es la cadena de tareas dependientes que marca la duración mínima del proyecto.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Simula un retraso de 2 días en Construcción y observa cómo arrastra la fecha final mientras la Memoria tiene holgura.</p>
                  </Reveal>
                </div>
                <div>
                  <CriticalPathScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; prever los gastos">El presupuesto</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un presupuesto multiplica la cantidad necesaria de cada material por su precio unitario y suma las partidas.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Calcularlo antes de construir evita quedarse sin fondos a mitad del montaje.</p>
                    <Note tone="blue">Si superas el límite, puedes reducir sobrantes o cambiar componentes caros.</Note>
                  </Reveal>
                </div>
                <div>
                  <BudgetScene beat={beat} />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Entrega en 8 días y ≤ 18 €</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Planifica el proyecto para entregarlo en ≤ 8 días y gastar ≤ 18,00 € llevando al menos 6 listones de madera.</p>
                <p className="nb-caption">Adelanta el cableado, ajusta el número de listones y selecciona el motor.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <PlanChallengeScene state={state} solved={solved} onSet={set} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

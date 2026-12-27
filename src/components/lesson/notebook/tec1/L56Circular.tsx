"use client";

import type { Dispatch, KeyboardEvent, SetStateAction } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { Badge, CadBackdrop, ForceArrow, IsoBlock, TPAL, TecDefs, q, useLiveClock, useTecId } from "./dibujo-tec";

/** Tecnología 1.º ESO · 08 Tecnología sostenible · 5. Reutilización y economía circular. */

/** Reto: de 100 kg de productos al año, reutilizar un r % y reciclar un c % de lo que se desecha
 *  hasta que al vertedero lleguen 20 kg o menos. */
export const TOTAL = 100;
export const LIMIT = 20;
export const MAX_REUSE = 50;
export const MAX_RECYCLE = 80;

export function flows(reuse: number, recycle: number) {
  const discarded = TOTAL - reuse;
  const recycled = (discarded * recycle) / 100;
  const landfill = discarded - recycled;
  return { reused: reuse, recycled, landfill, fresh: TOTAL - reuse - recycled };
}

type State = { reuse: number; recycle: number; checked: boolean };
const INITIAL: State = { reuse: 0, recycle: 20, checked: false };
const step10 = (v: unknown, max: number, fallback: number) => (typeof v === "number" && Number.isInteger(v / 10) && v >= 0 && v <= max ? v : fallback);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { reuse: step10(s.reuse, MAX_REUSE, INITIAL.reuse), recycle: step10(s.recycle, MAX_RECYCLE, INITIAL.recycle), checked: s.checked === true };
};

export function checkCircle(reuse: number, recycle: number) {
  const f = flows(reuse, recycle);
  if (f.landfill > LIMIT + 1e-9) return { ok: false, message: `Al vertedero llegan ${num(f.landfill)} kg, más de 20 kg. Reutiliza o recicla más.` };
  return { ok: true, message: `Conseguido: al vertedero llegan ${num(f.landfill)} kg y solo hacen falta ${num(f.fresh)} kg de materia prima nueva. Lo que antes era residuo vuelve a ser recurso.` };
}

/** Barra horizontal técnica con su etiqueta y cota. */
function Bar({ y, label, value, color }: { y: number; label: string; value: number; color: string }) {
  return (
    <g>
      <text x={24} y={y + 15} fontSize={11.5} fontWeight={600} fill={TPAL.ink}>
        {label}
      </text>
      <rect x={166} y={y + 1} width={260} height={20} rx={4} fill="#f1f5f9" stroke={TPAL.panelBorder} />
      <rect x={166} y={y + 1} width={q(value * 2.6)} height={20} rx={4} fill={color} fillOpacity={0.28} stroke={color} strokeWidth={1.5} />
      <text x={q(172 + value * 2.6)} y={y + 15} fontSize={11} fontWeight={700} fill={color}>
        {`${num(value)} kg`}
      </text>
    </g>
  );
}

function L56Body({
  page,
  beat,
  state,
  setState,
}: {
  page: number;
  beat: number;
  state: State;
  setState: Dispatch<SetStateAction<State>>;
}) {
  const id = useTecId();
  const t = useLiveClock(page === 0 || page === 1, 1.3);

  if (page === 0) {
    const stepX = 68 + ((t * 70) % 344);
    const linearSteps = ["extraer", "fabricar", "usar", "tirar"] as const;
    return (
      <>
        <PageHeading eyebrow="Explicar; extraer, fabricar, usar, tirar">Una economía en línea recta</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>La economía lineal sigue un camino de ida: se extraen materias primas, se fabrica, se usa y se tira.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Al principio se gastan recursos que se agotan; al final se acumulan residuos.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Economía lineal: extraer, fabricar, usar, tirar">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="MODELO LINEAL · CAMINO DE IDA" />

              <rect x={22} y={44} width={436} height={248} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
              <line x1={68} x2={412} y1={146} y2={146} stroke={TPAL.panelBorder} strokeWidth={6} strokeLinecap="round" />
              <circle cx={q(stepX)} cy={146} r={5} fill={TPAL.warn} />

              {linearSteps.map((s, k) => {
                const x = 68 + k * 114;
                const isEnd = k === 3;
                return (
                  <g key={s}>
                    {k > 0 && <ForceArrow x1={x - 66} y1={146} x2={x - 46} y2={146} color={TPAL.steelStroke} width={2} />}
                    <IsoBlock
                      x={x - 42}
                      y={124}
                      w={84}
                      h={44}
                      dx={5}
                      dy={-4}
                      frontFill={isEnd ? TPAL.warnSoft : TPAL.blueprintSoft}
                      topFill={isEnd ? "#ffedd5" : "#eff6ff"}
                      sideFill={isEnd ? "#fed7aa" : "#bfdbfe"}
                      stroke={isEnd ? TPAL.warn : TPAL.blueprint}
                    />
                    <text x={x} y={150} textAnchor="middle" fontSize={12} fontWeight={700} fill={isEnd ? TPAL.warn : TPAL.blueprintDark}>
                      {s}
                    </text>
                  </g>
                );
              })}

              {beat >= 1 && (
                <g>
                  <Badge x={102} y={84} text="recursos que se agotan" tone="warn" w={156} />
                  <Badge x={378} y={214} text="residuos acumulados" tone="warn" w={144} />
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  if (page === 1) {
    const orbitAngle = t * 1.1;
    const nodes = [
      { label: "fabricar", x: 240, y: 66, tone: "blue" as const, show: true },
      { label: "usar", x: 356, y: 162, tone: "blue" as const, show: true },
      { label: "reutilizar", x: 240, y: 258, tone: "ok" as const, show: true },
      { label: "reciclar", x: 124, y: 162, tone: "accent" as const, show: beat >= 1 },
    ];
    return (
      <>
        <PageHeading eyebrow="Explicar; el residuo vuelve a ser recurso">De línea a círculo</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>La economía circular diseña los productos para durar, repararse y desmontarse, y los reutiliza: ropa de segunda mano, envases retornables.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Lo que ya no se puede usar se recicla, y su material vuelve a la fábrica en lugar de sacar más de la naturaleza.</p>
              <Note tone="blue">Cuanto más se reutiliza y se recicla, menos materia prima nueva y menos residuos.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Economía circular: fabricar, usar, reutilizar y reciclar">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="CICLO CERRADO · RESIDUO → RECURSO" />

              <rect x={22} y={40} width={436} height={260} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
              <circle cx={240} cy={162} r={96} fill="none" stroke={TPAL.ok} strokeWidth={2.4} strokeDasharray="6 4" strokeDashoffset={q(-t * 28)} />

              {/* Partícula orbitando el ciclo circular */}
              <circle cx={q(240 + 96 * Math.cos(orbitAngle))} cy={q(162 + 96 * Math.sin(orbitAngle))} r={5.5} fill={TPAL.ok} />

              {nodes.map((n) =>
                n.show ? <Badge key={n.label} x={n.x} y={n.y} text={n.label} tone={n.tone} w={106} /> : null,
              )}

              <text x={240} y={166} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TPAL.ok}>
                flujo circular
              </text>
            </svg>
          </div>
        </div>
      </>
    );
  }

  const result = state.checked ? checkCircle(state.reuse, state.recycle) : null;
  const solved = result?.ok === true;
  const f = flows(state.reuse, state.recycle);
  const okLimit = f.landfill <= LIMIT + 1e-9;
  const changeReuse = (next: number) => {
    const clamped = Math.max(0, Math.min(MAX_REUSE, Math.round(next / 10) * 10));
    setState((s) => (s.reuse === clamped ? s : { ...s, reuse: clamped, checked: false }));
  };
  const changeRecycle = (next: number) => {
    const clamped = Math.max(0, Math.min(MAX_RECYCLE, Math.round(next / 10) * 10));
    setState((s) => (s.recycle === clamped ? s : { ...s, recycle: clamped, checked: false }));
  };
  const onReuseKey = (e: KeyboardEvent<SVGGElement>) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
    e.preventDefault();
    e.stopPropagation();
    const dir = e.key === "ArrowRight" || e.key === "ArrowUp" ? 10 : -10;
    changeReuse(state.reuse + dir);
  };
  const onRecycleKey = (e: KeyboardEvent<SVGGElement>) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
    e.preventDefault();
    e.stopPropagation();
    const dir = e.key === "ArrowRight" || e.key === "ArrowUp" ? 10 : -10;
    changeRecycle(state.recycle + dir);
  };

  return (
    <>
      <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Cierra el círculo</PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">Un barrio usa 100 kg de productos al año. Elige qué parte se reutiliza y qué parte de lo que se tira se recicla, para que al vertedero lleguen 20 kg o menos.</p>
          <p className="nb-caption">Ajusta los porcentajes con − / + (o flechas). Las barras cambian al momento.</p>
          <div className="nb-controls" data-notebook-interactive>
            <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
          </div>
          <Feedback result={result} />
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: reutilizar y reciclar para reducir el vertedero">
            <TecDefs id={id} />
            <CadBackdrop id={id} title="BALANCE DE FLUJO CIRCULAR · 100 kg/AÑO" />

            <rect x={16} y={38} width={448} height={164} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
            <Bar y={46} label="materia prima nueva" value={f.fresh} color={TPAL.copperMid} />
            <Bar y={78} label="reutilizado" value={f.reused} color={TPAL.ok} />
            <Bar y={110} label="reciclado" value={f.recycled} color={TPAL.blueprint} />
            <Bar y={142} label="vertedero" value={f.landfill} color={solved || okLimit ? TPAL.ok : TPAL.warn} />

            <line x1={q(166 + LIMIT * 2.6)} x2={q(166 + LIMIT * 2.6)} y1={138} y2={170} stroke={TPAL.ok} strokeWidth={2} strokeDasharray="4 3" />
            <Badge x={q(166 + LIMIT * 2.6)} y={184} text="máx. 20 kg" tone="ok" w={82} />

            {/* Mando izquierdo: REUTILIZAR */}
            <g>
              <rect x={20} y={250} width={206} height={46} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
              <text x={123} y={264} textAnchor="middle" fontSize={8.5} fontWeight={700} fill={TPAL.muted} pointerEvents="none">
                REUTILIZAR
              </text>
              <g
                role="button"
                tabIndex={state.reuse > 0 ? 0 : -1}
                aria-label="Reducir reutilización en 10 %"
                aria-disabled={state.reuse <= 0}
                data-notebook-interactive="true"
                style={{ cursor: state.reuse > 0 ? "pointer" : "default", opacity: state.reuse > 0 ? 1 : 0.45 }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (state.reuse > 0) changeReuse(state.reuse - 10);
                }}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && state.reuse > 0) {
                    e.preventDefault();
                    e.stopPropagation();
                    changeReuse(state.reuse - 10);
                  }
                }}
              >
                <rect x={30} y={269} width={54} height={22} rx={5} fill="#f8fafc" stroke={TPAL.ok} strokeWidth={1.2} />
                <text x={57} y={283.5} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.ok} pointerEvents="none">
                  − 10
                </text>
              </g>
              <g
                role="button"
                tabIndex={0}
                aria-label={`reutilizar: ${state.reuse} %`}
                data-notebook-interactive="true"
                style={{ cursor: "ew-resize" }}
                onKeyDown={onReuseKey}
              >
                <rect x={90} y={269} width={66} height={22} rx={5} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1.3} />
                <text x={123} y={283.5} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ink} pointerEvents="none">
                  {`${state.reuse} %`}
                </text>
              </g>
              <g
                role="button"
                tabIndex={state.reuse < MAX_REUSE ? 0 : -1}
                aria-label="Aumentar reutilización en 10 %"
                aria-disabled={state.reuse >= MAX_REUSE}
                data-notebook-interactive="true"
                style={{ cursor: state.reuse < MAX_REUSE ? "pointer" : "default", opacity: state.reuse < MAX_REUSE ? 1 : 0.45 }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (state.reuse < MAX_REUSE) changeReuse(state.reuse + 10);
                }}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && state.reuse < MAX_REUSE) {
                    e.preventDefault();
                    e.stopPropagation();
                    changeReuse(state.reuse + 10);
                  }
                }}
              >
                <rect x={162} y={269} width={54} height={22} rx={5} fill="#f8fafc" stroke={TPAL.ok} strokeWidth={1.2} />
                <text x={189} y={283.5} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.ok} pointerEvents="none">
                  + 10
                </text>
              </g>
            </g>

            {/* Mando derecho: RECICLAR LO TIRADO */}
            <g>
              <rect x={242} y={250} width={218} height={46} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
              <text x={351} y={264} textAnchor="middle" fontSize={8.5} fontWeight={700} fill={TPAL.muted} pointerEvents="none">
                RECICLAR LO TIRADO
              </text>
              <g
                role="button"
                tabIndex={state.recycle > 0 ? 0 : -1}
                aria-label="Reducir reciclaje en 10 %"
                aria-disabled={state.recycle <= 0}
                data-notebook-interactive="true"
                style={{ cursor: state.recycle > 0 ? "pointer" : "default", opacity: state.recycle > 0 ? 1 : 0.45 }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (state.recycle > 0) changeRecycle(state.recycle - 10);
                }}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && state.recycle > 0) {
                    e.preventDefault();
                    e.stopPropagation();
                    changeRecycle(state.recycle - 10);
                  }
                }}
              >
                <rect x={252} y={269} width={56} height={22} rx={5} fill="#f8fafc" stroke={TPAL.blueprint} strokeWidth={1.2} />
                <text x={280} y={283.5} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.blueprint} pointerEvents="none">
                  − 10
                </text>
              </g>
              <g
                role="button"
                tabIndex={0}
                aria-label={`reciclar lo tirado: ${state.recycle} %`}
                data-notebook-interactive="true"
                style={{ cursor: "ew-resize" }}
                onKeyDown={onRecycleKey}
              >
                <rect x={314} y={269} width={74} height={22} rx={5} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={1.3} />
                <text x={351} y={283.5} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ink} pointerEvents="none">
                  {`${state.recycle} %`}
                </text>
              </g>
              <g
                role="button"
                tabIndex={state.recycle < MAX_RECYCLE ? 0 : -1}
                aria-label="Aumentar reciclaje en 10 %"
                aria-disabled={state.recycle >= MAX_RECYCLE}
                data-notebook-interactive="true"
                style={{ cursor: state.recycle < MAX_RECYCLE ? "pointer" : "default", opacity: state.recycle < MAX_RECYCLE ? 1 : 0.45 }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (state.recycle < MAX_RECYCLE) changeRecycle(state.recycle + 10);
                }}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && state.recycle < MAX_RECYCLE) {
                    e.preventDefault();
                    e.stopPropagation();
                    changeRecycle(state.recycle + 10);
                  }
                }}
              >
                <rect x={394} y={269} width={56} height={22} rx={5} fill="#f8fafc" stroke={TPAL.blueprint} strokeWidth={1.2} />
                <text x={422} y={283.5} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.blueprint} pointerEvents="none">
                  + 10
                </text>
              </g>
            </g>
          </svg>
        </div>
      </div>
    </>
  );
}

export default function L56Circular() {
  const [state, setState] = useNotebookState("tec1-56", INITIAL, validate);
  const solved = state.checked && checkCircle(state.reuse, state.recycle).ok;

  const pages: NotebookPage[] = [
    {
      title: "Una economía en línea recta",
      beats: 2,
      tutor: {
        say: ["La economía lineal extrae, fabrica, usa y tira. Los recursos se acaban y los residuos se acumulan."],
        doubts: [{ id: "malo", label: "¿Por qué es un problema si hay vertederos?", message: "Los vertederos se llenan y contaminan, y los materiales que se entierran ya no se pueden volver a usar." }],
      },
    },
    {
      title: "De línea a círculo",
      beats: 2,
      tutor: {
        say: ["En la economía circular, lo que hoy es residuo mañana es recurso."],
        doubts: [{ id: "compartir", label: "¿Compartir también cuenta?", message: "Sí: alquilar o prestar algo que se usa poco evita fabricar más unidades." }],
      },
    },
    {
      title: "Cierra el círculo",
      done: solved,
      tutor: {
        say: ["Reutilizar evita que el producto se tire; reciclar recupera el material de lo que se tira."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Si reutilizas la mitad, solo se tiran 50 kg. ¿Qué parte de esos 50 hay que reciclar para que queden 20?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-56" title="Reutilización y economía circular" level="Tecnología; 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => <L56Body page={page} beat={beat} state={state} setState={setState} />}
    </Notebook>
  );
}

"use client";

import type { Dispatch, KeyboardEvent, SetStateAction } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { Badge, CadBackdrop, IsoBlock, TPAL, TecDefs, q, useTecId } from "./dibujo-tec";

/** Tecnología 1.º ESO · 08 Tecnología sostenible · 4. Reducción y clasificación de residuos. */

export const BINS = [
  { name: "amarillo", sub: "envases", color: "#c9a400" },
  { name: "azul", sub: "papel y cartón", color: "#1d5bbf" },
  { name: "verde", sub: "vidrio", color: "#167a3f" },
  { name: "marrón", sub: "orgánico", color: "#8a5a2b" },
  { name: "punto limpio", sub: "peligrosos", color: "#c2410c" },
] as const;

/** Residuos del reto y el contenedor que les toca. */
export const WASTE = [
  { name: "pila gastada", the: "La pila", answer: 4, why: "las pilas son residuos peligrosos y van al punto limpio" },
  { name: "lata de refresco", the: "La lata", answer: 0, why: "las latas son envases y van al amarillo" },
  { name: "piel de plátano", the: "La piel de plátano", answer: 3, why: "los restos de comida van al orgánico" },
  { name: "caja de cereales", the: "La caja de cereales", answer: 1, why: "el cartón va al azul" },
  { name: "tarro de miel", the: "El tarro", answer: 2, why: "el vidrio va al verde" },
] as const;

/** -1: todavía sin contenedor. */
type State = { bins: number[]; checked: boolean };
const INITIAL: State = { bins: WASTE.map(() => -1), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.bins) && s.bins.length === WASTE.length && s.bins.every((v) => Number.isInteger(v) && v >= -1 && v < BINS.length);
  return { bins: ok ? (s.bins as number[]) : INITIAL.bins, checked: s.checked === true };
};

export function checkBins(bins: readonly number[]) {
  const empty = bins.filter((b) => b === -1).length;
  if (empty > 0) return { ok: false, message: `Quedan ${empty} ${empty === 1 ? "residuo" : "residuos"} sin contenedor.` };
  const wrong = WASTE.findIndex((w, k) => bins[k] !== w.answer);
  if (wrong === -1) return { ok: true, message: "Conseguido: cada residuo está en su contenedor y se puede reciclar o tratar." };
  return { ok: false, message: `${WASTE[wrong].the} no va al ${BINS[bins[wrong]].name}: ${WASTE[wrong].why}.` };
}

const onKey = (fn: () => void) => (e: KeyboardEvent) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    e.stopPropagation();
    fn();
  }
};

const LEVELS = [
  { name: "reducir", sub: "no generar el residuo", color: TPAL.ok },
  { name: "reutilizar", sub: "darle otro uso", color: TPAL.blueprint },
  { name: "reciclar", sub: "volver a materia prima", color: TPAL.accent },
  { name: "valorizar", sub: "obtener energía", color: TPAL.copperMid },
  { name: "vertedero", sub: "lo último", color: TPAL.warn },
];

function L55Body({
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

  if (page === 0) {
    return (
      <>
        <PageHeading eyebrow="Explicar; urbanos, industriales y peligrosos">Qué son los residuos</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Residuos urbanos: los de casas y comercios, como envases, papel o restos de comida. Residuos industriales: los de las fábricas.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Residuos peligrosos: pilas, aceites, pinturas o aparatos electrónicos. Contaminan si no se tratan aparte.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tipos de residuos">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="CLASIFICACIÓN POR ORIGEN Y PELIGRO" />

              <rect x={24} y={46} width={206} height={116} rx={8} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.4} />
              <IsoBlock x={42} y={62} w={42} h={32} dx={5} dy={-4} frontFill={TPAL.blueprintSoft} topFill="#eff6ff" sideFill="#bfdbfe" stroke={TPAL.blueprint} />
              <Badge x={152} y={76} text="urbanos" tone="blue" w={92} />
              <text x={127} y={134} textAnchor="middle" fontSize={11} fill={TPAL.muted}>
                envases, papel, comida
              </text>

              <rect x={250} y={46} width={206} height={116} rx={8} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={1.4} />
              <IsoBlock x={268} y={62} w={42} h={32} dx={5} dy={-4} frontFill={`url(#${id}-steel)`} topFill={TPAL.steelLight} sideFill={TPAL.steelDark} stroke={TPAL.steelStroke} />
              <Badge x={378} y={76} text="industriales" tone="neutral" w={102} />
              <text x={353} y={134} textAnchor="middle" fontSize={11} fill={TPAL.muted}>
                los de las fábricas
              </text>

              {beat >= 1 && (
                <g>
                  <rect x={24} y={176} width={432} height={118} rx={8} fill="#ffffff" stroke={TPAL.warn} strokeWidth={1.5} />
                  <rect x={26} y={178} width={428} height={14} rx={4} fill={`url(#${id}-warn-hatch)`} />
                  <polygon points="84,210 62,252 106,252" fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={1.8} strokeLinejoin="round" />
                  <text x={84} y={244} textAnchor="middle" fontSize={16} fontWeight={700} fill={TPAL.warn}>
                    !
                  </text>
                  <Badge x={256} y={222} text="residuos peligrosos · punto limpio" tone="warn" w={248} />
                  <text x={256} y={258} textAnchor="middle" fontSize={11.5} fill={TPAL.muted}>
                    pilas, aceites, pinturas y aparatos electrónicos
                  </text>
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  if (page === 1) {
    return (
      <>
        <PageHeading eyebrow="Explicar; de la mejor a la peor opción">Qué hacer con un residuo</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Lo mejor es reducir: no generar el residuo. Después, reutilizar: darle otro uso sin transformarlo.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Si no, reciclar: convertirlo en materia prima. Y solo al final, sacarle energía o llevarlo al vertedero.</p>
              <Note tone="blue">Llevar el bocadillo en una fiambrera reduce; usar un tarro como vaso reutiliza; tirar el vidrio al verde recicla.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Jerarquía de residuos: reducir, reutilizar, reciclar, valorizar, vertedero">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="JERARQUÍA EUROPEA DE RESIDUOS" />

              {LEVELS.map((l, k) => {
                const show = k < 2 || beat >= 1;
                if (!show) return null;
                const w = 176 + k * 54;
                const y = 44 + k * 50;
                return (
                  <g key={l.name}>
                    <rect x={q(240 - w / 2)} y={y} width={w} height={42} rx={7} fill="#ffffff" stroke={l.color} strokeWidth={1.6} />
                    <rect x={q(240 - w / 2)} y={y} width={w} height={42} rx={7} fill={l.color} fillOpacity={0.12} />
                    <text x={240} y={y + 18} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={l.color}>
                      {`${k + 1}. ${l.name}`}
                    </text>
                    <text x={240} y={y + 34} textAnchor="middle" fontSize={10.5} fill={TPAL.muted}>
                      {l.sub}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      </>
    );
  }

  const result = state.checked ? checkBins(state.bins) : null;
  const solved = result?.ok === true;
  const next = (k: number) => setState((s) => ({ bins: s.bins.map((b, i) => (i === k ? (b + 1) % BINS.length : b)), checked: false }));

  return (
    <>
      <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Cada residuo en su contenedor</PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">Lleva cada residuo a su contenedor.</p>
          <p className="nb-caption">Pulsa un residuo para pasarlo al contenedor siguiente.</p>
          <div className="nb-controls" data-notebook-interactive>
            <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
          </div>
          <Feedback result={result} />
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: cinco residuos y cinco contenedores">
            <TecDefs id={id} />
            <CadBackdrop id={id} title="ESTACIÓN DE RECOGIDA SELECTIVA" />

            {/* Bandeja de residuos sin clasificar */}
            <rect x={16} y={38} width={448} height={50} rx={7} fill="#ffffff" stroke={TPAL.panelBorder} strokeDasharray="4 3" />

            {/* 5 contenedores 2.5D */}
            {BINS.map((b, k) => (
              <g key={b.name}>
                <polygon
                  points={`${20 + k * 90},126 ${26 + k * 90},298 ${88 + k * 90},298 ${94 + k * 90},126`}
                  fill={b.color}
                  fillOpacity={0.14}
                  stroke={b.color}
                  strokeWidth={1.8}
                  strokeLinejoin="round"
                />
                <rect x={16 + k * 90} y={114} width={82} height={14} rx={4} fill={b.color} />
                <text x={57 + k * 90} y={272} textAnchor="middle" fontSize={9.5} fill={TPAL.muted}>
                  {b.sub}
                </text>
                <text x={57 + k * 90} y={288} textAnchor="middle" fontSize={10} fontWeight={700} fill={b.color}>
                  {b.name}
                </text>
              </g>
            ))}

            {/* Residuos clicables */}
            {WASTE.map((w, k) => {
              const bin = state.bins[k];
              const inBin = bin >= 0 ? state.bins.slice(0, k).filter((b) => b === bin).length : 0;
              const x = bin >= 0 ? 57 + bin * 90 : 59 + k * 90;
              const y = bin >= 0 ? 150 + inBin * 28 : 63;
              const color = solved ? TPAL.ok : bin >= 0 ? BINS[bin].color : TPAL.ink;
              const press = () => next(k);
              return (
                <g
                  key={w.name}
                  role="button"
                  tabIndex={0}
                  aria-label={`residuo «${w.name}»: ${bin >= 0 ? `contenedor ${BINS[bin].name}` : "sin contenedor"}`}
                  data-notebook-interactive="true"
                  onClick={(e) => {
                    e.stopPropagation();
                    press();
                  }}
                  onKeyDown={onKey(press)}
                  style={{ cursor: "pointer" }}
                >
                  <rect x={x - 43} y={y - 12} width={86} height={24} rx={5} fill="#ffffff" stroke={color} strokeWidth={1.3} />
                  <text x={x} y={y + 3.5} textAnchor="middle" fontSize={9} fontWeight={600} fill={color}>
                    {w.name}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </>
  );
}

export default function L55Residuos() {
  const [state, setState] = useNotebookState("tec1-55", INITIAL, validate);
  const solved = state.checked && checkBins(state.bins).ok;

  const pages: NotebookPage[] = [
    {
      title: "Qué son los residuos",
      beats: 2,
      tutor: {
        say: ["Un residuo es lo que su dueño desecha. La mejor gestión empieza por generar menos."],
        doubts: [{ id: "movil", label: "¿Un móvil viejo es peligroso?", message: "Sí: lleva batería y metales que contaminan. Va al punto limpio o a la tienda." }],
      },
    },
    {
      title: "Qué hacer con un residuo",
      beats: 2,
      tutor: {
        say: ["Las opciones se ordenan de la mejor a la peor: hay que quedarse lo más arriba posible."],
        doubts: [{ id: "reciclar", label: "¿Reciclar no es lo mejor?", message: "Reciclar gasta energía y transporte. Mejor no generar el residuo o reutilizarlo." }],
      },
    },
    {
      title: "Cada residuo en su contenedor",
      done: solved,
      tutor: {
        say: ["Si no se reduce ni se reutiliza, al menos hay que separarlo bien para que se pueda reciclar."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Mira de qué material es cada cosa: metal o plástico, cartón, vidrio, comida o algo peligroso." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-55" title="Reducción y clasificación de residuos" level="Tecnología; 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => <L55Body page={page} beat={beat} state={state} setState={setState} />}
    </Notebook>
  );
}

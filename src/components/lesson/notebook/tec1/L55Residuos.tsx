"use client";

import type { KeyboardEvent } from "react";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Card } from "./piezas";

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
    fn();
  }
};

const LEVELS = [
  { name: "reducir", sub: "no generar el residuo", color: C.tangent },
  { name: "reutilizar", sub: "darle otro uso", color: C.curve },
  { name: "reciclar", sub: "volver a materia prima", color: C.secant },
  { name: "valorizar", sub: "obtener energía", color: C.point },
  { name: "vertedero", sub: "lo último", color: C.derivative },
];

export default function L55Residuos() {
  const [state, setState] = useNotebookState("tec1-55", INITIAL, validate);
  const result = state.checked ? checkBins(state.bins) : null;
  const solved = result?.ok === true;
  const next = (k: number) => setState((s) => ({ bins: s.bins.map((b, i) => (i === k ? (b + 1) % BINS.length : b)), checked: false }));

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
    <Notebook lessonId="tec1-55" title="Reducción y clasificación de residuos" level="Tecnología · 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · urbanos, industriales y peligrosos">Qué son los residuos</PageHeading>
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
                    <Card x={130} y={90} w={190} h={56} label="urbanos" sub="envases, papel, comida" color={C.curve} />
                    <Card x={350} y={90} w={190} h={56} label="industriales" sub="los de las fábricas" color={C.muted} />
                    {beat >= 1 && <Card x={240} y={210} w={260} h={56} label="peligrosos" sub="pilas, aceites, aparatos" color={C.derivative} />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · de la mejor a la peor opción">Qué hacer con un residuo</PageHeading>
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
                    {LEVELS.map((l, k) => {
                      const show = k < 2 || beat >= 1;
                      const w = 160 + k * 60;
                      return show ? (
                        <g key={l.name}>
                          <rect x={240 - w / 2} y={30 + k * 54} width={w} height={46} rx={6} fill={`${l.color}22`} stroke={l.color} strokeWidth={1.6} />
                          <text x={240} y={50 + k * 54} textAnchor="middle" fontSize={13} fill={l.color}>
                            {l.name}
                          </text>
                          <text x={240} y={66 + k * 54} textAnchor="middle" fontSize={11} fill={C.muted}>
                            {l.sub}
                          </text>
                        </g>
                      ) : null;
                    })}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Cada residuo en su contenedor</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Lleva cada residuo a su contenedor.</p>
                <p className="nb-caption">Pulsa un residuo para pasarlo al contenedor siguiente.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: cinco residuos y cinco contenedores">
                  <text x={20} y={26} fontSize={11} fill={C.muted}>
                    sin separar
                  </text>
                  <rect x={14} y={32} width={452} height={44} rx={6} fill="none" stroke={C.muted} strokeDasharray="4 3" />
                  {BINS.map((b, k) => (
                    <g key={b.name}>
                      <path d={`M${20 + k * 90},120 L${26 + k * 90},300 L${88 + k * 90},300 L${94 + k * 90},120 Z`} fill={`${b.color}1a`} stroke={b.color} strokeWidth={2} />
                      <rect x={16 + k * 90} y={110} width={82} height={12} rx={3} fill={b.color} />
                      <text x={57 + k * 90} y={290} textAnchor="middle" fontSize={10} fill={b.color}>
                        {b.name}
                      </text>
                      <text x={57 + k * 90} y={276} textAnchor="middle" fontSize={9} fill={C.muted}>
                        {b.sub}
                      </text>
                    </g>
                  ))}
                  {WASTE.map((w, k) => {
                    const bin = state.bins[k];
                    const inBin = bin >= 0 ? state.bins.slice(0, k).filter((b) => b === bin).length : 0;
                    const x = bin >= 0 ? 57 + bin * 90 : 57 + k * 90;
                    const y = bin >= 0 ? 144 + inBin * 30 : 54;
                    const color = solved ? C.tangent : C.ink;
                    const press = () => next(k);
                    return (
                      <g key={w.name} role="button" tabIndex={0} aria-label={`residuo «${w.name}»: ${bin >= 0 ? `contenedor ${BINS[bin].name}` : "sin contenedor"}`} onClick={press} onKeyDown={onKey(press)} style={{ cursor: "pointer" }}>
                        <rect x={x - 43} y={y - 12} width={86} height={24} rx={5} fill="#fffef7" stroke={color} />
                        <text x={x} y={y + 4} textAnchor="middle" fontSize={9} fill={color}>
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
      }}
    </Notebook>
  );
}

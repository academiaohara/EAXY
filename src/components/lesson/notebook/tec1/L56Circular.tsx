"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Card, Link } from "./piezas";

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

/** Barra horizontal con su etiqueta. */
function Bar({ y, label, value, color }: { y: number; label: string; value: number; color: string }) {
  return (
    <g>
      <text x={20} y={y + 15} fontSize={12} fill={C.ink}>
        {label}
      </text>
      <rect x={170} y={y} width={value * 2.6} height={22} fill={`${color}44`} stroke={color} />
      <text x={176 + value * 2.6} y={y + 15} fontSize={11} fill={color}>
        {`${num(value)} kg`}
      </text>
    </g>
  );
}

export default function L56Circular() {
  const [state, setState] = useNotebookState("tec1-56", INITIAL, validate);
  const result = state.checked ? checkCircle(state.reuse, state.recycle) : null;
  const solved = result?.ok === true;
  const f = flows(state.reuse, state.recycle);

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
    <Notebook lessonId="tec1-56" title="Reutilización y economía circular" level="Tecnología · 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · extraer, fabricar, usar, tirar">Una economía en línea recta</PageHeading>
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
                    {["extraer", "fabricar", "usar", "tirar"].map((s, k) => (
                      <g key={s}>
                        <Card x={70 + k * 113} y={150} w={96} h={44} label={s} color={k === 3 ? C.derivative : C.curve} />
                        {k > 0 && <Link x1={70 + (k - 1) * 113 + 48} y1={150} x2={70 + k * 113 - 48} y2={150} />}
                      </g>
                    ))}
                    {beat >= 1 && (
                      <text x={70} y={110} textAnchor="middle" fontSize={11} fill={C.secant}>
                        recursos que se agotan
                      </text>
                    )}
                    {beat >= 1 && (
                      <text x={409} y={200} textAnchor="middle" fontSize={11} fill={C.derivative}>
                        residuos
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
              <PageHeading eyebrow="Explicar · el residuo vuelve a ser recurso">De línea a círculo</PageHeading>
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
                    <circle cx={240} cy={160} r={100} fill="none" stroke={C.tangent} strokeWidth={2} strokeDasharray="6 4" />
                    {[
                      [240, 60],
                      [340, 160],
                      [240, 260],
                      [140, 160],
                    ].map(([x, y]) => (
                      <rect key={`${x},${y}`} x={x - 55} y={y - 20} width={110} height={40} rx={8} fill="#fffef7" />
                    ))}
                    <Card x={240} y={60} w={110} h={40} label="fabricar" color={C.curve} />
                    <Card x={340} y={160} w={110} h={40} label="usar" color={C.curve} />
                    <Card x={240} y={260} w={110} h={40} label="reutilizar" color={C.tangent} />
                    {beat >= 1 && <Card x={140} y={160} w={110} h={40} label="reciclar" color={C.secant} />}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Cierra el círculo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un barrio usa 100 kg de productos al año. Elige qué parte se reutiliza y qué parte de lo que se tira se recicla, para que al vertedero lleguen 20 kg o menos.</p>
                <p className="nb-caption">Mueve las dos escalas. Las barras cambian al momento.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: reutilizar y reciclar para reducir el vertedero">
                  <Bar y={30} label="materia prima nueva" value={f.fresh} color={C.secant} />
                  <Bar y={64} label="reutilizado" value={f.reused} color={C.tangent} />
                  <Bar y={98} label="reciclado" value={f.recycled} color={C.curve} />
                  <Bar y={132} label="vertedero" value={f.landfill} color={solved ? C.tangent : C.derivative} />
                  <line x1={170 + LIMIT * 2.6} x2={170 + LIMIT * 2.6} y1={126} y2={162} stroke={C.tangent} strokeDasharray="4 3" />
                  <text x={170 + LIMIT * 2.6} y={174} textAnchor="middle" fontSize={10} fill={C.tangent}>
                    20 kg
                  </text>
                  <Scale x0={130} y={222} width={260} min={0} max={MAX_REUSE} step={10} value={state.reuse} label="reutilizar" unit="%" color={C.tangent} onChange={(reuse) => setState((s) => (s.reuse === reuse ? s : { ...s, reuse, checked: false }))} />
                  <Scale x0={130} y={286} width={260} min={0} max={MAX_RECYCLE} step={10} value={state.recycle} label="reciclar lo tirado" unit="%" color={C.curve} onChange={(recycle) => setState((s) => (s.recycle === recycle ? s : { ...s, recycle, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

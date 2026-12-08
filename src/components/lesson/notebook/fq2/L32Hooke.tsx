"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "./movimiento";

/** Física y Química 2.º ESO · 07 Las fuerzas · 3. La fuerza elástica y la ley de Hooke. */

/** Regla vertical: 0 cm arriba (y = 40), 12 px por cm. */
const TOP = 40;
const PX = 12;
const Y = (cm: number) => TOP + cm * PX;
export const NATURAL = 10;
export const K = 2;
export const LOAD = 6;

/** Reto: un muelle de 10 cm y k = 2 N/cm; ¿cuánto mide con 6 N colgados? */
type State = { length: number; checked: boolean };
const INITIAL: State = { length: 10, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.length === "number" && Number.isInteger(s.length * 2) && s.length >= 5 && s.length <= 20;
  return { length: ok ? (s.length as number) : 10, checked: s.checked === true };
};

/** Alargamiento (cm) que produce una fuerza F con la constante k. */
export const stretchFor = (force: number, k: number) => force / k;

export function checkSpring(length: number) {
  const target = NATURAL + stretchFor(LOAD, K);
  if (length === target) return { ok: true, message: "Conseguido: Δx = F / k = 6 / 2 = 3 cm, así que el muelle pasa de 10 cm a 13 cm." };
  if (length === NATURAL + LOAD) return { ok: false, message: "Lo has alargado 6 cm, como si cada newton diera un centímetro. Con k = 2 N/cm hacen falta 2 N por cada centímetro." };
  return { ok: false, message: `Has estirado el muelle hasta ${num(length)} cm: se alarga ${num(length - NATURAL)} cm, y eso supone una fuerza de ${num((length - NATURAL) * K)} N, no de 6 N.` };
}

function Spring({ x, length, load }: { x: number; length: number; load?: string }) {
  const end = Y(length);
  const pts = Array.from({ length: 13 }, (_, i) => `${i === 0 || i === 12 ? x : i % 2 ? x + 12 : x - 12},${Y(0) + 10 + ((end - Y(0) - 20) * i) / 12}`).join(" L");
  return (
    <g>
      <line x1={x - 40} x2={x + 40} y1={Y(0)} y2={Y(0)} stroke={C.ink} strokeWidth={3} />
      <path d={`M${x},${Y(0)} L${pts} L${x},${end}`} stroke={C.ink} strokeWidth={1.6} fill="none" />
      {load && (
        <>
          <rect x={x - 20} y={end} width={40} height={30} rx={4} fill={`${C.secant}33`} stroke={C.secant} />
          <text x={x} y={end + 20} textAnchor="middle" fontSize={12} fill={C.ink}>
            {load}
          </text>
        </>
      )}
    </g>
  );
}

function Ruler({ x }: { x: number }) {
  return (
    <g>
      <line x1={x} x2={x} y1={Y(0)} y2={Y(20)} stroke={C.ink} />
      {Array.from({ length: 21 }, (_, cm) => (
        <g key={cm}>
          <line x1={x} x2={x + (cm % 5 === 0 ? 12 : 6)} y1={Y(cm)} y2={Y(cm)} stroke={C.ink} />
          {cm % 5 === 0 && (
            <text x={x + 16} y={Y(cm) + 4} fontSize={11} fill={C.muted}>
              {`${cm} cm`}
            </text>
          )}
        </g>
      ))}
    </g>
  );
}

export default function L32Hooke() {
  const [state, setState] = useNotebookState("fq2-32", INITIAL, validate);
  const result = state.checked ? checkSpring(state.length) : null;

  const pages: NotebookPage[] = [
    {
      title: "Muelles que se alargan",
      beats: 2,
      tutor: {
        say: ["Un muelle se alarga más cuanto más fuerza se le aplica, y recupera su forma al soltarlo."],
        doubts: [{ id: "limite", label: "¿Se puede estirar sin fin?", message: "No: si se pasa del límite de elasticidad, queda deformado para siempre o se rompe." }],
      },
    },
    {
      title: "La ley de Hooke",
      beats: 2,
      tutor: {
        say: ["El alargamiento es proporcional a la fuerza. La constante k dice lo duro que es el muelle."],
        doubts: [{ id: "k", label: "¿Qué significa una k grande?", message: "Que el muelle es duro: hace falta mucha fuerza para alargarlo un poco." }],
      },
    },
    {
      title: "Estira el muelle",
      done: result?.ok === true,
      tutor: {
        say: ["Un muelle mide 10 cm sin carga y su constante es k = 2 N/cm. Estíralo hasta lo que medirá con una pesa de 6 N."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Δx = F / k. Y la longitud final es la inicial más el alargamiento." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-32" title="La fuerza elástica y la ley de Hooke" level="Física y Química · 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · fuerza y alargamiento">Muelles que se alargan</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Colgamos pesas de un muelle de 10 cm. Con 2 N se alarga 1 cm.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con 4 N se alarga 2 cm; con 8 N, 4 cm. Doble de fuerza, doble de alargamiento: son proporcionales.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Muelles con distintas pesas colgadas">
                    <Spring x={100} length={10} />
                    <Spring x={200} length={11} load="2 N" />
                    <g opacity={beat >= 1 ? 1 : 0.15}>
                      <Spring x={300} length={12} load="4 N" />
                      <Spring x={400} length={14} load="8 N" />
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · una fórmula">La ley de Hooke</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="F = k \cdot \Delta x" />
                    <p>Δx es el alargamiento: lo que crece el muelle, no lo que mide.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con k = 50 N/m y una fuerza de 10 N:</p>
                    <Formula tex="\Delta x = \dfrac{10}{50} = 0{,}2\ \text{m} = 20\ \text{cm}" />
                    <Note tone="blue">Así funciona un dinamómetro: lee la fuerza en el alargamiento de un muelle.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Alargamiento de un muelle">
                    <Ruler x={330} />
                    <Spring x={200} length={beat >= 1 ? 16 : 10} load={beat >= 1 ? "F" : undefined} />
                    <path d={`M250,${Y(10)} h60`} stroke={C.muted} strokeDasharray="5 4" />
                    {beat >= 1 && (
                      <>
                        <path d={`M270,${Y(10)} V${Y(16)}`} stroke={C.tangent} strokeWidth={2.4} />
                        <text x={264} y={Y(13) + 4} textAnchor="end" fontSize={14} fill={C.tangent}>
                          Δx
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Estira el muelle</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un muelle mide 10 cm sin carga y su constante es k = 2 N/cm. Le colgamos una pesa de 6 N. ¿Cuánto medirá?</p>
                <p className="nb-caption">Arrastra el extremo del muelle junto a la regla.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: longitud del muelle con una pesa de 6 newtons">
                  <Ruler x={300} />
                  <path d={`M180,${Y(NATURAL)} h110`} stroke={C.muted} strokeDasharray="5 4" />
                  <text x={176} y={Y(NATURAL) + 4} textAnchor="end" fontSize={11} fill={C.muted}>
                    sin carga
                  </text>
                  <Spring x={240} length={state.length} load="6 N" />
                  <text x={360} y={Y(20) + 22} fontSize={14} fill={solved ? C.tangent : C.ink}>
                    {`${num(state.length)} cm`}
                  </text>
                  <DraggablePoint
                    x={262}
                    y={Y(state.length)}
                    label={`Extremo del muelle: ${num(state.length)} cm`}
                    color={solved ? C.tangent : C.point}
                    step={PX / 2}
                    onMove={(_, my) => {
                      const cm = Math.max(5, Math.min(20, Math.round(((my - TOP) / PX) * 2) / 2));
                      setState((s) => (s.length === cm ? s : { length: cm, checked: false }));
                    }}
                  />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

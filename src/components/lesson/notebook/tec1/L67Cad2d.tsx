"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Card } from "./piezas";

/** Tecnología 1.º ESO · 10 Comunicación y difusión de ideas · 2. Dibujo asistido por ordenador (CAD) en 2D. */

/** Reto: placa de 120 × 70 mm con una matriz centrada de 15 agujeros, lo más separados posible y con el centro de cada uno a 10 mm o más del borde. */
export const PLATE = { w: 120, h: 70 };
export const MIN_EDGE = 10;
export const HOLES = 15;
export const margin = (cols: number, rows: number, step: number) => Math.min(PLATE.w / 2 - ((cols - 1) * step) / 2, PLATE.h / 2 - ((rows - 1) * step) / 2);

type State = { cols: number; rows: number; step: number; checked: boolean };
const INITIAL: State = { cols: 3, rows: 2, step: 15, checked: false };
const inRange = (v: unknown, lo: number, hi: number, step = 1) => typeof v === "number" && v >= lo && v <= hi && (v - lo) % step === 0;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    cols: inRange(s.cols, 1, 6) ? (s.cols as number) : INITIAL.cols,
    rows: inRange(s.rows, 1, 4) ? (s.rows as number) : INITIAL.rows,
    step: inRange(s.step, 5, 30, 5) ? (s.step as number) : INITIAL.step,
    checked: s.checked === true,
  };
};

export function checkPlate(cols: number, rows: number, step: number) {
  const n = cols * rows;
  const m = margin(cols, rows, step);
  if (n !== HOLES) return { ok: false, message: `Hay ${cols} · ${rows} = ${n} agujeros y el plano pide ${HOLES}.` };
  if (m < MIN_EDGE) return { ok: false, message: `El centro de un agujero queda a ${num(m)} mm del borde; el mínimo es ${MIN_EDGE} mm.` };
  if (m > MIN_EDGE) return { ok: false, message: `Cumple, pero se pueden separar más: el agujero más cercano al borde está a ${num(m)} mm.` };
  return { ok: true, message: `Conseguido: ${cols} columnas por ${rows} filas a ${step} mm. Los agujeros de los extremos quedan justo a ${MIN_EDGE} mm del borde.` };
}

/** Escala del dibujo: píxeles por milímetro, y esquina de la placa. */
const K = 2.6;
const X0 = 240 - (PLATE.w * K) / 2;
const Y0 = 24;

export default function L67Cad2d() {
  const [state, setState] = useNotebookState("tec1-67", INITIAL, validate);
  const result = state.checked ? checkPlate(state.cols, state.rows, state.step) : null;
  const solved = result?.ok === true;
  const holes = Array.from({ length: state.cols * state.rows }, (_, i) => {
    const c = i % state.cols;
    const r = Math.floor(i / state.cols);
    const x = PLATE.w / 2 + (c - (state.cols - 1) / 2) * state.step;
    const y = PLATE.h / 2 + (r - (state.rows - 1) / 2) * state.step;
    const edge = Math.min(x, PLATE.w - x, y, PLATE.h - y);
    return { x, y, ok: edge >= MIN_EDGE };
  });
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Dibujar con coordenadas",
      beats: 3,
      tutor: {
        say: ["En CAD cada punto se escribe con sus coordenadas, así que el dibujo es exacto al milímetro."],
        doubts: [{ id: "origen", label: "¿Dónde está el punto (0, 0)?", message: "Lo eliges tú. En una pieza suele ponerse en una esquina, para que todas las medidas sean positivas." }],
      },
    },
    {
      title: "Herramientas y capas",
      beats: 2,
      tutor: {
        say: ["Unas órdenes crean elementos, otras los modifican y otras los describen."],
        doubts: [{ id: "ventaja", label: "¿Qué gano frente al dibujo a mano?", message: "Si cambias una medida, el dibujo se actualiza sin borrar nada, y el mismo archivo sirve para la máquina de corte." }],
      },
    },
    {
      title: "Reparte los agujeros",
      done: solved,
      tutor: {
        say: ["Una matriz repite un elemento en filas y columnas con un paso fijo."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "15 agujeros en una placa más larga que ancha: más columnas que filas. Luego sube el paso hasta que los extremos toquen el límite de 10 mm." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-67" title="Dibujo asistido por ordenador (CAD) en 2D" level="Tecnología · 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · cada punto con su X y su Y">Dibujar con coordenadas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El CAD (diseño asistido por ordenador) dibuja planos con precisión de milímetros. En 2D se trabaja en un plano, como en dibujo técnico.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cada punto se define por sus coordenadas X e Y medidas desde un origen. La placa empieza en (0, 0) y llega a (120, 70).</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>El agujero está en (20, 15): 20 mm a la derecha y 15 mm hacia arriba desde la esquina.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Placa de 120 por 70 milímetros con un agujero en 20, 15">
                    <rect x={60} y={70} width={360} height={210} fill={`${C.curve}14`} stroke={C.curve} strokeWidth={2} />
                    {beat >= 1 && (
                      <>
                        <circle cx={60} cy={280} r={4} fill={C.ink} />
                        <text x={56} y={300} textAnchor="end" fontSize={12} fill={C.ink}>
                          (0, 0)
                        </text>
                        <circle cx={420} cy={70} r={4} fill={C.ink} />
                        <text x={424} y={60} textAnchor="end" fontSize={12} fill={C.ink}>
                          (120, 70)
                        </text>
                      </>
                    )}
                    {beat >= 2 && (
                      <>
                        <line x1={60} x2={120} y1={280} y2={280} stroke={C.secant} strokeWidth={2} />
                        <line x1={120} x2={120} y1={280} y2={235} stroke={C.tangent} strokeWidth={2} />
                        <circle cx={120} cy={235} r={9} fill="#fffef7" stroke={C.ink} strokeWidth={1.6} />
                        <text x={90} y={300} textAnchor="middle" fontSize={12} fill={C.secant}>
                          X = 20
                        </text>
                        <text x={128} y={262} fontSize={12} fill={C.tangent}>
                          Y = 15
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · dibujo, edición y anotación">Herramientas y capas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Dibujo: línea, rectángulo, círculo, arco. Edición: mover, copiar, girar, simetría y matriz, que repite un elemento en filas y columnas. Anotación: cotas y textos.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Las capas separan contorno, ejes y cotas, y se muestran u ocultan por separado. Al cambiar una cota, el dibujo se actualiza solo.</p>
                    <Note tone="blue">Las decisiones de diseño siguen siendo tuyas: el programa solo dibuja lo que le pides.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tipos de órdenes de CAD y sus capas">
                    <Card x={90} y={60} w={140} h={56} label="dibujo" sub="línea, círculo" color={C.curve} />
                    <Card x={240} y={60} w={140} h={56} label="edición" sub="mover, matriz" color={C.secant} />
                    <Card x={390} y={60} w={140} h={56} label="anotación" sub="cota, texto" color={C.tangent} />
                    {beat >= 1 &&
                      ["contorno", "ejes", "cotas"].map((t, k) => (
                        <g key={t}>
                          <path d={`M${120 + k * 12},${250 - k * 40} l120,-30 l120,30 l-120,30 z`} fill="#fffef7" stroke={[C.curve, C.point, C.tangent][k]} strokeWidth={1.6} opacity={0.95} />
                          <text x={392 + k * 12} y={254 - k * 40} fontSize={12} fill={[C.curve, C.point, C.tangent][k]}>
                            {t}
                          </text>
                        </g>
                      ))}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reparte los agujeros</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">La placa mide 120 × 70 mm y lleva una matriz centrada de 15 agujeros. Sepáralos todo lo posible, pero sin que el centro de ninguno quede a menos de 10 mm del borde.</p>
                <p className="nb-caption">Mueve columnas, filas y paso. La zona discontinua marca los 10 mm de borde.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: matriz de agujeros en una placa">
                  <rect x={X0} y={Y0} width={PLATE.w * K} height={PLATE.h * K} fill={`${C.curve}10`} stroke={solved ? C.tangent : C.curve} strokeWidth={2} />
                  <rect x={X0 + MIN_EDGE * K} y={Y0 + MIN_EDGE * K} width={(PLATE.w - 2 * MIN_EDGE) * K} height={(PLATE.h - 2 * MIN_EDGE) * K} fill="none" stroke={C.muted} strokeDasharray="5 4" />
                  {holes.map((h, i) => (
                    <circle key={i} cx={X0 + h.x * K} cy={Y0 + h.y * K} r={3 * K} fill="#fffef7" stroke={h.ok ? C.ink : C.derivative} strokeWidth={1.6} />
                  ))}
                  <text x={240} y={Y0 + PLATE.h * K + 16} textAnchor="middle" fontSize={11} fill={C.muted}>
                    {`${state.cols * state.rows} agujeros · borde más cercano: ${num(margin(state.cols, state.rows, state.step))} mm`}
                  </text>
                  <Scale x0={130} y={238} width={260} min={1} max={6} step={1} value={state.cols} label="columnas" unit="" color={C.curve} onChange={(cols) => cols !== state.cols && set({ cols })} />
                  <Scale x0={130} y={268} width={260} min={1} max={4} step={1} value={state.rows} label="filas" unit="" color={C.secant} onChange={(rows) => rows !== state.rows && set({ rows })} />
                  <Scale x0={130} y={298} width={260} min={5} max={30} step={5} value={state.step} label="paso" unit="mm" color={C.tangent} onChange={(step) => step !== state.step && set({ step })} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

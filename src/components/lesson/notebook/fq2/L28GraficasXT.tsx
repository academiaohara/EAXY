"use client";

import { useState } from "react";
import { Recorrido } from "../interactivos/Recorrido";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { arrowHeadPath, C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Curve, Dot, Ejes, type Axes } from "../ejercicios/ejes";
import { hsub } from "../svg-sub";
import { num } from "./movimiento";

/** Física y Química 2.º ESO · 06 El movimiento · 4. Gráficas posición-tiempo. */

/** Reto: un paseante sale de 20 m y vuelve hacia el origen a 2 m/s durante 10 s. */
type State = { start: number; end: number; checked: boolean };
const INITIAL: State = { start: 0, end: 40, checked: false };
const ok5 = (v: unknown, d: number) => (typeof v === "number" && Number.isInteger(v / 5) && v >= 0 && v <= 40 ? v : d);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { start: ok5(s.start, 0), end: ok5(s.end, 40), checked: s.checked === true };
};

/** Velocidad de la recta que va de (0, start) a (10, end). */
export const slope = (start: number, end: number) => (end - start) / 10;

export function checkWalk(start: number, end: number) {
  if (start === 20 && end === 0) return { ok: true, message: "Conseguido: la recta baja 20 m en 10 s, pendiente −2 m/s. Bajar en la gráfica es volver hacia el origen." };
  if (start !== 20) return { ok: false, message: `Tu recta empieza en ${start} m; el paseante sale de 20 m.` };
  return { ok: false, message: `Tu recta tiene pendiente ${num(slope(start, end))} m/s; volver a 2 m/s es una pendiente de −2 m/s.` };
}

/** De píxel vertical a metros, con saltos de 5 m. */
const toMeters = (a: Axes, py: number) => {
  const perMeter = a.Y(0) - a.Y(1);
  return Math.max(0, Math.min(40, Math.round((a.Y(0) - py) / perMeter / 5) * 5));
};

export const TABLE: [number, number][] = [
  [0, 5],
  [2, 15],
  [4, 25],
  [6, 35],
];

export default function L28GraficasXT() {
  const [time, setTime] = useState(4);
  const [state, setState] = useNotebookState("fq2-28", INITIAL, validate);
  const result = state.checked ? checkWalk(state.start, state.end) : null;

  const pages: NotebookPage[] = [
    {
      title: "De la tabla a la gráfica",
      beats: 2,
      tutor: {
        say: ["En la gráfica posición-tiempo, el tiempo va en el eje horizontal y la posición en el vertical."],
        doubts: [{ id: "recta", label: "¿Por qué sale una recta?", message: "Porque en un MRU la posición aumenta lo mismo en cada intervalo de tiempo igual." }],
      },
    },
    {
      title: "La pendiente es la velocidad",
      beats: 2,
      tutor: {
        say: ["Cuanto más inclinada está la recta, más rápido va el móvil."],
        doubts: [{ id: "unidades", label: "¿En qué unidades sale?", message: "Metros entre segundos: m/s, como cualquier velocidad." }],
      },
    },
    {
      title: "Parado y de vuelta",
      beats: 2,
      tutor: {
        say: ["Una recta horizontal o una que baja también cuentan una historia."],
        doubts: [{ id: "vertical", label: "¿Y una recta vertical?", message: "Imposible: sería estar en muchos sitios en el mismo instante." }],
      },
    },
    {
      title: "Dibuja el paseo",
      done: result?.ok === true,
      tutor: {
        say: ["Un paseante sale de 20 m y vuelve hacia el origen a 2 m/s durante 10 s. Dibuja su gráfica."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "En 10 s a 2 m/s recorre 20 m. Si sale de 20 m y vuelve, ¿dónde acaba?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-28" title="Gráficas posición-tiempo" level="Física y Química; 2.º ESO" pages={pages} onReset={() => { setTime(4); setState(INITIAL); }}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; cada fila, un punto">De la tabla a la gráfica</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un ciclista sale de 5 m. Cada 2 s anotamos su posición:</p>
                    <table className="nb-table">
                      <tbody>
                        <tr>
                          <th>t (s)</th>
                          {TABLE.map(([t]) => (
                            <td key={t}>{t}</td>
                          ))}
                        </tr>
                        <tr>
                          <th>x (m)</th>
                          {TABLE.map(([t, x]) => (
                            <td key={t}>{x}</td>
                          ))}
                        </tr>
                      </tbody>
                    </table>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Los puntos quedan alineados: uniendo, sale una recta que corta el eje vertical en la posición inicial, 5 m.</p>
                  </Reveal>
                </div>
                <div>
                  <Ejes x0={0} x1={10} y0={0} y1={40} sy={5} step={2} label="Gráfica posición-tiempo del ciclista">
                    {(a) => (
                      <>
                        <text x={a.X(0) + 12} y={a.Y(a.y1) - 3} fontSize={11} fill={C.muted}>
                          x (m)
                        </text>
                        <text x={479} y={a.Y(0) + 16} textAnchor="end" fontSize={11} fill={C.muted}>
                          t (s)
                        </text>
                        {beat >= 1 && <Curve a={a} f={(t) => 5 + 5 * t} from={0} to={7} />}
                        {TABLE.map(([t, x]) => (
                          <g key={t}>
                            {t > 0 && <path d={`M${a.X(t)},${a.Y(0)} V${a.Y(x)} H${a.X(0)}`} stroke={C.muted} strokeWidth={1} strokeDasharray="3 4" opacity={0.55} fill="none" />}
                            <Dot a={a} x={t} y={x} color={t === 0 && beat >= 1 ? C.tangent : C.curve} />
                            {!(t === 0 && beat >= 1) && (
                              <text x={a.X(t) + 8} y={a.Y(x) + 14} fontSize={11.5} fill={C.muted}>
                                {`(${t}, ${x})`}
                              </text>
                            )}
                          </g>
                        ))}
                        {beat >= 1 && (
                          <text x={a.X(0) + 10} y={a.Y(5) - 6} fontSize={12.5} fontWeight={700} fill={C.tangent}>
                            {hsub("x₀ = 5 m")}
                          </text>
                        )}
                      </>
                    )}
                  </Ejes>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; lo que sube por segundo">La pendiente es la velocidad</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Entre t = 2 s y t = 6 s la posición pasa de 15 m a 35 m.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="v = \dfrac{\Delta x}{\Delta t} = \dfrac{35 - 15}{6 - 2} = \dfrac{20}{4} = 5\ \text{m/s}" />
                  </Reveal>
                </div>
                <div>
                  <Ejes x0={0} x1={10} y0={0} y1={40} sy={5} step={2} label="Pendiente de la recta posición-tiempo">
                    {(a) => (
                      <>
                        <text x={a.X(0) + 12} y={a.Y(a.y1) - 3} fontSize={11} fill={C.muted}>
                          x (m)
                        </text>
                        <text x={479} y={a.Y(0) + 16} textAnchor="end" fontSize={11} fill={C.muted}>
                          t (s)
                        </text>
                        <polygon points={`${a.X(2)},${a.Y(15)} ${a.X(6)},${a.Y(15)} ${a.X(6)},${a.Y(35)}`} fill={`${C.secant}18`} />
                        <Curve a={a} f={(t) => 5 + 5 * t} from={0} to={7} />
                        <line x1={a.X(2)} y1={a.Y(15)} x2={a.X(6) - 6} y2={a.Y(15)} stroke={C.secant} strokeWidth={2} strokeDasharray="5 4" />
                        <path d={arrowHeadPath(a.X(2), a.Y(15), a.X(6), a.Y(15), 7.5)} fill={C.secant} />
                        <line x1={a.X(6)} y1={a.Y(15)} x2={a.X(6)} y2={a.Y(35) + 6} stroke={C.secant} strokeWidth={2} strokeDasharray="5 4" />
                        <path d={arrowHeadPath(a.X(6), a.Y(15), a.X(6), a.Y(35), 7.5)} fill={C.secant} />
                        <Dot a={a} x={2} y={15} color={C.secant} />
                        <Dot a={a} x={6} y={35} color={C.secant} />
                        <text x={(a.X(2) + a.X(6)) / 2} y={a.Y(15) + 18} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.secant}>
                          Δt = 4 s
                        </text>
                        <text x={a.X(6) + 10} y={a.Y(25) + 4} fontSize={13} fontWeight={600} fill={C.secant}>
                          Δx = 20 m
                        </text>
                        {beat >= 1 && (
                          <g>
                            <rect x={a.X(0.4)} y={a.Y(38.5)} width={150} height={28} rx={7} fill={`${C.tangent}14`} stroke={C.tangent} strokeWidth={1.1} />
                            <text x={a.X(0.4) + 75} y={a.Y(38.5) + 19} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={C.tangent}>
                              v = 20 / 4 = 5 m/s
                            </text>
                          </g>
                        )}
                      </>
                    )}
                  </Ejes>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; otras formas">Parado y de vuelta</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Recta horizontal:</strong> la posición no cambia. El móvil está parado; su velocidad es 0.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Recta que baja:</strong> la posición disminuye. El móvil vuelve hacia el origen y su velocidad es negativa.</p>
                    <Note tone="blue">El signo de la velocidad indica el sentido del movimiento, no si va rápido o lento.</Note>
                  </Reveal>
                </div>
                <div>
                  <Ejes x0={0} x1={10} y0={0} y1={40} sy={5} step={2} label="Rectas horizontal y descendente">
                    {(a) => (
                      <>
                        <text x={a.X(0) + 12} y={a.Y(a.y1) - 3} fontSize={11} fill={C.muted}>
                          x (m)
                        </text>
                        <text x={479} y={a.Y(0) + 16} textAnchor="end" fontSize={11} fill={C.muted}>
                          t (s)
                        </text>
                        <Curve a={a} f={() => 25} from={0} to={10} color={C.curve} />
                        <text x={a.X(5.4)} y={a.Y(27.2)} textAnchor="start" fontSize={13} fontWeight={600} fill={C.curve}>
                          parado (v = 0 m/s)
                        </text>
                        {beat >= 1 && (
                          <>
                            <Curve a={a} f={(t) => 35 - 3 * t} from={0} to={10} color={C.derivative} />
                            <path d={arrowHeadPath(a.X(4), a.Y(23), a.X(6.5), a.Y(15.5), 8)} fill={C.derivative} />
                            <text x={a.X(5.2)} y={a.Y(12.5)} textAnchor="end" fontSize={13} fontWeight={600} fill={C.derivative}>
                              vuelve (v = −3 m/s)
                            </text>
                          </>
                        )}
                      </>
                    )}
                  </Ejes>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        const velocity = slope(state.start, state.end);
        const here = state.start + velocity * time;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Dibuja el paseo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un paseante está a 20 m del origen y vuelve hacia él a 2 m/s durante 10 s. Dibuja su gráfica posición-tiempo.</p>
                <p className="nb-caption">Arrastra los extremos de la recta. Avanza de dos en dos segundos para ver hacia dónde camina y cuánto se desplaza.</p>
                <Recorrido t={time} select={setTime} a={here} reverse={velocity < 0} />
                <p className="nb-caption">{hsub(`x₀ = ${state.start} m · v = ${num(velocity)} m/s`)}</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <Ejes x0={0} x1={10} y0={0} y1={40} sy={5} step={2} label="Reto: gráfica posición-tiempo del paseante">
                  {(a) => (
                    <>
                      <text x={a.X(0) + 12} y={a.Y(a.y1) - 3} fontSize={11} fill={C.muted}>
                        x (m)
                      </text>
                      <text x={479} y={a.Y(0) + 16} textAnchor="end" fontSize={11} fill={C.muted}>
                        t (s)
                      </text>
                      <line x1={a.X(0)} x2={a.X(10)} y1={a.Y(state.start)} y2={a.Y(state.start)} stroke={C.muted} strokeWidth={1} strokeDasharray="3 4" opacity={0.35} />
                      <line x1={a.X(0)} x2={a.X(10)} y1={a.Y(state.end)} y2={a.Y(state.end)} stroke={C.muted} strokeWidth={1} strokeDasharray="3 4" opacity={0.35} />
                      <line x1={a.X(0)} y1={a.Y(state.start)} x2={a.X(10)} y2={a.Y(state.end)} stroke={solved ? C.tangent : C.curve} strokeWidth={2.6} />
                      <path d={`M${a.X(time)} ${a.Y(0)} V${a.Y(here)} H${a.X(0)}`} stroke={C.secant} strokeDasharray="4 4" fill="none" pointerEvents="none" />
                      <circle cx={a.X(time)} cy={a.Y(here)} r={6} fill={C.secant} stroke="#fff" strokeWidth={2} pointerEvents="none" />
                      <DraggablePoint
                        x={a.X(0)}
                        y={a.Y(state.start)}
                        label={`Posición en t = 0 s: ${state.start} m`}
                        color={C.point}
                        step={a.Y(0) - a.Y(5)}
                        onMove={(_, py) => {
                          const m = toMeters(a, py);
                          setState((s) => (s.start === m ? s : { ...s, start: m, checked: false }));
                        }}
                      />
                      <DraggablePoint
                        x={a.X(10)}
                        y={a.Y(state.end)}
                        label={`Posición en t = 10 s: ${state.end} m`}
                        color={C.point}
                        step={a.Y(0) - a.Y(5)}
                        onMove={(_, py) => {
                          const m = toMeters(a, py);
                          setState((s) => (s.end === m ? s : { ...s, end: m, checked: false }));
                        }}
                      />
                    </>
                  )}
                </Ejes>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

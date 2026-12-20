"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Curve, Dot, Ejes } from "../ejercicios/ejes";
import { num } from "../fq2/movimiento";
import { hsub } from "../svg-sub";
import { useState } from "react";
import { Trayecto } from "./mecanica";
import { Coche, Cronometro, Pieza } from "./instrumentos";

/** Física y Química 3.º ESO · 06 El movimiento · 3. Movimiento rectilíneo uniformemente acelerado. */

/** Reto: coche que parte del reposo con a = 2 m/s². El alumno coloca su marca de los 5 s. */
export const A = 2;
export const T = 5;

type State = { x5: number; checked: boolean };
const INITIAL: State = { x5: 40, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.x5 === "number" && Number.isInteger(s.x5 / 5) && s.x5 >= 5 && s.x5 <= 50;
  return { x5: ok ? (s.x5 as number) : 40, checked: s.checked === true };
};

/** Posición desde el reposo: x = ½ · a · t². */
export const position = (a: number, t: number) => 0.5 * a * t * t;
/** Aceleración que corresponde a recorrer x metros en t segundos desde el reposo. */
export const accelFrom = (x: number, t: number) => (2 * x) / (t * t);

export function checkMarks(x5: number) {
  const a = accelFrom(x5, T);
  if (x5 === position(A, T)) return { ok: true, message: "Conseguido: x = ½ · 2 · 5² = 25 m. Las marcas de cada segundo están en 1, 4, 9, 16 y 25 m: tramos de 1, 3, 5, 7 y 9 m." };
  return { ok: false, message: `Con la marca de los 5 s en ${x5} m, la aceleración sería 2 · ${x5} / 25 = ${num(a)} m/s²; tiene que ser 2 m/s².` };
}

/** Regla horizontal de 0 a 50 m (8 px por metro) con las marcas de cada segundo. */
const RX = (m: number) => 40 + m * 8;

function Strobe({ y, xs, color, label }: { y: number; xs: number[]; color: string; label: string }) {
  const X = (m:number) => 40 + m*16;
  return (
    <g>
      <rect x={X(0) - 6} y={y - 11} width={X(25) - X(0) + 12} height={22} rx={11} fill={`${color}10`} stroke="#d9d0be" strokeWidth={1} />
      <line x1={X(0)} x2={X(25)} y1={y} y2={y} stroke={C.muted} strokeWidth={1.5} />
      {[0, 5, 10, 15, 20, 25].map((m) => (
        <line key={m} x1={X(m)} x2={X(m)} y1={y - 4} y2={y + 4} stroke={C.muted} strokeWidth={1} />
      ))}
      {xs.slice(0, -1).map((x0, i) => {
        const x1 = xs[i + 1];
        const mid = (X(x0) + X(x1)) / 2;
        const step = x1 - x0;
        if (step < 3) return null;
        return (
          <text key={`s${i}`} x={mid} y={y + 21} textAnchor="middle" fontSize={10.5} fill={color} opacity={0.85}>
            {`${step} m`}
          </text>
        );
      })}
      {xs.map((x, i) => (
        <g key={i}>
          <circle cx={X(x)} cy={y} r={6.5} fill={`${color}66`} stroke={color} strokeWidth={1.5} />
          <text x={X(x)} y={y - (i===1 && x===1 ? 31 : 16)} textAnchor="middle" fontSize={11} fontWeight={600} fill={color}>
            {`${i} s`}
          </text>
        </g>
      ))}
      <text x={X(0)} y={y + 39} fontSize={12.5} fontWeight={600} fill={C.ink}>
        {hsub(label)}
      </text>
    </g>
  );
}

export default function L27MRUA() {
  const [run, replay] = useState(0);
  const [state, setState] = useNotebookState("fq3-27", INITIAL, validate);
  const result = state.checked ? checkMarks(state.x5) : null;
  const solved = result?.ok === true;
  const marks = [0, 1, 2, 3, 4, 5].map((t) => (state.x5 * t * t) / 25);

  const pages: NotebookPage[] = [
    {
      title: "El MRUA",
      beats: 2,
      tutor: {
        say: ["En el MRUA la trayectoria es recta y la aceleración, constante: la velocidad cambia lo mismo cada segundo."],
        doubts: [{ id: "sin-t", label: "¿Y si no sé el tiempo?", message: "Se usa v² = v₀² + 2 · a · Δx. Desde el reposo con a = 2 m/s², tras 25 m: v² = 100, v = 10 m/s." }],
      },
    },
    {
      title: "Las gráficas del MRUA",
      beats: 2,
      tutor: {
        say: ["En el MRUA, la gráfica x–t es una parábola y la v–t, una recta inclinada."],
        doubts: [{ id: "doble", label: "¿Al doble de tiempo, el doble de distancia?", message: "No: desde el reposo, al doble de tiempo, cuatro veces la distancia, porque x depende de t²." }],
      },
    },
    {
      title: "Marca el quinto segundo",
      done: solved,
      tutor: {
        say: ["Un coche arranca desde el reposo con a = 2 m/s². Coloca la marca de dónde está a los 5 s."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Desde el reposo, x = ½ · a · t²." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-27" title="Movimiento rectilíneo uniformemente acelerado" level="Física y Química; 3.º ESO" pages={pages} onReset={() => { replay(0); setState(INITIAL); }}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; aceleración constante">El MRUA</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="v = v_0 + a\,t \qquad x = x_0 + v_0\,t + \tfrac{1}{2}\,a\,t^2" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En una foto con un destello cada segundo, el MRU deja marcas iguales; el MRUA, marcas cada vez más separadas.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Marcas de cada segundo en un MRU y en un MRUA">
                    <rect x={40} y={18} width={356} height={30} rx={10} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.2} />
                    <text x={218} y={37} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.ink}>
                      Foto estroboscópica · un destello cada 1 s
                    </text>
                    <g pointerEvents="none">
                      <Cronometro x={428} y={34} w={36} h={40} />
                    </g>

                    <Strobe y={114} xs={[0, 5, 10, 15, 20, 25]} color={C.curve} label="MRU · tramos iguales (5 m cada segundo)" />
                    <g opacity={beat >= 1 ? 1 : 0.15}>
                      <Strobe y={226} xs={[0, 1, 4, 9, 16, 25]} color={C.derivative} label="MRUA · a = 2 m/s² (tramos 1, 3, 5, 7, 9 m)" />
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; parábola y recta">Las gráficas del MRUA</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Posición–tiempo: una <strong>parábola</strong>. Con a = 2 m/s² desde el reposo, x = t².</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Velocidad–tiempo: una <strong>recta</strong> cuya pendiente es la aceleración: v = 2 t.</p>
                    <Note tone="blue">Desde el reposo, los tramos de cada segundo van como 1 : 3 : 5 : 7…</Note>
                  </Reveal>
                </div>
                <div>
                  <Ejes x0={0} x1={5} y0={0} y1={25} sx={1} sy={5} label="Posición y velocidad de un MRUA">
                    {(a) => (
                      <>
                        <text x={a.X(4.85)} y={a.Y(1.1)} textAnchor="end" fontSize={12} fill={C.muted}>
                          t (s)
                        </text>
                        <Curve a={a} f={(t) => t * t} from={0} to={5} color={C.derivative} />
                        {[1, 2, 3, 4, 5].map((t) => (
                          <Dot key={t} a={a} x={t} y={t * t} color={C.derivative} />
                        ))}
                        <rect x={a.X(0.3)} y={a.Y(23.5)} width={148} height={24} rx={8} fill="#fffef7" stroke={C.derivative} strokeWidth={1.1} />
                        <text x={a.X(0.3) + 74} y={a.Y(23.5) + 16} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.derivative}>
                          {hsub("x = t² (parábola, m)")}
                        </text>
                        {beat >= 1 && (
                          <>
                            <Curve a={a} f={(t) => 2 * t} from={0} to={5} color={C.curve} />
                            <Dot a={a} x={5} y={10} color={C.curve} />
                            <rect x={a.X(0.3)} y={a.Y(18.9)} width={132} height={24} rx={8} fill="#fffef7" stroke={C.curve} strokeWidth={1.1} />
                            <text x={a.X(0.3) + 66} y={a.Y(18.9) + 16} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.curve}>
                              v = 2·t (recta, m/s)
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
        const aRes = accelFrom(state.x5, T);
        const markColor = solved ? C.tangent : C.point;
        const carX = RX(state.x5);
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Marca el quinto segundo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un coche arranca desde el reposo con una aceleración de 2 m/s². ¿Dónde está a los 5 s?</p>
                <p className="nb-caption">Arrastra la marca de los 5 s. Pulsa «Ver salida» para seguir al coche y comparar lo que recorre cada segundo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: posición del coche a los 5 segundos">
                  <Pieza label="Ver salida" onPress={() => replay(n => n+1)}>
                    <rect x={168} y={5} width={144} height={34} rx={17} fill={C.curve} />
                    <path d="M187 15L198 22L187 29Z" fill="white" />
                    <text x={248} y={27} fill="white" textAnchor="middle" fontSize={15} fontWeight={700}>Ver salida</text>
                  </Pieza>
                  <path d="M20 80H460" stroke="#90aabe" strokeWidth={4} strokeLinecap="round" />
                  <g key={run} transform={`translate(${carX} 0)`} pointerEvents="none">
                    {run > 0 && <Trayecto from={RX(0)} to={carX} seconds={5} />}
                    <Coche x={-4} y={65} w={60} h={40} />
                  </g>
                  <line x1={RX(state.x5)} y1={86} x2={RX(state.x5)} y2={132} stroke={markColor} strokeWidth={1.4} strokeDasharray="4 3" pointerEvents="none" />

                  <rect x={RX(0) - 6} y={124} width={RX(50) - RX(0) + 12} height={32} rx={10} fill="#f6f1e4" stroke="#d9d0be" strokeWidth={1} />
                  <line x1={RX(0)} x2={RX(50)} y1={170} y2={170} stroke={C.ink} strokeWidth={2} />
                  {Array.from({ length: 11 }, (_, i) => (
                    <g key={i}>
                      <line x1={RX(i * 5)} x2={RX(i * 5)} y1={164} y2={176} stroke={C.ink} />
                      <text x={RX(i * 5)} y={196} textAnchor="middle" fontSize={11} fill={C.muted}>
                        {i * 5}
                      </text>
                    </g>
                  ))}
                  <text x={RX(50)} y={214} textAnchor="end" fontSize={12} fill={C.muted}>
                    metros
                  </text>
                  {marks.slice(0, 5).map((x, t) => (
                    <g key={t}>
                      <circle cx={RX(x)} cy={140} r={Math.min(5.5, 0.16*state.x5+1)} fill={`${C.derivative}55`} stroke={C.derivative} />
                      <text x={RX(x) - (t===0 ? 12 : 0)} y={t%2 ? 119 : 101} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.derivative}>
                        {`${t} s`}
                      </text>
                    </g>
                  ))}
                  <text x={RX(state.x5)} y={119} textAnchor="middle" fontSize={12} fontWeight={700} fill={markColor}>
                    5 s
                  </text>

                  <rect x={68} y={228} width={344} height={68} rx={12} fill="#fffef7" stroke={solved ? C.tangent : "#d9d0be"} strokeWidth={1.4} />
                  <text x={240} y={254} textAnchor="middle" fontSize={16} fontWeight={700} fill={solved ? C.tangent : C.ink}>
                    {`a los 5 s: ${state.x5} m`}
                  </text>
                  <text x={156} y={280} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={solved ? C.tangent : C.muted}>
                    {hsub(`a resultante = ${num(aRes)} m/s²`)}
                  </text>
                  <text x={330} y={280} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.tangent}>
                    {hsub("meta: a = 2 m/s²")}
                  </text>

                  <DraggablePoint
                    x={RX(state.x5)}
                    y={140}
                    label={`Marca de los 5 s en ${state.x5} m`}
                    color={markColor}
                    step={40}
                    onMove={(mx) => {
                      const x5 = Math.max(5, Math.min(50, Math.round((mx - RX(0)) / 40) * 5));
                      replay(0);
                      setState((s) => (s.x5 === x5 ? s : { x5, checked: false }));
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

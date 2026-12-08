"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Curve, Ejes } from "../ejercicios/ejes";
import { num } from "../fq2/movimiento";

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
  return (
    <g>
      <line x1={RX(0)} x2={RX(50)} y1={y} y2={y} stroke={C.muted} />
      {xs.map((x, i) => (
        <g key={i}>
          <circle cx={RX(x)} cy={y} r={7} fill={`${color}66`} stroke={color} />
          <text x={RX(x)} y={y - 12} textAnchor="middle" fontSize={11} fill={color}>
            {`${i} s`}
          </text>
        </g>
      ))}
      <text x={RX(0)} y={y + 22} fontSize={12} fill={C.ink}>
        {label}
      </text>
    </g>
  );
}

export default function L27MRUA() {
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
    <Notebook lessonId="fq3-27" title="Movimiento rectilíneo uniformemente acelerado" level="Física y Química · 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · aceleración constante">El MRUA</PageHeading>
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
                    <Strobe y={110} xs={[0, 5, 10, 15, 20, 25]} color={C.curve} label="MRU · 5 m cada segundo" />
                    {beat >= 1 && <Strobe y={220} xs={[0, 1, 4, 9, 16, 25]} color={C.derivative} label="MRUA · a = 2 m/s²" />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · parábola y recta">Las gráficas del MRUA</PageHeading>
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
                        <Curve a={a} f={(t) => t * t} from={0} to={5} color={C.derivative} />
                        <text x={a.X(4.2)} y={a.Y(22)} fontSize={12} fill={C.derivative}>
                          x (m)
                        </text>
                        {beat >= 1 && <Curve a={a} f={(t) => 2 * t} from={0} to={5} color={C.curve} />}
                        {beat >= 1 && (
                          <text x={a.X(4.2)} y={a.Y(9) - 6} fontSize={12} fill={C.curve}>
                            v (m/s)
                          </text>
                        )}
                      </>
                    )}
                  </Ejes>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Marca el quinto segundo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un coche arranca desde el reposo con una aceleración de 2 m/s². ¿Dónde está a los 5 s?</p>
                <p className="nb-caption">Arrastra la marca de los 5 s por la regla. Las de los segundos anteriores se colocan solas, en proporción 1 : 3 : 5 : 7 : 9.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: posición del coche a los 5 segundos">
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
                      <circle cx={RX(x)} cy={140} r={7} fill={`${C.derivative}55`} stroke={C.derivative} />
                      <text x={RX(x)} y={124} textAnchor="middle" fontSize={11} fill={C.derivative}>
                        {`${t} s`}
                      </text>
                    </g>
                  ))}
                  <text x={RX(state.x5)} y={110} textAnchor="middle" fontSize={12} fill={solved ? C.tangent : C.point}>
                    5 s
                  </text>
                  <text x={240} y={260} textAnchor="middle" fontSize={14} fill={solved ? C.tangent : C.ink}>
                    {`a los 5 s: ${state.x5} m`}
                  </text>
                  <DraggablePoint
                    x={RX(state.x5)}
                    y={140}
                    label={`Marca de los 5 s en ${state.x5} m`}
                    color={solved ? C.tangent : C.point}
                    step={40}
                    onMove={(mx) => {
                      const x5 = Math.max(5, Math.min(50, Math.round((mx - RX(0)) / 40) * 5));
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

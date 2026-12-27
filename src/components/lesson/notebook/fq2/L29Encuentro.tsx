"use client";

import { useState } from "react";
import { Recorrido } from "../interactivos/Recorrido";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { Curve, Dot, Ejes } from "../ejercicios/ejes";
import { hsub } from "../svg-sub";

/** Física y Química 2.º ESO · 06 El movimiento · 5. Problemas de movimiento y encuentro. */

/** Reto: A sale de 0 m a 10 m/s; B sale de 120 m hacia A. Que se crucen en 80 m. */
export const VA = 10;
export const B0 = 120;
type State = { end: number; checked: boolean };
const INITIAL: State = { end: 120, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.end === "number" && Number.isInteger(s.end / 10) && s.end >= 0 && s.end <= 120;
  return { end: ok ? (s.end as number) : 120, checked: s.checked === true };
};

/** `end` es la posición de B a los 12 s. Devuelve su velocidad (hacia A) y el punto de cruce. */
export function meeting(end: number) {
  const vb = (B0 - end) / 12;
  const t = B0 / (VA + vb);
  return { vb, t, x: VA * t };
}

export function checkMeeting(end: number) {
  const m = meeting(end);
  if (end === 60) return { ok: true, message: "Conseguido. B va a 5 m/s hacia el origen, así que su velocidad es −5 m/s. Al resolver 10 · t = 120 − 5 · t obtenemos t = 8 s. Se cruzan en x = 80 m." };
  return {
    ok: false,
    message: `Ahora se cruzan en x ${plainRelation(m.x, 1)} m. ${m.x > 80 ? "B tiene que ir más deprisa" : "B tiene que ir más despacio"} para que el cruce quede en 80 m.`,
  };
}

export default function L29Encuentro() {
  const [instant, setInstant] = useState<number | null>(4);
  const [state, setState] = useNotebookState("fq2-29", INITIAL, validate);
  const result = state.checked ? checkMeeting(state.end) : null;
  const m = meeting(state.end);

  const pages: NotebookPage[] = [
    {
      title: "Dos móviles en la misma gráfica",
      beats: 2,
      tutor: {
        say: ["Si dos móviles van por la misma recta, sus gráficas se pueden dibujar juntas."],
        doubts: [{ id: "origen", label: "¿Tienen que usar la misma referencia?", message: "Sí: las dos posiciones se miden desde el mismo origen, o la comparación no vale." }],
      },
    },
    {
      title: "Cuándo y dónde se cruzan",
      beats: 3,
      tutor: {
        say: ["Se encuentran cuando están en la misma posición en el mismo instante."],
        doubts: [{ id: "grafica", label: "¿Y en la gráfica?", message: "Es el punto donde se cortan las dos rectas: su t es el instante y su x, el lugar." }],
      },
    },
    {
      title: "Que se crucen en 80 m",
      done: result?.ok === true,
      tutor: {
        say: ["A sale de 0 m a 10 m/s. B sale de 120 m hacia A. Ajusta la velocidad de B para que se crucen en 80 m."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "A llega a 80 m a los 8 s. En esos 8 s, B tiene que recorrer 40 m." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-29" title="Problemas de movimiento y encuentro" level="Física y Química; 2.º ESO" pages={pages} onReset={() => { setInstant(4); setState(INITIAL); }}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; dos rectas">Dos móviles en la misma gráfica</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Ana sale de casa (0 m) a 20 m/s:</p>
                    <Formula tex="x_A = 20\,t" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Bruno sale a la vez desde 300 m y va hacia Ana a 10 m/s, así que su posición disminuye:</p>
                    <Formula tex="x_B = 300 - 10\,t" />
                  </Reveal>
                </div>
                <div>
                  <Ejes x0={0} x1={15} y0={0} y1={300} sy={30} step={2} label="Gráficas posición-tiempo de Ana y Bruno">
                    {(a) => (
                      <>
                        <text x={a.X(0) + 12} y={a.Y(a.y1) - 3} fontSize={11} fill={C.muted}>
                          x (m)
                        </text>
                        <text x={479} y={a.Y(0) + 16} textAnchor="end" fontSize={11} fill={C.muted}>
                          t (s)
                        </text>
                        <Curve a={a} f={(t) => 20 * t} from={0} to={15} color={C.curve} />
                        <Dot a={a} x={0} y={0} color={C.curve} />
                        <text x={a.X(6.4)} y={a.Y(98)} textAnchor="start" fontSize={13} fontWeight={600} fill={C.curve}>
                          {hsub("Ana: x_A = 20 t")}
                        </text>
                        {beat >= 1 && (
                          <>
                            <Curve a={a} f={(t) => 300 - 10 * t} from={0} to={15} color={C.derivative} />
                            <Dot a={a} x={0} y={300} color={C.derivative} />
                            <text x={a.X(14.5)} y={a.Y(122)} textAnchor="end" fontSize={13} fontWeight={600} fill={C.derivative}>
                              {hsub("Bruno: x_B = 300 − 10 t")}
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
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; misma posición, mismo instante">Cuándo y dónde se cruzan</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="x_A = x_B \;\Rightarrow\; 20\,t = 300 - 10\,t" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="30\,t = 300 \;\Rightarrow\; t = 10\ \text{s}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="x = 20 \cdot 10 = 200\ \text{m}" />
                    <Note tone="green">Se cruzan a los 10 s, a 200 m de casa de Ana.</Note>
                  </Reveal>
                </div>
                <div>
                  <Ejes x0={0} x1={15} y0={0} y1={300} sy={30} step={2} label="Punto de cruce de las dos rectas">
                    {(a) => (
                      <>
                        <text x={a.X(0) + 12} y={a.Y(a.y1) - 3} fontSize={11} fill={C.muted}>
                          x (m)
                        </text>
                        <text x={479} y={a.Y(0) + 16} textAnchor="end" fontSize={11} fill={C.muted}>
                          t (s)
                        </text>
                        <Curve a={a} f={(t) => 20 * t} from={0} to={15} color={C.curve} />
                        <Curve a={a} f={(t) => 300 - 10 * t} from={0} to={15} color={C.derivative} />
                        <text x={a.X(13.2)} y={a.Y(282)} textAnchor="end" fontSize={13} fontWeight={600} fill={C.curve}>
                          Ana
                        </text>
                        <text x={a.X(14.4)} y={a.Y(132)} textAnchor="end" fontSize={13} fontWeight={600} fill={C.derivative}>
                          Bruno
                        </text>
                        {beat >= 1 && (
                          <>
                            <path d={`M${a.X(10)},${a.Y(0)} V${a.Y(200)} H${a.X(0)}`} stroke={C.tangent} strokeWidth={1.3} strokeDasharray="5 4" fill="none" />
                            <text x={a.X(10) + 6} y={a.Y(14)} fontSize={12} fontWeight={700} fill={C.tangent}>
                              10 s
                            </text>
                            <text x={a.X(0) - 8} y={a.Y(200) + 4} textAnchor="end" fontSize={12} fontWeight={700} fill={C.tangent}>
                              200 m
                            </text>
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <circle cx={a.X(10)} cy={a.Y(200)} r={11} fill={`${C.tangent}22`} />
                            <Dot a={a} x={10} y={200} color={C.tangent} />
                            <rect x={a.X(1.8)} y={a.Y(206)} width={144} height={28} rx={7} fill="#fffef7" stroke={C.tangent} strokeWidth={1.2} />
                            <text x={a.X(1.8) + 72} y={a.Y(206) + 19} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.tangent}>
                              cruce: (10 s, 200 m)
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
        const time = instant ?? m.t;
        const posA = VA * time;
        const posB = B0 - m.vb * time;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Que se crucen en 80 m</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">A sale de 0 m a 10 m/s. B sale a la vez de 120 m y va hacia A. ¿A qué velocidad tiene que ir B para que se crucen en 80 m?</p>
                <p className="nb-caption">Mueve el extremo de la recta de B. Pulsa «Ver cruce» para comparar el encuentro con la marca de 80 m.</p>
                <Recorrido t={time} select={(t) => setInstant(t)} a={posA} b={posB} crossing={m.t} />
                <p className="nb-caption">Cruce · t {plainRelation(m.t, 2)} s · x {plainRelation(m.x, 1)} m</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <Ejes x0={0} x1={12} y0={0} y1={120} sy={10} step={2} label="Reto: velocidad de B para cruzarse en 80 metros">
                  {(a) => (
                    <>
                      <text x={a.X(0) + 12} y={a.Y(a.y1) - 3} fontSize={11} fill={C.muted}>
                        x (m)
                      </text>
                      <text x={479} y={a.Y(0) + 16} textAnchor="end" fontSize={11} fill={C.muted}>
                        t (s)
                      </text>
                      <line x1={a.X(0)} x2={a.X(12) + 8} y1={a.Y(80)} y2={a.Y(80)} stroke={C.secant} strokeWidth={1.3} strokeDasharray="6 4" />
                      <text x={a.X(11.8)} y={a.Y(80) - 6} textAnchor="end" fontSize={12} fontWeight={600} fill={C.secant}>
                        meta: 80 m
                      </text>
                      <Curve a={a} f={(t) => VA * t} from={0} to={12} color={C.curve} />
                      <line x1={a.X(0)} y1={a.Y(B0)} x2={a.X(12)} y2={a.Y(state.end)} stroke={C.derivative} strokeWidth={2.6} />
                      <path d={`M${a.X(time)} ${a.Y(0)} V${a.Y(120)}`} stroke={C.muted} strokeDasharray="3 4" pointerEvents="none" />
                      <circle cx={a.X(time)} cy={a.Y(posA)} r={5} fill={C.curve} stroke="#fff" pointerEvents="none" />
                      <circle cx={a.X(time)} cy={a.Y(posB)} r={5} fill={C.derivative} stroke="#fff" pointerEvents="none" />
                      <text x={a.X(10.6)} y={a.Y(VA * 10.6) - 10} textAnchor="end" fontSize={12.5} fontWeight={600} fill={C.curve}>
                        A (10 m/s)
                      </text>
                      {(() => {
                        const by = B0 - ((B0 - state.end) * 4.2) / 12;
                        const ly = state.end >= 90 ? a.Y(by) + 18 : a.Y(by) - 12;
                        return (
                          <text x={a.X(4.2)} y={ly} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.derivative}>
                            {`B: v ${plainRelation(-m.vb, 1)} m/s`}
                          </text>
                        );
                      })()}
                      {m.t <= 12 && (
                        <>
                          <path d={`M${a.X(m.t)},${a.Y(0)} V${a.Y(m.x)} H${a.X(0)}`} stroke={solved ? C.tangent : C.point} strokeWidth={1.2} strokeDasharray="4 4" opacity={0.7} fill="none" />
                          <circle cx={a.X(m.t)} cy={a.Y(m.x)} r={10} fill={`${solved ? C.tangent : C.point}22`} />
                          <Dot a={a} x={m.t} y={m.x} color={solved ? C.tangent : C.point} hollow />
                        </>
                      )}
                      <DraggablePoint
                        x={a.X(12)}
                        y={a.Y(state.end)}
                        label={`Posición de B a los 12 s: ${state.end} m`}
                        color={C.derivative}
                        step={a.Y(0) - a.Y(10)}
                        onMove={(_, py) => {
                          const per = a.Y(0) - a.Y(1);
                          const v = Math.max(0, Math.min(120, Math.round((a.Y(0) - py) / per / 10) * 10));
                          setState((s) => (s.end === v ? s : { end: v, checked: false }));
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

"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Curve, Dot, Ejes } from "../ejercicios/ejes";
import { num } from "../fq2/movimiento";

/** Física y Química 3.º ESO · 06 El movimiento · 2. La aceleración. */

/** Reto: moto a 10 m/s que acelera a 3 m/s² durante 4 s. El alumno coloca su velocidad a los 4 s. */
export const V0 = 10;
export const T_END = 4;
export const TARGET_A = 3;

type State = { v: number; checked: boolean };
const INITIAL: State = { v: 14, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.v === "number" && Number.isInteger((s.v - 2) / 4) && s.v >= 2 && s.v <= 30;
  return { v: ok ? (s.v as number) : 14, checked: s.checked === true };
};

/** Aceleración media (m/s²) al pasar de v0 a v en t segundos. */
export const acceleration = (v0: number, v: number, t: number) => (v - v0) / t;

export function checkAcceleration(v: number) {
  const a = acceleration(V0, v, T_END);
  if (a === TARGET_A) return { ok: true, message: "Conseguido: v = 10 + 3 · 4 = 22 m/s. La recta sube 12 m/s en 4 s: pendiente 3 m/s²." };
  return {
    ok: false,
    message: `Con ${v} m/s a los 4 s, a = (${v} − 10) / 4 = ${num(a)} m/s²${a < 0 ? ": la moto frenaría" : ""}. Tiene que ser 3 m/s².`,
  };
}

export default function L26Aceleracion() {
  const [state, setState] = useNotebookState("fq3-26", INITIAL, validate);
  const result = state.checked ? checkAcceleration(state.v) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Cuando la velocidad cambia",
      beats: 2,
      tutor: {
        say: ["La aceleración mide cuánto cambia la velocidad en cada segundo."],
        doubts: [{ id: "curva", label: "¿Al girar también se acelera?", message: "Sí: aunque la rapidez no cambie, cambia la dirección de la velocidad. Eso también es aceleración." }],
      },
    },
    {
      title: "El signo de la aceleración",
      beats: 2,
      tutor: {
        say: ["Si la aceleración va en el sentido del movimiento, el móvil acelera; si va en contra, frena."],
        doubts: [{ id: "cero", label: "¿Y si a = 0?", message: "La velocidad no cambia: es un movimiento rectilíneo uniforme." }],
      },
    },
    {
      title: "Dibuja la aceleración de la moto",
      done: solved,
      tutor: {
        say: ["Una moto lleva 10 m/s y acelera a 3 m/s² durante 4 s. Coloca su velocidad a los 4 s en la gráfica."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Cada segundo gana 3 m/s: v = v₀ + a · t." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-26" title="La aceleración" level="Física y Química · 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · metros por segundo, cada segundo">Cuando la velocidad cambia</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="a = \dfrac{v - v_0}{t} \quad (\text{m/s}^2)" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Un coche pasa de 0 a 20 m/s en 5 s: a = 20 / 5 = 4 m/s². Cada segundo va 4 m/s más rápido.</p>
                  </Reveal>
                </div>
                <div>
                  <Ejes x0={0} x1={6} y0={0} y1={30} sx={1} sy={5} label="Velocidad de un coche que acelera a 4 metros por segundo al cuadrado">
                    {(a) => (
                      <>
                        {[0, 1, 2, 3, 4, 5].map((t) => (
                          <Dot key={t} a={a} x={t} y={4 * t} color={C.curve} />
                        ))}
                        {beat >= 1 && (
                          <>
                            <Curve a={a} f={(t) => 4 * t} from={0} to={5} color={C.curve} />
                            <path d={`M${a.X(2)},${a.Y(8)} H${a.X(3)} V${a.Y(12)}`} fill="none" stroke={C.derivative} strokeWidth={2} />
                            <text x={a.X(3) + 6} y={a.Y(10) + 4} fontSize={12} fill={C.derivative}>
                              +4 m/s en 1 s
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
              <PageHeading eyebrow="Explicar · acelerar o frenar">El signo de la aceleración</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>a &gt; 0: la velocidad aumenta. En cualquier instante, v = v₀ + a · t.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>a &lt; 0: frena. Un coche a 25 m/s con a = −5 m/s² se para en 25 / 5 = 5 s.</p>
                    <Note tone="red">Frenar también es acelerar, con signo negativo.</Note>
                  </Reveal>
                </div>
                <div>
                  <Ejes x0={0} x1={6} y0={0} y1={30} sx={1} sy={5} label="Gráficas velocidad-tiempo al acelerar y al frenar">
                    {(a) => (
                      <>
                        <Curve a={a} f={(t) => 5 + 4 * t} from={0} to={5} color={C.curve} />
                        {beat >= 1 && <Curve a={a} f={(t) => 25 - 5 * t} from={0} to={5} color={C.derivative} />}
                        {beat >= 1 && <Dot a={a} x={5} y={0} color={C.derivative} label="parado" />}
                      </>
                    )}
                  </Ejes>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Dibuja la aceleración de la moto</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una moto lleva 10 m/s y acelera a 3 m/s² durante 4 s. Dibuja su gráfica velocidad–tiempo.</p>
                <p className="nb-caption">Arrastra arriba o abajo el extremo de la recta, a los 4 s.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <Ejes x0={0} x1={6} y0={0} y1={30} sx={1} sy={5} label="Reto: velocidad de la moto a los 4 segundos">
                  {(a) => (
                    <>
                      <line x1={a.X(0)} y1={a.Y(V0)} x2={a.X(T_END)} y2={a.Y(state.v)} stroke={solved ? C.tangent : C.curve} strokeWidth={3} />
                      <Dot a={a} x={0} y={V0} color={C.ink} label="10 m/s" />
                      <text x={a.X(0) + 8} y={a.Y(29)} fontSize={13} fill={solved ? C.tangent : C.ink}>
                        {`a = (${state.v} − 10) / 4 = ${num(acceleration(V0, state.v, T_END))} m/s²`}
                      </text>
                      <DraggablePoint
                        x={a.X(T_END)}
                        y={a.Y(state.v)}
                        label={`Velocidad a los 4 s: ${state.v} m/s`}
                        color={C.curve}
                        step={a.Y(0) - a.Y(4)}
                        onMove={(_, py) => {
                          const per = a.Y(0) - a.Y(1);
                          const v = Math.max(2, Math.min(30, 2 + Math.round(((a.Y(0) - py) / per - 2) / 4) * 4));
                          setState((s) => (s.v === v ? s : { v, checked: false }));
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

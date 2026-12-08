"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { Jump, LinePoint, Mark, nat, NumberLine, StairJump } from "./shared";

/** Reto: dibujar −4 + 9 − 7 como tres saltos desde 0. */
export const MOVES = [-4, 9, -7] as const;
const signed = (n: number) => (n > 0 ? `+${n}` : nat(n));

type State = { p: number[]; checked: boolean };
const INITIAL: State = { p: [2, 4, 6], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const p = Array.isArray(s.p) && s.p.length === 3 ? s.p.map((v, i) => Math.round(num(v, INITIAL.p[i]!, -10, 10))) : INITIAL.p;
  return { p, checked: s.checked === true };
};

/** Comprueba cada salto: P1 = −4, P2 = P1 + 9, P3 = P2 − 7. */
export function checkJumps(p: number[]) {
  let from = 0;
  for (let i = 0; i < MOVES.length; i += 1) {
    const jump = p[i]! - from;
    if (jump !== MOVES[i])
      return {
        ok: false,
        message: `El salto ${i + 1} va de ${nat(from)} a ${nat(p[i]!)}: es ${signed(jump)}, y tendría que ser ${signed(MOVES[i]!)}.`,
      };
    from = p[i]!;
  }
  return { ok: true, message: "Conseguido: −4 + 9 − 7 = 5 − 7 = −2." };
}

export default function N13SumaRestaEnteros() {
  const [state, setState] = useNotebookState("n1e-13", INITIAL, validate);
  const result = state.checked ? checkJumps(state.p) : null;

  const pages: NotebookPage[] = [
    {
      title: "Mismo signo",
      beats: 3,
      tutor: {
        say: ["Dos pérdidas seguidas se acumulan: los saltos van en el mismo sentido."],
        doubts: [
          {
            id: "regla",
            label: "¿Cuál es la regla?",
            message: "Se suman los valores absolutos y se deja el mismo signo.",
          },
        ],
      },
    },
    {
      title: "Distinto signo",
      beats: 3,
      tutor: {
        say: ["Un salto a la derecha y otro a la izquierda se compensan en parte."],
        doubts: [
          {
            id: "regla",
            label: "¿Cuál es la regla?",
            message: "Se restan los valores absolutos y se pone el signo del que tiene mayor valor absoluto.",
          },
          {
            id: "orden",
            label: "¿Puedo cambiar el orden?",
            message: "Sí, si cada número conserva su signo: +2 − 5 = −5 + 2 = −3.",
          },
        ],
      },
    },
    {
      title: "Varios números: agrupar",
      beats: 3,
      tutor: {
        say: ["Con muchos números, junta los positivos por un lado y los negativos por otro."],
        doubts: [
          {
            id: "signo",
            label: "¿Qué signo lleva cada número?",
            message: "El que tiene delante: en 3 − 8 + 6 − 4, el 8 y el 4 son negativos.",
          },
        ],
      },
    },
    {
      title: "Reto: dibuja la cuenta",
      done: result?.ok === true,
      tutor: {
        say: ["Dibuja −4 + 9 − 7 en la recta: cada punto es el final de un salto."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Empieza en 0. El primer salto es 4 hacia la izquierda; el segundo, 9 hacia la derecha.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-13"
      title="Sumas y restas de enteros"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · saltos en el mismo sentido">Mismo signo</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Te quitan 3 € y, un rato después, otros 8 €.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Primera pérdida: un salto de 3 hacia la izquierda.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Segunda pérdida: 8 más en el mismo sentido.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="-3 - 8 = -11" />
                    <Note tone="green">Mismo signo: se suman los valores absolutos y se deja el signo.</Note>
                  </Reveal>
                </div>
                <div>
                  <NumberLine label="Saltos −3 y −8" min={-14} max={4} tick={1} every={2}>
                    {(line) => (
                      <>
                        <Mark line={line} at={0} />
                        <Jump line={line} from={0} to={-3} label="−3" color={C.derivative} />
                        {beat >= 1 && <Jump line={line} from={-3} to={-11} label="−8" color={C.derivative} />}
                        {beat >= 2 && <Mark line={line} at={-11} label="−11" color={C.tangent} above={false} />}
                      </>
                    )}
                  </NumberLine>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · saltos que se compensan">Distinto signo</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Ganas 2 € y gastas 5 €.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Un salto de 2 a la derecha…</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>… y otro de 5 a la izquierda. Pasa del 0 y acaba en −3.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="+2 - 5 = -3" />
                    <Note tone="green">Distinto signo: se restan los valores absolutos (5 − 2 = 3) y gana el signo del mayor.</Note>
                  </Reveal>
                </div>
                <div>
                  <NumberLine label="Saltos +2 y −5" min={-6} max={6} tick={1} every={1}>
                    {(line) => (
                      <>
                        <Mark line={line} at={0} />
                        <Jump line={line} from={0} to={2} label="+2" color={C.curve} />
                        {beat >= 1 && <Jump line={line} from={2} to={-3} label="−5" color={C.derivative} lift={1.3} />}
                        {beat >= 2 && <Mark line={line} at={-3} label="−3" color={C.tangent} above={false} />}
                      </>
                    )}
                  </NumberLine>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · dos caminos">Varios números: agrupar</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">3 − 8 + 6 − 4</p>
                  <Reveal at={0} beat={beat}>
                    <p>De izquierda a derecha: 3 − 8 = −5; −5 + 6 = 1; 1 − 4 = −3.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Agrupando: positivos 3 + 6 = 9; negativos −8 − 4 = −12.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="9 - 12 = -3" />
                    <Note tone="green">Los dos caminos llegan al mismo punto.</Note>
                  </Reveal>
                </div>
                <div>
                  <NumberLine label="3 − 8 + 6 − 4 paso a paso" min={-10} max={8} tick={1} every={2} height={160} y={125}>
                    {(line) => (
                      <>
                        <StairJump line={line} from={0} to={3} level={0} label="+3" color={C.curve} />
                        <StairJump line={line} from={3} to={-5} level={1} label="−8" color={C.derivative} />
                        <StairJump line={line} from={-5} to={1} level={2} label="+6" color={C.curve} />
                        <StairJump line={line} from={1} to={-3} level={3} label="−4" color={C.derivative} />
                        <line x1={line.x(-3)} x2={line.x(-3)} y1={line.y - 94} y2={line.y} stroke={C.tangent} strokeDasharray="3 3" />
                        <Mark line={line} at={-3} color={C.tangent} />
                      </>
                    )}
                  </NumberLine>
                  {beat >= 1 && (
                    <NumberLine label="Positivos juntos y negativos juntos" min={-10} max={10} tick={1} every={2} height={150} y={100}>
                      {(line) => (
                        <>
                          <StairJump line={line} from={0} to={9} level={0} label="+9" color={C.curve} />
                          <StairJump line={line} from={9} to={-3} level={1} label="−12" color={C.derivative} />
                          <Mark line={line} at={-3} color={C.tangent} />
                        </>
                      )}
                    </NumberLine>
                  )}
                  <p className="nb-caption">Arriba: de izquierda a derecha. Abajo: agrupando.</p>
                </div>
              </div>
            </>
          );
        const p = state.p;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Dibuja la cuenta</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Dibuja −4 + 9 − 7 en la recta. Arrastra P₁, P₂ y P₃ al final de cada salto, empezando en 0.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <NumberLine label="Reto: recta de −10 a 10" min={-10} max={10} tick={1} every={2} height={240} y={150}>
                  {(line) => (
                    <>
                      <Mark line={line} at={0} />
                      {p.map((v, i) => {
                        const from = i === 0 ? 0 : p[i - 1]!;
                        if (v === from) return null;
                        const d = v - from;
                        return <StairJump key={i} line={line} from={from} to={v} level={i} label={signed(d)} color={d > 0 ? C.curve : C.derivative} />;
                      })}
                      {p.map((v, i) => (
                        <text key={`t${i}`} x={line.x(v)} y={line.y + 48 + i * 18} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.point}>
                          P{["₁", "₂", "₃"][i]}
                        </text>
                      ))}
                      {p.map((v, i) => (
                        <LinePoint
                          key={`p${i}`}
                          line={line}
                          at={v}
                          name={`P${i + 1}`}
                          step={1}
                          onMove={(nv) => setState((s) => ({ ...s, p: s.p.map((w, j) => (j === i ? nv : w)), checked: false }))}
                        />
                      ))}
                    </>
                  )}
                </NumberLine>
                <p className="nb-caption">Azul: saltos a la derecha. Rojo: saltos a la izquierda.</p>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { checkOscilaConverge, es } from "./sucesiones";

export { checkOscilaConverge };

type State = { r: number; checked: boolean };
const INITIAL: State = { r: 0.5, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { r: Math.round(num(s.r, 0.5, -2, 2) * 4) / 4, checked: s.checked === true };
};

const Y0 = 120,
  UY = 38,
  NX = (n: number) => 44 + n * 31;
const clampY = (v: number) => Y0 - Math.max(-2.6, Math.min(2.6, v)) * UY;
const RX0 = 80,
  RX1 = 400,
  RY = 280;
const rx = (r: number) => RX0 + ((r + 2) / 4) * (RX1 - RX0);

/** Puntos (n, aₙ) para n = 1…12, con el eje y la cota opcional. */
function SeqDots({ f, color, bound }: { f: (n: number) => number; color: string; bound?: number }) {
  return (
    <g pointerEvents="none">
      <line x1={30} x2={440} y1={Y0} y2={Y0} stroke={C.ink} />
      <line x1={NX(0)} x2={NX(0)} y1={14} y2={226} stroke={C.ink} strokeOpacity={0.5} />
      {[-2, -1, 1, 2].map((v) => (
        <text key={v} x={NX(0) - 6} y={Y0 - v * UY + 4} textAnchor="end" fontSize={10} fill={C.muted}>
          {es(v)}
        </text>
      ))}
      {bound !== undefined && <line x1={30} x2={440} y1={Y0 - bound * UY} y2={Y0 - bound * UY} stroke={C.secant} strokeDasharray="6 4" />}
      {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
        <circle key={n} cx={NX(n)} cy={clampY(f(n))} r={5} fill={color} />
      ))}
    </g>
  );
}

export default function S34Tipos() {
  const [state, setState] = useNotebookState("n1b-34", INITIAL, validate);
  const result = state.checked ? checkOscilaConverge(state.r) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "¿Qué hacen los términos al avanzar?",
      beats: 3,
      tutor: {
        say: ["Al avanzar n, una sucesión puede acercarse a un número (convergente), crecer o decrecer sin límite (divergente) o saltar sin decidirse (oscilante)."],
        doubts: [{ id: "oscilante", label: "¿Oscilante quiere decir que cambia de signo?", message: "No siempre: (−1)ⁿ oscila entre −1 y 1, pero 1, 2, 1, 2… también oscila." }],
      },
    },
    {
      title: "Monotonía y acotación",
      beats: 3,
      tutor: {
        say: ["Creciente: cada término es mayor o igual que el anterior. Acotada superiormente: ningún término pasa de cierto número."],
        doubts: [{ id: "cota", label: "¿La cota es única?", message: "No: si 10 es cota, 11 también. La menor de todas se llama supremo." }],
      },
    },
    {
      title: "Un teorema",
      beats: 3,
      tutor: {
        say: ["Toda sucesión creciente y acotada superiormente es convergente: se va acercando a su supremo."],
        doubts: [{ id: "por-que", label: "¿Por qué tiene que converger?", message: "Sube siempre, pero no puede pasar de la cota: los términos se amontonan bajo ella." }],
      },
    },
    {
      title: "Reto: oscila y converge",
      done: solved,
      tutor: {
        say: ["Los puntos son aₙ = rⁿ. Mueve r hasta que la sucesión oscile (cambie de signo) y a la vez converja."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Para cambiar de signo, r tiene que ser negativo. Para converger, |r| < 1." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-34" title="Convergentes, divergentes y oscilantes" level="1.º de Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · comportamiento">¿Qué hacen los términos al avanzar?</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>1/n: se acerca a 0. Convergente.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>n/4: crece sin parar. Divergente.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>(−1)ⁿ: salta entre −1 y 1. Oscilante.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Sucesión convergente, divergente y oscilante">
                    <SeqDots f={[(n: number) => 1 / n, (n: number) => n / 4, (n: number) => (-1) ** n][Math.min(beat, 2)]!} color={[C.tangent, C.secant, C.point][Math.min(beat, 2)]!} />
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1 || page === 2)
          return (
            <>
              <PageHeading eyebrow={page === 1 ? "Explicar · crecer y acotar" : "Explicar · teorema"}>{page === 1 ? "Monotonía y acotación" : "Un teorema"}</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">aₙ = 2 − 1/n: 1; 1,5; 1,67; 1,75; …</p>
                  {page === 1 ? (
                    <>
                      <Reveal at={0} beat={beat}>
                        <p>Cada término es mayor que el anterior: creciente.</p>
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <p>Ninguno llega a 2: acotada superiormente por 2.</p>
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Note tone="blue">Y por debajo, por 1: también está acotada inferiormente.</Note>
                      </Reveal>
                    </>
                  ) : (
                    <>
                      <Reveal at={0} beat={beat}>
                        <p>Creciente y acotada superiormente…</p>
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <p>…así que converge.</p>
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Note tone="green">Su límite es 2: los términos se amontonan bajo la cota.</Note>
                      </Reveal>
                    </>
                  )}
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Sucesión creciente bajo la cota 2">
                    <SeqDots f={(n) => 2 - 1 / n} color={C.curve} bound={page === 1 ? (beat >= 1 ? 2 : undefined) : 2} />
                  </svg>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Oscila y converge</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Los puntos son <strong>aₙ = rⁿ</strong>. Mueve r (de 0,25 en 0,25) hasta que la sucesión <strong>oscile y converja</strong> a la vez.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: elegir r para que rⁿ oscile y converja" data-notebook-interactive="true">
                  <SeqDots f={(n) => state.r ** n} color={ink} />
                  <g pointerEvents="none">
                    <line x1={RX0 - 10} x2={RX1 + 10} y1={RY} y2={RY} stroke={C.ink} />
                    {[-2, -1, 0, 1, 2].map((v) => (
                      <g key={v}>
                        <line x1={rx(v)} x2={rx(v)} y1={RY - 5} y2={RY + 5} stroke={C.ink} />
                        <text x={rx(v)} y={RY + 20} textAnchor="middle" fontSize={11} fill={C.muted}>
                          {es(v)}
                        </text>
                      </g>
                    ))}
                    <text x={RX0 - 20} y={RY + 5} textAnchor="end" fontSize={15} fontWeight={700} fill={ink}>
                      r
                    </text>
                    <text x={rx(state.r)} y={RY - 14} textAnchor="middle" fontSize={12} fontWeight={700} fill={ink}>
                      {es(state.r)}
                    </text>
                  </g>
                  <DraggablePoint
                    x={rx(state.r)}
                    y={RY}
                    label="Valor de r"
                    color={ink}
                    step={(RX1 - RX0) / 16}
                    onMove={(mx) => setState(() => ({ r: Math.max(-2, Math.min(2, Math.round(((mx - RX0) / (RX1 - RX0)) * 16) / 4 - 2)), checked: false }))}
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

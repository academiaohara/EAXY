"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { checkIndeterminado } from "./sistemas";
import { es } from "./algebra";

export { checkIndeterminado };

type State = { m: number; n: number; checked: boolean };
const INITIAL: State = { m: 0, n: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { m: Math.round(num(s.m, 0, -4, 4)), n: Math.round(num(s.n, 0, -4, 4)), checked: s.checked === true };
};

const LX0 = 120,
  LX1 = 440;
const UNIT = (LX1 - LX0) / 8;
const lx = (v: number) => LX0 + (v + 4) * UNIT;

/** Recta corta de −4 a 4 con el nombre del parámetro. */
function ParamLine({ y, name, color }: { y: number; name: string; color: string }) {
  return (
    <g pointerEvents="none">
      <text x={LX0 - 24} y={y + 5} textAnchor="end" fontSize={16} fontWeight={700} fill={color}>
        {name}
      </text>
      <line x1={LX0 - 10} x2={LX1 + 10} y1={y} y2={y} stroke={C.ink} strokeWidth={1.4} />
      {Array.from({ length: 9 }, (_, k) => k - 4).map((v) => (
        <g key={v}>
          <line x1={lx(v)} x2={lx(v)} y1={y - 4} y2={y + 4} stroke={C.ink} />
          <text x={lx(v)} y={y + 20} textAnchor="middle" fontSize={11} fill={C.muted}>
            {es(v)}
          </text>
        </g>
      ))}
    </g>
  );
}

export default function G28Discusion() {
  const [state, setState] = useNotebookState("n1b-28", INITIAL, validate);
  const result = state.checked ? checkIndeterminado(state.m, state.n) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "La última ecuación lo decide",
      beats: 3,
      tutor: {
        say: ["Al escalonar, la última fila queda a·z = b. Si a ≠ 0 hay solución única; si queda 0z = b con b ≠ 0, no hay ninguna."],
        doubts: [{ id: "nombres", label: "¿Qué significan las siglas?", message: "SCD: compatible determinado. SCI: compatible indeterminado. SI: incompatible." }],
      },
    },
    {
      title: "Compatible indeterminado: un parámetro",
      beats: 3,
      tutor: {
        say: ["Si la última fila queda 0z = 0, desaparece: z es libre. Se llama z = k y las demás incógnitas se expresan en función de k."],
        doubts: [{ id: "cuantas", label: "¿Cuántas soluciones hay?", message: "Infinitas: una para cada valor de k." }],
      },
    },
    {
      title: "Una solución particular",
      beats: 3,
      tutor: {
        say: ["Dando un valor concreto al parámetro se obtiene una de las infinitas soluciones."],
        doubts: [{ id: "geometria", label: "¿Qué se ve en el espacio?", message: "Tres planos que se cortan en una recta: sus puntos son las soluciones." }],
      },
    },
    {
      title: "Reto: infinitas soluciones",
      done: solved,
      tutor: {
        say: ["Al escalonar, la última fila queda (m − 2)z = n − 1. Mueve m y n para que el sistema sea compatible indeterminado."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "La última fila tiene que desaparecer: 0z = 0." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-28" title="Discusión de sistemas" level="1.º de Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · clasificar">La última ecuación lo decide</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>3z = 6: z = 2. Compatible determinado.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>0z = 5: imposible. Incompatible.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>0z = 0: siempre cierto. Compatible indeterminado.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Las tres formas de la última fila">
                    {[
                      ["3z = 6", "SCD", C.tangent],
                      ["0z = 5", "SI", C.secant],
                      ["0z = 0", "SCI", C.point],
                    ].map(([row, tag, col], i) =>
                      beat >= i ? (
                        <g key={tag}>
                          <text x={120} y={100 + i * 70} fontSize={26} fontFamily="Georgia, serif" fill={C.ink}>
                            {row}
                          </text>
                          <rect x={300} y={76 + i * 70} width={70} height={34} rx={8} fill={`${col}22`} stroke={col} />
                          <text x={335} y={99 + i * 70} textAnchor="middle" fontSize={16} fontWeight={700} fill={col}>
                            {tag}
                          </text>
                        </g>
                      ) : null,
                    )}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · parámetro">Compatible indeterminado: un parámetro</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\begin{cases} x + 3y - z = 4 \\ \quad\;\; y - 4z = -6 \\ \qquad\;\; 0z = 0 \end{cases}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="z = k \;\Rightarrow\; y = -6 + 4k" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="x = 4 - 3(-6 + 4k) + k = 22 - 11k" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Soluciones en función de k">
                    <text x={240} y={150} textAnchor="middle" fontSize={26} fontWeight={700} fill={C.point} fontFamily="Georgia, serif">
                      {beat >= 2 ? "(22 − 11k, −6 + 4k, k)" : beat >= 1 ? "( ?, −6 + 4k, k)" : "z = k"}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · elegir k">Una solución particular</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>k = 0: (22, −6, 0).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>k = 2: (0, 2, 2).</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Comprueba (0, 2, 2) en x + 3y − z = 4: 0 + 6 − 2 = 4.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Una recta de soluciones">
                    <line x1={60} y1={260} x2={420} y2={60} stroke={C.point} strokeWidth={3} />
                    {[
                      [0, 260 - 0, "k = 0"],
                      [2, 0, "k = 2"],
                    ].map(([k, , t], i) =>
                      beat >= i ? (
                        <g key={t as string}>
                          <circle cx={120 + (k as number) * 90} cy={227 - (k as number) * 50} r={6} fill={C.secant} />
                          <text x={130 + (k as number) * 90} y={220 - (k as number) * 50} fontSize={13} fontWeight={700} fill={C.secant}>
                            {t as string}
                          </text>
                        </g>
                      ) : null,
                    )}
                  </svg>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        const a = state.m - 2;
        const b = state.n - 1;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Infinitas soluciones</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Al escalonar el sistema, la última fila queda <strong>(m − 2)z = n − 1</strong>. Mueve m y n para que tenga <strong>infinitas soluciones</strong>.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: parámetros para infinitas soluciones" data-notebook-interactive="true">
                  <g pointerEvents="none" fontFamily="Georgia, serif">
                    <text x={60} y={50} fontSize={20} fill={C.muted}>
                      x + y − z = 3
                    </text>
                    <text x={92} y={86} fontSize={20} fill={C.muted}>
                      y + 2z = 5
                    </text>
                    <text x={140} y={128} fontSize={24} fontWeight={700} fill={ink}>
                      {`${es(a)}z = ${es(b)}`}
                    </text>
                  </g>
                  <ParamLine y={190} name="m" color={C.curve} />
                  <ParamLine y={260} name="n" color={C.secant} />
                  <DraggablePoint
                    x={lx(state.m)}
                    y={190}
                    label="Valor de m"
                    color={C.curve}
                    step={UNIT}
                    onMove={(mx) => setState((s) => ({ ...s, m: Math.max(-4, Math.min(4, Math.round((mx - LX0) / UNIT - 4))), checked: false }))}
                  />
                  <DraggablePoint
                    x={lx(state.n)}
                    y={260}
                    label="Valor de n"
                    color={C.secant}
                    step={UNIT}
                    onMove={(mx) => setState((s) => ({ ...s, n: Math.max(-4, Math.min(4, Math.round((mx - LX0) / UNIT - 4))), checked: false }))}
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

"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const X_MIN = -2;
const X_MAX = 4;
const Y_MIN = -5;
const Y_MAX = 5;

const AXIS_LEFT = 86;
const AXIS_RIGHT = 436;
const xPos = (v: number) => AXIS_LEFT + ((v - X_MIN) / (X_MAX - X_MIN)) * (AXIS_RIGHT - AXIS_LEFT);
const yPos = (v: number) => AXIS_LEFT + ((v - Y_MIN) / (Y_MAX - Y_MIN)) * (AXIS_RIGHT - AXIS_LEFT);
const STEP_X = (AXIS_RIGHT - AXIS_LEFT) / (X_MAX - X_MIN);
const STEP_Y = (AXIS_RIGHT - AXIS_LEFT) / (Y_MAX - Y_MIN);

type State = { x: number; y: number; checked: boolean };
const INITIAL: State = { x: 0, y: 0, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    x: Math.round(num(s.x, INITIAL.x, X_MIN, X_MAX)),
    y: Math.round(num(s.y, INITIAL.y, Y_MIN, Y_MAX)),
    checked: s.checked === true,
  };
};

/**
 * Validador puro del reto de T34 (método de sustitución):
 * Sistema: 5x + y = 1 (y = 1 − 5x) y 3x − 2y = 11 → x = 1, y = −4.
 */
export function checkSubstitution3Eso(x: number, y: number) {
  const targetY = 1 - 5 * x;
  if (Math.abs(y - targetY) > 1e-9) {
    return {
      ok: false,
      message: `De 5x + y = 1 se despeja y = 1 − 5x. Con x = ${es(x)}, resulta y = ${es(targetY)}, pero has situado y = ${es(y)}.`,
    };
  }
  const eq2 = 3 * x - 2 * y;
  if (Math.abs(eq2 - 11) > 1e-9) {
    return {
      ok: false,
      message: `Cumples y = 1 − 5x, pero 3x − 2y = ${es(eq2)} en lugar de 11. Ajusta x e y hasta alcanzar 11.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: con x = 1 e y = 1 − 5 · 1 = −4 se cumple 5 · 1 + (−4) = 1 y 3 · 1 − 2 · (−4) = 11.",
  };
}

export default function T34MetodoSustitucion() {
  const [state, setState] = useNotebookState("n3e-34", INITIAL, validate);
  const result = state.checked ? checkSubstitution3Eso(state.x, state.y) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Elegir qué incógnita despejar",
      beats: 3,
      tutor: {
        say: ["El método de sustitución despeja una incógnita en una ecuación y la introduce en la otra."],
        doubts: [
          {
            id: "cual",
            label: "¿Qué letra conviene despejar primero?",
            message: "Siempre la que tenga coeficiente 1 o −1: así no aparecen denominadores ni fracciones.",
          },
        ],
      },
    },
    {
      title: "Ejemplo completo en 5 pasos",
      beats: 4,
      tutor: {
        say: ["Despeja, sustituye con paréntesis, resuelve la ecuación de una letra, calcula la otra y comprueba."],
        doubts: [
          {
            id: "comprobar",
            label: "¿En qué ecuación calculo la segunda incógnita?",
            message: "Directamente en la expresión despejada del paso 1 (x = 3y − 5), y luego compruebas en las dos.",
          },
        ],
      },
    },
    {
      title: "Signo menos delante del paréntesis",
      beats: 3,
      tutor: {
        say: ["Cuando sustituyes detrás de un signo menos, el factor negativo multiplica a todos los términos del paréntesis."],
        doubts: [
          {
            id: "signo",
            label: "¿Por qué −2(1 − 5x) da +10x?",
            message: "Porque −2 · (−5x) = +10x. Olvidar cambiar el segundo signo es el fallo más frecuente.",
          },
        ],
      },
    },
    {
      title: "Reto: sustituye y resuelve",
      done: solved,
      tutor: {
        say: ["Asegura primero la relación y = 1 − 5x y ajusta ambos valores hasta que 3x − 2y valga 11."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Sustituye y = 1 − 5x en 3x − 2y = 11: 3x − 2(1 − 5x) = 11 ⇒ 13x − 2 = 11 ⇒ x = 1.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-34"
      title="Método de sustitución"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · evitar fracciones">Elegir qué incógnita despejar</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Para empezar sin fracciones, busca una incógnita con coeficiente <strong>1</strong> o <strong>−1</strong>:</p>
                  <Formula tex="\begin{cases} 2x - 5y = 6 \\ x - 3y = 2 \end{cases}" />
                  <Reveal at={1} beat={beat}>
                    <Note tone="green">
                      En la 2.ª ecuación, <strong>x</strong> tiene coeficiente 1: <strong>x = 2 + 3y</strong> (limpio, sin denominadores).
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      Despejar y en la 1.ª da y = (2x − 6) / 5: aparecen fracciones desde el primer paso.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comparación entre despejar x sin fracciones y despejar y con fracciones">
                    <rect x={36} y={34} width={408} height={68} rx={8} fill={`${C.curve}14`} stroke={C.curve} strokeWidth={1.5} />
                    <text x={54} y={62} fontSize={14} fontWeight={600} fill={C.curve}>
                      Sistema: 2x − 5y = 6  y  1·x − 3y = 2
                    </text>
                    <text x={54} y={86} fontSize={13} fill={C.muted}>
                      Solo la x de la 2.ª ecuación lleva coeficiente 1
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={36} y={124} width={408} height={68} rx={8} fill={`${C.tangent}1e`} stroke={C.tangent} strokeWidth={1.7} />
                        <text x={54} y={152} fontSize={14} fontWeight={600} fill={C.tangent}>
                          ✓ Camino cómodo: despejar x en la 2.ª
                        </text>
                        <text x={54} y={176} fontSize={15} fill={C.tangent}>
                          x = 2 + 3y  →  2(2 + 3y) − 5y = 6  →  y = 2, x = 8
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={36} y={214} width={408} height={68} rx={8} fill={`${INK.red}14`} stroke={INK.red} strokeWidth={1.5} />
                        <text x={54} y={242} fontSize={14} fontWeight={600} fill={INK.red}>
                          ✗ Camino incómodo: despejar y en la 1.ª
                        </text>
                        <text x={54} y={266} fontSize={14} fill={INK.red}>
                          y = (2x − 6) / 5  →  obliga a operar con denominadores
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          return (
            <>
              <PageHeading eyebrow="Explicar · los cinco pasos">Ejemplo completo en 5 pasos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Formula tex="\begin{cases} 3x + 2y = 18 \\ x - 3y = -5 \end{cases}" />
                  <p>1. Despejamos x en la 2.ª: <strong>x = 3y − 5</strong>.</p>
                  <Reveal at={1} beat={beat}>
                    <p>2. Sustituimos con paréntesis: <strong>3(3y − 5) + 2y = 18</strong>.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>3. Resolvemos: <strong>9y − 15 + 2y = 18 ⇒ 11y = 33 ⇒ y = 3</strong>.</p>
                  </Reveal>
                  <Reveal at={3} beat={beat}>
                    <Note tone="green">
                      4 y 5. x = 3 · 3 − 5 = 4. Comprobación: 12 + 6 = 18 ✓ y 4 − 9 = −5 ✓.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cinco pasos del método de sustitución en 3x + 2y = 18 y x - 3y = -5">
                    <rect x={36} y={24} width={408} height={54} rx={8} fill={`${C.curve}18`} stroke={C.curve} strokeWidth={1.6} />
                    <text x={54} y={56} fontSize={15} fill={C.curve}>
                      1. Despejar x en la 2.ª: x = 3y − 5
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={36} y={92} width={408} height={54} rx={8} fill={`${C.point}18`} stroke={C.point} strokeWidth={1.6} />
                        <text x={54} y={124} fontSize={15} fill={C.point}>
                          2. Sustituir en la 1.ª: 3(3y − 5) + 2y = 18
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={36} y={160} width={408} height={54} rx={8} fill={`${C.secant}18`} stroke={C.secant} strokeWidth={1.6} />
                        <text x={54} y={192} fontSize={15} fill={C.secant}>
                          3. Operar: 9y − 15 + 2y = 18 → 11y = 33 → y = 3
                        </text>
                      </g>
                    )}

                    {beat >= 3 && (
                      <g>
                        <rect x={36} y={228} width={408} height={64} rx={8} fill={`${C.tangent}20`} stroke={C.tangent} strokeWidth={1.7} />
                        <text x={54} y={254} fontSize={15} fontWeight={600} fill={C.tangent}>
                          4. Calcular x: x = 3 · 3 − 5 = 4
                        </text>
                        <text x={54} y={278} fontSize={13} fill={C.tangent}>
                          5. Comprobación: 3 · 4 + 2 · 3 = 18 ✓  y  4 − 3 · 3 = −5 ✓
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          return (
            <>
              <PageHeading eyebrow="Explicar · cuidado con el signo">Signo menos delante del paréntesis</PageHeading>
              <div className="nb-columns">
                <div>
                  <Formula tex="\begin{cases} 5x + y = 1 \\ 3x - 2y = 11 \end{cases}" />
                  <p>
                    Despejamos <strong>y = 1 − 5x</strong> y sustituimos en la segunda ecuación:
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="3x - 2(1 - 5x) = 11 \;\Rightarrow\; 3x - 2 + 10x = 11" />
                    <Formula tex="13x = 13 \;\Rightarrow\; x = 1,\; y = -4" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      Error frecuente: escribir −2 − 10x en vez de −2 + 10x. El factor −2 cambia el signo de los dos sumandos.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Signo de -2 por (1 - 5x) frente al error -2 - 10x">
                    <text x={44} y={48} fontSize={14} fill={C.tangent}>
                      Correcto: −2 multiplica a +1 y a −5x
                    </text>
                    <rect x={44} y={64} width={116} height={36} rx={5} fill={`${C.curve}22`} stroke={C.curve} strokeWidth={1.5} />
                    <text x={102} y={87} textAnchor="middle" fontSize={15} fill={C.curve}>
                      3x
                    </text>
                    <rect x={166} y={64} width={120} height={36} rx={5} fill={`${C.tangent}26`} stroke={C.tangent} strokeWidth={1.6} />
                    <text x={226} y={87} textAnchor="middle" fontSize={14} fill={C.tangent}>
                      −2 · 1 = −2
                    </text>
                    <rect x={292} y={64} width={144} height={36} rx={5} fill={`${C.tangent}26`} stroke={C.tangent} strokeWidth={1.6} />
                    <text x={364} y={87} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.tangent}>
                      −2 · (−5x) = +10x
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={44} y={118} width={392} height={42} rx={8} fill={`${C.tangent}18`} stroke={C.tangent} strokeWidth={1.5} />
                        <text x={240} y={144} textAnchor="middle" fontSize={15} fill={C.tangent}>
                          13x − 2 = 11 → 13x = 13 → x = 1, y = 1 − 5 = −4 ✓
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <text x={44} y={204} fontSize={14} fill={INK.red}>
                          Error habitual: multiplicar el signo solo al primero
                        </text>
                        <rect x={44} y={220} width={116} height={36} rx={5} fill={`${INK.red}18`} stroke={INK.red} strokeWidth={1.5} />
                        <text x={102} y={243} textAnchor="middle" fontSize={14} fill={INK.red}>
                          3x
                        </text>
                        <rect x={166} y={220} width={120} height={36} rx={5} fill={`${INK.red}18`} stroke={INK.red} strokeWidth={1.5} />
                        <text x={226} y={243} textAnchor="middle" fontSize={14} fill={INK.red}>
                          −2
                        </text>
                        <rect x={292} y={220} width={144} height={36} rx={5} fill={`${INK.red}18`} stroke={INK.red} strokeDasharray="4 3" strokeWidth={1.5} />
                        <text x={364} y={243} textAnchor="middle" fontSize={14} fill={INK.red}>
                          −10x ✗ (falta +)
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const expectedY = 1 - 5 * state.x;
        const eq1Ok = Math.abs(state.y - expectedY) < 1e-9;
        const eq2Val = 3 * state.x - 2 * state.y;
        const eq2Ok = Math.abs(eq2Val - 11) < 1e-9;
        const col1 = solved || eq1Ok ? C.tangent : C.secant;
        const col2 = solved || eq2Ok ? C.tangent : C.point;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Sustituye y resuelve</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Resuelve el sistema arrastrando <strong>x</strong> e <strong>y</strong> sobre las dos escalas fijas hasta cumplir las dos ecuaciones:
                </p>
                <Formula tex="\begin{cases} 5x + y = 1 \\ 3x - 2y = 11 \end{cases}" />
                <Note tone="blue">
                  Valores actuales: x = {es(state.x)} · y = {es(state.y)}
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: escalas de x e y para 5x + y = 1 y 3x - 2y = 11">
                  {/* Escala de x: -2..4 */}
                  <g pointerEvents="none">
                    <text x={24} y={60} fontSize={15} fontWeight={600} fill={C.curve}>
                      x
                    </text>
                    <line x1={AXIS_LEFT} y1={56} x2={AXIS_RIGHT} y2={56} stroke="#cbd5e1" strokeWidth={2.2} />
                    {[-2, -1, 0, 1, 2, 3, 4].map((v) => (
                      <g key={`tx-${v}`}>
                        <line x1={xPos(v)} y1={49} x2={xPos(v)} y2={63} stroke={C.muted} strokeWidth={1.3} />
                        <text x={xPos(v)} y={82} textAnchor="middle" fontSize={12} fill={C.muted}>
                          {es(v)}
                        </text>
                      </g>
                    ))}
                    <text x={xPos(state.x)} y={36} textAnchor="middle" fontSize={14} fontWeight={600} fill={solved ? C.tangent : C.curve}>
                      x = {es(state.x)}
                    </text>
                  </g>
                  <DraggablePoint
                    x={xPos(state.x)}
                    y={56}
                    label="Valor de x"
                    color={solved ? C.tangent : C.curve}
                    step={STEP_X}
                    onMove={(mx) =>
                      setState((s) => ({
                        ...s,
                        x: Math.max(X_MIN, Math.min(X_MAX, Math.round(X_MIN + ((mx - AXIS_LEFT) / (AXIS_RIGHT - AXIS_LEFT)) * (X_MAX - X_MIN)))),
                        checked: false,
                      }))
                    }
                  />

                  {/* Escala de y: -5..5 */}
                  <g pointerEvents="none">
                    <text x={24} y={132} fontSize={15} fontWeight={600} fill={C.point}>
                      y
                    </text>
                    <line x1={AXIS_LEFT} y1={128} x2={AXIS_RIGHT} y2={128} stroke="#cbd5e1" strokeWidth={2.2} />
                    {[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((v) => (
                      <g key={`ty-${v}`}>
                        <line x1={yPos(v)} y1={121} x2={yPos(v)} y2={135} stroke={C.muted} strokeWidth={1.3} />
                        <text x={yPos(v)} y={154} textAnchor="middle" fontSize={12} fill={C.muted}>
                          {es(v)}
                        </text>
                      </g>
                    ))}
                    <text x={yPos(state.y)} y={108} textAnchor="middle" fontSize={14} fontWeight={600} fill={solved ? C.tangent : C.point}>
                      y = {es(state.y)}
                    </text>
                  </g>
                  <DraggablePoint
                    x={yPos(state.y)}
                    y={128}
                    label="Valor de y"
                    color={solved ? C.tangent : C.point}
                    step={STEP_Y}
                    onMove={(mx) =>
                      setState((s) => ({
                        ...s,
                        y: Math.max(Y_MIN, Math.min(Y_MAX, Math.round(Y_MIN + ((mx - AXIS_LEFT) / (AXIS_RIGHT - AXIS_LEFT)) * (Y_MAX - Y_MIN)))),
                        checked: false,
                      }))
                    }
                  />

                  {/* Tarjetas de sustitución en vivo */}
                  <g pointerEvents="none">
                    <rect x={44} y={178} width={392} height={52} rx={8} fill={`${col1}18`} stroke={col1} strokeWidth={1.6} />
                    <text x={60} y={200} fontSize={13} fontWeight={600} fill={col1}>
                      1. Despeje en 5x + y = 1 → y = 1 − 5x
                    </text>
                    <text x={60} y={220} fontSize={14} fill={col1}>
                      1 − 5 · ({es(state.x)}) = {es(expectedY)}  {eq1Ok ? "= y ✓" : `≠ ${es(state.y)}`}
                    </text>

                    <rect x={44} y={244} width={392} height={54} rx={8} fill={`${col2}18`} stroke={col2} strokeWidth={1.6} />
                    <text x={60} y={266} fontSize={13} fontWeight={600} fill={col2}>
                      2. Sustituir en 3x − 2y = 11 (meta: 11)
                    </text>
                    <text x={60} y={287} fontSize={14} fill={col2}>
                      3 · ({es(state.x)}) − 2 · ({es(state.y)}) = {es(eq2Val)}  {eq2Ok ? "= 11 ✓" : "≠ 11"}
                    </text>
                  </g>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

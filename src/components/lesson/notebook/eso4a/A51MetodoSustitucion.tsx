"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const SOBRE_SRC = "/lesson/notebook/sistemas-1-4esoa/sobre-incognita.png";

function SobreFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <rect x={x - 19} y={y - 12} width={38} height={24} rx={3} fill="#eef3fb" stroke={C.ink} strokeWidth={1.6} />
      <path d={`M${x - 18},${y - 11} L${x},${y + 2} L${x + 18},${y - 11}`} fill="none" stroke={C.curve} strokeWidth={1.5} />
    </g>
  );
}

const X_MIN = -1;
const X_MAX = 5;
const Y_MIN = -4;
const Y_MAX = 4;

const AXIS_LEFT = 86;
const AXIS_RIGHT = 436;
const xPos = (v: number) => AXIS_LEFT + ((v - X_MIN) / (X_MAX - X_MIN)) * (AXIS_RIGHT - AXIS_LEFT);
const yPos = (v: number) => AXIS_LEFT + ((v - Y_MIN) / (Y_MAX - Y_MIN)) * (AXIS_RIGHT - AXIS_LEFT);
const STEP_X = (AXIS_RIGHT - AXIS_LEFT) / (X_MAX - X_MIN);
const STEP_Y = (AXIS_RIGHT - AXIS_LEFT) / (Y_MAX - Y_MIN);

type State = { x: number; y: number; checked: boolean };
const INITIAL: State = { x: 1, y: 0, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    x: Math.round(num(s.x, INITIAL.x, X_MIN, X_MAX)),
    y: Math.round(num(s.y, INITIAL.y, Y_MIN, Y_MAX)),
    checked: s.checked === true,
  };
};

/**
 * Validador puro del reto de A51 (método de sustitución):
 * Sistema: 2x − 3y = 9 y 3x − y = 10 (y = 3x − 10) → x = 3, y = −1.
 */
export function checkSubstitution4Eso(x: number, y: number) {
  const targetY = 3 * x - 10;
  if (Math.abs(y - targetY) > 1e-9) {
    return {
      ok: false,
      message: `De 3x − y = 10 se despeja y = 3x − 10. Con x = ${es(x)}, resulta y = ${es(targetY)}, pero has situado y = ${es(y)}.`,
    };
  }
  const eq1 = 2 * x - 3 * y;
  if (Math.abs(eq1 - 9) > 1e-9) {
    return {
      ok: false,
      message: `Cumples y = 3x − 10, pero 2x − 3y = ${es(eq1)} en lugar de 9. Ajusta x e y hasta alcanzar 9.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: con x = 3 e y = 3 · 3 − 10 = −1 se cumple 2 · 3 − 3 · (−1) = 9 y 3 · 3 − (−1) = 10.",
  };
}

export default function A51MetodoSustitucion() {
  const [state, setState] = useNotebookState("n4a-51", INITIAL, validate);
  const result = state.checked ? checkSubstitution4Eso(state.x, state.y) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Elegir qué incógnita despejar",
      beats: 3,
      tutor: {
        say: ["Busca una incógnita con coeficiente 1 o −1 para despejarla sin denominadores."],
        doubts: [
          {
            id: "cuando",
            label: "¿Qué pasa si ninguna incógnita tiene coeficiente ±1?",
            message: "Puedes usar sustitución igual, pero trabajarás con fracciones; en ese caso suele ser más cómodo reducción o igualación.",
          },
        ],
      },
    },
    {
      title: "Ejemplo paso a paso",
      beats: 4,
      tutor: {
        say: ["Despeja en una ecuación, sustituye con paréntesis en la otra, resuelve y vuelve atrás."],
        doubts: [
          {
            id: "parentesis",
            label: "¿Por qué son obligatorios los paréntesis?",
            message: "En 3x + 2(9 − 4x) = 8, el 2 multiplica tanto al 9 como a −4x: si omites paréntesis solo multiplicarías el 9.",
          },
        ],
      },
    },
    {
      title: "Resolver y comprobar las dos",
      beats: 3,
      tutor: {
        say: ["Una solución válida debe verificar ambas ecuaciones del sistema original."],
        doubts: [
          {
            id: "comprueba",
            label: "¿Por qué no vale (5, 2) en 3x − 5y = 1, x + 2y = 15?",
            message: "Porque 3 · 5 − 5 · 2 = 5 ≠ 1 y 5 + 2 · 2 = 9 ≠ 15; la solución correcta es (7, 4).",
          },
        ],
      },
    },
    {
      title: "Reto: sustituye y resuelve",
      done: solved,
      tutor: {
        say: ["Despeja y = 3x − 10 y ajusta x e y sobre las escalas hasta que 2x − 3y valga 9."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Sustituye y = 3x − 10 en 2x − 3y = 9: 2x − 3(3x − 10) = 9 ⇒ −7x + 30 = 9 ⇒ x = 3.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-51"
      title="Método de sustitución"
      level="4.º de ESO A"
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
                  <p>
                    Cuando una incógnita tiene coeficiente <strong>1</strong> o <strong>−1</strong>, despejarla evita
                    trabajar con fracciones:
                  </p>
                  <Formula tex="\begin{cases} 5x + 3y = 7 \\ 2x - y = 4 \end{cases}" />
                  <Reveal at={1} beat={beat}>
                    <Note tone="green">
                      En la 2.ª ecuación, <strong>y</strong> tiene coeficiente −1: <strong>y = 2x − 4</strong> (sin
                      denominadores).
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      <span style={{ color: INK.red }}>Evitable:</span> despejar x en la 1.ª da (7 − 3y)/5 y en la 2.ª da
                      (4 + y)/2.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg
                    className="nb-graph"
                    viewBox="0 0 480 320"
                    role="img"
                    aria-label="Comparación de despejes en 5x + 3y = 7 y 2x - y = 4"
                  >
                    <Sketch
                      src={SOBRE_SRC}
                      x={416}
                      y={60}
                      w={44}
                      h={30}
                      fallback={<SobreFallback x={416} y={60} />}
                    />
                    <rect x={36} y={32} width={346} height={62} rx={8} fill={`${C.curve}14`} stroke={C.curve} strokeWidth={1.5} />
                    <text x={52} y={58} fontSize={14} fontWeight={600} fill={C.curve}>
                      5x + 3y = 7  y  2x − 1·y = 4
                    </text>
                    <text x={52} y={80} fontSize={13} fill={C.muted}>
                      Solo la y de la 2.ª lleva coeficiente ±1
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={36} y={118} width={408} height={70} rx={8} fill={`${C.tangent}1e`} stroke={C.tangent} strokeWidth={1.7} />
                        <text x={54} y={146} fontSize={14} fontWeight={600} fill={C.tangent}>
                          ✓ Camino directo: despejar y en la 2.ª
                        </text>
                        <text x={54} y={172} fontSize={14} fill={C.tangent}>
                          y = 2x − 4  →  sustituyes en 5x + 3(2x − 4) = 7
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={36} y={208} width={408} height={74} rx={8} fill={`${INK.red}14`} stroke={INK.red} strokeWidth={1.5} />
                        <text x={54} y={236} fontSize={14} fontWeight={600} fill={INK.red}>
                          ✗ Camino con fracciones:
                        </text>
                        <text x={54} y={262} fontSize={14} fill={INK.red}>
                          x = (7 − 3y)/5  o  x = (4 + y)/2 → aparecen denominadores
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
              <PageHeading eyebrow="Explicar · los cinco pasos">Ejemplo paso a paso</PageHeading>
              <div className="nb-columns">
                <div>
                  <Formula tex="\begin{cases} 4x + y = 9 \\ 3x + 2y = 8 \end{cases}" />
                  <p>
                    1. Despejamos <strong>y</strong> en la 1.ª: <strong>y = 9 − 4x</strong>.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>
                      2. Sustituimos en la 2.ª: <strong>3x + 2(9 − 4x) = 8</strong>.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      3. Operamos: <strong>3x + 18 − 8x = 8 ⇒ −5x = −10 ⇒ x = 2</strong>.
                    </p>
                  </Reveal>
                  <Reveal at={3} beat={beat}>
                    <Note tone="green">
                      4 y 5. y = 9 − 4 · 2 = 1. Comprobación: 4 · 2 + 1 = 9 ✓ y 3 · 2 + 2 · 1 = 8 ✓.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg
                    className="nb-graph"
                    viewBox="0 0 480 320"
                    role="img"
                    aria-label="Cinco pasos del método de sustitución en 4x + y = 9 y 3x + 2y = 8"
                  >
                    <rect x={36} y={22} width={408} height={54} rx={8} fill={`${C.curve}18`} stroke={C.curve} strokeWidth={1.6} />
                    <text x={54} y={54} fontSize={15} fill={C.curve}>
                      1. Despejar y en la 1.ª: y = 9 − 4x
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={36} y={90} width={408} height={54} rx={8} fill={`${C.point}18`} stroke={C.point} strokeWidth={1.6} />
                        <text x={54} y={122} fontSize={15} fill={C.point}>
                          2. Sustituir en la 2.ª: 3x + 2(9 − 4x) = 8
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={36} y={158} width={408} height={54} rx={8} fill={`${C.secant}18`} stroke={C.secant} strokeWidth={1.6} />
                        <text x={54} y={190} fontSize={15} fill={C.secant}>
                          3. Resolver: 3x + 18 − 8x = 8 → −5x = −10 → x = 2
                        </text>
                      </g>
                    )}

                    {beat >= 3 && (
                      <g>
                        <rect x={36} y={226} width={408} height={68} rx={8} fill={`${C.tangent}20`} stroke={C.tangent} strokeWidth={1.7} />
                        <text x={54} y={252} fontSize={15} fontWeight={600} fill={C.tangent}>
                          4. Volver a y = 9 − 4x: y = 9 − 4 · 2 = 1
                        </text>
                        <text x={54} y={276} fontSize={13} fill={C.tangent}>
                          5. Comprobar: 4 · 2 + 1 = 9 ✓  y  3 · 2 + 2 · 1 = 8 ✓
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
              <PageHeading eyebrow="Explicar · verificación obligatoria">Resolver y comprobar las dos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Formula tex="\begin{cases} 3x - 5y = 1 \\ x + 2y = 15 \end{cases}" />
                  <p>
                    Despejamos <strong>x = 15 − 2y</strong> en la 2.ª y sustituimos en la 1.ª:
                  </p>
                  <Formula tex="3(15 - 2y) - 5y = 1 \;\Rightarrow\; 45 - 11y = 1 \;\Rightarrow\; y = 4,\; x = 7" />
                  <Reveal at={1} beat={beat}>
                    <Note tone="red">
                      <span style={{ color: INK.red }}>(5, 2) no es solución:</span> falla la primera (3 · 5 − 5 · 2 = 5 ≠ 1) y
                      la segunda (5 + 2 · 2 = 9 ≠ 15).
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      <strong>(7, 4)</strong> verifica las dos: 21 − 20 = 1 ✓ y 7 + 8 = 15 ✓.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg
                    className="nb-graph"
                    viewBox="0 0 480 320"
                    role="img"
                    aria-label="Resolución y comprobación de 3x - 5y = 1 y x + 2y = 15"
                  >
                    <rect x={36} y={28} width={408} height={74} rx={8} fill={`${C.curve}14`} stroke={C.curve} strokeWidth={1.5} />
                    <text x={54} y={56} fontSize={14} fontWeight={600} fill={C.curve}>
                      x = 15 − 2y → 3(15 − 2y) − 5y = 1
                    </text>
                    <text x={54} y={82} fontSize={14} fill={C.ink}>
                      45 − 6y − 5y = 1 → −11y = −44 → y = 4, x = 7
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={36} y={122} width={408} height={74} rx={8} fill={`${INK.red}16`} stroke={INK.red} strokeWidth={1.5} />
                        <text x={54} y={150} fontSize={14} fontWeight={600} fill={INK.red}>
                          ✗ Candidato (5, 2) descartado:
                        </text>
                        <text x={54} y={176} fontSize={14} fill={INK.red}>
                          1.ª: 15 − 10 = 5 ≠ 1   ·   2.ª: 5 + 4 = 9 ≠ 15
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={36} y={214} width={408} height={74} rx={8} fill={`${C.tangent}20`} stroke={C.tangent} strokeWidth={1.7} />
                        <text x={54} y={242} fontSize={14} fontWeight={600} fill={C.tangent}>
                          ✓ Solución (7, 4) comprobada en ambas:
                        </text>
                        <text x={54} y={268} fontSize={14} fill={C.tangent}>
                          1.ª: 3 · 7 − 5 · 4 = 1 ✓   ·   2.ª: 7 + 2 · 4 = 15 ✓
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const expectedY = 3 * state.x - 10;
        const eq2Ok = Math.abs(state.y - expectedY) < 1e-9;
        const eq1Val = 2 * state.x - 3 * state.y;
        const eq1Ok = Math.abs(eq1Val - 9) < 1e-9;
        const col1 = solved || eq2Ok ? C.tangent : C.secant;
        const col2 = solved || eq1Ok ? C.tangent : C.point;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Sustituye y resuelve</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Resuelve el sistema arrastrando <strong>x</strong> e <strong>y</strong> sobre las escalas fijas hasta
                  cumplir las dos ecuaciones:
                </p>
                <Formula tex="\begin{cases} 2x - 3y = 9 \\ 3x - y = 10 \end{cases}" />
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
                <svg
                  className="nb-graph"
                  viewBox="0 0 480 320"
                  role="group"
                  aria-label="Reto: escalas de x e y para 2x - 3y = 9 y 3x - y = 10"
                >
                  {/* Escala de x: -1..5 */}
                  <g pointerEvents="none">
                    <text x={24} y={60} fontSize={15} fontWeight={600} fill={C.curve}>
                      x
                    </text>
                    <line x1={AXIS_LEFT} y1={56} x2={AXIS_RIGHT} y2={56} stroke="#cbd5e1" strokeWidth={2.2} />
                    {[-1, 0, 1, 2, 3, 4, 5].map((v) => (
                      <g key={`tx-${v}`}>
                        <line x1={xPos(v)} y1={49} x2={xPos(v)} y2={63} stroke={C.muted} strokeWidth={1.3} />
                        <text x={xPos(v)} y={82} textAnchor="middle" fontSize={12} fill={C.muted}>
                          {es(v)}
                        </text>
                      </g>
                    ))}
                    <text
                      x={xPos(state.x)}
                      y={36}
                      textAnchor="middle"
                      fontSize={14}
                      fontWeight={600}
                      fill={solved ? C.tangent : C.curve}
                    >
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

                  {/* Escala de y: -4..4 */}
                  <g pointerEvents="none">
                    <text x={24} y={132} fontSize={15} fontWeight={600} fill={C.point}>
                      y
                    </text>
                    <line x1={AXIS_LEFT} y1={128} x2={AXIS_RIGHT} y2={128} stroke="#cbd5e1" strokeWidth={2.2} />
                    {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((v) => (
                      <g key={`ty-${v}`}>
                        <line x1={yPos(v)} y1={121} x2={yPos(v)} y2={135} stroke={C.muted} strokeWidth={1.3} />
                        <text x={yPos(v)} y={154} textAnchor="middle" fontSize={12} fill={C.muted}>
                          {es(v)}
                        </text>
                      </g>
                    ))}
                    <text
                      x={yPos(state.y)}
                      y={108}
                      textAnchor="middle"
                      fontSize={14}
                      fontWeight={600}
                      fill={solved ? C.tangent : C.point}
                    >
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

                  {/* Tarjetas en vivo */}
                  <g pointerEvents="none">
                    <rect x={44} y={178} width={392} height={52} rx={8} fill={`${col1}18`} stroke={col1} strokeWidth={1.6} />
                    <text x={60} y={200} fontSize={13} fontWeight={600} fill={col1}>
                      1. Despeje en 3x − y = 10 → y = 3x − 10
                    </text>
                    <text x={60} y={220} fontSize={14} fill={col1}>
                      3 · ({es(state.x)}) − 10 = {es(expectedY)}  {eq2Ok ? "= y ✓" : `≠ ${es(state.y)}`}
                    </text>

                    <rect x={44} y={244} width={392} height={54} rx={8} fill={`${col2}18`} stroke={col2} strokeWidth={1.6} />
                    <text x={60} y={266} fontSize={13} fontWeight={600} fill={col2}>
                      2. Sustituir en 2x − 3y = 9 (meta: 9)
                    </text>
                    <text x={60} y={287} fontSize={14} fill={col2}>
                      2 · ({es(state.x)}) − 3 · ({es(state.y)}) = {es(eq1Val)}  {eq1Ok ? "= 9 ✓" : "≠ 9"}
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

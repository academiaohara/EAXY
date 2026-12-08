"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C, Line, Tag } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const BALANZA_SRC = "/lesson/notebook/sistemas-1-4esoa/balanza-dos-platillos.png";

function BalanzaFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <line x1={x} y1={y - 14} x2={x} y2={y + 14} stroke={C.ink} strokeWidth={1.8} />
      <line x1={x - 14} y1={y + 14} x2={x + 14} y2={y + 14} stroke={C.ink} strokeWidth={1.8} />
      <line x1={x - 22} y1={y - 8} x2={x + 22} y2={y - 8} stroke={C.curve} strokeWidth={1.8} />
      <path d={`M${x - 22},${y - 8} L${x - 28},${y + 3} H${x - 16} Z`} fill="#fef3c7" stroke={C.ink} strokeWidth={1.3} />
      <path d={`M${x + 22},${y - 8} L${x + 16},${y + 3} H${x + 28} Z`} fill="#dbeafe" stroke={C.ink} strokeWidth={1.3} />
    </g>
  );
}

const X_MIN = 0;
const X_MAX = 6;
const Y_MIN = 0;
const Y_MAX = 9;

const AXIS_LEFT = 86;
const AXIS_RIGHT = 436;
const xPos = (v: number) => AXIS_LEFT + ((v - X_MIN) / (X_MAX - X_MIN)) * (AXIS_RIGHT - AXIS_LEFT);
const yPos = (v: number) => AXIS_LEFT + ((v - Y_MIN) / (Y_MAX - Y_MIN)) * (AXIS_RIGHT - AXIS_LEFT);
const STEP_X = (AXIS_RIGHT - AXIS_LEFT) / (X_MAX - X_MIN);
const STEP_Y = (AXIS_RIGHT - AXIS_LEFT) / (Y_MAX - Y_MIN);

const BAR_LEFT = 152;
const BAR_RIGHT = 436;
const MAX_VAL = 11;
const barWidth = (v: number) => Math.max(2, (Math.max(0, Math.min(MAX_VAL, v)) / MAX_VAL) * (BAR_RIGHT - BAR_LEFT));

type State = { x: number; y: number; checked: boolean };
const INITIAL: State = { x: 1, y: 2, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    x: Math.round(num(s.x, INITIAL.x, X_MIN, X_MAX)),
    y: Math.round(num(s.y, INITIAL.y, Y_MIN, Y_MAX)),
    checked: s.checked === true,
  };
};

/**
 * Validador puro del reto de A52 (método de igualación):
 * Sistema: y = 2x − 1 e y = x + 3 → 2x − 1 = x + 3 ⇒ x = 4, y = 7.
 */
export function checkEqualization4Eso(x: number, y: number) {
  const lhs = 2 * x - 1;
  const rhs = x + 3;
  if (Math.abs(lhs - rhs) > 1e-9) {
    return {
      ok: false,
      message: `Con x = ${es(x)}, la primera expresión vale 2 · ${es(x)} − 1 = ${es(lhs)} y la segunda vale ${es(x)} + 3 = ${es(rhs)} (no son iguales). Ajusta x hasta igualar ambas expresiones.`,
    };
  }
  if (Math.abs(y - lhs) > 1e-9) {
    return {
      ok: false,
      message: `Las dos expresiones ya coinciden en ${es(lhs)} para x = ${es(x)}, pero has situado y = ${es(y)}. Ajusta y hasta ${es(lhs)}.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: para x = 4 se igualan 2 · 4 − 1 = 7 y 4 + 3 = 7, luego y = 7.",
  };
}

export default function A52MetodoIgualacion() {
  const [state, setState] = useNotebookState("n4a-52", INITIAL, validate);
  const result = state.checked ? checkEqualization4Eso(state.x, state.y) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Despejar la misma incógnita e igualar",
      beats: 3,
      tutor: {
        say: ["Si la misma incógnita es igual a dos expresiones, esas dos expresiones son iguales entre sí."],
        doubts: [
          {
            id: "cual",
            label: "¿Qué incógnita despejo en las dos ecuaciones?",
            message: "Cualquiera, pero conviene elegir la que ya venga despejada o tenga coeficientes más sencillos en ambas.",
          },
        ],
      },
    },
    {
      title: "Igualación con denominadores",
      beats: 4,
      tutor: {
        say: ["Si al despejar aparece un denominador, multiplica toda la ecuación por el m.c.m. tras igualar."],
        doubts: [
          {
            id: "denom",
            label: "¿Por qué multiplicamos por 3 en (1 + 5y)/3 = 15 − 2y?",
            message: "Para eliminar el denominador 3; el miembro derecho entero se multiplica por 3: 3 · (15 − 2y) = 45 − 6y.",
          },
        ],
      },
    },
    {
      title: "Igualación frente a sustitución",
      beats: 3,
      tutor: {
        say: ["Igualación brilla cuando las dos ecuaciones ya tienen la misma letra despejada, aunque sirve siempre."],
        doubts: [
          {
            id: "fracciones",
            label: "¿Puede salir solución fraccionaria?",
            message: "Sí: por ejemplo en 4x + 3y = 3 y 2x + 6y = 3 resulta y = 1/3 y x = 1/2.",
          },
        ],
      },
    },
    {
      title: "Reto: iguala y equilibra",
      done: solved,
      tutor: {
        say: ["Mueve x hasta igualar las barras de 2x − 1 y x + 3, y después sitúa y en ese valor común."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Igualando 2x − 1 = x + 3 queda x = 4; entonces ambas barras miden 7 y y = 7.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-52"
      title="Método de igualación"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · idea del método">Despejar la misma incógnita e igualar</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Si las dos ecuaciones expresan la <strong>misma incógnita</strong>, basta con igualarlas:
                  </p>
                  <Formula tex="\begin{cases} y = 2x - 1 \\ y = x + 3 \end{cases} \;\Rightarrow\; 2x - 1 = x + 3 \;\Rightarrow\; x = 4,\; y = 7" />
                  <Reveal at={1} beat={beat}>
                    <p>Si no vienen despejadas, despejamos la misma letra en las dos:</p>
                    <Formula tex="\begin{cases} x + 5y = 4 \\ x - 3y = -4 \end{cases} \;\Rightarrow\; 4 - 5y = -4 + 3y" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      8 = 8y ⇒ y = 1, y sustituyendo x = 4 − 5 · 1 = −1. Comprobación: −1 + 5 = 4 ✓ y −1 − 3 = −4 ✓.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg
                    className="nb-graph"
                    viewBox="0 0 480 320"
                    role="img"
                    aria-label="Equilibrio entre las dos expresiones de y e igualación en otro sistema"
                  >
                    <Sketch
                      src={BALANZA_SRC}
                      x={414}
                      y={56}
                      w={54}
                      h={38}
                      fallback={<BalanzaFallback x={414} y={56} />}
                    />
                    <text x={36} y={44} fontSize={14} fontWeight={600} fill={C.ink}>
                      Si ambas valen y, pesan lo mismo:
                    </text>
                    <rect x={36} y={62} width={144} height={36} rx={6} fill={`${C.curve}22`} stroke={C.curve} strokeWidth={1.6} />
                    <text x={108} y={85} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.curve}>
                      2x − 1
                    </text>
                    <text x={198} y={85} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.tangent}>
                      =
                    </text>
                    <rect x={216} y={62} width={144} height={36} rx={6} fill={`${C.point}22`} stroke={C.point} strokeWidth={1.6} />
                    <text x={288} y={85} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.point}>
                      x + 3
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={36} y={124} width={408} height={74} rx={8} fill={`${C.secant}14`} stroke={C.secant} strokeWidth={1.5} />
                        <text x={54} y={152} fontSize={14} fontWeight={600} fill={C.secant}>
                          Despejar x en ambas: x + 5y = 4  y  x − 3y = −4
                        </text>
                        <text x={54} y={178} fontSize={14} fill={C.ink}>
                          x = 4 − 5y  y  x = −4 + 3y  ⇒  4 − 5y = −4 + 3y
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={36} y={216} width={408} height={72} rx={8} fill={`${C.tangent}1e`} stroke={C.tangent} strokeWidth={1.6} />
                        <text x={54} y={244} fontSize={14} fontWeight={600} fill={C.tangent}>
                          8 = 8y → y = 1   ·   x = 4 − 5 · 1 = −1
                        </text>
                        <text x={54} y={270} fontSize={14} fill={C.tangent}>
                          Comprobación: −1 + 5 · 1 = 4 ✓   y   −1 − 3 · 1 = −4 ✓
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
              <PageHeading eyebrow="Explicar · quitar denominadores">Igualación con denominadores</PageHeading>
              <div className="nb-columns">
                <div>
                  <Formula tex="\begin{cases} 3x - 5y = 1 \\ x + 2y = 15 \end{cases}" />
                  <p>
                    1. Despejamos <strong>x</strong> en las dos: <strong>x = (1 + 5y)/3</strong> y{" "}
                    <strong>x = 15 − 2y</strong>.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\dfrac{1 + 5y}{3} = 15 - 2y" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      2. Multiplicamos por 3: <strong>1 + 5y = 45 − 6y ⇒ 11y = 44 ⇒ y = 4</strong>.
                    </p>
                  </Reveal>
                  <Reveal at={3} beat={beat}>
                    <Note tone="green">
                      3. Sustituimos en la más sencilla: x = 15 − 2 · 4 = <strong>7</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg
                    className="nb-graph"
                    viewBox="0 0 480 320"
                    role="img"
                    aria-label="Igualación con denominadores en 3x - 5y = 1 y x + 2y = 15"
                  >
                    <rect x={36} y={22} width={408} height={54} rx={8} fill={`${C.curve}16`} stroke={C.curve} strokeWidth={1.6} />
                    <text x={54} y={54} fontSize={14} fill={C.curve}>
                      1. Despejar x en las dos: (1 + 5y)/3  y  15 − 2y
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={36} y={88} width={408} height={50} rx={8} fill={`${C.point}16`} stroke={C.point} strokeWidth={1.6} />
                        <text x={54} y={118} fontSize={14} fill={C.point}>
                          2. Igualar: (1 + 5y)/3 = 15 − 2y
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={36} y={150} width={408} height={74} rx={8} fill={`${C.secant}18`} stroke={C.secant} strokeWidth={1.6} />
                        <text x={54} y={178} fontSize={14} fontWeight={600} fill={C.secant}>
                          3. Multiplicar por 3 ambos miembros: 1 + 5y = 45 − 6y
                        </text>
                        <text x={54} y={204} fontSize={13} fill={INK.red}>
                          ✗ Error común: olvidar multiplicar −2y por 3 y dejar 45 − 2y
                        </text>
                      </g>
                    )}

                    {beat >= 3 && (
                      <g>
                        <rect x={36} y={236} width={408} height={60} rx={8} fill={`${C.tangent}20`} stroke={C.tangent} strokeWidth={1.7} />
                        <text x={54} y={262} fontSize={14} fontWeight={600} fill={C.tangent}>
                          4–5. 11y = 44 → y = 4, x = 15 − 2 · 4 = 7
                        </text>
                        <text x={54} y={284} fontSize={13} fill={C.tangent}>
                          Comprobación: 21 − 20 = 1 ✓   y   7 + 8 = 15 ✓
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
              <PageHeading eyebrow="Explicar · elegir método">Igualación frente a sustitución</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    <strong>Sustitución:</strong> despejo en una y meto en la otra (mejor si una incógnita tiene
                    coeficiente ±1).
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">
                      <strong>Igualación:</strong> despejo la misma en las dos y las igualo. Directa si ya vienen despejadas,
                      como <strong>y = 2x + 1</strong> e <strong>y = −x + 7</strong> (2x + 1 = −x + 7 ⇒ x = 2, y = 5).
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      Con fracciones ocurre igual: 4x + 3y = 3 y 2x + 6y = 3 dan 3 − 3y = 6 − 12y ⇒ y = 1/3, x = 1/2.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Igualación gráfica: 2x + 1 = -x + 7 en (2, 5)" xMin={-1} xMax={5} yMin={-1} yMax={8}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Line plot={plot} through={[0, 1]} slope={2} color={C.curve} />
                        <Tag plot={plot} x={0.2} y={1.4} text="y = 2x + 1" color={C.curve} side={1} dy={14} />
                        {beat >= 1 && (
                          <>
                            <Line plot={plot} through={[0, 7]} slope={-1} color={C.secant} />
                            <Tag plot={plot} x={3.2} y={3.8} text="y = −x + 7" color={C.secant} side={1} dy={-8} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <line x1={plot.x(2)} y1={plot.y(5)} x2={plot.x(2)} y2={plot.y(0)} stroke={C.tangent} strokeDasharray="4 4" />
                            <line x1={plot.x(0)} y1={plot.y(5)} x2={plot.x(2)} y2={plot.y(5)} stroke={C.tangent} strokeDasharray="4 4" />
                            <circle cx={plot.x(2)} cy={plot.y(5)} r={6} fill={C.tangent} />
                            <Tag plot={plot} x={2} y={5} text="(2, 5)" color={C.tangent} side={1} dy={-10} />
                          </>
                        )}
                      </g>
                    )}
                  </CartesianPlane>
                </div>
              </div>
            </>
          );
        }

        const lhs = 2 * state.x - 1;
        const rhs = state.x + 3;
        const equalOk = Math.abs(lhs - rhs) < 1e-9;
        const yOk = equalOk && Math.abs(state.y - lhs) < 1e-9;
        const eqCol = equalOk ? C.tangent : C.secant;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Iguala y equilibra</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Resuelve por igualación arrastrando <strong>x</strong> hasta igualar las dos expresiones, y ajusta
                  después <strong>y</strong> a ese valor común:
                </p>
                <Formula tex="\begin{cases} y = 2x - 1 \\ y = x + 3 \end{cases}" />
                <Note tone="blue">
                  x = {es(state.x)} → 2x − 1 = {es(lhs)}, x + 3 = {es(rhs)} · y = {es(state.y)}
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
                  aria-label="Reto: igualar 2x - 1 y x + 3 ajustando x e y"
                >
                  {/* Escala de x: 0..6 */}
                  <g pointerEvents="none">
                    <text x={24} y={60} fontSize={15} fontWeight={600} fill={C.curve}>
                      x
                    </text>
                    <line x1={AXIS_LEFT} y1={56} x2={AXIS_RIGHT} y2={56} stroke="#cbd5e1" strokeWidth={2.2} />
                    {[0, 1, 2, 3, 4, 5, 6].map((v) => (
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
                      fill={equalOk ? C.tangent : C.curve}
                    >
                      x = {es(state.x)}
                    </text>
                  </g>
                  <DraggablePoint
                    x={xPos(state.x)}
                    y={56}
                    label="Valor de x"
                    color={equalOk ? C.tangent : C.curve}
                    step={STEP_X}
                    onMove={(mx) =>
                      setState((s) => ({
                        ...s,
                        x: Math.max(X_MIN, Math.min(X_MAX, Math.round(X_MIN + ((mx - AXIS_LEFT) / (AXIS_RIGHT - AXIS_LEFT)) * (X_MAX - X_MIN)))),
                        checked: false,
                      }))
                    }
                  />

                  {/* Escala de y: 0..9 */}
                  <g pointerEvents="none">
                    <text x={24} y={132} fontSize={15} fontWeight={600} fill={C.point}>
                      y
                    </text>
                    <line x1={AXIS_LEFT} y1={128} x2={AXIS_RIGHT} y2={128} stroke="#cbd5e1" strokeWidth={2.2} />
                    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((v) => (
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
                      fill={yOk ? C.tangent : C.point}
                    >
                      y = {es(state.y)}
                    </text>
                  </g>
                  <DraggablePoint
                    x={yPos(state.y)}
                    y={128}
                    label="Valor de y"
                    color={yOk ? C.tangent : C.point}
                    step={STEP_Y}
                    onMove={(mx) =>
                      setState((s) => ({
                        ...s,
                        y: Math.max(Y_MIN, Math.min(Y_MAX, Math.round(Y_MIN + ((mx - AXIS_LEFT) / (AXIS_RIGHT - AXIS_LEFT)) * (Y_MAX - Y_MIN)))),
                        checked: false,
                      }))
                    }
                  />

                  {/* Barras comparativas de igualación */}
                  <g pointerEvents="none">
                    <rect x={36} y={176} width={408} height={122} rx={8} fill={`${eqCol}10`} stroke={eqCol} strokeWidth={1.5} />
                    <text x={52} y={200} fontSize={13} fontWeight={600} fill={C.curve}>
                      2x − 1 = {es(lhs)}
                    </text>
                    <rect
                      x={BAR_LEFT}
                      y={186}
                      width={barWidth(lhs)}
                      height={20}
                      rx={4}
                      fill={`${equalOk ? C.tangent : C.curve}30`}
                      stroke={equalOk ? C.tangent : C.curve}
                      strokeWidth={1.5}
                    />

                    <text x={52} y={236} fontSize={13} fontWeight={600} fill={C.point}>
                      x + 3 = {es(rhs)}
                    </text>
                    <rect
                      x={BAR_LEFT}
                      y={222}
                      width={barWidth(rhs)}
                      height={20}
                      rx={4}
                      fill={`${equalOk ? C.tangent : C.point}30`}
                      stroke={equalOk ? C.tangent : C.point}
                      strokeWidth={1.5}
                    />

                    <text x={52} y={276} fontSize={14} fontWeight={600} fill={yOk ? C.tangent : eqCol}>
                      {equalOk
                        ? yOk
                          ? `2x − 1 = x + 3 = ${es(lhs)} = y ✓`
                          : `2x − 1 = x + 3 = ${es(lhs)} ✓ (ajusta y hasta ${es(lhs)})`
                        : `2x − 1 (${es(lhs)}) ≠ x + 3 (${es(rhs)})`}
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

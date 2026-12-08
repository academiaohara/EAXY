"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

function FracSvg({
  x,
  y,
  n,
  d,
  color = C.ink,
  size = 18,
}: {
  x: number;
  y: number;
  n: string;
  d: string | number;
  color?: string;
  size?: number;
}) {
  const halfW = Math.max(14, Math.max(n.length, String(d).length) * (size * 0.34) + 6);
  return (
    <g pointerEvents="none">
      <text x={x} y={y - 6} textAnchor="middle" fontSize={size} fill={color}>
        {n}
      </text>
      <line x1={x - halfW} y1={y} x2={x + halfW} y2={y} stroke={color} strokeWidth={1.7} />
      <text x={x} y={y + size * 0.95} textAnchor="middle" fontSize={size} fill={color}>
        {d}
      </text>
    </g>
  );
}

type State = { m: number; x: number; checked: boolean };
const INITIAL: State = { m: 1, x: 2, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    m: Math.round(num(s.m, INITIAL.m, 1, 12)),
    x: Math.round(num(s.x, INITIAL.x, 0, 10)),
    checked: s.checked === true,
  };
};

/**
 * Validador puro del reto con denominadores y paréntesis en el numerador:
 *   (x + 1)/2 − (x − 1)/3 = 2
 * Primero m = m.c.m.(2, 3) = 6; luego 3(x + 1) − 2(x − 1) = 12 ⇒ x = 7.
 */
export function checkDenominators3Eso(m: number, x: number) {
  if (m !== 6) {
    if (m % 6 === 0) {
      return {
        ok: false,
        message: `Multiplicar por ${es(m)} quita los denominadores, pero el mínimo común múltiplo de 2 y 3 es 6.`,
      };
    }
    return {
      ok: false,
      message: `El factor m = ${es(m)} no elimina ambos denominadores (2 y 3). Ajusta m = m.c.m.(2, 3) = 6.`,
    };
  }
  const left = 3 * (x + 1) - 2 * (x - 1);
  if (left !== 12) {
    return {
      ok: false,
      message: `Con m = 6 queda 3(x + 1) − 2(x − 1) = 12. Para x = ${es(x)}, el primer miembro vale ${es(left)} en lugar de 12.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: con m = 6 queda 3(x + 1) − 2(x − 1) = 12 → 3x + 3 − 2x + 2 = 12 → x = 7.",
  };
}

const SLIDE_LEFT = 92;
const SLIDE_RIGHT = 438;
const xM = (m: number) => SLIDE_LEFT + ((m - 1) / 11) * (SLIDE_RIGHT - SLIDE_LEFT);
const xVal = (x: number) => SLIDE_LEFT + (x / 10) * (SLIDE_RIGHT - SLIDE_LEFT);

// Escala fija para comparar los dos miembros (evita que las barras salten al arrastrar).
const BAR_MIN = -4;
const BAR_MAX = 28;
const BAR_LEFT = 92;
const BAR_RIGHT = 438;
const xBar = (v: number) =>
  BAR_LEFT + ((Math.max(BAR_MIN, Math.min(BAR_MAX, v)) - BAR_MIN) / (BAR_MAX - BAR_MIN)) * (BAR_RIGHT - BAR_LEFT);

export default function T27EcuacionesDenominadores() {
  const [state, setState] = useNotebookState("n3e-27", INITIAL, validate);
  const result = state.checked ? checkDenominators3Eso(state.m, state.x) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Quitar denominadores con el m.c.m.",
      beats: 3,
      tutor: {
        say: ["Multiplica TODOS los términos de ambos miembros por el m.c.m. de los denominadores."],
        doubts: [
          {
            id: "enteros",
            label: "¿Los números sin fracción también se multiplican?",
            message: "Sí: 1 es lo mismo que 1/1, así que al multiplicar por 12 pasa a valer 12 · 1 = 12.",
          },
        ],
      },
    },
    {
      title: "Paréntesis y signo menos delante",
      beats: 3,
      tutor: {
        say: ["Si delante de una fracción hay un signo menos, al quitar el denominador cambian todos los signos de su numerador."],
        doubts: [
          {
            id: "parentesis",
            label: "¿Por qué −3(x − 1) da −3x + 3?",
            message: "Porque la raya de fracción agrupa a todo (x − 1): al multiplicar por −3 queda −3x + 3.",
          },
        ],
      },
    },
    {
      title: "Detecta el error típico",
      beats: 2,
      tutor: {
        say: ["El olvido más común es dejar intacto un término entero sin multiplicarlo por el m.c.m."],
        doubts: [
          {
            id: "error",
            label: "¿Por qué 3x + 2 = 2x está mal?",
            message: "Porque al multiplicar x/2 + 2 = x/3 por 6, también hay que multiplicar el 2: 6 · 2 = 12.",
          },
        ],
      },
    },
    {
      title: "Reto: resuelve (x + 1)/2 − (x − 1)/3 = 2",
      done: solved,
      tutor: {
        say: ["Elige m = m.c.m.(2, 3) y luego lleva x hasta igualar los dos miembros."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Con m = 6 obtienes 3(x + 1) − 2(x − 1) = 12, es decir, x + 5 = 12.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-27"
      title="Ecuaciones con denominadores"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · común múltiplo">Quitar denominadores con el m.c.m.</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Multiplicamos <strong>todos los términos</strong> (fracciones y enteros) por el <strong>m.c.m.</strong> de los denominadores.
                  </p>
                  <Formula tex="\dfrac{x}{3} + \dfrac{x}{4} = \dfrac{7}{6} + 1" />
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\text{m.c.m.}(3, 4, 6) = 12 \;\Rightarrow\; 12 \cdot \dfrac{x}{3} + 12 \cdot \dfrac{x}{4} = 12 \cdot \dfrac{7}{6} + 12 \cdot 1" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="4x + 3x = 14 + 12 \;\Rightarrow\; 7x = 26 \;\Rightarrow\; x = \dfrac{26}{7}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Eliminación de denominadores multiplicando por 12">
                    <text x={34} y={66} fontSize={14} fill={C.curve}>
                      x/3
                    </text>
                    <rect x={80} y={44} width={144} height={34} fill={`${C.curve}22`} stroke={C.curve} strokeWidth={1.6} />
                    {beat >= 1 &&
                      [1, 2, 3].map((k) => (
                        <line key={k} x1={80 + k * 36} y1={44} x2={80 + k * 36} y2={78} stroke={C.curve} strokeDasharray="3 3" />
                      ))}

                    <text x={236} y={66} fontSize={14} fill={C.point}>
                      + x/4
                    </text>
                    <rect x={282} y={44} width={108} height={34} fill={`${C.point}22`} stroke={C.point} strokeWidth={1.6} />
                    {beat >= 1 &&
                      [1, 2].map((k) => (
                        <line key={k} x1={282 + k * 36} y1={44} x2={282 + k * 36} y2={78} stroke={C.point} strokeDasharray="3 3" />
                      ))}

                    <text x={34} y={142} fontSize={14} fill={C.secant}>
                      7/6
                    </text>
                    <rect x={80} y={120} width={196} height={34} fill={`${C.secant}24`} stroke={C.secant} strokeWidth={1.6} />
                    <text x={286} y={142} fontSize={14} fill={C.tangent}>
                      + 1
                    </text>
                    <rect x={316} y={120} width={120} height={34} fill={`${C.tangent}22`} stroke={C.tangent} strokeWidth={1.6} />
                    {beat >= 1 && (
                      <text x={376} y={142} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.tangent}>
                        12 · 1 = 12
                      </text>
                    )}

                    {beat >= 1 && (
                      <text x={240} y={206} textAnchor="middle" fontSize={15} fill={C.curve}>
                        × 12 a cada término → 4x + 3x = 14 + 12
                      </text>
                    )}
                    {beat >= 2 && (
                      <text x={240} y={258} textAnchor="middle" fontSize={18} fontWeight={700} fill={C.tangent}>
                        7x = 26 → x = 26/7
                      </text>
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
              <PageHeading eyebrow="Explicar · la raya agrupa al numerador">Paréntesis y signo menos delante</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Cuando el numerador es una suma o una resta, la raya de fracción actúa como un paréntesis.
                  </p>
                  <Formula tex="\dfrac{x + 2}{3} - \dfrac{x - 1}{2} = 1" />
                  <Reveal at={1} beat={beat}>
                    <Formula tex="2(x + 2) - 3(x - 1) = 6 \;\Rightarrow\; 2x + 4 - 3x + 3 = 6" />
                    <Note tone="red">−3(x − 1) = −3x + 3: el signo menos afecta a los dos términos.</Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="-x + 7 = 6 \;\Rightarrow\; -x = -1 \;\Rightarrow\; x = 1" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Signo menos delante de fracción con numerador compuesto">
                    <FracSvg x={100} y={82} n="x + 2" d={3} color={C.curve} size={18} />
                    <text x={164} y={88} fontSize={22} fontWeight={700} fill={INK.red}>
                      −
                    </text>
                    <FracSvg x={228} y={82} n="x − 1" d={2} color={INK.red} size={18} />
                    <text x={294} y={88} fontSize={20} fill={C.ink}>
                      = 1
                    </text>
                    <text x={392} y={88} fontSize={14} fontWeight={600} fill={C.tangent}>
                      × 6
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={44} y={142} width={118} height={42} rx={7} fill={`${C.curve}1c`} stroke={C.curve} strokeWidth={1.6} />
                        <text x={103} y={168} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.curve}>
                          2(x + 2)
                        </text>

                        <rect x={182} y={142} width={132} height={42} rx={7} fill={`${INK.red}1c`} stroke={INK.red} strokeWidth={1.6} />
                        <text x={248} y={168} textAnchor="middle" fontSize={16} fontWeight={600} fill={INK.red}>
                          −3(x − 1)
                        </text>

                        <text x={358} y={168} textAnchor="middle" fontSize={18} fontWeight={700} fill={C.ink}>
                          = 6
                        </text>

                        <text x={240} y={214} textAnchor="middle" fontSize={15} fill={INK.red}>
                          2x + 4 − 3x + 3 = 6
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <text x={240} y={266} textAnchor="middle" fontSize={18} fontWeight={700} fill={C.tangent}>
                        −x + 7 = 6 → x = 1
                      </text>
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
              <PageHeading eyebrow="Explicar · error frecuente">Detecta el error típico</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Al quitar denominadores en <strong>x/2 + 2 = x/3</strong> multiplicando por <strong>6</strong>:
                  </p>
                  <Reveal at={0} beat={beat}>
                    <Note tone="red">Error frecuente: 3x + 2 = 2x (se olvidó multiplicar el 2 por 6).</Note>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="6 \cdot \dfrac{x}{2} + 6 \cdot 2 = 6 \cdot \dfrac{x}{3} \;\Rightarrow\; 3x + 12 = 2x \;\Rightarrow\; x = -12" />
                    <Note tone="green">Comprobación: −12/2 + 2 = −6 + 2 = −4 y −12/3 = −4.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comparación entre multiplicar solo las fracciones o todos los términos">
                    <rect x={36} y={48} width={408} height={88} rx={10} fill="#fff5f5" stroke={INK.red} strokeWidth={1.6} />
                    <text x={54} y={76} fontSize={13} fontWeight={700} fill={INK.red}>
                      INCORRECTO (sin multiplicar el 2)
                    </text>
                    <text x={240} y={110} textAnchor="middle" fontSize={19} fill={INK.red}>
                      3x + 2 = 2x → x = −2 (no cumple −1 + 2 = −2/3)
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={36} y={172} width={408} height={96} rx={10} fill={`${C.tangent}18`} stroke={C.tangent} strokeWidth={1.8} />
                        <text x={54} y={200} fontSize={13} fontWeight={700} fill={C.tangent}>
                          CORRECTO (× 6 a todos los términos)
                        </text>
                        <text x={240} y={236} textAnchor="middle" fontSize={19} fontWeight={700} fill={C.tangent}>
                          3x + 12 = 2x → x = −12
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const m = state.m;
        const x = state.x;
        const cleanMcm = m === 6;
        const mColor = cleanMcm ? C.tangent : C.curve;
        const xColor = solved ? C.tangent : C.point;
        const leftVal = (m * (x + 1)) / 2 - (m * (x - 1)) / 3;
        const rightVal = 2 * m;

        const eqDisplay =
          m === 1
            ? "(x + 1)/2 − (x − 1)/3 = 2"
            : m === 6
              ? "3(x + 1) − 2(x − 1) = 12"
              : m === 12
                ? "6(x + 1) − 4(x − 1) = 24"
                : `${es(m)}(x + 1)/2 − ${es(m)}(x − 1)/3 = ${es(2 * m)}`;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Quita denominadores y resuelve</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Ajusta primero <strong>m</strong> al <strong>m.c.m.(2, 3)</strong> y después mueve <strong>x</strong> hasta que el primer y segundo miembro valgan lo mismo.
                </p>
                <Formula tex="\dfrac{x + 1}{2} - \dfrac{x - 1}{3} = 2" />
                <Note tone="blue">
                  Con m = {es(m)}: {eqDisplay}.
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: ajustar m.c.m. y resolver ecuación con denominadores">
                  <text x={28} y={48} fontSize={13} fontWeight={600} fill={mColor} pointerEvents="none">
                    m = {es(m)}
                  </text>
                  <line x1={SLIDE_LEFT} y1={44} x2={SLIDE_RIGHT} y2={44} stroke={C.muted} strokeWidth={1.6} pointerEvents="none" />
                  {[1, 2, 3, 6, 9, 12].map((v) => (
                    <g key={v} pointerEvents="none">
                      <line x1={xM(v)} y1={38} x2={xM(v)} y2={50} stroke={C.muted} strokeWidth={1.3} />
                      <text x={xM(v)} y={26} textAnchor="middle" fontSize={11} fill={C.muted}>
                        {v}
                      </text>
                    </g>
                  ))}
                  <DraggablePoint
                    x={xM(m)}
                    y={44}
                    label="Multiplicador m"
                    color={mColor}
                    step={(SLIDE_RIGHT - SLIDE_LEFT) / 11}
                    onMove={(mx) =>
                      setState((s) => ({
                        ...s,
                        m: Math.max(1, Math.min(12, Math.round(1 + ((mx - SLIDE_LEFT) / (SLIDE_RIGHT - SLIDE_LEFT)) * 11))),
                        checked: false,
                      }))
                    }
                  />

                  <text x={28} y={108} fontSize={13} fontWeight={600} fill={xColor} pointerEvents="none">
                    x = {es(x)}
                  </text>
                  <line x1={SLIDE_LEFT} y1={104} x2={SLIDE_RIGHT} y2={104} stroke={C.muted} strokeWidth={1.6} pointerEvents="none" />
                  {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((v) => (
                    <g key={v} pointerEvents="none">
                      <line x1={xVal(v)} y1={98} x2={xVal(v)} y2={110} stroke={C.muted} strokeWidth={1.3} />
                      <text x={xVal(v)} y={86} textAnchor="middle" fontSize={11} fill={C.muted}>
                        {v}
                      </text>
                    </g>
                  ))}
                  <DraggablePoint
                    x={xVal(x)}
                    y={104}
                    label="Valor de x"
                    color={xColor}
                    step={(SLIDE_RIGHT - SLIDE_LEFT) / 10}
                    onMove={(mx) =>
                      setState((s) => ({
                        ...s,
                        x: Math.max(0, Math.min(10, Math.round(((mx - SLIDE_LEFT) / (SLIDE_RIGHT - SLIDE_LEFT)) * 10))),
                        checked: false,
                      }))
                    }
                  />

                  {/* Comparación en escala fija [−4, 28] */}
                  <g pointerEvents="none">
                    <line x1={xBar(0)} y1={154} x2={xBar(0)} y2={280} stroke={C.muted} strokeWidth={1.2} />
                    <text x={BAR_LEFT} y={168} fontSize={13} fill={xColor}>
                      1.º miembro = {es(leftVal, 2)}
                    </text>
                    <rect
                      x={Math.min(xBar(0), xBar(leftVal))}
                      y={178}
                      width={Math.max(4, Math.abs(xBar(leftVal) - xBar(0)))}
                      height={24}
                      rx={5}
                      fill={`${xColor}33`}
                      stroke={xColor}
                      strokeWidth={1.6}
                    />

                    <text x={BAR_LEFT} y={232} fontSize={13} fill={C.curve}>
                      2.º miembro = {es(rightVal, 2)}
                    </text>
                    <rect
                      x={xBar(0)}
                      y={242}
                      width={Math.max(4, xBar(rightVal) - xBar(0))}
                      height={24}
                      rx={5}
                      fill={`${C.curve}28`}
                      stroke={C.curve}
                      strokeWidth={1.6}
                    />
                    <line x1={xBar(rightVal)} y1={154} x2={xBar(rightVal)} y2={280} stroke={C.tangent} strokeWidth={2} strokeDasharray="4 4" />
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

"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

import { hsub } from "../svg-sub";
const CAJA_ORTOEDRO_SRC = "/lesson/notebook/algebra-1-4esoa/caja-ortoedro.png";

function CajaOrtoedroFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <polygon
        points={`${x - 22},${y - 8} ${x + 6},${y - 8} ${x + 20},${y - 18} ${x - 8},${y - 18}`}
        fill="#dbeafe"
        stroke={C.ink}
        strokeWidth={1.5}
      />
      <rect x={x - 22} y={y - 8} width={28} height={24} fill="#eff6ff" stroke={C.ink} strokeWidth={1.5} />
      <polygon
        points={`${x + 6},${y - 8} ${x + 20},${y - 18} ${x + 20},${y + 6} ${x + 6},${y + 16}`}
        fill="#bfdbfe"
        stroke={C.ink}
        strokeWidth={1.5}
      />
    </g>
  );
}

const SUP = ["⁰", "¹", "²", "³", "⁴"];
const sup = (n: number) => (n <= 1 ? "" : SUP[n] ?? `^${n}`);

/** Formatea k · x^a · y^b en notación española. */
export function formatMonomio4(k: number, a: number, b: number): string {
  if (k === 0) return "0";
  const litX = a === 0 ? "" : a === 1 ? "x" : `x${sup(a)}`;
  const litY = b === 0 ? "" : b === 1 ? "y" : `y${sup(b)}`;
  const lit = `${litX}${litY}`;
  if (lit === "") return es(k);
  if (k === 1) return lit;
  if (k === -1) return `−${lit}`;
  return `${es(k)}${lit}`;
}

export function evalMonomio4(k: number, a: number, b: number, x: number, y: number): number {
  return k * x ** a * y ** b;
}

const MIN_K = -6;
const MAX_K = 6;
const MIN_EXP = 0;
const MAX_EXP = 4;

const K_ZERO_Y = 202;
const K_STEP = 12;
const EXP_BASE_Y = 274;
const EXP_STEP = 36;

export type Monomio4State = { k: number; a: number; b: number; checked: boolean };
export const INITIAL_MONOMIO4: Monomio4State = { k: 2, a: 1, b: 2, checked: false };

const validate = (raw: unknown): Monomio4State => {
  const s = (raw ?? {}) as Partial<Monomio4State>;
  return {
    k: Math.round(num(s.k, INITIAL_MONOMIO4.k, MIN_K, MAX_K)),
    a: Math.round(num(s.a, INITIAL_MONOMIO4.a, MIN_EXP, MAX_EXP)),
    b: Math.round(num(s.b, INITIAL_MONOMIO4.b, MIN_EXP, MAX_EXP)),
    checked: s.checked === true,
  };
};

/**
 * Reto: construir M = k · x^a · y^b semejante a −3x²y (luego a = 2, b = 1, k ≠ 0)
 * cuyo valor numérico para x = 2, y = −1 sea −20 (luego k = 5).
 */
export function checkMonomioConstruct4(k: number, a: number, b: number) {
  if (k === 0) {
    return {
      ok: false,
      message: "Con coeficiente k = 0 el monomio se anula (vale 0). Arrastra k hasta un valor distinto de 0.",
    };
  }
  if (a !== 2 || b !== 1) {
    const lit = `${a === 0 ? "" : a === 1 ? "x" : `x${sup(a)}`}${b === 0 ? "" : b === 1 ? "y" : `y${sup(b)}`}`;
    return {
      ok: false,
      message: `La parte literal actual es ${lit || "sin letras"} (grado ${a + b}). Para ser semejante a −3x²y debe ser x²y (exponente de x igual a 2 y de y igual a 1).`,
    };
  }
  const val = evalMonomio4(k, a, b, 2, -1);
  if (val !== -20) {
    return {
      ok: false,
      message: `Tu monomio ${formatMonomio4(k, a, b)} ya es semejante a −3x²y, pero para x = 2, y = −1 vale ${es(k)} · 2² · (−1) = ${es(val)}, y debe valer −20.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: 5x²y tiene grado 3, es semejante a −3x²y y para x = 2, y = −1 vale 5 · 4 · (−1) = −20.",
  };
}

export default function A33Monomios() {
  const [state, setState] = useNotebookState("n4a-33", INITIAL_MONOMIO4, validate);
  const result = state.checked ? checkMonomioConstruct4(state.k, state.a, state.b) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Coeficiente, parte literal y grado",
      beats: 3,
      tutor: {
        say: ["El grado de un monomio cuenta los factores de su parte literal: suma los exponentes de todas sus letras."],
        doubts: [
          {
            id: "numero-solo",
            label: "¿Un número solo es un monomio?",
            message: "Sí: 5 equivale a 5x⁰, así que su coeficiente es 5 y su grado es 0.",
          },
        ],
      },
    },
    {
      title: "Monomios semejantes",
      beats: 3,
      tutor: {
        say: ["Dos monomios son semejantes solo cuando tienen exactamente las mismas letras con los mismos exponentes."],
        doubts: [
          {
            id: "coeficiente",
            label: "¿El coeficiente importa para la semejanza?",
            message: "No: 7x², x² y √2x² son semejantes porque comparten la parte literal x². En cambio, 5x³ o 5xy no lo son.",
          },
        ],
      },
    },
    {
      title: "Valor numérico y paréntesis",
      beats: 3,
      tutor: {
        say: ["Al sustituir valores negativos, ponlos entre paréntesis para no confundir (−2)² = 4 con −2² = −4."],
        doubts: [
          {
            id: "orden",
            label: "¿Qué se calcula primero al evaluar xy²?",
            message: "Primero la potencia y², y después el producto por x: para x = 3, y = −2 es 3 · (−2)² = 3 · 4 = 12.",
          },
        ],
      },
    },
    {
      title: "Reto: construye un monomio",
      done: solved,
      tutor: {
        say: ["Ajusta primero los exponentes para que sea semejante a −3x²y, y luego mueve el coeficiente k hasta que valga −20 en (2, −1)."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Para x²y con x = 2 e y = −1, la parte literal vale 2² · (−1) = −4. Necesitas k · (−4) = −20.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-33"
      title="Monomios: coeficiente, grado y valor numérico"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL_MONOMIO4)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar; partes y grado">Un monomio: un número por letras</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Un <strong>monomio</strong> es el producto de un número (<strong>coeficiente</strong>) por una o más letras con exponentes naturales (<strong>parte literal</strong>):
                  </p>
                  <Formula tex="-5x^2y" />
                  <Reveal at={1} beat={beat}>
                    <p>
                      El <strong>grado</strong> es la suma de los exponentes de la parte literal. Un número solo, como 5 = 5x⁰, tiene grado <strong>0</strong>.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">
                      En geometría abundan los monomios: un ortoedro de base cuadrada de lado x y altura y tiene volumen <strong>V = x²y</strong> (grado 3).
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Partes de −5x²y, grado 0 del 5 y volumen x²y de un ortoedro">
                    <rect x={84} y={36} width={104} height={60} rx={10} fill={`${C.secant}20`} stroke={C.secant} strokeWidth={2} />
                    <text x={136} y={76} textAnchor="middle" fontSize={30} fontWeight={700} fill={C.secant}>
                      −5
                    </text>
                    <text x={136} y={116} textAnchor="middle" fontSize={14} fill={C.secant}>
                      coeficiente
                    </text>

                    <rect x={206} y={36} width={178} height={60} rx={10} fill={`${C.curve}1e`} stroke={C.curve} strokeWidth={2} />
                    <text x={295} y={76} textAnchor="middle" fontSize={30} fontWeight={700} fill={C.curve}>
                      {hsub("x²y")}
                    </text>
                    <text x={295} y={116} textAnchor="middle" fontSize={14} fill={C.curve}>
                      {hsub("parte literal (x² · y¹)")}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={60} y={140} width={186} height={46} rx={8} fill={`${C.point}18`} stroke={C.point} strokeWidth={1.6} />
                        <text x={153} y={168} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.point}>
                          grado: 2 + 1 = 3
                        </text>
                        <rect x={262} y={140} width={158} height={46} rx={8} fill={`${C.muted}16`} stroke={C.muted} strokeWidth={1.6} />
                        <text x={341} y={168} textAnchor="middle" fontSize={15} fill={C.ink}>
                          {hsub("5 = 5x⁰ → grado 0")}
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={60} y={208} width={360} height={82} rx={10} fill={`${C.tangent}12`} stroke={C.tangent} strokeWidth={1.7} />
                        <Sketch src={CAJA_ORTOEDRO_SRC} x={118} y={250} w={54} h={50} fallback={<CajaOrtoedroFallback x={118} y={250} />} />
                        <text x={274} y={242} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.tangent}>
                          Ortoedro de base x; x y altura y
                        </text>
                        <text x={274} y={268} textAnchor="middle" fontSize={17} fontWeight={700} fill={C.ink}>
                          {hsub("V = x²y (grado 3)")}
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
              <PageHeading eyebrow="Explicar; idéntica parte literal">Monomios semejantes</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Dos monomios son <strong>semejantes</strong> cuando tienen <strong>idéntica parte literal</strong> (mismas letras con los mismos exponentes):
                  </p>
                  <Formula tex="5x^2,\quad \sqrt{2}x^2,\quad \frac{3}{5}x^2,\quad x^2" />
                  <Reveal at={1} beat={beat}>
                    <p>
                      El coeficiente puede ser cualquiera (entero, fracción o raíz) y no cambia ni la semejanza ni el grado: 100x tiene grado 1 y x⁵ tiene grado 5.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      <strong>5x³</strong>, <strong>5x</strong>, <strong>5xy</strong> y <strong>3x²y</strong> NO son semejantes a 5x²: cambia algún exponente o aparece otra letra.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comparación de monomios semejantes y no semejantes a 5x²">
                    <rect x={165} y={32} width={150} height={48} rx={10} fill={`${C.curve}20`} stroke={C.curve} strokeWidth={2.2} />
                    <text x={240} y={62} textAnchor="middle" fontSize={20} fontWeight={700} fill={C.curve}>
                      {hsub("Referencia: 5x²")}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <text x={60} y={114} fontSize={14} fontWeight={600} fill={C.tangent}>
                          {hsub("Semejantes (parte literal x²):")}
                        </text>
                        {[
                          { label: "7x²", x: 60 },
                          { label: "x² (= 1x²)", x: 184 },
                          { label: "√2 x²", x: 308 },
                        ].map((item) => (
                          <g key={item.label}>
                            <rect x={item.x} y={126} width={112} height={44} rx={8} fill={`${C.tangent}18`} stroke={C.tangent} strokeWidth={1.7} />
                            <text x={item.x + 56} y={154} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.tangent}>
                              {item.label}
                            </text>
                          </g>
                        ))}
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <text x={60} y={204} fontSize={14} fontWeight={600} fill={INK.red}>
                          No semejantes (cambia la parte literal):
                        </text>
                        {[
                          { label: "5x³", why: "x³ ≠ x²", x: 52 },
                          { label: "5x", why: "x¹ ≠ x²", x: 148 },
                          { label: "5xy", why: "lleva y", x: 244 },
                          { label: "3x²y", why: "lleva y", x: 340 },
                        ].map((item) => (
                          <g key={item.label}>
                            <rect x={item.x} y={216} width={88} height={58} rx={8} fill={`${INK.red}14`} stroke={INK.red} strokeWidth={1.6} />
                            <text x={item.x + 44} y={242} textAnchor="middle" fontSize={16} fontWeight={700} fill={INK.red}>
                              {item.label}
                            </text>
                            <text x={item.x + 44} y={262} textAnchor="middle" fontSize={12} fill={C.muted}>
                              {item.why}
                            </text>
                          </g>
                        ))}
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
              <PageHeading eyebrow="Explicar; sustituir y operar">Valor numérico</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    El <strong>valor numérico</strong> de un monomio es el número que se obtiene al sustituir cada letra por un valor y operar:
                  </p>
                  <Formula tex="3xy \text{ para } x=2,\, y=-5 \;\Rightarrow\; 3 \cdot 2 \cdot (-5) = -30" />
                  <Reveal at={1} beat={beat}>
                    <p>Respeta la jerarquía: primero las potencias y después los productos:</p>
                    <Formula tex="xy^2 \text{ para } x=3,\, y=-2 \;\Rightarrow\; 3 \cdot (-2)^2 = 3 \cdot 4 = 12" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      Con valores negativos, pon siempre <strong>paréntesis</strong>: (−2)² = +4, mientras que −2² = −4.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Evaluación de xy² para x = 3 e y = −2 y aviso sobre paréntesis">
                    <rect x={64} y={36} width={352} height={46} rx={9} fill={`${C.curve}18`} stroke={C.curve} strokeWidth={1.8} />
                    <text x={240} y={65} textAnchor="middle" fontSize={18} fontWeight={600} fill={C.curve}>
                      {hsub("Monomio: xy²  con  x = 3,  y = −2")}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={64} y={104} width={162} height={54} rx={8} fill={`${C.point}18`} stroke={C.point} strokeWidth={1.6} />
                        <text x={145} y={128} textAnchor="middle" fontSize={14} fill={C.point}>
                          1.º potencia
                        </text>
                        <text x={145} y={149} textAnchor="middle" fontSize={17} fontWeight={700} fill={C.point}>
                          {hsub("(−2)² = +4")}
                        </text>

                        <rect x={254} y={104} width={162} height={54} rx={8} fill={`${C.tangent}18`} stroke={C.tangent} strokeWidth={1.6} />
                        <text x={335} y={128} textAnchor="middle" fontSize={14} fill={C.tangent}>
                          2.º producto
                        </text>
                        <text x={335} y={149} textAnchor="middle" fontSize={17} fontWeight={700} fill={C.tangent}>
                          3 · 4 = 12
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={64} y={190} width={162} height={78} rx={9} fill={`${C.tangent}16`} stroke={C.tangent} strokeWidth={1.8} />
                        <text x={145} y={220} textAnchor="middle" fontSize={18} fontWeight={700} fill={C.tangent}>
                          {hsub("(−2)² = 4")}
                        </text>
                        <text x={145} y={248} textAnchor="middle" fontSize={13} fill={C.tangent}>
                          (−2) · (−2) = +4
                        </text>

                        <rect x={254} y={190} width={162} height={78} rx={9} fill={`${INK.red}14`} stroke={INK.red} strokeWidth={1.8} />
                        <text x={335} y={220} textAnchor="middle" fontSize={18} fontWeight={700} fill={INK.red}>
                          {hsub("−2² = −4")}
                        </text>
                        <text x={335} y={248} textAnchor="middle" fontSize={13} fill={INK.red}>
                          ¡sin paréntesis falla!
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const expr = formatMonomio4(state.k, state.a, state.b);
        const val = evalMonomio4(state.k, state.a, state.b, 2, -1);
        const isLike = state.k !== 0 && state.a === 2 && state.b === 1;
        const yK = K_ZERO_Y - state.k * K_STEP;
        const yA = EXP_BASE_Y - state.a * EXP_STEP;
        const yB = EXP_BASE_Y - state.b * EXP_STEP;

        const tracks = [
          {
            cx: 112,
            label: "coeficiente k",
            valText: es(state.k),
            yPos: yK,
            yTop: K_ZERO_Y - MAX_K * K_STEP,
            yBot: K_ZERO_Y - MIN_K * K_STEP,
            stepPx: K_STEP,
            ticks: [-6, 0, 6],
            tickY: (v: number) => K_ZERO_Y - v * K_STEP,
            onDrag: (py: number) => {
              const next = Math.max(MIN_K, Math.min(MAX_K, Math.round((K_ZERO_Y - py) / K_STEP)));
              setState((s) => ({ ...s, k: next, checked: false }));
            },
          },
          {
            cx: 244,
            label: "exponente de x",
            valText: `x${sup(state.a) || "⁰"}`,
            yPos: yA,
            yTop: EXP_BASE_Y - MAX_EXP * EXP_STEP,
            yBot: EXP_BASE_Y,
            stepPx: EXP_STEP,
            ticks: [0, 2, 4],
            tickY: (v: number) => EXP_BASE_Y - v * EXP_STEP,
            onDrag: (py: number) => {
              const next = Math.max(MIN_EXP, Math.min(MAX_EXP, Math.round((EXP_BASE_Y - py) / EXP_STEP)));
              setState((s) => ({ ...s, a: next, checked: false }));
            },
          },
          {
            cx: 376,
            label: "exponente de y",
            valText: `y${sup(state.b) || "⁰"}`,
            yPos: yB,
            yTop: EXP_BASE_Y - MAX_EXP * EXP_STEP,
            yBot: EXP_BASE_Y,
            stepPx: EXP_STEP,
            ticks: [0, 2, 4],
            tickY: (v: number) => EXP_BASE_Y - v * EXP_STEP,
            onDrag: (py: number) => {
              const next = Math.max(MIN_EXP, Math.min(MAX_EXP, Math.round((EXP_BASE_Y - py) / EXP_STEP)));
              setState((s) => ({ ...s, b: next, checked: false }));
            },
          },
        ];

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Construye un monomio</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Arrastra los tres controles para construir un monomio <strong>M = k · xᵃ · yᵇ</strong> que sea <strong>semejante a −3x²y</strong> y tenga valor numérico <strong>−20</strong> en <strong>x = 2, y = −1</strong>.
                </p>
                <Note tone="blue">
                  M = <strong>{expr}</strong>; grado {state.k === 0 ? "—" : state.a + state.b}; M(2, −1) = <strong>{es(val)}</strong>
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: construir un monomio semejante a −3x²y con valor −20 en x = 2, y = −1">
                  <g pointerEvents="none">
                    <rect
                      x={46}
                      y={18}
                      width={388}
                      height={76}
                      rx={10}
                      fill={solved ? `${C.tangent}18` : `${C.curve}12`}
                      stroke={solved ? C.tangent : C.curve}
                      strokeWidth={1.8}
                    />
                    <text x={240} y={48} textAnchor="middle" fontSize={21} fontWeight={700} fill={solved ? C.tangent : C.ink}>
                      M = {expr}
                    </text>
                    <text x={240} y={76} textAnchor="middle" fontSize={14} fill={isLike ? C.tangent : INK.red}>
                      {hsub(isLike ? "semejante a −3x²y" : "aún no es semejante a −3x²y")}; M(2, −1) = {es(val)}
                    </text>
                  </g>

                  {tracks.map((tr) => (
                    <g key={tr.label}>
                      <g pointerEvents="none">
                        <line x1={tr.cx} y1={tr.yTop} x2={tr.cx} y2={tr.yBot} stroke="#d5deed" strokeWidth={4} strokeLinecap="round" />
                        {tr.ticks.map((tv) => (
                          <g key={tv}>
                            <line x1={tr.cx - 8} y1={tr.tickY(tv)} x2={tr.cx + 8} y2={tr.tickY(tv)} stroke="#94a3b8" strokeWidth={1.5} />
                            <text x={tr.cx - 14} y={tr.tickY(tv) + 4} textAnchor="end" fontSize={12} fill={C.muted}>
                              {es(tv)}
                            </text>
                          </g>
                        ))}
                        <text x={tr.cx + 18} y={tr.yPos + 5} textAnchor="start" fontSize={15} fontWeight={700} fill={solved ? C.tangent : C.point}>
                          {tr.valText}
                        </text>
                        <text x={tr.cx} y={302} textAnchor="middle" fontSize={13} fill={C.muted}>
                          {tr.label}
                        </text>
                      </g>
                      <DraggablePoint
                        x={tr.cx}
                        y={tr.yPos}
                        label={tr.label}
                        color={solved ? C.tangent : C.point}
                        step={tr.stepPx}
                        onMove={(_, py) => tr.onDrag(py)}
                      />
                    </g>
                  ))}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

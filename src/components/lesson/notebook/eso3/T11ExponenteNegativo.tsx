"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const LEFT = 46;
const RIGHT = 446;
const MIN_V = -2;
const MAX_V = 3;
const STEP = 0.25;
const xAt = (v: number) => LEFT + ((v - MIN_V) / (MAX_V - MIN_V)) * (RIGHT - LEFT);
const snapQuarter = (px: number) => {
  const raw = MIN_V + ((px - LEFT) / (RIGHT - LEFT)) * (MAX_V - MIN_V);
  const clamped = Math.max(MIN_V, Math.min(MAX_V, raw));
  return Math.round(clamped / STEP) * STEP;
};

type State = { vals: [number, number, number]; checked: boolean };
const INITIAL: State = { vals: [-1, -0.5, 0.5], checked: false };

const LADDER_2 = [
  { e: -3, value: "1/8" },
  { e: -2, value: "1/4" },
  { e: -1, value: "1/2" },
  { e: 0, value: "1" },
  { e: 1, value: "2" },
  { e: 2, value: "4" },
  { e: 3, value: "8" },
];

const LADDER_FRAC = [
  { e: -3, value: "27/8" },
  { e: -2, value: "9/4" },
  { e: -1, value: "3/2" },
  { e: 0, value: "1" },
  { e: 1, value: "2/3" },
  { e: 2, value: "4/9" },
  { e: 3, value: "8/27" },
];

const POW2_LABEL: Record<number, string> = {
  [-3]: "2⁻³",
  [-2]: "2⁻²",
  [-1]: "2⁻¹",
  0: "2⁰",
  1: "2¹",
  2: "2²",
  3: "2³",
};

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const vals =
    Array.isArray(s.vals) && s.vals.length === 3
      ? ([0, 1, 2].map((i) => Math.round(num(s.vals![i], INITIAL.vals[i]!, MIN_V, MAX_V) * 4) / 4) as [number, number, number])
      : INITIAL.vals;
  return { vals, checked: s.checked === true };
};

/** Reto: situar (-7/5)⁰ = 1, 2⁻² = 0,25 y (2/3)⁻² = 2,25 en la recta. */
export function checkNegExponents(vals: [number, number, number]) {
  const [a, b, c] = vals;
  if (Math.abs(a - 1) > 1e-9) {
    return {
      ok: false,
      message: `En (−7/5)⁰ has marcado ${es(a)}. Cualquier base distinta de cero elevada a 0 vale 1.`,
    };
  }
  if (Math.abs(b - 0.25) > 1e-9) {
    return {
      ok: false,
      message:
        b < 0
          ? `En 2⁻² has marcado ${es(b)}, que es negativo. El exponente negativo invierte la potencia, no cambia el signo: 2⁻² = 1/4 = 0,25.`
          : `En 2⁻² has marcado ${es(b)}. Como 2⁻² = 1/2² = 1/4, su valor es 0,25.`,
    };
  }
  if (Math.abs(c - 2.25) > 1e-9) {
    return {
      ok: false,
      message: `En (2/3)⁻² has marcado ${es(c)}. Al invertir la fracción queda (3/2)² = 9/4 = 2,25.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: (−7/5)⁰ = 1, 2⁻² = 1/4 = 0,25 y (2/3)⁻² = (3/2)² = 9/4 = 2,25.",
  };
}

export default function T11ExponenteNegativo() {
  const [state, setState] = useNotebookState("n3e-11", INITIAL, validate);
  const result = state.checked ? checkNegExponents(state.vals) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "El exponente cero",
      beats: 3,
      tutor: {
        say: ["Al bajar el exponente en una unidad, dividimos entre la base. Así llegamos a a⁰ = 1."],
        doubts: [
          {
            id: "cero-negativo",
            label: "¿También si la base es negativa?",
            message: "Sí: (−7/5)⁰ = 1, porque (−7/5)³ : (−7/5)³ = 1. Solo se excluye 0⁰.",
          },
        ],
      },
    },
    {
      title: "Exponentes negativos",
      beats: 4,
      tutor: {
        say: ["Un exponente negativo indica la inversa de la potencia positiva, nunca un número negativo."],
        doubts: [
          {
            id: "fraccion",
            label: "¿Qué pasa con una fracción?",
            message: "La inversa de a/b es b/a, así que (2/3)⁻² = (3/2)² = 9/4.",
          },
        ],
      },
    },
    {
      title: "Propiedades con exponentes enteros",
      beats: 3,
      tutor: {
        say: ["Las reglas de producto, cociente y potencia de potencia siguen funcionando con exponentes negativos o cero."],
        doubts: [
          {
            id: "doble-signo",
            label: "¿Por qué x³ / x⁻² da x⁵?",
            message: "Al restar exponentes queda 3 − (−2) = 3 + 2 = 5.",
          },
        ],
      },
    },
    {
      title: "En la recta real",
      done: solved,
      tutor: {
        say: ["Sitúa cada potencia sobre la recta; cada marca pequeña vale 0,25 (un cuarto)."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Recuerda: exponente 0 da 1; exponente negativo invierte la base sin volver negativo el resultado.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-11"
      title="Potencias de exponente cero y negativo"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const exps = [3, 2, 1, 0];
          return (
            <>
              <PageHeading eyebrow="Explicar · dividir entre la base">El exponente cero</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Al bajar el exponente de 2 en 1 unidad, dividimos el resultado entre 2:</p>
                    <Formula tex="2^3 = 8 \;\xrightarrow{:2}\; 2^2 = 4 \;\xrightarrow{:2}\; 2^1 = 2" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Un paso más da 2 : 2 = 1. También encaja con la regla del cociente:</p>
                    <Formula tex="\dfrac{a^3}{a^3} = a^{3-3} = a^0 = 1" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      Todo número distinto de cero elevado a 0 vale 1, incluso si es negativo o fracción: (−7/5)⁰ = 1.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Barras de 2³, 2², 2¹ y 2⁰: cada una es la mitad de la anterior">
                    {exps.map((e, i) => {
                      const val = 2 ** e;
                      const h = val * 26;
                      const show = e > 0 || beat >= 1;
                      const x = 76 + i * 92;
                      const last = e === 0;
                      return (
                        <g key={e} opacity={show ? 1 : 0.12}>
                          <rect
                            x={x}
                            y={254 - h}
                            width={48}
                            height={h}
                            rx={4}
                            fill={last ? `${C.tangent}44` : `${C.curve}33`}
                            stroke={last ? C.tangent : C.curve}
                            strokeWidth={1.8}
                          />
                          <text x={x + 24} y={244 - h} textAnchor="middle" fontSize={14} fontWeight={600} fill={last ? C.tangent : C.curve}>
                            {val}
                          </text>
                          <text x={x + 24} y={280} textAnchor="middle" fontSize={15} fill={C.ink}>
                            {POW2_LABEL[e]}
                          </text>
                          {i > 0 && (
                            <text x={x - 22} y={300} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.secant}>
                              : 2
                            </text>
                          )}
                        </g>
                      );
                    })}
                    {beat >= 2 && (
                      <text x={376} y={194} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.tangent}>
                        a⁰ = 1
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          const ladder = beat >= 3 ? LADDER_FRAC : LADDER_2;
          const xAtExp = (e: number) => 240 + e * 62;
          return (
            <>
              <PageHeading eyebrow="Explicar · inversa de la potencia">Exponentes negativos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Seguimos dividiendo entre 2 por debajo de 2⁰ = 1:</p>
                    <Formula tex="2^{-1} = \dfrac{1}{2} \qquad 2^{-2} = \dfrac{1}{4} \qquad 2^{-3} = \dfrac{1}{8}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>2⁻² y 2² están a la misma distancia de 2⁰: son <strong>inversos</strong>.</p>
                    <Formula tex="a^{-n} = \dfrac{1}{a^n}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">2⁻³ no es −8 ni −1/8. El exponente negativo invierte; el número sigue siendo positivo.</Note>
                  </Reveal>
                  <Reveal at={3} beat={beat}>
                    <p>Con una fracción de base, invertir es dar la vuelta a la fracción:</p>
                    <Formula tex="\left(\dfrac{2}{3}\right)^{-2} = \left(\dfrac{3}{2}\right)^{2} = \dfrac{9}{4}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Escalera de exponentes de −3 a 3 con el valor de cada potencia">
                    <line x1={30} y1={164} x2={450} y2={164} stroke={C.ink} strokeWidth={1.6} />
                    <text x={450} y={214} textAnchor="end" fontSize={12} fill={C.muted}>
                      exponente
                    </text>
                    {ladder.map((item) => {
                      const neg = item.e < 0;
                      const color = item.e === 0 ? C.tangent : neg ? C.point : C.curve;
                      const cx = xAtExp(item.e);
                      return (
                        <g key={item.e}>
                          <circle cx={cx} cy={164} r={6} fill={color} />
                          <text x={cx} y={140} textAnchor="middle" fontSize={15} fontWeight={600} fill={color}>
                            {item.value}
                          </text>
                          <text x={cx} y={192} textAnchor="middle" fontSize={13} fill={C.ink}>
                            {item.e < 0 ? `−${-item.e}` : item.e}
                          </text>
                        </g>
                      );
                    })}
                    {beat === 0 &&
                      [0, -1, -2].map((e) => (
                        <g key={e}>
                          <path d={`M${xAtExp(e) - 6},${180 + 32} Q${xAtExp(e) - 31},${236} ${xAtExp(e - 1) + 6},${212}`} fill="none" stroke={C.secant} strokeWidth={1.8} />
                          <text x={xAtExp(e) - 31} y={252} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.secant}>
                            : 2
                          </text>
                        </g>
                      ))}
                    {beat >= 1 && beat <= 2 && (
                      <g>
                        <path d={`M${xAtExp(-2)},${118} Q240,40 ${xAtExp(2)},${118}`} fill="none" stroke={C.point} strokeWidth={1.8} strokeDasharray="5 4" />
                        <text x={240} y={66} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.point}>
                          inversos: 1/4 · 4 = 1
                        </text>
                      </g>
                    )}
                    {beat === 2 && (
                      <text x={240} y={292} textAnchor="middle" fontSize={14} fill={INK.red}>
                        Todos los valores son mayores que 0
                      </text>
                    )}
                    {beat >= 3 && (
                      <g>
                        <path d={`M${xAtExp(-2)},${118} Q240,40 ${xAtExp(2)},${118}`} fill="none" stroke={C.point} strokeWidth={1.8} strokeDasharray="5 4" />
                        <text x={240} y={66} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.point}>
                          base 2/3: inversos 9/4 y 4/9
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
              <PageHeading eyebrow="Ejemplo desarrollado · mismas propiedades">Propiedades con exponentes enteros</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>1. Producto: sumamos exponentes aunque alguno sea negativo:</p>
                    <Formula tex="5^3 \cdot 5^{-4} = 5^{3 + (-4)} = 5^{-1} = \dfrac{1}{5}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>2. Cociente: al restar un exponente negativo, cambia a suma:</p>
                    <Formula tex="\dfrac{x^3}{x^{-2}} = x^{3 - (-2)} = x^{3+2} = x^5" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>3. Potencia de una potencia: multiplicamos exponentes:</p>
                    <Formula tex="(2^{-3})^2 = 2^{-6} = \dfrac{1}{64}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Recta de exponentes mostrando suma, resta y producto">
                    <line x1={40} y1={160} x2={440} y2={160} stroke={C.ink} strokeWidth={1.6} />
                    {Array.from({ length: 13 }, (_, i) => i - 6).map((e) => {
                      const cx = 240 + e * 30;
                      return (
                        <g key={e}>
                          <line x1={cx} y1={154} x2={cx} y2={166} stroke={C.ink} />
                          <text x={cx} y={184} textAnchor="middle" fontSize={12} fill={C.muted}>
                            {e < 0 ? `−${-e}` : e}
                          </text>
                        </g>
                      );
                    })}
                    <path d="M330,152 Q270,104 210,152" fill="none" stroke={C.curve} strokeWidth={2.2} />
                    <text x={270} y={108} textAnchor="middle" fontSize={13} fill={C.curve}>
                      3 + (−4) = −1
                    </text>
                    {beat >= 1 && (
                      <g>
                        <path d="M330,168 Q360,224 390,168" fill="none" stroke={C.tangent} strokeWidth={2.2} />
                        <text x={360} y={232} textAnchor="middle" fontSize={13} fill={C.tangent}>
                          3 − (−2) = 5
                        </text>
                      </g>
                    )}
                    {beat >= 2 && (
                      <g>
                        <path d="M150,152 Q105,104 60,152" fill="none" stroke={C.point} strokeWidth={2.2} />
                        <text x={105} y={108} textAnchor="middle" fontSize={13} fill={C.point}>
                          (−3) · 2 = −6
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const items = [
          { label: "A = (−7/5)⁰", y: 82 },
          { label: "B = 2⁻²", y: 148 },
          { label: "C = (2/3)⁻²", y: 214 },
        ];

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">En la recta real</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Arrastra cada punto hasta el valor exacto de la potencia en la recta numérica:</p>
                <Formula tex="A = \left(-\dfrac{7}{5}\right)^0 \quad B = 2^{-2} \quad C = \left(\dfrac{2}{3}\right)^{-2}" />
                <Note tone="blue">Cada división pequeña de la recta vale 0,25. Fíjate bien en qué lado del 0 cae cada potencia.</Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: situar potencias de exponente cero y negativo en la recta">
                  <line x1={LEFT - 12} y1={270} x2={RIGHT + 14} y2={270} stroke={C.ink} strokeWidth={1.8} pointerEvents="none" />
                  <path d={`M${RIGHT + 14},270 l-8,-4 v8 z`} fill={C.ink} pointerEvents="none" />
                  {Array.from({ length: 21 }, (_, k) => {
                    const v = MIN_V + k * STEP;
                    const isInt = k % 4 === 0;
                    const px = xAt(v);
                    return (
                      <g key={k} pointerEvents="none">
                        <line
                          x1={px}
                          y1={isInt ? 44 : 264}
                          x2={px}
                          y2={276}
                          stroke={v === 0 ? C.curve : isInt ? "#cbd5e6" : C.ink}
                          strokeWidth={v === 0 ? 1.8 : isInt ? 1.1 : 0.8}
                        />
                        {isInt && (
                          <text x={px} y={296} textAnchor="middle" fontSize={13} fill={v === 0 ? C.curve : C.ink}>
                            {es(v)}
                          </text>
                        )}
                      </g>
                    );
                  })}

                  {items.map((item, idx) => {
                    const v = state.vals[idx]!;
                    const cx = xAt(v);
                    const color = solved ? C.tangent : C.point;
                    return (
                      <g key={item.label}>
                        <line x1={LEFT} y1={item.y} x2={RIGHT} y2={item.y} stroke={C.muted} strokeDasharray="4 4" strokeOpacity={0.5} pointerEvents="none" />
                        <line x1={cx} y1={item.y} x2={cx} y2={270} stroke={color} strokeOpacity={0.35} strokeDasharray="3 3" pointerEvents="none" />
                        {/* El rótulo va sobre el asa y no muestra el valor; cerca de los extremos se ancla hacia dentro. */}
                        <text
                          x={cx < LEFT + 60 ? cx - 8 : cx > RIGHT - 60 ? cx + 8 : cx}
                          y={item.y - 16}
                          textAnchor={cx < LEFT + 60 ? "start" : cx > RIGHT - 60 ? "end" : "middle"}
                          fontSize={13}
                          fontWeight={600}
                          fill={color}
                          pointerEvents="none"
                        >
                          {item.label}
                        </text>
                        <DraggablePoint
                          x={cx}
                          y={item.y}
                          label={item.label}
                          color={color}
                          step={(RIGHT - LEFT) / 20}
                          onMove={(mx) =>
                            setState((s) => {
                              const next = [...s.vals] as [number, number, number];
                              next[idx] = snapQuarter(mx);
                              return { vals: next, checked: false };
                            })
                          }
                        />
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

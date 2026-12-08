"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, INK, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { decimalNumber } from "../format";
import { Feedback, num } from "../derivadas-1bach/shared";

export type RationalizeState = {
  n1: number;
  d1: number;
  n2: number;
  d2: number;
  checked: boolean;
};

export const INITIAL_RATIONALIZE: RationalizeState = {
  n1: 0,
  d1: 0,
  n2: 0,
  d2: 0,
  checked: false,
};

const validate = (raw: unknown): RationalizeState => {
  const s = (raw ?? {}) as Partial<RationalizeState>;
  return {
    n1: Math.round(num(s.n1, 0, 0, 3)),
    d1: Math.round(num(s.d1, 0, 0, 3)),
    n2: Math.round(num(s.n2, 0, 0, 3)),
    d2: Math.round(num(s.d2, 0, 0, 3)),
    checked: s.checked === true,
  };
};

/**
 * Reto: racionalizar 3/√2 multiplicando por √2/√2 y 1/∛7 multiplicando por (∛7)²/(∛7)².
 */
export function checkRationalize(s: RationalizeState) {
  if (s.n1 !== s.d1) {
    return {
      ok: false,
      message: `En 3/√2 multiplicaste arriba ${s.n1} veces por √2 y abajo ${s.d1}: así cambias el valor de la fracción. Debes multiplicar por 1 (mismo factor arriba y abajo).`,
    };
  }
  if (s.n1 === 0) {
    return {
      ok: false,
      message: "En 3/√2 sigue habiendo una raíz cuadrada en el denominador. Añade √2 arriba y abajo.",
    };
  }
  if (s.d1 % 2 === 0) {
    return {
      ok: false,
      message: `En 3/√2 pusiste ${s.d1} factores √2 abajo: √2 · (√2)² sigue dejando √2 en el denominador.`,
    };
  }
  if (s.n1 > 1) {
    return {
      ok: false,
      message: "En 3/√2 basta multiplicar una sola vez por √2 arriba y abajo para obtener 3√2 / 2.",
    };
  }

  if (s.n2 !== s.d2) {
    return {
      ok: false,
      message: `En 1/∛7 multiplicaste arriba ${s.n2} veces por ∛7 y abajo ${s.d2}: debes añadir exactamente los mismos factores arriba y abajo para no cambiar el valor.`,
    };
  }
  if (s.n2 === 0) {
    return {
      ok: false,
      message: "En 1/∛7 falta racionalizar el denominador. Añade factores ∛7 arriba y abajo hasta completar ∛(7³) = 7.",
    };
  }
  if ((1 + s.d2) % 3 !== 0) {
    return {
      ok: false,
      message: `Abajo tenías ∛7 y añadiste ${s.d2} más (${1 + s.d2} en total): no completa un cubo. Necesitas añadir 2 factores ∛7 para llegar a ∛(7³) = 7.`,
    };
  }
  if (s.n2 > 2) {
    return {
      ok: false,
      message: "Con 2 factores ∛7 arriba y abajo ya obtienes ∛49 / 7 en su forma más simple.",
    };
  }

  return {
    ok: true,
    message: "Conseguido: 3/√2 · √2/√2 = 3√2 / 2 y 1/∛7 · ∛(7²)/∛(7²) = ∛49 / 7. Ambas mantienen su valor sin raíces abajo.",
  };
}

export default function A23Racionalizar() {
  const [state, setState] = useNotebookState("n4a-23", INITIAL_RATIONALIZE, validate);
  const result = state.checked ? checkRationalize(state) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Multiplicar por 1 para quitar la raíz",
      beats: 3,
      tutor: {
        say: ["Racionalizar es multiplicar numerador y denominador por la misma expresión para que desaparezca la raíz de abajo sin cambiar el valor."],
        doubts: [
          {
            id: "cambia-valor",
            label: "¿Por qué no cambia el número?",
            message: "Porque √2/√2 = 1, y multiplicar cualquier número por 1 lo deja exactamente igual (solo cambia su aspecto).",
          },
        ],
      },
    },
    {
      title: "Con radical arriba y simplificación",
      beats: 3,
      tutor: {
        say: ["Si el denominador contiene factores cuadrados como √8 = 2√2, simplifica primero o al final."],
        doubts: [
          {
            id: "raiz-ocho",
            label: "¿No vale 2√8 / 8?",
            message: "Tiene el mismo valor, pero no está simplificado: 2√8 / 8 = (2 · 2√2) / 8 = √2 / 2.",
          },
        ],
      },
    },
    {
      title: "Con raíces de índice mayor que 2",
      beats: 3,
      tutor: {
        say: ["Para raíces cúbicas o de índice n, busca el radical que completa la potencia hasta el índice."],
        doubts: [
          {
            id: "por-que-cuadrado",
            label: "¿Por qué en 1/∛7 se multiplica por ∛(7²)?",
            message: "Porque ∛7 · ∛7 = ∛(7²) aún lleva raíz; hace falta ∛7 · ∛(7²) = ∛(7³) = 7.",
          },
        ],
      },
    },
    {
      title: "Reto: completa el factor 1",
      done: solved,
      tutor: {
        say: ["Elige cuántos factores √2 y ∛7 multiplicas arriba y abajo para eliminar las raíces del denominador sin alterar el valor."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Para conservar el valor, arriba y abajo deben llevar el mismo número de fichas. En ∛7 ya hay un 7, faltan 2 más.",
          },
        ],
      },
    },
  ];

  const v1 = 3 / Math.SQRT2;
  const v2 = 2 / Math.sqrt(8);

  return (
    <Notebook
      lessonId="n4a-23"
      title="Eliminar radicales del denominador"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL_RATIONALIZE)}
    >
      {(page, beat) => {
        if (page === 0) {
          const px = (v: number) => 54 + (v / 3) * 372;
          return (
            <>
              <PageHeading eyebrow="Explicar · multiplicar por 1">Multiplicar por 1 para quitar la raíz</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Por convenio dejamos los denominadores sin radicales. Si hay una raíz cuadrada en el denominador, multiplica arriba y abajo por ella:
                    </p>
                    <Formula tex="\dfrac{a}{\sqrt{b}} = \dfrac{a \cdot \sqrt{b}}{\sqrt{b} \cdot \sqrt{b}} = \dfrac{a\sqrt{b}}{b}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El valor no cambia porque multiplicas por 1:</p>
                    <Formula tex="\dfrac{3}{\sqrt{2}} \cdot \dfrac{\sqrt{2}}{\sqrt{2}} = \dfrac{3\sqrt{2}}{2} \approx 2{,}12" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      <span style={{ color: INK.red }}>{"1/√3 ≠ 1/3"}</span>: si solo multiplicas el denominador cambias el número. Lo correcto es {"√3 / 3 ≈ 0,58"}.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="3/√2 y 3√2/2 representan el mismo punto en la recta">
                    <text x={44} y={40} fontSize={13} fill={C.muted}>
                      Mismo valor en la recta (≈ {decimalNumber(v1, 2).plain})
                    </text>

                    <rect x={48} y={62} width={96} height={68} rx={10} fill={`${C.curve}14`} stroke={C.curve} strokeWidth={1.6} />
                    <text x={96} y={90} textAnchor="middle" fontSize={17} fontWeight={600} fill={C.curve}>
                      3
                    </text>
                    <line x1={68} y1={98} x2={124} y2={98} stroke={C.ink} strokeWidth={1.6} />
                    <text x={96} y={118} textAnchor="middle" fontSize={17} fontWeight={600} fill={C.curve}>
                      √2
                    </text>

                    {beat >= 1 && (
                      <g>
                        <text x={162} y={102} textAnchor="middle" fontSize={18} fill={C.ink}>
                          ·
                        </text>
                        <rect x={180} y={62} width={88} height={68} rx={10} fill={`${C.point}18`} stroke={C.point} strokeWidth={1.8} />
                        <text x={224} y={90} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.point}>
                          √2
                        </text>
                        <line x1={198} y1={98} x2={250} y2={98} stroke={C.ink} strokeWidth={1.6} />
                        <text x={224} y={118} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.point}>
                          √2
                        </text>
                        <text x={224} y={148} textAnchor="middle" fontSize={12} fill={C.point}>
                          (= 1)
                        </text>

                        <text x={286} y={102} textAnchor="middle" fontSize={18} fill={C.ink}>
                          =
                        </text>
                        <rect x={304} y={62} width={128} height={68} rx={10} fill={`${C.tangent}14`} stroke={C.tangent} strokeWidth={1.8} />
                        <text x={368} y={90} textAnchor="middle" fontSize={17} fontWeight={700} fill={C.tangent}>
                          3√2
                        </text>
                        <line x1={328} y1={98} x2={408} y2={98} stroke={C.ink} strokeWidth={1.6} />
                        <text x={368} y={118} textAnchor="middle" fontSize={17} fontWeight={700} fill={C.tangent}>
                          2
                        </text>
                      </g>
                    )}

                    {/* Recta numérica */}
                    <line x1={40} y1={238} x2={442} y2={238} stroke={C.ink} strokeWidth={1.6} />
                    {[0, 1, 2, 3].map((n) => (
                      <g key={n}>
                        <line x1={px(n)} y1={232} x2={px(n)} y2={244} stroke={C.ink} strokeWidth={1.5} />
                        <text x={px(n)} y={264} textAnchor="middle" fontSize={13} fill={C.ink}>
                          {n}
                        </text>
                      </g>
                    ))}
                    <circle cx={px(v1)} cy={238} r={7} fill={beat >= 1 ? C.tangent : C.curve} />
                    <text x={px(v1)} y={214} textAnchor="middle" fontSize={14} fontWeight={600} fill={beat >= 1 ? C.tangent : C.curve}>
                      {beat >= 1 ? "3/√2 = 3√2/2" : "3/√2"}
                    </text>

                    {beat >= 2 && (
                      <text x={240} y={298} textAnchor="middle" fontSize={13} fill={INK.red}>
                        Si solo cambias abajo, el punto salta a otro número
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
              <PageHeading eyebrow="Explicar · simplificar antes o después">Con radical arriba y simplificación</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si el numerador también tiene un radical, se multiplican los dos radicales del mismo índice:</p>
                    <Formula tex="\dfrac{\sqrt{3}}{\sqrt{2}} = \dfrac{\sqrt{3} \cdot \sqrt{2}}{\sqrt{2} \cdot \sqrt{2}} = \dfrac{\sqrt{6}}{2}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si el denominador tiene factores cuadrados, conviene extraerlos primero:</p>
                    <Formula tex="\dfrac{2}{\sqrt{8}} = \dfrac{2}{2\sqrt{2}} = \dfrac{1}{\sqrt{2}} = \dfrac{\sqrt{2}}{2}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      Comprueba siempre el valor aproximado: √2 / 2 ≈ {decimalNumber(v2, 3).plain}, igual que 2 / √8.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dos caminos para racionalizar 2/√8 llegando a √2/2">
                    <text x={40} y={36} fontSize={13} fill={C.muted}>
                      Camino corto: simplificar √8 = 2√2 antes de racionalizar
                    </text>

                    <rect x={44} y={56} width={96} height={54} rx={8} fill={`${C.curve}14`} stroke={C.curve} />
                    <text x={92} y={89} textAnchor="middle" fontSize={17} fontWeight={600} fill={C.curve}>
                      2 / √8
                    </text>

                    {beat >= 1 && (
                      <g>
                        <path d="M148,83 H178" stroke={C.ink} strokeWidth={1.8} />
                        <path d="M182,83 l-8,-4 v8 z" fill={C.ink} />
                        <rect x={188} y={56} width={114} height={54} rx={8} fill={`${C.point}14`} stroke={C.point} />
                        <text x={245} y={89} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.point}>
                          2 / (2√2) = 1/√2
                        </text>

                        <path d="M310,83 H340" stroke={C.ink} strokeWidth={1.8} />
                        <path d="M344,83 l-8,-4 v8 z" fill={C.ink} />
                        <rect x={350} y={56} width={92} height={54} rx={8} fill={`${C.tangent}18`} stroke={C.tangent} strokeWidth={1.8} />
                        <text x={396} y={89} textAnchor="middle" fontSize={17} fontWeight={700} fill={C.tangent}>
                          √2 / 2
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <text x={40} y={162} fontSize={13} fill={C.muted}>
                          Camino largo (llega al mismo sitio si simplificas al final):
                        </text>
                        <rect x={44} y={180} width={398} height={60} rx={10} fill="#f8fafc" stroke="#cbd5e6" />
                        <text x={243} y={216} textAnchor="middle" fontSize={16} fill={C.ink}>
                          2/√8 · √8/√8 = 2√8 / 8 = (4√2) / 8 = √2 / 2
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
              <PageHeading eyebrow="Explicar · índice mayor que 2">Con una raíz cúbica</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Si la raíz tiene índice 3, multiplicar por ella misma no la quita, porque ∛7 · ∛7 = ∛(7²).
                    </p>
                    <Formula tex="\color{#b34e49}{\dfrac{1}{\sqrt[3]{7}} \cdot \dfrac{\sqrt[3]{7}}{\sqrt[3]{7}} = \dfrac{\sqrt[3]{7}}{\sqrt[3]{7^2}}}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Hay que multiplicar por el radical que <strong>completa la potencia hasta el índice</strong> (de 7¹ a 7³):</p>
                    <Formula tex="\dfrac{1}{\sqrt[3]{7}} \cdot \dfrac{\sqrt[3]{7^2}}{\sqrt[3]{7^2}} = \dfrac{\sqrt[3]{49}}{\sqrt[3]{7^3}} = \dfrac{\sqrt[3]{49}}{7}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">
                      Con índice <em>n</em>, para eliminar ⁿ√(a^k) multiplicas arriba y abajo por <strong>ⁿ√(a^(n−k))</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Completar tres factores de 7 dentro de la raíz cúbica">
                    <text x={40} y={38} fontSize={13} fill={C.muted}>
                      Huecos para completar ∛(7³) = 7 en el denominador:
                    </text>

                    {/* 3 ranuras del denominador */}
                    {[0, 1, 2].map((slot) => {
                      const filled = slot === 0 || beat >= 1;
                      const cx = 114 + slot * 126;
                      return (
                        <g key={slot}>
                          <rect
                            x={cx - 46}
                            y={64}
                            width={92}
                            height={58}
                            rx={10}
                            fill={slot === 0 ? `${C.curve}20` : filled ? `${C.tangent}20` : "#f8fafc"}
                            stroke={slot === 0 ? C.curve : filled ? C.tangent : C.muted}
                            strokeWidth={1.8}
                            strokeDasharray={filled ? undefined : "5 4"}
                          />
                          <text x={cx} y={98} textAnchor="middle" fontSize={18} fontWeight={700} fill={slot === 0 ? C.curve : filled ? C.tangent : C.muted}>
                            {slot === 0 ? "7" : beat >= 1 ? "7" : "?"}
                          </text>
                        </g>
                      );
                    })}

                    <text x={177} y={98} textAnchor="middle" fontSize={18} fill={C.ink}>
                      ·
                    </text>
                    <text x={303} y={98} textAnchor="middle" fontSize={18} fill={C.ink}>
                      ·
                    </text>

                    {beat === 0 && (
                      <text x={240} y={168} textAnchor="middle" fontSize={14} fill={INK.red}>
                        Un solo 7 más solo llena 2 huecos (∛49): ¡sigue habiendo raíz!
                      </text>
                    )}

                    {beat >= 1 && (
                      <g>
                        <text x={240} y={164} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.tangent}>
                          Faltaban dos 7 → multiplicamos por ∛(7²) = ∛49
                        </text>
                        <rect x={86} y={188} width={308} height={64} rx={10} fill={`${C.tangent}14`} stroke={C.tangent} strokeWidth={1.8} />
                        <text x={240} y={226} textAnchor="middle" fontSize={18} fontWeight={700} fill={C.tangent}>
                          1/∛7 · ∛(7²)/∛(7²) = ∛49 / 7
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <text x={240} y={288} textAnchor="middle" fontSize={14} fill={C.curve}>
                        También: 1 / ∜(2) → faltan tres 2 → ∜8 / 2
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const renderSlots = (
          labelPrefix: string,
          count: number,
          chipText: string,
          y: number,
          color: string,
          onSelect: (next: number) => void,
        ) => (
          <g data-notebook-interactive="true">
            {[1, 2, 3].map((slot) => {
              const active = slot <= count;
              const cx = 196 + (slot - 1) * 58;
              return (
                <g
                  key={slot}
                  role="button"
                  tabIndex={0}
                  aria-label={`${labelPrefix}: ${slot} ${chipText}`}
                  aria-pressed={active}
                  style={{ cursor: "pointer" }}
                  onClick={() => onSelect(count === slot ? slot - 1 : slot)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onSelect(count === slot ? slot - 1 : slot);
                    }
                  }}
                >
                  <rect
                    x={cx}
                    y={y}
                    width={48}
                    height={32}
                    rx={7}
                    fill={active ? `${color}28` : "#f8fafc"}
                    stroke={active ? color : "#cbd5e6"}
                    strokeWidth={active ? 2 : 1.3}
                    strokeDasharray={active ? undefined : "4 3"}
                  />
                  <text
                    x={cx + 24}
                    y={y + 21}
                    textAnchor="middle"
                    fontSize={13}
                    fontWeight={600}
                    fill={active ? color : C.muted}
                    pointerEvents="none"
                  >
                    {active ? chipText : `+ ${chipText}`}
                  </text>
                </g>
              );
            })}
          </g>
        );

        const eq1 = state.n1 === state.d1;
        const eq2 = state.n2 === state.d2;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Completa el factor 1</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Añade los factores necesarios arriba y abajo en cada fracción para eliminar las raíces del denominador sin cambiar el valor:
                </p>
                <Formula tex="\dfrac{3}{\sqrt{2}} \qquad \text{y} \qquad \dfrac{1}{\sqrt[3]{7}}" />
                <Note tone="blue">
                  Pulsa las casillas de la derecha para multiplicar el numerador y el denominador por √2 o por ∛7 (pulsa la última activa para quitarla).
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: racionalizar 3/√2 y 1/∛7">
                  {/* Fracción 1 */}
                  <text x={32} y={32} fontSize={13} fontWeight={600} fill={C.curve} pointerEvents="none">
                    1. Racionaliza 3 / √2
                  </text>
                  <text x={68} y={64} textAnchor="middle" fontSize={18} fontWeight={600} fill={C.ink} pointerEvents="none">
                    3
                  </text>
                  <line x1={44} y1={74} x2={92} y2={74} stroke={C.ink} strokeWidth={1.8} pointerEvents="none" />
                  <text x={68} y={96} textAnchor="middle" fontSize={18} fontWeight={600} fill={C.ink} pointerEvents="none">
                    √2
                  </text>
                  <text x={122} y={80} textAnchor="middle" fontSize={18} fill={C.ink} pointerEvents="none">
                    ·
                  </text>
                  <line x1={188} y1={74} x2={380} y2={74} stroke={C.ink} strokeWidth={1.8} pointerEvents="none" />
                  {renderSlots("Fracción 1 numerador", state.n1, "√2", 38, C.curve, (next) =>
                    setState((s) => ({ ...s, n1: next, checked: false })),
                  )}
                  {renderSlots("Fracción 1 denominador", state.d1, "√2", 82, C.curve, (next) =>
                    setState((s) => ({ ...s, d1: next, checked: false })),
                  )}
                  <text x={428} y={80} textAnchor="middle" fontSize={13} fontWeight={600} fill={eq1 ? C.tangent : INK.red} pointerEvents="none">
                    {eq1 ? "× 1 ✓" : "≠"}
                  </text>

                  {/* Separador */}
                  <line x1={28} y1={154} x2={452} y2={154} stroke="#cbd5e6" strokeWidth={1.4} pointerEvents="none" />

                  {/* Fracción 2 */}
                  <text x={32} y={182} fontSize={13} fontWeight={600} fill={C.point} pointerEvents="none">
                    2. Racionaliza 1 / ∛7
                  </text>
                  <text x={68} y={216} textAnchor="middle" fontSize={18} fontWeight={600} fill={C.ink} pointerEvents="none">
                    1
                  </text>
                  <line x1={44} y1={226} x2={92} y2={226} stroke={C.ink} strokeWidth={1.8} pointerEvents="none" />
                  <text x={68} y={248} textAnchor="middle" fontSize={18} fontWeight={600} fill={C.ink} pointerEvents="none">
                    ∛7
                  </text>
                  <text x={122} y={232} textAnchor="middle" fontSize={18} fill={C.ink} pointerEvents="none">
                    ·
                  </text>
                  <line x1={188} y1={226} x2={380} y2={226} stroke={C.ink} strokeWidth={1.8} pointerEvents="none" />
                  {renderSlots("Fracción 2 numerador", state.n2, "∛7", 190, C.point, (next) =>
                    setState((s) => ({ ...s, n2: next, checked: false })),
                  )}
                  {renderSlots("Fracción 2 denominador", state.d2, "∛7", 234, C.point, (next) =>
                    setState((s) => ({ ...s, d2: next, checked: false })),
                  )}
                  <text x={428} y={232} textAnchor="middle" fontSize={13} fontWeight={600} fill={eq2 ? C.tangent : INK.red} pointerEvents="none">
                    {eq2 ? "× 1 ✓" : "≠"}
                  </text>

                  {solved && (
                    <text x={240} y={300} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.tangent} pointerEvents="none">
                      3√2 / 2  y  ∛49 / 7
                    </text>
                  )}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

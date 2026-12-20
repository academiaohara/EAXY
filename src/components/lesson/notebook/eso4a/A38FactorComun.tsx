"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

import { hsub } from "../svg-sub";
const MIN_K = 1;
const MAX_K = 12;
const BASE_Y = 236;
const STEP_H = 14;
const yFromK = (k: number) => BASE_Y - k * STEP_H;

type State = { k: number; expX: number; checked: boolean };
const INITIAL: State = { k: 1, expX: 0, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    k: Math.round(num(s.k, INITIAL.k, MIN_K, MAX_K)),
    expX: Math.round(num(s.expX, INITIAL.expX, 0, 3)),
    checked: s.checked === true,
  };
};

const fmtMono = (k: number, expX: number) => {
  const lit = expX === 0 ? "" : expX === 1 ? "x" : expX === 2 ? "x²" : "x³";
  if (lit === "") return es(k);
  if (k === 1) return lit;
  if (k === -1) return `−${lit}`;
  return `${es(k)}${lit}`;
};

/**
 * Validador puro del reto:
 *   12x⁴ − 18x³ + 6x² = 6x²(2x² − 3x + 1).
 */
export function checkCommonFactor4(k: number, expX: number) {
  if (expX > 2) {
    return {
      ok: false,
      message: `El último término es +6x²: la menor potencia es x², así que no puedes extraer x^${es(expX)}.`,
    };
  }
  if (12 % k !== 0 || 18 % k !== 0 || 6 % k !== 0) {
    return {
      ok: false,
      message: `El número ${es(k)} no divide exactamente a la vez a 12, 18 y 6.`,
    };
  }
  if (k < 6) {
    return {
      ok: false,
      message: `Puedes sacar un número mayor: m.c.d.(12, 18, 6) = 6. Sube la barra hasta 6.`,
    };
  }
  if (expX < 2) {
    return {
      ok: false,
      message: `Ya extrajiste el 6, pero todos los términos tienen al menos x². Selecciona x² abajo.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: m.c.d.(12, 18, 6) = 6 y menor potencia x² → 6x²(2x² − 3x + 1).",
  };
}

export default function A38FactorComun() {
  const [state, setState] = useNotebookState("n4a-38", INITIAL, validate);
  const result = state.checked ? checkCommonFactor4(state.k, state.expX) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Deshacer la propiedad distributiva",
      beats: 3,
      tutor: {
        say: ["Sacar factor común es escribir una suma como producto de un monomio común por un paréntesis."],
        doubts: [
          {
            id: "comprobar",
            label: "¿Cómo compruebo que no me falta nada?",
            message: "Multiplica el factor sacado por cada término del paréntesis: debes recuperar el polinomio inicial.",
          },
        ],
      },
    },
    {
      title: "Cómo se encuentra el factor común",
      beats: 3,
      tutor: {
        say: ["Toma el m.c.d. de los coeficientes y la menor potencia de cada letra que aparezca en todos los términos."],
        doubts: [
          {
            id: "menor-potencia",
            label: "¿Por qué la menor potencia y no la mayor?",
            message: "Porque x⁴ no divide a 2x² sin dejar exponentes negativos; la menor potencia divide a todos los términos.",
          },
        ],
      },
    },
    {
      title: "El 1 que queda y cuándo no hay factor",
      beats: 3,
      tutor: {
        say: ["Cada término del polinomio original da un término dentro del paréntesis, aunque al dividir salga 1 o −1."],
        doubts: [
          {
            id: "desaparece",
            label: "¿Por qué en 2x⁶ + 4x³ − 2x queda −1 al final?",
            message: "Porque −2x : (2x) = −1, nunca 0. Si quitases ese término, al multiplicar ya no saldría −2x.",
          },
        ],
      },
    },
    {
      title: "Reto: factoriza 12x⁴ − 18x³ + 6x²",
      done: solved,
      tutor: {
        say: ["Ajusta la altura al m.c.d.(12, 18, 6) y elige la menor potencia de x común a los tres términos."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "m.c.d.(12, 18, 6) = 6 y el término de menor grado es +6x², así que sale 6x².",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-38"
      title="Sacar factor común"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar; proceso inverso">Deshacer la propiedad distributiva</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Si todos los términos de un polinomio son múltiplos de un mismo monomio, ese monomio sale fuera como <strong>factor común</strong>:
                    </p>
                    <Formula tex="6x^4 - 9x^3 + 12x^2 - 3x" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El monomio común es 3x. Al dividir cada término entre 3x:</p>
                    <Formula tex="= 3x\,(2x^3 - 3x^2 + 4x - 1)" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      Comprobación: 3x · 2x³ = 6x⁴, 3x · (−3x²) = −9x³, 3x · 4x = 12x² y 3x · (−1) = −3x.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuatro bloques con factor común 3x extraído">
                    <text x={44} y={40} fontSize={14} fill={C.curve}>
                      Cada término contiene el factor 3x:
                    </text>

                    {[
                      { x: 96, w: 84, term: "6x⁴", q: "2x³", col: C.curve },
                      { x: 180, w: 92, term: "−9x³", q: "−3x²", col: INK.red },
                      { x: 272, w: 84, term: "+12x²", q: "+4x", col: C.point },
                      { x: 356, w: 80, term: "−3x", q: "−1", col: INK.red },
                    ].map((box) => (
                      <g key={box.term}>
                        <rect x={box.x} y={84} width={box.w} height={96} fill={`${box.col}1a`} stroke={box.col} strokeWidth={1.8} />
                        <text x={box.x + box.w / 2} y={138} textAnchor="middle" fontSize={16} fontWeight={600} fill={box.col}>
                          {box.term}
                        </text>
                        {beat >= 1 && (
                          <text x={box.x + box.w / 2} y={74} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.tangent}>
                            {box.q}
                          </text>
                        )}
                      </g>
                    ))}

                    <text x={82} y={138} textAnchor="end" fontSize={19} fontWeight={700} fill={beat >= 1 ? C.tangent : C.muted}>
                      {beat >= 1 ? "3x" : "?"}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <path d="M96,196 V208 H436 V196" fill="none" stroke={C.tangent} strokeWidth={2} />
                        <text x={266} y={238} textAnchor="middle" fontSize={18} fontWeight={700} fill={C.tangent}>
                          {hsub("3x · (2x³ − 3x² + 4x − 1)")}
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <text x={240} y={282} textAnchor="middle" fontSize={14} fill={C.ink}>
                        Al multiplicar de nuevo se recuperan los cuatro términos iniciales ✓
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
              <PageHeading eyebrow="Explicar; m.c.d. y menor potencia">Cómo se encuentra el factor común</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      1. Calcula el <strong>m.c.d.</strong> de los coeficientes.
                      <br />
                      2. De cada letra, toma la <strong>menor potencia</strong> que aparezca en todos los términos.
                    </p>
                    <Formula tex="2x^4 - 2x^3 + 2x^2 = 2x^2(x^2 - x + 1)" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con coeficientes grandes se procede igual:</p>
                    <Formula tex="410x^5 - 620x^3 + 130x = 10x(41x^4 - 62x^2 + 13)" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      <span style={{ color: INK.red }}>{"2x⁴(1 − x + x²)"}</span> es incorrecto: la menor potencia es x², no x⁴.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Descomposición de 2x⁴ − 2x³ + 2x² destacando el factor común 2x²">
                    <text x={40} y={36} fontSize={13} fill={C.muted}>
                      {hsub("Fichas de cada término en 2x⁴ − 2x³ + 2x²:")}
                    </text>

                    {[
                      { label: "2x⁴", parts: ["2", "x", "x", "x", "x"], com: [true, true, true, false, false], y: 54 },
                      { label: "−2x³", parts: ["2", "x", "x", "x"], com: [true, true, true, false], y: 102 },
                      { label: "+2x²", parts: ["2", "x", "x"], com: [true, true, true], y: 150 },
                    ].map((row) => (
                      <g key={row.label}>
                        <text x={42} y={row.y + 23} fontSize={14} fontWeight={600} fill={C.ink}>
                          {row.label}
                        </text>
                        {row.parts.map((p, i) => {
                          const on = beat >= 1 ? row.com[i] : i === 0;
                          return (
                            <g key={i}>
                              <rect
                                x={108 + i * 54}
                                y={row.y}
                                width={44}
                                height={34}
                                rx={7}
                                fill={on ? `${C.tangent}28` : `${C.curve}14`}
                                stroke={on ? C.tangent : C.curve}
                                strokeWidth={on ? 2.2 : 1.3}
                              />
                              <text
                                x={130 + i * 54}
                                y={row.y + 22}
                                textAnchor="middle"
                                fontSize={15}
                                fontWeight={600}
                                fill={on ? C.tangent : C.curve}
                              >
                                {p}
                              </text>
                            </g>
                          );
                        })}
                      </g>
                    ))}

                    {beat >= 1 && (
                      <text x={240} y={214} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.tangent}>
                        {hsub("Común a los tres: 2 · x · x = 2x² → 2x²(x² − x + 1)")}
                      </text>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={48} y={234} width={384} height={54} rx={9} fill={`${INK.red}12`} stroke={INK.red} strokeWidth={1.6} />
                        <text x={240} y={257} textAnchor="middle" fontSize={13} fontWeight={600} fill={INK.red}>
                          {hsub("No se saca la mayor potencia (x⁴ no divide a 2x³ ni a 2x²).")}
                        </text>
                        <text x={240} y={276} textAnchor="middle" fontSize={13} fill={C.ink}>
                          {hsub("En 410x⁵ − 620x³ + 130x: m.c.d. = 10, menor potencia x¹ → 10x(...)")}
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
              <PageHeading eyebrow="Explicar; casos límite">El 1 que queda y cuándo no hay factor</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Si un término no tiene la letra y el m.c.d. de los coeficientes es 1, <strong>no hay factor común no trivial</strong>:
                    </p>
                    <Formula tex="x^2 + 3x + 5 \quad (\text{sin factor común})" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cuando un término coincide con el factor común (o su opuesto), dentro queda 1 (o −1):</p>
                    <Formula tex="2x^6 + 4x^3 - 2x = 2x(x^5 + 2x^2 - 1)" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      <span style={{ color: INK.red }}>{"2x³(x³ + 2 − x⁻²)"}</span> y <span style={{ color: INK.red }}>{"2x(x⁵ + 2x²)"}</span> son errores: nunca salen exponentes negativos ni desaparece un término.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comparación entre polinomio sin factor común y conservación del término −1">
                    <rect x={36} y={40} width={408} height={74} rx={10} fill="#f8fafc" stroke={C.curve} strokeWidth={1.6} />
                    <text x={240} y={66} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.curve}>
                      {hsub("x² + 3x + 5")}
                    </text>
                    <text x={240} y={92} textAnchor="middle" fontSize={13} fill={C.muted}>
                      m.c.d.(1, 3, 5) = 1 y el 5 no tiene x → no se puede factorizar así
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={36} y={136} width={408} height={74} rx={10} fill={`${C.tangent}18`} stroke={C.tangent} strokeWidth={1.8} />
                        <text x={240} y={162} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.tangent}>
                          {hsub("2x⁶ + 4x³ − 2x = 2x(x⁵ + 2x² − 1)")}
                        </text>
                        <text x={240} y={188} textAnchor="middle" fontSize={13} fill={C.ink}>
                          −2x : (2x) = −1; Cada término aporta su lugar en el paréntesis
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={36} y={230} width={408} height={62} rx={10} fill={`${INK.red}12`} stroke={INK.red} strokeWidth={1.6} />
                        <text x={240} y={256} textAnchor="middle" fontSize={14} fontWeight={600} fill={INK.red}>
                          {hsub("Evita 2x(x⁵ + 2x²) [se perdió el −1] o 2x³(x³ + 2 − x⁻²)")}
                        </text>
                        <text x={240} y={277} textAnchor="middle" fontSize={13} fill={C.muted}>
                          {hsub("Además, 2(x⁶ + 2x³ − x) está incompleto: falta sacar la x común")}
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const dividesAll = 12 % state.k === 0 && 18 % state.k === 0 && 6 % state.k === 0 && state.expX <= 2;
        const hPx = state.k * STEP_H;
        const topY = yFromK(state.k);
        const col = solved ? C.tangent : dividesAll ? C.curve : INK.red;
        const factorTxt = fmtMono(state.k, state.expX);

        const q1 = 12 % state.k === 0 && state.expX <= 2 ? fmtMono(12 / state.k, 4 - state.expX) : "?";
        const q2 = 18 % state.k === 0 && state.expX <= 2 ? fmtMono(-18 / state.k, 3 - state.expX) : "?";
        const q3 = 6 % state.k === 0 && state.expX <= 2 ? fmtMono(6 / state.k, 2 - state.expX) : "?";

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">
              Factoriza 12x⁴ − 18x³ + 6x²
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Extrae el <strong>mayor factor común</strong> de <strong>12x⁴ − 18x³ + 6x²</strong>: arrastra el factor numérico en la escala vertical y elige la potencia común de <strong>x</strong>.
                </p>
                <Note tone="blue">
                  Factor elegido: <strong>{factorTxt}</strong> ·{" "}
                  {dividesAll ? `${factorTxt}(${q1} ${q2} + ${q3})` : "no divide exactamente a los tres términos"}
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg
                  className="nb-graph"
                  viewBox="0 0 480 320"
                  role="group"
                  aria-label="Reto: rectángulos de 12x⁴ − 18x³ + 6x² con factor común ajustable"
                >
                  <g pointerEvents="none">
                    <line x1={68} y1={yFromK(MAX_K)} x2={68} y2={BASE_Y} stroke={C.ink} strokeOpacity={0.3} strokeWidth={2} />
                    {[1, 3, 6, 9, 12].map((tick) => (
                      <g key={tick}>
                        <line x1={62} y1={yFromK(tick)} x2={74} y2={yFromK(tick)} stroke={C.muted} strokeWidth={1.3} />
                        <text x={54} y={yFromK(tick) + 4} textAnchor="end" fontSize={12} fill={C.muted}>
                          {tick}
                        </text>
                      </g>
                    ))}
                  </g>

                  {[
                    { x: 102, w: 112, term: "12x⁴", rem: q1 },
                    { x: 214, w: 122, term: "−18x³", rem: q2 },
                    { x: 336, w: 98, term: "+6x²", rem: q3.startsWith("−") ? q3 : `+ ${q3}` },
                  ].map((box) => (
                    <g key={box.term} pointerEvents="none">
                      <rect
                        x={box.x}
                        y={topY}
                        width={box.w}
                        height={hPx}
                        fill={`${col}1c`}
                        stroke={col}
                        strokeWidth={2}
                        strokeDasharray={dividesAll ? undefined : "5 3"}
                      />
                      <text x={box.x + box.w / 2} y={topY - 10} textAnchor="middle" fontSize={15} fontWeight={600} fill={col}>
                        {box.rem}
                      </text>
                      {hPx >= 24 && (
                        <text x={box.x + box.w / 2} y={topY + hPx / 2 + 5} textAnchor="middle" fontSize={14} fill={C.ink}>
                          {box.term}
                        </text>
                      )}
                    </g>
                  ))}

                  <DraggablePoint
                    x={68}
                    y={topY}
                    label="Factor numérico común"
                    color={solved ? C.tangent : C.point}
                    step={STEP_H}
                    onMove={(_, py) => {
                      const nextK = Math.max(MIN_K, Math.min(MAX_K, Math.round((BASE_Y - py) / STEP_H)));
                      setState((s) => ({ ...s, k: nextK, checked: false }));
                    }}
                  />

                  <text x={44} y={288} fontSize={13} fill={C.muted} pointerEvents="none">
                    Potencia de x:
                  </text>
                  <g data-notebook-interactive="true">
                    {[
                      { exp: 0, label: "sin x", x: 146 },
                      { exp: 1, label: "x", x: 216 },
                      { exp: 2, label: "x²", x: 270 },
                      { exp: 3, label: "x³", x: 324 },
                    ].map((opt) => {
                      const active = state.expX === opt.exp;
                      const optCol = active ? (solved ? C.tangent : C.curve) : C.muted;
                      const w = opt.exp === 0 ? 58 : 44;
                      return (
                        <g
                          key={`x-${opt.exp}`}
                          role="button"
                          tabIndex={0}
                          aria-label={`Extraer ${opt.label}`}
                          aria-pressed={active}
                          style={{ cursor: "pointer" }}
                          onClick={() => setState((s) => ({ ...s, expX: opt.exp, checked: false }))}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              setState((s) => ({ ...s, expX: opt.exp, checked: false }));
                            }
                          }}
                        >
                          <rect
                            x={opt.x}
                            y={268}
                            width={w}
                            height={30}
                            rx={6}
                            fill={active ? `${optCol}22` : "#ffffff"}
                            stroke={optCol}
                            strokeWidth={active ? 2 : 1.3}
                          />
                          <text
                            x={opt.x + w / 2}
                            y={288}
                            textAnchor="middle"
                            fontSize={13}
                            fontWeight={active ? 700 : 500}
                            fill={optCol}
                            pointerEvents="none"
                          >
                            {opt.label}
                          </text>
                        </g>
                      );
                    })}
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

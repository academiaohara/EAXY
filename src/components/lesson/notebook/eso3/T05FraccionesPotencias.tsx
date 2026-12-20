"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { fr, show } from "../eso2/frac";

import { hsub } from "../svg-sub";
/**
 * Reto: situar en [−1, 1] dividido en dieciseisavos (enteros en [-16, 16]):
 * A = (−3/4)² = +9/16 (a = 9)
 * B = (−1/2)⁵ : (−1/2)² = (−1/2)³ = −1/8 = −2/16 (b = −2)
 */
const MIN_S = -16;
const MAX_S = 16;
const LEFT = 54;
const RIGHT = 446;
const xS = (s: number) => LEFT + ((s - MIN_S) / (MAX_S - MIN_S)) * (RIGHT - LEFT);
const STEP_PX = (RIGHT - LEFT) / (MAX_S - MIN_S);

type State = { a: number; b: number; checked: boolean };
const INITIAL: State = { a: -9, b: 4, checked: false };
const clampS = (v: unknown, fb: number) => Math.round(num(v, fb, MIN_S, MAX_S));
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    a: clampS(s.a, INITIAL.a),
    b: clampS(s.b, INITIAL.b),
    checked: s.checked === true,
  };
};

/** Comprueba A = (−3/4)² = 9/16 y B = (−1/2)⁵ : (−1/2)² = −1/8 (= −2/16). */
export function checkPowersLine(a: number, b: number) {
  if (a < 0) {
    return {
      ok: false,
      message: `En A = (−3/4)² marcas ${show(fr(a, 16))}. El exponente es par: la potencia es positiva.`,
    };
  }
  if (a !== 9) {
    return {
      ok: false,
      message: `En A marcas ${show(fr(a, 16))}. Eleva arriba y abajo: (−3)² / 4² = 9/16.`,
    };
  }
  if (b > 0) {
    return {
      ok: false,
      message: `En B = (−1/2)⁵ : (−1/2)² = (−1/2)³ marcas ${show(fr(b, 16))}. Con exponente impar (3) el resultado es negativo.`,
    };
  }
  if (b !== -2) {
    return {
      ok: false,
      message: `En B marcas ${show(fr(b, 16))}. Resta exponentes: (−1/2)³ = −1/8 = −2/16.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: (−3/4)² = 9/16 y (−1/2)⁵ : (−1/2)² = (−1/2)³ = −1/8.",
  };
}

export default function T05FraccionesPotencias() {
  const [state, setState] = useNotebookState("n3e-05", INITIAL, validate);
  const result = state.checked ? checkPowersLine(state.a, state.b) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Potencia de una fracción y signo",
      beats: 3,
      tutor: {
        say: ["Se elevan numerador y denominador al exponente. Con base negativa, exponente par da positivo e impar mantiene el signo menos."],
        doubts: [
          {
            id: "signo",
            label: "¿Por qué (−3/4)² es positivo?",
            message: "Porque (−3/4) · (−3/4) multiplica dos negativos, que da +9/16.",
          },
        ],
      },
    },
    {
      title: "Potencia de producto y cociente",
      beats: 2,
      tutor: {
        say: ["La potencia se reparte en productos y cocientes, nunca en sumas ni restas."],
        doubts: [
          {
            id: "suma",
            label: "¿Por qué (3 + 4)² no es 3² + 4²?",
            message: "En el cuadrado de lado 3 + 4 faltan los dos rectángulos de 3 × 4 (área 24).",
          },
        ],
      },
    },
    {
      title: "Potencias de la misma base",
      beats: 3,
      tutor: {
        say: ["Producto: se suman exponentes; cociente: se restan; potencia de potencia: se multiplican."],
        doubts: [
          {
            id: "potpot",
            label: "¿Por qué se multiplican en ((1/2)²)³?",
            message: "Son 3 grupos de 2 factores cada uno: 2 · 3 = 6 factores en total.",
          },
        ],
      },
    },
    {
      title: "Reto: potencias en la recta",
      done: solved,
      tutor: {
        say: ["Calcula A = (−3/4)² y reduce B = (−1/2)⁵ : (−1/2)² antes de situarlos en la recta."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "A = 9/16. En B, resta exponentes: 5 − 2 = 3, y (−1/2)³ = −1/8 = −2/16.",
          },
        ],
      },
    },
  ];

  const tracks = [
    { key: "a" as const, val: state.a, label: "A = (−3/4)²", color: C.curve, y: 104 },
    { key: "b" as const, val: state.b, label: "B = (−1/2)⁵ : (−1/2)²", color: INK.red, y: 184 },
  ];

  return (
    <Notebook
      lessonId="n3e-05"
      title="Fracciones con potencias"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const s = 180;
          const x0 = 150;
          const y0 = 28;
          const nx = (v: number) => 60 + ((v + 1) / 2) * 360;
          return (
            <>
              <PageHeading eyebrow="Explicar; numerador, denominador y signo">Potencia de una fracción</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Para elevar una fracción a una potencia, se elevan el numerador y el denominador.</p>
                  <Formula tex="\left(\dfrac{a}{b}\right)^n = \dfrac{a^n}{b^n} \qquad \left(\dfrac{2}{3}\right)^2 = \dfrac{4}{9}" />
                  <Reveal at={1} beat={beat}>
                    <p>Con base negativa y exponente <strong>par</strong>, el resultado es positivo:</p>
                    <Formula tex="\left(-\dfrac{3}{4}\right)^2 = +\dfrac{9}{16}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Con exponente <strong>impar</strong>, conserva el signo negativo:</p>
                    <Formula tex="\left(-\dfrac{1}{2}\right)^3 = -\dfrac{1}{8}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuadrado de dos tercios y signo de potencias pares e impares en la recta">
                    <rect x={x0} y={y0 + s / 3} width={(2 * s) / 3} height={(2 * s) / 3} fill={`${C.curve}4a`} />
                    {[1, 2].map((i) => (
                      <g key={i}>
                        <line x1={x0 + (i * s) / 3} y1={y0} x2={x0 + (i * s) / 3} y2={y0 + s} stroke={C.ink} strokeOpacity={0.45} />
                        <line x1={x0} y1={y0 + (i * s) / 3} x2={x0 + s} y2={y0 + (i * s) / 3} stroke={C.ink} strokeOpacity={0.45} />
                      </g>
                    ))}
                    <rect x={x0} y={y0} width={s} height={s} fill="none" stroke={C.ink} strokeWidth={2} />
                    <text x={x0 + s + 14} y={y0 + s / 2} fontSize={14} fontWeight={600} fill={C.curve}>
                      {hsub("(2/3)² = 4/9")}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <line x1={48} y1={262} x2={432} y2={262} stroke={C.ink} strokeWidth={1.8} />
                        {[-1, 0, 1].map((v) => (
                          <g key={v}>
                            <line x1={nx(v)} y1={256} x2={nx(v)} y2={268} stroke={C.ink} strokeWidth={1.5} />
                            <text x={nx(v)} y={288} textAnchor="middle" fontSize={13} fill={C.muted}>
                              {v < 0 ? `−${Math.abs(v)}` : v}
                            </text>
                          </g>
                        ))}
                        <circle cx={nx(9 / 16)} cy={262} r={5.5} fill={C.tangent} />
                        <text x={nx(9 / 16)} y={244} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.tangent}>
                          {hsub("(−3/4)² = +9/16")}
                        </text>
                        {beat >= 2 && (
                          <g>
                            <circle cx={nx(-1 / 8)} cy={262} r={5.5} fill={INK.red} />
                            <text x={nx(-1 / 8) - 8} y={244} textAnchor="end" fontSize={13} fontWeight={600} fill={INK.red}>
                              {hsub("(−1/2)³ = −1/8")}
                            </text>
                          </g>
                        )}
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          const u = 30;
          const x0 = 135;
          const y0 = 36;
          return (
            <>
              <PageHeading eyebrow="Explicar; solo con productos y cocientes">Potencia de producto y cociente</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>La potencia se reparte entre factores de un producto o términos de un cociente:</p>
                  <Formula tex="(a \cdot b)^n = a^n \cdot b^n \qquad (a : b)^n = a^n : b^n" />
                  <Formula tex="(2 \cdot 5)^3 = 2^3 \cdot 5^3 = 1\,000" />
                  <Reveal at={1} beat={beat}>
                    <Note tone="red">
                      No se reparte en una suma ni en una resta: <strong>(3 + 4)² = 49</strong>, pero{" "}
                      <strong>3² + 4² = 25</strong>. Faltan dos rectángulos de 3 · 4.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuadrado de 3 más 4 mostrando que falta 2 por 3 por 4 respecto a 3 al cuadrado más 4 al cuadrado">
                    <rect x={x0} y={y0} width={3 * u} height={3 * u} fill={`${C.curve}44`} stroke={C.curve} strokeWidth={1.8} />
                    <text x={x0 + 1.5 * u} y={y0 + 1.5 * u + 5} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.curve}>
                      {hsub("3² = 9")}
                    </text>

                    <rect x={x0 + 3 * u} y={y0 + 3 * u} width={4 * u} height={4 * u} fill={`${C.tangent}44`} stroke={C.tangent} strokeWidth={1.8} />
                    <text x={x0 + 5 * u} y={y0 + 5 * u + 5} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.tangent}>
                      {hsub("4² = 16")}
                    </text>

                    <rect
                      x={x0 + 3 * u}
                      y={y0}
                      width={4 * u}
                      height={3 * u}
                      fill={beat >= 1 ? `${INK.red}44` : "#fffef7"}
                      stroke={beat >= 1 ? INK.red : C.muted}
                      strokeDasharray={beat >= 1 ? undefined : "4 3"}
                      strokeWidth={1.6}
                    />
                    <rect
                      x={x0}
                      y={y0 + 3 * u}
                      width={3 * u}
                      height={4 * u}
                      fill={beat >= 1 ? `${INK.red}44` : "#fffef7"}
                      stroke={beat >= 1 ? INK.red : C.muted}
                      strokeDasharray={beat >= 1 ? undefined : "4 3"}
                      strokeWidth={1.6}
                    />
                    {beat >= 1 && (
                      <>
                        <text x={x0 + 5 * u} y={y0 + 1.5 * u + 5} textAnchor="middle" fontSize={14} fontWeight={600} fill={INK.red}>
                          3 · 4 = 12
                        </text>
                        <text x={x0 + 1.5 * u} y={y0 + 5 * u + 5} textAnchor="middle" fontSize={14} fontWeight={600} fill={INK.red}>
                          3 · 4 = 12
                        </text>
                        <text x={240} y={282} textAnchor="middle" fontSize={15} fontWeight={600} fill={INK.red}>
                          {hsub("(3 + 4)² = 9 + 16 + 24 = 49 ≠ 25")}
                        </text>
                      </>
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
              <PageHeading eyebrow="Explicar; suma, resta y producto de exponentes">Potencias de la misma base</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Al multiplicar potencias de la misma base se <strong>suman</strong> exponentes:</p>
                  <Formula tex="\left(\dfrac{2}{3}\right)^3 \cdot \left(\dfrac{2}{3}\right)^2 = \left(\dfrac{2}{3}\right)^5 = \dfrac{32}{243}" />
                  <Reveal at={1} beat={beat}>
                    <p>Al dividir se <strong>restan</strong> exponentes:</p>
                    <Formula tex="a^9 : a^6 = a^{9-6} = a^3" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>En potencia de potencia se <strong>multiplican</strong>:</p>
                    <Formula tex="\left[\left(\dfrac{1}{2}\right)^2\right]^3 = \left(\dfrac{1}{2}\right)^6 = \dfrac{1}{64}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reglas de exponentes con la misma base mediante fichas de factores">
                    <text x={44} y={44} fontSize={14} fontWeight={600} fill={C.curve}>
                      Producto: 3 factores + 2 factores = 5 factores
                    </text>
                    {[0, 1, 2, 3, 4].map((i) => (
                      <g key={`p${i}`}>
                        <rect
                          x={44 + i * 74}
                          y={56}
                          width={64}
                          height={30}
                          rx={6}
                          fill={`${i < 3 ? C.curve : C.secant}28`}
                          stroke={i < 3 ? C.curve : C.secant}
                          strokeWidth={1.6}
                        />
                        <text x={76 + i * 74} y={76} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink}>
                          2/3
                        </text>
                      </g>
                    ))}

                    {beat >= 1 && (
                      <g>
                        <text x={44} y={132} fontSize={14} fontWeight={600} fill={C.tangent}>
                          {hsub("Cociente a⁹ : a⁶ → se tachan 6, quedan 3")}
                        </text>
                        {Array.from({ length: 9 }, (_, i) => {
                          const gone = i < 6;
                          return (
                            <g key={`c${i}`} opacity={gone ? 0.25 : 1}>
                              <circle cx={60 + i * 42} cy={162} r={14} fill={`${C.tangent}24`} stroke={C.tangent} strokeWidth={1.5} />
                              <text x={60 + i * 42} y={167} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.ink}>
                                a
                              </text>
                              {gone && <line x1={48 + i * 42} y1={174} x2={72 + i * 42} y2={150} stroke={INK.red} strokeWidth={1.8} />}
                            </g>
                          );
                        })}
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <text x={44} y={222} fontSize={14} fontWeight={600} fill={C.point}>
                          Potencia de potencia: 3 grupos de 2 → 6 factores
                        </text>
                        {[0, 1, 2].map((g) => (
                          <g key={`g${g}`}>
                            <rect
                              x={44 + g * 136}
                              y={236}
                              width={122}
                              height={42}
                              rx={8}
                              fill={`${C.point}14`}
                              stroke={C.point}
                              strokeDasharray="4 3"
                            />
                            {[0, 1].map((k) => (
                              <text key={k} x={74 + g * 136 + k * 60} y={262} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.point}>
                                1/2
                              </text>
                            ))}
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

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Potencias en la recta</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Calcula y arrastra cada punto hasta su valor exacto en la recta:{" "}
                  <strong>A = (−3/4)²</strong> y <strong>B = (−1/2)⁵ : (−1/2)²</strong>.
                </p>
                <Note tone="blue">Cada marca fina equivale a 1/16. Simplifica B restando exponentes antes de calcular.</Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: situar (−3/4)² y (−1/2)⁵ : (−1/2)² en la recta en dieciseisavos">
                  <g pointerEvents="none">
                    <line x1={LEFT - 14} y1={256} x2={RIGHT + 14} y2={256} stroke={C.ink} strokeWidth={1.8} />
                    <path d={`M${RIGHT + 14},256 l-8,-4 v8 z`} fill={C.ink} />
                    {Array.from({ length: MAX_S - MIN_S + 1 }, (_, i) => {
                      const s = MIN_S + i;
                      const major = s % 8 === 0;
                      const px = xS(s);
                      return (
                        <g key={s}>
                          <line x1={px} y1={72} x2={px} y2={256} stroke="#dbe2f0" strokeWidth={major ? 1.4 : 0.7} />
                          <line x1={px} y1={256 - (major ? 8 : 4)} x2={px} y2={256 + (major ? 8 : 4)} stroke={C.ink} strokeWidth={major ? 1.6 : 1} />
                        </g>
                      );
                    })}
                    {[
                      { s: -16, text: "−1" },
                      { s: -8, text: "−1/2" },
                      { s: 0, text: "0" },
                      { s: 8, text: "1/2" },
                      { s: 16, text: "1" },
                    ].map((m) => (
                      <text key={m.s} x={xS(m.s)} y={286} textAnchor="middle" fontSize={13} fill={C.muted}>
                        {m.text}
                      </text>
                    ))}
                  </g>

                  {tracks.map((tr) => {
                    const px = xS(tr.val);
                    const color = solved ? C.tangent : tr.color;
                    const posText = tr.val === 0 ? "0" : `${tr.val < 0 ? "−" : ""}${Math.abs(tr.val)}/16`;
                    return (
                      <g key={tr.key}>
                        <line x1={LEFT} y1={tr.y} x2={RIGHT} y2={tr.y} stroke={C.ink} strokeOpacity={0.18} strokeWidth={2} pointerEvents="none" />
                        <line x1={px} y1={tr.y} x2={px} y2={256} stroke={color} strokeDasharray="4 4" strokeWidth={1.4} pointerEvents="none" />
                        <circle cx={px} cy={256} r={3.5} fill={color} pointerEvents="none" />
                        <text x={LEFT} y={tr.y - 18} fontSize={13} fontWeight={600} fill={color} pointerEvents="none">
                          {tr.label}
                        </text>
                        <text x={px} y={tr.y - 18} textAnchor="middle" fontSize={13} fontWeight={600} fill={color} pointerEvents="none">
                          {posText}
                        </text>
                        <DraggablePoint
                          x={px}
                          y={tr.y}
                          label={tr.label}
                          color={color}
                          step={STEP_PX}
                          onMove={(mx) => {
                            const next = clampS(MIN_S + ((mx - LEFT) / (RIGHT - LEFT)) * (MAX_S - MIN_S), tr.val);
                            setState((s) => ({ ...s, [tr.key]: next, checked: false }));
                          }}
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

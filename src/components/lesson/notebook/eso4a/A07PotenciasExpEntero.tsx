"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, curvedArrow } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { natTex } from "../naturales-1eso/shared";
import { fr, show } from "../eso2/frac";

import { hsub } from "../svg-sub";
/**
 * Reto: situar en [−1, 1] dividido en dieciseisavos (enteros en [-16, 16]):
 * A = (−2)⁻³ = −1/8 = −2/16 (a = −2)
 * B = (4/3)⁻² = (3/4)² = 9/16 (b = 9)
 * C = 4⁻² · 2³ = 2⁻⁴ · 2³ = 2⁻¹ = 1/2 = 8/16 (c = 8)
 */
const MIN_S = -16;
const MAX_S = 16;
const LEFT = 54;
const RIGHT = 446;
const xS = (s: number) => LEFT + ((s - MIN_S) / (MAX_S - MIN_S)) * (RIGHT - LEFT);
const STEP_PX = (RIGHT - LEFT) / (MAX_S - MIN_S);

type State = { a: number; b: number; c: number; checked: boolean };
const INITIAL: State = { a: 4, b: -6, c: -4, checked: false };
const clampS = (v: unknown, fb: number) => Math.round(num(v, fb, MIN_S, MAX_S));
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    a: clampS(s.a, INITIAL.a),
    b: clampS(s.b, INITIAL.b),
    c: clampS(s.c, INITIAL.c),
    checked: s.checked === true,
  };
};

/** Comprueba A = (−2)⁻³ = −1/8, B = (4/3)⁻² = 9/16 y C = 4⁻² · 2³ = 1/2. */
export function checkPotenciasRecta(a: number, b: number, c: number) {
  if (a > 0) {
    return {
      ok: false,
      message: `En A = (−2)⁻³ marcas ${show(fr(a, 16))}. La base es negativa y el exponente (−3) impar: el resultado es negativo (−1/8).`,
    };
  }
  if (a !== -2) {
    return {
      ok: false,
      message: `En A = (−2)⁻³ marcas ${show(fr(a, 16))}. Invierte: 1 / (−2)³ = −1/8 = −2/16.`,
    };
  }
  if (b < 0) {
    return {
      ok: false,
      message: `En B = (4/3)⁻² marcas ${show(fr(b, 16))}. El exponente negativo invierte la fracción, no la hace negativa: (3/4)² = 9/16.`,
    };
  }
  if (b !== 9) {
    return {
      ok: false,
      message: `En B = (4/3)⁻² marcas ${show(fr(b, 16))}. Da la vuelta a la base: (3/4)² = 9/16.`,
    };
  }
  if (c !== 8) {
    return {
      ok: false,
      message: `En C = 4⁻² · 2³ marcas ${show(fr(c, 16))}. Pasa a base 2: 4⁻² = 2⁻⁴, y 2⁻⁴ · 2³ = 2⁻¹ = 1/2 = 8/16.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: (−2)⁻³ = −1/8, (4/3)⁻² = 9/16 y 4⁻² · 2³ = 2⁻¹ = 1/2.",
  };
}

export default function A07PotenciasExpEntero() {
  const [state, setState] = useNotebookState("n4a-07", INITIAL, validate);
  const result = state.checked ? checkPotenciasRecta(state.a, state.b, state.c) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Exponente cero y negativo",
      beats: 3,
      tutor: {
        say: ["Al bajar el exponente en 1 dividimos entre la base: así nacen a⁰ = 1 y a⁻ⁿ = 1/aⁿ para a ≠ 0."],
        doubts: [
          {
            id: "base-cero",
            label: "¿Por qué se excluye a = 0?",
            message: "Porque 0⁻ⁿ sería 1/0ⁿ, es decir, dividir entre 0, y 0⁰ tampoco está definido.",
          },
        ],
      },
    },
    {
      title: "Fracciones con exponente negativo",
      beats: 3,
      tutor: {
        say: ["Una fracción elevada a −n se invierte y pasa a exponente +n."],
        doubts: [
          {
            id: "neg-frac",
            label: "¿Qué pasa con (−1/2)⁻³?",
            message: "Se invierte manteniendo el signo de la base: (−2)³ = −8.",
          },
        ],
      },
    },
    {
      title: "Propiedades y potencias de 10",
      beats: 3,
      tutor: {
        say: ["Todas las leyes de producto, cociente y potencia de potencia valen igual para exponentes negativos y cero."],
        doubts: [
          {
            id: "milesima",
            label: "¿Cómo se escribe una millonésima?",
            message: "0,000001 = 1 / 1 000 000 = 10⁻⁶.",
          },
        ],
      },
    },
    {
      title: "Reto: potencias en la recta",
      done: solved,
      tutor: {
        say: ["Calcula A = (−2)⁻³, B = (4/3)⁻² y C = 4⁻² · 2³ y sitúalos en la recta en dieciseisavos."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "A = −1/8 = −2/16, B = (3/4)² = 9/16 y C = 2⁻⁴ · 2³ = 2⁻¹ = 8/16.",
          },
        ],
      },
    },
  ];

  const tracks = [
    { key: "a" as const, val: state.a, label: "A = (−2)⁻³", color: INK.red, y: 84 },
    { key: "b" as const, val: state.b, label: "B = (4/3)⁻²", color: C.point, y: 146 },
    { key: "c" as const, val: state.c, label: "C = 4⁻² · 2³", color: C.curve, y: 208 },
  ];

  return (
    <Notebook
      lessonId="n4a-07"
      title="Potencias de exponente entero"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const nx = (v: number) => 60 + ((v + 1) / 2) * 360;
          return (
            <>
              <PageHeading eyebrow="Explicar; bajar el exponente">Exponente cero y negativo</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Al bajar el exponente una unidad dividimos entre la base (a ≠ 0):</p>
                  <Formula tex={`a^0 = 1 \\qquad a^{-n} = \\dfrac{1}{a^n} \\qquad 10^{-4} = \\dfrac{1}{${natTex(10000)}} = 0{,}0001`} />
                  <Reveal at={1} beat={beat}>
                    <p>Con base negativa, el signo depende de si el exponente es par o impar:</p>
                    <Formula tex="(-2)^{-3} = \dfrac{1}{(-2)^3} = -\dfrac{1}{8}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      El exponente negativo <strong>no</strong> vuelve negativo el número: <strong>2⁻³ = 1/8</strong>, nunca −8.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Escalera de potencias de 10 y comparación de 2⁻³ con (−2)⁻³">
                    {[
                      { e: "10¹", val: "10", x: 74, col: C.curve },
                      { e: "10⁰", val: "1", x: 184, col: C.tangent },
                      { e: "10⁻¹", val: "0,1", x: 294, col: C.point },
                      { e: "10⁻²", val: "0,01", x: 404, col: C.secant },
                    ].map((it, i) => (
                      <g key={it.e}>
                        <rect x={it.x - 36} y={40} width={72} height={54} rx={8} fill={`${it.col}1a`} stroke={it.col} strokeWidth={1.6} />
                        <text x={it.x} y={64} textAnchor="middle" fontSize={15} fontWeight={600} fill={it.col}>{it.e}</text>
                        <text x={it.x} y={84} textAnchor="middle" fontSize={13} fill={C.ink}>{it.val}</text>
                        {i < 3 && (
                          <text x={it.x + 55} y={71} textAnchor="middle" fontSize={12} fill={C.muted}>:10</text>
                        )}
                      </g>
                    ))}

                    {beat >= 1 && (
                      <g>
                        <line x1={48} y1={226} x2={432} y2={226} stroke={C.ink} strokeWidth={1.8} />
                        {[-1, 0, 1].map((v) => (
                          <g key={v}>
                            <line x1={nx(v)} y1={220} x2={nx(v)} y2={232} stroke={C.ink} strokeWidth={1.5} />
                            <text x={nx(v)} y={252} textAnchor="middle" fontSize={13} fill={C.muted}>
                              {v < 0 ? `−${Math.abs(v)}` : v}
                            </text>
                          </g>
                        ))}
                        <circle cx={nx(-1 / 8)} cy={226} r={5.5} fill={INK.red} />
                        <text x={nx(-1 / 8) - 8} y={206} textAnchor="end" fontSize={13} fontWeight={600} fill={INK.red}>
                          {hsub("(−2)⁻³ = −1/8")}
                        </text>
                        <circle cx={nx(1 / 8)} cy={226} r={5.5} fill={C.tangent} />
                        <text x={nx(1 / 8) + 8} y={206} textAnchor="start" fontSize={13} fontWeight={600} fill={C.tangent}>
                          {hsub("2⁻³ = +1/8")}
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <text x={240} y={288} textAnchor="middle" fontSize={14} fontWeight={600} fill={INK.red}>
                        {hsub("Error frecuente: 2⁻³ ≠ −8 (es positivo e inferior a 1)")}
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
              <PageHeading eyebrow="Explicar; invertir la base">Fracciones con exponente negativo</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Al elevar una fracción a un exponente negativo, se le da la vuelta y el exponente pasa a positivo:</p>
                  <Formula tex="\left(\dfrac{a}{b}\right)^{-n} = \left(\dfrac{b}{a}\right)^n \qquad \left(\dfrac{2}{3}\right)^{-2} = \left(\dfrac{3}{2}\right)^2 = \dfrac{9}{4}" />
                  <Reveal at={1} beat={beat}>
                    <p>Si la fracción es negativa, conserva su signo al invertirse:</p>
                    <Formula tex="\left(-\dfrac{1}{2}\right)^{-3} = (-2)^3 = -8" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">
                      Garrafa de 5/2 L repartida en 25 vasos: 5/2 : 25 = 1/10 = <strong>10⁻¹</strong> litros por vaso.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Inversión de (2/3)⁻² a (3/2)² y ejemplo (−1/2)⁻³ = −8">
                    <text x={144} y={84} textAnchor="middle" fontSize={28} fill={C.ink}>{hsub("(2/3)⁻²")}</text>
                    <text x={240} y={84} textAnchor="middle" fontSize={26} fill={C.ink}>=</text>
                    <text x={336} y={84} textAnchor="middle" fontSize={28} fontWeight={600} fill={C.curve}>{hsub("(3/2)²")}</text>
                    {(() => {
                      const { arc, head } = curvedArrow(196, 52, 240, 26, 284, 52, { size: 9 });
                      return (
                        <>
                          <path d={arc} fill="none" stroke={C.curve} strokeWidth={2} />
                          <path d={head} fill={C.curve} />
                        </>
                      );
                    })()}
                    <text x={240} y={132} textAnchor="middle" fontSize={18} fontWeight={600} fill={C.tangent}>
                      {hsub("= 3² / 2² = 9/4 (= 2,25)")}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={44} y={162} width={392} height={66} rx={8} fill={`${INK.red}10`} stroke={INK.red} strokeWidth={1.5} />
                        <text x={240} y={190} textAnchor="middle" fontSize={16} fontWeight={600} fill={INK.red}>
                          {hsub("(−1/2)⁻³ = (−2/1)³ = (−2)³ = −8")}
                        </text>
                        <text x={240} y={214} textAnchor="middle" fontSize={13} fill={C.ink}>
                          Se invierte la fracción y se mantiene el signo negativo de la base
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <text x={240} y={270} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.point}>
                        {hsub("(5/2) : 25 = 5/50 = 1/10 = 10⁻¹ L por vaso")}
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
              <PageHeading eyebrow="Ejemplo desarrollado; misma base y base 10">Propiedades y potencias de 10</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Las reglas de las potencias valen para cualquier exponente entero:</p>
                  <Formula tex="a^m \cdot a^n = a^{m+n} \qquad \dfrac{a^m}{a^n} = a^{m-n} \qquad (a^m)^n = a^{m\cdot n}" />
                  <Reveal at={1} beat={beat}>
                    <p>Al restar un exponente negativo, cambia a suma; con bases distintas, factorizamos primero:</p>
                    <Formula tex="\dfrac{3^{-2}}{3^{-5}} = 3^{-2-(-5)} = 3^3 = 27 \qquad 4^{-2} \cdot 2^3 = 2^{-4} \cdot 2^3 = 2^{-1}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      Números muy pequeños: una millonésima = <strong>10⁻⁶</strong>, y <strong>0,000042 = 4,2 · 10⁻⁵</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Recta de exponentes y unificación de base en 4⁻² por 2³">
                    <line x1={40} y1={116} x2={440} y2={116} stroke={C.ink} strokeWidth={1.6} />
                    {[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4].map((e) => {
                      const cx = 64 + (e + 5) * 39;
                      return (
                        <g key={e}>
                          <line x1={cx} y1={110} x2={cx} y2={122} stroke={C.ink} />
                          <text x={cx} y={140} textAnchor="middle" fontSize={12} fill={C.muted}>
                            {e < 0 ? `−${-e}` : e}
                          </text>
                        </g>
                      );
                    })}
                    <path d="M181,108 Q278,48 376,108" fill="none" stroke={C.curve} strokeWidth={2.2} />
                    <text x={278} y={62} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.curve}>
                      {hsub("3⁻² : 3⁻⁵ → −2 − (−5) = +3 → 3³ = 27")}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={44} y={166} width={392} height={60} rx={8} fill={`${C.tangent}14`} stroke={C.tangent} strokeWidth={1.5} />
                        <text x={240} y={193} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.tangent}>
                          {hsub("4⁻² · 2³ = (2²)⁻² · 2³ = 2⁻⁴ · 2³ = 2⁻¹ = 1/2")}
                        </text>
                        <text x={240} y={214} textAnchor="middle" fontSize={13} fill={C.ink}>
                          Reduce 4 a base 2 antes de sumar exponentes
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <text x={240} y={268} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.point}>
                        {hsub("0,000042 = 4,2 · 10⁻⁵ · 1 millonésima = 10⁻⁶")}
                      </text>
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
                  Calcula cada potencia y arrastra su punto hasta la posición exacta en la recta:{" "}
                  <strong>A = (−2)⁻³</strong>, <strong>B = (4/3)⁻²</strong> y <strong>C = 4⁻² · 2³</strong>.
                </p>
                <Note tone="blue">Cada marca fina equivale a 1/16. Recuerda qué hace el exponente negativo con el signo y con la base.</Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: situar (−2)⁻³, (4/3)⁻² y 4⁻²; 2³ en dieciseisavos">
                  <g pointerEvents="none">
                    <line x1={LEFT - 14} y1={262} x2={RIGHT + 14} y2={262} stroke={C.ink} strokeWidth={1.8} />
                    <path d={`M${RIGHT + 14},262 l-8,-4 v8 z`} fill={C.ink} />
                    {Array.from({ length: MAX_S - MIN_S + 1 }, (_, i) => {
                      const s = MIN_S + i;
                      const major = s % 8 === 0;
                      const px = xS(s);
                      return (
                        <g key={s}>
                          <line x1={px} y1={56} x2={px} y2={262} stroke="#dbe2f0" strokeWidth={major ? 1.4 : 0.7} />
                          <line x1={px} y1={262 - (major ? 8 : 4)} x2={px} y2={262 + (major ? 8 : 4)} stroke={C.ink} strokeWidth={major ? 1.6 : 1} />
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
                      <text key={m.s} x={xS(m.s)} y={288} textAnchor="middle" fontSize={13} fill={C.muted}>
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
                        <line x1={px} y1={tr.y} x2={px} y2={262} stroke={color} strokeDasharray="4 4" strokeWidth={1.4} pointerEvents="none" />
                        <circle cx={px} cy={262} r={3.5} fill={color} pointerEvents="none" />
                        <text x={LEFT} y={tr.y - 16} fontSize={13} fontWeight={600} fill={color} pointerEvents="none">
                          {tr.label}
                        </text>
                        <text x={px} y={tr.y - 16} textAnchor="middle" fontSize={13} fontWeight={600} fill={color} pointerEvents="none">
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

"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { nat } from "../naturales-1eso/shared";

const CALENDARIO_SRC = "/lesson/notebook/enteros-racionales-1-4esoa/calendario-semana.png";

function CalendarioFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 20} y={y - 18} width={40} height={36} rx={5} fill="#fffef7" stroke={C.ink} strokeWidth={1.8} />
      <rect x={x - 20} y={y - 18} width={40} height={11} rx={4} fill={`${INK.red}33`} stroke={C.ink} strokeWidth={1.6} />
      <line x1={x - 10} y1={y - 23} x2={x - 10} y2={y - 13} stroke={C.ink} strokeWidth={2} strokeLinecap="round" />
      <line x1={x + 10} y1={y - 23} x2={x + 10} y2={y - 13} stroke={C.ink} strokeWidth={2} strokeLinecap="round" />
      {[-8, 0, 8].map((dx) =>
        [-1, 8].map((dy) => (
          <circle key={`${dx}-${dy}`} cx={x + dx} cy={y + dy} r={1.8} fill={C.muted} />
        )),
      )}
    </g>
  );
}

/**
 * Reto: en la recta de −10 a 10, situar:
 * - A negativo con |A| = 7  → A = −7
 * - B opuesto de A          → B = 7
 * - C entre A y 0 con d(A, C) = |A − C| = 5 → C = −2
 */
const MIN_X = -10;
const MAX_X = 10;
const LEFT = 50;
const RIGHT = 446;
const xPos = (v: number) => LEFT + ((v - MIN_X) / (MAX_X - MIN_X)) * (RIGHT - LEFT);
const STEP_PX = (RIGHT - LEFT) / (MAX_X - MIN_X);

type State = { a: number; b: number; c: number; checked: boolean };
const INITIAL: State = { a: -3, b: 4, c: 1, checked: false };
const clampX = (v: unknown, fb: number) => Math.round(num(v, fb, MIN_X, MAX_X));

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    a: clampX(s.a, INITIAL.a),
    b: clampX(s.b, INITIAL.b),
    c: clampX(s.c, INITIAL.c),
    checked: s.checked === true,
  };
};

/** Validador puro: A = −7, B = 7 (opuesto) y C = −2 (d(A, C) = 5 entre A y 0). */
export function checkAbsoluteLine(a: number, b: number, c: number) {
  if (a >= 0) {
    return {
      ok: false,
      message: `A debe ser negativo con valor absoluto 7. Ahora está en ${nat(a)}.`,
    };
  }
  if (a !== -7) {
    return {
      ok: false,
      message: `El valor absoluto de A es |${nat(a)}| = ${Math.abs(a)}, no 7. Lleva A hasta −7.`,
    };
  }
  if (b !== -a) {
    return {
      ok: false,
      message: `B debe ser el opuesto de A (${nat(-a)}), pero lo has situado en ${nat(b)}.`,
    };
  }
  if (c >= 0) {
    return {
      ok: false,
      message: `C debe estar entre A (−7) y 0, a distancia 5 de A. Ahora está en ${nat(c)}.`,
    };
  }
  if (c <= a) {
    return {
      ok: false,
      message: `C debe quedar a la derecha de A (−7) y a la izquierda de 0.`,
    };
  }
  const distAC = Math.abs(a - c);
  if (distAC !== 5) {
    return {
      ok: false,
      message: `La distancia d(A, C) = |${nat(a)} − (${nat(c)})| vale ${distAC}, y debe ser 5.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: |−7| = |7| = 7 (opuestos) y d(−7, −2) = |−7 − (−2)| = 5.",
  };
}

export default function A01EnterosRecta() {
  const [state, setState] = useNotebookState("n4a-01", INITIAL, validate);
  const result = state.checked ? checkAbsoluteLine(state.a, state.b, state.c) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Naturales, división entera y ciclos",
      beats: 3,
      tutor: {
        say: ["En la división entera D = d · c + r, el resto r (0 ≤ r < d) controla todo lo que se repite por ciclos."],
        doubts: [
          {
            id: "resto",
            label: "¿Por qué 25 días desde lunes da viernes?",
            message: "Porque 25 = 7 · 3 + 4: pasan 3 semanas completas y avanzas 4 días desde lunes.",
          },
          {
            id: "multiplo",
            label: "¿Qué ocurre en 357 días?",
            message: "357 = 7 · 51 + 0, el resto es 0: vuelve a caer exactamente en lunes.",
          },
        ],
      },
    },
    {
      title: "Los enteros, el orden y la recta",
      beats: 3,
      tutor: {
        say: ["El conjunto ℤ amplía ℕ con los opuestos negativos. En la recta siempre es mayor el número situado más a la derecha."],
        doubts: [
          {
            id: "negativos",
            label: "¿Por qué −8 es mayor que −20?",
            message: "Aunque 20 > 8, −8 está más cerca del 0 y a la derecha de −20 en la recta.",
          },
        ],
      },
    },
    {
      title: "Valor absoluto y distancia",
      beats: 3,
      tutor: {
        say: ["El valor absoluto |x| mide la distancia al 0 y nunca es negativo; la distancia entre dos puntos es d(a, b) = |a − b|."],
        doubts: [
          {
            id: "anidadas",
            label: "¿Cómo se resuelven barras dentro de barras?",
            message: "De dentro hacia fuera: |5 + |3 − 11|| = |5 + 8| = 13, distinto de |5 + (3 − 11)| = |−3| = 3.",
          },
        ],
      },
    },
    {
      title: "Reto: valor absoluto y distancia",
      done: solved,
      tutor: {
        say: ["Arrastra A, B y C en la recta hasta que |A| = 7 (negativo), B sea su opuesto y d(A, C) = 5 con A < C < 0."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "A va en −7 y su opuesto B en 7. Para quedar 5 unidades a la derecha de −7, lleva C a −2.",
          },
        ],
      },
    },
  ];

  const tracks = [
    { key: "a" as const, val: state.a, label: "A (negativo, |A| = 7)", color: INK.red, y: 84 },
    { key: "b" as const, val: state.b, label: "B (opuesto de A)", color: C.curve, y: 142 },
    { key: "c" as const, val: state.c, label: "C (d(A, C) = 5, C < 0)", color: C.point, y: 200 },
  ];

  return (
    <Notebook
      lessonId="n4a-01"
      title="Naturales y enteros: recta, orden y valor absoluto"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const sx = (v: number) => 44 + (v / 26) * 392;
          return (
            <>
              <PageHeading eyebrow="Explicar · división entera y ciclos">Naturales, división entera y ciclos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Los <strong>números naturales</strong> ℕ = {"{0, 1, 2, 3, …}"} sirven para contar y numerar. Al repartir{" "}
                    <em>D</em> entre <em>d</em> aparece el resto <em>r</em>:
                  </p>
                  <Formula tex="D = d \cdot c + r \qquad (0 \le r < d)" />
                  <Reveal at={1} beat={beat}>
                    <p>
                      El resto gobierna los <strong>fenómenos cíclicos</strong>. Si hoy es lunes, dentro de 25 días:
                    </p>
                    <Formula tex="25 = 7 \cdot 3 + 4 \implies \text{lunes} + 4 = \text{viernes}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">
                      Para 357 días: <strong>357 = 7 · 51 + 0</strong> (vuelve a ser lunes). En general,{" "}
                      <strong>7a + r</strong> avanza siempre <strong>r</strong> días.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ciclos semanales de 7 días y resto 4 en 25 días">
                    <Sketch
                      src={CALENDARIO_SRC}
                      x={56}
                      y={52}
                      w={50}
                      fallback={<CalendarioFallback x={56} y={52} />}
                    />
                    <text x={96} y={46} fontSize={14} fontWeight={600} fill={C.ink}>
                      100 = 7 · 14 + 2 (sobran 2)
                    </text>
                    <text x={96} y={66} fontSize={13} fill={C.muted}>
                      Cada ciclo de 7 días vuelve al mismo día de la semana
                    </text>

                    <line x1={32} y1={196} x2={448} y2={196} stroke={C.ink} strokeWidth={1.8} />
                    <path d="M448,196 l-8,-4 v8 z" fill={C.ink} />
                    {[0, 7, 14, 21, 25].map((v) => (
                      <g key={v}>
                        <line x1={sx(v)} y1={188} x2={sx(v)} y2={204} stroke={C.ink} strokeWidth={1.6} />
                        <text x={sx(v)} y={224} textAnchor="middle" fontSize={13} fontWeight={600} fill={v === 25 ? INK.red : C.ink}>
                          {v}
                        </text>
                        <text x={sx(v)} y={242} textAnchor="middle" fontSize={11.5} fill={v === 25 ? INK.red : C.muted}>
                          {v === 25 ? "Viernes" : "Lunes"}
                        </text>
                      </g>
                    ))}

                    {beat >= 1 && (
                      <g>
                        {[0, 7, 14].map((start) => {
                          const a = sx(start);
                          const b = sx(start + 7);
                          const mid = (a + b) / 2;
                          return (
                            <g key={start}>
                              <path d={`M${a},190 Q${mid},126 ${b},190`} fill="none" stroke={C.curve} strokeWidth={2.1} />
                              <text x={mid} y={146} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.curve}>
                                +7
                              </text>
                            </g>
                          );
                        })}
                        <path d={`M${sx(21)},190 Q${(sx(21) + sx(25)) / 2},142 ${sx(25)},190`} fill="none" stroke={INK.red} strokeWidth={2.4} />
                        <text x={(sx(21) + sx(25)) / 2} y={154} textAnchor="middle" fontSize={13} fontWeight={700} fill={INK.red}>
                          +4 (resto)
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <text x={240} y={288} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.tangent}>
                        357 = 7 · 51 + 0 → resto 0 → lunes
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          const lx = (v: number) => 46 + ((v + 22) / 30) * 388;
          return (
            <>
              <PageHeading eyebrow="Explicar · el conjunto ℤ">Los enteros, el orden y la recta</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Los <strong>números enteros</strong> ℤ reúnen los naturales, el 0 y los negativos (ℕ ⊂ ℤ). Permiten expresar fechas a.C. (Pitágoras murió en{" "}
                    <strong>−507</strong>) o deudas (<strong>−234 €</strong>).
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Dos enteros a la misma distancia del 0 en lados opuestos son <strong>opuestos</strong> (−5 y +5).
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="-20 < -8 < 0 < 5 \qquad 3 < 5 \implies -3 > -5" />
                    <Note tone="red">
                      En la recta es mayor el que queda más a la derecha: <strong>−20 &lt; −8</strong> aunque 20 &gt; 8.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ordenación de enteros y opuestos en la recta numérica">
                    <line x1={32} y1={172} x2={448} y2={172} stroke={C.ink} strokeWidth={1.8} />
                    <path d="M448,172 l-8,-4 v8 z" fill={C.ink} />
                    {[-20, -15, -10, -5, 0, 5].map((v) => (
                      <g key={v}>
                        <line x1={lx(v)} y1={165} x2={lx(v)} y2={179} stroke={C.ink} strokeWidth={v === 0 ? 2 : 1.2} />
                        <text x={lx(v)} y={198} textAnchor="middle" fontSize={12.5} fill={C.muted}>
                          {nat(v)}
                        </text>
                      </g>
                    ))}
                    <circle cx={lx(5)} cy={172} r={5.5} fill={C.curve} />
                    <text x={lx(5)} y={152} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.curve}>
                      +5
                    </text>

                    {beat >= 1 && (
                      <g>
                        <circle cx={lx(-5)} cy={172} r={5.5} fill={INK.red} />
                        <text x={lx(-5)} y={152} textAnchor="middle" fontSize={13} fontWeight={600} fill={INK.red}>
                          −5
                        </text>
                        <path
                          d={`M${lx(-5)},164 Q${lx(0)},92 ${lx(5)},164`}
                          fill="none"
                          stroke={C.point}
                          strokeDasharray="4 4"
                          strokeWidth={2}
                        />
                        <text x={lx(0)} y={118} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.point}>
                          opuestos respecto al 0
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <circle cx={lx(-20)} cy={172} r={5.5} fill={INK.red} />
                        <text x={lx(-20)} y={146} textAnchor="middle" fontSize={13} fontWeight={600} fill={INK.red}>
                          −20
                        </text>
                        <circle cx={lx(-8)} cy={172} r={5.5} fill={C.secant} />
                        <text x={lx(-8)} y={146} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.secant}>
                          −8
                        </text>
                        <line x1={52} y1={246} x2={428} y2={246} stroke={C.tangent} strokeWidth={2.2} />
                        <path d="M428,246 l-9,-4 v8 z" fill={C.tangent} />
                        <text x={240} y={272} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.tangent}>
                          Hacia la derecha, mayor: −20 &lt; −8 &lt; 0 &lt; 5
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
          const lx = (v: number) => 48 + ((v + 9) / 18) * 384;
          return (
            <>
              <PageHeading eyebrow="Explicar · distancia al 0 y entre dos puntos">Valor absoluto y distancia</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    El <strong>valor absoluto</strong> |<em>x</em>| es la distancia de <em>x</em> al 0 (siempre ≥ 0):
                  </p>
                  <Formula tex="|x| = \begin{cases} x & \text{si } x \ge 0 \\ -x & \text{si } x < 0 \end{cases}" />
                  <Reveal at={1} beat={beat}>
                    <p>
                      La <strong>distancia</strong> entre dos enteros es <strong>d(a, b) = |a − b|</strong>. Platón (−428 a −347) vivió{" "}
                      <strong>|−347 − (−428)| = 81</strong> años.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="purple">
                      Con barras anidadas, calcula de dentro hacia fuera: <strong>|5 + (3 − 11)| = |−3| = 3</strong>, pero{" "}
                      <strong>|5 + |3 − 11|| = |5 + 8| = 13</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Valor absoluto como distancia al 0, distancia entre dos enteros y barras anidadas">
                    <line x1={32} y1={116} x2={448} y2={116} stroke={C.ink} strokeWidth={1.8} />
                    {[-7, -4, 0, 6, 7].map((v) => (
                      <g key={v}>
                        <line x1={lx(v)} y1={110} x2={lx(v)} y2={122} stroke={C.ink} strokeWidth={1.4} />
                        <text x={lx(v)} y={140} textAnchor="middle" fontSize={12.5} fill={C.muted}>
                          {nat(v)}
                        </text>
                      </g>
                    ))}
                    <line x1={lx(-7)} y1={76} x2={lx(0)} y2={76} stroke={INK.red} strokeWidth={3.5} />
                    <text x={lx(-3.5)} y={66} textAnchor="middle" fontSize={13} fontWeight={600} fill={INK.red}>
                      |−7| = 7
                    </text>
                    <line x1={lx(0)} y1={76} x2={lx(7)} y2={76} stroke={C.curve} strokeWidth={3.5} />
                    <text x={lx(3.5)} y={66} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.curve}>
                      |7| = 7
                    </text>

                    {beat >= 1 && (
                      <g>
                        <line x1={lx(-4)} y1={168} x2={lx(6)} y2={168} stroke={C.tangent} strokeWidth={3} />
                        <circle cx={lx(-4)} cy={168} r={4.5} fill={C.tangent} />
                        <circle cx={lx(6)} cy={168} r={4.5} fill={C.tangent} />
                        <text x={lx(1)} y={188} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.tangent}>
                          d(−4, 6) = |−4 − 6| = 10
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={36} y={214} width={196} height={74} rx={8} fill={`${C.curve}12`} stroke={C.curve} strokeWidth={1.5} />
                        <text x={134} y={242} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.curve}>
                          |5 + (3 − 11)|
                        </text>
                        <text x={134} y={268} textAnchor="middle" fontSize={14} fill={C.ink}>
                          = |5 − 8| = |−3| = 3
                        </text>

                        <rect x={248} y={214} width={196} height={74} rx={8} fill={`${INK.red}12`} stroke={INK.red} strokeWidth={1.5} />
                        <text x={346} y={242} textAnchor="middle" fontSize={14} fontWeight={600} fill={INK.red}>
                          |5 + |3 − 11||
                        </text>
                        <text x={346} y={268} textAnchor="middle" fontSize={14} fill={C.ink}>
                          = |5 + 8| = |13| = 13
                        </text>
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
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Valor absoluto y distancia</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Arrastra los tres puntos en la recta para que cumplan a la vez:
                </p>
                <Note tone="blue">
                  <strong>A</strong> es negativo con <strong>|A| = 7</strong>; <strong>B</strong> es su <strong>opuesto</strong>; y{" "}
                  <strong>C</strong> está entre A y 0 a distancia <strong>d(A, C) = 5</strong>.
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: situar A, B y C cumpliendo valor absoluto, opuestos y distancia">
                  <g pointerEvents="none">
                    <line x1={LEFT - 14} y1={260} x2={RIGHT + 14} y2={260} stroke={C.ink} strokeWidth={1.8} />
                    <path d={`M${RIGHT + 14},260 l-8,-4 v8 z`} fill={C.ink} />
                    {Array.from({ length: MAX_X - MIN_X + 1 }, (_, i) => {
                      const v = MIN_X + i;
                      const major = v % 5 === 0;
                      const px = xPos(v);
                      return (
                        <g key={v}>
                          <line x1={px} y1={62} x2={px} y2={260} stroke="#dbe2f0" strokeWidth={major ? 1.4 : 0.7} />
                          <line x1={px} y1={260 - (major ? 8 : 4)} x2={px} y2={260 + (major ? 8 : 4)} stroke={C.ink} strokeWidth={major ? 1.6 : 1} />
                          {v % 2 === 0 && (
                            <text x={px} y={288} textAnchor="middle" fontSize={12.5} fill={C.muted}>
                              {nat(v)}
                            </text>
                          )}
                        </g>
                      );
                    })}
                  </g>

                  {tracks.map((tr) => {
                    const px = xPos(tr.val);
                    const color = solved ? C.tangent : tr.color;
                    return (
                      <g key={tr.key}>
                        <line x1={LEFT} y1={tr.y} x2={RIGHT} y2={tr.y} stroke={C.ink} strokeOpacity={0.18} strokeWidth={2} pointerEvents="none" />
                        <line x1={px} y1={tr.y} x2={px} y2={260} stroke={color} strokeDasharray="4 4" strokeWidth={1.4} pointerEvents="none" />
                        <circle cx={px} cy={260} r={3.5} fill={color} pointerEvents="none" />
                        <text x={LEFT} y={tr.y - 16} fontSize={13} fontWeight={600} fill={color} pointerEvents="none">
                          {tr.label}
                        </text>
                        <text x={px} y={tr.y - 16} textAnchor="middle" fontSize={13} fontWeight={600} fill={color} pointerEvents="none">
                          {nat(tr.val)}
                        </text>
                        <DraggablePoint
                          x={px}
                          y={tr.y}
                          label={tr.label}
                          color={color}
                          step={STEP_PX}
                          onMove={(mx) => {
                            const next = clampX(MIN_X + ((mx - LEFT) / (RIGHT - LEFT)) * (MAX_X - MIN_X), tr.val);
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

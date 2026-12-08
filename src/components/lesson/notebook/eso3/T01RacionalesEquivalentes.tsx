"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { fr, show } from "../eso2/frac";
import { FractionBar } from "../naturales-1eso/shared";

const TERMOMETRO_SRC = "/lesson/notebook/fracciones-3eso/termometro.png";

function TermometroFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 7} y={y - 46} width={14} height={74} rx={7} fill="#ffffff" stroke={C.ink} strokeWidth={1.7} />
      <rect x={x - 3} y={y - 8} width={6} height={34} fill={INK.red} fillOpacity={0.7} />
      <circle cx={x} cy={y + 32} r={11} fill={INK.red} fillOpacity={0.78} stroke={C.ink} strokeWidth={1.7} />
      {[-34, -22, -10, 2, 14].map((dy) => (
        <line key={dy} x1={x + 7} y1={y + dy} x2={x + 12} y2={y + dy} stroke={C.ink} strokeWidth={1.2} />
      ))}
    </g>
  );
}

/**
 * Reto: situar A = −3/4 (−9/12), B = −1/3 (−4/12) y C = 5/6 (10/12) en [−1, 1]
 * dividido en doceavos (enteros en [-12, 12]).
 */
const MIN_T = -12;
const MAX_T = 12;
const LEFT = 54;
const RIGHT = 446;
const xTick = (t: number) => LEFT + ((t - MIN_T) / (MAX_T - MIN_T)) * (RIGHT - LEFT);
const STEP_PX = (RIGHT - LEFT) / (MAX_T - MIN_T);

type State = { a: number; b: number; c: number; checked: boolean };
const INITIAL: State = { a: -3, b: 2, c: 5, checked: false };
const clampTick = (v: unknown, fb: number) => Math.round(num(v, fb, MIN_T, MAX_T));
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    a: clampTick(s.a, INITIAL.a),
    b: clampTick(s.b, INITIAL.b),
    c: clampTick(s.c, INITIAL.c),
    checked: s.checked === true,
  };
};

/** Comprueba la colocación de −3/4, −1/3 y 5/6 en doceavos. */
export function checkRationalLine(a: number, b: number, c: number) {
  if (a !== -9) {
    return {
      ok: false,
      message: `El punto A (−3/4) está en ${show(fr(a, 12))}. Como −3/4 = −9/12, va 9 doceavos a la izquierda del 0.`,
    };
  }
  if (b !== -4) {
    return {
      ok: false,
      message: `El punto B (−1/3) está en ${show(fr(b, 12))}. Como −1/3 = −4/12, va 4 doceavos a la izquierda del 0.`,
    };
  }
  if (c !== 10) {
    return {
      ok: false,
      message: `El punto C (5/6) está en ${show(fr(c, 12))}. Como 5/6 = 10/12, va 10 doceavos a la derecha del 0.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: −3/4 < −1/3 < 5/6 situados en −9/12, −4/12 y 10/12.",
  };
}

export default function T01RacionalesEquivalentes() {
  const [state, setState] = useNotebookState("n3e-01", INITIAL, validate);
  const result = state.checked ? checkRationalLine(state.a, state.b, state.c) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Fracciones y números racionales",
      beats: 2,
      tutor: {
        say: ["El conjunto ℚ reúne todos los números que se pueden escribir como cociente de dos enteros."],
        doubts: [
          {
            id: "entero",
            label: "¿Un entero también es racional?",
            message: "Sí: cualquier entero n se escribe como n/1 o −12/3 = −4. Por eso ℤ ⊂ ℚ.",
          },
        ],
      },
    },
    {
      title: "Equivalentes e irreducible",
      beats: 3,
      tutor: {
        say: ["Dos fracciones equivalentes representan el mismo número racional: tienen la misma irreducible y coinciden sus productos cruzados."],
        doubts: [
          {
            id: "signos",
            label: "¿Qué pasa con dos signos menos?",
            message: "Negativo entre negativo da positivo: (−12)/(−18) = 12/18 = 2/3.",
          },
        ],
      },
    },
    {
      title: "Ordenar fracciones",
      beats: 3,
      tutor: {
        say: ["Pasa las fracciones a común denominador (m.c.m.) para compararlas; con negativas, la de mayor valor absoluto queda más a la izquierda."],
        doubts: [
          {
            id: "neg",
            label: "¿Por qué −3/4 < −1/2?",
            message: "En la recta numérica, −3/4 = −0,75 está a la izquierda de −1/2 = −0,5.",
          },
        ],
      },
    },
    {
      title: "Reto: sitúa en la recta",
      done: solved,
      tutor: {
        say: ["Convierte cada fracción a doceavos y arrastra A, B y C a su marca exacta."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "−3/4 = −9/12, −1/3 = −4/12 y 5/6 = 10/12. Los negativos van a la izquierda de 0.",
          },
        ],
      },
    },
  ];

  const tracks = [
    { key: "a" as const, val: state.a, label: "A = −3/4", color: INK.red, y: 86 },
    { key: "b" as const, val: state.b, label: "B = −1/3", color: C.point, y: 146 },
    { key: "c" as const, val: state.c, label: "C = 5/6", color: C.curve, y: 206 },
  ];

  return (
    <Notebook
      lessonId="n3e-01"
      title="Números racionales y fracciones equivalentes"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const lx = (v: number) => 92 + ((v + 4) / 8) * 356;
          return (
            <>
              <PageHeading eyebrow="Explicar · el conjunto ℚ">Fracciones y números racionales</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Una <strong>fracción</strong> es el cociente de dos enteros (con denominador distinto de 0). Todo número que se puede escribir así forma el conjunto de los <strong>racionales</strong>, ℚ.
                  </p>
                  <Formula tex="\dfrac{6}{3} = 2 \qquad \dfrac{3}{2} = 1 + \dfrac{1}{2} = 1{,}5" />
                  <Reveal at={1} beat={beat}>
                    <p>También incluye los negativos, tanto enteros como fraccionarios:</p>
                    <Formula tex="\dfrac{-12}{3} = -4 \qquad \dfrac{-13}{5} = -2 - \dfrac{3}{5} = -2{,}6" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Números racionales positivos y negativos en la recta junto a un termómetro">
                    <Sketch
                      src={TERMOMETRO_SRC}
                      x={40}
                      y={160}
                      w={44}
                      h={110}
                      fallback={<TermometroFallback x={40} y={160} />}
                    />
                    <line x1={82} y1={170} x2={462} y2={170} stroke={C.ink} strokeWidth={1.8} />
                    <path d="M462,170 l-8,-4 v8 z" fill={C.ink} />
                    {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((v) => (
                      <g key={v}>
                        <line x1={lx(v)} y1={164} x2={lx(v)} y2={176} stroke={C.ink} strokeWidth={v === 0 ? 2 : 1.2} />
                        <text x={lx(v)} y={196} textAnchor="middle" fontSize={13} fill={C.muted}>
                          {v < 0 ? `−${Math.abs(v)}` : v}
                        </text>
                      </g>
                    ))}
                    <circle cx={lx(2)} cy={170} r={5.5} fill={C.curve} />
                    <text x={lx(2)} y={148} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.curve}>
                      6/3 = 2
                    </text>
                    <circle cx={lx(1.5)} cy={170} r={5.5} fill={C.tangent} />
                    <line x1={lx(1.5)} y1={170} x2={lx(1.5)} y2={214} stroke={C.tangent} strokeDasharray="3 3" />
                    <text x={lx(1.5)} y={232} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.tangent}>
                      3/2 = 1,5
                    </text>
                    {beat >= 1 && (
                      <g>
                        <circle cx={lx(-4)} cy={170} r={5.5} fill={INK.red} />
                        <text x={lx(-4)} y={146} textAnchor="start" fontSize={13} fontWeight={600} fill={INK.red}>
                          −12/3 = −4
                        </text>
                        <circle cx={lx(-2.6)} cy={170} r={5.5} fill={C.point} />
                        <line x1={lx(-2.6)} y1={170} x2={lx(-2.6)} y2={230} stroke={C.point} strokeDasharray="3 3" />
                        <text x={lx(-2.6)} y={248} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.point}>
                          −13/5 = −2,6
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
          const bx = 60;
          const bw = 300;
          const rows = [
            { d: 30, n: 18, label: "18/30", color: C.curve, y: 48, at: 0 },
            { d: 35, n: 21, label: "21/35", color: C.secant, y: 128, at: 1 },
            { d: 5, n: 3, label: "3/5", color: C.tangent, y: 208, at: 2 },
          ];
          return (
            <>
              <PageHeading eyebrow="Explicar · el mismo número racional">Equivalentes e irreducible</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Dos fracciones son <strong>equivalentes</strong> si representan el mismo número. Simplificar es dividir numerador y denominador por un divisor común.
                  </p>
                  <Formula tex="\dfrac{18}{30} = \dfrac{18 : 6}{30 : 6} = \dfrac{3}{5}" />
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\dfrac{21}{35} = \dfrac{21 : 7}{35 : 7} = \dfrac{3}{5}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Las dos llegan a la misma <strong>irreducible</strong>, 3/5. También coinciden los productos cruzados:
                    </p>
                    <Formula tex="18 \cdot 35 = 630 = 30 \cdot 21" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Barras de 18/30, 21/35 y 3/5 coloreadas hasta la misma longitud">
                    {rows.map((row) =>
                      beat >= row.at ? (
                        <g key={row.label}>
                          <FractionBar x={bx} y={row.y} w={bw} h={36} d={row.d} n={row.n} color={row.color} />
                          <text x={bx + bw + 16} y={row.y + 24} fontSize={17} fontWeight={600} fill={row.color}>
                            {row.label}
                          </text>
                        </g>
                      ) : null,
                    )}
                    {beat >= 1 && (
                      <line
                        x1={bx + (3 / 5) * bw}
                        y1={36}
                        x2={bx + (3 / 5) * bw}
                        y2={beat >= 2 ? 256 : 176}
                        stroke={C.ink}
                        strokeWidth={1.6}
                        strokeDasharray="5 4"
                      />
                    )}
                    {beat >= 2 && (
                      <text x={bx + (3 / 5) * bw} y={282} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.tangent}>
                        misma longitud: el mismo número
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          const nx = (v: number) => 60 + ((v + 1) / 2) * 360;
          return (
            <>
              <PageHeading eyebrow="Explicar · común denominador y recta">Ordenar fracciones</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Para ordenar fracciones con distinto denominador se reducen al <strong>m.c.m.</strong> y se comparan los numeradores.
                  </p>
                  <Formula tex="\text{m.c.m.}(12, 8, 16) = 48" />
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\dfrac{9}{16} = \dfrac{27}{48} < \dfrac{7}{12} = \dfrac{28}{48} < \dfrac{5}{8} = \dfrac{30}{48}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      Entre negativas es menor la de mayor valor absoluto: <strong>−3/4 &lt; −1/2</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comparación de 9/16, 7/12 y 5/8 en cuarentaiochoavos y orden de fracciones negativas">
                    {[
                      { n: 9, d: 16, color: C.point, y: 30 },
                      { n: 7, d: 12, color: C.curve, y: 84 },
                      { n: 5, d: 8, color: C.tangent, y: 138 },
                    ].map((row) => {
                      const k = 48 / row.d;
                      const d = beat >= 1 ? 48 : row.d;
                      const n = beat >= 1 ? row.n * k : row.n;
                      return (
                        <g key={row.d}>
                          <FractionBar x={40} y={row.y} w={300} h={28} d={d} n={n} color={row.color} />
                          <text x={354} y={row.y + 20} fontSize={15} fontWeight={600} fill={row.color}>
                            {beat >= 1 ? `${row.n}/${row.d} = ${n}/48` : `${row.n}/${row.d}`}
                          </text>
                        </g>
                      );
                    })}
                    {beat >= 2 && (
                      <g>
                        <line x1={48} y1={246} x2={432} y2={246} stroke={C.ink} strokeWidth={1.8} />
                        {[-1, -0.75, -0.5, 0, 0.5, 1].map((v) => (
                          <g key={v}>
                            <line x1={nx(v)} y1={240} x2={nx(v)} y2={252} stroke={C.ink} strokeWidth={1.4} />
                          </g>
                        ))}
                        {[-1, 0, 1].map((v) => (
                          <text key={`lbl${v}`} x={nx(v)} y={272} textAnchor="middle" fontSize={13} fill={C.muted}>
                            {v < 0 ? `−${Math.abs(v)}` : v}
                          </text>
                        ))}
                        <circle cx={nx(-0.75)} cy={246} r={6} fill={INK.red} />
                        <text x={nx(-0.75)} y={226} textAnchor="middle" fontSize={14} fontWeight={600} fill={INK.red}>
                          −3/4
                        </text>
                        <circle cx={nx(-0.5)} cy={246} r={6} fill={C.secant} />
                        <text x={nx(-0.5)} y={226} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.secant}>
                          −1/2
                        </text>
                        <text x={240} y={298} textAnchor="middle" fontSize={14} fontWeight={600} fill={INK.red}>
                          −3/4 &lt; −1/2 (más a la izquierda)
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
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Sitúa en la recta</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Arrastra los tres puntos hasta su posición exacta en la recta numérica:{" "}
                  <strong>A = −3/4</strong>, <strong>B = −1/3</strong> y <strong>C = 5/6</strong>.
                </p>
                <Note tone="blue">Cada marca fina de la recta equivale a 1/12. Los negativos están a la izquierda del 0.</Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: situar −3/4, −1/3 y 5/6 en la recta en doceavos">
                  <g pointerEvents="none">
                    <line x1={LEFT - 14} y1={264} x2={RIGHT + 14} y2={264} stroke={C.ink} strokeWidth={1.8} />
                    <path d={`M${RIGHT + 14},264 l-8,-4 v8 z`} fill={C.ink} />
                    {Array.from({ length: MAX_T - MIN_T + 1 }, (_, i) => {
                      const t = MIN_T + i;
                      const major = t % 6 === 0;
                      const px = xTick(t);
                      return (
                        <g key={t}>
                          <line x1={px} y1={62} x2={px} y2={264} stroke="#dbe2f0" strokeWidth={major ? 1.4 : 0.8} />
                          <line x1={px} y1={264 - (major ? 8 : 4)} x2={px} y2={264 + (major ? 8 : 4)} stroke={C.ink} strokeWidth={major ? 1.6 : 1} />
                        </g>
                      );
                    })}
                    {[
                      { t: -12, text: "−1" },
                      { t: -6, text: "−1/2" },
                      { t: 0, text: "0" },
                      { t: 6, text: "1/2" },
                      { t: 12, text: "1" },
                    ].map((m) => (
                      <text key={m.t} x={xTick(m.t)} y={292} textAnchor="middle" fontSize={13} fill={C.muted}>
                        {m.text}
                      </text>
                    ))}
                  </g>

                  {tracks.map((tr) => {
                    const px = xTick(tr.val);
                    const color = solved ? C.tangent : tr.color;
                    return (
                      <g key={tr.key}>
                        <line x1={LEFT} y1={tr.y} x2={RIGHT} y2={tr.y} stroke={C.ink} strokeOpacity={0.18} strokeWidth={2} pointerEvents="none" />
                        <line x1={px} y1={tr.y} x2={px} y2={264} stroke={color} strokeDasharray="4 4" strokeWidth={1.4} pointerEvents="none" />
                        <circle cx={px} cy={264} r={3.5} fill={color} pointerEvents="none" />
                        <text x={LEFT} y={tr.y - 16} fontSize={13} fontWeight={600} fill={color} pointerEvents="none">
                          {tr.label}
                        </text>
                        <DraggablePoint
                          x={px}
                          y={tr.y}
                          label={tr.label}
                          color={color}
                          step={STEP_PX}
                          onMove={(mx) => {
                            const next = Math.max(MIN_T, Math.min(MAX_T, Math.round(MIN_T + ((mx - LEFT) / (RIGHT - LEFT)) * (MAX_T - MIN_T))));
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

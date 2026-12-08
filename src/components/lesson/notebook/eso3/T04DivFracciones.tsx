"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { FractionBar } from "../naturales-1eso/shared";
import { fr, show } from "../eso2/frac";

const PERFUME_SRC = "/lesson/notebook/fracciones-3eso/frasco-perfume.png";

function PerfumeFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 6} y={y - 24} width={12} height={8} rx={1.5} fill={C.ink} fillOpacity={0.85} />
      <rect x={x - 14} y={y - 16} width={28} height={36} rx={5} fill="#ffffff" stroke={C.ink} strokeWidth={1.7} />
      <rect x={x - 10} y={y} width={20} height={16} rx={2} fill={`${C.secant}55`} />
    </g>
  );
}

/**
 * Reto: situar en [−2, 2] en cuartos (enteros en [-8, 8]):
 * A = (−1/2) : (−2/3) = +3/4 (a = 3)
 * B = (−3/4) : (1/2) = −3/2 (b = −6)
 */
const MIN_Q = -8;
const MAX_Q = 8;
const LEFT = 56;
const RIGHT = 444;
const xQ = (q: number) => LEFT + ((q - MIN_Q) / (MAX_Q - MIN_Q)) * (RIGHT - LEFT);
const STEP_PX = (RIGHT - LEFT) / (MAX_Q - MIN_Q);

type State = { a: number; b: number; checked: boolean };
const INITIAL: State = { a: -2, b: 2, checked: false };
const clampQ = (v: unknown, fb: number) => Math.round(num(v, fb, MIN_Q, MAX_Q));
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    a: clampQ(s.a, INITIAL.a),
    b: clampQ(s.b, INITIAL.b),
    checked: s.checked === true,
  };
};

/** Comprueba los cocientes A = (−1/2):(−2/3) = 3/4 y B = (−3/4):(1/2) = −3/2 en cuartos. */
export function checkDivisionLine(a: number, b: number) {
  if (a < 0) {
    return {
      ok: false,
      message: `En A = (−1/2) : (−2/3) marcas ${show(fr(a, 4))}. Negativo entre negativo da positivo.`,
    };
  }
  if (a !== 3) {
    return {
      ok: false,
      message: `En A marcas ${show(fr(a, 4))}. Multiplica por la inversa: (−1/2) · (−3/2) = +3/4.`,
    };
  }
  if (b > 0) {
    return {
      ok: false,
      message: `En B = (−3/4) : (1/2) marcas ${show(fr(b, 4))}. Negativo entre positivo da negativo.`,
    };
  }
  if (b !== -6) {
    return {
      ok: false,
      message: `En B marcas ${show(fr(b, 4))}. Dividir entre 1/2 es multiplicar por 2: (−3/4) · 2 = −3/2.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: A = 3/4 y B = −3/2 (= −6/4).",
  };
}

export default function T04DivFracciones() {
  const [state, setState] = useNotebookState("n3e-04", INITIAL, validate);
  const result = state.checked ? checkDivisionLine(state.a, state.b) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Multiplicar por la inversa",
      beats: 2,
      tutor: {
        say: ["La inversa de c/d es d/c. Dividir entre c/d equivale a multiplicar por d/c."],
        doubts: [
          {
            id: "cual",
            label: "¿A qué fracción se le da la vuelta?",
            message: "Siempre a la segunda (el divisor), nunca a la primera.",
          },
        ],
      },
    },
    {
      title: "Signos y división entre entero",
      beats: 2,
      tutor: {
        say: ["La regla de los signos es la misma que en el producto; dividir entre un entero n es multiplicar por 1/n."],
        doubts: [
          {
            id: "entero",
            label: "¿Por qué 6/11 : 3 da 2/11?",
            message: "Porque 6/11 : 3 = 6/11 · 1/3 = 6/33 = 2/11 (repartir 6 onceavos entre 3 da 2 onceavos).",
          },
        ],
      },
    },
    {
      title: "¿Cuántas veces cabe?",
      beats: 3,
      tutor: {
        say: ["Dividir una cantidad entre otra menor que 1 pregunta cuántas veces cabe y da un resultado mayor."],
        doubts: [
          {
            id: "frascos",
            label: "¿Cómo sale 30 en los frascos?",
            message: "9/2 : 3/20 = 9/2 · 20/3 = 180/6 = 30 frascos exactos.",
          },
        ],
      },
    },
    {
      title: "Reto: cocientes en la recta",
      done: solved,
      tutor: {
        say: ["Calcula los dos cocientes respetando el signo y sitúa A y B en la recta."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "A = (−1/2) · (−3/2) = +3/4 y B = (−3/4) · (2/1) = −6/4 = −3/2.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-04"
      title="División de fracciones"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · inversa y producto en cruz">Multiplicar por la inversa</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    La <strong>inversa</strong> de c/d es d/c, porque su producto vale 1. Dividir entre una fracción es multiplicar por su inversa.
                  </p>
                  <Formula tex="\dfrac{a}{b} : \dfrac{c}{d} = \dfrac{a}{b} \cdot \dfrac{d}{c} = \dfrac{a \cdot d}{b \cdot c}" />
                  <Reveal at={1} beat={beat}>
                    <p>¿Cuántas veces cabe 9/8 en 3/4? En octavos, 3/4 son 6 partes y 9/8 son 9: cabe 6/9 = 2/3 de vez.</p>
                    <Formula tex="\dfrac{3}{4} : \dfrac{9}{8} = \dfrac{3}{4} \cdot \dfrac{8}{9} = \dfrac{24}{36} = \dfrac{2}{3}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Barras de 3/4 y 9/8 en octavos: 3/4 ocupa 6 de las 9 partes de 9/8">
                    <line x1={300} y1={44} x2={300} y2={196} stroke={C.muted} strokeDasharray="4 4" />
                    <text x={300} y={36} textAnchor="middle" fontSize={13} fill={C.muted}>
                      1
                    </text>
                    {Array.from({ length: 8 }, (_, k) => (
                      <rect key={`a${k}`} x={60 + k * 30} y={70} width={30} height={34} fill={k < 6 ? `${C.curve}55` : "#fffef7"} stroke={C.curve} strokeWidth={1.2} />
                    ))}
                    <rect x={60} y={70} width={240} height={34} fill="none" stroke={C.curve} strokeWidth={2} />
                    <text x={316} y={93} fontSize={16} fontWeight={600} fill={C.curve}>
                      3/4 = 6/8
                    </text>
                    {Array.from({ length: 9 }, (_, k) => {
                      const fits = beat >= 1 && k < 6;
                      return (
                        <rect
                          key={`b${k}`}
                          x={60 + k * 30}
                          y={150}
                          width={30}
                          height={34}
                          fill={fits ? `${C.tangent}55` : `${C.secant}33`}
                          stroke={fits ? C.tangent : C.secant}
                          strokeWidth={1.2}
                        />
                      );
                    })}
                    <rect x={60} y={150} width={270} height={34} fill="none" stroke={C.secant} strokeWidth={2} />
                    <text x={346} y={173} fontSize={16} fontWeight={600} fill={C.secant}>
                      9/8
                    </text>
                    {beat >= 1 && (
                      <g>
                        <line x1={240} y1={104} x2={240} y2={150} stroke={C.tangent} strokeWidth={1.6} strokeDasharray="3 3" />
                        <path d="M60,196 v8 h180 v-8" fill="none" stroke={C.tangent} strokeWidth={2.2} />
                        <text x={150} y={228} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.tangent}>
                          6 de 9 partes = 2/3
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
              <PageHeading eyebrow="Explicar · signos y enteros">Signos y división entre entero</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Dividir entre un entero es multiplicar por su inversa 1/n:
                  </p>
                  <Formula tex="\dfrac{6}{11} : 3 = \dfrac{6}{11} \cdot \dfrac{1}{3} = \dfrac{2}{11}" />
                  <Reveal at={1} beat={beat}>
                    <p>Con números negativos se aplica la regla de los signos:</p>
                    <Formula tex="\left(-\dfrac{4}{5}\right) : \dfrac{8}{15} = -\dfrac{4}{5} \cdot \dfrac{15}{8} = -\dfrac{60}{40} = -\dfrac{3}{2}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="División de seis onceavos entre tres y de menos cuatro quintos entre ocho quinceavos">
                    <text x={50} y={48} fontSize={14} fontWeight={600} fill={C.curve}>
                      6/11 repartidos en 3 partes → 2/11 cada una
                    </text>
                    <FractionBar x={50} y={62} w={380} h={34} d={11} n={6} color={C.curve} />
                    <line x1={50 + (2 * 380) / 11} y1={56} x2={50 + (2 * 380) / 11} y2={104} stroke={C.tangent} strokeWidth={2.4} strokeDasharray="4 3" />
                    <line x1={50 + (4 * 380) / 11} y1={56} x2={50 + (4 * 380) / 11} y2={104} stroke={C.tangent} strokeWidth={2.4} strokeDasharray="4 3" />

                    {beat >= 1 && (
                      <g>
                        <text x={50} y={160} fontSize={14} fontWeight={600} fill={INK.red}>
                          4/5 = 12/15, medido en trozos de 8/15
                        </text>
                        <FractionBar x={50} y={172} w={380} h={34} d={15} n={12} color={INK.red} />
                        <path d={`M50,214 v8 h${(8 * 380) / 15} v-8`} fill="none" stroke={C.ink} strokeWidth={2} />
                        <path d={`M${50 + (8 * 380) / 15},214 v8 h${(4 * 380) / 15} v-8`} fill="none" stroke={C.ink} strokeWidth={2} strokeDasharray="4 3" />
                        <text x={50 + (4 * 380) / 15} y={242} textAnchor="middle" fontSize={14} fill={C.ink}>
                          1 vez
                        </text>
                        <text x={50 + (10 * 380) / 15} y={242} textAnchor="middle" fontSize={14} fill={C.ink}>
                          media vez
                        </text>
                        <text x={240} y={282} textAnchor="middle" fontSize={16} fontWeight={600} fill={INK.red}>
                          cabe 1,5 veces; con el signo, −3/2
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
              <PageHeading eyebrow="Explicar · frascos de perfume">¿Cuántas veces cabe?</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Dividir 1/2 entre 1/8 pregunta cuántos octavos caben en medio: caben 4.</p>
                  <Reveal at={1} beat={beat}>
                    <p>En un laboratorio, un bidón de 9/2 L llena frascos de 3/20 L:</p>
                    <Formula tex="\dfrac{9}{2} : \dfrac{3}{20} = \dfrac{9}{2} \cdot \dfrac{20}{3} = \dfrac{180}{6} = 30" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">
                      Al dividir entre un número positivo menor que 1, el cociente es mayor que el dividendo.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuatro octavos en un medio y treinta frascos de perfume">
                    <text x={44} y={38} fontSize={14} fontWeight={600} fill={C.curve}>
                      1/2 : 1/8 = 4 trozos
                    </text>
                    <FractionBar x={44} y={48} w={392} h={28} d={2} n={1} color={C.curve} />
                    <FractionBar x={44} y={84} w={392} h={28} d={8} n={4} color={C.secant} />

                    {beat >= 1 && (
                      <g>
                        <text x={44} y={146} fontSize={14} fontWeight={600} fill={C.ink}>
                          10 frascos de 3/20 L = 30/20 L = 3/2 L
                        </text>
                        {Array.from({ length: beat >= 2 ? 30 : 10 }, (_, i) => {
                          const row = Math.floor(i / 10);
                          const bx = 58 + (i % 10) * 34;
                          const by = 180 + row * 46;
                          return (
                            <Sketch
                              key={i}
                              src={PERFUME_SRC}
                              x={bx}
                              y={by}
                              w={26}
                              h={38}
                              fallback={<PerfumeFallback x={bx} y={by} />}
                            />
                          );
                        })}
                        {Array.from({ length: beat >= 2 ? 3 : 1 }, (_, row) => (
                          <text key={row} x={408} y={186 + row * 46} fontSize={14} fontWeight={600} fill={C.secant}>
                            3/2 L
                          </text>
                        ))}
                        {beat >= 2 && (
                          <text x={240} y={312} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.tangent}>
                            3 filas · 3/2 L = 9/2 L → 30 frascos
                          </text>
                        )}
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const tracks = [
          { key: "a" as const, val: state.a, label: "A = (−1/2) : (−2/3)", color: C.curve, y: 104 },
          { key: "b" as const, val: state.b, label: "B = (−3/4) : (1/2)", color: INK.red, y: 184 },
        ];

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Cocientes en la recta</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Calcula y arrastra cada punto hasta su resultado exacto:{" "}
                  <strong>A = (−1/2) : (−2/3)</strong> y <strong>B = (−3/4) : (1/2)</strong>.
                </p>
                <Note tone="blue">Cada marca de la recta equivale a 1/4. Presta atención a los signos y a invertir el divisor.</Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: situar los cocientes A y B en la recta en cuartos">
                  <g pointerEvents="none">
                    <line x1={LEFT - 14} y1={256} x2={RIGHT + 14} y2={256} stroke={C.ink} strokeWidth={1.8} />
                    <path d={`M${RIGHT + 14},256 l-8,-4 v8 z`} fill={C.ink} />
                    {Array.from({ length: MAX_Q - MIN_Q + 1 }, (_, i) => {
                      const q = MIN_Q + i;
                      const major = q % 4 === 0;
                      const px = xQ(q);
                      return (
                        <g key={q}>
                          <line x1={px} y1={72} x2={px} y2={256} stroke="#dbe2f0" strokeWidth={major ? 1.4 : 0.8} />
                          <line x1={px} y1={256 - (major ? 8 : 4)} x2={px} y2={256 + (major ? 8 : 4)} stroke={C.ink} strokeWidth={major ? 1.6 : 1} />
                        </g>
                      );
                    })}
                    {[-2, -1, 0, 1, 2].map((v) => (
                      <text key={v} x={xQ(v * 4)} y={286} textAnchor="middle" fontSize={13} fill={C.muted}>
                        {v < 0 ? `−${Math.abs(v)}` : v}
                      </text>
                    ))}
                  </g>

                  {tracks.map((tr) => {
                    const px = xQ(tr.val);
                    const color = solved ? C.tangent : tr.color;
                    return (
                      <g key={tr.key}>
                        <line x1={LEFT} y1={tr.y} x2={RIGHT} y2={tr.y} stroke={C.ink} strokeOpacity={0.18} strokeWidth={2} pointerEvents="none" />
                        <line x1={px} y1={tr.y} x2={px} y2={256} stroke={color} strokeDasharray="4 4" strokeWidth={1.4} pointerEvents="none" />
                        <circle cx={px} cy={256} r={3.5} fill={color} pointerEvents="none" />
                        <text x={LEFT} y={tr.y - 18} fontSize={13} fontWeight={600} fill={color} pointerEvents="none">
                          {tr.label}
                        </text>
                        <DraggablePoint
                          x={px}
                          y={tr.y}
                          label={tr.label}
                          color={color}
                          step={STEP_PX}
                          onMove={(mx) => {
                            const next = clampQ(MIN_Q + ((mx - LEFT) / (RIGHT - LEFT)) * (MAX_Q - MIN_Q), tr.val);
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

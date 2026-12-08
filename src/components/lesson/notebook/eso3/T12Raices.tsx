"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";
import { IsoCube, PrimeChips } from "../naturales-1eso/shared";

const LEFT = 46;
const RIGHT = 446;
const MIN_V = 0;
const MAX_V = 10;
const STEP = 0.5;
const xAt = (v: number) => LEFT + ((v - MIN_V) / (MAX_V - MIN_V)) * (RIGHT - LEFT);
const snapHalf = (px: number) => {
  const raw = MIN_V + ((px - LEFT) / (RIGHT - LEFT)) * (MAX_V - MIN_V);
  const clamped = Math.max(MIN_V, Math.min(MAX_V, raw));
  return Math.round(clamped / STEP) * STEP;
};

type State = { vals: [number, number, number]; checked: boolean };
const INITIAL: State = { vals: [1, 1, 1], checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const vals =
    Array.isArray(s.vals) && s.vals.length === 3
      ? ([0, 1, 2].map((i) => Math.round(num(s.vals![i], INITIAL.vals[i]!, MIN_V, MAX_V) * 2) / 2) as [number, number, number])
      : INITIAL.vals;
  return { vals, checked: s.checked === true };
};

/** Exponente escrito como superíndice dentro de un texto SVG. */
function Sup({ children }: { children: string }) {
  return (
    <>
      <tspan dy={-7} fontSize="0.72em">
        {children}
      </tspan>
      <tspan dy={7}>{"​"}</tspan>
    </>
  );
}

/** Reto: situar √(25/4) = 2,5, ∛(8²) = 4 y 16^(3/4) = 8 en la recta. */
export function checkRadicalsAndPowers(vals: [number, number, number]) {
  const [a, b, c] = vals;
  if (Math.abs(a - 2.5) > 1e-9) {
    return {
      ok: false,
      message: `A = √(25/4) no está en ${es(a)}. La raíz de una fracción es la raíz de arriba entre la de abajo: √25 = 5 y √4 = 2, así que A = 5/2 = 2,5.`,
    };
  }
  if (Math.abs(b - 4) > 1e-9) {
    return {
      ok: false,
      message: `B = ∛(8²) no está en ${es(b)}. Escrito como potencia es 8^(2/3): primero la raíz, ∛8 = 2, y luego el cuadrado, 2² = 4.`,
    };
  }
  if (Math.abs(c - 8) > 1e-9) {
    return {
      ok: false,
      message: `C = 16^(3/4) no está en ${es(c)}. El denominador 4 es el índice: ∜16 = 2, y el numerador 3 es el exponente: 2³ = 8.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: √(25/4) = 2,5, ∛(8²) = 8^(2/3) = 4 y 16^(3/4) = 2³ = 8.",
  };
}

export default function T12Raices() {
  const [state, setState] = useNotebookState("n3e-12", INITIAL, validate);
  const result = state.checked ? checkRadicalsAndPowers(state.vals) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Raíz n-ésima y raíces exactas",
      beats: 4,
      tutor: {
        say: ["La raíz n-ésima deshace la potencia de exponente n: si bⁿ = a, entonces ⁿ√a = b."],
        doubts: [
          {
            id: "dos-raices",
            label: "¿Por qué √9 es solo 3 y no −3?",
            message: "El número 9 tiene dos raíces cuadradas (3 y −3), pero el símbolo √9 designa únicamente la raíz positiva.",
          },
          {
            id: "fraccion",
            label: "¿Y la raíz de una fracción?",
            message: "Se hace la raíz del numerador y la del denominador: √(49/16) = √49 / √16 = 7/4.",
          },
        ],
      },
    },
    {
      title: "Radicales y potencias fraccionarias",
      beats: 3,
      tutor: {
        say: ["Todo radical se puede escribir como una potencia de exponente fraccionario: el índice pasa al denominador."],
        doubts: [
          {
            id: "como-calcular",
            label: "¿Cómo calculo 27^(2/3)?",
            message: "Haz primero la raíz cúbica (∛27 = 3) y luego eleva al cuadrado: 3² = 9.",
          },
        ],
      },
    },
    {
      title: "Raíz entera y aproximación",
      beats: 3,
      tutor: {
        say: ["Si el radicando no es una potencia perfecta, encuádralo entre dos potencias seguidas para hallar su raíz entera."],
        doubts: [
          {
            id: "irracional",
            label: "¿√40 se puede escribir como fracción?",
            message: "No: su desarrollo decimal (6,32455…) es infinito sin periodo; es un número irracional.",
          },
        ],
      },
    },
    {
      title: "Sitúa cada expresión en la recta",
      done: solved,
      tutor: {
        say: ["Calcula el valor exacto de cada radical o potencia fraccionaria y colócalo sobre la recta."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "En a^(m/n) haz primero la raíz de índice n y después eleva a m. Por ejemplo, ∜16 = 2 porque 2⁴ = 16.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-12"
      title="Raíces y potencias fraccionarias"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const figOpacity = beat >= 3 ? 0.3 : 1;
          return (
            <>
              <PageHeading eyebrow="Explicar · inversa de la potencia">Raíz n-ésima y raíces exactas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Si bⁿ = a, la <strong>raíz n-ésima</strong> de a es b: la raíz deshace la potencia. Un cuadrado de 25 casillas tiene lado 5:
                    </p>
                    <Formula tex="\sqrt{25} = 5 \quad \text{porque} \quad 5^2 = 25" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Un cubo de 8 cubitos tiene arista 2:</p>
                    <Formula tex="\sqrt[3]{8} = 2 \quad \text{porque} \quad 2^3 = 8" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      √9 = 3: el símbolo da solo la raíz positiva. Un negativo no tiene raíz de índice par, pero sí de índice impar: ∛(−8) = −2.
                    </Note>
                  </Reveal>
                  <Reveal at={3} beat={beat}>
                    <p>Si el número es grande, descompón en primos y haz grupos de tantos factores como indique el índice:</p>
                    <Formula tex="\sqrt{900} = \sqrt{2^2 \cdot 3^2 \cdot 5^2} = 2 \cdot 3 \cdot 5 = 30" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuadrado de 25 casillas con lado 5 y cubo de 8 cubitos con arista 2">
                    <g opacity={figOpacity}>
                      {Array.from({ length: 25 }, (_, i) => (
                        <rect
                          key={i}
                          x={60 + (i % 5) * 30}
                          y={40 + Math.floor(i / 5) * 30}
                          width={30}
                          height={30}
                          fill={`${C.curve}30`}
                          stroke={C.curve}
                          strokeWidth={1.2}
                        />
                      ))}
                      <text x={135} y={210} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.curve}>
                        5
                      </text>
                      <text x={48} y={120} textAnchor="end" fontSize={15} fontWeight={600} fill={C.curve}>
                        5
                      </text>
                      <text x={135} y={238} textAnchor="middle" fontSize={14} fill={C.curve}>
                        25 casillas → √25 = 5
                      </text>
                    </g>

                    {beat >= 1 && (
                      <g opacity={figOpacity}>
                        <IsoCube x={300} y={85} n={2} u={50} color={C.point} />
                        <text x={350} y={206} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.point}>
                          2
                        </text>
                        <text x={372} y={238} textAnchor="middle" fontSize={14} fill={C.point}>
                          8 cubitos → ∛8 = 2
                        </text>
                      </g>
                    )}

                    {beat === 2 && (
                      <text x={240} y={288} textAnchor="middle" fontSize={14} fill={INK.red}>
                        √(−9) no existe en ℝ · ∛(−8) = −2
                      </text>
                    )}

                    {beat >= 3 && (
                      <g>
                        {[2, 3, 5].map((p, i) => (
                          <g key={p}>
                            <rect x={36 + i * 76} y={262} width={64} height={36} rx={8} fill="none" stroke={C.muted} strokeDasharray="4 3" />
                            <PrimeChips x={40 + i * 76} y={280} primes={[p, p]} r={12} />
                          </g>
                        ))}
                        <text x={272} y={286} fontSize={15} fontWeight={600} fill={C.tangent}>
                          → 2 · 3 · 5 = 30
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
          const cx = 110;
          const cy = 92;
          const u = 36;
          return (
            <>
              <PageHeading eyebrow="Explicar · exponente racional">Radicales y potencias fraccionarias</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Como a<sup>1/2</sup> · a<sup>1/2</sup> = a<sup>1</sup>, elevar a 1/2 es hacer la raíz cuadrada. En general, el índice pasa al denominador:
                    </p>
                    <Formula tex="\sqrt[n]{a} = a^{1/n} \qquad \sqrt[3]{27} = 27^{1/3} = 3" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si el radicando lleva exponente m, ese exponente pasa al numerador:</p>
                    <Formula tex="\sqrt[n]{a^m} = a^{m/n} \qquad 27^{2/3} = \left(\sqrt[3]{27}\right)^2 = 3^2 = 9" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Así los radicales se operan con las reglas de las potencias: en un producto de igual base se suman los exponentes.</p>
                    <Formula tex="\sqrt{3} \cdot \sqrt[4]{3} = 3^{1/2 + 1/4} = 3^{3/4} = \sqrt[4]{3^3}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cubo de 27 cubitos: su arista es 27 elevado a 1/3 y una cara es 27 elevado a 2/3">
                    <g opacity={beat >= 2 ? 0.3 : 1}>
                      <IsoCube x={cx} y={cy} n={3} u={u} color={C.curve} />
                      {beat >= 1 && (
                        <rect x={cx} y={cy} width={3 * u} height={3 * u} fill={`${C.tangent}55`} stroke={C.tangent} strokeWidth={2.4} />
                      )}
                      <line x1={cx} y1={cy + 3 * u + 10} x2={cx + 3 * u} y2={cy + 3 * u + 10} stroke={C.point} strokeWidth={2} />
                      <text x={cx + 1.5 * u} y={cy + 3 * u + 30} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.point}>
                        3
                      </text>
                      <text x={300} y={96} fontSize={14} fill={C.muted}>
                        27 cubitos
                      </text>
                      <text x={300} y={122} fontSize={15} fontWeight={600} fill={C.point}>
                        arista = 27<Sup>1/3</Sup> = 3
                      </text>
                      {beat >= 1 && (
                        <>
                          <text x={300} y={160} fontSize={14} fill={C.muted}>
                            una cara: 3² = 9
                          </text>
                          <text x={300} y={186} fontSize={15} fontWeight={600} fill={C.tangent}>
                            cara = 27<Sup>2/3</Sup> = 9
                          </text>
                        </>
                      )}
                    </g>

                    {beat >= 2 && (
                      <g>
                        <rect x={80} y={262} width={160} height={18} fill={`${C.curve}44`} stroke={C.curve} strokeWidth={1.4} />
                        <rect x={240} y={262} width={80} height={18} fill={`${C.secant}44`} stroke={C.secant} strokeWidth={1.4} />
                        <text x={160} y={254} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.curve}>
                          √3 = 3<Sup>1/2</Sup>
                        </text>
                        <text x={280} y={254} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.secant}>
                          ∜3 = 3<Sup>1/4</Sup>
                        </text>
                        <line x1={80} y1={280} x2={400} y2={280} stroke={C.ink} strokeWidth={1.4} />
                        {[0, 1, 2, 3, 4].map((q) => (
                          <g key={q}>
                            <line x1={80 + q * 80} y1={274} x2={80 + q * 80} y2={286} stroke={C.ink} />
                            <text x={80 + q * 80} y={300} textAnchor="middle" fontSize={12} fill={C.muted}>
                              {["0", "1/4", "1/2", "3/4", "1"][q]}
                            </text>
                          </g>
                        ))}
                        <text x={320} y={316} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.tangent}>
                          juntos: 3<Sup>3/4</Sup>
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
          const cube = beat >= 2;
          const lo = cube ? 3 : 6;
          const target = cube ? Math.cbrt(50) : Math.sqrt(40);
          const xN = (n: number) => 56 + n * 46;
          return (
            <>
              <PageHeading eyebrow="Explicar · cuando no es exacta">Raíz entera y aproximación</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si un número no es un cuadrado perfecto, su raíz queda entre dos enteros consecutivos:</p>
                    <Formula tex="6^2 = 36 < 40 < 49 = 7^2 \;\Rightarrow\; 6 < \sqrt{40} < 7" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      La <strong>raíz entera</strong> de 40 es 6, con resto 40 − 6² = 4. Con calculadora, √40 ≈ 6,32: sus decimales no terminan ni se repiten.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Con las raíces cúbicas se encuadra entre cubos:</p>
                    <Formula tex="3^3 = 27 < 50 < 64 = 4^3 \;\Rightarrow\; 3 < \sqrt[3]{50} < 4" />
                  </Reveal>
                </div>
                <div>
                  <svg
                    className="nb-graph"
                    viewBox="0 0 480 320"
                    role="img"
                    aria-label={cube ? "Raíz cúbica de 50 entre 3 y 4 en la recta de cubos" : "Raíz de 40 entre 6 y 7 en la recta de cuadrados"}
                  >
                    <rect x={xN(lo)} y={152} width={46} height={24} fill={`${C.secant}33`} />
                    <line x1={38} y1={164} x2={442} y2={164} stroke={C.ink} strokeWidth={1.6} />
                    {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                      <g key={n}>
                        <line x1={xN(n)} y1={158} x2={xN(n)} y2={170} stroke={C.ink} />
                        <text x={xN(n)} y={190} textAnchor="middle" fontSize={13} fill={C.ink}>
                          {n}
                        </text>
                        <text
                          x={xN(n)}
                          y={142}
                          textAnchor="middle"
                          fontSize={12}
                          fontWeight={n === lo || n === lo + 1 ? 700 : 400}
                          fill={n === lo || n === lo + 1 ? C.secant : C.muted}
                        >
                          {cube ? n ** 3 : n * n}
                        </text>
                      </g>
                    ))}
                    <text x={30} y={142} textAnchor="end" fontSize={12} fill={C.muted}>
                      {cube ? "n³" : "n²"}
                    </text>
                    <text x={30} y={190} textAnchor="end" fontSize={12} fill={C.muted}>
                      n
                    </text>
                    {beat >= 1 && (
                      <>
                        <circle cx={xN(target)} cy={164} r={6} fill={C.point} />
                        <line x1={xN(target)} y1={210} x2={xN(target)} y2={172} stroke={C.point} strokeWidth={1.4} />
                        <text x={xN(target)} y={228} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.point}>
                          {cube ? "∛50 ≈ 3,68" : "√40 ≈ 6,32"}
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const items = [
          { label: "A", y: 82 },
          { label: "B", y: 148 },
          { label: "C", y: 214 },
        ];

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Sitúa cada expresión en la recta</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Arrastra A, B y C sobre la recta numérica hasta su valor exacto:</p>
                <Formula tex="A = \sqrt{\dfrac{25}{4}} \qquad B = \sqrt[3]{8^2} \qquad C = 16^{3/4}" />
                <Note tone="blue">Cada marca pequeña vale 0,5.</Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: situar raíces y potencias fraccionarias en la recta">
                  <line x1={LEFT - 12} y1={270} x2={RIGHT + 14} y2={270} stroke={C.ink} strokeWidth={1.8} pointerEvents="none" />
                  <path d={`M${RIGHT + 14},270 l-8,-4 v8 z`} fill={C.ink} pointerEvents="none" />
                  {Array.from({ length: 21 }, (_, k) => {
                    const v = MIN_V + k * STEP;
                    const isInt = k % 2 === 0;
                    const px = xAt(v);
                    return (
                      <g key={k} pointerEvents="none">
                        <line
                          x1={px}
                          y1={isInt ? 44 : 264}
                          x2={px}
                          y2={276}
                          stroke={isInt ? "#cbd5e6" : C.ink}
                          strokeWidth={isInt ? 1.1 : 0.8}
                        />
                        {isInt && (
                          <text x={px} y={296} textAnchor="middle" fontSize={13} fill={C.ink}>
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
                        {/* Solo la letra, encima del asa: el valor se lee en la recta, no en el rótulo. */}
                        <text x={cx} y={item.y - 16} textAnchor="middle" fontSize={14} fontWeight={600} fill={color} pointerEvents="none">
                          {item.label}
                        </text>
                        <DraggablePoint
                          x={cx}
                          y={item.y}
                          label={`Valor ${item.label}`}
                          color={color}
                          step={(RIGHT - LEFT) / 20}
                          onMove={(mx) =>
                            setState((s) => {
                              const next = [...s.vals] as [number, number, number];
                              next[idx] = snapHalf(mx);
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

"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

import { hsub } from "../svg-sub";
const CILINDRO_SRC = "/lesson/notebook/algebra-2-4esoa/lata-cilindro.png";
const MARCO_SRC = "/lesson/notebook/algebra-2-4esoa/marco-rectangulo.png";

function CilindroFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <ellipse cx={x} cy={y - 16} rx={18} ry={6} fill="#ecebfc" stroke={C.ink} strokeWidth={1.6} />
      <path d={`M${x - 18},${y - 16} V${y + 16} A18,6 0 0,0 ${x + 18},${y + 16} V${y - 16}`} fill="#ecebfc" stroke={C.ink} strokeWidth={1.6} />
    </g>
  );
}

function MarcoFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 22} y={y - 14} width={44} height={28} rx={3} fill="#ecebfc" stroke={C.ink} strokeWidth={1.6} />
      <rect x={x - 15} y={y - 8} width={30} height={16} fill="#ffffff" stroke={C.curve} strokeWidth={1.2} />
    </g>
  );
}

/** Formatea un polinomio c2·x² + c1·x + c0 en notación española. */
export function formatPoly4Deg2(c2: number, c1: number, c0: number) {
  const parts: string[] = [];
  const push = (coef: number, lit: string) => {
    if (coef === 0) return;
    const abs = Math.abs(coef);
    const numTxt = lit === "" || abs !== 1 ? es(abs) : "";
    const body = `${numTxt}${lit}`;
    if (parts.length === 0) {
      parts.push(coef < 0 ? `−${body}` : body);
    } else {
      parts.push(coef < 0 ? `− ${body}` : `+ ${body}`);
    }
  };
  push(c2, "x²");
  push(c1, "x");
  push(c0, "");
  return parts.length > 0 ? parts.join(" ") : "0";
}

const BAR_MIN = -6;
const BAR_MAX = 6;
const BAR_ZERO = 216;
const BAR_STEP = 11;
const colX = (i: number) => 116 + i * 124;
const yBar = (v: number) => BAR_ZERO - v * BAR_STEP;

type State = { c2: number; c1: number; c0: number; checked: boolean };
const INITIAL: State = { c2: 0, c1: 0, c0: 1, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    c2: Math.round(num(s.c2, INITIAL.c2, BAR_MIN, BAR_MAX)),
    c1: Math.round(num(s.c1, INITIAL.c1, BAR_MIN, BAR_MAX)),
    c0: Math.round(num(s.c0, INITIAL.c0, BAR_MIN, BAR_MAX)),
    checked: s.checked === true,
  };
};

/**
 * Validador puro del reto:
 *   (x − 1)(x + 1) + (x − 2)² − 3 = (x² − 1) + (x² − 4x + 4) − 3 = 2x² − 4x.
 */
export function checkSecondDegreeExpr4(c2: number, c1: number, c0: number) {
  if (c2 !== 2) {
    return {
      ok: false,
      message: `El coeficiente de x² es ${es(c2)}, pero (x − 1)(x + 1) = x² − 1 y (x − 2)² = x² − 4x + 4 suman x² + x² = 2x².`,
    };
  }
  if (c1 !== -4) {
    return {
      ok: false,
      message: `En x falta el doble producto de (x − 2)²: −2 · x · 2 = −4x (y marcas ${es(c1)}x).`,
    };
  }
  if (c0 !== 0) {
    return {
      ok: false,
      message: `Los términos numéricos son −1 + 4 − 3 = 0, pero marcas ${es(c0)}.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: (x − 1)(x + 1) + (x − 2)² − 3 = (x² − 1) + (x² − 4x + 4) − 3 = 2x² − 4x.",
  };
}

export default function A40ExpresionesSegundoGrado() {
  const [state, setState] = useNotebookState("n4a-40", INITIAL, validate);
  const result = state.checked ? checkSecondDegreeExpr4(state.c2, state.c1, state.c0) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Efectuar productos y cuadrados",
      beats: 3,
      tutor: {
        say: ["Desarrolla primero los cuadrados y los productos, cambia los signos al quitar paréntesis y reduce los semejantes."],
        doubts: [
          {
            id: "doble-producto",
            label: "¿Por qué (x + 5)² no es x² + 25?",
            message: "Porque (x + 5)(x + 5) = x² + 5x + 5x + 25 = x² + 10x + 25: siempre aparece el doble producto 10x.",
          },
        ],
      },
    },
    {
      title: "Con denominadores y cuadrados",
      beats: 3,
      tutor: {
        say: ["Multiplica primero todos los términos por el m.c.m. y después desarrolla los cuadrados y productos."],
        doubts: [
          {
            id: "orden-den",
            label: "¿Se desarrolla el cuadrado antes o después de quitar denominadores?",
            message: "Puedes hacer cualquiera de los dos, pero quitar denominadores primero evita trabajar con fracciones dentro de los cuadrados.",
          },
        ],
      },
    },
    {
      title: "Traducir problemas a grado 2",
      beats: 3,
      tutor: {
        say: ["Expresa todas las medidas con una sola letra antes de multiplicar o elevar al cuadrado."],
        doubts: [
          {
            id: "pares",
            label: "¿Por qué dos pares consecutivos son 2x y 2x + 2?",
            message: "Todo número par es múltiplo de 2 (2x), y de un par al siguiente par se suman 2 unidades, no 1.",
          },
        ],
      },
    },
    {
      title: "Reto: simplifica (x − 1)(x + 1) + (x − 2)² − 3",
      done: solved,
      tutor: {
        say: ["Desarrolla la suma por diferencia y el cuadrado de la resta y ajusta las tres barras de coeficientes."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "(x − 1)(x + 1) = x² − 1 y (x − 2)² = x² − 4x + 4. Al sumar y restar 3 se cancelan los números (−1 + 4 − 3 = 0).",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-40"
      title="Expresiones de segundo grado"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar; orden y doble producto">Efectuar productos y cuadrados</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Orden para operar: 1) desarrolla <strong>cuadrados y productos</strong>, 2) quita paréntesis vigilando los signos, 3) reduce los semejantes.
                    </p>
                    <Formula tex="(x + 5)^2 - 2(x + 1)(x - 3)" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="= (x^2 + 10x + 25) - 2(x^2 - 2x - 3)" />
                    <Formula tex="= x^2 + 10x + 25 - 2x^2 + 4x + 6 = -x^2 + 14x + 31" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      <span style={{ color: INK.red }}>{"(x + 5)² ≠ x² + 25"}</span> y <span style={{ color: INK.red }}>{"(x − 2)² = x² − 4x + 4 ≠ x² − 4"}</span>: nunca olvides el doble producto.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Desarrollo de (x + 5)² − 2(x + 1)(x − 3) paso a paso">
                    <rect x={36} y={32} width={196} height={86} rx={10} fill={`${C.curve}16`} stroke={C.curve} strokeWidth={1.7} />
                    <text x={134} y={58} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.curve}>
                      {hsub("(x + 5)²")}
                    </text>
                    <text x={134} y={92} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.ink}>
                      {hsub("x² + 10x + 25")}
                    </text>

                    <text x={246} y={80} textAnchor="middle" fontSize={20} fontWeight={700} fill={INK.red}>
                      −
                    </text>

                    <rect x={260} y={32} width={184} height={86} rx={10} fill={`${INK.red}14`} stroke={INK.red} strokeWidth={1.7} />
                    <text x={352} y={58} textAnchor="middle" fontSize={14} fontWeight={600} fill={INK.red}>
                      2(x + 1)(x − 3)
                    </text>
                    <text x={352} y={92} textAnchor="middle" fontSize={15} fontWeight={700} fill={INK.red}>
                      {hsub(beat >= 1 ? "−2x² + 4x + 6" : "2(x² − 2x − 3)")}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={60} y={144} width={360} height={58} rx={10} fill={`${C.tangent}18`} stroke={C.tangent} strokeWidth={1.8} />
                        <text x={240} y={169} textAnchor="middle" fontSize={14} fill={C.tangent}>
                          {hsub("Reducimos grados (1 − 2)x² + (10 + 4)x + (25 + 6):")}
                        </text>
                        <text x={240} y={192} textAnchor="middle" fontSize={17} fontWeight={700} fill={C.tangent}>
                          {hsub("−x² + 14x + 31")}
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={60} y={226} width={360} height={60} rx={10} fill={`${INK.red}10`} stroke={INK.red} strokeWidth={1.5} />
                        <text x={240} y={252} textAnchor="middle" fontSize={14} fontWeight={600} fill={INK.red}>
                          {hsub("¡Cuidado! (x − 2)² = x² − 4x + 4")}
                        </text>
                        <text x={240} y={274} textAnchor="middle" fontSize={13} fill={C.muted}>
                          {hsub("x² − 4 corresponde a (x + 2)(x − 2), no al cuadrado")}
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
              <PageHeading eyebrow="Explicar; quitar denominadores primero">Con denominadores y cuadrados</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Igual que en primer grado: multiplica toda la expresión por el <strong>m.c.m.</strong> de los denominadores (aquí 4):
                    </p>
                    <Formula tex="4\left[\dfrac{(x - 1)^2}{2} - \dfrac{(x + 2)(x - 2)}{4} - \dfrac{3}{4}\right]" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Al simplificar cada denominador queda:</p>
                    <Formula tex="= 2(x - 1)^2 - (x + 2)(x - 2) - 3" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Desarrolla y reduce:</p>
                    <Formula tex="= 2(x^2 - 2x + 1) - (x^2 - 4) - 3 = 2x^2 - 4x + 2 - x^2 + 4 - 3 = x^2 - 4x + 3" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Simplificación multiplicando por 4 de una expresión de segundo grado con denominadores">
                    {[
                      { x: 36, w: 136, orig: "(x − 1)² / 2", mult: "2(x − 1)²", dev: "2x² − 4x + 2", col: C.curve },
                      { x: 184, w: 156, orig: "− (x+2)(x−2)/4", mult: "−(x + 2)(x − 2)", dev: "−x² + 4", col: INK.red },
                      { x: 352, w: 92, orig: "− 3 / 4", mult: "−3", dev: "−3", col: C.point },
                    ].map((blk) => (
                      <g key={blk.orig}>
                        <rect x={blk.x} y={40} width={blk.w} height={134} rx={9} fill={`${blk.col}14`} stroke={blk.col} strokeWidth={1.6} />
                        <text x={blk.x + blk.w / 2} y={70} textAnchor="middle" fontSize={13} fontWeight={600} fill={blk.col}>
                          {blk.orig}
                        </text>
                        {beat >= 1 && (
                          <text x={blk.x + blk.w / 2} y={110} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink}>
                            {blk.mult}
                          </text>
                        )}
                        {beat >= 2 && (
                          <text x={blk.x + blk.w / 2} y={150} textAnchor="middle" fontSize={13} fontWeight={600} fill={blk.col}>
                            {blk.dev}
                          </text>
                        )}
                      </g>
                    ))}

                    {beat >= 2 && (
                      <g>
                        <rect x={76} y={208} width={328} height={64} rx={10} fill={`${C.tangent}18`} stroke={C.tangent} strokeWidth={1.8} />
                        <text x={240} y={235} textAnchor="middle" fontSize={14} fill={C.tangent}>
                          Sumando los tres resultados (× 4):
                        </text>
                        <text x={240} y={259} textAnchor="middle" fontSize={18} fontWeight={700} fill={C.tangent}>
                          {hsub("x² − 4x + 3")}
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
              <PageHeading eyebrow="Explicar; una sola incógnita">Traducir problemas a grado 2</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Expresa todas las cantidades con <strong>una sola letra</strong> antes de operar:
                    </p>
                    <Formula tex="\text{Pares consecutivos: } 2x \text{ y } 2x + 2 \Rightarrow 2x(2x + 2) = 4x^2 + 4x" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En geometría, áreas y teorema de Pitágoras:</p>
                    <Formula tex="\text{Cilindro } h = 15\text{ cm: } A = 2\pi r^2 + 30\pi r" />
                    <Formula tex="\text{Rectángulo } l + a = 11: \; A = x(11 - x) = 11x - x^2" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">
                      Catetos <strong>x</strong> y <strong>x + 5</strong> → cuadrado de la hipotenusa: <strong>x² + (x + 5)² = 2x² + 10x + 25</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cilindro de altura 15 cm, rectángulo de suma de lados 11 y triángulo de catetos x y x + 5">
                    <rect x={36} y={32} width={408} height={58} rx={9} fill={`${C.curve}12`} stroke={C.curve} strokeWidth={1.5} />
                    <text x={240} y={56} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.curve}>
                      Producto de dos pares consecutivos: 2x · (2x + 2)
                    </text>
                    <text x={240} y={78} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.ink}>
                      {hsub("= 4x² + 4x (no 4x² + 2x ni 2x² + 2x)")}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={36} y={108} width={196} height={96} rx={10} fill="#f8fafc" stroke={C.point} strokeWidth={1.5} />
                        <Sketch
                          src={CILINDRO_SRC}
                          x={84}
                          y={156}
                          w={48}
                          fallback={<CilindroFallback x={84} y={156} />}
                        />
                        <text x={172} y={142} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.point}>
                          h = 15 cm
                        </text>
                        <text x={172} y={168} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.ink}>
                          {hsub("2πr² + 30πr")}
                        </text>

                        <rect x={248} y={108} width={196} height={96} rx={10} fill="#f8fafc" stroke={C.tangent} strokeWidth={1.5} />
                        <Sketch
                          src={MARCO_SRC}
                          x={300}
                          y={156}
                          w={54}
                          fallback={<MarcoFallback x={300} y={156} />}
                        />
                        <text x={386} y={142} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.tangent}>
                          l + a = 11
                        </text>
                        <text x={386} y={168} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.ink}>
                          {hsub("A = 11x − x²")}
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={36} y={224} width={408} height={66} rx={10} fill={`${C.tangent}14`} stroke={C.tangent} strokeWidth={1.6} />
                        <text x={240} y={250} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.tangent}>
                          Pitágoras con catetos x y x + 5:
                        </text>
                        <text x={240} y={274} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.ink}>
                          {hsub("h² = x² + (x + 5)² = 2x² + 10x + 25")}
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const exprText = formatPoly4Deg2(state.c2, state.c1, state.c0);
        const bars = [
          { label: "x²", unit: "x²", val: state.c2, key: "c2" as const },
          { label: "x", unit: "x", val: state.c1, key: "c1" as const },
          { label: "1", unit: "", val: state.c0, key: "c0" as const },
        ];

        // Comprobación en x = 3: (3-1)(3+1) + (3-2)^2 - 3 = 8 + 1 - 3 = 6
        const targetAt3 = 6;
        const userAt3 = state.c2 * 9 + state.c1 * 3 + state.c0;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">
              Simplifica (x − 1)(x + 1) + (x − 2)² − 3
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Desarrolla cada parte y arrastra las tres barras de coeficientes hasta formar el polinomio reducido.
                </p>
                <Note tone="blue">
                  Tu polinomio: <strong>{exprText}</strong>; En x = 3: original = <strong>{es(targetAt3)}</strong>, el tuyo = <strong>{es(userAt3)}</strong>.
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
                  aria-label="Reto: desarrollar y reducir (x − 1)(x + 1) + (x − 2)² − 3 con barras de coeficientes"
                >
                  <g pointerEvents="none">
                    <rect x={36} y={24} width={180} height={60} rx={8} fill={`${C.curve}16`} stroke={C.curve} strokeWidth={1.5} />
                    <text x={126} y={47} textAnchor="middle" fontSize={13} fill={C.curve}>
                      Suma por diferencia
                    </text>
                    <text x={126} y={70} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.ink}>
                      (x − 1)(x + 1)
                    </text>

                    <text x={228} y={60} textAnchor="middle" fontSize={18} fontWeight={700} fill={C.ink}>
                      +
                    </text>

                    <rect x={240} y={24} width={140} height={60} rx={8} fill={`${C.point}16`} stroke={C.point} strokeWidth={1.5} />
                    <text x={310} y={47} textAnchor="middle" fontSize={13} fill={C.point}>
                      Cuadrado
                    </text>
                    <text x={310} y={70} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.ink}>
                      {hsub("(x − 2)²")}
                    </text>

                    <rect x={392} y={24} width={54} height={60} rx={8} fill={`${INK.red}14`} stroke={INK.red} strokeWidth={1.5} />
                    <text x={419} y={60} textAnchor="middle" fontSize={16} fontWeight={700} fill={INK.red}>
                      − 3
                    </text>

                    <line x1={54} y1={BAR_ZERO} x2={436} y2={BAR_ZERO} stroke={C.ink} strokeOpacity={0.35} strokeWidth={1.6} />
                    <text x={44} y={BAR_ZERO + 4} textAnchor="end" fontSize={12} fill={C.muted}>
                      0
                    </text>
                  </g>

                  {bars.map((bar, i) => {
                    const cx = colX(i);
                    const val = bar.val;
                    const topY = val >= 0 ? yBar(val) : BAR_ZERO;
                    const h = Math.abs(val) * BAR_STEP;
                    const col = solved ? C.tangent : val < 0 ? INK.red : C.curve;
                    return (
                      <g key={bar.label}>
                        <line
                          x1={cx}
                          y1={yBar(BAR_MAX)}
                          x2={cx}
                          y2={yBar(BAR_MIN)}
                          stroke="#e3e5f3"
                          strokeWidth={3}
                          pointerEvents="none"
                        />
                        <text x={cx} y={302} textAnchor="middle" fontSize={13} fill={C.muted} pointerEvents="none">
                          término {bar.label}
                        </text>
                        {h > 0 && (
                          <rect
                            x={cx - 18}
                            y={topY}
                            width={36}
                            height={h}
                            rx={4}
                            fill={`${col}38`}
                            stroke={col}
                            strokeWidth={1.6}
                            pointerEvents="none"
                          />
                        )}
                        <text
                          x={cx + 26}
                          y={yBar(val) + 5}
                          textAnchor="start"
                          fontSize={14}
                          fontWeight={600}
                          fill={col}
                          pointerEvents="none"
                        >
                          {es(val)}
                          {bar.unit}
                        </text>
                        <DraggablePoint
                          x={cx}
                          y={yBar(val)}
                          label={`Coeficiente de ${bar.label}`}
                          color={solved ? C.tangent : C.point}
                          step={BAR_STEP}
                          onMove={(_, py) => {
                            const nextVal = Math.max(BAR_MIN, Math.min(BAR_MAX, Math.round((BAR_ZERO - py) / BAR_STEP)));
                            setState((s) => ({
                              ...s,
                              [bar.key]: nextVal,
                              checked: false,
                            }));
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

"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, INK, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve } from "../kit";
import { plainRelation } from "../format";
import { es, Feedback, num } from "../derivadas-1bach/shared";

type State = { m: number; x: number; checked: boolean };
const INITIAL: State = { m: 1, x: 1, checked: false };

const MIN_M = 1;
const MAX_M = 24;
const MIN_X = -2;
const MAX_X = 8;

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    m: Math.round(num(s.m, INITIAL.m, MIN_M, MAX_M)),
    x: Math.round(num(s.x, INITIAL.x, MIN_X, MAX_X)),
    checked: s.checked === true,
  };
};

/**
 * Validador puro del reto de 1.º grado con paréntesis y denominadores:
 *   (x + 1)/4 − (2x − 3)/6 = 1/3
 * Paso 1: m = m.c.m.(4, 6, 3) = 12 ⇒ 3(x + 1) − 2(2x − 3) = 4
 * Paso 2: 3x + 3 − 4x + 6 = 4 ⇒ −x + 9 = 4 ⇒ x = 5.
 */
export function checkFirstDegree4Eso(m: number, x: number) {
  if (m !== 12) {
    if (m % 12 === 0) {
      return {
        ok: false,
        message: `Multiplicar por ${es(m)} elimina los denominadores, pero el mínimo común múltiplo de 4, 6 y 3 es 12.`,
      };
    }
    return {
      ok: false,
      message: `El factor m = ${es(m)} no elimina todos los denominadores (4, 6 y 3). Ajusta m = m.c.m.(4, 6, 3) = 12.`,
    };
  }
  const left = 3 * (x + 1) - 2 * (2 * x - 3);
  if (left !== 4) {
    return {
      ok: false,
      message: `Con m = 12 queda 3(x + 1) − 2(2x − 3) = 4. Para x = ${es(x)}, el primer miembro vale ${es(left)} en lugar de 4.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: con m = 12 queda 3(x + 1) − 2(2x − 3) = 4 → 3x + 3 − 4x + 6 = 4 → −x = −5 → x = 5.",
  };
}

const SLIDE_LEFT = 86;
const SLIDE_RIGHT = 442;
const xM = (m: number) => SLIDE_LEFT + ((m - MIN_M) / (MAX_M - MIN_M)) * (SLIDE_RIGHT - SLIDE_LEFT);
const xVal = (x: number) => SLIDE_LEFT + ((x - MIN_X) / (MAX_X - MIN_X)) * (SLIDE_RIGHT - SLIDE_LEFT);

// Escala fija [-4, 24] para comparar primer y segundo miembro al arrastrar m y x.
const BAR_MIN = -4;
const BAR_MAX = 24;
const BAR_LEFT = 86;
const BAR_RIGHT = 442;
const xBar = (v: number) =>
  BAR_LEFT + ((Math.max(BAR_MIN, Math.min(BAR_MAX, v)) - BAR_MIN) / (BAR_MAX - BAR_MIN)) * (BAR_RIGHT - BAR_LEFT);

export default function A42EcuacionesPrimerGrado() {
  const [state, setState] = useNotebookState("n4a-42", INITIAL, validate);
  const result = state.checked ? checkFirstDegree4Eso(state.m, state.x) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Equilibrio y forma ax + b = 0",
      beats: 3,
      tutor: {
        say: ["Hacer la misma operación en ambos miembros conserva las soluciones, como mantener equilibrada una balanza."],
        doubts: [
          {
            id: "pasar",
            label: "¿Por qué «pasar sumando o restando» cambia el signo?",
            message: "Porque restar o sumar el mismo número en los dos miembros anula el término en un lado y aparece con signo opuesto en el otro.",
          },
        ],
      },
    },
    {
      title: "Los seis pasos con denominadores",
      beats: 3,
      tutor: {
        say: ["Multiplica todos los términos por el m.c.m. (incluidos los números enteros) y vigila los signos menos delante de cada fracción."],
        doubts: [
          {
            id: "menos-frac",
            label: "¿Por qué −9(x + 5) da −9x − 45?",
            message: "Porque la raya de fracción agrupa a todo (x + 5): al multiplicar por −9, el signo menos afecta a los dos sumandos.",
          },
        ],
      },
    },
    {
      title: "Una, ninguna o infinitas soluciones",
      beats: 3,
      tutor: {
        say: ["Al agrupar ax + b = cx + d en (a − c)x = d − b, si a = c la x desaparece: o no hay solución (3 = 2) o es identidad (0 = 0)."],
        doubts: [
          {
            id: "paralelas",
            label: "¿Cómo se distinguen gráficamente?",
            message: "Una solución: dos rectas que se cortan en un punto. Sin solución: paralelas que nunca se cruzan. Infinitas: rectas coincidentes.",
          },
        ],
      },
    },
    {
      title: "Reto: resuelve (x + 1)/4 − (2x − 3)/6 = 1/3",
      done: solved,
      tutor: {
        say: ["Elige primero m = m.c.m.(4, 6, 3) y después arrastra x hasta igualar los dos miembros."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Con m = 12 obtienes 3(x + 1) − 2(2x − 3) = 4, es decir, 9 − x = 4.",
          },
        ],
      },
    },
  ];

  const m = state.m;
  const x = state.x;
  const cleanMcm = m === 12;
  const mColor = cleanMcm ? C.tangent : C.curve;
  const xColor = solved ? C.tangent : C.point;
  const leftVal = (m * (x + 1)) / 4 - (m * (2 * x - 3)) / 6;
  const rightVal = m / 3;

  const eqDisplay =
    m === 1
      ? "(x + 1)/4 − (2x − 3)/6 = 1/3"
      : m === 12
        ? "3(x + 1) − 2(2x − 3) = 4"
        : m === 24
          ? "6(x + 1) − 4(2x − 3) = 8"
          : `${es(m)}·(x + 1)/4 − ${es(m)}·(2x − 3)/6 = ${es(m)}/3`;

  return (
    <Notebook
      lessonId="n4a-42"
      title="Ecuaciones de primer grado"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · transformaciones equivalentes">Equilibrio y forma ax + b = 0</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Una ecuación funciona como una <strong>balanza en equilibrio</strong>: si haces lo mismo en ambos platos, las soluciones no cambian.
                  </p>
                  <Formula tex="2x + 3 = 9" />
                  <Reveal at={1} beat={beat}>
                    <p>Restamos 3 en los dos miembros y dividimos entre 2:</p>
                    <Formula tex="2x = 6 \;\Rightarrow\; x = 3" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">
                      Tras simplificar, toda ecuación de primer grado llega a <strong>ax + b = 0</strong> (a ≠ 0), con solución única <strong>x = −b/a</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Balanza paso a paso de 2x + 3 = 9">
                    <path d="M240,92 L214,274 H266 Z" fill="#264e8218" stroke={C.ink} strokeWidth={1.5} />
                    <line x1={88} y1={92} x2={392} y2={92} stroke={beat >= 2 ? C.tangent : C.ink} strokeWidth={5} strokeLinecap="round" />
                    <circle cx={240} cy={92} r={6} fill={C.ink} />

                    {[88, 392].map((px, idx) => (
                      <g key={idx}>
                        <line x1={px} y1={92} x2={px - 62} y2={206} stroke={C.muted} strokeWidth={1.3} />
                        <line x1={px} y1={92} x2={px + 62} y2={206} stroke={C.muted} strokeWidth={1.3} />
                        <path d={`M${px - 72},206 Q${px},224 ${px + 72},206 Z`} fill="#264e821c" stroke={C.ink} strokeWidth={1.5} />
                      </g>
                    ))}

                    <text x={88} y={180} textAnchor="middle" fontSize={21} fontWeight={700} fill={beat >= 2 ? C.tangent : C.curve}>
                      {beat === 0 ? "2x + 3" : beat === 1 ? "2x" : "x"}
                    </text>
                    <text x={392} y={180} textAnchor="middle" fontSize={21} fontWeight={700} fill={beat >= 2 ? C.tangent : C.point}>
                      {beat === 0 ? "9" : beat === 1 ? "6" : "3"}
                    </text>

                    <text x={240} y={298} textAnchor="middle" fontSize={14} fontWeight={600} fill={beat >= 2 ? C.tangent : C.muted}>
                      {beat === 0
                        ? "Partimos de 2x + 3 = 9"
                        : beat === 1
                          ? "Restamos 3 en ambos platos: 2x = 6"
                          : "Dividimos entre 2: x = 3"}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          return (
            <>
              <PageHeading eyebrow="Explicar · paréntesis y denominadores">Los seis pasos con denominadores</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Resolvemos con orden multiplicando cada término por <strong>m.c.m.(6, 12, 9) = 36</strong>:
                  </p>
                  <Formula tex="\dfrac{-x - 1}{6} - \dfrac{3(x + 5)}{12} = \dfrac{2(11 - x)}{9} - 6" />
                  <Reveal at={1} beat={beat}>
                    <Formula tex="6(-x - 1) - 9(x + 5) = 8(11 - x) - 216" />
                    <Note tone="red">
                      Cuidado doble: −9(x + 5) = −9x − 45 y el entero −6 también se multiplica por 36 (−216).
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="-15x - 51 = -8x - 128 \;\Rightarrow\; -7x = -77 \;\Rightarrow\; x = 11" />
                    <Note tone="green">Comprobación: −12/6 − 48/12 = −6 y 0/9 − 6 = −6.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Resolución paso a paso quitando denominadores con m.c.m. 36">
                    <rect x={24} y={28} width={432} height={54} rx={8} fill="#f8f9ff" stroke={C.curve} strokeWidth={1.6} />
                    <text x={40} y={48} fontSize={12} fontWeight={700} fill={C.curve}>
                      1. × 36 a TODOS los términos (m.c.m.(6, 12, 9) = 36)
                    </text>
                    <text x={240} y={70} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.ink}>
                      6(−x − 1) − 9(x + 5) = 8(11 − x) − 216
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={24} y={100} width={432} height={74} rx={8} fill="#fff5f5" stroke={INK.red} strokeWidth={1.6} />
                        <text x={40} y={120} fontSize={12} fontWeight={700} fill={INK.red}>
                          2. Quitar paréntesis vigilando signos y 3. Agrupar
                        </text>
                        <text x={240} y={144} textAnchor="middle" fontSize={15} fill={INK.red}>
                          −6x − 6 − 9x − 45 = 88 − 8x − 216
                        </text>
                        <text x={240} y={165} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.point}>
                          −15x − 51 = −8x − 128
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={24} y={194} width={432} height={88} rx={8} fill={`${C.tangent}18`} stroke={C.tangent} strokeWidth={1.8} />
                        <text x={40} y={216} fontSize={12} fontWeight={700} fill={C.tangent}>
                          4. Despejar y 5. Comprobar sustituyendo x = 11
                        </text>
                        <text x={240} y={244} textAnchor="middle" fontSize={18} fontWeight={700} fill={C.tangent}>
                          −7x = −77 → x = 11
                        </text>
                        <text x={240} y={268} textAnchor="middle" fontSize={13} fill={C.tangent}>
                          −2 − 4 = 0 − 6 (−6 = −6)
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
              <PageHeading eyebrow="Explicar · tres casos de ax + b = cx + d">Una, ninguna o infinitas soluciones</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Al reducir <strong>ax + b = cx + d</strong> a <strong>(a − c)x = d − b</strong> aparecen tres casos:
                  </p>
                  <Reveal at={0} beat={beat}>
                    <Note tone="blue">
                      <strong>a ≠ c → una solución:</strong> 3(x + 5) = x + 1 → 2x = −14 → x = −7.
                    </Note>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Note tone="red">
                      <strong>a = c, b ≠ d → ninguna solución:</strong> 5x + 3(1 − x) = 12 + 2(x − 5) → 2x + 3 = 2x + 2 → 3 = 2 (rectas paralelas).
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      <strong>a = c, b = d → infinitas (identidad):</strong> 4(2 + 3x) = 10(x − 1) + 2(x + 9) → 12x + 8 = 12x + 8.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Interpretación gráfica de los tres casos en primer grado" xMin={-9} xMax={3} yMin={-10} yMax={10}>
                    {(plot) => (
                      <g pointerEvents="none">
                        {beat === 0 && (
                          <>
                            <Curve plot={plot} f={(t) => 3 * t + 15} color={C.curve} />
                            <Curve plot={plot} f={(t) => t + 1} color={C.point} />
                            <circle cx={plot.x(-7)} cy={plot.y(-6)} r={5.5} fill={C.tangent} />
                            <text x={plot.x(-7) + 8} y={plot.y(-6) - 10} fontSize={13} fontWeight={700} fill={C.tangent}>
                              Corte (−7, −6) → x = −7
                            </text>
                          </>
                        )}
                        {beat === 1 && (
                          <>
                            <Curve plot={plot} f={(t) => 2 * t + 3} color={C.curve} />
                            <Curve plot={plot} f={(t) => 2 * t + 2} color={INK.red} dashed />
                            <text x={plot.x(-4)} y={plot.y(4.5)} fontSize={13} fontWeight={700} fill={INK.red}>
                              2x + 3 y 2x + 2 paralelas (3 ≠ 2)
                            </text>
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <Curve plot={plot} f={(t) => 2 * t + 4} color={C.tangent} width={4} />
                            <text x={plot.x(-5.5)} y={plot.y(5)} fontSize={13} fontWeight={700} fill={C.tangent}>
                              Rectas coincidentes → infinitas soluciones
                            </text>
                          </>
                        )}
                      </g>
                    )}
                  </CartesianPlane>
                </div>
              </div>
            </>
          );
        }

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Quita denominadores y resuelve</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Primero ajusta <strong>m</strong> al <strong>m.c.m.(4, 6, 3)</strong> para eliminar denominadores y después arrastra <strong>x</strong> hasta igualar ambos miembros.
                </p>
                <Formula tex="\dfrac{x + 1}{4} - \dfrac{2x - 3}{6} = \dfrac{1}{3}" />
                <Note tone="blue">
                  Con m = {es(m)}: {eqDisplay}.
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: ajustar m.c.m. y resolver (x + 1)/4 − (2x − 3)/6 = 1/3">
                  <g pointerEvents="none">
                    <text x={22} y={48} fontSize={13} fontWeight={700} fill={mColor}>
                      m = {es(m)}
                    </text>
                    <line x1={SLIDE_LEFT} y1={44} x2={SLIDE_RIGHT} y2={44} stroke={C.muted} strokeWidth={1.6} />
                    {[1, 4, 6, 12, 18, 24].map((v) => (
                      <g key={v}>
                        <line x1={xM(v)} y1={38} x2={xM(v)} y2={50} stroke={C.muted} strokeWidth={1.3} />
                        <text x={xM(v)} y={26} textAnchor="middle" fontSize={11} fill={C.muted}>
                          {v}
                        </text>
                      </g>
                    ))}
                  </g>
                  <DraggablePoint
                    x={xM(m)}
                    y={44}
                    label="Multiplicador m"
                    color={mColor}
                    step={(SLIDE_RIGHT - SLIDE_LEFT) / (MAX_M - MIN_M)}
                    onMove={(mx) =>
                      setState((s) => ({
                        ...s,
                        m: Math.max(MIN_M, Math.min(MAX_M, Math.round(MIN_M + ((mx - SLIDE_LEFT) / (SLIDE_RIGHT - SLIDE_LEFT)) * (MAX_M - MIN_M)))),
                        checked: false,
                      }))
                    }
                  />

                  <g pointerEvents="none">
                    <text x={22} y={108} fontSize={13} fontWeight={700} fill={xColor}>
                      x = {es(x)}
                    </text>
                    <line x1={SLIDE_LEFT} y1={104} x2={SLIDE_RIGHT} y2={104} stroke={C.muted} strokeWidth={1.6} />
                    {[-2, 0, 2, 4, 5, 6, 8].map((v) => (
                      <g key={v}>
                        <line x1={xVal(v)} y1={98} x2={xVal(v)} y2={110} stroke={C.muted} strokeWidth={1.3} />
                        <text x={xVal(v)} y={86} textAnchor="middle" fontSize={11} fill={C.muted}>
                          {es(v)}
                        </text>
                      </g>
                    ))}
                  </g>
                  <DraggablePoint
                    x={xVal(x)}
                    y={104}
                    label="Valor de x"
                    color={xColor}
                    step={(SLIDE_RIGHT - SLIDE_LEFT) / (MAX_X - MIN_X)}
                    onMove={(mx) =>
                      setState((s) => ({
                        ...s,
                        x: Math.max(MIN_X, Math.min(MAX_X, Math.round(MIN_X + ((mx - SLIDE_LEFT) / (SLIDE_RIGHT - SLIDE_LEFT)) * (MAX_X - MIN_X)))),
                        checked: false,
                      }))
                    }
                  />

                  {/* Barras en escala fija [-4, 24] */}
                  <g pointerEvents="none">
                    <line x1={xBar(0)} y1={148} x2={xBar(0)} y2={284} stroke={C.muted} strokeWidth={1.2} />
                    <text x={BAR_LEFT} y={166} fontSize={13} fontWeight={600} fill={xColor}>
                      1.º miembro {plainRelation(leftVal, 2)}
                    </text>
                    <rect
                      x={Math.min(xBar(0), xBar(leftVal))}
                      y={176}
                      width={Math.max(4, Math.abs(xBar(leftVal) - xBar(0)))}
                      height={24}
                      rx={5}
                      fill={`${xColor}33`}
                      stroke={xColor}
                      strokeWidth={1.6}
                    />

                    <text x={BAR_LEFT} y={230} fontSize={13} fontWeight={600} fill={C.curve}>
                      2.º miembro {plainRelation(rightVal, 2)}
                    </text>
                    <rect
                      x={Math.min(xBar(0), xBar(rightVal))}
                      y={240}
                      width={Math.max(4, Math.abs(xBar(rightVal) - xBar(0)))}
                      height={24}
                      rx={5}
                      fill={`${C.curve}28`}
                      stroke={C.curve}
                      strokeWidth={1.6}
                    />
                    <line x1={xBar(rightVal)} y1={148} x2={xBar(rightVal)} y2={284} stroke={C.tangent} strokeWidth={2} strokeDasharray="4 4" />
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

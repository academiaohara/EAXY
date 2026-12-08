"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { plainRelation } from "../format";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const ESCUADRA_SRC = "/lesson/notebook/reales-2-4esoa/escuadra-carpintero.png";
const ARO_SRC = "/lesson/notebook/reales-2-4esoa/aro-rueda.png";

function EscuadraFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <polygon
        points={`${x - 24},${y + 18} ${x + 24},${y + 18} ${x - 24},${y - 22}`}
        fill="none"
        stroke={C.ink}
        strokeWidth={2}
      />
      <polygon
        points={`${x - 16},${y + 12} ${x + 8},${y + 12} ${x - 16},${y - 8}`}
        fill="none"
        stroke={C.curve}
        strokeWidth={1.3}
      />
    </g>
  );
}

function AroFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={20} fill="none" stroke={C.ink} strokeWidth={2} />
      <circle cx={x} cy={y} r={3} fill={C.ink} />
      <line x1={x} y1={y - 20} x2={x} y2={y + 20} stroke={C.muted} strokeWidth={1.2} />
      <line x1={x - 20} y1={y} x2={x + 20} y2={y} stroke={C.muted} strokeWidth={1.2} />
    </g>
  );
}

const BASE_X = 96;
const BASE_Y = 160;
const BASE_LEN_CM = 24;
const PX_PER_CM = 12;
const MIN_C = 1;
const MAX_C = 12;

const EXP_LEFT = 76;
const EXP_RIGHT = 436;
const EXP_MIN = 0;
const EXP_MAX = 3;
const EXP_STEP = 0.25;
const xExp = (k: number) => EXP_LEFT + ((k - EXP_MIN) / (EXP_MAX - EXP_MIN)) * (EXP_RIGHT - EXP_LEFT);
const snapExp = (px: number) => {
  const raw = EXP_MIN + ((px - EXP_LEFT) / (EXP_RIGHT - EXP_LEFT)) * (EXP_MAX - EXP_MIN);
  const clamped = Math.max(EXP_MIN, Math.min(EXP_MAX, raw));
  return Math.round(clamped / EXP_STEP) * EXP_STEP;
};

export type RealProblemsState = {
  c: number;
  k: number;
  checked: boolean;
};

export const INITIAL_REAL_PROBLEMS: RealProblemsState = {
  c: 3,
  k: 0.5,
  checked: false,
};

const validate = (raw: unknown): RealProblemsState => {
  const s = (raw ?? {}) as Partial<RealProblemsState>;
  return {
    c: Math.round(num(s.c, INITIAL_REAL_PROBLEMS.c, MIN_C, MAX_C)),
    k: Math.round(num(s.k, INITIAL_REAL_PROBLEMS.k, EXP_MIN, EXP_MAX) * 4) / 4,
    checked: s.checked === true,
  };
};

/**
 * Reto: ajustar el cateto c (con el otro cateto de 24 cm) para obtener hipotenusa 25 cm (c = 7)
 * y situar k en la recta para expresar 5√5 = 5^k (k = 1,5 = 3/2).
 */
export function checkRealProblems(c: number, k: number) {
  const h = Math.hypot(BASE_LEN_CM, c);
  if (c !== 7) {
    return {
      ok: false,
      message: `Con cateto c = ${es(c)} cm, la hipotenusa mide √(24² + ${es(c)}²) ${plainRelation(h, 2)} cm (no 25 cm). Arrastra C hasta que c = √(25² − 24²) = 7 cm.`,
    };
  }
  if (Math.abs(k - 1.5) > 1e-9) {
    return {
      ok: false,
      message: `El cateto ya es correcto (7 cm), pero marcaste k = ${es(k)}. Como 5√5 = 5¹ · 5^(1/2) = 5^(3/2), el exponente es 1,5.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: el cateto mide √(25² − 24²) = 7 cm (racional) y 5√5 = 5^(3/2) = 5^(1,5).",
  };
}

export default function A24ProblemasReales() {
  const [state, setState] = useNotebookState("n4a-24", INITIAL_REAL_PROBLEMS, validate);
  const result = state.checked ? checkRealProblems(state.c, state.k) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Geometría: ¿racional o irracional?",
      beats: 3,
      tutor: {
        say: ["Al medir diagonales, áreas circulares o catetos, primero calcula y simplifica el valor y después clasifícalo."],
        doubts: [
          {
            id: "diagonal-raiz",
            label: "¿La diagonal de un cuadrado siempre es irracional?",
            message: "Si el lado es entero, d = l√2 es irracional. Pero si el lado es √2, d = √2 · √2 = 2 es racional.",
          },
        ],
      },
    },
    {
      title: "Reducir a una sola potencia",
      beats: 3,
      tutor: {
        say: ["Convierte cada radical en potencia de exponente fraccionario para agrupar factores de igual base."],
        doubts: [
          {
            id: "cinco-raiz",
            label: "¿De dónde sale el 1 en 5 · √5 = 5^(3/2)?",
            message: "5 sin exponente escrito es 5¹ = 5^(2/2). Al multiplicarlo por 5^(1/2), 1 + 1/2 = 3/2.",
          },
        ],
      },
    },
    {
      title: "Operaciones combinadas con radicales",
      beats: 3,
      tutor: {
        say: ["Multiplica primero, extrae factores después y nunca juntes números enteros con radicales en la suma."],
        doubts: [
          {
            id: "por-que-no-9",
            label: "¿Por qué 4 + 5√2 no es 9√2?",
            message: "Porque 4 es 4 · 1, no 4 · √2. Solo se suman coeficientes de radicales idénticos.",
          },
        ],
      },
    },
    {
      title: "Reto: cateto racional y exponente",
      done: solved,
      tutor: {
        say: ["Ajusta el cateto C hasta conseguir hipotenusa 25 cm y coloca k en el exponente único de 5√5."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Por Pitágoras, c = √(25² − 24²) = √(625 − 576) = √49. Y 5¹ · 5^(1/2) = 5^(1,5).",
          },
        ],
      },
    },
  ];

  const hNow = Math.hypot(BASE_LEN_CM, state.c);
  const topY = BASE_Y - state.c * 10;
  const endX = BASE_X + BASE_LEN_CM * PX_PER_CM;

  return (
    <Notebook
      lessonId="n4a-24"
      title="Problemas con números reales"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL_REAL_PROBLEMS)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · medir y clasificar">Geometría: ¿racional o irracional?</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Muchas medidas nacen de raíces o de π. Para saber si el resultado es racional o irracional, <strong>calcúlalo y simplifica</strong> antes de decidir:
                    </p>
                    <Formula tex="d_1 = \sqrt{1^2 + 1^2} = \sqrt{2} \;\text{ (irracional)}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>A veces una raíz desaparece al simplificar:</p>
                    <Formula tex="d_2 = \sqrt{(\sqrt{2})^2 + (\sqrt{2})^2} = \sqrt{4} = 2 \;\text{ (racional)}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">
                      El área de un círculo de radio 2 cm es <strong>4π cm²</strong> (irracional por π), pero un triángulo rectángulo de hipotenusa 25 y cateto 24 tiene otro cateto √(25² − 24²) = <strong>7 cm</strong> (racional).
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuadrados de lado 1 y √2 y círculo de radio 2">
                    <Sketch
                      src={ESCUADRA_SRC}
                      x={56}
                      y={54}
                      w={54}
                      fallback={<EscuadraFallback x={56} y={54} />}
                    />
                    <text x={96} y={56} fontSize={13} fill={C.muted}>
                      Cuadrado lado 1 → d = √2 (irracional)
                    </text>

                    {/* Cuadrado lado 1 */}
                    <rect x={80} y={84} width={88} height={88} fill={`${C.point}14`} stroke={C.point} strokeWidth={1.8} />
                    <line x1={80} y1={172} x2={168} y2={84} stroke={INK.red} strokeWidth={2.2} strokeDasharray="5 3" />
                    <text x={124} y={194} textAnchor="middle" fontSize={13} fill={C.point}>
                      lado = 1
                    </text>
                    <text x={124} y={124} textAnchor="middle" fontSize={13} fontWeight={600} fill={INK.red}>
                      √2
                    </text>

                    {/* Cuadrado lado √2 */}
                    {beat >= 1 && (
                      <g>
                        <rect x={236} y={66} width={124} height={124} fill={`${C.tangent}14`} stroke={C.tangent} strokeWidth={1.8} />
                        <line x1={236} y1={190} x2={360} y2={66} stroke={C.tangent} strokeWidth={2.4} />
                        <text x={298} y={210} textAnchor="middle" fontSize={13} fill={C.tangent}>
                          lado = √2
                        </text>
                        <text x={298} y={122} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.tangent}>
                          d = √4 = 2
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <Sketch
                          src={ARO_SRC}
                          x={116}
                          y={266}
                          w={56}
                          fallback={<AroFallback x={116} y={266} />}
                        />
                        <text x={156} y={262} fontSize={13} fontWeight={600} fill={C.curve}>
                          Círculo radio 2: A = 4π cm² (irracional)
                        </text>
                        <text x={156} y={282} fontSize={13} fill={C.tangent}>
                          Triángulo 25 y 24: cateto = 7 cm (racional)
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
              <PageHeading eyebrow="Explicar · exponente único">Reducir a una sola potencia</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Para juntar números y radicales de la misma base en una única potencia, pasa cada raíz a exponente fraccionario:
                    </p>
                    <Formula tex="5\sqrt{5} = 5^1 \cdot 5^{1/2} = 5^{1 + 1/2} = 5^{3/2} = 5^{1{,}5}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con variables funciona igual:</p>
                    <Formula tex="x \cdot \sqrt[4]{x^2} = x^1 \cdot x^{2/4} = x^{1 + 1/2} = x^{3/2}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Si es un cociente, se restan los exponentes:</p>
                    <Formula tex="\dfrac{a^2}{\sqrt[4]{a^3}} = \dfrac{a^2}{a^{3/4}} = a^{2 - 3/4} = a^{5/4}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Suma de exponentes 1 + 1/2 = 3/2 en 5√5">
                    <text x={40} y={38} fontSize={13} fill={C.muted}>
                      Suma de los exponentes de la base 5 en 5 · √5:
                    </text>

                    <rect x={48} y={66} width={160} height={46} rx={8} fill={`${C.curve}24`} stroke={C.curve} strokeWidth={1.8} />
                    <text x={128} y={94} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.curve}>
                      5¹ (exp. 1)
                    </text>

                    <text x={224} y={95} textAnchor="middle" fontSize={18} fill={C.ink}>
                      +
                    </text>

                    <rect x={240} y={66} width={80} height={46} rx={8} fill={`${C.point}24`} stroke={C.point} strokeWidth={1.8} />
                    <text x={280} y={94} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.point}>
                      5^(1/2)
                    </text>

                    {beat >= 1 && (
                      <g>
                        <path d="M180,122 V146" stroke={C.ink} strokeWidth={1.8} />
                        <path d="M180,150 l-5,-8 h10 z" fill={C.ink} />
                        <rect x={48} y={160} width={240} height={46} rx={8} fill={`${C.tangent}22`} stroke={C.tangent} strokeWidth={2} />
                        <text x={168} y={188} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.tangent}>
                          5^(3/2) = 5^(1,5)
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <text x={48} y={248} fontSize={14} fill={C.ink}>
                          En cociente (restar exponentes):
                        </text>
                        <text x={48} y={276} fontSize={15} fontWeight={600} fill={C.secant}>
                          a² / ⁴√(a³) = a^(2 − 3/4) = a^(5/4)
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
              <PageHeading eyebrow="Explicar · orden de operaciones">Operaciones combinadas con radicales</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Extrae factores de cada término y agrupa después los que compartan el mismo radical:
                    </p>
                    <Formula tex="\sqrt{12} + \sqrt{48} - \sqrt{27} - \sqrt{75} = 2\sqrt{3} + 4\sqrt{3} - 3\sqrt{3} - 5\sqrt{3} = -2\sqrt{3}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si hay multiplicaciones y sumas, multiplica primero y simplifica:</p>
                    <Formula tex="\sqrt{2} \cdot \sqrt{8} + \sqrt{50} = \sqrt{16} + 5\sqrt{2} = 4 + 5\sqrt{2}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      <span style={{ color: INK.red }}>{"4 + 5√2 ≠ 9√2"}</span>: un entero y un múltiplo de √2 no son términos semejantes y se dejan separados.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Separación entre parte entera 4 y parte irracional 5√2">
                    <text x={40} y={36} fontSize={13} fill={C.muted}>
                      √2 · √8 + √50 = 4 + 5√2
                    </text>

                    <rect x={44} y={56} width={176} height={96} rx={12} fill={`${C.curve}12`} stroke={C.curve} strokeWidth={1.8} />
                    <text x={132} y={84} textAnchor="middle" fontSize={13} fill={C.muted}>
                      Parte racional
                    </text>
                    <text x={132} y={120} textAnchor="middle" fontSize={22} fontWeight={700} fill={C.curve}>
                      √16 = 4
                    </text>

                    <text x={240} y={110} textAnchor="middle" fontSize={22} fill={C.ink}>
                      +
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={260} y={56} width={176} height={96} rx={12} fill={`${C.point}12`} stroke={C.point} strokeWidth={1.8} />
                        <text x={348} y={84} textAnchor="middle" fontSize={13} fill={C.muted}>
                          Múltiplo de √2
                        </text>
                        <text x={348} y={120} textAnchor="middle" fontSize={22} fontWeight={700} fill={C.point}>
                          5√2
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={68} y={194} width={344} height={64} rx={10} fill={`${INK.red}10`} stroke={INK.red} strokeWidth={1.5} />
                        <text x={240} y={222} textAnchor="middle" fontSize={15} fontWeight={600} fill={INK.red}>
                          No se pueden juntar: 4 + 5√2 ≠ 9√2
                        </text>
                        <text x={240} y={244} textAnchor="middle" fontSize={13} fill={C.muted}>
                          (4 ≈ 4,00 y 5√2 ≈ 7,07 → suma ≈ 11,07; mientras 9√2 ≈ 12,73)
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const midHypX = (BASE_X + endX) / 2;
        const midHypY = (topY + BASE_Y) / 2;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Cateto racional y exponente</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  1. Arrastra el vértice <strong>C</strong> hasta que la hipotenusa mida exactamente <strong>25 cm</strong>.
                  <br />
                  2. Sitúa <strong>k</strong> para escribir 5√5 como una sola potencia <strong>5^k</strong>.
                </p>
                <Formula tex={`h = \\sqrt{24^2 + c^2} \\qquad 5\\sqrt{5} = 5^{k}`} />
                <Note tone="blue">
                  Cateto actual: c = {es(state.c)} cm (hipotenusa {plainRelation(hNow, 2)} cm). Exponente: k = {es(state.k)}.
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: triángulo rectángulo de cateto 24 cm e hipotenusa 25 cm, y recta de k para 5√5">
                  {/* Parte 1: triángulo rectángulo */}
                  <polygon
                    points={`${BASE_X},${BASE_Y} ${endX},${BASE_Y} ${BASE_X},${topY}`}
                    fill={state.c === 7 ? `${C.tangent}18` : `${C.curve}14`}
                    stroke={state.c === 7 ? C.tangent : C.curve}
                    strokeWidth={2.2}
                    pointerEvents="none"
                  />
                  <path d={`M${BASE_X},${BASE_Y - 12} H${BASE_X + 12} V${BASE_Y}`} fill="none" stroke={C.ink} strokeWidth={1.3} pointerEvents="none" />
                  <text x={(BASE_X + endX) / 2} y={BASE_Y + 18} textAnchor="middle" fontSize={13} fill={C.ink} pointerEvents="none">
                    24 cm
                  </text>
                  <text x={BASE_X - 14} y={(BASE_Y + topY) / 2 + 4} textAnchor="end" fontSize={13} fontWeight={600} fill={C.curve} pointerEvents="none">
                    c = {es(state.c)}
                  </text>
                  <text
                    x={midHypX + 12}
                    y={midHypY - 12}
                    fontSize={13}
                    fontWeight={600}
                    fill={state.c === 7 ? C.tangent : C.ink}
                    pointerEvents="none"
                  >
                    h {plainRelation(hNow, 2)} cm
                  </text>

                  <DraggablePoint
                    x={BASE_X}
                    y={topY}
                    label="Ajustar cateto C"
                    color={state.c === 7 ? C.tangent : C.curve}
                    step={10}
                    onMove={(_, py) => {
                      const nextC = Math.round(Math.max(MIN_C, Math.min(MAX_C, (BASE_Y - py) / 10)));
                      setState((s) => ({ ...s, c: nextC, checked: false }));
                    }}
                  />

                  {/* Separador */}
                  <line x1={28} y1={202} x2={452} y2={202} stroke="#cbd5e6" strokeWidth={1.4} pointerEvents="none" />

                  {/* Parte 2: recta para k */}
                  <text x={36} y={226} fontSize={13} fontWeight={600} fill={C.point} pointerEvents="none">
                    5√5 = 5^k (marcas cada 0,25):
                  </text>
                  <line x1={EXP_LEFT} y1={264} x2={EXP_RIGHT} y2={264} stroke={C.ink} strokeWidth={1.8} pointerEvents="none" />
                  {Array.from({ length: 13 }, (_, i) => {
                    const v = i * EXP_STEP;
                    const px = xExp(v);
                    const major = i % 4 === 0;
                    return (
                      <g key={i} pointerEvents="none">
                        <line x1={px} y1={major ? 256 : 260} x2={px} y2={major ? 272 : 268} stroke={C.ink} strokeWidth={major ? 1.4 : 0.9} />
                        {major && (
                          <text x={px} y={292} textAnchor="middle" fontSize={12} fill={C.muted}>
                            {es(v)}
                          </text>
                        )}
                      </g>
                    );
                  })}
                  <text
                    x={xExp(state.k)}
                    y={246}
                    textAnchor="middle"
                    fontSize={13}
                    fontWeight={600}
                    fill={Math.abs(state.k - 1.5) < 1e-9 ? C.tangent : C.point}
                    pointerEvents="none"
                  >
                    k = {es(state.k)}
                  </text>
                  <DraggablePoint
                    x={xExp(state.k)}
                    y={264}
                    label="Ajustar exponente k"
                    color={Math.abs(state.k - 1.5) < 1e-9 ? C.tangent : C.point}
                    step={(EXP_RIGHT - EXP_LEFT) / 12}
                    onMove={(px) => setState((s) => ({ ...s, k: snapExp(px), checked: false }))}
                  />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

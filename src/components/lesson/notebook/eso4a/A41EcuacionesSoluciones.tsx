"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { plainRelation } from "../format";
import { es, Feedback, num } from "../derivadas-1bach/shared";

import { hsub } from "../svg-sub";
const CALCULADORA_SRC = "/lesson/notebook/ecuaciones-1-4esoa/calculadora.png";

function CalculadoraFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <rect x={x - 16} y={y - 22} width={32} height={44} rx={4} fill="#eef3fb" stroke={C.ink} strokeWidth={1.7} />
      <rect x={x - 11} y={y - 17} width={22} height={11} rx={2} fill="#ffffff" stroke={C.curve} strokeWidth={1.3} />
      {[0, 1, 2].map((r) =>
        [0, 1, 2].map((c) => (
          <rect
            key={`${r}-${c}`}
            x={x - 10 + c * 7.5}
            y={y - 2 + r * 7}
            width={5}
            height={4.5}
            rx={1}
            fill={r === 2 && c === 2 ? INK.amber : C.muted}
            fillOpacity={0.55}
          />
        )),
      )}
    </g>
  );
}

const TARGET = 2000;
const MIN_X = 6.0;
const MAX_X = 7.5;
const SLIDE_LEFT = 58;
const SLIDE_RIGHT = 422;
const xPos = (v: number) => SLIDE_LEFT + ((v - MIN_X) / (MAX_X - MIN_X)) * (SLIDE_RIGHT - SLIDE_LEFT);
const snapTenth = (px: number) => {
  const raw = MIN_X + ((px - SLIDE_LEFT) / (SLIDE_RIGHT - SLIDE_LEFT)) * (MAX_X - MIN_X);
  const clamped = Math.max(MIN_X, Math.min(MAX_X, raw));
  return Math.round(clamped * 10) / 10;
};

// Escala fija para comparar A⁴, 2 000 y B⁴ sin que las barras salten al arrastrar.
const BAR_LEFT = 58;
const BAR_RIGHT = 422;
const BAR_MAX = 2800;
const wBar = (val: number) => Math.max(4, Math.min(BAR_RIGHT - BAR_LEFT, (val / BAR_MAX) * (BAR_RIGHT - BAR_LEFT)));

export type TanteoBoundsState = {
  a: number;
  b: number;
  checked: boolean;
};

export const INITIAL_TANTEO_4ESO: TanteoBoundsState = {
  a: 6.2,
  b: 7.2,
  checked: false,
};

const validate = (raw: unknown): TanteoBoundsState => {
  const s = (raw ?? {}) as Partial<TanteoBoundsState>;
  return {
    a: Math.round(num(s.a, INITIAL_TANTEO_4ESO.a, MIN_X, MAX_X) * 10) / 10,
    b: Math.round(num(s.b, INITIAL_TANTEO_4ESO.b, MIN_X, MAX_X) * 10) / 10,
    checked: s.checked === true,
  };
};

/**
 * Validador puro del reto de tanteo:
 * Acotar por décimas la solución positiva de x⁴ = 2 000
 * (6,6⁴ = 1 897,4736 < 2 000 < 2 015,1121 = 6,7⁴).
 */
export function checkTanteoBounds4Eso(a: number, b: number) {
  const a4 = Math.pow(a, 4);
  const b4 = Math.pow(b, 4);

  if (a >= b) {
    return {
      ok: false,
      message: `Coloca la cota por defecto A (${es(a, 1)}) estrictamente a la izquierda de la cota por exceso B (${es(b, 1)}).`,
    };
  }
  if (a4 >= TARGET) {
    return {
      ok: false,
      message: `En A = ${es(a, 1)}, A⁴ ${plainRelation(a4, 1)} ya supera 2 000. Mueve A hacia la izquierda para que quede por debajo.`,
    };
  }
  if (b4 <= TARGET) {
    return {
      ok: false,
      message: `En B = ${es(b, 1)}, B⁴ ${plainRelation(b4, 1)} sigue por debajo de 2 000. Mueve B hacia la derecha para que supere el objetivo.`,
    };
  }
  const tenths = Math.round((b - a) * 10);
  if (tenths !== 1) {
    return {
      ok: false,
      message: `Ya tienes ${es(a, 1)}⁴ < 2 000 < ${es(b, 1)}⁴, pero la amplitud es ${es(b - a, 1)}. Afina hasta dos décimas consecutivas (amplitud 0,1).`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: 6,6⁴ ≈ 1 897,5 < 2 000 < 2 015,1 ≈ 6,7⁴, luego la solución positiva está entre 6,6 y 6,7.",
  };
}

export default function A41EcuacionesSoluciones() {
  const [state, setState] = useNotebookState("n4a-41", INITIAL_TANTEO_4ESO, validate);
  const result = state.checked ? checkTanteoBounds4Eso(state.a, state.b) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Identidad o ecuación",
      beats: 3,
      tutor: {
        say: ["Si una igualdad se cumple para cualquier valor de x, es una identidad; si solo vale para algunos (o ninguno), es una ecuación."],
        doubts: [
          {
            id: "distinguir",
            label: "¿Cómo distingo 2^x · 2^3 = 2^(x+3) de 2^x · 2^3 = 32?",
            message: "La primera es cierta para todo x por propiedades de potencias (identidad). La segunda solo se cumple cuando x + 3 = 5, es decir, x = 2 (ecuación).",
          },
        ],
      },
    },
    {
      title: "Comprobar una solución",
      beats: 3,
      tutor: {
        say: ["Una solución es un valor de la incógnita que hace valer exactamente lo mismo a los dos miembros."],
        doubts: [
          {
            id: "sin-solucion",
            label: "¿Puede una ecuación no tener solución?",
            message: "Sí: por ejemplo, x + 1 = x + 2 no se cumple para ningún número real porque 1 ≠ 2.",
          },
        ],
      },
    },
    {
      title: "Resolver por tanteo",
      beats: 3,
      tutor: {
        say: ["Cuando no sabemos despejar (como en x⁴ = 5 000 o 4^x = 200), acotamos entre dos enteros y afinamos con décimas."],
        doubts: [
          {
            id: "defecto",
            label: "¿Qué significa aproximar por defecto?",
            message: "Es quedarte con el valor inmediatamente inferior al objetivo: en x⁴ = 5 000, como 8,4⁴ ≈ 4 978,7 < 5 000 < 8,5⁴, la cota por defecto con una décima es 8,4.",
          },
        ],
      },
    },
    {
      title: "Reto: acota x⁴ = 2 000 hasta las décimas",
      done: solved,
      tutor: {
        say: ["Arrastra A (por defecto) y B (por exceso) hasta encerrar 2 000 entre dos décimas consecutivas."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Como 6⁴ = 1 296 y 7⁴ = 2 401, prueba entre 6,5 y 6,8 viendo qué potencia queda justo debajo y justo encima de 2 000.",
          },
        ],
      },
    },
  ];

  const a4 = Math.pow(state.a, 4);
  const b4 = Math.pow(state.b, 4);
  const colA = solved ? C.tangent : C.point;
  const colB = solved ? C.tangent : C.secant;

  return (
    <Notebook
      lessonId="n4a-41"
      title="Ecuaciones, identidades y soluciones"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL_TANTEO_4ESO)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar; dos tipos de igualdad">Identidad o ecuación</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Una <strong>identidad</strong> es una igualdad algebraica cierta para <strong>cualquier</strong> valor de la incógnita.
                  </p>
                  <Formula tex="3x(x + 5) = 3x^2 + 15x" />
                  <Reveal at={1} beat={beat}>
                    <p>
                      Una <strong>ecuación</strong> solo se cumple para <strong>algunos</strong> valores (las soluciones), o para ninguno (como <span style={{ color: INK.red }}>x + 1 = x + 2</span>).
                    </p>
                    <Formula tex="3x(x + 5) = 0 \;\Rightarrow\; x = 0 \text{ o } x = -5" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">
                      También hay identidades con potencias, como 2ˣ · 2³ = 2ˣ⁺³, frente a la ecuación 2ˣ · 2³ = 32 (solo vale x = 2).
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comparación de identidad y ecuación al evaluar distintos valores de x">
                    {[-5, -2, 0, 1].map((v, i) => (
                      <text key={`h-${v}`} x={196 + i * 68} y={44} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.muted}>
                        x = {es(v)}
                      </text>
                    ))}

                    <text x={20} y={102} fontSize={13} fontWeight={700} fill={C.tangent}>
                      {hsub("3x(x + 5) = 3x² + 15x")}
                    </text>
                    {[-5, -2, 0, 1].map((v, i) => {
                      const cx = 196 + i * 68;
                      const val = 3 * v * (v + 5);
                      return (
                        <g key={`id-${v}`}>
                          <circle cx={cx} cy={96} r={24} fill={`${C.tangent}1f`} stroke={C.tangent} strokeWidth={1.8} />
                          <text x={cx} y={93} textAnchor="middle" fontSize={11} fontWeight={700} fill={C.tangent}>
                            {es(val)} = {es(val)}
                          </text>
                          <text x={cx} y={108} textAnchor="middle" fontSize={10} fill={C.tangent}>
                            cierto
                          </text>
                        </g>
                      );
                    })}

                    {beat >= 1 && (
                      <g>
                        <text x={20} y={190} fontSize={13} fontWeight={700} fill={C.curve}>
                          3x(x + 5) = 0
                        </text>
                        {[-5, -2, 0, 1].map((v, i) => {
                          const cx = 196 + i * 68;
                          const lhs = 3 * v * (v + 5);
                          const ok = lhs === 0;
                          const col = ok ? C.tangent : INK.red;
                          return (
                            <g key={`ec-${v}`}>
                              <circle cx={cx} cy={184} r={24} fill={`${col}18`} stroke={col} strokeWidth={1.8} />
                              <text x={cx} y={181} textAnchor="middle" fontSize={11} fontWeight={700} fill={col}>
                                {es(lhs)} {ok ? "=" : "≠"} 0
                              </text>
                              <text x={cx} y={196} textAnchor="middle" fontSize={10} fill={col}>
                                {ok ? "solución" : "no"}
                              </text>
                            </g>
                          );
                        })}
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={24} y={244} width={432} height={48} rx={8} fill="#fff5f5" stroke={INK.red} strokeWidth={1.5} />
                        <text x={240} y={266} textAnchor="middle" fontSize={13} fontWeight={700} fill={INK.red}>
                          x + 1 = x + 2 → 1 ≠ 2 para cualquier x (ecuación sin solución)
                        </text>
                        <text x={240} y={284} textAnchor="middle" fontSize={12} fill={C.muted}>
                          Resolver es hallar todas las soluciones o concluir que no hay ninguna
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
              <PageHeading eyebrow="Explicar; sustituir en los dos miembros">Comprobar una solución</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Un número es <strong>solución</strong> si al sustituirlo en la incógnita los <strong>dos miembros valen lo mismo</strong>.
                  </p>
                  <Reveal at={0} beat={beat}>
                    <Note tone="red">
                      En x³ + 5 = 69, prueba x = 3: 3³ + 5 = 32 ≠ 69. No es solución.
                    </Note>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Prueba ahora x = 4:</p>
                    <Formula tex="4^3 + 5 = 64 + 5 = 69" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      x = 4 sí es solución de x³ + 5 = 69 (y también de xˣ = 256, porque 4⁴ = 256).
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comprobación de x = 3 y x = 4 en x³ + 5 = 69">
                    <rect x={34} y={38} width={182} height={82} rx={8} fill="#fff5f5" stroke={INK.red} strokeWidth={1.7} />
                    <text x={125} y={62} textAnchor="middle" fontSize={13} fill={C.muted}>
                      1.º miembro (x = 3)
                    </text>
                    <text x={125} y={92} textAnchor="middle" fontSize={17} fontWeight={700} fill={INK.red}>
                      {hsub("3³ + 5 = 32")}
                    </text>
                    <text x={240} y={86} textAnchor="middle" fontSize={24} fontWeight={700} fill={INK.red}>
                      ≠
                    </text>
                    <rect x={264} y={38} width={182} height={82} rx={8} fill="#fff5f5" stroke={INK.red} strokeWidth={1.7} />
                    <text x={355} y={62} textAnchor="middle" fontSize={13} fill={C.muted}>
                      2.º miembro
                    </text>
                    <text x={355} y={92} textAnchor="middle" fontSize={17} fontWeight={700} fill={INK.red}>
                      69
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={34} y={162} width={182} height={82} rx={8} fill={`${C.tangent}18`} stroke={C.tangent} strokeWidth={1.8} />
                        <text x={125} y={186} textAnchor="middle" fontSize={13} fill={C.muted}>
                          1.º miembro (x = 4)
                        </text>
                        <text x={125} y={216} textAnchor="middle" fontSize={17} fontWeight={700} fill={C.tangent}>
                          {hsub("4³ + 5 = 69")}
                        </text>
                        <text x={240} y={210} textAnchor="middle" fontSize={24} fontWeight={700} fill={C.tangent}>
                          =
                        </text>
                        <rect x={264} y={162} width={182} height={82} rx={8} fill={`${C.tangent}18`} stroke={C.tangent} strokeWidth={1.8} />
                        <text x={355} y={186} textAnchor="middle" fontSize={13} fill={C.muted}>
                          2.º miembro
                        </text>
                        <text x={355} y={216} textAnchor="middle" fontSize={17} fontWeight={700} fill={C.tangent}>
                          69
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <text x={240} y={286} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.tangent}>
                        Comprobar sustituyendo evita errores en cualquier ecuación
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
              <PageHeading eyebrow="Explicar; acotar y afinar con décimas">Resolver por tanteo</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    No todas las ecuaciones tienen despeje elemental. Para aproximar <strong>x⁴ = 5 000</strong>:
                  </p>
                  <Reveal at={0} beat={beat}>
                    <p>1. Acota entre dos enteros consecutivos:</p>
                    <Formula tex="8^4 = 4\,096 < 5\,000 < 6\,561 = 9^4 \;\Rightarrow\; 8 < x < 9" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>2. Afina probando con décimas:</p>
                    <Formula tex="8{,}4^4 \approx 4\,978{,}7 < 5\,000 < 5\,220{,}1 \approx 8{,}5^4" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      Por defecto hasta las décimas: <strong>x ≈ 8,4</strong>. Igual se acota 4ˣ = 200 entre 3,8 y 3,9.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tanteo de x⁴ = 5000 entre 8 y 9 y entre 8,4 y 8,5">
                    <Sketch src={CALCULADORA_SRC} x={426} y={56} w={44} h={56} fallback={<CalculadoraFallback x={426} y={56} />} />

                    <text x={36} y={52} fontSize={14} fontWeight={600} fill={C.curve}>
                      Paso 1: acotar entre enteros (8 y 9)
                    </text>
                    <line x1={64} y1={92} x2={372} y2={92} stroke={C.ink} strokeWidth={2} />
                    <circle cx={96} cy={92} r={5} fill={C.curve} />
                    <text x={96} y={76} textAnchor="middle" fontSize={13} fill={C.curve}>
                      {hsub("8⁴ = 4 096")}
                    </text>
                    <circle cx={340} cy={92} r={5} fill={C.curve} />
                    <text x={340} y={76} textAnchor="middle" fontSize={13} fill={C.curve}>
                      {hsub("9⁴ = 6 561")}
                    </text>
                    <rect x={182} y={84} width={44} height={16} rx={4} fill={`${C.point}33`} stroke={C.point} strokeWidth={1.6} />

                    {beat >= 1 && (
                      <g>
                        <line x1={182} y1={100} x2={72} y2={172} stroke={C.point} strokeDasharray="4 3" />
                        <line x1={226} y1={100} x2={408} y2={172} stroke={C.point} strokeDasharray="4 3" />
                        <text x={36} y={160} fontSize={14} fontWeight={600} fill={C.point}>
                          Paso 2: afinar con décimas (8,4 y 8,5)
                        </text>
                        <line x1={72} y1={196} x2={408} y2={196} stroke={C.ink} strokeWidth={2} />
                        <circle cx={124} cy={196} r={5.5} fill={C.point} />
                        <text x={124} y={180} textAnchor="middle" fontSize={13} fill={C.point}>
                          {hsub("8,4⁴ ≈ 4 978,7")}
                        </text>
                        <circle cx={356} cy={196} r={5.5} fill={C.secant} />
                        <text x={356} y={180} textAnchor="middle" fontSize={13} fill={C.secant}>
                          {hsub("8,5⁴ ≈ 5 220,1")}
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <circle cx={154} cy={196} r={6.5} fill={C.tangent} />
                        <text x={240} y={248} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.tangent}>
                          {hsub("5 000 queda entre 8,4⁴ y 8,5⁴ → defecto: 8,4")}
                        </text>
                        <text x={240} y={272} textAnchor="middle" fontSize={13} fill={C.muted}>
                          En 4ˣ = 200: 4^(3,8) ≈ 193,6 &lt; 200 &lt; 222,9 ≈ 4^(3,9)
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
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Acota x⁴ = 2 000 por tanteo</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Arrastra la cota por defecto <strong>A</strong> y la cota por exceso <strong>B</strong> hasta encerrar la solución positiva de <strong>x⁴ = 2 000</strong> entre dos décimas consecutivas.
                </p>
                <Formula tex="x^4 = 2\,000" />
                <Note tone="blue">
                  A = {es(state.a, 1)} → A⁴ {plainRelation(a4, 1)}; B = {es(state.b, 1)} → B⁴ {plainRelation(b4, 1)}.
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: acotar por tanteo x⁴ = 2 000 en la recta de décimas">
                  <g pointerEvents="none">
                    <text x={240} y={30} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.ink}>
                      Recta de décimas en [6,0 ; 7,5]
                    </text>
                    <line x1={SLIDE_LEFT} y1={72} x2={SLIDE_RIGHT} y2={72} stroke={C.ink} strokeWidth={2} />
                    {[6.0, 6.2, 6.4, 6.6, 6.8, 7.0, 7.2, 7.4].map((v) => (
                      <g key={v}>
                        <line x1={xPos(v)} y1={66} x2={xPos(v)} y2={78} stroke={C.muted} strokeWidth={1.3} />
                        <text x={xPos(v)} y={56} textAnchor="middle" fontSize={11} fill={C.muted}>
                          {es(v, 1)}
                        </text>
                      </g>
                    ))}
                    {state.a < state.b && (
                      <line x1={xPos(state.a)} y1={72} x2={xPos(state.b)} y2={72} stroke={solved ? C.tangent : C.curve} strokeWidth={5} strokeOpacity={0.35} />
                    )}
                    <text x={xPos(state.a)} y={98} textAnchor="middle" fontSize={12} fontWeight={700} fill={colA}>
                      A ({es(state.a, 1)})
                    </text>
                    <text x={xPos(state.b)} y={114} textAnchor="middle" fontSize={12} fontWeight={700} fill={colB}>
                      B ({es(state.b, 1)})
                    </text>
                  </g>

                  <DraggablePoint
                    x={xPos(state.a)}
                    y={72}
                    label="Cota por defecto A"
                    color={colA}
                    step={(SLIDE_RIGHT - SLIDE_LEFT) / 15}
                    onMove={(mx) =>
                      setState((s) => ({
                        ...s,
                        a: snapTenth(mx),
                        checked: false,
                      }))
                    }
                  />
                  <DraggablePoint
                    x={xPos(state.b)}
                    y={72}
                    label="Cota por exceso B"
                    color={colB}
                    step={(SLIDE_RIGHT - SLIDE_LEFT) / 15}
                    onMove={(mx) =>
                      setState((s) => ({
                        ...s,
                        b: snapTenth(mx),
                        checked: false,
                      }))
                    }
                  />

                  {/* Barras de comparación en escala fija [0, 2 800] */}
                  <g pointerEvents="none">
                    <text x={BAR_LEFT} y={148} fontSize={13} fontWeight={600} fill={colA}>
                      {hsub("A⁴ = ")}{es(state.a, 1)}{hsub("⁴ ")}{plainRelation(a4, 1)}
                    </text>
                    <rect x={BAR_LEFT} y={156} width={wBar(a4)} height={22} rx={5} fill={`${colA}33`} stroke={colA} strokeWidth={1.6} />

                    <text x={BAR_LEFT} y={204} fontSize={13} fontWeight={600} fill={C.tangent}>
                      Objetivo: 2 000
                    </text>
                    <rect x={BAR_LEFT} y={212} width={wBar(TARGET)} height={22} rx={5} fill={`${C.tangent}22`} stroke={C.tangent} strokeWidth={1.6} />

                    <text x={BAR_LEFT} y={260} fontSize={13} fontWeight={600} fill={colB}>
                      {hsub("B⁴ = ")}{es(state.b, 1)}{hsub("⁴ ")}{plainRelation(b4, 1)}
                    </text>
                    <rect x={BAR_LEFT} y={268} width={wBar(b4)} height={22} rx={5} fill={`${colB}33`} stroke={colB} strokeWidth={1.6} />

                    <line
                      x1={BAR_LEFT + wBar(TARGET)}
                      y1={144}
                      x2={BAR_LEFT + wBar(TARGET)}
                      y2={298}
                      stroke={C.tangent}
                      strokeWidth={2}
                      strokeDasharray="4 4"
                    />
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

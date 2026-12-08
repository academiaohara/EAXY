"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const ETIQUETA_SRC = "/lesson/notebook/algebra-2-4esoa/etiqueta-porcentaje.png";

function EtiquetaFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <polygon
        points={`${x - 24},${y - 12} ${x + 14},${y - 12} ${x + 26},${y} ${x + 14},${y + 12} ${x - 24},${y + 12}`}
        fill="#ecebfc"
        stroke={C.ink}
        strokeWidth={1.6}
      />
      <circle cx={x + 14} cy={y} r={3} fill="#ffffff" stroke={C.ink} strokeWidth={1.3} />
    </g>
  );
}

const SLIDE_LEFT = 104;
const SLIDE_RIGHT = 440;
const M_MIN = 1;
const M_MAX = 24;
const AX_MIN = -4;
const AX_MAX = 12;
const B_MIN = -10;
const B_MAX = 16;

const xM = (m: number) => SLIDE_LEFT + ((m - M_MIN) / (M_MAX - M_MIN)) * (SLIDE_RIGHT - SLIDE_LEFT);
const xAx = (ax: number) => SLIDE_LEFT + ((ax - AX_MIN) / (AX_MAX - AX_MIN)) * (SLIDE_RIGHT - SLIDE_LEFT);
const xB = (b: number) => SLIDE_LEFT + ((b - B_MIN) / (B_MAX - B_MIN)) * (SLIDE_RIGHT - SLIDE_LEFT);

const fmtLinear = (ax: number, b: number) => {
  const parts: string[] = [];
  if (ax !== 0) parts.push(ax === 1 ? "x" : ax === -1 ? "−x" : `${es(ax)}x`);
  if (b !== 0 || parts.length === 0) {
    if (parts.length === 0) parts.push(es(b));
    else parts.push(b > 0 ? `+ ${es(b)}` : `− ${es(Math.abs(b))}`);
  }
  return parts.join(" ");
};

type State = { m: number; ax: number; b: number; checked: boolean };
const INITIAL: State = { m: 1, ax: 1, b: 0, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    m: Math.round(num(s.m, INITIAL.m, M_MIN, M_MAX)),
    ax: Math.round(num(s.ax, INITIAL.ax, AX_MIN, AX_MAX)),
    b: Math.round(num(s.b, INITIAL.b, B_MIN, B_MAX)),
    checked: s.checked === true,
  };
};

/**
 * Validador puro del reto:
 *   Multiplicar por m = m.c.m.(4, 5) = 20 y simplificar
 *   3(x − 2)/4 − (2x − 4)/5 + 1 = 15(x − 2) − 4(2x − 4) + 20 = 7x + 6.
 */
export function checkFirstDegreeExpr4(m: number, ax: number, b: number) {
  if (m !== 20) {
    return {
      ok: false,
      message: `Elegiste m = ${es(m)}, pero el m.c.m.(4, 5) es 20 (el menor número que elimina ambos denominadores).`,
    };
  }
  if (ax !== 7) {
    return {
      ok: false,
      message: `Con m = 20 queda 15(x − 2) − 4(2x − 4) + 20. En x tienes 15x − 8x = 7x, y marcas ${es(ax)}x.`,
    };
  }
  if (b !== 6) {
    return {
      ok: false,
      message: `El coeficiente de x ya es 7, pero el término numérico es −30 + 16 + 20 = +6 (recuerda −4·(−4) = +16 y 20·1 = +20), y marcas ${es(b)}.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: con m = 20 queda 15(x − 2) − 4(2x − 4) + 20 = 15x − 30 − 8x + 16 + 20 = 7x + 6.",
  };
}

export default function A39ExpresionesPrimerGrado() {
  const [state, setState] = useNotebookState("n4a-39", INITIAL, validate);
  const result = state.checked ? checkFirstDegreeExpr4(state.m, state.ax, state.b) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Quitar paréntesis y reducir",
      beats: 3,
      tutor: {
        say: ["Multiplica cada paréntesis por el número de delante con su signo y agrupa después las x y los números."],
        doubts: [
          {
            id: "desaparece-x",
            label: "¿Puede desaparecer la x al reducir?",
            message: "Sí: en 5x + 3(1 − x) − 12 − 2(x − 5) queda (5 − 3 − 2)x + (3 − 12 + 10) = 0x + 1 = 1.",
          },
        ],
      },
    },
    {
      title: "Quitar denominadores con el m.c.m.",
      beats: 3,
      tutor: {
        say: ["Al multiplicar toda la expresión por el m.c.m., cada denominador desaparece y queda una expresión con coeficientes enteros."],
        doubts: [
          {
            id: "termino-suelto",
            label: "¿Por qué hay que multiplicar también el +1 o +3/4?",
            message: "Porque la propiedad distributiva se aplica a todos los sumandos de la expresión, tengan x o no.",
          },
        ],
      },
    },
    {
      title: "Sustituir expresiones y porcentajes",
      beats: 3,
      tutor: {
        say: ["Al sustituir una letra por una expresión completa, protégela siempre entre paréntesis."],
        doubts: [
          {
            id: "subida-12",
            label: "¿Por qué subir un 12 % da 1,12x?",
            message: "A la cantidad inicial x (que es 1·x) se le suma 0,12x: x + 0,12x = (1 + 0,12)x = 1,12x.",
          },
        ],
      },
    },
    {
      title: "Reto: × 20 y simplifica con denominadores",
      done: solved,
      tutor: {
        say: ["Ajusta m al m.c.m.(4, 5) y después lleva las barras de x y del término independiente al resultado reducido."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "20 : 4 = 5 → 5·3(x − 2) = 15(x − 2); 20 : 5 = 4 → −4(2x − 4) = −8x + 16; y 20 · 1 = 20.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-39"
      title="Expresiones de primer grado"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · paréntesis y signos">Quitar paréntesis y reducir</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Reparte cada número por su paréntesis <strong>con su signo</strong> y agrupa después términos semejantes:
                    </p>
                    <Formula tex="3(5x - 7) + 2(x - 1) - 5x + 3" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="= 15x - 21 + 2x - 2 - 5x + 3 = 12x - 20" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>A veces las x se anulan por completo:</p>
                    <Formula tex="5x + 3(1 - x) - 12 - 2(x - 5) = 5x + 3 - 3x - 12 - 2x + 10 = 1" />
                    <Note tone="red">
                      En <span style={{ color: INK.red }}>{"−2(x − 5) = −2x + 10"}</span>, menos por menos da más.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Pasos para quitar paréntesis y reducir 3(5x − 7) + 2(x − 1) − 5x + 3">
                    <rect x={36} y={32} width={408} height={54} rx={9} fill={`${C.curve}14`} stroke={C.curve} strokeWidth={1.6} />
                    <text x={240} y={64} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.curve}>
                      3(5x − 7) + 2(x − 1) − 5x + 3
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={36} y={108} width={408} height={54} rx={9} fill={`${C.point}14`} stroke={C.point} strokeWidth={1.6} />
                        <text x={240} y={140} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.point}>
                          15x − 21 + 2x − 2 − 5x + 3
                        </text>

                        <rect x={96} y={182} width={288} height={44} rx={9} fill={`${C.tangent}1c`} stroke={C.tangent} strokeWidth={1.8} />
                        <text x={240} y={210} textAnchor="middle" fontSize={17} fontWeight={700} fill={C.tangent}>
                          (15 + 2 − 5)x + (−21 − 2 + 3) = 12x − 20
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={36} y={244} width={408} height={52} rx={9} fill={`${INK.red}12`} stroke={INK.red} strokeWidth={1.6} />
                        <text x={240} y={266} textAnchor="middle" fontSize={13} fontWeight={600} fill={INK.red}>
                          Cuando se anulan las x: 5x + 3 − 3x − 12 − 2x + 10
                        </text>
                        <text x={240} y={286} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.ink}>
                          = 0x + 1 = 1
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
              <PageHeading eyebrow="Explicar · común múltiplo">Quitar denominadores con el m.c.m.</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Multiplicar <strong>toda</strong> la expresión por el <strong>m.c.m.</strong> de los denominadores escala los números para quitar las fracciones (recuerda que el resultado queda multiplicado por ese m.c.m.):
                    </p>
                    <Formula tex="\dfrac{x}{2} - \dfrac{x}{3} + \dfrac{3}{4}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con m.c.m.(2, 3, 4) = 12, cada término se multiplica por 12:</p>
                    <Formula tex="12\left(\dfrac{x}{2} - \dfrac{x}{3} + \dfrac{3}{4}\right) = 6x - 4x + 9 = 2x + 9" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      No te dejes sin multiplicar el término sin x: <span style={{ color: INK.red }}>{"12 · 3/4 = 9"}</span> (no 3).
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Multiplicación por 12 de cada término en x/2 − x/3 + 3/4">
                    <text x={44} y={38} fontSize={14} fill={C.muted}>
                      m.c.m.(2, 3, 4) = 12 → multiplica cada término:
                    </text>

                    {[
                      { x: 44, top: "x / 2", factor: "12 : 2 = 6", res: "6x", col: C.curve },
                      { x: 184, top: "− x / 3", factor: "12 : 3 = 4", res: "−4x", col: INK.red },
                      { x: 324, top: "+ 3 / 4", factor: "12 : 4 = 3", res: "+9", col: C.tangent },
                    ].map((card) => (
                      <g key={card.top}>
                        <rect x={card.x} y={62} width={116} height={116} rx={10} fill={`${card.col}16`} stroke={card.col} strokeWidth={1.7} />
                        <text x={card.x + 58} y={96} textAnchor="middle" fontSize={18} fontWeight={700} fill={card.col}>
                          {card.top}
                        </text>
                        {beat >= 1 && (
                          <>
                            <text x={card.x + 58} y={126} textAnchor="middle" fontSize={12} fill={C.muted}>
                              ×12 ({card.factor})
                            </text>
                            <text x={card.x + 58} y={160} textAnchor="middle" fontSize={20} fontWeight={700} fill={card.col}>
                              {card.res}
                            </text>
                          </>
                        )}
                      </g>
                    ))}

                    {beat >= 1 && (
                      <text x={240} y={222} textAnchor="middle" fontSize={19} fontWeight={700} fill={C.tangent}>
                        6x − 4x + 9 = 2x + 9
                      </text>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={54} y={244} width={372} height={46} rx={9} fill={`${INK.red}12`} stroke={INK.red} strokeWidth={1.5} />
                        <text x={240} y={272} textAnchor="middle" fontSize={14} fontWeight={600} fill={INK.red}>
                          Error frecuente: olvidar multiplicar 3/4 por 12 y dejar 2x + 3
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
              <PageHeading eyebrow="Explicar · sustitución y variaciones">Sustituir expresiones y porcentajes</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Al sustituir una letra por una expresión, escríbela siempre <strong>entre paréntesis</strong>. En <strong>4x + 3y − 3</strong>, si <strong>x = 7 − 4y</strong>:
                    </p>
                    <Formula tex="4(7 - 4y) + 3y - 3 = 28 - 16y + 3y - 3 = -13y + 25" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Lo mismo con 2x − 3y + 1 si x = 1 + 5y:</p>
                    <Formula tex="2(1 + 5y) - 3y + 1 = 2 + 10y - 3y + 1 = 7y + 3" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>En porcentajes, una subida del 12 % sobre x es:</p>
                    <Formula tex="x + 0{,}12x = 1{,}12x" />
                    <Note tone="red">
                      <span style={{ color: INK.red }}>{"0,12x"}</span> es solo el aumento; <span style={{ color: INK.red }}>{"x + 12"}</span> confunde porcentaje con cantidad fija.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Sustitución con paréntesis de x = 7 − 4y y barra de aumento porcentual 1,12x">
                    <text x={40} y={36} fontSize={14} fill={C.curve}>
                      1. Sustituir x por (7 − 4y) en 4x + 3y − 3:
                    </text>

                    <rect x={44} y={54} width={392} height={74} rx={10} fill={`${C.curve}12`} stroke={C.curve} strokeWidth={1.6} />
                    <text x={240} y={82} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.ink}>
                      4 · [ 7 − 4y ] + 3y − 3
                    </text>
                    <text x={240} y={110} textAnchor="middle" fontSize={15} fontWeight={700} fill={beat >= 1 ? C.tangent : C.muted}>
                      {beat >= 1 ? "= 28 − 16y + 3y − 3 = −13y + 25" : "Los corchetes/paréntesis protegen los dos términos"}
                    </text>

                    {beat >= 2 && (
                      <g>
                        <text x={40} y={172} fontSize={14} fill={C.point}>
                          2. Subida del 12 % sobre una cantidad x:
                        </text>
                        <Sketch
                          src={ETIQUETA_SRC}
                          x={74}
                          y={222}
                          w={56}
                          fallback={<EtiquetaFallback x={74} y={222} />}
                        />
                        <rect x={122} y={196} width={220} height={42} rx={6} fill={`${C.curve}22`} stroke={C.curve} strokeWidth={1.7} />
                        <text x={232} y={222} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.curve}>
                          100 % = 1 · x
                        </text>
                        <rect x={342} y={196} width={76} height={42} rx={6} fill={`${C.tangent}28`} stroke={C.tangent} strokeWidth={1.7} />
                        <text x={380} y={222} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.tangent}>
                          +0,12x
                        </text>
                        <text x={270} y={272} textAnchor="middle" fontSize={17} fontWeight={700} fill={C.tangent}>
                          Total actual = x + 0,12x = 1,12x
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const cleanMcm = state.m === 20;
        const mColor = cleanMcm ? C.tangent : C.curve;
        const xColor = solved ? C.tangent : C.point;
        const bColor = solved ? C.tangent : C.curve;
        const polyTxt = fmtLinear(state.ax, state.b);

        // Valor de prueba en x = 3 en escala fija [-40, 60]
        const VAL_MIN = -20;
        const VAL_MAX = 40;
        const xBarVal = (v: number) =>
          SLIDE_LEFT + ((Math.max(VAL_MIN, Math.min(VAL_MAX, v)) - VAL_MIN) / (VAL_MAX - VAL_MIN)) * (SLIDE_RIGHT - SLIDE_LEFT);

        // En x = 3: 3(3-2)/4 - (6-4)/5 + 1 = 3/4 - 2/5 + 1 = 15/20 - 8/20 + 20/20 = 27/20 = 1,35 -> × m
        const targetAt3 = state.m * 1.35;
        const userAt3 = state.ax * 3 + state.b;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">
              Quita denominadores y simplifica
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  1. Ajusta <strong>m</strong> al <strong>m.c.m.(4, 5)</strong>.<br />
                  2. Ajusta el coeficiente de <strong>x</strong> y el término independiente hasta obtener la expresión reducida tras multiplicar por <strong>m</strong>.
                </p>
                <Formula tex="\dfrac{3(x - 2)}{4} - \dfrac{2x - 4}{5} + 1" />
                <Note tone="blue">
                  m = {es(state.m)} · Tu expresión: <strong>{polyTxt}</strong>
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg
                  className="nb-graph"
                  viewBox="0 0 480 320"
                  role="group"
                  aria-label="Reto: elegir m = 20 y ajustar el polinomio reducido de 3(x−2)/4 − (2x−4)/5 + 1"
                >
                  {/* Pista m */}
                  <text x={30} y={44} fontSize={13} fontWeight={600} fill={mColor} pointerEvents="none">
                    m = {es(state.m)}
                  </text>
                  <line x1={SLIDE_LEFT} y1={40} x2={SLIDE_RIGHT} y2={40} stroke={C.muted} strokeWidth={1.6} pointerEvents="none" />
                  {[1, 4, 5, 10, 15, 20, 24].map((v) => (
                    <g key={v} pointerEvents="none">
                      <line x1={xM(v)} y1={34} x2={xM(v)} y2={46} stroke={C.muted} strokeWidth={1.2} />
                      <text x={xM(v)} y={24} textAnchor="middle" fontSize={11} fill={C.muted}>
                        {v}
                      </text>
                    </g>
                  ))}
                  <DraggablePoint
                    x={xM(state.m)}
                    y={40}
                    label="Multiplicador m"
                    color={mColor}
                    step={(SLIDE_RIGHT - SLIDE_LEFT) / (M_MAX - M_MIN)}
                    onMove={(mx) =>
                      setState((s) => ({
                        ...s,
                        m: Math.max(M_MIN, Math.min(M_MAX, Math.round(M_MIN + ((mx - SLIDE_LEFT) / (SLIDE_RIGHT - SLIDE_LEFT)) * (M_MAX - M_MIN)))),
                        checked: false,
                      }))
                    }
                  />

                  {/* Estado del producto al multiplicar por m */}
                  <g pointerEvents="none">
                    <rect x={30} y={64} width={416} height={38} rx={7} fill="#f8fafc" stroke={cleanMcm ? C.tangent : "#cbd5e6"} strokeWidth={1.4} />
                    <text x={238} y={88} textAnchor="middle" fontSize={14} fontWeight={600} fill={cleanMcm ? C.tangent : C.muted}>
                      {cleanMcm
                        ? "× 20 → 15(x − 2) − 4(2x − 4) + 20"
                        : `× ${es(state.m)} todavía no elimina ambos denominadores (4 y 5)`}
                    </text>
                  </g>

                  {/* Pista coef x */}
                  <text x={30} y={142} fontSize={13} fontWeight={600} fill={xColor} pointerEvents="none">
                    coef. x: {es(state.ax)}
                  </text>
                  <line x1={SLIDE_LEFT} y1={138} x2={SLIDE_RIGHT} y2={138} stroke={C.muted} strokeWidth={1.6} pointerEvents="none" />
                  {[-4, 0, 4, 7, 12].map((v) => (
                    <g key={v} pointerEvents="none">
                      <line x1={xAx(v)} y1={132} x2={xAx(v)} y2={144} stroke={C.muted} strokeWidth={1.2} />
                      <text x={xAx(v)} y={122} textAnchor="middle" fontSize={11} fill={C.muted}>
                        {es(v)}
                      </text>
                    </g>
                  ))}
                  <DraggablePoint
                    x={xAx(state.ax)}
                    y={138}
                    label="Coeficiente de x"
                    color={xColor}
                    step={(SLIDE_RIGHT - SLIDE_LEFT) / (AX_MAX - AX_MIN)}
                    onMove={(mx) =>
                      setState((s) => ({
                        ...s,
                        ax: Math.max(AX_MIN, Math.min(AX_MAX, Math.round(AX_MIN + ((mx - SLIDE_LEFT) / (SLIDE_RIGHT - SLIDE_LEFT)) * (AX_MAX - AX_MIN)))),
                        checked: false,
                      }))
                    }
                  />

                  {/* Pista término independiente */}
                  <text x={30} y={196} fontSize={13} fontWeight={600} fill={bColor} pointerEvents="none">
                    término: {es(state.b)}
                  </text>
                  <line x1={SLIDE_LEFT} y1={192} x2={SLIDE_RIGHT} y2={192} stroke={C.muted} strokeWidth={1.6} pointerEvents="none" />
                  {[-10, -5, 0, 6, 10, 16].map((v) => (
                    <g key={v} pointerEvents="none">
                      <line x1={xB(v)} y1={186} x2={xB(v)} y2={198} stroke={C.muted} strokeWidth={1.2} />
                      <text x={xB(v)} y={176} textAnchor="middle" fontSize={11} fill={C.muted}>
                        {es(v)}
                      </text>
                    </g>
                  ))}
                  <DraggablePoint
                    x={xB(state.b)}
                    y={192}
                    label="Término independiente"
                    color={bColor}
                    step={(SLIDE_RIGHT - SLIDE_LEFT) / (B_MAX - B_MIN)}
                    onMove={(mx) =>
                      setState((s) => ({
                        ...s,
                        b: Math.max(B_MIN, Math.min(B_MAX, Math.round(B_MIN + ((mx - SLIDE_LEFT) / (SLIDE_RIGHT - SLIDE_LEFT)) * (B_MAX - B_MIN)))),
                        checked: false,
                      }))
                    }
                  />

                  {/* Comparación en escala fija en x = 3 */}
                  <g pointerEvents="none">
                    <text x={30} y={236} fontSize={12} fill={C.muted}>
                      Comprobación en x = 3 (escala fija):
                    </text>
                    <line x1={xBarVal(0)} y1={244} x2={xBarVal(0)} y2={302} stroke={C.muted} strokeWidth={1.2} />
                    <text x={30} y={262} fontSize={12} fill={C.curve}>
                      m·E(3) = {es(targetAt3, 2)}
                    </text>
                    <rect
                      x={Math.min(xBarVal(0), xBarVal(targetAt3))}
                      y={248}
                      width={Math.max(4, Math.abs(xBarVal(targetAt3) - xBarVal(0)))}
                      height={18}
                      rx={4}
                      fill={`${C.curve}2a`}
                      stroke={C.curve}
                      strokeWidth={1.4}
                    />
                    <text x={30} y={292} fontSize={12} fill={xColor}>
                      Tu expr. = {es(userAt3)}
                    </text>
                    <rect
                      x={Math.min(xBarVal(0), xBarVal(userAt3))}
                      y={278}
                      width={Math.max(4, Math.abs(xBarVal(userAt3) - xBarVal(0)))}
                      height={18}
                      rx={4}
                      fill={`${xColor}30`}
                      stroke={xColor}
                      strokeWidth={1.4}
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

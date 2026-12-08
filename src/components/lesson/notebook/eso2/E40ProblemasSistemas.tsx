"use client";

import type { KeyboardEvent } from "react";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C, Line, Tag } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const TAZA_CAFE_SRC = "/lesson/notebook/sistemas-2eso/taza-cafe.png";
const BOLLO_SRC = "/lesson/notebook/sistemas-2eso/bollo.png";

function TazaCafeFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M${x - 13},${y - 8} H${x + 11} V${y + 6} C${x + 11},${y + 14} ${x - 13},${y + 14} ${x - 13},${y + 6} Z`} fill="#f8fafc" stroke={C.ink} strokeWidth={1.6} />
      <path d={`M${x + 11},${y - 4} C${x + 18},${y - 4} ${x + 18},${y + 6} ${x + 11},${y + 6}`} fill="none" stroke={C.ink} strokeWidth={1.6} />
      <ellipse cx={x - 1} cy={y - 8} rx={12} ry={3} fill="#78350f" stroke={C.ink} strokeWidth={1.2} />
      <path d={`M${x - 17},${y + 13} H${x + 15}`} stroke={C.ink} strokeWidth={1.6} strokeLinecap="round" />
    </g>
  );
}

function BolloFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path
        d={`M${x - 16},${y + 6} C${x - 16},${y - 10} ${x + 16},${y - 10} ${x + 16},${y + 6} Q${x},${y + 11} ${x - 16},${y + 6} Z`}
        fill="#fde68a"
        stroke={C.ink}
        strokeWidth={1.6}
      />
      <path d={`M${x - 7},${y - 5} L${x - 4},${y + 5} M${x + 5},${y - 5} L${x + 7},${y + 5}`} stroke="#ad7930" strokeWidth={1.3} />
    </g>
  );
}

/** Corchete vertical a la derecha de las barras, de y1 a y2. */
const bracket = (x: number, y1: number, y2: number) => `M${x},${y1} h8 V${y2} h-8`;

/* ---------- Hoja 1: las edades como barras ---------- */

const AGE_U = 14; // px por año
const AGE_X = 120;
const PEPA_Y = 96;
const ENRIQUE_Y = 170;
const AGE_H = 38;

function AgeBars({ beat }: { beat: number }) {
  const yW = 8 * AGE_U;
  const fiveW = 5 * AGE_U;
  const end = AGE_X + yW + fiveW;
  const yText = beat >= 2 ? "y = 8" : "y";
  const fiveFaded = beat === 2;
  const braceX = end + 14;
  const braceText = beat === 1 ? "21 años" : beat === 2 ? "21 − 5 = 16" : "21 ✓";
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Barras de las edades de Pepa (x) y Enrique (y): x = y + 5 y x + y = 21">
      <text x={AGE_X - 10} y={PEPA_Y + 24} textAnchor="end" fontSize={15} fill={C.ink}>
        Pepa
      </text>
      <text x={AGE_X - 10} y={ENRIQUE_Y + 24} textAnchor="end" fontSize={15} fill={C.ink}>
        Enrique
      </text>

      {/* Pepa: al principio una sola barra x; después, y + 5 */}
      {beat === 0 ? (
        <>
          <rect x={AGE_X} y={PEPA_Y} width={yW + fiveW} height={AGE_H} fill={`${C.point}26`} stroke={C.point} strokeWidth={1.8} />
          <text x={AGE_X + (yW + fiveW) / 2} y={PEPA_Y + 25} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.point}>
            x
          </text>
          <line x1={AGE_X + yW} y1={ENRIQUE_Y} x2={AGE_X + yW} y2={PEPA_Y} stroke={C.secant} strokeWidth={1.4} strokeDasharray="4 4" />
          <text x={AGE_X + yW + fiveW / 2} y={PEPA_Y - 10} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.secant}>
            5 más
          </text>
        </>
      ) : (
        <>
          <rect x={AGE_X} y={PEPA_Y} width={yW} height={AGE_H} fill={`${C.curve}26`} stroke={C.curve} strokeWidth={1.8} />
          <text x={AGE_X + yW / 2} y={PEPA_Y + 25} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.curve}>
            {yText}
          </text>
          <g opacity={fiveFaded ? 0.3 : 1}>
            <rect
              x={AGE_X + yW}
              y={PEPA_Y}
              width={fiveW}
              height={AGE_H}
              fill={`${C.secant}26`}
              stroke={C.secant}
              strokeWidth={1.8}
              strokeDasharray={fiveFaded ? "5 4" : undefined}
            />
            <text x={AGE_X + yW + fiveW / 2} y={PEPA_Y + 25} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.secant}>
              5
            </text>
          </g>
        </>
      )}
      {beat === 3 && (
        <text x={AGE_X + (yW + fiveW) / 2} y={PEPA_Y - 10} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.tangent}>
          x = 8 + 5 = 13
        </text>
      )}

      {/* Enrique: y */}
      <rect x={AGE_X} y={ENRIQUE_Y} width={yW} height={AGE_H} fill={`${C.curve}26`} stroke={C.curve} strokeWidth={1.8} />
      <text x={AGE_X + yW / 2} y={ENRIQUE_Y + 25} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.curve}>
        {yText}
      </text>

      {beat >= 1 && (
        <>
          <path d={bracket(braceX, PEPA_Y, ENRIQUE_Y + AGE_H)} fill="none" stroke={beat === 3 ? C.tangent : C.ink} strokeWidth={1.6} />
          <text x={braceX + 16} y={(PEPA_Y + ENRIQUE_Y + AGE_H) / 2 + 5} fontSize={15} fontWeight={700} fill={beat === 3 ? C.tangent : C.ink}>
            {braceText}
          </text>
        </>
      )}
    </svg>
  );
}

/* ---------- Reto: entradas de cine con cintas de euros ---------- */

const EUR = 12; // px por euro
const TAPE_X = 96;
const TOP_Y = 70;
const LOW_Y = 196;
const TAPE_H = 34;
const N_UNKNOWN_W = 60; // ancho provisional de una n todavía sin sustituir
const A_MIN = 4;
const A_MAX = 10.5;

const clampA = (v: number) => Math.max(A_MIN, Math.min(A_MAX, Math.round(v * 2) / 2));

export type CinemaState = { a: number; subs: number; checked: boolean };
export const INITIAL_CINEMA: CinemaState = { a: 6, subs: 0, checked: false };

/** Acepta también el estado antiguo ({ adult, child, checked }): el precio de adulto pasa a ser a. */
const validate = (raw: unknown): CinemaState => {
  const s = (raw ?? {}) as Partial<CinemaState> & { adult?: unknown };
  const a = typeof s.a === "number" ? s.a : s.adult;
  return {
    a: clampA(num(a, INITIAL_CINEMA.a, A_MIN, A_MAX)),
    subs: Math.round(num(s.subs, 0, 0, 2)),
    checked: s.checked === true,
  };
};

/** Validador puro de precios: 2a + n = 21 y a + 2n = 18. */
export function checkCinemaTickets(adult: number, child: number) {
  const buy1 = 2 * adult + child;
  const buy2 = adult + 2 * child;
  if (Math.abs(buy1 - 21) > 1e-9) {
    return {
      ok: false,
      message: `Con adulto = ${es(adult)} € y niño = ${es(child)} €, dos entradas de adulto y una de niño cuestan ${es(buy1)} €, pero deben sumar 21 €.`,
    };
  }
  if (Math.abs(buy2 - 18) > 1e-9) {
    return {
      ok: false,
      message: `La primera compra ya suma 21 €, pero una de adulto y dos de niño cuestan ${es(buy2)} € en vez de 18 €.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: entrada de adulto = 8 € y entrada de niño = 5 € (2 · 8 + 5 = 21 € y 8 + 2 · 5 = 18 €).",
  };
}

/** Corrección del reto: primero la sustitución de las dos n, después el precio a. */
export function checkCinemaSubstitution(s: Pick<CinemaState, "a" | "subs">) {
  if (s.subs < 2) {
    const left = 2 - s.subs;
    return {
      ok: false,
      message: `En la 2.ª compra ${left === 1 ? "queda una entrada de niño" : "quedan dos entradas de niño"} sin precio. La 1.ª compra dice n = 21 − 2a: pulsa cada n de abajo para sustituirla.`,
    };
  }
  const n = 21 - 2 * s.a;
  const total = s.a + 2 * n;
  if (Math.abs(total - 18) > 1e-9) {
    return {
      ok: false,
      message: `Con a = ${es(s.a)} €, n = 21 − 2 · ${es(s.a)} = ${es(n)} € y la 2.ª compra cuesta ${es(s.a)} + 2 · ${es(n)} = ${es(total)} €, no 18 €. ${
        total > 18 ? "Alarga a" : "Acorta a"
      }: cada euro más en a quita 3 € a la 2.ª compra (a + 2(21 − 2a) = 42 − 3a).`,
    };
  }
  return checkCinemaTickets(s.a, n);
}

const pressKey = (fn: () => void) => (event: KeyboardEvent) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  event.preventDefault();
  event.stopPropagation();
  fn();
};

function Piece({ x, y, w, color, label, faded = false }: { x: number; y: number; w: number; color: string; label: string; faded?: boolean }) {
  if (w <= 0) return null;
  return (
    <g pointerEvents="none">
      <rect
        x={x}
        y={y}
        width={w}
        height={TAPE_H}
        fill={faded ? "none" : `${color}26`}
        stroke={color}
        strokeWidth={1.7}
        strokeDasharray={faded ? "5 4" : undefined}
      />
      {w >= 18 && (
        <text x={x + w / 2} y={y + 23} textAnchor="middle" fontSize={16} fontWeight={700} fill={color}>
          {label}
        </text>
      )}
    </g>
  );
}

const secondTex = (subs: number) =>
  subs === 0 ? "a + n + n = 18" : subs === 1 ? "a + (21 - 2a) + n = 18" : "a + 2(21 - 2a) = 18";

export default function E40ProblemasSistemas() {
  const [state, setState] = useNotebookState("n2e-40", INITIAL_CINEMA, validate);
  const result = state.checked ? checkCinemaSubstitution(state) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Cuatro pasos para plantear",
      beats: 4,
      tutor: {
        say: ["Nombra las dos incógnitas, escribe una ecuación por cada dato, resuelve y comprueba que el resultado tiene sentido."],
        doubts: [
          {
            id: "sentido",
            label: "¿Qué significa comprobar el sentido?",
            message: "Que una edad, un precio o un número de personas no pueden ser negativos ni absurdos.",
          },
        ],
      },
    },
    {
      title: "Dos datos, dos rectas",
      beats: 3,
      tutor: {
        say: ["Cada dato del enunciado es una recta. El punto donde se cortan responde a los dos datos a la vez."],
        doubts: [
          {
            id: "natural",
            label: "¿Y si el corte no tuviera coordenadas enteras?",
            message: "Entonces el problema no tendría solución: el número de chicos y de chicas tiene que ser un número natural.",
          },
        ],
      },
    },
    {
      title: "Precios en una cafetería",
      beats: 3,
      tutor: {
        say: ["Cada compra del enunciado se traduce en una ecuación con los precios c y b."],
        doubts: [
          {
            id: "despeje",
            label: "¿Qué incógnita conviene despejar?",
            message: "La b en 2c + b = 3, porque tiene coeficiente 1: b = 3 − 2c.",
          },
        ],
      },
    },
    {
      title: "Reto: entradas de cine",
      done: solved,
      tutor: {
        say: ["La 1.ª compra fija n = 21 − 2a. Sustituye las dos n de la 2.ª compra y ajusta a hasta que esa compra cueste 18 €."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "a + 2(21 − 2a) = 18 queda 42 − 3a = 18, así que 3a = 24.",
          },
        ],
      },
    },
  ];

  const n = 21 - 2 * state.a;
  const nW = n * EUR;
  const aW = state.a * EUR;
  const aCol = solved ? C.tangent : C.curve;
  const nCol = solved ? C.tangent : C.point;
  const substitute = () => setState((s) => ({ ...s, subs: Math.min(2, s.subs + 1), checked: false }));

  return (
    <Notebook
      lessonId="n2e-40"
      title="Problemas con sistemas"
      level="2.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL_CINEMA)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · nombrar, plantear, resolver, comprobar">Cuatro pasos para plantear</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Pepa tiene 5 años más que Enrique, y entre los dos suman 21 años.</p>
                  <p>
                    <strong>1. Nombra:</strong> x es la edad de Pepa; y, la de Enrique.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>2. Plantea</strong> una ecuación por dato:
                    </p>
                    <Formula tex="\begin{cases} x = y + 5 \\ x + y = 21 \end{cases}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      <strong>3. Resuelve.</strong> Sin los 5 años de ventaja quedan dos y iguales:
                    </p>
                    <Formula tex="(y + 5) + y = 21 \;\Rightarrow\; 2y = 16 \;\Rightarrow\; y = 8" />
                  </Reveal>
                  <Reveal at={3} beat={beat}>
                    <p>
                      <strong>4. Comprueba:</strong> Pepa tiene 13 años y Enrique, 8. 13 − 8 = 5 y 13 + 8 = 21.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <AgeBars beat={beat} />
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          return (
            <>
              <PageHeading eyebrow="Explicar · un dato, una recta">Dos datos, dos rectas</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    En una clase hay 29 estudiantes, y hay 3 chicas más que chicos. Sea x el número de chicos e y el de chicas.
                  </p>
                  <p>
                    El total da la recta <strong>x + y = 29</strong>.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>
                      La diferencia da la recta <strong>y = x + 3</strong>.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Se cortan en <strong>(13, 16)</strong>: 13 chicos y 16 chicas. 13 + 16 = 29 y 16 − 13 = 3. Son números naturales, así
                      que la respuesta tiene sentido.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Rectas x + y = 29 e y = x + 3, que se cortan en (13, 16)" xMin={-2} xMax={30} yMin={-2} yMax={30}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Line plot={plot} through={[0, 29]} slope={-1} color={C.curve} />
                        <Tag plot={plot} x={3} y={26} text="x + y = 29" color={C.curve} side={1} dy={-8} />
                        {beat >= 1 && (
                          <>
                            <Line plot={plot} through={[0, 3]} slope={1} color={C.secant} />
                            <Tag plot={plot} x={24} y={27} text="y = x + 3" color={C.secant} side={-1} dy={-8} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <line x1={plot.x(13)} y1={plot.y(16)} x2={plot.x(13)} y2={plot.y(0)} stroke={C.tangent} strokeDasharray="4 4" />
                            <line x1={plot.x(0)} y1={plot.y(16)} x2={plot.x(13)} y2={plot.y(16)} stroke={C.tangent} strokeDasharray="4 4" />
                            <circle cx={plot.x(13)} cy={plot.y(16)} r={6} fill={C.tangent} />
                            {/* Entre las dos rectas, a la derecha del corte: ahí no hay trazos. */}
                            <text x={plot.x(13) + 30} y={plot.y(16) + 5} fontSize={15} fontWeight={700} fill={C.tangent}>
                              (13, 16)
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

        if (page === 2) {
          const priceTag = (x: number, y: number, text: string) => (
            <text x={x} y={y + 40} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.tangent}>
              {text}
            </text>
          );
          return (
            <>
              <PageHeading eyebrow="Explicar · precios con decimales">Precios en una cafetería</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Dos cafés (<strong>c</strong>) y un bollo (<strong>b</strong>) cuestan 3 €. Un café y dos bollos cuestan 3,60 €.
                  </p>
                  <Formula tex="\begin{cases} 2c + b = 3 \\ c + 2b = 3{,}60 \end{cases}" />
                  <Reveal at={1} beat={beat}>
                    <p>Despejamos b = 3 − 2c y sustituimos en la 2.ª:</p>
                    <Formula tex="c + 2(3 - 2c) = 3{,}60 \;\Rightarrow\; 6 - 3c = 3{,}60 \;\Rightarrow\; c = 0{,}80" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="b = 3 - 2 \cdot 0{,}80 = 1{,}40" />
                    <p>Un café cuesta 0,80 € y un bollo, 1,40 €.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dos compras en la cafetería con el precio de cada producto">
                    <text x={44} y={48} fontSize={14} fill={C.curve}>
                      1.ª compra
                    </text>
                    <Sketch src={TAZA_CAFE_SRC} x={78} y={84} w={42} h={42} fallback={<TazaCafeFallback x={78} y={84} />} />
                    <Sketch src={TAZA_CAFE_SRC} x={134} y={84} w={42} h={42} fallback={<TazaCafeFallback x={134} y={84} />} />
                    <text x={170} y={90} fontSize={16} fill={C.muted}>
                      +
                    </text>
                    <Sketch src={BOLLO_SRC} x={212} y={84} w={44} h={34} fallback={<BolloFallback x={212} y={84} />} />
                    <text x={270} y={90} fontSize={16} fontWeight={700} fill={C.curve}>
                      = 3 €
                    </text>
                    {beat >= 1 && (
                      <>
                        {priceTag(78, 84, "0,80 €")}
                        {priceTag(134, 84, "0,80 €")}
                      </>
                    )}
                    {beat >= 2 && priceTag(212, 84, "1,40 €")}

                    <text x={44} y={176} fontSize={14} fill={C.point}>
                      2.ª compra
                    </text>
                    <Sketch src={TAZA_CAFE_SRC} x={78} y={212} w={42} h={42} fallback={<TazaCafeFallback x={78} y={212} />} />
                    <text x={116} y={218} fontSize={16} fill={C.muted}>
                      +
                    </text>
                    <Sketch src={BOLLO_SRC} x={156} y={212} w={44} h={34} fallback={<BolloFallback x={156} y={212} />} />
                    <Sketch src={BOLLO_SRC} x={212} y={212} w={44} h={34} fallback={<BolloFallback x={212} y={212} />} />
                    <text x={270} y={218} fontSize={16} fontWeight={700} fill={C.point}>
                      = 3,60 €
                    </text>
                    {beat >= 1 && priceTag(78, 212, "0,80 €")}
                    {beat >= 2 && (
                      <>
                        {priceTag(156, 212, "1,40 €")}
                        {priceTag(212, 212, "1,40 €")}
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const target = TAPE_X + 18 * EUR;
        const lowNW = (i: number) => (i < state.subs ? nW : N_UNKNOWN_W);
        const lowPieces = [0, 1].map((i) => {
          const x = TAPE_X + aW + (i === 0 ? 0 : lowNW(0));
          return { i, x, w: lowNW(i), done: i < state.subs };
        });

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reto: entradas de cine</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Dos entradas de adulto (<strong>a</strong>) y una de niño (<strong>n</strong>) cuestan <strong>21 €</strong>. Una de adulto y
                  dos de niño cuestan <strong>18 €</strong>.
                </p>
                <p>
                  En la cinta de 21 €, n es lo que queda tras dos entradas de adulto: <strong>n = 21 − 2a</strong>. Pulsa cada n de la 2.ª
                  compra para sustituirla por ese trozo. Después arrastra el asa de a.
                </p>
                <Formula tex={secondTex(state.subs)} />
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: cintas de euros de las dos compras de entradas" data-notebook-interactive="true">
                  {/* 1.ª compra: cinta fija de 21 € = a + a + n */}
                  <text x={TAPE_X - 10} y={TOP_Y + 23} textAnchor="end" fontSize={14} fill={C.ink} pointerEvents="none">
                    1.ª
                  </text>
                  <path d={`M${TAPE_X},${TOP_Y - 8} v-6 H${TAPE_X + 21 * EUR} v6`} fill="none" stroke={C.ink} strokeWidth={1.4} pointerEvents="none" />
                  <text x={TAPE_X + (21 * EUR) / 2} y={TOP_Y - 20} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink} pointerEvents="none">
                    21 €
                  </text>
                  <Piece x={TAPE_X} y={TOP_Y} w={aW} color={aCol} label="a" />
                  <Piece x={TAPE_X + aW} y={TOP_Y} w={aW} color={aCol} label="a" />
                  <Piece x={TAPE_X + 2 * aW} y={TOP_Y} w={nW} color={nCol} label="n" />

                  {/* 2.ª compra: a + n + n, con la marca de 18 € */}
                  <text x={TAPE_X - 10} y={LOW_Y + 23} textAnchor="end" fontSize={14} fill={C.ink} pointerEvents="none">
                    2.ª
                  </text>
                  <line x1={target} y1={LOW_Y - 12} x2={target} y2={LOW_Y + TAPE_H + 10} stroke={C.ink} strokeWidth={1.6} strokeDasharray="5 4" pointerEvents="none" />
                  <text x={target} y={LOW_Y - 18} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink} pointerEvents="none">
                    18 €
                  </text>
                  <Piece x={TAPE_X} y={LOW_Y} w={aW} color={aCol} label="a" />
                  {lowPieces.map((p) =>
                    p.done ? (
                      <Piece key={p.i} x={p.x} y={LOW_Y} w={p.w} color={nCol} label="n" />
                    ) : (
                      <g
                        key={p.i}
                        role="button"
                        tabIndex={0}
                        aria-label="Sustituir esta n por 21 − 2a"
                        data-notebook-interactive="true"
                        style={{ cursor: "pointer" }}
                        onClick={substitute}
                        onKeyDown={pressKey(substitute)}
                      >
                        <rect x={p.x} y={LOW_Y} width={p.w} height={TAPE_H} fill="#ffffff" stroke={C.point} strokeWidth={2.2} strokeDasharray="5 4" />
                        <text x={p.x + p.w / 2} y={LOW_Y + 23} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.point} pointerEvents="none">
                          n ?
                        </text>
                      </g>
                    ),
                  )}

                  {/* Regla de euros común a las dos cintas */}
                  <g pointerEvents="none">
                    <line x1={TAPE_X} y1={276} x2={TAPE_X + 30 * EUR} y2={276} stroke={C.muted} strokeWidth={1.2} />
                    {Array.from({ length: 11 }, (_, k) => k * 3).map((eur) => (
                      <g key={eur}>
                        <line x1={TAPE_X + eur * EUR} y1={272} x2={TAPE_X + eur * EUR} y2={280} stroke={C.muted} strokeWidth={1.1} />
                        {eur % 6 === 0 && (
                          <text x={TAPE_X + eur * EUR} y={296} textAnchor="middle" fontSize={11} fill={C.muted}>
                            {eur} €
                          </text>
                        )}
                      </g>
                    ))}
                  </g>

                  {/* Asa de a: en el borde inferior de la 1.ª cinta, entre las dos a (los rótulos quedan en el centro de cada trozo). */}
                  <DraggablePoint
                    x={TAPE_X + aW}
                    y={TOP_Y + TAPE_H}
                    label="Precio a de la entrada de adulto"
                    color={aCol}
                    step={EUR / 2}
                    onMove={(mx) => setState((s) => ({ ...s, a: clampA((mx - TAPE_X) / EUR), checked: false }))}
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


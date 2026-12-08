"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const HOJA_TEST_SRC = "/lesson/notebook/sistemas-3eso/hoja-test.png";
const HAMBURGUESA_SRC = "/lesson/notebook/sistemas-3eso/hamburguesa.png";
const REFRESCO_SRC = "/lesson/notebook/sistemas-3eso/refresco.png";

function HojaTestFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 16} y={y - 20} width={32} height={40} rx={3} fill="#ffffff" stroke={C.ink} strokeWidth={1.6} />
      <rect x={x - 10} y={y - 11} width={7} height={7} rx={1.5} fill={`${C.tangent}33`} stroke={C.tangent} strokeWidth={1.2} />
      <line x1={x} y1={y - 7} x2={x + 11} y2={y - 7} stroke={C.ink} strokeWidth={1.4} />
      <rect x={x - 10} y={y + 1} width={7} height={7} rx={1.5} fill={`${INK.red}33`} stroke={INK.red} strokeWidth={1.2} />
      <line x1={x} y1={y + 5} x2={x + 11} y2={y + 5} stroke={C.ink} strokeWidth={1.4} />
    </g>
  );
}

function HamburguesaFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M${x - 16},${y - 2} C${x - 15},${y - 14} ${x + 15},${y - 14} ${x + 16},${y - 2} Z`} fill="#fde68a" stroke={C.ink} strokeWidth={1.5} />
      <rect x={x - 17} y={y - 1} width={34} height={5} rx={2.5} fill="#8d5b3e" stroke={C.ink} strokeWidth={1.3} />
      <path d={`M${x - 15},${y + 5} H${x + 15} C${x + 14},${y + 11} ${x - 14},${y + 11} ${x - 15},${y + 5} Z`} fill="#fde68a" stroke={C.ink} strokeWidth={1.5} />
    </g>
  );
}

function RefrescoFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <polygon points={`${x - 10},${y - 10} ${x + 10},${y - 10} ${x + 7},${y + 14} ${x - 7},${y + 14}`} fill="#dbeafe" stroke={C.ink} strokeWidth={1.5} />
      <line x1={x - 12} y1={y - 10} x2={x + 12} y2={y - 10} stroke={C.ink} strokeWidth={1.6} />
      <path d={`M${x + 2},${y - 10} L${x + 7},${y - 19} L${x + 12},${y - 19}`} fill="none" stroke={INK.red} strokeWidth={1.8} strokeLinecap="round" />
    </g>
  );
}

const LEFT = 82;
const RIGHT = 442;
const MAX_ITEM = 3; // 0 € .. 3,0 € en pasos de 0,1 €
const MAX_TOTAL = 9; // 0 € .. 9,0 €
const xItem = (eur: number) => LEFT + (eur / MAX_ITEM) * (RIGHT - LEFT);
const xTotal = (eur: number) => LEFT + (eur / MAX_TOTAL) * (RIGHT - LEFT);
const ITEM_STEP = ((RIGHT - LEFT) / MAX_ITEM) * 0.1;

const roundTenth = (v: number) => Math.round(v * 10) / 10;

type State = { burger: number; drink: number; checked: boolean };
const INITIAL: State = { burger: 1.0, drink: 1.0, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    burger: roundTenth(num(s.burger, INITIAL.burger, 0, MAX_ITEM)),
    drink: roundTenth(num(s.drink, INITIAL.drink, 0, MAX_ITEM)),
    checked: s.checked === true,
  };
};

/**
 * Validador puro del reto de T35:
 * 3 hamburguesas (h) + 2 refrescos (r) = 6,3 €
 * 2 hamburguesas (h) + 4 refrescos (r) = 6,6 €
 * Solución: h = 1,5 € y r = 0,9 €.
 */
export function checkBurgerMenu(burger: number, drink: number) {
  const buy1 = roundTenth(3 * burger + 2 * drink);
  const buy2 = roundTenth(2 * burger + 4 * drink);

  if (Math.abs(buy1 - 6.3) > 1e-6) {
    return {
      ok: false,
      message: `Con hamburguesa = ${es(burger)} € y refresco = ${es(drink)} €, 3 hamburguesas y 2 refrescos cuestan ${es(buy1)} €, pero deben sumar 6,3 €.`,
    };
  }
  if (Math.abs(buy2 - 6.6) > 1e-6) {
    return {
      ok: false,
      message: `La primera cuenta ya suma 6,3 €, pero 2 hamburguesas y 4 refrescos cuestan ${es(buy2)} € en vez de 6,6 €.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: hamburguesa = 1,5 € y refresco = 0,9 € (3 · 1,5 + 2 · 0,9 = 6,3 € y 2 · 1,5 + 4 · 0,9 = 6,6 €).",
  };
}

export default function T35ProblemasSistemas() {
  const [state, setState] = useNotebookState("n3e-35", INITIAL, validate);
  const result = state.checked ? checkBurgerMenu(state.burger, state.drink) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Cuatro pasos y test con penalización",
      beats: 3,
      tutor: {
        say: ["Nombra las dos incógnitas, traduce cada dato a una ecuación, resuelve e interpreta el resultado."],
        doubts: [
          {
            id: "interpretar",
            label: "¿Qué significa interpretar la solución?",
            message: "Comprobar que tiene sentido en el problema: un número de preguntas acertadas ha de ser entero y positivo.",
          },
        ],
      },
    },
    {
      title: "Sistemas con porcentajes",
      beats: 3,
      tutor: {
        say: ["Con un descuento del 18 %, pagas el 82 % del precio inicial (0,82x)."],
        doubts: [
          {
            id: "porcentaje",
            label: "¿De dónde salen 0,82 y 0,78?",
            message: "De restar el descuento al 100 %: 100 % − 18 % = 82 % = 0,82 y 100 % − 22 % = 78 % = 0,78.",
          },
        ],
      },
    },
    {
      title: "Cajas de bombones y conteo",
      beats: 3,
      tutor: {
        say: ["Una ecuación cuenta los envases (x + y = 60) y la otra cuenta el total de unidades (12x + 24y = 1 200)."],
        doubts: [
          {
            id: "simplificar",
            label: "¿Se puede simplificar 12x + 24y = 1 200?",
            message: "Sí: dividiendo entre 12 queda x + 2y = 100, mucho más fácil de resolver junto a x + y = 60.",
          },
        ],
      },
    },
    {
      title: "Reto: hamburguesas y refrescos",
      done: solved,
      tutor: {
        say: ["Ajusta el precio de la hamburguesa (h) y del refresco (r) hasta cuadrar 6,3 € y 6,6 €."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Plantea 3h + 2r = 6,3 y 2h + 4r = 6,6. Si doblas el primer pedido (6h + 4r = 12,6) y restas el segundo, 4h = 6.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-35"
      title="Problemas con sistemas de ecuaciones"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · método de resolución">Cuatro pasos y test con penalización</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    En un test de <strong>50 preguntas</strong>, cada acierto suma <strong>1 punto</strong> y cada fallo resta{" "}
                    <strong>0,5</strong>. La nota final es <strong>24,5</strong>.
                  </p>
                  <Formula tex="\begin{cases} x + y = 50 \\ x - 0{,}5y = 24{,}5 \end{cases}" />
                  <Reveal at={1} beat={beat}>
                    <Formula tex="x = 50 - y \;\Rightarrow\; 50 - 1{,}5y = 24{,}5 \;\Rightarrow\; y = 17" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      Aciertos x = 33 y fallos y = 17 (enteros positivos: 33 + 17 = 50 y 33 − 8,5 = 24,5 ✓).
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuatro pasos aplicados a un test de 50 preguntas">
                    <Sketch src={HOJA_TEST_SRC} x={418} y={56} w={42} h={50} fallback={<HojaTestFallback x={418} y={56} />} />

                    {["1. Nombrar", "2. Plantear", "3. Resolver", "4. Interpretar"].map((step, i) => (
                      <g key={step} opacity={i <= 1 || beat >= i - 1 ? 1 : 0.28}>
                        <rect x={24 + i * 90} y={32} width={82} height={36} rx={7} fill="#71508c16" stroke={C.point} strokeWidth={1.3} />
                        <text x={65 + i * 90} y={54} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.point}>
                          {step}
                        </text>
                      </g>
                    ))}

                    <text x={44} y={118} fontSize={14} fill={C.curve}>
                      Total de preguntas: aciertos (x) + fallos (y) = 50
                    </text>
                    <rect x={44} y={132} width={250} height={30} rx={5} fill={`${C.tangent}28`} stroke={C.tangent} strokeWidth={1.6} />
                    <text x={169} y={152} textAnchor="middle" fontSize={14} fill={C.tangent}>
                      {beat >= 2 ? "x = 33 aciertos (+33)" : "x aciertos"}
                    </text>
                    <rect x={294} y={132} width={130} height={30} rx={5} fill={`${INK.red}20`} stroke={INK.red} strokeWidth={1.6} />
                    <text x={359} y={152} textAnchor="middle" fontSize={14} fill={INK.red}>
                      {beat >= 1 ? "y = 17 fallos" : "y fallos"}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <text x={44} y={208} fontSize={14} fill={C.point}>
                          Sustitución: (50 − y) − 0,5y = 24,5 → 1,5y = 25,5 → y = 17
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={44} y={232} width={380} height={48} rx={8} fill={`${C.tangent}1c`} stroke={C.tangent} strokeWidth={1.6} />
                        <text x={234} y={261} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.tangent}>
                          Nota: 33 − 0,5 · 17 = 33 − 8,5 = 24,5 puntos ✓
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
              <PageHeading eyebrow="Explicar · rebajas encadenadas en dos prendas">Sistemas con porcentajes</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Una camiseta (<strong>x</strong>) y un pantalón (<strong>y</strong>) suman <strong>70 €</strong> antes de rebajas. Con{" "}
                    <strong>−18 %</strong> en la camiseta y <strong>−22 %</strong> en el pantalón, se pagan <strong>55,72 €</strong>.
                  </p>
                  <Formula tex="\begin{cases} x + y = 70 \\ 0{,}82x + 0{,}78y = 55{,}72 \end{cases}" />
                  <Reveal at={1} beat={beat}>
                    <Formula tex="0{,}82(70 - y) + 0{,}78y = 55{,}72 \;\Rightarrow\; -0{,}04y = -1{,}68 \;\Rightarrow\; y = 42" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Camiseta: 28 € · Pantalón: 42 € (22,96 + 32,76 = 55,72 € ✓).</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Sistema con descuentos del 18% y 22% sumando 55,72 euros">
                    <text x={44} y={48} fontSize={14} fill={C.ink}>
                      Precio sin rebaja: x + y = 70 €
                    </text>
                    <rect x={44} y={62} width={156} height={32} rx={5} fill={`${C.curve}26`} stroke={C.curve} strokeWidth={1.6} />
                    <text x={122} y={83} textAnchor="middle" fontSize={14} fill={C.curve}>
                      {beat >= 2 ? "Camiseta 28 €" : "x (100 %)"}
                    </text>
                    <rect x={200} y={62} width={234} height={32} rx={5} fill={`${C.point}26`} stroke={C.point} strokeWidth={1.6} />
                    <text x={317} y={83} textAnchor="middle" fontSize={14} fill={C.point}>
                      {beat >= 1 ? "Pantalón 42 €" : "y (100 %)"}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <text x={44} y={142} fontSize={14} fill={C.secant}>
                          Precio rebajado: 0,82x + 0,78y = 55,72 €
                        </text>
                        <rect x={44} y={156} width={128} height={32} rx={5} fill={`${C.curve}2e`} stroke={C.curve} strokeWidth={1.6} />
                        <text x={108} y={177} textAnchor="middle" fontSize={13} fill={C.curve}>
                          0,82x
                        </text>
                        <rect x={172} y={156} width={182} height={32} rx={5} fill={`${C.point}2e`} stroke={C.point} strokeWidth={1.6} />
                        <text x={263} y={177} textAnchor="middle" fontSize={13} fill={C.point}>
                          0,78y
                        </text>
                        <text x={366} y={177} fontSize={14} fill={C.ink}>
                          = 55,72 €
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={44} y={226} width={392} height={52} rx={8} fill={`${C.tangent}1c`} stroke={C.tangent} strokeWidth={1.6} />
                        <text x={240} y={257} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.tangent}>
                          22,96 € + 32,76 € = 55,72 € ✓ (ahorro: 14,28 €)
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
              <PageHeading eyebrow="Explicar · envases y unidades">Cajas de bombones y conteo</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Se empaquetan <strong>1 200 bombones</strong> en <strong>60 cajas</strong> de 1 docena (<strong>12</strong>) y de 2 docenas (
                    <strong>24</strong>).
                  </p>
                  <Formula tex="\begin{cases} x + y = 60 \\ 12x + 24y = 1\,200 \end{cases}" />
                  <Reveal at={1} beat={beat}>
                    <p>Dividimos la segunda ecuación entre 12 y despejamos x = 60 − y:</p>
                    <Formula tex="x + 2y = 100 \;\Rightarrow\; (60 - y) + 2y = 100 \;\Rightarrow\; y = 40" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">20 cajas de 12 bombones y 40 cajas de 24 (240 + 960 = 1 200 bombones ✓).</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="60 cajas de bombones de 12 y 24 unidades sumando 1200 bombones">
                    <text x={44} y={50} fontSize={14} fill={C.curve}>
                      Envases: x + y = 60 cajas
                    </text>
                    <rect x={44} y={64} width={120} height={32} rx={5} fill={`${C.curve}26`} stroke={C.curve} strokeWidth={1.6} />
                    <text x={104} y={85} textAnchor="middle" fontSize={14} fill={C.curve}>
                      {beat >= 2 ? "x = 20" : "x (de 12)"}
                    </text>
                    <rect x={164} y={64} width={240} height={32} rx={5} fill={`${C.point}26`} stroke={C.point} strokeWidth={1.6} />
                    <text x={284} y={85} textAnchor="middle" fontSize={14} fill={C.point}>
                      {beat >= 1 ? "y = 40" : "y (de 24)"}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <text x={44} y={142} fontSize={14} fill={C.secant}>
                          Simplificando ÷ 12: x + 2y = 100 docenas
                        </text>
                        <rect x={44} y={156} width={80} height={32} rx={5} fill={`${C.curve}26`} stroke={C.curve} strokeWidth={1.5} />
                        <text x={84} y={177} textAnchor="middle" fontSize={13} fill={C.curve}>
                          x
                        </text>
                        <rect x={124} y={156} width={140} height={32} rx={5} fill={`${C.point}26`} stroke={C.point} strokeWidth={1.5} />
                        <text x={194} y={177} textAnchor="middle" fontSize={13} fill={C.point}>
                          y
                        </text>
                        <rect x={264} y={156} width={140} height={32} rx={5} fill={`${C.secant}26`} stroke={C.secant} strokeWidth={1.5} />
                        <text x={334} y={177} textAnchor="middle" fontSize={13} fill={C.secant}>
                          + y = 40
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={44} y={226} width={380} height={52} rx={8} fill={`${C.tangent}1c`} stroke={C.tangent} strokeWidth={1.6} />
                        <text x={234} y={257} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.tangent}>
                          20 · 12 + 40 · 24 = 240 + 960 = 1 200 bombones ✓
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const buy1 = roundTenth(3 * state.burger + 2 * state.drink);
        const buy2 = roundTenth(2 * state.burger + 4 * state.drink);
        const buy1Ok = Math.abs(buy1 - 6.3) < 1e-6;
        const buy2Ok = Math.abs(buy2 - 6.6) < 1e-6;
        const col1 = solved || buy1Ok ? C.tangent : C.curve;
        const col2 = solved || buy2Ok ? C.tangent : C.point;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Hamburguesas y refrescos</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Daniel pagó <strong>6,3 €</strong> por <strong>3 hamburguesas</strong> y <strong>2 refrescos</strong>, y otro día{" "}
                  <strong>6,6 €</strong> por <strong>2 hamburguesas</strong> y <strong>4 refrescos</strong>.
                </p>
                <p>Arrastra las dos barras para ajustar el precio de cada producto (en pasos de 0,1 €).</p>
                <Note tone="blue">
                  Hamburguesa (h): {es(state.burger)} € · Refresco (r): {es(state.drink)} €
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: barras de precio para hamburguesa y refresco">
                  {/* Escala superior (0..3 €) */}
                  {[0, 0.5, 1, 1.5, 2, 2.5, 3].map((eur) => (
                    <g key={`p${eur}`} pointerEvents="none">
                      <line x1={xItem(eur)} y1={24} x2={xItem(eur)} y2={134} stroke="#e3e5f3" strokeWidth={1.1} />
                      <text x={xItem(eur)} y={150} textAnchor="middle" fontSize={11} fill={C.muted}>
                        {es(eur)} €
                      </text>
                    </g>
                  ))}

                  {/* Hamburguesa */}
                  <g>
                    <Sketch
                      src={HAMBURGUESA_SRC}
                      x={42}
                      y={54}
                      w={42}
                      h={34}
                      fallback={<HamburguesaFallback x={42} y={54} />}
                    />
                    <text x={LEFT} y={35} fontSize={13} fill={C.curve} pointerEvents="none">
                      Hamburguesa (h)
                    </text>
                    <line x1={LEFT} y1={54} x2={RIGHT} y2={54} stroke="#cbd5e1" strokeWidth={2} pointerEvents="none" />
                    <rect
                      x={LEFT}
                      y={42}
                      width={Math.max(2, xItem(state.burger) - LEFT)}
                      height={24}
                      rx={4}
                      fill={`${solved ? C.tangent : C.curve}33`}
                      stroke={solved ? C.tangent : C.curve}
                      strokeWidth={1.6}
                      pointerEvents="none"
                    />
                    <text x={xItem(state.burger)} y={34} textAnchor="middle" fontSize={13} fill={solved ? C.tangent : C.curve} pointerEvents="none">
                      {es(state.burger)} €
                    </text>
                    <DraggablePoint
                      x={xItem(state.burger)}
                      y={54}
                      label="Precio de una hamburguesa"
                      color={solved ? C.tangent : C.curve}
                      step={ITEM_STEP}
                      onMove={(mx) =>
                        setState((s) => ({
                          ...s,
                          burger: roundTenth(Math.max(0, Math.min(MAX_ITEM, ((mx - LEFT) / (RIGHT - LEFT)) * MAX_ITEM))),
                          checked: false,
                        }))
                      }
                    />
                  </g>

                  {/* Refresco */}
                  <g>
                    <Sketch
                      src={REFRESCO_SRC}
                      x={42}
                      y={110}
                      w={34}
                      h={42}
                      fallback={<RefrescoFallback x={42} y={110} />}
                    />
                    <text x={LEFT} y={91} fontSize={13} fill={C.point} pointerEvents="none">
                      Refresco (r)
                    </text>
                    <line x1={LEFT} y1={110} x2={RIGHT} y2={110} stroke="#cbd5e1" strokeWidth={2} pointerEvents="none" />
                    <rect
                      x={LEFT}
                      y={98}
                      width={Math.max(2, xItem(state.drink) - LEFT)}
                      height={24}
                      rx={4}
                      fill={`${solved ? C.tangent : C.point}33`}
                      stroke={solved ? C.tangent : C.point}
                      strokeWidth={1.6}
                      pointerEvents="none"
                    />
                    <text x={xItem(state.drink)} y={90} textAnchor="middle" fontSize={13} fill={solved ? C.tangent : C.point} pointerEvents="none">
                      {es(state.drink)} €
                    </text>
                    <DraggablePoint
                      x={xItem(state.drink)}
                      y={110}
                      label="Precio de un refresco"
                      color={solved ? C.tangent : C.point}
                      step={ITEM_STEP}
                      onMove={(mx) =>
                        setState((s) => ({
                          ...s,
                          drink: roundTenth(Math.max(0, Math.min(MAX_ITEM, ((mx - LEFT) / (RIGHT - LEFT)) * MAX_ITEM))),
                          checked: false,
                        }))
                      }
                    />
                  </g>

                  {/* Escala inferior de los pedidos (0..9 €) */}
                  <g pointerEvents="none">
                    {[0, 1.5, 3, 4.5, 6, 7.5, 9].map((eur) => (
                      <g key={`t${eur}`}>
                        <line x1={xTotal(eur)} y1={174} x2={xTotal(eur)} y2={284} stroke="#e3e5f3" strokeWidth={1.1} />
                        <text x={xTotal(eur)} y={302} textAnchor="middle" fontSize={11} fill={C.muted}>
                          {es(eur)} €
                        </text>
                      </g>
                    ))}

                    <text x={LEFT} y={182} fontSize={13} fill={col1}>
                      3h + 2r = {es(buy1)} € (meta: 6,3 €)
                    </text>
                    <line x1={xTotal(6.3)} y1={188} x2={xTotal(6.3)} y2={220} stroke={C.tangent} strokeWidth={2} strokeDasharray="4 3" />
                    <rect
                      x={LEFT}
                      y={190}
                      width={Math.max(2, xTotal(Math.min(MAX_TOTAL, buy1)) - LEFT)}
                      height={22}
                      rx={4}
                      fill={`${col1}2b`}
                      stroke={col1}
                      strokeWidth={1.5}
                    />

                    <text x={LEFT} y={244} fontSize={13} fill={col2}>
                      2h + 4r = {es(buy2)} € (meta: 6,6 €)
                    </text>
                    <line x1={xTotal(6.6)} y1={250} x2={xTotal(6.6)} y2={282} stroke={C.tangent} strokeWidth={2} strokeDasharray="4 3" />
                    <rect
                      x={LEFT}
                      y={252}
                      width={Math.max(2, xTotal(Math.min(MAX_TOTAL, buy2)) - LEFT)}
                      height={22}
                      rx={4}
                      fill={`${col2}2b`}
                      stroke={col2}
                      strokeWidth={1.5}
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

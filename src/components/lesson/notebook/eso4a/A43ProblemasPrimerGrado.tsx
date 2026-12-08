"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const COCHE_SRC = "/lesson/notebook/ecuaciones-1-4esoa/coche-ruta.png";
const ENTRADA_SRC = "/lesson/notebook/ecuaciones-1-4esoa/entrada-cine.png";

function CocheFallback({ x, y, flip = false }: { x: number; y: number; flip?: boolean }) {
  const dir = flip ? -1 : 1;
  return (
    <g pointerEvents="none">
      <rect x={x - 18} y={y - 6} width={36} height={12} rx={3} fill="#eef3fb" stroke={C.ink} strokeWidth={1.6} />
      <path d={`M${x - 10 * dir},${y - 6} L${x - 4 * dir},${y - 14} H${x + 8 * dir} L${x + 14 * dir},${y - 6}`} fill="#dbeafe" stroke={C.ink} strokeWidth={1.5} />
      <circle cx={x - 10} cy={y + 7} r={4} fill="#ffffff" stroke={C.ink} strokeWidth={1.6} />
      <circle cx={x + 10} cy={y + 7} r={4} fill="#ffffff" stroke={C.ink} strokeWidth={1.6} />
    </g>
  );
}

function EntradaFallback({ x, y, color = C.point }: { x: number; y: number; color?: string }) {
  return (
    <g pointerEvents="none">
      <rect x={x - 18} y={y - 10} width={36} height={20} rx={3} fill={`${color}20`} stroke={C.ink} strokeWidth={1.5} />
      <line x1={x - 6} y1={y - 10} x2={x - 6} y2={y + 10} stroke={color} strokeWidth={1.2} strokeDasharray="2 2" />
      <line x1={x} y1={y - 3} x2={x + 12} y2={y - 3} stroke={color} strokeWidth={1.4} />
      <line x1={x} y1={y + 3} x2={x + 10} y2={y + 3} stroke={color} strokeWidth={1.4} />
    </g>
  );
}

const MAX_TICKETS = 50;
const TARGET_TICKETS = 50;
const TARGET_EUR = 340;

const SLIDE_LEFT = 86;
const SLIDE_RIGHT = 442;
const xCount = (n: number) => SLIDE_LEFT + (n / MAX_TICKETS) * (SLIDE_RIGHT - SLIDE_LEFT);

// Escalas fijas para entradas [0, 60] y recaudación [0, 450 €].
const BAR_LEFT = 86;
const BAR_RIGHT = 442;
const wCountBar = (n: number) => Math.max(4, Math.min(BAR_RIGHT - BAR_LEFT, (n / 60) * (BAR_RIGHT - BAR_LEFT)));
const wEurBar = (eur: number) => Math.max(4, Math.min(BAR_RIGHT - BAR_LEFT, (eur / 450) * (BAR_RIGHT - BAR_LEFT)));

export type TicketsState = { n8: number; n5: number; checked: boolean };
export const INITIAL_TICKETS_4ESO: TicketsState = { n8: 20, n5: 20, checked: false };

const validate = (raw: unknown): TicketsState => {
  const s = (raw ?? {}) as Partial<TicketsState>;
  return {
    n8: Math.round(num(s.n8, INITIAL_TICKETS_4ESO.n8, 0, MAX_TICKETS)),
    n5: Math.round(num(s.n5, INITIAL_TICKETS_4ESO.n5, 0, MAX_TICKETS)),
    checked: s.checked === true,
  };
};

/**
 * Validador puro del reto de mezcla / entradas:
 * Se venden 50 entradas (n8 de 8 € y n5 de 5 €) y se recaudan 340 €:
 *   n8 + n5 = 50  y  8·n8 + 5·n5 = 340  ⇒  n8 = 30, n5 = 20.
 */
export function checkTicketsProblem4Eso(n8: number, n5: number) {
  const count = n8 + n5;
  const total = 8 * n8 + 5 * n5;
  if (count !== TARGET_TICKETS) {
    return {
      ok: false,
      message: `Has puesto ${es(n8)} entradas de 8 € y ${es(n5)} de 5 € (total ${es(count)}), pero se vendieron 50 entradas en total.`,
    };
  }
  if (total !== TARGET_EUR) {
    return {
      ok: false,
      message: `Ya suman 50 entradas (${es(n8)} + ${es(n5)}), pero recaudan ${es(total)} € en lugar de 340 €.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: 30 entradas de 8 € y 20 de 5 € suman 50 entradas y recaudan 240 + 100 = 340 €.",
  };
}

export default function A43ProblemasPrimerGrado() {
  const [state, setState] = useNotebookState("n4a-43", INITIAL_TICKETS_4ESO, validate);
  const result = state.checked ? checkTicketsProblem4Eso(state.n8, state.n5) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Cuatro pasos y modelo de barras",
      beats: 3,
      tutor: {
        say: ["Elige bien qué representa x, traduce las demás cantidades con x, plantea la ecuación y comprueba que tiene sentido."],
        doubts: [
          {
            id: "tercios",
            label: "¿Por qué x + x/3 son cuatro partes iguales?",
            message: "Porque x equivale a 3/3 de x; al añadirle otro 1/3 de x, el total son 4 tercios iguales.",
          },
        ],
      },
    },
    {
      title: "Problemas de edades y consecutivos",
      beats: 3,
      tutor: {
        say: ["En problemas de edades, el tiempo que pasa (o pasó) se suma o resta por igual a todas las personas."],
        doubts: [
          {
            id: "consecutivos",
            label: "¿Cómo se escriben tres números naturales consecutivos?",
            message: "Si el menor es x, los siguientes son x + 1 y x + 2. Si suman 75: 3x + 3 = 75 → x = 24 (24, 25 y 26).",
          },
        ],
      },
    },
    {
      title: "Móviles que se encuentran",
      beats: 3,
      tutor: {
        say: ["Con e = v · t, si dos móviles salen a la vez uno hacia el otro, la suma de sus distancias recorridas es la separación inicial."],
        doubts: [
          {
            id: "alcance",
            label: "¿Y si uno persigue al otro en el mismo sentido?",
            message: "Entonces el que alcanza recorre la ventaja inicial más lo que avanza el otro: sus distancias se restan.",
          },
        ],
      },
    },
    {
      title: "Reto: 50 entradas y 340 €",
      done: solved,
      tutor: {
        say: ["Ajusta el número de entradas de 8 € y de 5 € hasta cumplir a la vez las dos condiciones del enunciado."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Si x son las de 8 €, las de 5 € son 50 − x: 8x + 5(50 − x) = 340 → 3x = 90.",
          },
        ],
      },
    },
  ];

  const count = state.n8 + state.n5;
  const totalEur = 8 * state.n8 + 5 * state.n5;
  const countColor = count === TARGET_TICKETS ? C.tangent : C.curve;
  const eurColor = solved ? C.tangent : C.point;

  return (
    <Notebook
      lessonId="n4a-43"
      title="Problemas de primer grado"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL_TICKETS_4ESO)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · traducir el enunciado">Cuatro pasos y modelo de barras</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    <strong>Método:</strong> 1. Elige x · 2. Expresa el resto con x · 3. Plantea · 4. Resuelve y comprueba.
                  </p>
                  <Reveal at={0} beat={beat}>
                    <p>«Un número más su tercera parte suma 48»:</p>
                    <Formula tex="x + \dfrac{x}{3} = 48" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\dfrac{4x}{3} = 48 \;\Rightarrow\; x = \dfrac{48 \cdot 3}{4} = 36" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Comprobación: 36 + 36/3 = 36 + 12 = 48. (Con cuarta parte y 60: 48 + 12 = 60).</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Modelo de barras para x + x/3 = 48">
                    {["1. Elegir x", "2. Relacionar", "3. Plantear", "4. Comprobar"].map((step, i) => (
                      <g key={step} opacity={i === 0 || beat >= Math.min(2, i - 1) ? 1 : 0.25}>
                        <rect x={22 + i * 112} y={32} width={102} height={36} rx={7} fill="#71508c16" stroke={C.point} strokeWidth={1.4} />
                        <text x={73 + i * 112} y={55} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.point}>
                          {step}
                        </text>
                      </g>
                    ))}

                    <text x={44} y={114} fontSize={14} fontWeight={700} fill={C.curve}>
                      Número x (3 tercios)
                    </text>
                    {[0, 1, 2].map((k) => (
                      <g key={k}>
                        <rect x={44 + k * 96} y={124} width={96} height={44} rx={4} fill={`${C.curve}20`} stroke={C.curve} strokeWidth={1.7} />
                        <text x={92 + k * 96} y={151} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.curve}>
                          {beat >= 1 ? "12" : "x/3"}
                        </text>
                      </g>
                    ))}

                    <rect x={332} y={124} width={96} height={44} rx={4} fill={`${C.point}24`} stroke={C.point} strokeWidth={1.7} />
                    <text x={380} y={151} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.point}>
                      {beat >= 1 ? "12" : "x/3"}
                    </text>
                    <text x={380} y={114} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.point}>
                      + tercera parte
                    </text>

                    <path d="M44,186 H428" stroke={C.ink} strokeWidth={1.6} />
                    <text x={236} y={208} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.ink}>
                      Suma total = 48 (4 partes iguales)
                    </text>

                    {beat >= 1 && (
                      <text x={240} y={258} textAnchor="middle" fontSize={17} fontWeight={700} fill={C.tangent}>
                        Cada parte vale 48 : 4 = 12 → x = 3 · 12 = 36
                      </text>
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
              <PageHeading eyebrow="Explicar · el tiempo pasa igual para todos">Problemas de edades y consecutivos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Un padre tiene el <strong>triple</strong> de edad que su hijo. Dentro de <strong>10 años</strong> tendrá el <strong>doble</strong>. ¿Cuántos años tiene hoy el hijo?
                  </p>
                  <Reveal at={0} beat={beat}>
                    <p>Hoy: hijo = x, padre = 3x. En 10 años: x + 10 y 3x + 10.</p>
                    <Formula tex="3x + 10 = 2(x + 10)" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="3x + 10 = 2x + 20 \;\Rightarrow\; x = 10\text{ años}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      Comprobación: hoy 10 y 30 años (triple); en 10 años, 20 y 40 (doble).
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comparación de las edades del padre y del hijo hoy y dentro de 10 años">
                    <text x={32} y={54} fontSize={14} fontWeight={700} fill={C.curve}>
                      Hoy
                    </text>
                    <rect x={110} y={36} width={74} height={32} rx={5} fill={`${C.point}24`} stroke={C.point} strokeWidth={1.6} />
                    <text x={147} y={57} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.point}>
                      Hijo: {beat >= 1 ? "10" : "x"}
                    </text>
                    <rect x={110} y={80} width={222} height={32} rx={5} fill={`${C.curve}24`} stroke={C.curve} strokeWidth={1.6} />
                    <text x={221} y={101} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.curve}>
                      Padre: {beat >= 1 ? "30" : "3x"}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <text x={32} y={168} fontSize={14} fontWeight={700} fill={C.tangent}>
                          +10 años
                        </text>
                        <rect x={110} y={148} width={148} height={32} rx={5} fill={`${C.point}24`} stroke={C.point} strokeWidth={1.6} />
                        <text x={184} y={169} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.point}>
                          10 + 10 = 20
                        </text>
                        <rect x={110} y={192} width={296} height={32} rx={5} fill={`${C.tangent}24`} stroke={C.tangent} strokeWidth={1.8} />
                        <text x={258} y={213} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.tangent}>
                          30 + 10 = 40 (doble de 20)
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={28} y={248} width={424} height={44} rx={8} fill="#f8f9ff" stroke={C.muted} strokeWidth={1.4} />
                        <text x={240} y={275} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink}>
                          Consecutivos: x + (x + 1) + (x + 2) = 75 → 3x + 3 = 75 → 24, 25, 26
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
              <PageHeading eyebrow="Explicar · e = v · t">Móviles que se encuentran</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Dos ciudades distan <strong>300 km</strong>. Dos coches salen a la vez uno hacia el otro a <strong>60 km/h</strong> y <strong>40 km/h</strong>.
                  </p>
                  <Reveal at={0} beat={beat}>
                    <p>En un tiempo t horas, entre los dos recorren los 300 km:</p>
                    <Formula tex="60t + 40t = 300" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="100t = 300 \;\Rightarrow\; t = 3\text{ h}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      Comprobación: el rápido recorre 60 · 3 = 180 km y el lento 40 · 3 = 120 km (180 + 120 = 300 km).
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dos coches que salen de ciudades separadas 300 km y se encuentran a las 3 horas">
                    <text x={52} y={66} fontSize={13} fontWeight={700} fill={C.curve}>
                      Ciudad A (60 km/h →)
                    </text>
                    <text x={428} y={66} textAnchor="end" fontSize={13} fontWeight={700} fill={C.secant}>
                      (← 40 km/h) Ciudad B
                    </text>

                    <line x1={52} y1={146} x2={428} y2={146} stroke={C.ink} strokeWidth={3} />
                    <circle cx={52} cy={146} r={5} fill={C.curve} />
                    <circle cx={428} cy={146} r={5} fill={C.secant} />

                    {/* Punto de encuentro a 180/300 = 0,6 del tramo: 52 + 0,6 * 376 = 277,6 */}
                    {beat === 0 ? (
                      <>
                        <Sketch src={COCHE_SRC} x={92} y={120} w={42} h={28} fallback={<CocheFallback x={92} y={120} />} />
                        <Sketch src={COCHE_SRC} x={388} y={120} w={42} h={28} fallback={<CocheFallback x={388} y={120} flip />} />
                        <text x={240} y={178} textAnchor="middle" fontSize={14} fill={C.muted}>
                          Distancia total = 300 km
                        </text>
                      </>
                    ) : (
                      <>
                        <line x1={52} y1={146} x2={278} y2={146} stroke={C.curve} strokeWidth={6} />
                        <line x1={278} y1={146} x2={428} y2={146} stroke={C.secant} strokeWidth={6} />
                        <Sketch src={COCHE_SRC} x={250} y={120} w={42} h={28} fallback={<CocheFallback x={250} y={120} />} />
                        <Sketch src={COCHE_SRC} x={306} y={120} w={42} h={28} fallback={<CocheFallback x={306} y={120} flip />} />
                        <circle cx={278} cy={146} r={6} fill={C.tangent} />
                        <text x={278} y={96} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.tangent}>
                          Encuentro en t = 3 h
                        </text>
                        <text x={165} y={178} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.curve}>
                          {beat >= 2 ? "180 km" : "60t"}
                        </text>
                        <text x={353} y={178} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.secant}>
                          {beat >= 2 ? "120 km" : "40t"}
                        </text>
                      </>
                    )}

                    <text x={240} y={248} textAnchor="middle" fontSize={15} fontWeight={700} fill={beat >= 1 ? C.tangent : C.ink}>
                      {beat === 0
                        ? "e₁ + e₂ = 300 km"
                        : beat === 1
                          ? "60t + 40t = 300 → 100t = 300 → t = 3 h"
                          : "180 km + 120 km = 300 km"}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        }

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reparte las 50 entradas (340 €)</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Se venden <strong>50 entradas</strong>, unas a <strong>8 €</strong> y otras a <strong>5 €</strong>, recaudando <strong>340 €</strong>. Arrastra ambos puntos hasta ajustar cuántas se venden de cada precio.
                </p>
                <Formula tex="8x + 5(50 - x) = 340" />
                <Note tone="blue">
                  De 8 €: {es(state.n8)} · De 5 €: {es(state.n5)} → Total: {es(count)} entradas, {es(totalEur)} €.
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: ajustar entradas de 8 euros y 5 euros hasta 50 entradas y 340 euros">
                  <Sketch src={ENTRADA_SRC} x={46} y={44} w={36} h={22} fallback={<EntradaFallback x={46} y={44} color={C.point} />} />
                  <g pointerEvents="none">
                    <text x={22} y={70} fontSize={12} fontWeight={700} fill={C.point}>
                      8 €: {es(state.n8)}
                    </text>
                    <line x1={SLIDE_LEFT} y1={44} x2={SLIDE_RIGHT} y2={44} stroke={C.muted} strokeWidth={1.6} />
                    {[0, 10, 20, 30, 40, 50].map((v) => (
                      <g key={v}>
                        <line x1={xCount(v)} y1={38} x2={xCount(v)} y2={50} stroke={C.muted} strokeWidth={1.3} />
                        <text x={xCount(v)} y={26} textAnchor="middle" fontSize={11} fill={C.muted}>
                          {v}
                        </text>
                      </g>
                    ))}
                  </g>
                  <DraggablePoint
                    x={xCount(state.n8)}
                    y={44}
                    label="Entradas de 8 euros"
                    color={C.point}
                    step={(SLIDE_RIGHT - SLIDE_LEFT) / MAX_TICKETS}
                    onMove={(mx) =>
                      setState((s) => ({
                        ...s,
                        n8: Math.max(0, Math.min(MAX_TICKETS, Math.round(((mx - SLIDE_LEFT) / (SLIDE_RIGHT - SLIDE_LEFT)) * MAX_TICKETS))),
                        checked: false,
                      }))
                    }
                  />

                  <Sketch src={ENTRADA_SRC} x={46} y={104} w={36} h={22} fallback={<EntradaFallback x={46} y={104} color={C.secant} />} />
                  <g pointerEvents="none">
                    <text x={22} y={130} fontSize={12} fontWeight={700} fill={C.secant}>
                      5 €: {es(state.n5)}
                    </text>
                    <line x1={SLIDE_LEFT} y1={104} x2={SLIDE_RIGHT} y2={104} stroke={C.muted} strokeWidth={1.6} />
                    {[0, 10, 20, 30, 40, 50].map((v) => (
                      <g key={v}>
                        <line x1={xCount(v)} y1={98} x2={xCount(v)} y2={110} stroke={C.muted} strokeWidth={1.3} />
                        <text x={xCount(v)} y={86} textAnchor="middle" fontSize={11} fill={C.muted}>
                          {v}
                        </text>
                      </g>
                    ))}
                  </g>
                  <DraggablePoint
                    x={xCount(state.n5)}
                    y={104}
                    label="Entradas de 5 euros"
                    color={C.secant}
                    step={(SLIDE_RIGHT - SLIDE_LEFT) / MAX_TICKETS}
                    onMove={(mx) =>
                      setState((s) => ({
                        ...s,
                        n5: Math.max(0, Math.min(MAX_TICKETS, Math.round(((mx - SLIDE_LEFT) / (SLIDE_RIGHT - SLIDE_LEFT)) * MAX_TICKETS))),
                        checked: false,
                      }))
                    }
                  />

                  {/* Barras en escala fija: número total [0, 60] y recaudación [0, 450 €] */}
                  <g pointerEvents="none">
                    <text x={BAR_LEFT} y={168} fontSize={13} fontWeight={600} fill={countColor}>
                      Entradas: {es(count)} (objetivo: 50)
                    </text>
                    <rect x={BAR_LEFT} y={178} width={wCountBar(count)} height={22} rx={5} fill={`${countColor}2c`} stroke={countColor} strokeWidth={1.6} />
                    <line
                      x1={BAR_LEFT + wCountBar(TARGET_TICKETS)}
                      y1={172}
                      x2={BAR_LEFT + wCountBar(TARGET_TICKETS)}
                      y2={208}
                      stroke={C.tangent}
                      strokeWidth={2}
                      strokeDasharray="4 4"
                    />

                    <text x={BAR_LEFT} y={236} fontSize={13} fontWeight={600} fill={eurColor}>
                      Recaudación: {es(totalEur)} € (objetivo: 340 €)
                    </text>
                    <rect x={BAR_LEFT} y={246} width={wEurBar(totalEur)} height={22} rx={5} fill={`${eurColor}2c`} stroke={eurColor} strokeWidth={1.6} />
                    <line
                      x1={BAR_LEFT + wEurBar(TARGET_EUR)}
                      y1={240}
                      x2={BAR_LEFT + wEurBar(TARGET_EUR)}
                      y2={276}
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

"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";

const AUTOBUS_SRC = "/lesson/notebook/proporcionalidad-2eso/autobus.png";

/**
 * Pelota vectorial. En la hoja 2 importa su color (azul o no), así que se
 * dibuja siempre en vector: un PNG único no distinguiría los colores.
 */
function Pelota({ x, y, tint }: { x: number; y: number; tint: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={18} fill={tint} stroke={C.ink} strokeWidth={1.8} />
      <path d={`M${x - 12},${y - 11} C${x - 3},${y - 2} ${x - 3},${y + 6} ${x - 12},${y + 12}`} fill="none" stroke={C.ink} strokeWidth={1.3} />
      <path d={`M${x + 12},${y - 11} C${x + 3},${y - 2} ${x + 3},${y + 6} ${x + 12},${y + 12}`} fill="none" stroke={C.ink} strokeWidth={1.3} />
    </g>
  );
}

function AutobusFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 34} y={y - 16} width={68} height={28} rx={5} fill="#fde68a" stroke={C.ink} strokeWidth={1.8} />
      {[-22, -6, 10].map((dx) => (
        <rect key={dx} x={x + dx} y={y - 11} width={12} height={10} rx={1.5} fill="#ffffff" stroke={C.ink} strokeWidth={1.3} />
      ))}
      <rect x={x + 24} y={y - 11} width={7} height={15} rx={1.5} fill="#e0f2fe" stroke={C.ink} strokeWidth={1.3} />
      <circle cx={x - 19} cy={y + 13} r={5} fill="#ffffff" stroke={C.ink} strokeWidth={1.8} />
      <circle cx={x + 19} cy={y + 13} r={5} fill="#ffffff" stroke={C.ink} strokeWidth={1.8} />
    </g>
  );
}

const TOTAL_BLOCKS = 20; // la barra del reto: 480 alumnos en 20 tramos iguales
const SCHOOL = 480;
const BAR_X = 40;
const BAR_W = 400;

type State = { blocks: number; checked: boolean };
const INITIAL: State = { blocks: 10, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    blocks: Math.round(num(s.blocks, INITIAL.blocks, 0, TOTAL_BLOCKS)),
    checked: s.checked === true,
  };
};

/**
 * Validador puro del reto: el 35 % de 480 alumnos en una barra de 20 tramos.
 * 35 % = 35/100 = 7/20, así que hay que colorear 7 tramos (168 alumnos).
 * La corrección dice qué porcentaje hay coloreado y qué condición falta.
 */
export function checkBusPercent(blocks: number) {
  const pct = blocks * 5;
  if (blocks !== 7) {
    return {
      ok: false,
      message: `Has coloreado ${blocks} de 20 tramos: ${blocks}/20 = ${pct}/100 = ${pct} %. Necesitas el 35 %, es decir, 35/100: escríbelo como fracción de denominador 20 para saber cuántos tramos son.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: 35 % = 35/100 = 7/20. Son 7 tramos de 480 : 20 = 24 alumnos: 7 · 24 = 168 alumnos.",
  };
}

/* Hoja 3: barra de 260 en décimas. */
const TENTH_X = 40;
const TENTH_W = 40;

export default function E26Porcentajes() {
  const [state, setState] = useNotebookState("n2e-26", INITIAL, validate);
  const result = state.checked ? checkBusPercent(state.blocks) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Por cada cien",
      beats: 2,
      tutor: {
        say: ["Un porcentaje es una fracción con denominador 100: cuántas partes de cada 100 tomamos."],
        doubts: [
          {
            id: "decimal",
            label: "¿Cómo pasa a decimal?",
            message: "Dividiendo entre 100: 20 % = 20/100 = 0,2.",
          },
        ],
      },
    },
    {
      title: "Cuando el total no es 100",
      beats: 2,
      tutor: {
        say: ["Halla la fracción equivalente con denominador 100 o divide y multiplica por 100."],
        doubts: [
          {
            id: "ejemplo",
            label: "¿Y si no sale exacto?",
            message: "Se divide y se redondea: 1 de 3 es 1 : 3 ≈ 0,333, es decir, ≈ 33,3 %.",
          },
        ],
      },
    },
    {
      title: "Porcentaje de una cantidad",
      beats: 3,
      tutor: {
        say: ["El 10 % es dividir entre 10 y el 5 % es su mitad; también puedes multiplicar por p/100."],
        doubts: [
          {
            id: "mental",
            label: "¿Cómo hallo el 30 % rápido?",
            message: "Son tres décimas: 3 · 26 = 78. Con el decimal: 260 · 0,3 = 78.",
          },
        ],
      },
    },
    {
      title: "El autobús escolar",
      done: solved,
      tutor: {
        say: ["La barra son los 480 alumnos. Primero averigua qué parte del total es cada tramo."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "20 tramos forman el 100 %, así que cada tramo es 100 : 20 = 5 %. ¿Cuántos tramos de 5 % hacen falta?",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n2e-26"
      title="Porcentajes"
      level="2.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · partes de cada 100">Por cada cien</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Un <strong>porcentaje</strong> indica cuántas partes se toman de cada <strong>100</strong>.
                  </p>
                  <Formula tex="20\,\% = \dfrac{20}{100}" />
                  <Reveal at={1} beat={beat}>
                    <p>Las 20 casillas son 2 filas de 10, dos décimas:</p>
                    <Formula tex="20\,\% = 0{,}2" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuadrícula 10 por 10 con 20 casillas marcadas">
                    {Array.from({ length: 100 }, (_, i) => {
                      const col = i % 10;
                      const row = Math.floor(i / 10);
                      const filled = i < 20;
                      return (
                        <rect
                          key={i}
                          x={120 + col * 24}
                          y={38 + row * 24}
                          width={24}
                          height={24}
                          fill={filled ? `${C.curve}42` : "#ffffff"}
                          stroke={C.ink}
                          strokeOpacity={0.35}
                          strokeWidth={1}
                        />
                      );
                    })}
                    <rect x={120} y={38} width={240} height={240} fill="none" stroke={C.ink} strokeWidth={1.8} />
                    {beat >= 1 && (
                      <>
                        <rect x={120} y={38} width={240} height={24} fill="none" stroke={C.tangent} strokeWidth={2.5} />
                        <rect x={120} y={62} width={240} height={24} fill="none" stroke={C.tangent} strokeWidth={2.5} />
                        <text x={370} y={55} fontSize={13} fontWeight={700} fill={C.tangent}>
                          0,1
                        </text>
                        <text x={370} y={79} fontSize={13} fontWeight={700} fill={C.tangent}>
                          0,1
                        </text>
                      </>
                    )}
                    <text x={240} y={302} textAnchor="middle" fontSize={15} fill={C.curve}>
                      20 casillas de 100
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          const tints = ["#93c5fd", "#93c5fd", "#93c5fd", "#fca5a5", "#ffffff"];
          return (
            <>
              <PageHeading eyebrow="Explicar · fracción equivalente a /100">Cuando el total no es 100</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Hay 5 pelotas: 3 azules, 1 roja y 1 blanca. Las azules son 3 de cada 5:</p>
                  <Formula tex="\dfrac{3}{5}" />
                  <Reveal at={1} beat={beat}>
                    <p>Cada quinto es el 20 % del total. Con denominador 100, o dividiendo:</p>
                    <Formula tex="\dfrac{3}{5} = \dfrac{60}{100} = 60\,\%" />
                    <Formula tex="3 : 5 = 0{,}6 = 60\,\%" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="3 de 5 pelotas son azules; en la barra, 3 quintos llegan al 60 %">
                    {tints.map((tint, i) => (
                      <Pelota key={i} x={80 + i * 80} y={80} tint={tint} />
                    ))}
                    {Array.from({ length: 5 }, (_, i) => (
                      <rect
                        key={i}
                        x={40 + i * 80}
                        y={150}
                        width={80}
                        height={40}
                        fill={i < 3 ? "#93c5fd88" : "#ffffff"}
                        stroke={C.ink}
                        strokeWidth={1.6}
                      />
                    ))}
                    {beat >= 1 &&
                      [0, 20, 40, 60, 80, 100].map((p) => (
                        <g key={p}>
                          <line x1={40 + p * 4} y1={190} x2={40 + p * 4} y2={200} stroke={C.ink} strokeWidth={1.4} />
                          <text
                            x={40 + p * 4}
                            y={218}
                            textAnchor="middle"
                            fontSize={p === 60 ? 15 : 13}
                            fontWeight={p === 60 ? 700 : 400}
                            fill={p === 60 ? C.tangent : C.muted}
                          >
                            {p} %
                          </text>
                        </g>
                      ))}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          const filled = beat === 0 ? 1 : beat === 1 ? 2 : 1.5;
          const color = beat === 2 ? C.tangent : C.curve;
          const label = beat === 0 ? "10 % = 26" : beat === 1 ? "20 % = 52" : "15 % = 26 + 13 = 39";
          return (
            <>
              <PageHeading eyebrow="Explicar · partir del 10 %">Porcentaje de una cantidad</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    El p % de una cantidad es esa cantidad multiplicada por <strong>p/100</strong>. De cabeza se parte del <strong>10 %</strong>: dividir entre 10.
                  </p>
                  <Formula tex="10\,\% \text{ de } 260 = 260 : 10 = 26" />
                  <Reveal at={1} beat={beat}>
                    <p>El 20 % son dos décimas:</p>
                    <Formula tex="2 \cdot 26 = 260 \cdot 0{,}2 = 52" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>El 15 % es el 10 % más su mitad (el 5 %):</p>
                    <Formula tex="26 + 13 = 39" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Barra de 260 partida en diez décimas de 26">
                    <text x={TENTH_X} y={96} fontSize={15} fill={C.ink}>
                      100 % = 260
                    </text>
                    <rect x={TENTH_X} y={110} width={filled * TENTH_W} height={48} fill={`${color}38`} />
                    {Array.from({ length: 10 }, (_, i) => (
                      <rect key={i} x={TENTH_X + i * TENTH_W} y={110} width={TENTH_W} height={48} fill="none" stroke={C.ink} strokeOpacity={0.5} strokeWidth={1.2} />
                    ))}
                    {beat === 2 && (
                      <line x1={TENTH_X + 1.5 * TENTH_W} y1={110} x2={TENTH_X + 1.5 * TENTH_W} y2={158} stroke={color} strokeWidth={2} strokeDasharray="4 3" />
                    )}
                    <rect x={TENTH_X} y={110} width={10 * TENTH_W} height={48} fill="none" stroke={C.ink} strokeWidth={1.8} />
                    <path
                      d={`M${TENTH_X},${172} V${180} H${TENTH_X + filled * TENTH_W} V${172}`}
                      fill="none"
                      stroke={color}
                      strokeWidth={2}
                    />
                    <text x={TENTH_X} y={204} fontSize={16} fontWeight={700} fill={color}>
                      {label}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const cutX = BAR_X + (state.blocks / TOTAL_BLOCKS) * BAR_W;
        const col = solved ? C.tangent : C.point;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">El autobús escolar</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  En un colegio de <strong>480 alumnos</strong>, el <strong>35 %</strong> va en autobús. La barra son todos los alumnos, partidos en <strong>20 tramos iguales</strong>.
                </p>
                <p>Arrastra el separador para colorear a los que van en autobús.</p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: barra de 480 alumnos en 20 tramos">
                  <Sketch
                    src={AUTOBUS_SRC}
                    x={240}
                    y={72}
                    w={86}
                    h={48}
                    fallback={<AutobusFallback x={240} y={72} />}
                  />
                  <rect
                    x={BAR_X}
                    y={144}
                    width={cutX - BAR_X}
                    height={52}
                    fill={`${col}38`}
                    pointerEvents="none"
                  />
                  {Array.from({ length: TOTAL_BLOCKS }, (_, i) => (
                    <rect
                      key={i}
                      x={BAR_X + (i * BAR_W) / TOTAL_BLOCKS}
                      y={144}
                      width={BAR_W / TOTAL_BLOCKS}
                      height={52}
                      fill="none"
                      stroke={C.ink}
                      strokeOpacity={0.4}
                      strokeWidth={1}
                      pointerEvents="none"
                    />
                  ))}
                  <rect x={BAR_X} y={144} width={BAR_W} height={52} fill="none" stroke={C.ink} strokeWidth={1.8} pointerEvents="none" />
                  <text x={BAR_X} y={222} textAnchor="middle" fontSize={13} fill={C.muted} pointerEvents="none">
                    0
                  </text>
                  <text x={BAR_X + BAR_W} y={222} textAnchor="end" fontSize={13} fill={C.muted} pointerEvents="none">
                    {SCHOOL} alumnos
                  </text>
                  <line x1={cutX} y1={134} x2={cutX} y2={206} stroke={col} strokeWidth={2.5} pointerEvents="none" />
                  <DraggablePoint
                    x={cutX}
                    y={170}
                    label="Separador de los alumnos que van en autobús"
                    color={col}
                    step={BAR_W / TOTAL_BLOCKS}
                    onMove={(mx) =>
                      setState((s) => ({
                        ...s,
                        blocks: Math.max(0, Math.min(TOTAL_BLOCKS, Math.round(((mx - BAR_X) / BAR_W) * TOTAL_BLOCKS))),
                        checked: false,
                      }))
                    }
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

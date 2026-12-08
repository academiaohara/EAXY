"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const HUCHA_SRC = "/lesson/notebook/ecuaciones-2eso/hucha.png";
const ARBOL_SRC = "/lesson/notebook/ecuaciones-2eso/arbol-finca.png";

function HuchaFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <ellipse cx={x} cy={y} rx={18} ry={13} fill="#fde2e4" stroke={C.ink} strokeWidth={1.7} />
      <circle cx={x + 17} cy={y} r={4.5} fill="#fbcfe8" stroke={C.ink} strokeWidth={1.4} />
      <line x1={x - 5} y1={y - 10} x2={x + 5} y2={y - 10} stroke={C.ink} strokeWidth={2} strokeLinecap="round" />
      <line x1={x - 9} y1={y + 11} x2={x - 9} y2={y + 17} stroke={C.ink} strokeWidth={2} strokeLinecap="round" />
      <line x1={x + 8} y1={y + 11} x2={x + 8} y2={y + 17} stroke={C.ink} strokeWidth={2} strokeLinecap="round" />
    </g>
  );
}

function ArbolFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 3} y={y + 4} width={6} height={14} rx={1} fill="#8d5b3e" stroke={C.ink} strokeWidth={1.3} />
      <circle cx={x} cy={y - 4} r={13} fill="#bbf7d0" stroke={C.tangent} strokeWidth={1.6} />
    </g>
  );
}

type State = { w: number; l: number; checked: boolean };
const INITIAL: State = { w: 8, l: 16, checked: false };

const MIN_W = 2;
const MAX_W = 20;
const MIN_L = 4;
const MAX_L = 38;

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    w: Math.round(num(s.w, INITIAL.w, MIN_W, MAX_W)),
    l: Math.round(num(s.l, INITIAL.l, MIN_L, MAX_L)),
    checked: s.checked === true,
  };
};

/**
 * Validador puro del reto de la parcela:
 * largo = 3 * ancho y perímetro 2*(w + l) = 80 m  =>  w = 10 m, l = 30 m.
 */
export function checkParcel(w: number, l: number) {
  const perim = 2 * (w + l);
  if (l !== 3 * w) {
    return {
      ok: false,
      message: `Tu parcela mide ${es(w)} m de ancho y ${es(l)} m de largo: el largo debe ser el triple del ancho (${es(3 * w)} m, no ${es(l)} m).`,
    };
  }
  if (perim !== 80) {
    return {
      ok: false,
      message: `El largo es el triple del ancho (${es(l)} = 3 · ${es(w)}), pero el contorno da x + 3x + x + 3x = 8x = 8 · ${es(w)} = ${es(perim)} m, y debe medir 80 m.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: ancho 10 m y largo 30 m (30 = 3 · 10 y 2 · 10 + 2 · 30 = 80 m).",
  };
}

const ORIGIN_X = 68;
const ORIGIN_Y = 58;
const SCALE = 9;

export default function E36ProblemasEcuaciones() {
  const [state, setState] = useNotebookState("n2e-36", INITIAL, validate);
  const result = state.checked ? checkParcel(state.w, state.l) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Los cuatro pasos",
      beats: 3,
      tutor: {
        say: ["Nombrar la incógnita, plantear la igualdad, resolverla e interpretar el resultado en el enunciado."],
        doubts: [
          {
            id: "incognita",
            label: "¿Qué cantidad elijo como x?",
            message: "La más pequeña o aquella a partir de la cual se expresan fácilmente las demás.",
          },
        ],
      },
    },
    {
      title: "Problemas con fracciones",
      beats: 3,
      tutor: {
        say: ["Traduce cada fracción del enunciado como x/2, x/3… y quita denominadores con el m.c.m."],
        doubts: [
          {
            id: "mitad",
            label: "¿Cómo se suma la mitad y la tercera parte?",
            message: "x/2 + x/3 equivale a 3/6 + 2/6 = 5/6 del total.",
          },
        ],
      },
    },
    {
      title: "El perímetro de la finca",
      beats: 3,
      tutor: {
        say: ["En perímetros y figuras, dibuja el esquema y rotula los lados antes de sumar."],
        doubts: [
          {
            id: "perimetro",
            label: "¿Por qué 6x en una finca doble de largo que de ancho?",
            message: "Un rectángulo tiene cuatro lados: x + 2x + x + 2x = 6x.",
          },
        ],
      },
    },
    {
      title: "Reto: la parcela de 80 m",
      done: solved,
      tutor: {
        say: ["Arrastra el vértice morado para ajustar el ancho y el largo hasta cumplir las dos condiciones."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Si el ancho es x y el largo 3x, el perímetro es x + 3x + x + 3x = 8x = 80.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n2e-36"
      title="Problemas con ecuaciones"
      level="2.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · método de resolución">Los cuatro pasos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Pablo y Lucía ahorran juntos <strong>30 €</strong>. Lucía tiene <strong>6 € más</strong> que Pablo. ¿Cuánto tiene cada uno?
                  </p>
                  <Reveal at={0} beat={beat}>
                    <p>
                      <strong>1. Nombrar y 2. Plantear:</strong> Pablo x, Lucía x + 6.
                    </p>
                    <Formula tex="x + (x + 6) = 30" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>3. Resolver:</strong>
                    </p>
                    <Formula tex="2x + 6 = 30 \;\Rightarrow\; 2x = 24 \;\Rightarrow\; x = 12" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      <strong>4. Comprobar:</strong> Pablo 12 € y Lucía 18 € (12 + 18 = 30 €).
                    </p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Barras de Pablo (x) y Lucía (x + 6) que juntas suman 30 euros">
                    <Sketch src={HUCHA_SRC} x={420} y={56} w={52} h={42} fallback={<HuchaFallback x={420} y={56} />} />

                    <text x={96} y={137} textAnchor="end" fontSize={14} fontWeight={600} fill={C.curve}>
                      Pablo
                    </text>
                    <rect x={108} y={116} width={144} height={30} rx={4} fill={`${C.curve}2e`} stroke={C.curve} strokeWidth={1.6} />
                    <text x={180} y={137} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.curve}>
                      {beat >= 1 ? "12 €" : "x"}
                    </text>

                    <text x={96} y={187} textAnchor="end" fontSize={14} fontWeight={600} fill={C.point}>
                      Lucía
                    </text>
                    <rect x={108} y={166} width={144} height={30} rx={4} fill={`${C.point}2e`} stroke={C.point} strokeWidth={1.6} />
                    <text x={180} y={187} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.point}>
                      {beat >= 1 ? "12 €" : "x"}
                    </text>
                    <g opacity={beat === 1 ? 0.25 : 1}>
                      <rect x={252} y={166} width={72} height={30} rx={4} fill={`${C.secant}2e`} stroke={C.secant} strokeWidth={1.6} />
                      <text x={288} y={187} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.secant}>
                        6 €
                      </text>
                    </g>

                    <path d="M340,116 h8 V196 h-8" fill="none" stroke={beat >= 2 ? C.tangent : C.ink} strokeWidth={1.6} />
                    <text x={356} y={161} fontSize={14} fontWeight={600} fill={beat >= 2 ? C.tangent : C.ink}>
                      {beat === 1 ? "30 − 6 = 24 €" : "30 €"}
                    </text>

                    {beat === 1 && (
                      <text x={180} y={236} textAnchor="middle" fontSize={14} fill={C.muted}>
                        Sin los 6 €: dos barras iguales, 2x = 24
                      </text>
                    )}
                    {beat >= 2 && (
                      <text x={216} y={236} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.tangent}>
                        Lucía: 12 € + 6 € = 18 €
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
              <PageHeading eyebrow="Explicar · partes de un total">Problemas con fracciones</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Al sumar la <strong>tercera parte</strong> de un número con su <strong>mitad</strong> se obtiene <strong>20</strong>. ¿Qué número es?
                  </p>
                  <Formula tex="\dfrac{x}{3} + \dfrac{x}{2} = 20" />
                  <Reveal at={1} beat={beat}>
                    <Formula tex="2x + 3x = 120 \;\Rightarrow\; 5x = 120" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="x = 24 \qquad \left(\dfrac{24}{3} + \dfrac{24}{2} = 8 + 12 = 20\right)" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un tercio más un medio igual a cinco sextos">
                    <text x={240} y={76} textAnchor="middle" fontSize={15} fill={C.ink}>
                      {beat >= 2 ? "Total: 6 sextos de 4 = 24" : "Dividimos la barra en 6 sextos iguales"}
                    </text>
                    {Array.from({ length: 6 }, (_, i) => {
                      const fill = i < 2 ? `${C.curve}38` : i < 5 ? `${C.point}38` : "#ffffff";
                      const stroke = i < 2 ? C.curve : i < 5 ? C.point : C.muted;
                      return (
                        <g key={i}>
                          <rect x={48 + i * 64} y={108} width={64} height={54} fill={fill} stroke={stroke} strokeWidth={1.6} />
                          {beat >= 2 && (
                            <text x={80 + i * 64} y={140} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.ink}>
                              4
                            </text>
                          )}
                        </g>
                      );
                    })}
                    <text x={112} y={186} textAnchor="middle" fontSize={14} fill={C.curve}>
                      x/3 (2 sextos)
                    </text>
                    <text x={272} y={186} textAnchor="middle" fontSize={14} fill={C.point}>
                      x/2 (3 sextos)
                    </text>
                    {beat >= 1 && (
                      <g>
                        <path d="M48,214 H368" stroke={C.tangent} strokeWidth={2.5} />
                        <text x={208} y={240} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.tangent}>
                          5 sextos = 20 → 1 sexto = 4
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
              <PageHeading eyebrow="Explicar · un dibujo con los lados rotulados">El perímetro de la finca</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Una finca rectangular necesita <strong>150 m</strong> de alambrada y su largo es el <strong>doble del ancho</strong>.
                  </p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\text{ancho} = x,\quad \text{largo} = 2x" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="2x + 2 \cdot 2x = 150 \;\Rightarrow\; 6x = 150" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="x = 25\text{ m} \;\Rightarrow\; \text{largo } 50\text{ m}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Finca rectangular de perímetro 150 metros">
                    <Sketch src={ARBOL_SRC} x={412} y={76} w={42} h={48} fallback={<ArbolFallback x={412} y={76} />} />
                    <rect x={102} y={92} width={250} height={125} rx={3} fill={`${C.tangent}1e`} stroke={C.ink} strokeWidth={2.4} />
                    <text x={227} y={80} textAnchor="middle" fontSize={16} fontWeight={600} fill={beat >= 2 ? C.tangent : C.curve}>
                      {beat >= 2 ? "50 m" : "2x"}
                    </text>
                    <text x={90} y={160} textAnchor="end" fontSize={16} fontWeight={600} fill={beat >= 2 ? C.tangent : C.point}>
                      {beat >= 2 ? "25 m" : "x"}
                    </text>
                    {beat >= 1 && (
                      <>
                        <text x={227} y={242} textAnchor="middle" fontSize={16} fontWeight={600} fill={beat >= 2 ? C.tangent : C.curve}>
                          {beat >= 2 ? "50 m" : "2x"}
                        </text>
                        <text x={364} y={160} fontSize={16} fontWeight={600} fill={beat >= 2 ? C.tangent : C.point}>
                          {beat >= 2 ? "25 m" : "x"}
                        </text>
                      </>
                    )}
                    <text x={227} y={290} textAnchor="middle" fontSize={15} fill={beat >= 1 ? C.tangent : C.muted}>
                      {beat === 0
                        ? "Perímetro = 150 m"
                        : beat === 1
                          ? "x + 2x + x + 2x = 6x = 150 m"
                          : "25 + 50 + 25 + 50 = 150 m"}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const rectW = state.l * SCALE;
        const rectH = state.w * SCALE;
        const col = solved ? C.tangent : C.point;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">La parcela de 80 m</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Una parcela rectangular tiene el <strong>largo igual al triple del ancho</strong> y su <strong>perímetro mide 80 m</strong>. Arrastra el vértice inferior derecho hasta darle sus medidas exactas.
                </p>
                <p>
                  Llama x al ancho. Las líneas de puntos marcan cuántas veces cabe el ancho en el largo.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: parcela rectangular con largo triple del ancho y perímetro 80 m">
                  <Sketch src={ARBOL_SRC} x={436} y={48} w={36} h={42} fallback={<ArbolFallback x={436} y={48} />} />

                  {/* Rejilla de 5 en 5 metros (escala fija) */}
                  {[0, 5, 10, 15, 20, 25, 30, 35].map((m) => (
                    <line
                      key={`gx-${m}`}
                      x1={ORIGIN_X + m * SCALE}
                      y1={ORIGIN_Y}
                      x2={ORIGIN_X + m * SCALE}
                      y2={ORIGIN_Y + MAX_W * SCALE}
                      stroke="#e3e5f3"
                      strokeWidth={1}
                      pointerEvents="none"
                    />
                  ))}
                  {[0, 5, 10, 15, 20].map((m) => (
                    <line
                      key={`gy-${m}`}
                      x1={ORIGIN_X}
                      y1={ORIGIN_Y + m * SCALE}
                      x2={ORIGIN_X + MAX_L * SCALE}
                      y2={ORIGIN_Y + m * SCALE}
                      stroke="#e3e5f3"
                      strokeWidth={1}
                      pointerEvents="none"
                    />
                  ))}

                  <rect
                    x={ORIGIN_X}
                    y={ORIGIN_Y}
                    width={rectW}
                    height={rectH}
                    rx={2}
                    fill={`${col}24`}
                    stroke={col}
                    strokeWidth={2.2}
                    pointerEvents="none"
                  />

                  {Array.from({ length: Math.ceil(state.l / state.w) - 1 }, (_, k) => ORIGIN_X + (k + 1) * state.w * SCALE).map((px, k) => (
                    <line key={`sq-${k}`} x1={px} y1={ORIGIN_Y} x2={px} y2={ORIGIN_Y + rectH} stroke={col} strokeWidth={1.2} strokeDasharray="4 3" pointerEvents="none" />
                  ))}

                  {/* Rótulos por fuera de la figura */}
                  <text x={ORIGIN_X + rectW / 2} y={ORIGIN_Y - 12} textAnchor="middle" fontSize={14} fontWeight={600} fill={col} pointerEvents="none">
                    largo = {es(state.l)} m
                  </text>
                  <text x={ORIGIN_X - 10} y={ORIGIN_Y + rectH / 2 + 5} textAnchor="end" fontSize={14} fontWeight={600} fill={col} pointerEvents="none">
                    {es(state.w)} m
                  </text>

                  <DraggablePoint
                    x={ORIGIN_X + rectW}
                    y={ORIGIN_Y + rectH}
                    label="Vértice de la parcela"
                    color={col}
                    step={SCALE}
                    onMove={(mx, my) =>
                      setState({
                        l: Math.max(MIN_L, Math.min(MAX_L, Math.round((mx - ORIGIN_X) / SCALE))),
                        w: Math.max(MIN_W, Math.min(MAX_W, Math.round((my - ORIGIN_Y) / SCALE))),
                        checked: false,
                      })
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

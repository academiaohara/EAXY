"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const SOBRE_SRC = "/lesson/notebook/algebra-2eso/sobre-x.png";
const CALENDARIO_SRC = "/lesson/notebook/algebra-2eso/calendario-edad.png";

function SobreFallback({ x, y, tint = "#ecebfc" }: { x: number; y: number; tint?: string }) {
  return (
    <g>
      <rect x={x - 24} y={y - 16} width={48} height={32} rx={4} fill={tint} stroke={C.ink} strokeWidth={1.6} />
      <path d={`M${x - 23},${y - 15} L${x},${y + 3} L${x + 23},${y - 15}`} fill="none" stroke={C.ink} strokeWidth={1.4} />
    </g>
  );
}

function CalendarioFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 18} y={y - 18} width={36} height={36} rx={4} fill="#ffffff" stroke={C.ink} strokeWidth={1.6} />
      <rect x={x - 18} y={y - 18} width={36} height={9} rx={3} fill={`${C.curve}33`} stroke={C.ink} strokeWidth={1.4} />
      <line x1={x - 8} y1={y - 22} x2={x - 8} y2={y - 14} stroke={C.ink} strokeWidth={2} strokeLinecap="round" />
      <line x1={x + 8} y1={y - 22} x2={x + 8} y2={y - 14} stroke={C.ink} strokeWidth={2} strokeLinecap="round" />
    </g>
  );
}

/** Barra de edad: un tramo macizo de largo `w` y, si hace falta, el hueco de 1 año que falta. */
function AgeBar({ x, y, w, color, label }: { x: number; y: number; w: number; color: string; label: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={24} fill={`${color}2b`} stroke={color} strokeWidth={1.6} />
      <text x={x + w / 2} y={y + 17} textAnchor="middle" fontSize={14} fill={color}>
        {label}
      </text>
    </g>
  );
}

function Gap({ x, y }: { x: number; y: number }) {
  return <rect x={x} y={y} width={AGE_ONE} height={24} fill="none" stroke={C.muted} strokeDasharray="4 3" />;
}

/** Medidas de las barras de edad: x años y 1 año. */
const AGE_X = 150;
const AGE_ONE = 26;
const AGE_X0 = 110;

/** Huerto de la hoja 3: 5 m por 3 m, a 40 px por metro. */
const FIELD_M = 40;
const FIELD_X0 = 140;
const FIELD_Y0 = 70;

const MIN_X = 1;
const MAX_X = 10;
const MIN_Y = 1;
const MAX_Y = 7;
const GRID_X0 = 60;
const GRID_Y0 = 262;
const CELL = 32;

const pxX = (x: number) => GRID_X0 + x * CELL;
const pxY = (y: number) => GRID_Y0 - y * CELL;

type State = { x: number; y: number; checked: boolean };
const INITIAL: State = { x: 4, y: 3, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    x: Math.round(num(s.x, INITIAL.x, MIN_X, MAX_X)),
    y: Math.round(num(s.y, INITIAL.y, MIN_Y, MAX_Y)),
    checked: s.checked === true,
  };
};

/**
 * Reto: el largo mide 1 m menos que el doble del ancho (x = 2y − 1) y la valla
 * mide 22 m (2x + 2y = 22). Única solución: x = 7 m, y = 4 m.
 */
export function checkGardenField(x: number, y: number) {
  const perim = 2 * x + 2 * y;
  const wantX = 2 * y - 1;
  if (x !== wantX && perim !== 22) {
    return {
      ok: false,
      message: `No se cumple ninguna condición. El doble del ancho menos 1 es 2 · ${es(y)} − 1 = ${es(wantX)} m, pero el largo mide ${es(x)} m; y la valla mide 2 · ${es(x)} + 2 · ${es(y)} = ${es(perim)} m, no 22 m.`,
    };
  }
  if (x !== wantX) {
    return {
      ok: false,
      message: `La valla ya mide 22 m, pero el largo debe ser el doble del ancho menos 1: 2 · ${es(y)} − 1 = ${es(wantX)} m, y mide ${es(x)} m.`,
    };
  }
  if (perim !== 22) {
    return {
      ok: false,
      message: `El largo ya cumple x = 2y − 1, pero la valla mide 2 · ${es(x)} + 2 · ${es(y)} = ${es(perim)} m y debe medir 22 m.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: x = 7 m e y = 4 m. El largo es 2 · 4 − 1 = 7 m y la valla mide 2 · 7 + 2 · 4 = 22 m.",
  };
}

export default function E28LenguajeAlgebraico() {
  const [state, setState] = useNotebookState("n2e-28", INITIAL, validate);
  const result = state.checked ? checkGardenField(state.x, state.y) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Expresiones algebraicas",
      beats: 3,
      tutor: {
        say: ["Una letra guarda el lugar de un número cualquiera o desconocido."],
        doubts: [
          {
            id: "letras",
            label: "¿Por qué usar letras?",
            message: "Porque una expresión como x + 4 o 3x vale para todos los números sin tener que repetir el cálculo.",
          },
        ],
      },
    },
    {
      title: "Traducir por trozos",
      beats: 3,
      tutor: {
        say: ["Traduce de dentro hacia fuera y coloca paréntesis cuando una operación afecta a toda la expresión."],
        doubts: [
          {
            id: "parentesis",
            label: "¿Cuándo hacen falta paréntesis?",
            message: "En «el doble de la edad del año pasado», primero calculas x − 1 y luego doblas todo: 2(x − 1). Sin paréntesis, 2x − 1 es otra cosa.",
          },
        ],
      },
    },
    {
      title: "Fórmulas y valor numérico",
      beats: 3,
      tutor: {
        say: ["Al sustituir cada letra por un número concreto y operar, obtienes el valor numérico."],
        doubts: [
          {
            id: "perimetro-area",
            label: "¿2x + 2y es lo mismo que xy?",
            message: "No: 2x + 2y suma los cuatro lados (perímetro, en m) y xy multiplica largo por ancho (área, en m²).",
          },
        ],
      },
    },
    {
      title: "Las medidas del huerto",
      done: solved,
      tutor: {
        say: ["Traduce las dos frases a letras y arrastra la esquina del huerto hasta que se cumplan las dos."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "«El largo mide 1 m menos que el doble del ancho» es x = 2y − 1. «22 m de valla» es 2x + 2y = 22, es decir, x + y = 11.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n2e-28"
      title="Lenguaje algebraico"
      level="2.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · números y letras">Expresiones algebraicas</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    El <strong>lenguaje algebraico</strong> combina números, letras y signos de operación. Un número cualquiera aumentado en 4 se escribe:
                  </p>
                  <Formula tex="x + 4" />
                  <Reveal at={1} beat={beat}>
                    <p>El triple de un número es tres veces la misma cantidad:</p>
                    <Formula tex="3x" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Si intervienen dos cantidades distintas, se usan letras distintas:</p>
                    <Formula tex="a + b" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Sobres con cantidades desconocidas x, 3x y a + b">
                    {/* Fila 1: x + 4 */}
                    <Sketch src={SOBRE_SRC} x={92} y={70} w={56} h={38} fallback={<SobreFallback x={92} y={70} />} />
                    <text x={92} y={75} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.point} pointerEvents="none">
                      x
                    </text>
                    <text x={144} y={75} fontSize={18} fill={C.ink} pointerEvents="none">
                      +
                    </text>
                    {[0, 1, 2, 3].map((i) => (
                      <circle key={i} cx={182 + i * 24} cy={70} r={8} fill={`${C.secant}44`} stroke={C.secant} strokeWidth={1.6} />
                    ))}
                    <text x={320} y={75} fontSize={17} fill={C.curve} pointerEvents="none">
                      x + 4
                    </text>

                    {/* Fila 2: 3x */}
                    {beat >= 1 && (
                      <g>
                        {[0, 1, 2].map((i) => (
                          <g key={i}>
                            <Sketch src={SOBRE_SRC} x={92 + i * 64} y={158} w={54} h={36} fallback={<SobreFallback x={92 + i * 64} y={158} />} />
                            <text x={92 + i * 64} y={163} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.point}>
                              x
                            </text>
                          </g>
                        ))}
                        <text x={320} y={163} fontSize={17} fill={C.curve}>
                          3x
                        </text>
                      </g>
                    )}

                    {/* Fila 3: a + b */}
                    {beat >= 2 && (
                      <g>
                        <Sketch src={SOBRE_SRC} x={92} y={244} w={56} h={38} fallback={<SobreFallback x={92} y={244} tint="#dbeafe" />} />
                        <text x={92} y={249} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.curve}>
                          a
                        </text>
                        <text x={144} y={249} fontSize={18} fill={C.ink}>
                          +
                        </text>
                        <Sketch src={SOBRE_SRC} x={196} y={244} w={56} h={38} fallback={<SobreFallback x={196} y={244} tint="#dcfce7" />} />
                        <text x={196} y={249} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.tangent}>
                          b
                        </text>
                        <text x={320} y={249} fontSize={17} fill={C.curve}>
                          a + b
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
          const xm1 = AGE_X - AGE_ONE;
          return (
            <>
              <PageHeading eyebrow="Explicar · de dentro hacia fuera">Traducir por trozos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    «El doble de la edad del año pasado». Se empieza por dentro: si hoy tienes <strong>x</strong> años, el año pasado tenías <strong>x − 1</strong>.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>El doble es esa barra dos veces. El paréntesis dice que se dobla todo:</p>
                    <Formula tex="2(x - 1) = 2x - 2" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      2x − 1 es otra cosa: el doble de la edad de hoy, menos 1. Mide 1 más que 2(x − 1).
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Barras de edad: x, x − 1, 2(x − 1) y 2x − 1">
                    <Sketch src={CALENDARIO_SRC} x={66} y={76} w={44} h={44} fallback={<CalendarioFallback x={66} y={76} />} />

                    <text x={AGE_X0} y={50} fontSize={14} fill={C.curve}>
                      hoy
                    </text>
                    <AgeBar x={AGE_X0} y={58} w={AGE_X} color={C.curve} label="x" />

                    <text x={AGE_X0} y={110} fontSize={14} fill={C.point}>
                      el año pasado
                    </text>
                    <AgeBar x={AGE_X0} y={118} w={xm1} color={C.point} label="x − 1" />
                    <Gap x={AGE_X0 + xm1} y={118} />

                    {beat >= 1 && (
                      <g>
                        <text x={AGE_X0} y={180} fontSize={14} fill={C.tangent}>
                          2(x − 1): falta 1 en cada barra
                        </text>
                        <AgeBar x={AGE_X0} y={188} w={xm1} color={C.tangent} label="x − 1" />
                        <Gap x={AGE_X0 + xm1} y={188} />
                        <AgeBar x={AGE_X0 + AGE_X} y={188} w={xm1} color={C.tangent} label="x − 1" />
                        <Gap x={AGE_X0 + AGE_X + xm1} y={188} />
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <text x={AGE_X0} y={250} fontSize={14} fill={C.derivative}>
                          2x − 1: falta 1 en total
                        </text>
                        <AgeBar x={AGE_X0} y={258} w={AGE_X} color={C.derivative} label="x" />
                        <AgeBar x={AGE_X0 + AGE_X} y={258} w={xm1} color={C.derivative} label="x − 1" />
                        <Gap x={AGE_X0 + AGE_X + xm1} y={258} />
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          const w = 5 * FIELD_M;
          const h = 3 * FIELD_M;
          return (
            <>
              <PageHeading eyebrow="Explicar · sustituir letras por números">Fórmulas y valor numérico</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Un huerto rectangular de largo <strong>x</strong> y ancho <strong>y</strong> tiene la misma fórmula para cualquier medida:
                  </p>
                  <Formula tex="P = 2x + 2y \qquad A = x \cdot y" />
                  <Reveal at={1} beat={beat}>
                    <p>
                      El <strong>valor numérico</strong> sale al sustituir las letras por números. Con x = 5 m e y = 3 m, la valla mide:
                    </p>
                    <Formula tex="P = 2 \cdot 5 + 2 \cdot 3 = 16\ \text{m}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Y la superficie, con los mismos valores:</p>
                    <Formula tex="A = 5 \cdot 3 = 15\ \text{m}^2" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Huerto de 5 m por 3 m: 16 m de valla y 15 cuadrados de 1 m²">
                    {beat >= 2 && (
                      <g pointerEvents="none">
                        <rect x={FIELD_X0} y={FIELD_Y0} width={w} height={h} fill={`${C.tangent}22`} />
                        {[1, 2, 3, 4].map((i) => (
                          <line key={`v${i}`} x1={FIELD_X0 + i * FIELD_M} y1={FIELD_Y0} x2={FIELD_X0 + i * FIELD_M} y2={FIELD_Y0 + h} stroke={C.tangent} strokeOpacity={0.6} />
                        ))}
                        {[1, 2].map((i) => (
                          <line key={`h${i}`} x1={FIELD_X0} y1={FIELD_Y0 + i * FIELD_M} x2={FIELD_X0 + w} y2={FIELD_Y0 + i * FIELD_M} stroke={C.tangent} strokeOpacity={0.6} />
                        ))}
                      </g>
                    )}
                    {/* La valla: con valores, un trazo por cada metro. */}
                    <rect
                      x={FIELD_X0}
                      y={FIELD_Y0}
                      width={w}
                      height={h}
                      fill="none"
                      stroke={C.curve}
                      strokeWidth={beat === 1 ? 5 : 2.5}
                      strokeDasharray={beat >= 1 ? `${FIELD_M - 6} 6` : undefined}
                    />
                    <text x={FIELD_X0 + w / 2} y={FIELD_Y0 - 14} textAnchor="middle" fontSize={17} fill={C.curve}>
                      {beat >= 1 ? "x = 5 m" : "x"}
                    </text>
                    <text x={FIELD_X0 - 14} y={FIELD_Y0 + h / 2 + 6} textAnchor="end" fontSize={17} fill={C.curve}>
                      {beat >= 1 ? "y = 3 m" : "y"}
                    </text>
                    {beat === 1 && (
                      <text x={FIELD_X0 + w / 2} y={FIELD_Y0 + h + 34} textAnchor="middle" fontSize={15} fill={C.curve}>
                        16 tramos de 1 m
                      </text>
                    )}
                    {beat >= 2 && (
                      <text x={FIELD_X0 + w / 2} y={FIELD_Y0 + h + 34} textAnchor="middle" fontSize={15} fill={C.tangent}>
                        15 cuadrados de 1 m²
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const rx = pxX(state.x);
        const ry = pxY(state.y);
        const rw = state.x * CELL;
        const rh = state.y * CELL;
        const col = solved ? C.tangent : C.point;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Las medidas del huerto</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  El <strong>largo</strong> x de un huerto mide 1 m menos que el doble de su <strong>ancho</strong> y. Para vallarlo entero hacen falta <strong>22 m</strong> de valla.
                </p>
                <p>Traduce las dos frases y arrastra la esquina del huerto hasta que cumpla las dos.</p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: huerto rectangular de largo x y ancho y">
                  {/* Cuadrícula fija: 1 m por casilla */}
                  <g pointerEvents="none">
                    {Array.from({ length: MAX_X + 1 }, (_, gx) => (
                      <g key={`gx${gx}`}>
                        <line x1={pxX(gx)} y1={pxY(MAX_Y)} x2={pxX(gx)} y2={GRID_Y0} stroke="#e3e5f3" strokeWidth={1} />
                        {gx > 0 && (
                          <text x={pxX(gx)} y={GRID_Y0 + 20} textAnchor="middle" fontSize={12} fill={C.muted}>
                            {gx}
                          </text>
                        )}
                      </g>
                    ))}
                    {Array.from({ length: MAX_Y + 1 }, (_, gy) => (
                      <g key={`gy${gy}`}>
                        <line x1={GRID_X0} y1={pxY(gy)} x2={pxX(MAX_X)} y2={pxY(gy)} stroke="#e3e5f3" strokeWidth={1} />
                        {gy > 0 && (
                          <text x={GRID_X0 - 10} y={pxY(gy) + 4} textAnchor="end" fontSize={12} fill={C.muted}>
                            {gy}
                          </text>
                        )}
                      </g>
                    ))}
                    <line x1={GRID_X0} y1={GRID_Y0} x2={pxX(MAX_X)} y2={GRID_Y0} stroke={C.ink} strokeWidth={1.6} />
                    <line x1={GRID_X0} y1={GRID_Y0} x2={GRID_X0} y2={pxY(MAX_Y)} stroke={C.ink} strokeWidth={1.6} />
                    <text x={pxX(MAX_X) + 14} y={GRID_Y0 + 20} fontSize={13} fill={C.muted}>
                      x (m)
                    </text>
                    <text x={GRID_X0 - 14} y={pxY(MAX_Y) - 14} textAnchor="end" fontSize={13} fill={C.muted}>
                      y (m)
                    </text>
                  </g>

                  {/* Huerto actual */}
                  <rect x={GRID_X0} y={ry} width={rw} height={rh} fill={`${col}22`} stroke={col} strokeWidth={2.5} pointerEvents="none" />

                  {/* Cotas por fuera: el largo encima y el ancho a la derecha, lejos del asa */}
                  <text x={GRID_X0 + rw / 2} y={ry - 16} textAnchor="middle" fontSize={14} fontWeight={600} fill={col} pointerEvents="none">
                    x = {es(state.x)} m
                  </text>
                  <text x={rx + 16} y={ry + rh / 2 + 5} textAnchor="start" fontSize={14} fontWeight={600} fill={col} pointerEvents="none">
                    y = {es(state.y)} m
                  </text>

                  <DraggablePoint
                    x={rx}
                    y={ry}
                    label="Esquina del huerto (x, y)"
                    color={col}
                    step={CELL}
                    onMove={(mx, my) => {
                      const nextX = Math.max(MIN_X, Math.min(MAX_X, Math.round((mx - GRID_X0) / CELL)));
                      const nextY = Math.max(MIN_Y, Math.min(MAX_Y, Math.round((GRID_Y0 - my) / CELL)));
                      setState({ x: nextX, y: nextY, checked: false });
                    }}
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

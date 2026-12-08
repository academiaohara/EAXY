"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const CASETILLA_SRC = "/lesson/notebook/algebra-3eso/casetilla-campo.png";

function CasetillaFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 15} y={y - 4} width={30} height={20} fill="#fef3c7" stroke={C.ink} strokeWidth={1.5} />
      <polygon points={`${x - 18},${y - 4} ${x},${y - 18} ${x + 18},${y - 4}`} fill="#fde68a" stroke={C.ink} strokeWidth={1.5} />
      <rect x={x - 4} y={y + 3} width={8} height={13} fill="#d97706" fillOpacity={0.35} stroke={C.ink} strokeWidth={1.2} />
    </g>
  );
}

const MIN_X = 1;
const MAX_X = 11;
const MIN_Y = 1;
const MAX_Y = 7;
const GRID_X0 = 72;
const GRID_Y0 = 262;
const CELL = 30;

const pxX = (x: number) => GRID_X0 + x * CELL;
const pxY = (y: number) => GRID_Y0 - y * CELL;

type State = { x: number; y: number; checked: boolean };
const INITIAL: State = { x: 5, y: 2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    x: Math.round(num(s.x, INITIAL.x, MIN_X, MAX_X)),
    y: Math.round(num(s.y, INITIAL.y, MIN_Y, MAX_Y)),
    checked: s.checked === true,
  };
};

/**
 * Reto: construir una parcela rectangular de perímetro 2x + 2y = 24 m
 * cuyo largo cumpla x = 2y + 3. Solución: x = 9 m, y = 3 m.
 */
export function checkParcelaAlgebra(x: number, y: number) {
  const perim = 2 * x + 2 * y;
  const wantX = 2 * y + 3;
  if (x !== wantX && perim !== 24) {
    return {
      ok: false,
      message: `Con x = ${es(x)} m e y = ${es(y)} m, el doble del ancho más 3 vale 2·${es(y)} + 3 = ${es(wantX)} m (no ${es(x)} m) y el perímetro es ${es(perim)} m en vez de 24 m.`,
    };
  }
  if (x !== wantX) {
    return {
      ok: false,
      message: `El perímetro ya es 24 m, pero el largo es x = ${es(x)} m y 2·${es(y)} + 3 = ${es(wantX)} m.`,
    };
  }
  if (perim !== 24) {
    return {
      ok: false,
      message: `Cumples x = 2y + 3 = ${es(wantX)} m, pero el perímetro actual es 2·${es(x)} + 2·${es(y)} = ${es(perim)} m y debe ser 24 m.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: con x = 9 m e y = 3 m se cumple x = 2·3 + 3 = 9 m y el perímetro es 2·9 + 2·3 = 24 m.",
  };
}

export default function T19LenguajeAlgebraico() {
  const [state, setState] = useNotebookState("n3e-19", INITIAL, validate);
  const result = state.checked ? checkParcelaAlgebra(state.x, state.y) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Traducir enunciados a expresiones",
      beats: 3,
      tutor: {
        say: ["Traduce de dentro hacia fuera y usa paréntesis cuando una operación afecte a todo un resultado."],
        doubts: [
          {
            id: "parentesis",
            label: "¿Qué diferencia hay entre 3x − 4 y 3(x − 4)?",
            message: "En 3x − 4 primero triplicas x y luego restas 4. En 3(x − 4) primero restas 4 y luego triplicas toda la diferencia.",
          },
        ],
      },
    },
    {
      title: "Con dos incógnitas",
      beats: 3,
      tutor: {
        say: ["Cuando intervienen dos magnitudes distintas, asigna una letra diferente a cada una."],
        doubts: [
          {
            id: "edades",
            label: "¿Por qué la suma de edades hace 5 años resta 10?",
            message: "Porque los dos hermanos tenían 5 años menos cada uno: (x − 5) + (y − 5) = x + y − 10.",
          },
        ],
      },
    },
    {
      title: "De la expresión a la igualdad",
      beats: 3,
      tutor: {
        say: ["Elige x para el dato menor, expresa el otro en función de x e iguala al total para plantear la ecuación."],
        doubts: [
          {
            id: "ecuacion",
            label: "¿Por qué 8x = 60?",
            message: "Dos lados miden x y otros dos miden 3x. Su suma es x + 3x + x + 3x = 8x, que igualamos al perímetro 60 cm.",
          },
        ],
      },
    },
    {
      title: "Reto: las medidas de la parcela",
      done: solved,
      tutor: {
        say: ["Arrastra la esquina de la parcela hasta que x = 2y + 3 y el perímetro 2x + 2y sea 24 m."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "El semiperímetro es x + y = 12 m. Como x = 2y + 3, prueba valores enteros de y hasta que (2y + 3) + y = 12.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-19"
      title="Lenguaje algebraico"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · variables y paréntesis">Traducir enunciados a expresiones</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    El <strong>lenguaje algebraico</strong> combina números, letras (<strong>variables</strong> o <strong>incógnitas</strong>) y operaciones.
                  </p>
                  <Formula tex="x + 4 \qquad 3x \qquad a + b" />
                  <Reveal at={1} beat={beat}>
                    <p>El triple del resultado de restarle 4 a un número necesita paréntesis:</p>
                    <Formula tex="3(x - 4)" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      «El triple de un número menos 4» es <strong>3x − 4</strong>; en cambio, «el triple de restarle 4» es <strong>3(x − 4)</strong> = 3x − 12.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comparación visual entre x + 4, 3(x − 4) y 3x − 4">
                    <text x={54} y={48} fontSize={14} fill={C.muted}>
                      Un número aumentado en 4:
                    </text>
                    <rect x={54} y={58} width={140} height={26} rx={5} fill={`${C.curve}26`} stroke={C.curve} strokeWidth={1.6} />
                    <text x={124} y={76} textAnchor="middle" fontSize={14} fill={C.curve}>
                      x
                    </text>
                    <rect x={198} y={58} width={44} height={26} rx={5} fill={`${C.secant}2e`} stroke={C.secant} strokeWidth={1.6} />
                    <text x={220} y={76} textAnchor="middle" fontSize={14} fill={C.secant}>
                      +4
                    </text>
                    <text x={264} y={76} fontSize={15} fontWeight={600} fill={C.curve}>
                      x + 4
                    </text>

                    {beat >= 1 && (
                      <g>
                        <text x={54} y={124} fontSize={14} fill={C.tangent}>
                          3(x − 4) → tres veces (x − 4):
                        </text>
                        {[0, 1, 2].map((i) => (
                          <g key={i}>
                            <rect x={54 + i * 116} y={136} width={108} height={28} rx={5} fill={`${C.tangent}22`} stroke={C.tangent} strokeWidth={1.7} />
                            <text x={108 + i * 116} y={155} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.tangent}>
                              x − 4
                            </text>
                          </g>
                        ))}
                        <text x={228} y={184} textAnchor="middle" fontSize={13} fill={C.tangent}>
                          = 3x − 12
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <text x={54} y={224} fontSize={14} fill={INK.red}>
                          3x − 4 → solo se resta 4 una vez:
                        </text>
                        {[0, 1].map((i) => (
                          <g key={i}>
                            <rect x={54 + i * 116} y={236} width={112} height={28} rx={5} fill={`${INK.red}1f`} stroke={INK.red} strokeWidth={1.6} />
                            <text x={110 + i * 116} y={255} textAnchor="middle" fontSize={14} fill={INK.red}>
                              x
                            </text>
                          </g>
                        ))}
                        <rect x={286} y={236} width={86} height={28} rx={5} fill={`${INK.red}1f`} stroke={INK.red} strokeWidth={1.6} />
                        <text x={329} y={255} textAnchor="middle" fontSize={14} fill={INK.red}>
                          x − 4
                        </text>
                        <rect x={372} y={236} width={26} height={28} rx={5} fill="none" stroke={C.muted} strokeDasharray="4 3" />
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
              <PageHeading eyebrow="Explicar · perímetro, área y edades">Con dos incógnitas</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Un campo rectangular de largo <strong>x</strong> y ancho <strong>y</strong> se describe con dos letras:
                  </p>
                  <Formula tex="P = 2x + 2y \qquad A = x \cdot y" />
                  <Reveal at={1} beat={beat}>
                    <p>Con medidas concretas, por ejemplo x = 8 m e y = 5 m:</p>
                    <Formula tex="P = 26\text{ m} \qquad A = 40\text{ m}^2" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Si x e y son las edades de dos hermanos, la suma hace 5 años era:</p>
                    <Formula tex="(x - 5) + (y - 5) = x + y - 10" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Campo rectangular con perímetro 2x + 2y, área xy y suma de edades">
                    <rect
                      x={108}
                      y={54}
                      width={260}
                      height={128}
                      rx={4}
                      fill={beat >= 1 ? `${C.tangent}1e` : "#ffffff"}
                      stroke={C.curve}
                      strokeWidth={2.5}
                    />
                    <Sketch src={CASETILLA_SRC} x={152} y={92} w={42} h={42} fallback={<CasetillaFallback x={152} y={92} />} />
                    <text x={238} y={40} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.curve}>
                      {beat >= 1 ? "x = 8 m" : "largo x"}
                    </text>
                    <text x={94} y={122} textAnchor="end" fontSize={16} fontWeight={600} fill={C.curve}>
                      {beat >= 1 ? "y = 5 m" : "ancho y"}
                    </text>
                    <text x={256} y={124} textAnchor="middle" fontSize={16} fill={C.tangent}>
                      {beat >= 1 ? "A = 8 · 5 = 40 m²" : "A = x · y"}
                    </text>
                    <text x={238} y={206} textAnchor="middle" fontSize={15} fill={C.curve}>
                      {beat >= 1 ? "P = 2·8 + 2·5 = 26 m" : "P = x + y + x + y = 2x + 2y"}
                    </text>

                    {beat >= 2 && (
                      <g>
                        <rect x={68} y={228} width={344} height={64} rx={10} fill={`${C.point}14`} stroke={C.point} strokeWidth={1.6} />
                        <text x={240} y={253} textAnchor="middle" fontSize={14} fill={C.point}>
                          Edades hace 5 años: (x − 5) y (y − 5)
                        </text>
                        <text x={240} y={277} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.point}>
                          Suma = x + y − 10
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
              <PageHeading eyebrow="Explicar · plantear ecuaciones">De la expresión a la igualdad</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    «Un rectángulo tiene <strong>60 cm de perímetro</strong> y un lado mide el <strong>triple</strong> que el otro». Llamamos <strong>x</strong> al lado menor:
                  </p>
                  <Formula tex="\text{lados: } x \text{ y } 3x" />
                  <Reveal at={1} beat={beat}>
                    <p>Sumamos los cuatro lados para obtener el perímetro:</p>
                    <Formula tex="P = x + 3x + x + 3x = 8x" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Al imponer que el perímetro sea 60 cm aparece una igualdad:</p>
                    <Formula tex="8x = 60" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Rectángulo de lados x y 3x con perímetro 8x = 60">
                    <rect x={96} y={70} width={288} height={96} rx={4} fill={`${C.curve}1c`} stroke={C.curve} strokeWidth={2.4} />
                    {[1, 2].map((k) => (
                      <line key={k} x1={96 + k * 96} y1={70} x2={96 + k * 96} y2={166} stroke={C.curve} strokeDasharray="5 4" strokeWidth={1.4} />
                    ))}
                    <text x={240} y={54} textAnchor="middle" fontSize={17} fontWeight={600} fill={C.curve}>
                      3x (x + x + x)
                    </text>
                    <text x={82} y={124} textAnchor="end" fontSize={17} fontWeight={600} fill={C.point}>
                      x
                    </text>
                    <text x={398} y={124} textAnchor="start" fontSize={17} fontWeight={600} fill={C.point}>
                      x
                    </text>
                    <text x={240} y={190} textAnchor="middle" fontSize={17} fontWeight={600} fill={C.curve}>
                      3x
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={80} y={210} width={320} height={36} rx={8} fill={`${C.point}18`} stroke={C.point} strokeWidth={1.6} />
                        <text x={240} y={234} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.point}>
                          Perímetro = x + 3x + x + 3x = 8x
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={128} y={260} width={224} height={40} rx={10} fill={`${C.tangent}22`} stroke={C.tangent} strokeWidth={2} />
                        <text x={240} y={286} textAnchor="middle" fontSize={18} fontWeight={700} fill={C.tangent}>
                          8x = 60 cm
                        </text>
                      </g>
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
        const perim = 2 * state.x + 2 * state.y;
        const condExpr = 2 * state.y + 3;
        const col = solved ? C.tangent : C.point;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Las medidas de la parcela</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Arrastra el vértice de la parcela rectangular para que cumpla las dos condiciones a la vez:
                </p>
                <Formula tex="2x + 2y = 24 \qquad x = 2y + 3" />
                <Note tone="blue">
                  Ahora: x = {es(state.x)} m, y = {es(state.y)} m → 2x + 2y = {es(perim)} m y 2y + 3 = {es(condExpr)} m.
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: parcela rectangular de largo x y ancho y">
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
                    <text x={pxX(MAX_X) + 10} y={GRID_Y0 + 4} fontSize={13} fill={C.muted}>
                      x (m)
                    </text>
                    <text x={GRID_X0} y={pxY(MAX_Y) - 8} textAnchor="middle" fontSize={13} fill={C.muted}>
                      y (m)
                    </text>
                  </g>

                  <rect
                    x={GRID_X0}
                    y={ry}
                    width={rw}
                    height={rh}
                    fill={`${col}22`}
                    stroke={col}
                    strokeWidth={2.5}
                    pointerEvents="none"
                  />
                  <Sketch src={CASETILLA_SRC} x={GRID_X0 + 24} y={GRID_Y0 - 20} w={32} h={32} fallback={<CasetillaFallback x={GRID_X0 + 24} y={GRID_Y0 - 20} />} />

                  <text x={GRID_X0 + rw / 2} y={ry - 10} textAnchor="middle" fontSize={14} fontWeight={600} fill={col} pointerEvents="none">
                    x = {es(state.x)} m
                  </text>
                  <text x={rx + 12} y={ry + rh / 2 + 5} textAnchor="start" fontSize={14} fontWeight={600} fill={col} pointerEvents="none">
                    y = {es(state.y)} m
                  </text>
                  <text x={248} y={304} textAnchor="middle" fontSize={14} fill={solved ? C.tangent : C.curve} pointerEvents="none">
                    P = {es(perim)} m · 2y + 3 = {es(condExpr)} m
                  </text>

                  <DraggablePoint
                    x={rx}
                    y={ry}
                    label="Esquina de la parcela (x, y)"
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

"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const DIANA_SRC = "/lesson/notebook/estadistica-2eso/diana.png";

function DianaFallback({ x, y, r = 28 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="#ffffff" stroke={C.ink} strokeWidth={1.8} />
      <circle cx={x} cy={y} r={r * 0.66} fill="#dbeafe" stroke={C.curve} strokeWidth={1.5} />
      <circle cx={x} cy={y} r={r * 0.33} fill="#fee2e2" stroke="#b3423d" strokeWidth={1.5} />
    </g>
  );
}

/** Calcula media, recorrido y desviación media. */
export function summarizeDispersion(values: number[]) {
  const n = values.length;
  const sum = values.reduce((a, b) => a + b, 0);
  const mean = sum / n;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min;
  const distances = values.map((v) => Math.abs(v - mean));
  const dm = distances.reduce((a, b) => a + b, 0) / n;
  return { sum, mean, min, max, range, distances, dm };
}

/** Validador puro: cuatro datos en 0..10 con media 5, recorrido 6 y desviación media 2. */
export function checkDispersion(values: number[]) {
  const { mean, range, dm } = summarizeDispersion(values);
  if (Math.abs(mean - 5) > 1e-9) {
    return {
      ok: false,
      message: `La media actual es ${es(mean, 2)}: para que sea 5, los cuatro datos deben sumar 20.`,
    };
  }
  if (Math.abs(range - 6) > 1e-9) {
    return {
      ok: false,
      message: `El recorrido actual es ${es(range, 2)} (máx − mín). Coloca el menor y el mayor a 6 unidades de distancia.`,
    };
  }
  if (Math.abs(dm - 2) > 1e-9) {
    return {
      ok: false,
      message: `La media es 5 y el recorrido es 6, pero la desviación media es ${es(dm, 2)} en vez de 2 (las distancias a 5 deben sumar 8).`,
    };
  }
  return {
    ok: true,
    message: `Conseguido: [${[...values].sort((a, b) => a - b).join(", ")}] tiene media 5, recorrido 6 y desviación media 2.`,
  };
}

const LEFT = 56;
const RIGHT = 436;
const xVal = (v: number) => LEFT + (v / 10) * (RIGHT - LEFT);
const STEP_X = (RIGHT - LEFT) / 10;
const LANES = [86, 138, 190, 242];

type State = { values: number[]; checked: boolean };
const INITIAL: State = { values: [5, 5, 5, 5], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const values =
    Array.isArray(s.values) && s.values.length === 4
      ? s.values.map((v) => Math.round(num(v, 5, 0, 10)))
      : INITIAL.values;
  return { values, checked: s.checked === true };
};

export default function E69Dispersion() {
  const [state, setState] = useNotebookState("n2e-69", INITIAL, validate);
  const result = state.checked ? checkDispersion(state.values) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Misma media, distinta dispersión",
      beats: 3,
      tutor: {
        say: ["Dos grupos con la misma media pueden ser muy distintos según cuánto se separen sus datos."],
        doubts: [
          {
            id: "recorrido",
            label: "¿Cómo se calcula el recorrido?",
            message: "Restando el valor mínimo al valor máximo: R = máx − mín.",
          },
        ],
      },
    },
    {
      title: "Desviación media",
      beats: 3,
      tutor: {
        say: ["La desviación media promedia las distancias positivas |xᵢ − x̄| de cada dato a la media."],
        doubts: [
          {
            id: "valor-absoluto",
            label: "¿Por qué lleva valor absoluto?",
            message: "Si sumaras xᵢ − x̄ con signo, las diferencias por arriba y por abajo se cancelarían y darían 0.",
          },
        ],
      },
    },
    {
      title: "Comparar distribuciones",
      beats: 3,
      tutor: {
        say: ["Recorrido y desviación media permiten decidir qué conjunto es más regular o más desigual."],
        doubts: [
          {
            id: "cota",
            label: "¿Puede ser DM mayor que el recorrido?",
            message: "No: ninguna distancia a la media puede superar la distancia entre los extremos, así que 0 ≤ DM ≤ R.",
          },
        ],
      },
    },
    {
      title: "Reto: construye la dispersión",
      done: solved,
      tutor: {
        say: ["Desliza los cuatro datos sobre la escala del 0 al 10 hasta conseguir media 5, recorrido 6 y DM = 2."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "R = 6 pide dos extremos a 6 unidades; si quedan a la misma distancia de 5, la media no se mueve. Después coloca los otros dos para que las cuatro distancias a 5 sumen 4 · 2 = 8.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n2e-69"
      title="Parámetros de dispersión"
      level="2.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · agrupación y recorrido">Misma media, distinta dispersión</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Las notas <strong>5, 5, 5, 5</strong> (grupo A) y <strong>0, 10, 0, 10</strong> (grupo B) tienen la
                    misma media: <strong>5</strong>.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>
                      El <strong>recorrido</strong> mide la distancia entre extremos:
                    </p>
                    <Formula tex="R = \text{máx} - \text{mín}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">En A todos los datos coinciden (R = 0); en B están en los extremos (R = 10).</Note>
                  </Reveal>
                </div>
                <div>
                  <svg
                    className="nb-graph"
                    viewBox="0 0 480 320"
                    role="img"
                    aria-label="Dos grupos con media 5 y distinto recorrido: R = 0 frente a R = 10"
                  >
                    <line x1={xVal(5)} y1={32} x2={xVal(5)} y2={224} stroke={C.secant} strokeDasharray="5 4" strokeWidth={1.8} />
                    <text x={xVal(5)} y={24} textAnchor="middle" fontSize={13} fill={C.secant}>
                      media = 5
                    </text>

                    {/* Grupo A */}
                    <text x={LEFT} y={66} fontSize={14} fontWeight={600} fill={C.tangent}>
                      Grupo A (5, 5, 5, 5)
                    </text>
                    <line x1={LEFT} y1={96} x2={RIGHT} y2={96} stroke="#cbd5e1" strokeWidth={1.6} />
                    {[0, 5, 10].map((t) => (
                      <text key={`ga-${t}`} x={xVal(t)} y={118} textAnchor="middle" fontSize={12} fill={C.muted}>
                        {t}
                      </text>
                    ))}
                    {[-9, -3, 3, 9].map((dy, idx) => (
                      <circle key={idx} cx={xVal(5)} cy={96 + dy} r={5.5} fill={C.tangent} />
                    ))}

                    {/* Grupo B */}
                    <text x={LEFT} y={162} fontSize={14} fontWeight={600} fill={C.point}>
                      Grupo B (0, 10, 0, 10)
                    </text>
                    <line x1={LEFT} y1={194} x2={RIGHT} y2={194} stroke="#cbd5e1" strokeWidth={1.6} />
                    {[0, 5, 10].map((t) => (
                      <text key={`gb-${t}`} x={xVal(t)} y={216} textAnchor="middle" fontSize={12} fill={C.muted}>
                        {t}
                      </text>
                    ))}
                    <circle cx={xVal(0)} cy={188} r={6} fill={C.point} />
                    <circle cx={xVal(0)} cy={200} r={6} fill={C.point} />
                    <circle cx={xVal(10)} cy={188} r={6} fill={C.point} />
                    <circle cx={xVal(10)} cy={200} r={6} fill={C.point} />

                    {beat >= 1 && (
                      <g>
                        <line x1={xVal(0)} y1={236} x2={xVal(10)} y2={236} stroke={C.point} strokeWidth={2.4} />
                        <line x1={xVal(0)} y1={229} x2={xVal(0)} y2={243} stroke={C.point} strokeWidth={2.4} />
                        <line x1={xVal(10)} y1={229} x2={xVal(10)} y2={243} stroke={C.point} strokeWidth={2.4} />
                        <text x={RIGHT} y={162} textAnchor="end" fontSize={14} fontWeight={600} fill={C.point}>
                          R = 10 − 0 = 10
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <text x={RIGHT} y={66} textAnchor="end" fontSize={14} fontWeight={600} fill={C.tangent}>
                          R = 5 − 5 = 0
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
          const ex = [3, 5, 7, 9];
          return (
            <>
              <PageHeading eyebrow="Explicar · distancia promedio a la media">Desviación media</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    La <strong>desviación media</strong> (DM) mide el promedio de las distancias de todos los datos a la
                    media:
                  </p>
                  <Formula tex="DM = \dfrac{\sum |x_i - \bar{x}|}{N}" />
                  <Reveal at={1} beat={beat}>
                    <p>Para las notas 3, 5, 7 y 9 la media es 6. Sus distancias a 6 son 3, 1, 1 y 3.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="DM = \dfrac{3 + 1 + 1 + 3}{4} = \dfrac{8}{4} = 2" />
                  </Reveal>
                </div>
                <div>
                  <svg
                    className="nb-graph"
                    viewBox="0 0 480 320"
                    role="img"
                    aria-label="Distancias de los datos 3, 5, 7 y 9 a su media 6"
                  >
                    {[0, 2, 4, 6, 8, 10].map((t) => (
                      <g key={t}>
                        <line x1={xVal(t)} y1={42} x2={xVal(t)} y2={266} stroke="#edf2f7" strokeWidth={1.2} />
                        <text x={xVal(t)} y={286} textAnchor="middle" fontSize={12} fill={C.muted}>
                          {t}
                        </text>
                      </g>
                    ))}
                    <line x1={xVal(6)} y1={36} x2={xVal(6)} y2={266} stroke={C.secant} strokeDasharray="5 4" strokeWidth={2.2} />
                    <text x={xVal(6)} y={28} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.secant}>
                      media = 6
                    </text>

                    {ex.map((val, idx) => {
                      const y = LANES[idx]!;
                      const dist = Math.abs(val - 6);
                      return (
                        <g key={val}>
                          {beat >= 1 && (
                            <g>
                              <line x1={xVal(val)} y1={y} x2={xVal(6)} y2={y} stroke={C.point} strokeWidth={3} />
                              <text
                                x={(xVal(val) + xVal(6)) / 2}
                                y={y - 10}
                                textAnchor="middle"
                                fontSize={13}
                                fontWeight={600}
                                fill={C.point}
                              >
                                {dist}
                              </text>
                            </g>
                          )}
                          <circle cx={xVal(val)} cy={y} r={8} fill={C.curve} />
                          <text x={xVal(val)} y={y + 22} textAnchor="middle" fontSize={13} fill={C.ink}>
                            {val}
                          </text>
                        </g>
                      );
                    })}

                    {beat >= 2 && (
                      <text x={240} y={310} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.tangent}>
                        Promedio de distancias: (3 + 1 + 1 + 3) : 4 = 2
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          const groups = [
            { name: "C", data: [4, 6, 6, 8], r: 4, dm: 1, y: 100, color: C.curve, from: 0 },
            { name: "D", data: [2, 6, 6, 10], r: 8, dm: 2, y: 204, color: C.point, from: 1 },
          ];
          return (
            <>
              <PageHeading eyebrow="Explicar · leer R y DM juntos">Comparar distribuciones</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    C y D tienen la misma media (6) y la misma mediana (6). Lo que las distingue es cuánto se
                    separan los datos.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>
                      D tiene los extremos el doble de lejos (de 4–8 a 2–10): su recorrido y su desviación media
                      también se duplican.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      Cada distancia a la media cabe dentro del recorrido, así que 0 ≤ DM ≤ R. DM = 0 solo si todos los
                      datos son iguales.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg
                    className="nb-graph"
                    viewBox="0 0 480 320"
                    role="img"
                    aria-label="Grupos C y D con media 6: R = 4 y DM = 1 frente a R = 8 y DM = 2"
                  >
                    <line x1={xVal(6)} y1={34} x2={xVal(6)} y2={264} stroke={C.secant} strokeDasharray="5 4" strokeWidth={1.8} />
                    <text x={xVal(6)} y={24} textAnchor="middle" fontSize={13} fill={C.secant}>
                      x̄ = 6
                    </text>

                    {groups.map((g) =>
                      beat >= g.from ? (
                        <g key={g.name}>
                          <text x={LEFT} y={g.y - 36} fontSize={14} fontWeight={600} fill={g.color}>
                            {g.name}: {g.data.join(", ")}
                          </text>
                          <text x={RIGHT} y={g.y - 36} textAnchor="end" fontSize={14} fontWeight={600} fill={g.color}>
                            R = {g.r} · DM = {g.dm}
                          </text>
                          <line x1={LEFT} y1={g.y} x2={RIGHT} y2={g.y} stroke="#cbd5e1" strokeWidth={1.5} />
                          {beat >= 2 &&
                            g.data
                              .filter((v) => v !== 6)
                              .map((v) => (
                                <line
                                  key={`d-${v}`}
                                  x1={xVal(v)}
                                  y1={g.y}
                                  x2={xVal(6)}
                                  y2={g.y}
                                  stroke={C.secant}
                                  strokeWidth={3}
                                />
                              ))}
                          {g.data.map((v, idx) => (
                            <circle
                              key={idx}
                              cx={xVal(v)}
                              cy={idx === 1 ? g.y - 6 : idx === 2 ? g.y + 6 : g.y}
                              r={6}
                              fill={g.color}
                            />
                          ))}
                        </g>
                      ) : null,
                    )}

                    {[0, 2, 4, 6, 8, 10].map((t) => (
                      <text key={`tick-${t}`} x={xVal(t)} y={286} textAnchor="middle" fontSize={12} fill={C.muted}>
                        {t}
                      </text>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const col = solved ? C.tangent : C.point;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Construye la dispersión</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Mueve los <strong>cuatro datos</strong> sobre la escala del 0 al 10 hasta que el conjunto cumpla a la
                  vez:
                </p>
                <Formula tex="\bar{x} = 5 \qquad R = 6 \qquad DM = 2" />
                <p className="nb-caption">La línea discontinua marca dónde tiene que quedar la media.</p>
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
                  aria-label="Reto: cuatro datos deslizables sobre una escala del 0 al 10"
                >
                  <Sketch
                    src={DIANA_SRC}
                    x={446}
                    y={34}
                    w={40}
                    h={40}
                    fallback={<DianaFallback x={446} y={34} r={17} />}
                  />
                  <g pointerEvents="none">
                    {[0, 2, 4, 6, 8, 10].map((t) => (
                      <g key={t}>
                        <line x1={xVal(t)} y1={44} x2={xVal(t)} y2={266} stroke="#edf2f7" strokeWidth={1.3} />
                        <text x={xVal(t)} y={290} textAnchor="middle" fontSize={12} fill={C.muted}>
                          {t}
                        </text>
                      </g>
                    ))}
                    <line
                      x1={xVal(5)}
                      y1={36}
                      x2={xVal(5)}
                      y2={266}
                      stroke={C.secant}
                      strokeDasharray="5 4"
                      strokeWidth={2}
                    />
                    <text x={xVal(5)} y={26} textAnchor="middle" fontSize={13} fill={C.secant}>
                      x̄ = 5
                    </text>
                  </g>

                  {state.values.map((val, i) => {
                    const y = LANES[i]!;
                    return (
                      <g key={i}>
                        <line
                          x1={LEFT}
                          y1={y}
                          x2={RIGHT}
                          y2={y}
                          stroke="#cbd5e1"
                          strokeWidth={1.4}
                          pointerEvents="none"
                        />
                        <line
                          x1={xVal(val)}
                          y1={y}
                          x2={xVal(5)}
                          y2={y}
                          stroke={col}
                          strokeOpacity={0.55}
                          strokeWidth={3}
                          pointerEvents="none"
                        />
                        <text
                          x={xVal(val) + 14}
                          y={y - 10}
                          fontSize={12}
                          fill={C.ink}
                          pointerEvents="none"
                        >
                          {val}
                        </text>
                        <DraggablePoint
                          x={xVal(val)}
                          y={y}
                          label={`Dato ${i + 1}`}
                          color={col}
                          step={STEP_X}
                          onMove={(mx) => {
                            const next = Math.max(0, Math.min(10, Math.round((mx - LEFT) / STEP_X)));
                            setState((s) => ({
                              values: s.values.map((w, j) => (j === i ? next : w)),
                              checked: false,
                            }));
                          }}
                        />
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

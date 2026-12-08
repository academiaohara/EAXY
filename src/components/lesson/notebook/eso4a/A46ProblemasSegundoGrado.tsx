"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve } from "../kit";
import { plainRelation } from "../format";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const MONEDAS_SRC = "/lesson/notebook/ecuaciones-2-4esoa/monedas-viaje.png";
const PELOTA_SRC = "/lesson/notebook/ecuaciones-2-4esoa/pelota-lanzamiento.png";

function MonedasViajeFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <ellipse cx={x - 7} cy={y + 7} rx={12} ry={5} fill="#fde68a" stroke={C.ink} strokeWidth={1.5} />
      <ellipse cx={x - 7} cy={y + 1} rx={12} ry={5} fill="#fcd34d" stroke={C.ink} strokeWidth={1.5} />
      <ellipse cx={x + 8} cy={y + 4} rx={12} ry={5} fill="#fde68a" stroke={C.ink} strokeWidth={1.5} />
      <ellipse cx={x + 8} cy={y - 2} rx={12} ry={5} fill="#fcd34d" stroke={C.ink} strokeWidth={1.5} />
    </g>
  );
}

function PelotaFallback({ x, y, r = 13 }: { x: number; y: number; r?: number }) {
  return (
    <g pointerEvents="none">
      <circle cx={x} cy={y} r={r} fill="#fff7ed" stroke={C.ink} strokeWidth={1.7} />
      <path d={`M${x - r * 0.7},${y - r * 0.4} Q${x},${y + r * 0.2} ${x + r * 0.7},${y - r * 0.4}`} fill="none" stroke={C.secant} strokeWidth={1.4} />
      <path d={`M${x - r * 0.6},${y + r * 0.5} Q${x},${y - r * 0.1} ${x + r * 0.6},${y + r * 0.5}`} fill="none" stroke={C.secant} strokeWidth={1.4} />
    </g>
  );
}

type State = { a: number; b: number; checked: boolean };
const INITIAL: State = { a: 4, b: 5, checked: false };

const MIN_SIDE = 1;
const MAX_SIDE = 11;

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    a: Math.round(num(s.a, INITIAL.a, MIN_SIDE, MAX_SIDE)),
    b: Math.round(num(s.b, INITIAL.b, MIN_SIDE, MAX_SIDE)),
    checked: s.checked === true,
  };
};

/**
 * Validador puro del reto geométrico de Pitágoras (2.º grado):
 * Un cateto mide 2 cm más que el otro (|b − a| = 2) y la hipotenusa mide 10 cm (a² + b² = 100)
 * ⇒ catetos 6 cm y 8 cm (descartando la solución negativa x = −8).
 */
export function checkRightTriangleProblem(a: number, b: number) {
  const diff = Math.abs(b - a);
  const hyp = Math.hypot(a, b);
  if (diff !== 2) {
    return {
      ok: false,
      message: `Tus catetos miden ${es(a)} cm y ${es(b)} cm: su diferencia es ${es(diff)} cm en lugar de 2 cm.`,
    };
  }
  if (a * a + b * b !== 100) {
    return {
      ok: false,
      message: `Un cateto ya supera al otro en 2 cm, pero la hipotenusa mide √(${es(a)}² + ${es(b)}²) ${plainRelation(hyp, 2)} cm en lugar de 10 cm.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: los catetos miden 6 cm y 8 cm (6² + 8² = 100 = 10², descartando x = −8).",
  };
}

const OX = 96;
const OY = 264;
const SCALE = 20;

export default function A46ProblemasSegundoGrado() {
  const [state, setState] = useNotebookState("n4a-46", INITIAL, validate);
  const result = state.checked ? checkRightTriangleProblem(state.a, state.b) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Dos soluciones, una respuesta",
      beats: 3,
      tutor: {
        say: ["Al plantear con x² aparecen dos raíces; comprueba en el enunciado cuál tiene sentido físico."],
        doubts: [
          {
            id: "descartar",
            label: "¿Por qué se descarta x = −12 en el triángulo?",
            message: "Porque x es la longitud de un cateto en centímetros y una longitud no puede ser negativa.",
          },
        ],
      },
    },
    {
      title: "Reparto con renuncias",
      beats: 3,
      tutor: {
        say: ["Compara lo que paga cada persona antes y después de las renuncias para escribir la ecuación."],
        doubts: [
          {
            id: "denominadores",
            label: "¿Cómo paso de fracciones a n² − 4n − 320 = 0?",
            message: "Multiplica 2 000/(n − 4) − 2 000/n = 25 por n(n − 4): 2 000n − 2 000(n − 4) = 25n(n − 4) → 8 000 = 25n² − 100n.",
          },
        ],
      },
    },
    {
      title: "Lanzamiento parabólico",
      beats: 3,
      tutor: {
        say: ["Iguala la altura h(t) a 0 y saca factor común para hallar los dos instantes en el suelo."],
        doubts: [
          {
            id: "t0",
            label: "¿Por qué salen t = 0 s y t = 4 s?",
            message: "En t = 0 s la pelota sale desde el suelo; sube y vuelve a tocar el suelo en t = 4 s.",
          },
        ],
      },
    },
    {
      title: "Reto: triángulo de hipotenusa 10 cm",
      done: solved,
      tutor: {
        say: ["Mueve A y B sobre los ejes hasta que un cateto mida 2 cm más que el otro y la hipotenusa valga 10 cm."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "x² + (x + 2)² = 100 ⇒ 2x² + 4x − 96 = 0 ⇒ x² + 2x − 48 = 0, cuya raíz positiva es x = 6.",
          },
        ],
      },
    },
  ];

  const hypNow = Math.hypot(state.a, state.b);
  const col = solved ? C.tangent : C.point;

  return (
    <Notebook
      lessonId="n4a-46"
      title="Problemas de segundo grado"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · comprobar en el contexto">Dos soluciones, una respuesta</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Un cateto de un triángulo rectángulo mide <strong>7 cm más</strong> que el otro y la hipotenusa mide <strong>13 cm</strong>:
                    </p>
                    <Formula tex="x^2 + (x + 7)^2 = 13^2 \;\Rightarrow\; x^2 + 7x - 60 = 0" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="x = \dfrac{-7 \pm \sqrt{49 + 240}}{2} = \dfrac{-7 \pm 17}{2} \;\Rightarrow\; x = 5 \text{ o } x = -12" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      <span style={{ color: INK.red }}>Se descarta x = −12</span>: una longitud no puede ser negativa. Los catetos miden 5 cm y 12 cm.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Triángulo rectángulo de catetos x y x + 7 e hipotenusa 13">
                    <polygon
                      points="120,248 336,248 120,88"
                      fill={`${beat >= 2 ? C.tangent : C.curve}16`}
                      stroke={beat >= 2 ? C.tangent : C.curve}
                      strokeWidth={2.2}
                    />
                    <path d="M120,234 H134 V248" fill="none" stroke={C.ink} strokeWidth={1.5} />
                    <text x={106} y={172} textAnchor="end" fontSize={16} fontWeight={700} fill={beat >= 2 ? C.tangent : C.curve}>
                      {beat >= 2 ? "5 cm" : "x"}
                    </text>
                    <text x={228} y={272} textAnchor="middle" fontSize={16} fontWeight={700} fill={beat >= 2 ? C.tangent : C.curve}>
                      {beat >= 2 ? "12 cm" : "x + 7"}
                    </text>
                    <text x={242} y={154} fontSize={16} fontWeight={700} fill={C.point}>
                      13 cm
                    </text>
                    {beat >= 1 && (
                      <g>
                        <rect x={274} y={42} width={166} height={54} rx={8} fill={`${INK.red}10`} stroke={INK.red} strokeWidth={1.4} />
                        <text x={357} y={66} textAnchor="middle" fontSize={13} fontWeight={700} fill={INK.red}>
                          x = −12 (no vale)
                        </text>
                        <text x={357} y={84} textAnchor="middle" fontSize={12} fill={C.muted}>
                          Longitud &gt; 0 → x = 5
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
              <PageHeading eyebrow="Explicar · precio por persona">Reparto con renuncias</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Un viaje de <strong>2 000 €</strong> se repartía entre <strong>n</strong> amigos. Al renunciar <strong>4</strong>, los demás pagan <strong>25 € más</strong> cada uno:
                    </p>
                    <Formula tex="\dfrac{2\,000}{n - 4} - \dfrac{2\,000}{n} = 25" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="n^2 - 4n - 320 = 0 \;\Rightarrow\; n = \dfrac{4 \pm 36}{2} \;\Rightarrow\; n = 20 \text{ o } n = -16" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      Eran 20 amigos (100 € cada uno); al quedar 16 pagan 2 000 / 16 = 125 € (+25 €). <span style={{ color: INK.red }}>Se descarta n = −16.</span>
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reparto de 2000 euros entre 20 y entre 16 amigos">
                    <Sketch
                      src={MONEDAS_SRC}
                      x={418}
                      y={54}
                      w={48}
                      h={42}
                      fallback={<MonedasViajeFallback x={418} y={54} />}
                    />
                    <text x={44} y={56} fontSize={14} fontWeight={600} fill={C.ink}>
                      Coste total del viaje: 2 000 €
                    </text>

                    <text x={44} y={114} fontSize={13} fontWeight={600} fill={C.curve}>
                      Inicial ({beat >= 2 ? "20 amigos" : "n amigos"})
                    </text>
                    <rect x={44} y={124} width={300} height={36} rx={6} fill={`${C.curve}20`} stroke={C.curve} strokeWidth={1.8} />
                    <text x={194} y={147} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.curve}>
                      {beat >= 2 ? "20 × 100 € = 2 000 €" : "2 000 / n € cada uno"}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <text x={44} y={196} fontSize={13} fontWeight={600} fill={C.point}>
                          Tras 4 renuncias ({beat >= 2 ? "16 amigos" : "n − 4 amigos"})
                        </text>
                        <rect x={44} y={206} width={240} height={36} rx={6} fill={`${C.point}20`} stroke={C.point} strokeWidth={1.8} />
                        <text x={164} y={229} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.point}>
                          {beat >= 2 ? "16 × 125 € = 2 000 €" : "2 000 / (n − 4) (+25 €)"}
                        </text>
                      </g>
                    )}

                    <text x={240} y={282} textAnchor="middle" fontSize={14} fontWeight={600} fill={beat >= 2 ? C.tangent : INK.red}>
                      {beat >= 2 ? "n = 20 es entera y positiva" : "El número de personas ha de ser entero positivo"}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          return (
            <>
              <PageHeading eyebrow="Explicar · interpretación de t">Lanzamiento parabólico</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      La altura de una pelota lanzada hacia arriba viene dada por <strong>h(t) = 20t − 5t²</strong> (en metros). ¿Cuándo toca el suelo?
                    </p>
                    <Formula tex="20t - 5t^2 = 0" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="5t(4 - t) = 0 \;\Rightarrow\; t = 0\text{ s} \text{ o } t = 4\text{ s}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">
                      <strong>t = 0 s</strong> es el momento del lanzamiento; vuelve al suelo en <strong>t = 4 s</strong> (y alcanza su altura máxima, 20 m, en t = 2 s).
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane
                    label="Trayectoria h(t) = 20t − 5t²"
                    xMin={-0.5}
                    xMax={5}
                    yMin={-4}
                    yMax={24}
                    xLabel="t (s)"
                    yLabel="h (m)"
                  >
                    {(plot) => (
                      <g pointerEvents="none">
                        <Curve plot={plot} f={(t) => 20 * t - 5 * t * t} color={C.curve} />
                        <Sketch
                          src={PELOTA_SRC}
                          x={plot.x(2)}
                          y={plot.y(20)}
                          w={30}
                          fallback={<PelotaFallback x={plot.x(2)} y={plot.y(20)} />}
                        />
                        {beat >= 1 && (
                          <>
                            <circle cx={plot.x(0)} cy={plot.y(0)} r={5.5} fill={C.point} />
                            <circle cx={plot.x(4)} cy={plot.y(0)} r={5.5} fill={C.tangent} />
                            <text x={plot.x(0) + 8} y={plot.y(0) - 10} fontSize={13} fontWeight={700} fill={C.point}>
                              t = 0
                            </text>
                            <text x={plot.x(4) + 6} y={plot.y(0) - 10} fontSize={13} fontWeight={700} fill={C.tangent}>
                              t = 4 s
                            </text>
                          </>
                        )}
                        {beat >= 2 && (
                          <text x={plot.x(2)} y={plot.y(20) - 20} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.curve}>
                            Máximo (2, 20)
                          </text>
                        )}
                      </g>
                    )}
                  </CartesianPlane>
                </div>
              </div>
            </>
          );
        }

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Triángulo de hipotenusa 10 cm</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  En un triángulo rectángulo, un cateto mide <strong>2 cm más</strong> que el otro y la hipotenusa mide <strong>10 cm</strong>. Arrastra los vértices <strong>A</strong> y <strong>B</strong> hasta construirlo.
                </p>
                <Formula tex="x^2 + (x + 2)^2 = 10^2" />
                <Note tone="blue">
                  Catetos: {es(state.a)} cm y {es(state.b)} cm · hipotenusa {plainRelation(hypNow, 2)} cm.
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: triángulo rectángulo de hipotenusa 10 cm con un cateto 2 cm mayor que el otro">
                  {Array.from({ length: MAX_SIDE + 1 }, (_, k) => (
                    <g key={k} pointerEvents="none">
                      <line
                        x1={OX + k * SCALE}
                        y1={OY - MAX_SIDE * SCALE}
                        x2={OX + k * SCALE}
                        y2={OY}
                        stroke="#e3e5f3"
                        strokeWidth={k % 2 === 0 ? 1.2 : 0.7}
                      />
                      <line
                        x1={OX}
                        y1={OY - k * SCALE}
                        x2={OX + MAX_SIDE * SCALE}
                        y2={OY - k * SCALE}
                        stroke="#e3e5f3"
                        strokeWidth={k % 2 === 0 ? 1.2 : 0.7}
                      />
                    </g>
                  ))}

                  <polygon
                    points={`${OX},${OY} ${OX + state.a * SCALE},${OY} ${OX},${OY - state.b * SCALE}`}
                    fill={`${col}22`}
                    stroke={col}
                    strokeWidth={2.2}
                    pointerEvents="none"
                  />
                  <path d={`M${OX},${OY - 12} H${OX + 12} V${OY}`} fill="none" stroke={C.ink} strokeWidth={1.4} pointerEvents="none" />

                  <text x={OX + (state.a * SCALE) / 2} y={OY + 22} textAnchor="middle" fontSize={13} fontWeight={600} fill={col} pointerEvents="none">
                    a = {es(state.a)} cm
                  </text>
                  <text x={OX - 14} y={OY - (state.b * SCALE) / 2 + 4} textAnchor="end" fontSize={13} fontWeight={600} fill={col} pointerEvents="none">
                    b = {es(state.b)} cm
                  </text>
                  <text
                    x={OX + (state.a * SCALE) / 2 + 12}
                    y={OY - (state.b * SCALE) / 2 - 10}
                    fontSize={13}
                    fontWeight={700}
                    fill={Math.abs(hypNow - 10) < 1e-6 ? C.tangent : C.ink}
                    pointerEvents="none"
                  >
                    h {plainRelation(hypNow, 2)} cm
                  </text>

                  <DraggablePoint
                    x={OX + state.a * SCALE}
                    y={OY}
                    label="Cateto horizontal A"
                    color={col}
                    step={SCALE}
                    onMove={(mx) =>
                      setState((s) => ({
                        ...s,
                        a: Math.max(MIN_SIDE, Math.min(MAX_SIDE, Math.round((mx - OX) / SCALE))),
                        checked: false,
                      }))
                    }
                  />
                  <DraggablePoint
                    x={OX}
                    y={OY - state.b * SCALE}
                    label="Cateto vertical B"
                    color={col}
                    step={SCALE}
                    onMove={(_, my) =>
                      setState((s) => ({
                        ...s,
                        b: Math.max(MIN_SIDE, Math.min(MAX_SIDE, Math.round((OY - my) / SCALE))),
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

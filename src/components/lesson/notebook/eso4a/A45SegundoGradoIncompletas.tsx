"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, INK, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

import { hsub } from "../svg-sub";
const fCubic = (x: number) => x * x * x - 4 * x;

type State = { r1: number; r2: number; r3: number; checked: boolean };
const INITIAL: State = { r1: -3, r2: 1, r3: 3, checked: false };

const clampHalf = (v: number) => Math.max(-3.5, Math.min(3.5, Math.round(v * 2) / 2));

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    r1: clampHalf(num(s.r1, INITIAL.r1, -3.5, 3.5)),
    r2: clampHalf(num(s.r2, INITIAL.r2, -3.5, 3.5)),
    r3: clampHalf(num(s.r3, INITIAL.r3, -3.5, 3.5)),
    checked: s.checked === true,
  };
};

/**
 * Validador puro del reto de producto igual a cero:
 *   x³ − 4x = x(x − 2)(x + 2) = 0  (tres raíces reales distintas: −2, 0 y 2).
 */
export function checkCubicProductRoots(r1: number, r2: number, r3: number) {
  const vals = [
    { name: "R₁", x: r1 },
    { name: "R₂", x: r2 },
    { name: "R₃", x: r3 },
  ];
  for (let i = 0; i < vals.length; i += 1) {
    for (let j = i + 1; j < vals.length; j += 1) {
      if (Math.abs(vals[i]!.x - vals[j]!.x) < 1e-6) {
        return {
          ok: false,
          message: `Has colocado ${vals[i]!.name} y ${vals[j]!.name} en x = ${es(vals[i]!.x)}. La ecuación x(x − 2)(x + 2) = 0 tiene tres soluciones distintas.`,
        };
      }
    }
  }
  for (const item of vals) {
    const y = fCubic(item.x);
    if (Math.abs(y) > 1e-6) {
      return {
        ok: false,
        message: `En ${item.name} (x = ${es(item.x)}), x³ − 4x vale ${es(y)} en lugar de 0. Arrastra ${item.name} hasta un corte con el eje X.`,
      };
    }
  }
  return {
    ok: true,
    message: "Conseguido: x³ − 4x = x(x − 2)(x + 2) = 0 se anula en los tres factores: x = −2, x = 0 y x = 2.",
  };
}

export default function A45SegundoGradoIncompletas() {
  const [state, setState] = useNotebookState("n4a-45", INITIAL, validate);
  const result = state.checked ? checkCubicProductRoots(state.r1, state.r2, state.r3) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Sin término en x: ax² + c = 0",
      beats: 3,
      tutor: {
        say: ["Despeja x² y extrae la raíz cuadrada con ±; si x² resulta negativo, no hay solución real."],
        doubts: [
          {
            id: "negativo",
            label: "¿Por qué 5x² + 45 = 0 no tiene solución?",
            message: "Porque lleva a x² = −9, y el cuadrado de ningún número real puede ser negativo.",
          },
        ],
      },
    },
    {
      title: "Sin término independiente: ax² + bx = 0",
      beats: 3,
      tutor: {
        say: ["Saca x factor común: x(ax + b) = 0. Una solución siempre es x = 0."],
        doubts: [
          {
            id: "dividir",
            label: "¿Puedo dividir 2x² = 8x entre x?",
            message: "No: si x = 0 estarías dividiendo entre 0 y perderías la solución x = 0.",
          },
        ],
      },
    },
    {
      title: "Producto igual a cero",
      beats: 3,
      tutor: {
        say: ["A · B = 0 equivale a A = 0 o B = 0, pero solo funciona cuando el segundo miembro es 0."],
        doubts: [
          {
            id: "no-cero",
            label: "¿Por qué en x(x − 3) = 10 no igualo a 10?",
            message: "Porque hay infinitas parejas cuyo producto es 10 (como 2 · 5 o 4 · 2,5). Primero deja un 0 a la derecha.",
          },
        ],
      },
    },
    {
      title: "Reto: raíces de x³ − 4x = 0",
      done: solved,
      tutor: {
        say: ["Factoriza x³ − 4x sacando factor común y arrastra R₁, R₂ y R₃ a sus tres cortes con el eje X."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "x³ − 4x = x(x² − 4) = x(x − 2)(x + 2). Cada factor se anula en una raíz.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-45"
      title="Incompletas y producto cero"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar; falta el término en x">Sin término en x: ax² + c = 0</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Si falta el término en <strong>x</strong>, no hace falta la fórmula general: despeja <strong>x²</strong> y extrae la raíz con doble signo:
                    </p>
                    <Formula tex="ax^2 + c = 0 \;\Rightarrow\; x^2 = -\dfrac{c}{a} \;\Rightarrow\; x = \pm\sqrt{-\dfrac{c}{a}}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="3x^2 - 147 = 0 \;\Rightarrow\; x^2 = 49 \;\Rightarrow\; x = \pm 7" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      <span style={{ color: INK.red }}>{"5x² + 45 = 0 ⇒ x² = −9"}</span>: no tiene solución real porque ningún cuadrado real es negativo.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Parábolas simétricas ax² + c" xMin={-4} xMax={4} yMin={-6} yMax={8}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Curve plot={plot} f={(x) => x * x - 4} color={C.curve} />
                        <circle cx={plot.x(-2)} cy={plot.y(0)} r={5.5} fill={C.tangent} />
                        <circle cx={plot.x(2)} cy={plot.y(0)} r={5.5} fill={C.tangent} />
                        <text x={plot.x(-2) - 8} y={plot.y(0) - 10} textAnchor="end" fontSize={13} fontWeight={700} fill={C.tangent}>
                          −2
                        </text>
                        <text x={plot.x(2) + 8} y={plot.y(0) - 10} fontSize={13} fontWeight={700} fill={C.tangent}>
                          +2
                        </text>
                        {beat >= 2 && (
                          <>
                            <Curve plot={plot} f={(x) => x * x + 3} color={INK.red} dashed />
                            <text x={plot.x(0)} y={plot.y(4.4)} textAnchor="middle" fontSize={13} fontWeight={600} fill={INK.red}>
                              {hsub("Sin cortes reales (x² < 0)")}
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

        if (page === 1) {
          return (
            <>
              <PageHeading eyebrow="Explicar; falta el término independiente">Sin término independiente: ax² + bx = 0</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Si falta el término independiente, saca <strong>x factor común</strong> e iguala cada factor a cero:
                    </p>
                    <Formula tex="ax^2 + bx = 0 \;\Rightarrow\; x(ax + b) = 0 \;\Rightarrow\; x_1 = 0,\quad x_2 = -\dfrac{b}{a}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="2x^2 - 8x = 0 \;\Rightarrow\; 2x(x - 4) = 0 \;\Rightarrow\; x = 0 \text{ o } x = 4" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      <span style={{ color: INK.red }}>Nunca dividas entre x</span> para pasar de 2x² = 8x a 2x = 8: perderías la solución x = 0.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Parábola y = 2x² − 8x pasando por el origen" xMin={-1} xMax={5} yMin={-9} yMax={5}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Curve plot={plot} f={(x) => 2 * x * x - 8 * x} color={C.curve} />
                        <circle cx={plot.x(0)} cy={plot.y(0)} r={6} fill={C.tangent} />
                        <text x={plot.x(0) + 8} y={plot.y(0) - 10} fontSize={13} fontWeight={700} fill={C.tangent}>
                          {hsub("x₁ = 0")}
                        </text>
                        {beat >= 1 && (
                          <>
                            <circle cx={plot.x(4)} cy={plot.y(0)} r={6} fill={C.point} />
                            <text x={plot.x(4) - 8} y={plot.y(0) - 10} textAnchor="end" fontSize={13} fontWeight={700} fill={C.point}>
                              {hsub("x₂ = 4")}
                            </text>
                          </>
                        )}
                        {beat >= 2 && (
                          <text x={plot.x(2)} y={plot.y(-8) - 12} textAnchor="middle" fontSize={12} fontWeight={600} fill={INK.red}>
                            {hsub("Toda ax² + bx = 0 pasa por (0, 0)")}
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

        if (page === 2) {
          return (
            <>
              <PageHeading eyebrow="Explicar; factorización">Producto igual a cero</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      La propiedad del <strong>producto cero</strong> funciona con cualquier número de factores:
                    </p>
                    <Formula tex="A \cdot B = 0 \;\Longleftrightarrow\; A = 0 \text{ o } B = 0" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="(x - 3)(x + 5)(x - 1) = 0 \;\Rightarrow\; x = 3,\; -5,\; 1" />
                    <p>En polinomios de grado 3 sin término independiente:</p>
                    <Formula tex="x^3 - 4x = x(x - 2)(x + 2) = 0 \;\Rightarrow\; x = 0,\; 2,\; -2" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      <span style={{ color: INK.red }}>¡Solo vale con el 0!</span> Para resolver x(x − 3) = 10, pasa primero todo a un miembro: x² − 3x − 10 = (x − 5)(x + 2) = 0 → x = 5 o −2.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Descomposición en factores igualados a cero">
                    <text x={240} y={36} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.ink}>
                      Cada factor igualado a 0 aporta una raíz
                    </text>

                    {[
                      { factor: "x − 3", root: "x = 3", col: C.curve, x: 42 },
                      { factor: "x + 5", root: "x = −5", col: C.point, x: 182 },
                      { factor: "x − 1", root: "x = 1", col: C.tangent, x: 322 },
                    ].map((item, idx) => (
                      <g key={item.factor}>
                        <rect x={item.x} y={56} width={116} height={44} rx={8} fill={`${item.col}18`} stroke={item.col} strokeWidth={1.8} />
                        <text x={item.x + 58} y={84} textAnchor="middle" fontSize={16} fontWeight={700} fill={item.col}>
                          ({item.factor})
                        </text>
                        {idx < 2 && (
                          <text x={item.x + 128} y={84} textAnchor="middle" fontSize={18} fontWeight={700} fill={C.ink}>
                            ·
                          </text>
                        )}
                        {beat >= 1 && (
                          <>
                            <path d={`M${item.x + 58},106 V132`} stroke={item.col} strokeWidth={1.6} />
                            <rect x={item.x + 10} y={136} width={96} height={34} rx={7} fill="#fff" stroke={item.col} strokeWidth={1.5} />
                            <text x={item.x + 58} y={158} textAnchor="middle" fontSize={14} fontWeight={700} fill={item.col}>
                              {item.root}
                            </text>
                          </>
                        )}
                      </g>
                    ))}

                    {beat >= 2 && (
                      <g>
                        <rect x={42} y={204} width={396} height={82} rx={10} fill={`${INK.red}10`} stroke={INK.red} strokeWidth={1.6} />
                        <text x={240} y={230} textAnchor="middle" fontSize={14} fontWeight={700} fill={INK.red}>
                          Error típico: x(x − 3) = 10 ⇏ x = 10 o x − 3 = 10
                        </text>
                        <text x={240} y={258} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.tangent}>
                          {hsub("Correcto: x² − 3x − 10 = (x − 5)(x + 2) = 0 → x = 5, −2")}
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const y1 = fCubic(state.r1);
        const y2 = fCubic(state.r2);
        const y3 = fCubic(state.r3);
        const cols = [
          solved ? C.tangent : C.point,
          solved ? C.tangent : C.curve,
          solved ? C.tangent : C.secant,
        ];

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Raíces de x³ − 4x = 0</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Factoriza <strong>x³ − 4x = 0</strong> aplicando el producto cero y arrastra <strong>R₁</strong>, <strong>R₂</strong> y <strong>R₃</strong> sobre el eje <strong>X</strong> hasta sus tres raíces.
                </p>
                <Formula tex="x^3 - 4x = 0" />
                <Note tone="blue">
                  R₁ ({es(state.r1)}) → {es(y1)} · R₂ ({es(state.r2)}) → {es(y2)} · R₃ ({es(state.r3)}) → {es(y3)}.
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane
                  label="Reto: situar R1, R2 y R3 en las raíces de x³ − 4x = 0"
                  xMin={-4}
                  xMax={4}
                  yMin={-5}
                  yMax={5}
                >
                  {(plot) => (
                    <>
                      <g pointerEvents="none">
                        <Curve plot={plot} f={fCubic} color={C.curve} />
                        {[
                          { name: "R₁", rx: state.r1, ry: y1, col: cols[0]!, dy: -16 },
                          { name: "R₂", rx: state.r2, ry: y2, col: cols[1]!, dy: 24 },
                          { name: "R₃", rx: state.r3, ry: y3, col: cols[2]!, dy: -16 },
                        ].map((m) => (
                          <g key={m.name}>
                            <line
                              x1={plot.x(m.rx)}
                              y1={plot.y(0)}
                              x2={plot.x(m.rx)}
                              y2={plot.y(Math.max(-4.8, Math.min(4.8, m.ry)))}
                              stroke={m.col}
                              strokeWidth={1.8}
                              strokeDasharray="4 3"
                            />
                            <text
                              x={plot.x(m.rx)}
                              y={plot.y(0) + m.dy}
                              textAnchor="middle"
                              fontSize={13}
                              fontWeight={600}
                              fill={m.col}
                            >
                              {m.name} ({es(m.rx)})
                            </text>
                          </g>
                        ))}
                      </g>
                      <DraggablePoint
                        x={plot.x(state.r1)}
                        y={plot.y(0)}
                        label="Raíz R1"
                        color={cols[0]}
                        step={Math.abs(plot.x(0.5) - plot.x(0))}
                        onMove={(mx) => setState((s) => ({ ...s, r1: clampHalf(plot.unx(mx)), checked: false }))}
                      />
                      <DraggablePoint
                        x={plot.x(state.r2)}
                        y={plot.y(0)}
                        label="Raíz R2"
                        color={cols[1]}
                        step={Math.abs(plot.x(0.5) - plot.x(0))}
                        onMove={(mx) => setState((s) => ({ ...s, r2: clampHalf(plot.unx(mx)), checked: false }))}
                      />
                      <DraggablePoint
                        x={plot.x(state.r3)}
                        y={plot.y(0)}
                        label="Raíz R3"
                        color={cols[2]}
                        step={Math.abs(plot.x(0.5) - plot.x(0))}
                        onMove={(mx) => setState((s) => ({ ...s, r3: clampHalf(plot.unx(mx)), checked: false }))}
                      />
                    </>
                  )}
                </CartesianPlane>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

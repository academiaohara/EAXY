"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";
import { Dot } from "../naturales-1eso/geo";

import { hsub } from "../svg-sub";
const r2 = (v: number) => Math.round(v * 100) / 100;

function sectorStrip(x: number, y: number, rr: number, deg: number, up: boolean) {
  const half = (deg * Math.PI) / 360;
  const dx = r2(rr * Math.sin(half));
  const dy = r2(rr * Math.cos(half));
  const s = up ? 1 : -1;
  return `M${x},${y} L${r2(x - dx)},${r2(y + s * dy)} A${rr},${rr} 0 0 ${up ? 0 : 1} ${r2(x + dx)},${r2(y + s * dy)} Z`;
}

type State = { r: number; ratio: number; checked: boolean };
const INITIAL: State = { r: 4, ratio: 2, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    r: Math.round(num(s.r, INITIAL.r, 1, 8)),
    ratio: Math.round(num(s.ratio, INITIAL.ratio, 1, 6)),
    checked: s.checked === true,
  };
};

/**
 * Reto 3.º ESO: a partir de un círculo fijo de r₁ = 3 cm (L₁ = 6π cm, A₁ = 9π cm²),
 * ajustar r₂ para duplicar la longitud (L₂ = 12π cm → r₂ = 6 cm) y marcar cuántas veces
 * cabe el área (ratio = 4, ya que 2² = 4 → 36π cm²).
 */
export function checkCircleScale(r: number, ratio: number) {
  if (r !== 6) {
    return {
      ok: false,
      message: `Con radio r₂ = ${es(r)} cm, la longitud es 2π · ${es(r)} = ${es(2 * r)}π cm. Para duplicar L₁ = 6π cm necesitas 12π cm (r₂ = 6 cm).`,
    };
  }
  if (ratio !== 4) {
    return {
      ok: false,
      message: `La longitud ya es el doble (12π cm con r₂ = 6 cm), pero al duplicar el radio el área no se multiplica por ${es(ratio)}: 36π es 4 veces 9π (2² = 4).`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: r₂ = 6 cm duplica la longitud (12π cm) y cuadruplica el área (36π = 4 · 9π cm²).",
  };
}

const CX1 = 104;
const CX2 = 310;
const CY_RING = 132;
const U = 16;

const BAR_LEFT = 88;
const BAR_RIGHT = 408;
const BAR_Y = 278;
const xRatio = (k: number) => BAR_LEFT + ((k - 1) / 5) * (BAR_RIGHT - BAR_LEFT);

export default function T55CirculoLongitudArea() {
  const [state, setState] = useNotebookState("n3e-55", INITIAL, validate);
  const result = state.checked ? checkCircleScale(state.r, state.ratio) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Longitud de la circunferencia",
      beats: 3,
      tutor: {
        say: ["Al desenrollar una circunferencia, su longitud es siempre π veces su diámetro."],
        doubts: [
          {
            id: "diametro-radio",
            label: "¿Cómo paso de diámetro a radio?",
            message: "Como d = 2r, da igual usar L = π · d que L = 2πr.",
          },
        ],
      },
    },
    {
      title: "Área del círculo",
      beats: 3,
      tutor: {
        say: ["Si partimos el círculo en sectores muy finos y los alternamos, se forma casi un paralelogramo de base πr y altura r."],
        doubts: [
          {
            id: "poligono",
            label: "¿Por qué coincide con el polígono regular?",
            message: "Con perímetro P = 2πr y apotema ap = r, A = (2πr · r) / 2 = πr².",
          },
        ],
      },
    },
    {
      title: "Diámetro frente a radio y escala",
      beats: 3,
      tutor: {
        say: ["El área depende del cuadrado del radio: usar el diámetro por descuido multiplica el resultado por 4."],
        doubts: [
          {
            id: "duplicar",
            label: "¿Si el radio se duplica, el área se duplica?",
            message: "No: la longitud se multiplica por 2, pero el área se multiplica por 2² = 4.",
          },
        ],
      },
    },
    {
      title: "Reto: doble longitud, área cuádruple",
      done: solved,
      tutor: {
        say: ["Ajusta el radio del círculo grande para duplicar la longitud de r₁ = 3 cm y marca cuántas veces cabe su área."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Duplicar la longitud L = 2πr exige duplicar r. Y si r se multiplica por 2, r² se multiplica por 4.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-55"
      title="Longitud de la circunferencia y área del círculo"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const diam = 84;
          const rolled = beat >= 1 ? diam * Math.PI : 0;
          return (
            <>
              <PageHeading eyebrow="Explicar; la razón constante π">Longitud de la circunferencia</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      El cociente entre la longitud de cualquier circunferencia y su diámetro d es siempre el número{" "}
                      <strong>π ≈ 3,1416</strong>:
                    </p>
                    <Formula tex="L = \pi \cdot d = 2\pi r" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Al desplegar el borde, mide algo más de 3 diámetros (3,14 · d).</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Para una circunferencia de radio r = 5 cm (d = 10 cm):</p>
                    <Formula tex="L = 2\pi \cdot 5 = 10\pi \approx 31{,}42\text{ cm}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Circunferencia desenrollada igual a pi diámetros">
                    {/* Regla inferior en múltiplos de d */}
                    <line x1={76} y1={226} x2={410} y2={226} stroke={C.ink} strokeWidth={1.6} />
                    {[0, 1, 2, 3].map((k) => (
                      <g key={k}>
                        <line x1={76 + k * diam} y1={218} x2={76 + k * diam} y2={234} stroke={C.muted} strokeWidth={1.6} />
                        <text x={76 + k * diam} y={254} textAnchor="middle" fontSize={13} fill={C.muted}>
                          {k === 0 ? "0" : `${k}d`}
                        </text>
                      </g>
                    ))}
                    <line
                      x1={76}
                      y1={226}
                      x2={76 + (beat >= 1 ? rolled : 18)}
                      y2={226}
                      stroke={C.tangent}
                      strokeWidth={4}
                      strokeLinecap="round"
                    />
                    {/* Circunferencia */}
                    <circle
                      cx={76 + (beat >= 1 ? rolled : 0)}
                      cy={226 - diam / 2}
                      r={diam / 2}
                      fill={`${C.curve}16`}
                      stroke={C.curve}
                      strokeWidth={2.4}
                      style={{ transition: "cx 0.8s ease" }}
                    />
                    <line
                      x1={76 + (beat >= 1 ? rolled : 0) - diam / 2}
                      y1={226 - diam / 2}
                      x2={76 + (beat >= 1 ? rolled : 0) + diam / 2}
                      y2={226 - diam / 2}
                      stroke={C.point}
                      strokeWidth={2}
                      strokeDasharray="4 3"
                    />
                    <text
                      x={76 + (beat >= 1 ? rolled : 0)}
                      y={226 - diam / 2 - 8}
                      textAnchor="middle"
                      fontSize={13}
                      fill={C.point}
                    >
                      d
                    </text>
                    {beat >= 1 && (
                      <text x={76 + rolled} y={254} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.tangent}>
                        πd
                      </text>
                    )}
                    {beat >= 2 && (
                      <text x={240} y={70} textAnchor="middle" fontSize={15} fill={C.curve}>
                        r = 5 cm → L = 10π ≈ 31,42 cm
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          const nSec = 12;
          const deg = 360 / nSec;
          const R = 64;
          const stepX = 16;
          return (
            <>
              <PageHeading eyebrow="Explicar; polígono límite de radio r">Área del círculo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Si partimos el círculo en muchos sectores iguales y los alternamos en fila, forman casi un paralelogramo de base{" "}
                      <strong>πr</strong> y altura <strong>r</strong>.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Como un polígono regular límite de perímetro P = 2πr y apotema r:</p>
                    <Formula tex="A = \dfrac{2\pi r \cdot r}{2} = \pi r^2" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Para un círculo de radio r = 5 cm:</p>
                    <Formula tex="A = \pi \cdot 5^2 = 25\pi \approx 78{,}54\text{ cm}^2" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Sectores del círculo alternados en paralelogramo de base pi r y altura r">
                    {/* Círculo izquierdo dividido */}
                    <circle cx={106} cy={145} r={R} fill={`${C.curve}16`} stroke={C.curve} strokeWidth={2} />
                    {Array.from({ length: nSec }, (_, i) => {
                      const a = (i * 2 * Math.PI) / nSec;
                      return (
                        <line
                          key={i}
                          x1={106}
                          y1={145}
                          x2={r2(106 + R * Math.cos(a))}
                          y2={r2(145 + R * Math.sin(a))}
                          stroke={C.curve}
                          strokeWidth={1}
                        />
                      );
                    })}
                    <text x={106} y={232} textAnchor="middle" fontSize={14} fill={C.ink}>
                      r
                    </text>

                    {/* Sectores alternados a la derecha */}
                    {beat >= 1 && (
                      <g>
                        {Array.from({ length: nSec }, (_, i) => {
                          const up = i % 2 === 0;
                          const sx = 236 + i * stepX;
                          const sy = up ? 112 : 176;
                          return (
                            <path
                              key={i}
                              d={sectorStrip(sx, sy, R, deg, up)}
                              fill={up ? `${C.curve}30` : `${C.tangent}30`}
                              stroke={up ? C.curve : C.tangent}
                              strokeWidth={1.2}
                            />
                          );
                        })}
                        <text x={324} y={208} textAnchor="middle" fontSize={14} fill={C.tangent}>
                          base ≈ πr
                        </text>
                        <text x={432} y={148} fontSize={14} fill={C.point}>
                          r
                        </text>
                      </g>
                    )}
                    {beat >= 2 && (
                      <text x={240} y={282} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.tangent}>
                        {hsub("A = π · 5² = 25π ≈ 78,54 cm²")}
                      </text>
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
              <PageHeading eyebrow="Explicar; cuidado con d y con k²">Diámetro y escala cuadrática</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Si te dan el <strong>diámetro</strong> (por ejemplo d = 12 cm), divide primero entre 2: r = 6 cm, así A = π · 6² = 36π cm².
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Note tone="red">
                      Error frecuente: sustituir d en lugar de r en πr² multiplica el área por 4 (π · 12² = 144π).
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>En general, si el radio se multiplica por k, la longitud se multiplica por k y el área por k²:</p>
                    <Formula tex="r \mapsto 2r \;\Rightarrow\; L \mapsto 2L,\quad A \mapsto 4A" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comparación de círculo de radio r y radio 2r">
                    {/* Círculo radio r */}
                    <circle cx={116} cy={146} r={38} fill={`${C.curve}26`} stroke={C.curve} strokeWidth={2.2} />
                    <line x1={116} y1={146} x2={154} y2={146} stroke={C.curve} strokeWidth={2} />
                    <text x={135} y={138} textAnchor="middle" fontSize={13} fill={C.curve}>
                      r
                    </text>
                    <text x={116} y={214} textAnchor="middle" fontSize={14} fill={C.curve}>
                      {hsub("L₁ · A₁")}
                    </text>

                    {/* Círculo radio 2r */}
                    <circle cx={326} cy={146} r={76} fill={`${C.tangent}1e`} stroke={C.tangent} strokeWidth={2.2} />
                    <line x1={326} y1={146} x2={402} y2={146} stroke={C.tangent} strokeWidth={2} />
                    <text x={364} y={138} textAnchor="middle" fontSize={13} fill={C.tangent}>
                      2r
                    </text>
                    <text x={326} y={248} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.tangent}>
                      {hsub("2 · L₁ y 4 · A₁")}
                    </text>
                    {beat >= 1 && (
                      <text x={240} y={42} textAnchor="middle" fontSize={13} fill={INK.red}>
                        Con d = 2r en vez de r sale 4 veces el área
                      </text>
                    )}
                    {beat >= 2 && (
                      <>
                        <circle cx={326} cy={146} r={38} fill="none" stroke={C.curve} strokeWidth={1.6} strokeDasharray="5 4" />
                        <text x={326} y={282} textAnchor="middle" fontSize={14} fill={C.point}>
                          El borde se duplica (×2), la superficie se cuadruplica (×4)
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const { r, ratio } = state;
        const rPx = r * U;
        const color = solved ? C.tangent : C.point;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Doble longitud y razón de áreas</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  El círculo izquierdo tiene radio fijo <strong>r₁ = 3 cm</strong> (L₁ = 6π cm, A₁ = 9π cm²). Arrastra el borde del segundo círculo para que su{" "}
                  <strong>longitud sea el doble (12π cm)</strong> y señala en la barra cuántas veces cabe su área.
                </p>
                <Note tone="blue">
                  Actual: r₂ = {es(r)} cm (diámetro {es(2 * r)} cm) · razón marcada = {es(ratio)}×
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg
                  className="nb-graph"
                  viewBox="0 0 480 320"
                  role="group"
                  aria-label="Reto: ajustar el radio r₂ para duplicar longitud y marcar la razón de áreas"
                >
                  <g pointerEvents="none">
                    {/* Círculo fijo r1 = 3 */}
                    <circle cx={CX1} cy={CY_RING} r={3 * U} fill={`${C.curve}22`} stroke={C.curve} strokeWidth={2.2} />
                    <line x1={CX1} y1={CY_RING} x2={CX1 + 3 * U} y2={CY_RING} stroke={C.curve} strokeWidth={2} />
                    <Dot x={CX1} y={CY_RING} color={C.curve} />
                    <text x={CX1} y={34} textAnchor="middle" fontSize={13} fill={C.curve}>
                      {hsub("r₁ = 3 cm")}
                    </text>
                    <text x={CX1} y={206} textAnchor="middle" fontSize={12} fill={C.muted}>
                      {hsub("L₁ = 6π · A₁ = 9π")}
                    </text>

                    {/* Círculo ajustable r2 */}
                    <circle cx={CX2} cy={CY_RING} r={rPx} fill={`${color}20`} stroke={color} strokeWidth={2.4} />
                    <line x1={CX2} y1={CY_RING} x2={CX2 + rPx} y2={CY_RING} stroke={color} strokeWidth={2} />
                    <Dot x={CX2} y={CY_RING} color={color} />
                    <text x={CX2 + rPx / 2} y={CY_RING - 10} textAnchor="middle" fontSize={13} fontWeight={600} fill={color}>
                      {hsub("r₂ = ")}{es(r)} cm
                    </text>

                    {/* Barra inferior de razón de áreas (1× .. 6×) */}
                    <text x={BAR_LEFT} y={BAR_Y - 18} fontSize={13} fill={C.ink}>
                      {hsub("¿Cuántas veces es mayor A₂ que A₁?")}
                    </text>
                    <line x1={BAR_LEFT} y1={BAR_Y} x2={BAR_RIGHT} y2={BAR_Y} stroke={C.muted} strokeWidth={2} />
                    {[1, 2, 3, 4, 5, 6].map((k) => (
                      <g key={k}>
                        <line x1={xRatio(k)} y1={BAR_Y - 6} x2={xRatio(k)} y2={BAR_Y + 6} stroke={C.muted} strokeWidth={1.6} />
                        <text x={xRatio(k)} y={BAR_Y + 24} textAnchor="middle" fontSize={13} fill={k === ratio ? color : C.muted}>
                          {k}×
                        </text>
                      </g>
                    ))}
                  </g>

                  <DraggablePoint
                    x={CX2 + rPx}
                    y={CY_RING}
                    label="Radio del segundo círculo"
                    color={color}
                    step={U}
                    onMove={(mx) =>
                      setState((s) => ({
                        ...s,
                        r: Math.max(1, Math.min(8, Math.round((mx - CX2) / U))),
                        checked: false,
                      }))
                    }
                  />
                  <DraggablePoint
                    x={xRatio(ratio)}
                    y={BAR_Y}
                    label="Razón de áreas"
                    color={color}
                    step={(BAR_RIGHT - BAR_LEFT) / 5}
                    onMove={(mx) =>
                      setState((s) => ({
                        ...s,
                        ratio: Math.max(1, Math.min(6, Math.round(1 + ((mx - BAR_LEFT) / (BAR_RIGHT - BAR_LEFT)) * 5))),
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

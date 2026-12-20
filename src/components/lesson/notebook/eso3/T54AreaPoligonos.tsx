"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { plainRelation } from "../format";
import { es, Feedback, num } from "../derivadas-1bach/shared";
import { board, Dot, GridLines, regular } from "../naturales-1eso/geo";

import { hsub } from "../svg-sub";
const U = 30;
const OX = 60;
const OY = 290;
const { px, py, uny } = board(U, OX, OY);

type State = { yc: number; yd: number; checked: boolean };
const INITIAL: State = { yc: 4, yd: 6, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const yc = Math.round(num(s.yc, INITIAL.yc, 2, 5));
  const yd = Math.round(num(s.yd, INITIAL.yd, yc + 1, 8));
  return { yc, yd, checked: s.checked === true };
};

/**
 * Reto 3.º ESO: pentágono simétrico compuesto por un rectángulo de base 6 u y altura yc − 1
 * más un tejado triangular isósceles de altura yd − yc.
 * Se pide tejado ED = DC = 5 u y área total 24 u². Solución única: yc = 3, yd = 7.
 */
export function checkPentagon3(yc: number, yd: number) {
  const hRect = yc - 1;
  const hTri = yd - yc;
  const aRect = 6 * hRect;
  const aTri = 3 * hTri;
  const total = aRect + aTri;
  const roof2 = 9 + hTri * hTri;
  const roof = Math.sqrt(roof2);

  if (roof2 !== 25) {
    return {
      ok: false,
      message: `El área total es ${es(total)} u² (${es(aRect)} + ${es(aTri)}), pero cada lado del tejado mide √(3² + ${es(hTri)}²) = √(${es(roof2)}) ${plainRelation(roof, 2)} u (debe medir 5 u).`,
    };
  }
  if (total !== 24) {
    return {
      ok: false,
      message: `Los lados del tejado ya miden 5 u (triángulo de área 12 u²), pero el rectángulo mide ${es(aRect)} u² y el total es ${es(total)} u² en lugar de 24 u².`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: tejado de lados √(3² + 4²) = 5 u (área 12 u²) sobre un rectángulo 6 × 2 = 12 u², sumando 24 u².",
  };
}

const PENT_IRREG: [number, number][] = [
  [84, 240],
  [272, 264],
  [404, 160],
  [292, 62],
  [124, 96],
];

export default function T54AreaPoligonos() {
  const [state, setState] = useNotebookState("n3e-54", INITIAL, validate);
  const result = state.checked ? checkPentagon3(state.yc, state.yd) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Polígonos irregulares y descomposición",
      beats: 3,
      tutor: {
        say: ["Cualquier polígono irregular se parte en triángulos o en figuras conocidas cuyas áreas se suman."],
        doubts: [
          {
            id: "diagonales",
            label: "¿Cuántos triángulos salen desde un vértice?",
            message: "Desde un vértice de un polígono de n lados salen n − 3 diagonales que lo dividen en n − 2 triángulos.",
          },
        ],
      },
    },
    {
      title: "Polígono regular: perímetro por apotema",
      beats: 3,
      tutor: {
        say: ["Un polígono regular de n lados se divide desde el centro en n triángulos iguales de altura la apotema."],
        doubts: [
          {
            id: "hexagono",
            label: "¿Por qué en el hexágono el radio es igual al lado?",
            message: "El ángulo central es 360° / 6 = 60°, así que los 6 triángulos centrales son equiláteros.",
          },
        ],
      },
    },
    {
      title: "Pentágono y polígonos compuestos",
      beats: 3,
      tutor: {
        say: ["En el pentágono regular la apotema vale aproximadamente 0,6882 · l; en figuras compuestas sumamos o restamos piezas."],
        doubts: [
          {
            id: "compuestas",
            label: "¿Cómo abordo una figura en L o una fachada?",
            message: "Trázala en cuadrícula o busca líneas horizontales y verticales que la partan en rectángulos, trapecios y triángulos.",
          },
        ],
      },
    },
    {
      title: "Reto: polígono compuesto de 24 u²",
      done: solved,
      tutor: {
        say: ["Ajusta las alturas de la pared (C) y de la cumbre (D) hasta que el tejado mida 5 u de lado y el área total sea 24 u²."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "La mitad del ancho de la base mide 3 u. Para que cada faldón del tejado mida 5 u, la altura del triángulo debe ser 4 u.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-54"
      title="Área de los polígonos"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar; triangular o partir en piezas">Polígonos irregulares</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Un polígono cualquiera de n lados se puede descomponer trazando diagonales desde un vértice en{" "}
                      <strong>n − 2 triángulos</strong>.
                    </p>
                    <Formula tex="A = A_1 + A_2 + A_3" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En este pentágono (n = 5) se obtienen 5 − 2 = 3 triángulos.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      Desde un vértice salen n − 2 triángulos (no n: los n triángulos salen solo al partir desde el centro de un polígono regular).
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Descomposición de un pentágono irregular en tres triángulos">
                    <polygon
                      points={PENT_IRREG.map((p) => p.join(",")).join(" ")}
                      fill={`${C.curve}18`}
                      stroke={C.ink}
                      strokeWidth={2.2}
                    />
                    {beat >= 1 && (
                      <g>
                        <line x1={84} y1={240} x2={404} y2={160} stroke={C.point} strokeWidth={2} strokeDasharray="5 4" />
                        <line x1={84} y1={240} x2={292} y2={62} stroke={C.point} strokeWidth={2} strokeDasharray="5 4" />
                        <text x={256} y={222} fontSize={15} fontWeight={600} fill={C.curve}>
                          {hsub("A₁")}
                        </text>
                        <text x={242} y={148} fontSize={15} fontWeight={600} fill={C.point}>
                          {hsub("A₂")}
                        </text>
                        <text x={156} y={120} fontSize={15} fontWeight={600} fill={C.tangent}>
                          {hsub("A₃")}
                        </text>
                      </g>
                    )}
                    {beat >= 2 && (
                      <text x={240} y={298} textAnchor="middle" fontSize={14} fill={C.tangent}>
                        n = 5 lados → 5 − 2 = 3 triángulos
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          const hex = regular(6, 220, 155, 108);
          const midX = (hex[0]![0] + hex[1]![0]) / 2;
          const midY = (hex[0]![1] + hex[1]![1]) / 2;
          return (
            <>
              <PageHeading eyebrow="Explicar; n triángulos iguales">Polígono regular</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Un polígono regular de n lados se descompone desde el centro en <strong>n triángulos iguales</strong> de base el lado l y altura la{" "}
                      <strong>apotema</strong> ap:
                    </p>
                    <Formula tex="A = n \cdot \dfrac{l \cdot ap}{2} = \dfrac{P \cdot ap}{2}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En un hexágono regular de lado 10 cm, cada triángulo central es equilátero (radio = 10 cm).</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Con Pitágoras hallamos la apotema y el área:</p>
                    <Formula tex="ap = \sqrt{10^2 - 5^2} \approx 8{,}66\text{ cm} \;\Rightarrow\; A \approx \dfrac{60 \cdot 8{,}66}{2} = 259{,}8\text{ cm}^2" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Hexágono regular dividido en seis triángulos y su apotema">
                    <polygon
                      points={hex.map((p) => p.join(",")).join(" ")}
                      fill={`${C.curve}16`}
                      stroke={C.ink}
                      strokeWidth={2.2}
                    />
                    {hex.map((p, i) => (
                      <line key={i} x1={220} y1={155} x2={p[0]} y2={p[1]} stroke={C.muted} strokeWidth={1.3} strokeDasharray="4 4" />
                    ))}
                    {beat >= 1 && (
                      <polygon
                        points={`220,155 ${hex[0]![0]},${hex[0]![1]} ${hex[1]![0]},${hex[1]![1]}`}
                        fill={`${C.secant}2e`}
                        stroke={C.secant}
                        strokeWidth={2.2}
                      />
                    )}
                    <line x1={220} y1={155} x2={midX} y2={midY} stroke={C.tangent} strokeWidth={2.6} />
                    <circle cx={220} cy={155} r={4} fill={C.ink} />
                    <text x={232} y={208} fontSize={14} fontWeight={600} fill={C.tangent}>
                      ap
                    </text>
                    <text x={220} y={276} textAnchor="middle" fontSize={14} fill={C.ink}>
                      l = 10 cm
                    </text>
                    {beat >= 2 && (
                      <text x={392} y={160} textAnchor="middle" fontSize={14} fill={C.tangent}>
                        ap ≈ 8,66 cm
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          const pent = regular(5, 130, 155, 86);
          const midX = (pent[2]![0] + pent[3]![0]) / 2;
          const midY = (pent[2]![1] + pent[3]![1]) / 2;
          return (
            <>
              <PageHeading eyebrow="Explicar; pentágono y figuras compuestas">Pentágono y compuestos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En el pentágono regular el triángulo central no es equilátero; se usa:</p>
                    <Formula tex="ap \approx 0{,}6882 \cdot l" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Para l = 10 cm: ap ≈ 6,88 cm y P = 50 cm:</p>
                    <Formula tex="A = \dfrac{50 \cdot 6{,}88}{2} = 172\text{ cm}^2" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Para polígonos compuestos, parte la figura en rectángulos y triángulos y suma sus áreas.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Pentágono regular con apotema y polígono compuesto">
                    {/* Pentágono regular a la izquierda */}
                    <polygon
                      points={pent.map((p) => p.join(",")).join(" ")}
                      fill={`${C.curve}1e`}
                      stroke={C.curve}
                      strokeWidth={2.2}
                    />
                    <line x1={130} y1={155} x2={midX} y2={midY} stroke={C.tangent} strokeWidth={2.4} />
                    <circle cx={130} cy={155} r={4} fill={C.ink} />
                    <text x={140} y={196} fontSize={13} fontWeight={600} fill={C.tangent}>
                      ap ≈ 6,88
                    </text>
                    <text x={130} y={260} textAnchor="middle" fontSize={13} fill={C.ink}>
                      l = 10 cm
                    </text>

                    {/* Polígono compuesto en beat >= 2 */}
                    {beat >= 2 && (
                      <g>
                        <rect x={282} y={145} width={132} height={84} fill={`${C.point}1e`} stroke={C.point} strokeWidth={2} />
                        <polygon points="282,145 414,145 348,76" fill={`${C.secant}24`} stroke={C.secant} strokeWidth={2} />
                        <text x={348} y={194} textAnchor="middle" fontSize={14} fill={C.point}>
                          {hsub("A₁ = b · h")}
                        </text>
                        <text x={348} y={128} textAnchor="middle" fontSize={13} fill={C.secant}>
                          {hsub("A₂")}
                        </text>
                        <text x={348} y={258} textAnchor="middle" fontSize={13} fill={C.muted}>
                          {hsub("A = A₁ + A₂")}
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const { yc, yd } = state;
        const hRect = yc - 1;
        const hTri = yd - yc;
        const aRect = 6 * hRect;
        const aTri = 3 * hTri;
        const total = aRect + aTri;
        const roof = Math.sqrt(9 + hTri * hTri);
        const color = solved ? C.tangent : C.curve;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Polígono compuesto de 24 u²</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  La base mide <strong>AB = 6 u</strong>. Ajusta la altura de la pared (<strong>C</strong>) y la cumbre (<strong>D</strong>) hasta que los faldones del tejado midan{" "}
                  <strong>ED = DC = 5 u</strong> y el área total sea <strong>24 u²</strong>.
                </p>
                <Note tone="blue">
                  Actual: rectángulo {es(aRect)} u² + tejado {es(aTri)} u² = {es(total)} u² · lado tejado {plainRelation(roof, 2)} u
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
                  aria-label="Reto: construir polígono compuesto de 24 u² y tejado de 5 u"
                >
                  <g pointerEvents="none">
                    <GridLines u={U} ox={OX} oy={OY} cols={10} rows={8} />
                    {/* Rectángulo inferior */}
                    <polygon
                      points={`${px(2)},${py(1)} ${px(8)},${py(1)} ${px(8)},${py(yc)} ${px(2)},${py(yc)}`}
                      fill={`${color}22`}
                      stroke={color}
                      strokeWidth={2.2}
                    />
                    {/* Tejado triangular */}
                    <polygon
                      points={`${px(2)},${py(yc)} ${px(8)},${py(yc)} ${px(5)},${py(yd)}`}
                      fill={`${C.secant}24`}
                      stroke={color}
                      strokeWidth={2.2}
                    />
                    {/* División interna y altura del tejado */}
                    <line x1={px(2)} y1={py(yc)} x2={px(8)} y2={py(yc)} stroke={color} strokeWidth={1.6} strokeDasharray="5 4" />
                    <line x1={px(5)} y1={py(yd)} x2={px(5)} y2={py(yc)} stroke={C.secant} strokeWidth={1.8} strokeDasharray="4 4" />
                    <text x={px(5)} y={py(1) + 20} textAnchor="middle" fontSize={13} fill={C.ink}>
                      AB = 6 u
                    </text>
                    <text x={px(2) - 10} y={py((1 + yc) / 2) + 4} textAnchor="end" fontSize={13} fill={color}>
                      {es(hRect)} u
                    </text>
                    <text x={px(6.8)} y={py((yc + yd) / 2) - 4} fontSize={13} fill={C.secant}>
                      {plainRelation(roof, 2)} u
                    </text>
                    <Dot x={px(2)} y={py(1)} name="A" dx={-18} dy={16} />
                    <Dot x={px(8)} y={py(1)} name="B" dx={8} dy={16} />
                    <Dot x={px(2)} y={py(yc)} name="E" dx={-18} dy={4} color={color} />
                    <text x={px(8) + 12} y={py(yc) + 4} fontSize={15} fontWeight={600} fill={C.point}>
                      C
                    </text>
                    <text x={px(5) + 12} y={py(yd) - 6} fontSize={15} fontWeight={600} fill={C.point}>
                      D
                    </text>
                  </g>
                  <DraggablePoint
                    x={px(8)}
                    y={py(yc)}
                    label="Altura de pared C"
                    color={C.point}
                    step={U}
                    onMove={(_, my) => {
                      const nextYc = Math.max(2, Math.min(5, Math.round(uny(my))));
                      setState((s) => ({
                        yc: nextYc,
                        yd: Math.max(nextYc + 1, Math.min(8, s.yd)),
                        checked: false,
                      }));
                    }}
                  />
                  <DraggablePoint
                    x={px(5)}
                    y={py(yd)}
                    label="Cumbre D"
                    color={C.point}
                    step={U}
                    onMove={(_, my) =>
                      setState((s) => ({
                        ...s,
                        yd: Math.max(s.yc + 1, Math.min(8, Math.round(uny(my)))),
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

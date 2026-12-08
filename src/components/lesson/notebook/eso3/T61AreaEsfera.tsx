"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";
import { Round } from "../naturales-1eso/solidos";

const NARANJA_SRC = "/lesson/notebook/cuerpos-areas-3eso/naranja-casquete.png";

function NaranjaFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <circle cx={x} cy={y + 2} r={24} fill={`${C.secant}34`} stroke={C.ink} strokeWidth={1.7} />
      <ellipse cx={x} cy={y - 12} rx={18} ry={6} fill="#fde68a" stroke={C.ink} strokeWidth={1.4} />
      <path d={`M${x - 16},${y - 12} A16,12 0 0 1 ${x + 16},${y - 12}`} fill={`${C.secant}40`} stroke={C.ink} strokeWidth={1.5} transform={`translate(0, -10)`} />
    </g>
  );
}

const MIN_R = 5;
const MAX_R = 13;
const MIN_Y = 1;

type State = { radius: number; y: number; checked: boolean };
const INITIAL: State = { radius: 8, y: 3, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const radius = Math.round(num(s.radius, INITIAL.radius, MIN_R, MAX_R));
  const y = Math.round(num(s.y, INITIAL.y, MIN_Y, radius - 1));
  return {
    radius,
    y,
    checked: s.checked === true,
  };
};

/**
 * Reto 3.º ESO: esfera de radio R = 10 cm (superficie ≈ 1 256 cm²)
 * cortada a distancia y = 6 cm del centro (sección de radio r = 8 cm, casquete h = 4 cm ≈ 251,2 cm²).
 */
export function checkSphereSection(radius: number, y: number) {
  const aSphere = Number((4 * 3.14 * radius * radius).toFixed(2));
  const h = radius - y;
  const rSec = Math.sqrt(Math.max(0, radius * radius - y * y));
  const aCap = Number((2 * 3.14 * radius * h).toFixed(2));
  if (radius !== 10) {
    return {
      ok: false,
      message: `Con radio R = ${es(radius)} cm, la esfera mide ≈ ${es(aSphere)} cm², y debe medir ≈ 1256 cm² (R = 10 cm).`,
    };
  }
  if (y !== 6) {
    const rTxt = Number.isInteger(rSec) ? `= ${es(rSec)}` : `≈ ${es(rSec, 2)}`;
    return {
      ok: false,
      message: `El radio ya es R = 10 cm, pero cortando a y = ${es(y)} cm del centro la sección tiene radio r ${rTxt} cm y el casquete (h = ${es(h)} cm) mide ≈ ${es(aCap)} cm², en lugar de r = 8 cm y ≈ 251,2 cm².`,
    };
  }
  return {
    ok: true,
    message:
      "Conseguido: con R = 10 cm (superficie ≈ 1 256 cm²) y corte a y = 6 cm del centro, la sección mide r = √(10² − 6²) = 8 cm, la altura es h = 4 cm y el casquete mide ≈ 251,2 cm².",
  };
}

const SCALE = 9.5;
const CX = 232;
const CY = 162;

export default function T61AreaEsfera() {
  const [state, setState] = useNotebookState("n3e-61", INITIAL, validate);
  const result = state.checked ? checkSphereSection(state.radius, state.y) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "La esfera y el cilindro de Arquímedes",
      beats: 3,
      tutor: {
        say: ["El área de la esfera iguala al área lateral del cilindro que la envuelve: 2πR · 2R = 4πR²."],
        doubts: [
          {
            id: "circulo-maximo",
            label: "¿Qué es el círculo máximo?",
            message: "Es la sección circular que pasa por el centro de la esfera, de radio R y área πR². La esfera vale 4 veces ese círculo.",
          },
        ],
      },
    },
    {
      title: "Casquete y zona esférica",
      beats: 3,
      tutor: {
        say: ["Cualquier casquete o zona de altura h proyecta una franja de altura h en el cilindro envolvente: 2πRh."],
        doubts: [
          {
            id: "zona",
            label: "¿Cambia la fórmula si es una zona entre dos planos?",
            message: "No: sigue dependiendo solo de la altura h′ entre los dos planos paralelos (2πRh′), esté cerca del polo o del ecuador.",
          },
        ],
      },
    },
    {
      title: "Altura del casquete desde la sección",
      beats: 3,
      tutor: {
        say: ["Si conoces el radio r del círculo de corte, halla la distancia y al centro con Pitágoras y resta h = R − y."],
        doubts: [
          {
            id: "triangulo",
            label: "¿Dónde está el triángulo rectángulo?",
            message: "La hipotenusa es el radio R desde el centro hasta el borde de la sección, y los catetos son r y la distancia y al centro.",
          },
        ],
      },
    },
    {
      title: "Reto: corta la esfera por su sección",
      done: solved,
      tutor: {
        say: ["Fija primero R = 10 cm para que la esfera mida ≈ 1 256 cm² y luego coloca el corte Y para que la sección tenga radio 8 cm."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "De 4 · 3,14 · R² = 1256 sale R = 10 cm. Después y = √(10² − 8²) = 6 cm, así que h = 10 − 6 = 4 cm.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-61"
      title="Superficie de la esfera y casquetes"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · Arquímedes">La esfera y el cilindro que la envuelve</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    El área de la esfera coincide con el área lateral del cilindro de radio <strong>R</strong> y altura{" "}
                    <strong>2R</strong> que la envuelve:
                  </p>
                  <Formula tex="A = 2\pi R \cdot 2R = 4\pi R^2" />
                  <Reveal at={1} beat={beat}>
                    <p>
                      Equivale a <strong>cuatro veces</strong> el área de su círculo máximo (πR²).
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Ejemplo: esfera de 30 cm de diámetro (R = 15 cm, π ≈ 3,14):</p>
                    <Formula tex="A \approx 4 \cdot 3{,}14 \cdot 15^2 = 2\,826\text{ cm}^2" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Esfera inscrita en un cilindro envolvente y 4 círculos máximos">
                    <Round kind="esfera" cx={148} cy={246} r={86} h={0} color={C.curve} />
                    <rect x={62} y={74} width={172} height={172} fill="none" stroke={C.point} strokeWidth={1.8} strokeDasharray="5 4" />
                    <text x={246} y={164} fontSize={14} fontWeight={600} fill={C.point}>
                      2R
                    </text>
                    <line x1={148} y1={160} x2={234} y2={160} stroke={C.secant} strokeWidth={2} />
                    <text x={190} y={152} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.secant}>
                      R
                    </text>

                    {beat >= 1 && (
                      <g>
                        <text x={364} y={74} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.curve}>
                          4 círculos máximos
                        </text>
                        {[
                          [330, 124],
                          [398, 124],
                          [330, 194],
                          [398, 194],
                        ].map(([cx, cy], idx) => (
                          <circle key={idx} cx={cx} cy={cy} r={26} fill={`${C.secant}2e`} stroke={C.secant} strokeWidth={2} />
                        ))}
                      </g>
                    )}

                    {beat >= 2 && (
                      <text x={364} y={266} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.tangent}>
                        R = 15 → 2 826 cm²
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
              <PageHeading eyebrow="Explicar · proyección cilíndrica">Casquete y zona esférica</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Tanto un <strong>casquete</strong> (un plano de corte) como una <strong>zona esférica</strong> (entre dos planos paralelos) tienen la misma área que una banda de su misma altura en el cilindro tangente:
                  </p>
                  <Formula tex="A_{\text{casquete}} = 2\pi R h \qquad A_{\text{zona}} = 2\pi R h'" />
                  <Reveal at={1} beat={beat}>
                    <p>El área solo depende de R y de la altura h (no de dónde esté la franja).</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>En la esfera de 30 cm de diámetro (R = 15 cm), una zona de altura h′ = 6 cm mide:</p>
                    <Formula tex="A_{\text{zona}} \approx 2 \cdot 3{,}14 \cdot 15 \cdot 6 = 565{,}2\text{ cm}^2" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Naranja cortada, casquete y zona esférica">
                    <Sketch
                      src={NARANJA_SRC}
                      x={64}
                      y={66}
                      w={68}
                      h={68}
                      fallback={<NaranjaFallback x={64} y={66} />}
                    />
                    <Round kind="esfera" cx={150} cy={246} r={74} h={0} color={C.curve} />
                    <rect x={76} y={98} width={148} height={148} fill="none" stroke={C.muted} strokeDasharray="4 4" />
                    <path d="M90,128 A74,74 0 0 1 210,128 Z" fill={`${C.secant}40`} stroke={C.secant} strokeWidth={2} />
                    <rect x={76} y={98} width={148} height={30} fill={`${C.secant}1a`} stroke={C.secant} strokeWidth={1.4} />
                    <text x={232} y={118} fontSize={13} fontWeight={600} fill={C.secant}>
                      h
                    </text>
                    <text x={150} y={272} textAnchor="middle" fontSize={13} fill={C.secant}>
                      casquete
                    </text>

                    {beat >= 1 && (
                      <g>
                        <Round kind="esfera" cx={356} cy={246} r={74} h={0} color={C.curve} />
                        <rect x={282} y={98} width={148} height={148} fill="none" stroke={C.muted} strokeDasharray="4 4" />
                        <rect x={282} y={144} width={148} height={40} fill={`${C.tangent}20`} stroke={C.tangent} strokeWidth={1.5} />
                        <line x1={288} y1={144} x2={424} y2={144} stroke={C.tangent} strokeWidth={2} />
                        <line x1={284} y1={184} x2={428} y2={184} stroke={C.tangent} strokeWidth={2} />
                        <text x={438} y={168} fontSize={13} fontWeight={600} fill={C.tangent}>
                          h′
                        </text>
                        <text x={356} y={272} textAnchor="middle" fontSize={13} fill={C.tangent}>
                          zona esférica
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <text x={254} y={304} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.ink}>
                        R = 15, h′ = 6 → 565,2 cm²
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
              <PageHeading eyebrow="Explicar · ejemplo con Pitágoras">Altura del casquete desde la sección</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Una esfera de radio <strong>R = 20 cm</strong> se corta con un círculo de sección de radio{" "}
                    <strong>r = 16 cm</strong>. ¿Cuánto mide el casquete?
                  </p>
                  <Reveal at={0} beat={beat}>
                    <p>1. Distancia y del corte al centro por Pitágoras:</p>
                    <Formula tex="y = \sqrt{20^2 - 16^2} = \sqrt{144} = 12\text{ cm}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>2. Altura del casquete:</p>
                    <Formula tex="h = R - y = 20 - 12 = 8\text{ cm}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>3. Área del casquete (π ≈ 3,14):</p>
                    <Formula tex="A = 2 \cdot 3{,}14 \cdot 20 \cdot 8 = 1\,004{,}8\text{ cm}^2" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Corte transversal de esfera con R = 20, r = 16, y = 12 y h = 8">
                    <circle cx={240} cy={164} r={112} fill={`${C.curve}12`} stroke={C.curve} strokeWidth={2.2} />
                    <path d="M150,97 A112,112 0 0 1 330,97 Z" fill={`${C.secant}38`} stroke={C.secant} strokeWidth={2} />
                    <line x1={240} y1={52} x2={240} y2={276} stroke={C.muted} strokeDasharray="4 4" />
                    {/* Triángulo rectángulo (y, r, R) */}
                    <polygon points="240,164 240,97 330,97" fill={`${C.point}20`} />
                    <line x1={240} y1={164} x2={240} y2={97} stroke={C.point} strokeWidth={2.4} />
                    <line x1={240} y1={97} x2={330} y2={97} stroke={C.curve} strokeWidth={2.4} />
                    <line x1={240} y1={164} x2={330} y2={97} stroke={C.tangent} strokeWidth={2.6} />
                    <rect x={240} y={97} width={10} height={10} fill="none" stroke={C.point} strokeWidth={1.3} />

                    <text x={228} y={134} textAnchor="end" fontSize={13.5} fontWeight={600} fill={C.point}>
                      y = 12
                    </text>
                    <text x={286} y={90} textAnchor="middle" fontSize={13.5} fontWeight={600} fill={C.curve}>
                      r = 16
                    </text>
                    <text x={294} y={142} fontSize={14} fontWeight={600} fill={C.tangent}>
                      R = 20
                    </text>

                    {beat >= 1 && (
                      <g>
                        <path d="M122,52 H114 V97 H122" fill="none" stroke={C.secant} strokeWidth={1.6} />
                        <text x={108} y={79} textAnchor="end" fontSize={14} fontWeight={600} fill={C.secant}>
                          h = 8 cm
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <text x={240} y={302} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.ink}>
                        A = 2 · 3,14 · 20 · 8 = 1 004,8 cm²
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const { radius, y } = state;
        const h = radius - y;
        const rPx = radius * SCALE;
        const yPx = y * SCALE;
        const topY = CY - rPx;
        const cutY = CY - yPx;
        const rSec = Math.sqrt(Math.max(0, radius * radius - y * y));
        const rSecPx = rSec * SCALE;
        const col = solved ? C.tangent : C.curve;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Corta la esfera por su sección</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Construye una esfera (con <strong>π ≈ 3,14</strong>) de superficie total{" "}
                  <strong>≈ 1 256 cm²</strong> y córtala a distancia <strong>y</strong> del centro para que el círculo de sección tenga radio{" "}
                  <strong>r = 8 cm</strong> (casquete de <strong>≈ 251,2 cm²</strong>). Arrastra <strong>R</strong> y el corte{" "}
                  <strong>Y</strong>.
                </p>
                <Note tone="blue">Cada paso mueve 1 cm en el radio R o en la distancia y al centro.</Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: esfera con radio R y corte a distancia y ajustables">
                  <g pointerEvents="none">
                    <rect
                      x={CX - rPx}
                      y={CY - rPx}
                      width={2 * rPx}
                      height={2 * rPx}
                      fill="none"
                      stroke={C.muted}
                      strokeWidth={1.2}
                      strokeDasharray="4 4"
                    />
                    <circle cx={CX} cy={CY} r={rPx} fill={`${col}14`} stroke={col} strokeWidth={2.2} />
                    <path d={`M${CX - rPx},${CY} A${rPx},${rPx * 0.3} 0 0 0 ${CX + rPx},${CY}`} fill="none" stroke={col} strokeWidth={1.2} />
                    <path d={`M${CX - rPx},${CY} A${rPx},${rPx * 0.3} 0 0 1 ${CX + rPx},${CY}`} fill="none" stroke={col} strokeWidth={1} strokeDasharray="4 4" strokeOpacity={0.5} />

                    {/* Casquete superior */}
                    <path
                      d={`M${CX - rSecPx},${cutY} A${rPx},${rPx} 0 0 1 ${CX + rSecPx},${cutY} A${rSecPx},${Math.max(2, rSecPx * 0.24)} 0 0 1 ${CX - rSecPx},${cutY} Z`}
                      fill={`${C.secant}40`}
                      stroke={C.secant}
                      strokeWidth={1.8}
                    />

                    {/* Triángulo rectángulo (y, rSec, R) */}
                    <polygon points={`${CX},${CY} ${CX},${cutY} ${CX + rSecPx},${cutY}`} fill={`${C.point}1e`} />
                    <line x1={CX} y1={CY} x2={CX} y2={cutY} stroke={C.point} strokeWidth={2.2} />
                    <line x1={CX} y1={cutY} x2={CX + rSecPx} y2={cutY} stroke={C.secant} strokeWidth={2} />
                    <line x1={CX} y1={CY} x2={CX + rSecPx} y2={cutY} stroke={col} strokeWidth={2} strokeDasharray="4 4" />
                    <line x1={CX} y1={CY} x2={CX + rPx} y2={CY} stroke={C.point} strokeWidth={2.2} />
                    <line x1={CX} y1={topY - 8} x2={CX} y2={CY + rPx + 8} stroke={C.ink} strokeOpacity={0.35} strokeDasharray="4 4" />

                    {/* Cota de h fuera a la derecha (arriba) */}
                    <path d={`M${CX + rPx + 6},${topY} H${CX + rPx + 12} V${cutY} H${CX + rPx + 6}`} fill="none" stroke={C.secant} strokeWidth={1.5} />
                    <text x={CX + rPx + 18} y={(topY + cutY) / 2 + 4} fontSize={13.5} fontWeight={600} fill={C.secant}>
                      h = {es(h)} cm
                    </text>

                    {/* Cota de R fuera a la derecha (centro) */}
                    <text x={CX + rPx + 18} y={CY + 5} fontSize={13.5} fontWeight={600} fill={C.point}>
                      R = {es(radius)} cm
                    </text>

                    {/* Cota de y fuera a la izquierda */}
                    <path d={`M${CX - rPx - 6},${cutY} H${CX - rPx - 12} V${CY} H${CX - rPx - 6}`} fill="none" stroke={C.point} strokeWidth={1.5} />
                    <text x={CX - rPx - 18} y={(cutY + CY) / 2 + 4} textAnchor="end" fontSize={13.5} fontWeight={600} fill={C.point}>
                      y = {es(y)} cm
                    </text>
                  </g>

                  <DraggablePoint
                    x={CX + rPx}
                    y={CY}
                    label="Radio R"
                    color={solved ? C.tangent : C.point}
                    step={SCALE}
                    onMove={(mx) => {
                      const nextR = Math.max(MIN_R, Math.min(MAX_R, Math.round((mx - CX) / SCALE)));
                      setState((s) => ({ ...s, radius: nextR, y: Math.min(s.y, nextR - 1), checked: false }));
                    }}
                  />
                  <DraggablePoint
                    x={CX}
                    y={cutY}
                    label="Distancia y del corte al centro"
                    color={solved ? C.tangent : C.secant}
                    step={SCALE}
                    onMove={(_, my) => {
                      const nextY = Math.max(MIN_Y, Math.min(radius - 1, Math.round((CY - my) / SCALE)));
                      setState((s) => ({ ...s, y: nextY, checked: false }));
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

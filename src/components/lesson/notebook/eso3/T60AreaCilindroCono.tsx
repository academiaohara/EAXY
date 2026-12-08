"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";
import { board, GridLines } from "../naturales-1eso/geo";
import { Round } from "../naturales-1eso/solidos";

const MACETA_SRC = "/lesson/notebook/cuerpos-areas-3eso/maceta-troncoconica.png";

function MacetaFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <polygon
        points={`${x - 28},${y - 24} ${x + 28},${y - 24} ${x + 18},${y + 26} ${x - 18},${y + 26}`}
        fill={`${C.secant}24`}
        stroke={C.ink}
        strokeWidth={1.7}
      />
      <rect x={x - 31} y={y - 30} width={62} height={8} rx={2} fill={`${C.secant}36`} stroke={C.ink} strokeWidth={1.5} />
      <ellipse cx={x} cy={y - 30} rx={30} ry={6} fill="#ffffff" stroke={C.ink} strokeWidth={1.4} />
    </g>
  );
}

const FIXED_R = 6;
const MIN_RP = 1;
const MAX_RP = 5;
const MIN_H = 1;
const MAX_H = 7;

type State = { rPrime: number; h: number; checked: boolean };
const INITIAL: State = { rPrime: 5, h: 2, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    rPrime: Math.round(num(s.rPrime, INITIAL.rPrime, MIN_RP, MAX_RP)),
    h: Math.round(num(s.h, INITIAL.h, MIN_H, MAX_H)),
    checked: s.checked === true,
  };
};

/**
 * Reto 3.º ESO: tronco de cono con radio inferior fijo r = 6 cm,
 * base superior ≈ 28,26 cm² (r' = 3 cm) y generatriz g = 5 cm (h = 4 cm).
 */
export function checkConeFrustum(rPrime: number, h: number) {
  const topArea = Number((3.14 * rPrime * rPrime).toFixed(2));
  const g = Math.hypot(h, FIXED_R - rPrime);
  if (rPrime !== 3) {
    return {
      ok: false,
      message: `Con radio superior r′ = ${es(rPrime)} cm, la tapa superior mide ≈ ${es(topArea)} cm², y debe medir ≈ 28,26 cm² (r′ = 3 cm).`,
    };
  }
  if (h !== 4) {
    const gTxt = Number.isInteger(g) ? `= ${es(g)}` : `≈ ${es(g, 2)}`;
    return {
      ok: false,
      message: `El radio superior ya es r′ = 3 cm (r − r′ = 3 cm), pero con altura h = ${es(h)} cm la generatriz vale g ${gTxt} cm, y debe ser 5 cm.`,
    };
  }
  return {
    ok: true,
    message:
      "Conseguido: con r = 6 cm, r′ = 3 cm y h = 4 cm, g = √(4² + 3²) = 5 cm, el área lateral mide ≈ 141,3 cm² y el área total ≈ 282,6 cm².",
  };
}

const U = 20;
const OX = 58;
const OY = 246;
const { px, py, unx, uny } = board(U, OX, OY);

export default function T60AreaCilindroCono() {
  const [state, setState] = useNotebookState("n3e-60", INITIAL, validate);
  const result = state.checked ? checkConeFrustum(state.rPrime, state.h) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Área del cilindro",
      beats: 3,
      tutor: {
        say: ["El lateral desarrollado es un rectángulo de ancho 2πr y alto h; sacando factor común sale 2πr(h + r)."],
        doubts: [
          {
            id: "factor",
            label: "¿Por qué 2πrh + 2πr² = 2πr(h + r)?",
            message: "Porque 2πr multiplica tanto a h como a r, así que puedes agruparlos en un único producto.",
          },
        ],
      },
    },
    {
      title: "Área del cono",
      beats: 3,
      tutor: {
        say: ["El desarrollo lateral es un sector circular de radio g y arco 2πr, así que su área es πrg."],
        doubts: [
          {
            id: "pitagoras",
            label: "¿Cómo se relacionan g, r y h?",
            message: "Forman un triángulo rectángulo cuya hipotenusa es la generatriz: g² = r² + h².",
          },
        ],
      },
    },
    {
      title: "Tronco de cono",
      beats: 3,
      tutor: {
        say: ["La generatriz del tronco de cono cierra un triángulo rectángulo de catetos h y r − r′."],
        doubts: [
          {
            id: "lateral-tronco",
            label: "¿Por qué el área lateral es π(r + r′)g?",
            message: "Su desarrollo es como un trapecio curvo de bases 2πr y 2πr′ y altura g: ((2πr + 2πr′)/2)·g = π(r + r′)g.",
          },
        ],
      },
    },
    {
      title: "Reto: tronco de cono de generatriz 5 cm",
      done: solved,
      tutor: {
        say: ["El radio inferior está fijo en 6 cm; ajusta P para el radio superior r′ y H para la altura h."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "De 3,14 · r′² ≈ 28,26 sale r′ = 3 cm. Entonces r − r′ = 6 − 3 = 3 cm, y para g = 5 cm necesitas h = √(5² − 3²) = 4 cm.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-60"
      title="Superficie de cilindros, conos y troncos de cono"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · rectángulo + 2 círculos">Área del cilindro</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Al abrir un cilindro recto de radio <strong>r</strong> y altura <strong>h</strong> resulta un rectángulo lateral de base{" "}
                    <strong>2πr</strong> y dos tapas circulares:
                  </p>
                  <Formula tex="A_{\text{lateral}} = 2\pi r h \qquad A_{\text{bases}} = 2\pi r^2" />
                  <Reveal at={1} beat={beat}>
                    <p>Sacando factor común 2πr:</p>
                    <Formula tex="A_{\text{total}} = 2\pi r h + 2\pi r^2 = 2\pi r(h + r)" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Ejemplo (r = 5 cm, h = 10 cm, π ≈ 3,14):</p>
                    <Formula tex="A_{\text{total}} \approx 2 \cdot 3{,}14 \cdot 5 \cdot (10 + 5) = 471\text{ cm}^2" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cilindro y su desarrollo plano">
                    <Round kind="cilindro" cx={104} cy={222} r={52} h={112} color={C.curve} />
                    <text x={104} y={266} textAnchor="middle" fontSize={13} fill={C.curve}>
                      cilindro (r, h)
                    </text>

                    <rect x={210} y={108} width={210} height={106} fill={`${C.curve}20`} stroke={C.curve} strokeWidth={2} />
                    <text x={315} y={166} textAnchor="middle" fontSize={15} fill={C.curve}>
                      2πrh
                    </text>
                    <text x={315} y={96} textAnchor="middle" fontSize={13} fill={C.ink}>
                      2πr
                    </text>
                    <text x={432} y={166} fontSize={14} fill={C.ink}>
                      h
                    </text>

                    {beat >= 1 && (
                      <g>
                        <circle cx={315} cy={52} r={30} fill={`${C.secant}2c`} stroke={C.secant} strokeWidth={2} />
                        <circle cx={315} cy={258} r={30} fill={`${C.secant}2c`} stroke={C.secant} strokeWidth={2} />
                        <line x1={315} y1={258} x2={345} y2={258} stroke={C.secant} strokeWidth={1.8} />
                        <text x={330} y={252} textAnchor="middle" fontSize={12} fill={C.secant}>
                          r
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <text x={315} y={306} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.tangent}>
                        r = 5, h = 10 → 471 cm²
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
              <PageHeading eyebrow="Explicar · sector circular + base">Área del cono</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    El lateral de un cono es un sector circular de radio <strong>g</strong> (generatriz) y arco{" "}
                    <strong>2πr</strong>:
                  </p>
                  <Formula tex="A_{\text{lateral}} = \pi r g \qquad A_{\text{total}} = \pi r g + \pi r^2" />
                  <Reveal at={1} beat={beat}>
                    <p>Si conocemos el radio r y la altura h, la generatriz sale con Pitágoras:</p>
                    <Formula tex="g^2 = r^2 + h^2" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Ejemplo (r = 6 cm, h = 8 cm → g = 10 cm, con π ≈ 3,14):</p>
                    <Formula tex="A_{\text{total}} \approx 3{,}14 \cdot 6 \cdot 10 + 3{,}14 \cdot 36 = 301{,}44\text{ cm}^2" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cono con su triángulo rectángulo (r, h, g) y desarrollo">
                    <Round kind="cono" cx={116} cy={236} r={66} h={154} color={C.curve} />
                    <line x1={116} y1={82} x2={116} y2={236} stroke={C.secant} strokeWidth={2} strokeDasharray="5 4" />
                    <line x1={116} y1={236} x2={182} y2={236} stroke={C.point} strokeWidth={2.2} />
                    <line x1={116} y1={82} x2={182} y2={236} stroke={C.tangent} strokeWidth={2.6} />
                    <text x={106} y={166} textAnchor="end" fontSize={14} fill={C.secant}>
                      h
                    </text>
                    <text x={148} y={260} textAnchor="middle" fontSize={14} fill={C.point}>
                      r
                    </text>
                    <text x={160} y={152} fontSize={15} fontWeight={600} fill={C.tangent}>
                      g
                    </text>

                    {beat >= 1 && (
                      <g>
                        <path
                          d="M342,56 L248,136 A124,124 0 0 0 436,136 Z"
                          fill={`${C.curve}20`}
                          stroke={C.curve}
                          strokeWidth={2}
                        />
                        <text x={402} y={88} fontSize={14} fill={C.tangent}>
                          g
                        </text>
                        <text x={342} y={176} textAnchor="middle" fontSize={13} fill={C.curve}>
                          arco = 2πr
                        </text>
                        <circle cx={342} cy={236} r={40} fill={`${C.secant}2a`} stroke={C.secant} strokeWidth={2} />
                      </g>
                    )}

                    {beat >= 2 && (
                      <text x={342} y={302} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.tangent}>
                        r = 6, h = 8, g = 10 → 301,44 cm²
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
              <PageHeading eyebrow="Explicar · diferencia de radios">Tronco de cono</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Al cortar un cono por un plano paralelo a la base queda un <strong>tronco de cono</strong> de radios{" "}
                    <strong>r</strong>, <strong>r′</strong> y altura <strong>h</strong>.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="A_{\text{lateral}} = \pi(r + r')g \qquad g^2 = h^2 + (r - r')^2" />
                    <Formula tex="A_{\text{total}} = \pi(r + r')g + \pi r^2 + \pi r'^2" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Cono de 12 cm de altura y 9 cm de radio, cortado a 4 cm de la base (r′ = 6 cm):</p>
                    <Formula tex="g = \sqrt{4^2 + 3^2} = 5 \;\Rightarrow\; A_{\text{total}} \approx 235{,}5 + 254{,}34 + 113{,}04 = 602{,}88\text{ cm}^2" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Maceta troncocónica y corte con triángulo rectángulo (h, r menos r prima, g)">
                    <Sketch
                      src={MACETA_SRC}
                      x={74}
                      y={76}
                      w={76}
                      h={76}
                      fallback={<MacetaFallback x={74} y={76} />}
                    />

                    {/* Tronco de cono en perspectiva */}
                    <path d="M168,238 L206,104 L344,104 L382,238 Z" fill={`${C.curve}18`} />
                    <line x1={168} y1={238} x2={206} y2={104} stroke={C.curve} strokeWidth={2.2} />
                    <line x1={382} y1={238} x2={344} y2={104} stroke={C.tangent} strokeWidth={2.8} />
                    <ellipse cx={275} cy={104} rx={69} ry={22} fill={`${C.secant}26`} stroke={C.curve} strokeWidth={2} />
                    <path d="M168,238 A107,34 0 0 0 382,238" fill={`${C.secant}24`} stroke={C.curve} strokeWidth={2.2} />
                    <path d="M168,238 A107,34 0 0 1 382,238" fill="none" stroke={C.curve} strokeWidth={1.2} strokeDasharray="4 4" />

                    <line x1={275} y1={104} x2={344} y2={104} stroke={C.point} strokeWidth={2} />
                    <text x={310} y={96} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.point}>
                      r′
                    </text>
                    <line x1={275} y1={238} x2={382} y2={238} stroke={C.curve} strokeWidth={2} />
                    <text x={326} y={258} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.curve}>
                      r
                    </text>

                    {beat >= 1 && (
                      <g>
                        <line x1={344} y1={104} x2={344} y2={238} stroke={C.secant} strokeWidth={2} strokeDasharray="5 4" />
                        <rect x={344} y={226} width={10} height={12} fill="none" stroke={C.secant} strokeWidth={1.3} />
                        <text x={334} y={178} textAnchor="end" fontSize={13} fontWeight={600} fill={C.secant}>
                          h
                        </text>
                        <text x={364} y={226} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                          r−r′
                        </text>
                        <text x={374} y={168} fontSize={15} fontWeight={700} fill={C.tangent}>
                          g
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <text x={275} y={294} textAnchor="middle" fontSize={13.5} fontWeight={600} fill={C.tangent}>
                        r = 9, r′ = 6, h = 4 → g = 5, total ≈ 602,88 cm²
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const { rPrime, h } = state;
        const col = solved ? C.tangent : C.curve;
        const fCx = 368;
        const fCy = 246;
        const rBotPx = FIXED_R * 13;
        const rTopPx = rPrime * 13;
        const hPx = h * 20;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Tronco de cono de generatriz 5 cm</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  El radio inferior está fijo en <strong>r = 6 cm</strong>. Ajusta el radio superior <strong>r′</strong> (con{" "}
                  <strong>P</strong>) y la altura <strong>h</strong> (con <strong>H</strong>) para que la{" "}
                  <strong>tapa superior mida ≈ 28,26 cm²</strong> y la <strong>generatriz sea g = 5 cm</strong> (con π ≈ 3,14).
                </p>
                <Note tone="blue">Cada división de la cuadrícula vale 1 cm. El cuerpo de la derecha gira al instante.</Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: trapecio generador y tronco de cono a escala fija">
                  <g pointerEvents="none">
                    <GridLines u={U} ox={OX} oy={OY} cols={7} rows={8} />
                    <line x1={px(0)} x2={px(0)} y1={py(8.4)} y2={py(0) + 10} stroke={C.ink} strokeWidth={2} strokeDasharray="7 4" />
                    <text x={px(0) - 8} y={py(8)} textAnchor="end" fontSize={12} fill={C.muted}>
                      eje
                    </text>

                    {/* Trapecio rectángulo generador */}
                    <polygon
                      points={`${px(0)},${py(0)} ${px(FIXED_R)},${py(0)} ${px(rPrime)},${py(h)} ${px(0)},${py(h)}`}
                      fill={`${C.secant}2e`}
                      stroke={C.secant}
                      strokeWidth={2.2}
                    />
                    {/* Triángulo interior de la generatriz */}
                    <line x1={px(rPrime)} y1={py(h)} x2={px(rPrime)} y2={py(0)} stroke={C.point} strokeWidth={1.6} strokeDasharray="4 4" />
                    <line x1={px(rPrime)} y1={py(h)} x2={px(FIXED_R)} y2={py(0)} stroke={solved ? C.tangent : C.ink} strokeWidth={2.4} />

                    <text x={px(FIXED_R / 2)} y={OY + 24} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.curve}>
                      r = 6 cm (fijo)
                    </text>
                    <text x={px(rPrime / 2)} y={py(h) - 10} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.point}>
                      r′ = {es(rPrime)} cm
                    </text>
                    <text x={OX - 12} y={py(h / 2) + 4} textAnchor="end" fontSize={13} fontWeight={600} fill={C.secant}>
                      h = {es(h)}
                    </text>

                    {/* Tronco de cono generado a escala fija */}
                    <path
                      d={`M${fCx - rBotPx},${fCy} L${fCx - rTopPx},${fCy - hPx} L${fCx + rTopPx},${fCy - hPx} L${fCx + rBotPx},${fCy} Z`}
                      fill={`${col}1c`}
                    />
                    <line x1={fCx - rBotPx} y1={fCy} x2={fCx - rTopPx} y2={fCy - hPx} stroke={col} strokeWidth={2} />
                    <line x1={fCx + rBotPx} y1={fCy} x2={fCx + rTopPx} y2={fCy - hPx} stroke={col} strokeWidth={2} />
                    <ellipse cx={fCx} cy={fCy - hPx} rx={rTopPx} ry={Math.max(4, rTopPx * 0.34)} fill={`${C.secant}26`} stroke={col} strokeWidth={2} />
                    <path d={`M${fCx - rBotPx},${fCy} A${rBotPx},${rBotPx * 0.34} 0 0 0 ${fCx + rBotPx},${fCy}`} fill={`${C.secant}20`} stroke={col} strokeWidth={2} />
                    <path d={`M${fCx - rBotPx},${fCy} A${rBotPx},${rBotPx * 0.34} 0 0 1 ${fCx + rBotPx},${fCy}`} fill="none" stroke={col} strokeWidth={1.1} strokeDasharray="4 4" />
                    <text x={fCx} y={fCy + 36} textAnchor="middle" fontSize={13} fill={col}>
                      tronco generado
                    </text>
                  </g>

                  <DraggablePoint
                    x={px(rPrime)}
                    y={py(h)}
                    label="Radio superior P (r′)"
                    color={solved ? C.tangent : C.point}
                    step={U}
                    onMove={(mx) => {
                      const nextRp = Math.max(MIN_RP, Math.min(MAX_RP, Math.round(unx(mx))));
                      setState((s) => ({ ...s, rPrime: nextRp, checked: false }));
                    }}
                  />
                  <DraggablePoint
                    x={px(0)}
                    y={py(h)}
                    label="Altura H"
                    color={solved ? C.tangent : C.secant}
                    step={U}
                    onMove={(_, my) => {
                      const nextH = Math.max(MIN_H, Math.min(MAX_H, Math.round(uny(my))));
                      setState((s) => ({ ...s, h: nextH, checked: false }));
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

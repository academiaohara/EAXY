"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";
import { board, GridLines } from "../naturales-1eso/geo";
import { Round } from "../naturales-1eso/solidos";

const CONO_SRC = "/lesson/notebook/cuerpos-2eso/cono-trafico.png";

function ConoFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <polygon points={`${x},${y - 30} ${x - 20},${y + 22} ${x + 20},${y + 22}`} fill={`${C.secant}2e`} stroke={C.ink} strokeWidth={1.7} />
      <rect x={x - 26} y={y + 22} width={52} height={7} rx={2} fill={`${C.secant}44`} stroke={C.ink} strokeWidth={1.5} />
      <line x1={x - 10} y1={y - 4} x2={x + 10} y2={y - 4} stroke="#ffffff" strokeWidth={4} />
      <line x1={x - 14} y1={y + 8} x2={x + 14} y2={y + 8} stroke="#ffffff" strokeWidth={4} />
    </g>
  );
}

const MIN_R = 1;
const MAX_R = 6;
const MIN_H = 1;
const MAX_H = 7;

type State = { r: number; h: number; checked: boolean };
const INITIAL: State = { r: 2, h: 2, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    r: Math.round(num(s.r, INITIAL.r, MIN_R, MAX_R)),
    h: Math.round(num(s.h, INITIAL.h, MIN_H, MAX_H)),
    checked: s.checked === true,
  };
};

/** Reto: cono recto con base ≈ 28,26 cm² (r = 3 cm) y generatriz g = 5 cm (h = 4 cm). */
export function checkCone(r: number, h: number) {
  const aBase = Number((3.14 * r * r).toFixed(2));
  const g = Math.hypot(r, h);
  if (r !== 3) {
    return {
      ok: false,
      message: `Con radio r = ${es(r)} cm, la base tiene área ≈ ${es(aBase)} cm², y debe ser ≈ 28,26 cm² (r = 3 cm).`,
    };
  }
  if (h !== 4) {
    const gTxt = Number.isInteger(g) ? `= ${es(g)}` : `≈ ${es(g, 2)}`;
    return {
      ok: false,
      message: `El radio ya es r = 3 cm, pero con altura h = ${es(h)} cm la generatriz vale g ${gTxt} cm, y debe ser 5 cm.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: con r = 3 cm y h = 4 cm, g = √(3² + 4²) = 5 cm, el área lateral ≈ 47,1 cm², la base ≈ 28,26 cm² y el total ≈ 75,36 cm².",
  };
}

const U = 21;
const OX = 76;
const OY = 248;
const { px, py, unx, uny } = board(U, OX, OY);

export default function E53Conos() {
  const [state, setState] = useNotebookState("n2e-53", INITIAL, validate);
  const result = state.checked ? checkCone(state.r, state.h) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "El cono y su generatriz",
      beats: 3,
      tutor: {
        say: ["Un triángulo rectángulo girando sobre un cateto genera un cono recto."],
        doubts: [
          {
            id: "generatriz",
            label: "¿Qué es la generatriz g?",
            message: "Es la hipotenusa del triángulo rectángulo: la línea que va del vértice a cualquier punto del borde de la base.",
          },
        ],
      },
    },
    {
      title: "Desarrollo y superficie",
      beats: 3,
      tutor: {
        say: ["La superficie lateral abierta es un sector circular de radio g y arco 2πr."],
        doubts: [
          {
            id: "area-sector",
            label: "¿De dónde sale πrg?",
            message: "El área de un sector circular es (arco · radio) / 2 = (2πr · g) / 2 = πrg.",
          },
        ],
      },
    },
    {
      title: "Cuando se conoce la altura",
      beats: 3,
      tutor: {
        say: ["Si te dan r y h, calcula antes la generatriz g con Pitágoras."],
        doubts: [
          {
            id: "error-comun",
            label: "¿Puedo poner h en lugar de g?",
            message: "No: la superficie inclinada del cono mide g, que siempre es mayor que la altura h.",
          },
        ],
      },
    },
    {
      title: "Reto: cono de generatriz 5 cm",
      done: solved,
      tutor: {
        say: ["Mueve R para fijar el radio y V para fijar la altura: la base debe medir ≈ 28,26 cm² y la generatriz, 5 cm."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Con π ≈ 3,14, r² = 28,26 : 3,14 = 9, luego r = 3 cm. Después h = √(5² − 3²) = 4 cm.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n2e-53"
      title="Conos"
      level="2.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · triángulo que gira">El cono y su generatriz</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Al girar un <strong>triángulo rectángulo</strong> alrededor de uno de sus catetos se genera un{" "}
                    <strong>cono recto</strong>.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>
                      El cateto en el eje es la <strong>altura h</strong>, el otro es el <strong>radio r</strong> y la hipotenusa es la <strong>generatriz g</strong>.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Las tres longitudes cumplen siempre Pitágoras:</p>
                    <Formula tex="g^2 = h^2 + r^2" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Triángulo rectángulo girando sobre el eje para formar un cono">
                    <Sketch
                      src={CONO_SRC}
                      x={74}
                      y={76}
                      w={74}
                      h={84}
                      fallback={<ConoFallback x={74} y={76} />}
                    />
                    <line x1={274} y1={42} x2={274} y2={268} stroke={C.ink} strokeWidth={2} strokeDasharray="6 4" />
                    <text x={274} y={32} textAnchor="middle" fontSize={13} fill={C.muted}>
                      eje de giro
                    </text>

                    {/* Flecha de giro alrededor del eje */}
                    <path d="M240,66 C254,54 294,54 308,66" fill="none" stroke={C.point} strokeWidth={2} />
                    <polygon points="308,66 297,64 304,56" fill={C.point} />

                    <polygon points="274,244 358,244 274,78" fill={`${C.secant}40`} stroke={C.secant} strokeWidth={2.2} />
                    <rect x={274} y={232} width={11} height={12} fill="none" stroke={C.secant} strokeWidth={1.4} />
                    {beat >= 1 && (
                      <g>
                        <Round kind="cono" cx={274} cy={244} r={84} h={166} color={C.curve} />
                        <text x={316} y={290} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.secant}>
                          r
                        </text>
                        <text x={262} y={170} textAnchor="end" fontSize={14} fontWeight={600} fill={C.curve}>
                          h
                        </text>
                        <text x={328} y={154} fontSize={15} fontWeight={700} fill={C.point}>
                          g
                        </text>
                      </g>
                    )}
                    {beat >= 2 && <line x1={274} y1={78} x2={358} y2={244} stroke={C.point} strokeWidth={3.2} />}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          return (
            <>
              <PageHeading eyebrow="Explicar · sector circular + base">Desarrollo y superficie</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Al abrir un cono, su pared lateral es un <strong>sector circular</strong> de radio <strong>g</strong>.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Su arco encaja en la base, así que mide <strong>2πr</strong>. El área lateral es:
                    </p>
                    <Formula tex="A_{\text{lat}} = \dfrac{2\pi r \cdot g}{2} = \pi r g" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Sumando el círculo de la base (πr²):</p>
                    <Formula tex="A_{\text{total}} = \pi r g + \pi r^2" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Desarrollo del cono: sector circular de radio g y base circular">
                    {/* Sector de radio g = 142 cuyo arco mide 2π · 48 (el contorno de la base): ángulo ≈ 121,7° */}
                    <path
                      d="M240,48 L116,117.2 A142,142 0 0 0 364,117.2 Z"
                      fill={`${C.curve}20`}
                      stroke={C.curve}
                      strokeWidth={2.2}
                    />
                    <text x={309} y={70} fontSize={15} fontWeight={600} fill={C.point}>
                      g
                    </text>
                    {beat >= 1 && (
                      <>
                        <path d="M116,117.2 A142,142 0 0 0 364,117.2" fill="none" stroke={C.tangent} strokeWidth={3} />
                        <text x={318} y={186} fontSize={14} fontWeight={600} fill={C.tangent}>
                          arco = 2πr
                        </text>
                      </>
                    )}

                    {beat >= 2 && (
                      <g>
                        <circle cx={240} cy={238} r={48} fill={`${C.secant}2e`} stroke={C.secant} strokeWidth={2.2} />
                        <line x1={240} y1={238} x2={288} y2={238} stroke={C.secant} strokeWidth={2} />
                        <text x={264} y={232} textAnchor="middle" fontSize={14} fill={C.secant}>
                          r
                        </text>
                        <text x={240} y={306} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.ink}>
                          πrg + πr²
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
              <PageHeading eyebrow="Explicar · ejemplo desarrollado">Cuando se conoce la altura</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Calcula el área total de un cono de radio <strong>r = 5 cm</strong> y altura{" "}
                    <strong>h = 12 cm</strong> (con π ≈ 3,14).
                  </p>
                  <Reveal at={0} beat={beat}>
                    <p>1. Hallamos antes la generatriz:</p>
                    <Formula tex="g = \sqrt{5^2 + 12^2} = \sqrt{169} = 13\text{ cm}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>2. Área lateral:</p>
                    <Formula tex="A_{\text{lat}} \approx 3{,}14 \cdot 5 \cdot 13 = 204{,}1\text{ cm}^2" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>3. Sumamos la base:</p>
                    <Formula tex="A_{\text{total}} \approx 204{,}1 + 3{,}14 \cdot 5^2 = 282{,}6\text{ cm}^2" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cono de radio 5 cm, altura 12 cm y generatriz 13 cm">
                    <Round kind="cono" cx={240} cy={248} r={75} h={180} color={C.curve} />
                    {beat >= 1 && <path d="M165,248 L240,68 L315,248 A75,28.5 0 0 1 165,248 Z" fill={`${C.tangent}26`} />}
                    {beat >= 2 && <ellipse cx={240} cy={248} rx={75} ry={28.5} fill={`${C.secant}33`} />}
                    <line x1={240} y1={68} x2={240} y2={248} stroke={C.secant} strokeWidth={2.2} strokeDasharray="5 4" />
                    <line x1={240} y1={248} x2={315} y2={248} stroke={C.point} strokeWidth={2.4} />
                    <rect x={240} y={236} width={11} height={12} fill="none" stroke={C.point} strokeWidth={1.4} />
                    <path d="M157,68 H150 V248 H157" fill="none" stroke={C.secant} strokeWidth={1.5} />
                    <text x={142} y={163} textAnchor="end" fontSize={14} fill={C.secant}>
                      h = 12 cm
                    </text>
                    <text x={278} y={296} textAnchor="middle" fontSize={14} fill={C.point}>
                      r = 5 cm
                    </text>

                    <line x1={240} y1={68} x2={315} y2={248} stroke={C.tangent} strokeWidth={2.8} />
                    <text x={290} y={150} fontSize={15} fontWeight={600} fill={C.tangent}>
                      g = 13 cm
                    </text>

                    {beat >= 2 && (
                      <text x={240} y={36} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.ink}>
                        204,1 + 78,5 = 282,6 cm²
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const { r, h } = state;
        const col = solved ? C.tangent : C.curve;
        // Cono generado a escala fija y sin deformar: 14 px por cm en radio y en altura.
        const coneX = 356;
        const coneY = 240;
        const rPx = r * 14;
        const hPx = h * 14;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Cono de generatriz 5 cm</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Ajusta el radio <strong>r</strong> y la altura <strong>h</strong> del triángulo rectángulo que gira para obtener un cono cuya{" "}
                  <strong>base mida ≈ 28,26 cm²</strong> y cuya <strong>generatriz sea g = 5 cm</strong> (área total{" "}
                  <strong>≈ 75,36 cm²</strong>, con π ≈ 3,14).
                </p>
                <Note tone="blue">Cada división de la cuadrícula vale 1 cm. Mueve R para el radio y V para la altura.</Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: triángulo rectángulo generador y cono a escala fija">
                  <g pointerEvents="none">
                    <GridLines u={U} ox={OX} oy={OY} cols={6} rows={7} />
                    <line x1={px(0)} x2={px(0)} y1={py(7.6)} y2={py(0) + 10} stroke={C.ink} strokeWidth={2} strokeDasharray="7 4" />
                    <text x={px(0)} y={py(7.6) - 6} textAnchor="middle" fontSize={12} fill={C.muted}>
                      eje
                    </text>

                    <polygon
                      points={`${px(0)},${py(0)} ${px(r)},${py(0)} ${px(0)},${py(h)}`}
                      fill={`${C.secant}33`}
                      stroke={C.secant}
                      strokeWidth={2.2}
                    />
                    <rect x={px(0)} y={py(0) - 10} width={10} height={10} fill="none" stroke={C.secant} strokeWidth={1.3} />
                    <text x={px(r / 2)} y={OY + 24} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.point}>
                      r = {es(r)} cm
                    </text>
                    <text x={OX - 12} y={py(h / 2) + 4} textAnchor="end" fontSize={13} fontWeight={600} fill={C.secant}>
                      h = {es(h)} cm
                    </text>

                    <Round kind="cono" cx={coneX} cy={coneY} r={rPx} h={hPx} color={col} />
                    <text x={coneX} y={coneY + rPx * 0.38 + 22} textAnchor="middle" fontSize={13} fill={col}>
                      cono generado
                    </text>
                  </g>

                  <DraggablePoint
                    x={px(r)}
                    y={py(0)}
                    label="Radio R"
                    color={solved ? C.tangent : C.point}
                    step={U}
                    onMove={(mx) => {
                      const nextR = Math.max(MIN_R, Math.min(MAX_R, Math.round(unx(mx))));
                      setState((s) => ({ ...s, r: nextR, checked: false }));
                    }}
                  />
                  <DraggablePoint
                    x={px(0)}
                    y={py(h)}
                    label="Vértice V (altura)"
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

"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";
import { board, GridLines } from "../naturales-1eso/geo";
import { Round } from "../naturales-1eso/solidos";

const LATA_SRC = "/lesson/notebook/cuerpos-2eso/lata-refresco.png";

function LataFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 20} y={y - 30} width={40} height={60} rx={4} fill={`${C.curve}20`} stroke={C.ink} strokeWidth={1.7} />
      <ellipse cx={x} cy={y - 30} rx={20} ry={7} fill="#ffffff" stroke={C.ink} strokeWidth={1.6} />
      <ellipse cx={x} cy={y + 30} rx={20} ry={7} fill={`${C.curve}24`} stroke={C.ink} strokeWidth={1.6} />
      <line x1={x - 16} y1={y - 6} x2={x + 16} y2={y - 6} stroke={C.curve} strokeWidth={1.2} strokeDasharray="3 3" />
    </g>
  );
}

const MIN_R = 1;
const MAX_R = 6;
const MIN_H = 1;
const MAX_H = 8;

type State = { r: number; h: number; bases: 1 | 2; checked: boolean };
const INITIAL: State = { r: 2, h: 3, bases: 2, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    r: Math.round(num(s.r, INITIAL.r, MIN_R, MAX_R)),
    h: Math.round(num(s.h, INITIAL.h, MIN_H, MAX_H)),
    bases: s.bases === 1 ? 1 : 2,
    checked: s.checked === true,
  };
};

/** Reto: aljibe cilíndrico abierto (1 base) con r = 4 cm (base ≈ 50,24 cm²) y h = 5 cm (lateral ≈ 125,6 cm²). */
export function checkCylinderBuild(r: number, h: number, bases: 1 | 2) {
  const aBase = Number((3.14 * r * r).toFixed(2));
  const aLat = Number((2 * 3.14 * r * h).toFixed(2));
  if (r !== 4) {
    return {
      ok: false,
      message: `Con radio r = ${es(r)} cm, la base circular mide ≈ ${es(aBase)} cm², y debe medir ≈ 50,24 cm² (r = 4 cm).`,
    };
  }
  if (h !== 5) {
    return {
      ok: false,
      message: `El radio ya es r = 4 cm, pero con altura h = ${es(h)} cm el área lateral es ≈ ${es(aLat)} cm², y debe ser ≈ 125,6 cm².`,
    };
  }
  if (bases !== 1) {
    return {
      ok: false,
      message: `Las medidas r = 4 cm y h = 5 cm son correctas, pero un aljibe abierto por arriba solo lleva 1 base (con 2 bases sería ≈ ${es(aLat + 2 * aBase)} cm²).`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: con r = 4 cm, h = 5 cm y 1 base, el lateral mide ≈ 125,6 cm², el suelo ≈ 50,24 cm² y el total ≈ 175,84 cm².",
  };
}

const U = 21;
const OX = 76;
const OY = 248;
const { px, py, unx, uny } = board(U, OX, OY);

export default function E52Cilindros() {
  const [state, setState] = useNotebookState("n2e-52", INITIAL, validate);
  const result = state.checked ? checkCylinderBuild(state.r, state.h, state.bases) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "El cilindro como giro",
      beats: 3,
      tutor: {
        say: ["Al girar un rectángulo alrededor de uno de sus lados se forma un cilindro recto."],
        doubts: [
          {
            id: "eje",
            label: "¿Qué determina el radio y la altura?",
            message: "El lado apoyado en el eje es la altura h; el lado perpendicular es el radio r de las bases.",
          },
        ],
      },
    },
    {
      title: "Desarrollo y superficie",
      beats: 3,
      tutor: {
        say: ["La pared lateral desenrollada es un rectángulo de largo 2πr y alto h."],
        doubts: [
          {
            id: "largo",
            label: "¿Por qué mide 2πr?",
            message: "Porque ese borde rodea exactamente la circunferencia de la tapa circular, de longitud 2πr.",
          },
        ],
      },
    },
    {
      title: "Cerrado frente a abierto",
      beats: 3,
      tutor: {
        say: ["Cuenta cuántas tapas circulares tiene el objeto real: dos si es cerrado, una si está abierto por arriba."],
        doubts: [
          {
            id: "tubo",
            label: "¿Y si es un tubo abierto por los dos lados?",
            message: "Entonces no tiene bases: su superficie es solo el área lateral 2πrh.",
          },
        ],
      },
    },
    {
      title: "Reto: construye el aljibe",
      done: solved,
      tutor: {
        say: ["Arrastra la esquina E del rectángulo para fijar el radio y la altura, y decide si el aljibe lleva tapa."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Para que 3,14 · r² ≈ 50,24 necesitas r = 4 cm. Luego 2 · 3,14 · 4 · h ≈ 125,6 te da h = 5 cm.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n2e-52"
      title="Cilindros"
      level="2.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · cuerpo de revolución">El cilindro como giro</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Al girar un <strong>rectángulo</strong> alrededor de uno de sus lados se genera un{" "}
                    <strong>cilindro recto</strong>.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Sus dos <strong>bases</strong> son círculos iguales de radio <strong>r</strong>, y la{" "}
                      <strong>altura h</strong> es el lado pegado al eje.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Si el mismo rectángulo gira sobre el otro lado, <strong>r</strong> y <strong>h</strong> cambian de papel y sale
                      otro cilindro: más ancho y más bajo.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Rectángulo girando alrededor de un eje para formar un cilindro">
                    <Sketch
                      src={LATA_SRC}
                      x={74}
                      y={76}
                      w={68}
                      h={84}
                      fallback={<LataFallback x={74} y={76} />}
                    />
                    <line x1={270} y1={42} x2={270} y2={266} stroke={C.ink} strokeWidth={2} strokeDasharray="6 4" />
                    <text x={270} y={32} textAnchor="middle" fontSize={13} fill={C.muted}>
                      eje de giro
                    </text>
                    {/* Flecha de giro alrededor del eje */}
                    <path d="M236,66 C250,54 290,54 304,66" fill="none" stroke={C.point} strokeWidth={2} />
                    <polygon points="304,66 293,64 300,56" fill={C.point} />

                    <rect x={270} y={84} width={76} height={154} fill={`${C.secant}40`} stroke={C.secant} strokeWidth={2} />
                    {beat >= 1 && (
                      <g>
                        <Round kind="cilindro" cx={270} cy={238} r={76} h={154} color={C.curve} />
                        <text x={308} y={286} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.secant}>
                          r
                        </text>
                        <text x={360} y={166} fontSize={14} fontWeight={600} fill={C.curve}>
                          h
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        {/* El mismo rectángulo girando sobre su lado corto: r y h cambian de papel */}
                        <line x1={110} y1={190} x2={110} y2={300} stroke={C.ink} strokeWidth={1.6} strokeDasharray="6 4" />
                        <Round kind="cilindro" cx={110} cy={278} r={69} h={34} color={C.point} />
                        <rect x={110} y={244} width={69} height={34} fill={`${C.secant}40`} stroke={C.secant} strokeWidth={1.6} />
                        <text x={110} y={182} textAnchor="middle" fontSize={12.5} fill={C.point}>
                          gira sobre el otro lado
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
              <PageHeading eyebrow="Explicar · rectángulo + dos círculos">Desarrollo y superficie</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Al desenrollar la pared lateral aparece un <strong>rectángulo</strong> de altura <strong>h</strong> y base igual al contorno del círculo (<strong>2πr</strong>):
                  </p>
                  <Formula tex="A_{\text{lat}} = 2\pi r h" />
                  <Reveal at={1} beat={beat}>
                    <p>Con las dos bases circulares, el área total es:</p>
                    <Formula tex="A_{\text{total}} = 2\pi r h + 2\pi r^2" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Para r = 3 dm y h = 5 dm (con π ≈ 3,14):</p>
                    <Formula tex="A_{\text{lat}} \approx 94{,}2\text{ dm}^2 \qquad A_{\text{total}} \approx 150{,}72\text{ dm}^2" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Desarrollo plano de un cilindro: rectángulo de 2πr por h y dos círculos">
                    {/* Lateral desenrollado: largo 2π · 34 ≈ 214, alto 108 */}
                    <rect x={120} y={110} width={214} height={108} fill={`${C.curve}20`} stroke={C.curve} strokeWidth={2.2} />
                    <text x={268} y={100} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.ink}>
                      {beat >= 2 ? "2πr ≈ 18,84 dm" : "2πr"}
                    </text>
                    <text x={346} y={169} fontSize={14} fontWeight={600} fill={C.ink}>
                      {beat >= 2 ? "h = 5 dm" : "h"}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <circle cx={170} cy={76} r={34} fill={`${C.secant}2e`} stroke={C.secant} strokeWidth={2} />
                        <circle cx={170} cy={252} r={34} fill={`${C.secant}2e`} stroke={C.secant} strokeWidth={2} />
                        <line x1={170} y1={252} x2={204} y2={252} stroke={C.secant} strokeWidth={1.8} />
                        <text x={214} y={276} fontSize={13} fontWeight={600} fill={C.secant}>
                          {beat >= 2 ? "r = 3 dm" : "r"}
                        </text>
                        <text x={214} y={60} fontSize={13} fill={C.secant}>
                          2 bases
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
              <PageHeading eyebrow="Explicar · ejemplo desarrollado">Cerrado frente a abierto</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Se impermeabilizan el suelo y las paredes de un <strong>aljibe abierto por arriba</strong> de radio{" "}
                    <strong>4 m</strong> y altura <strong>5 m</strong> (con π ≈ 3,14).
                  </p>
                  <Reveal at={0} beat={beat}>
                    <p>1. Pared lateral:</p>
                    <Formula tex="A_{\text{lat}} \approx 2 \cdot 3{,}14 \cdot 4 \cdot 5 = 125{,}6\text{ m}^2" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>2. Solo lleva una base (el suelo):</p>
                    <Formula tex="A_{\text{base}} \approx 3{,}14 \cdot 4^2 = 50{,}24\text{ m}^2" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>3. Total:</p>
                    <Formula tex="A \approx 125{,}6 + 50{,}24 = 175{,}84\text{ m}^2" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comparación entre depósito cerrado (2 bases) y aljibe abierto (1 base)">
                    {/* Cerrado */}
                    <Round kind="cilindro" cx={130} cy={230} r={60} h={132} color={C.muted} />
                    <text x={130} y={300} textAnchor="middle" fontSize={13} fill={C.muted}>
                      cerrado: 2 bases
                    </text>

                    {/* Abierto: paso 1 pared, paso 2 suelo, paso 3 total */}
                    <g>
                      <rect x={270} y={98} width={120} height={132} fill={`${C.curve}30`} />
                      <line x1={270} y1={98} x2={270} y2={230} stroke={C.curve} strokeWidth={2.2} />
                      <line x1={390} y1={98} x2={390} y2={230} stroke={C.curve} strokeWidth={2.2} />
                      <path d="M270,230 A60,22.8 0 0 0 390,230" fill={beat >= 1 ? `${C.secant}55` : "none"} stroke={C.curve} strokeWidth={2.2} />
                      <path d="M270,230 A60,22.8 0 0 1 390,230" fill={beat >= 1 ? `${C.secant}55` : "none"} stroke={C.curve} strokeWidth={1.2} strokeDasharray="4 4" />
                      <ellipse cx={330} cy={98} rx={60} ry={22.8} fill="#ffffff" stroke={C.curve} strokeWidth={1.8} strokeDasharray="5 4" />
                      <text x={330} y={102} textAnchor="middle" fontSize={12} fill={C.muted}>
                        sin tapa
                      </text>
                      <text x={398} y={170} fontSize={13} fontWeight={600} fill={C.curve}>
                        ≈ 125,6 m²
                      </text>
                      {beat >= 1 && (
                        <text x={330} y={276} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.secant}>
                          suelo ≈ 50,24 m²
                        </text>
                      )}
                      <text x={330} y={300} textAnchor="middle" fontSize={13} fill={C.curve}>
                        abierto: 1 base
                      </text>
                    </g>

                    {beat >= 2 && (
                      <text x={330} y={56} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.tangent}>
                        total ≈ 175,84 m²
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const { r, h, bases } = state;
        const col = solved ? C.tangent : C.curve;
        // Cilindro generado a escala fija y sin deformar: 14 px por cm en radio y en altura.
        const cylX = 356;
        const cylY = 250;
        const rPx = r * 14;
        const hPx = h * 14;
        const lidRy = rPx * 0.36;
        const toggleLid = () => setState((s) => ({ ...s, bases: s.bases === 2 ? 1 : 2, checked: false }));

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Construye el aljibe</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Construye un aljibe abierto por arriba (con <strong>π ≈ 3,14</strong>) cuya base mida{" "}
                  <strong>≈ 50,24 cm²</strong> y cuya pared lateral mida <strong>≈ 125,6 cm²</strong>. Arrastra{" "}
                  <strong>E</strong> para fijar radio y altura.
                </p>
                <Note tone="blue">Cada división de la cuadrícula vale 1 cm. Pulsa la tapa del cilindro para quitarla o ponerla.</Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: rectángulo generador y cilindro abierto o cerrado">
                  <g pointerEvents="none">
                    <GridLines u={U} ox={OX} oy={OY} cols={6} rows={8} />
                    <line x1={px(0)} x2={px(0)} y1={py(8.4)} y2={py(0) + 10} stroke={C.ink} strokeWidth={2} strokeDasharray="7 4" />
                    <text x={px(0)} y={py(8.4) - 6} textAnchor="middle" fontSize={12} fill={C.muted}>
                      eje
                    </text>

                    <rect
                      x={px(0)}
                      y={py(h)}
                      width={r * U}
                      height={h * U}
                      fill={`${C.secant}33`}
                      stroke={C.secant}
                      strokeWidth={2.2}
                    />
                    <text x={px(r / 2)} y={OY + 20} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.point}>
                      r = {es(r)} cm
                    </text>
                    <text x={OX - 10} y={py(h / 2) + 4} textAnchor="end" fontSize={13} fontWeight={600} fill={C.point}>
                      h = {es(h)} cm
                    </text>

                    {/* Cilindro generado a escala fija */}
                    <rect x={cylX - rPx} y={cylY - hPx} width={2 * rPx} height={hPx} fill={`${col}18`} />
                    <line x1={cylX - rPx} x2={cylX - rPx} y1={cylY} y2={cylY - hPx} stroke={col} strokeWidth={2.1} />
                    <line x1={cylX + rPx} x2={cylX + rPx} y1={cylY} y2={cylY - hPx} stroke={col} strokeWidth={2.1} />
                    <path d={`M${cylX - rPx},${cylY} A${rPx},${lidRy} 0 0 0 ${cylX + rPx},${cylY}`} fill={`${C.secant}28`} stroke={col} strokeWidth={2.1} />
                    <path d={`M${cylX - rPx},${cylY} A${rPx},${lidRy} 0 0 1 ${cylX + rPx},${cylY}`} fill={`${C.secant}28`} stroke={col} strokeWidth={1.1} strokeDasharray="4 4" />
                  </g>

                  {/* Tapa de arriba: se pulsa para quitarla o ponerla */}
                  <g
                    role="button"
                    tabIndex={0}
                    aria-label={bases === 2 ? "Quitar la tapa de arriba" : "Poner la tapa de arriba"}
                    aria-pressed={bases === 2}
                    data-notebook-interactive="true"
                    style={{ cursor: "pointer" }}
                    onClick={toggleLid}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        toggleLid();
                      }
                    }}
                  >
                    <ellipse cx={cylX} cy={cylY - hPx} rx={Math.max(rPx, 22)} ry={Math.max(lidRy, 14)} fill="transparent" />
                    {bases === 2 ? (
                      <ellipse cx={cylX} cy={cylY - hPx} rx={rPx} ry={lidRy} fill={`${col}30`} stroke={col} strokeWidth={2.1} />
                    ) : (
                      <ellipse cx={cylX} cy={cylY - hPx} rx={rPx} ry={lidRy} fill="#ffffff" stroke={col} strokeWidth={1.6} strokeDasharray="5 4" />
                    )}
                  </g>
                  <text x={cylX} y={cylY + lidRy + 22} textAnchor="middle" fontSize={13} fill={col} pointerEvents="none">
                    {bases === 2 ? "con tapa: 2 bases" : "sin tapa: 1 base"}
                  </text>

                  <DraggablePoint
                    x={px(r)}
                    y={py(h)}
                    label="Esquina E (radio y altura)"
                    color={solved ? C.tangent : C.point}
                    step={U}
                    onMove={(mx, my) => {
                      const nextR = Math.max(MIN_R, Math.min(MAX_R, Math.round(unx(mx))));
                      const nextH = Math.max(MIN_H, Math.min(MAX_H, Math.round(uny(my))));
                      setState((s) => ({ ...s, r: nextR, h: nextH, checked: false }));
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

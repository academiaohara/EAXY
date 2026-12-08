"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";
import { Solid } from "../naturales-1eso/solidos";

const CAJA_SRC = "/lesson/notebook/cuerpos-2eso/caja-zapatos.png";

function CajaFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <polygon
        points={`${x - 32},${y - 8} ${x + 12},${y - 8} ${x + 30},${y - 22} ${x - 14},${y - 22}`}
        fill={`${C.curve}26`}
        stroke={C.ink}
        strokeWidth={1.6}
      />
      <rect x={x - 32} y={y - 8} width={44} height={24} fill={`${C.curve}18`} stroke={C.ink} strokeWidth={1.6} />
      <polygon
        points={`${x + 12},${y - 8} ${x + 30},${y - 22} ${x + 30},${y + 2} ${x + 12},${y + 16}`}
        fill={`${C.point}20`}
        stroke={C.ink}
        strokeWidth={1.6}
      />
    </g>
  );
}

const FIXED_B = 3;
const MIN_A = 1;
const MAX_A = 7;
const MIN_H = 1;
const MAX_H = 7;

type State = { a: number; h: number; checked: boolean };
const INITIAL: State = { a: 2, h: 3, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    a: Math.round(num(s.a, INITIAL.a, MIN_A, MAX_A)),
    h: Math.round(num(s.h, INITIAL.h, MIN_H, MAX_H)),
    checked: s.checked === true,
  };
};

/** Reto: ortoedro de fondo fijo b = 3 cm, base de 12 cm² (a = 4 cm) y área total 94 cm² (h = 5 cm). */
export function checkPrismBox(a: number, h: number) {
  const baseArea = a * FIXED_B;
  const latArea = 2 * (a + FIXED_B) * h;
  const totalArea = 2 * baseArea + latArea;
  if (a !== 4) {
    return {
      ok: false,
      message: `Con ancho a = ${es(a)} cm y fondo ${FIXED_B} cm, cada base mide ${es(baseArea)} cm², y debe medir 12 cm².`,
    };
  }
  if (h !== 5) {
    return {
      ok: false,
      message: `La base ya mide 4 × 3 cm (12 cm²), pero con altura h = ${es(h)} cm el área total es ${es(totalArea)} cm², y debe ser 94 cm².`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: con a = 4 cm, b = 3 cm y h = 5 cm, cada base mide 12 cm², el lateral 70 cm² y el total 2(12 + 20 + 15) = 94 cm².",
  };
}

const U = 21;
const OX = 80;
const OY = 252;

export default function E50Prismas() {
  const [state, setState] = useNotebookState("n2e-50", INITIAL, validate);
  const result = state.checked ? checkPrismBox(state.a, state.h) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Área lateral y área total",
      beats: 3,
      tutor: {
        say: ["El área lateral de un prisma recto es el perímetro de la base por su altura."],
        doubts: [
          {
            id: "desarrollo",
            label: "¿Por qué el lateral es un rectángulo?",
            message: "Al abrir el prisma, todas las caras laterales quedan alineadas formando un único rectángulo de largo P_base y alto h.",
          },
        ],
      },
    },
    {
      title: "Ortoedro y cubo",
      beats: 3,
      tutor: {
        say: ["Un ortoedro tiene tres pares de caras iguales; un cubo tiene seis cuadrados iguales."],
        doubts: [
          {
            id: "pares",
            label: "¿Por qué se multiplica por 2?",
            message: "Porque la cara de delante es igual que la de detrás, la derecha igual que la izquierda y la de arriba igual que la de abajo.",
          },
        ],
      },
    },
    {
      title: "Un prisma de base rombo",
      beats: 3,
      tutor: {
        say: ["Calcula primero el lado del rombo con Pitágoras para hallar su perímetro."],
        doubts: [
          {
            id: "pitagoras",
            label: "¿De dónde salen 4 y 3?",
            message: "Las diagonales de un rombo se cortan por la mitad en ángulo recto: 8 : 2 = 4 cm y 6 : 2 = 3 cm.",
          },
        ],
      },
    },
    {
      title: "Reto: diseña el ortoedro",
      done: solved,
      tutor: {
        say: ["Ajusta el ancho a para que la base mida 12 cm² y la altura h hasta que el área total sea 94 cm²."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Con fondo 3 cm, a · 3 = 12 te da a = 4 cm. Después usa 2(4 · 3 + 4h + 3h) = 94.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n2e-50"
      title="Área de prismas"
      level="2.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const sx = 230;
          const sy = 96;
          const sw = 56;
          const sh = 104;
          const triH = 48;
          return (
            <>
              <PageHeading eyebrow="Explicar · desarrollo de un prisma recto">Área lateral y área total</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    El <strong>área total</strong> de un poliedro es la suma de las áreas de todas sus caras.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Al abrir un prisma recto, las caras laterales forman un rectángulo de base{" "}
                      <strong>
                        P<sub>base</sub>
                      </strong>{" "}
                      y altura <strong>h</strong>:
                    </p>
                    <Formula tex="A_{\text{lat}} = P_{\text{base}} \cdot h" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Sumando las dos bases iguales resulta el área total:</p>
                    <Formula tex="A_{\text{total}} = A_{\text{lat}} + 2A_{\text{base}}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Prisma triangular y su desarrollo plano">
                    <Solid kind="prisma" n={3} cx={104} cy={220} r={54} h={112} color={C.curve} />
                    <text x={104} y={258} textAnchor="middle" fontSize={13} fill={C.muted}>
                      prisma recto
                    </text>

                    {beat >= 1 && (
                      <g>
                        {[0, 1, 2].map((k) => (
                          <rect
                            key={k}
                            x={sx + k * sw}
                            y={sy}
                            width={sw}
                            height={sh}
                            fill={`${C.curve}22`}
                            stroke={C.curve}
                            strokeWidth={2}
                          />
                        ))}
                        <path
                          d={`M${sx},${sy + sh + 12} V${sy + sh + 20} H${sx + 3 * sw} V${sy + sh + 12}`}
                          fill="none"
                          stroke={C.curve}
                          strokeWidth={1.6}
                        />
                        <text x={sx + 1.5 * sw} y={sy + sh + 38} textAnchor="middle" fontSize={14} fill={C.curve}>
                          perímetro de la base
                        </text>
                        <path
                          d={`M${sx + 3 * sw + 10},${sy} H${sx + 3 * sw + 18} V${sy + sh} H${sx + 3 * sw + 10}`}
                          fill="none"
                          stroke={C.ink}
                          strokeWidth={1.6}
                        />
                        <text x={sx + 3 * sw + 26} y={sy + sh / 2 + 5} fontSize={15} fill={C.ink}>
                          h
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <polygon
                          points={`${sx + sw},${sy} ${sx + 2 * sw},${sy} ${sx + 1.5 * sw},${sy - triH}`}
                          fill={`${C.secant}33`}
                          stroke={C.secant}
                          strokeWidth={2}
                        />
                        <polygon
                          points={`${sx + sw},${sy + sh} ${sx + 2 * sw},${sy + sh} ${sx + 1.5 * sw},${sy + sh + triH}`}
                          fill={`${C.secant}33`}
                          stroke={C.secant}
                          strokeWidth={2}
                        />
                        <text x={sx + 1.5 * sw} y={sy - triH - 8} textAnchor="middle" fontSize={13} fill={C.secant}>
                          2 bases iguales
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
          const u = 18;
          const a = 6 * u;
          const b = 3 * u;
          const c = 2 * u;
          const x0 = 148;
          const y0 = 108;
          return (
            <>
              <PageHeading eyebrow="Explicar · tres pares de caras">Ortoedro y cubo</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Un <strong>ortoedro</strong> (como una caja de zapatos) tiene aristas <strong>a</strong>,{" "}
                    <strong>b</strong> y <strong>c</strong>, con dos caras de cada pareja:
                  </p>
                  <Formula tex="A = 2(ab + ac + bc)" />
                  <Reveal at={1} beat={beat}>
                    <p>Para a = 6 cm, b = 3 cm y c = 2 cm:</p>
                    <Formula tex="A = 2(6 \cdot 3 + 6 \cdot 2 + 3 \cdot 2) = 72\text{ cm}^2" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Si las tres aristas son iguales (<strong>cubo</strong> de arista a), las 6 caras son cuadrados iguales:
                    </p>
                    <Formula tex="A = 6a^2" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Caja de zapatos, desarrollo del ortoedro y cubo">
                    <Sketch
                      src={CAJA_SRC}
                      x={72}
                      y={66}
                      w={84}
                      h={64}
                      fallback={<CajaFallback x={72} y={66} />}
                    />
                    <text x={72} y={114} textAnchor="middle" fontSize={12} fill={C.muted}>
                      6 × 3 × 2 cm
                    </text>

                    {beat >= 1 && (
                      <g>
                        {/* Tira central: ab, bc, ab, bc */}
                        <rect x={x0} y={y0} width={a} height={b} fill={`${C.curve}26`} stroke={C.curve} strokeWidth={1.8} />
                        <rect x={x0 + a} y={y0} width={c} height={b} fill={`${C.secant}26`} stroke={C.secant} strokeWidth={1.8} />
                        <rect x={x0 + a + c} y={y0} width={a} height={b} fill={`${C.curve}26`} stroke={C.curve} strokeWidth={1.8} />
                        <rect x={x0 + 2 * a + c} y={y0} width={c} height={b} fill={`${C.secant}26`} stroke={C.secant} strokeWidth={1.8} />
                        {/* Tapas ac arriba y abajo */}
                        <rect x={x0} y={y0 - c} width={a} height={c} fill={`${C.point}24`} stroke={C.point} strokeWidth={1.8} />
                        <rect x={x0} y={y0 + b} width={a} height={c} fill={`${C.point}24`} stroke={C.point} strokeWidth={1.8} />

                        <text x={x0 + a / 2} y={y0 + b / 2 + 5} textAnchor="middle" fontSize={13} fill={C.curve}>
                          6·3
                        </text>
                        <text x={x0 + a + c / 2} y={y0 + b / 2 + 5} textAnchor="middle" fontSize={12} fill={C.secant}>
                          3·2
                        </text>
                        <text x={x0 + a + c + a / 2} y={y0 + b / 2 + 5} textAnchor="middle" fontSize={13} fill={C.curve}>
                          6·3
                        </text>
                        <text x={x0 + 2 * a + 1.5 * c} y={y0 + b / 2 + 5} textAnchor="middle" fontSize={12} fill={C.secant}>
                          3·2
                        </text>
                        <text x={x0 + a / 2} y={y0 - c / 2 + 5} textAnchor="middle" fontSize={13} fill={C.point}>
                          6·2
                        </text>
                        <text x={x0 + a / 2} y={y0 + b + c / 2 + 5} textAnchor="middle" fontSize={13} fill={C.point}>
                          6·2
                        </text>
                        <text x={292} y={y0 + b + c + 24} textAnchor="middle" fontSize={14} fill={C.ink}>
                          2(18 + 12 + 6) = 72 cm²
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <Solid kind="prisma" n={4} cx={78} cy={268} r={34} h={46} color={C.tangent} />
                        <text x={78} y={298} textAnchor="middle" fontSize={13} fill={C.tangent}>
                          a = 5 dm: 6 · 5² = 150 dm²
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
          const rx = 118;
          const ry = 160;
          const dx = 54;
          const dy = 72;
          return (
            <>
              <PageHeading eyebrow="Explicar · ejemplo desarrollado">Un prisma de base rombo</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Las bases de un prisma recto de altura <strong>10 cm</strong> son rombos de diagonales{" "}
                    <strong>8 cm</strong> y <strong>6 cm</strong>.
                  </p>
                  <Reveal at={0} beat={beat}>
                    <p>1. Lado del rombo por Pitágoras (semidiagonales 4 y 3):</p>
                    <Formula tex="l = \sqrt{4^2 + 3^2} = 5\text{ cm}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>2. Área de la base y área lateral:</p>
                    <Formula tex="A_{\text{base}} = \dfrac{8 \cdot 6}{2} = 24\text{ cm}^2 \qquad A_{\text{lat}} = (4 \cdot 5) \cdot 10 = 200\text{ cm}^2" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>3. Área total:</p>
                    <Formula tex="A_{\text{total}} = 200 + 2 \cdot 24 = 248\text{ cm}^2" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Base en forma de rombo y prisma recto">
                    {/* Rombo base */}
                    <polygon
                      points={`${rx},${ry - dy} ${rx + dx},${ry} ${rx},${ry + dy} ${rx - dx},${ry}`}
                      fill={`${C.curve}16`}
                      stroke={C.curve}
                      strokeWidth={2}
                    />
                    <line x1={rx - dx} y1={ry} x2={rx + dx} y2={ry} stroke={C.muted} strokeDasharray="4 4" />
                    <line x1={rx} y1={ry - dy} x2={rx} y2={ry + dy} stroke={C.muted} strokeDasharray="4 4" />
                    {/* Triángulo rectángulo 3-4-5 */}
                    <polygon
                      points={`${rx},${ry} ${rx + dx},${ry} ${rx},${ry - dy}`}
                      fill={`${C.point}24`}
                      stroke={C.point}
                      strokeWidth={2.2}
                    />
                    <rect x={rx} y={ry - 10} width={10} height={10} fill="none" stroke={C.point} strokeWidth={1.4} />
                    <text x={rx + dx / 2} y={ry + 18} textAnchor="middle" fontSize={14} fill={C.point}>
                      3 cm
                    </text>
                    <text x={rx - 10} y={ry - dy / 2 + 4} textAnchor="end" fontSize={14} fill={C.point}>
                      4 cm
                    </text>
                    <text x={rx + dx / 2 + 12} y={ry - dy / 2 - 4} fontSize={14} fontWeight={600} fill={C.point}>
                      l = 5 cm
                    </text>

                    {beat >= 1 && (
                      <g>
                        {/* Prisma de base rombo en perspectiva: 4 caras laterales de 5 × 10 */}
                        <polygon points="300,98 358,122 358,272 300,248" fill={`${C.curve}26`} />
                        <polygon points="358,122 416,98 416,248 358,272" fill={`${C.curve}1a`} />
                        <polygon
                          points="300,248 358,224 416,248 358,272"
                          fill={beat >= 2 ? `${C.secant}40` : "none"}
                          stroke={C.curve}
                          strokeWidth={1.8}
                        />
                        <polygon
                          points="300,98 358,74 416,98 358,122"
                          fill={beat >= 2 ? `${C.secant}40` : "none"}
                          stroke={C.curve}
                          strokeWidth={2}
                        />
                        <line x1={300} y1={98} x2={300} y2={248} stroke={C.curve} strokeWidth={2} />
                        <line x1={358} y1={122} x2={358} y2={272} stroke={C.curve} strokeWidth={2} />
                        <line x1={416} y1={98} x2={416} y2={248} stroke={C.curve} strokeWidth={2} />
                        <line x1={358} y1={74} x2={358} y2={224} stroke={C.curve} strokeWidth={1.2} strokeDasharray="5 4" strokeOpacity={0.6} />
                        <text x={426} y={178} fontSize={14} fill={C.ink}>
                          10 cm
                        </text>
                        <text x={358} y={298} textAnchor="middle" fontSize={14} fontWeight={600} fill={beat >= 2 ? C.secant : C.curve}>
                          {beat >= 2 ? "2 bases de 24 cm²" : "4 caras de 5 × 10 cm"}
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const { a, h } = state;
        const wPx = a * U;
        const hPx = h * U;
        const dx = 28;
        const dy = -20;
        const col = solved ? C.tangent : C.curve;

        // Mini desarrollo a escala fija (8 px/cm) a la derecha
        const nu = 8;
        const na = a * nu;
        const nb = FIXED_B * nu;
        const nh = h * nu;
        const nx0 = 290;
        const ny0 = 152 - nh / 2;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Diseña el ortoedro</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Construye un ortoedro de fondo fijo <strong>b = 3 cm</strong> tal que cada{" "}
                  <strong>base mida 12 cm²</strong> y el <strong>área total sea 94 cm²</strong>. Arrastra las asas para fijar el ancho <strong>a</strong> y la altura <strong>h</strong>.
                </p>
                <Note tone="blue">Cada división de la cuadrícula vale 1 cm. El desarrollo de la derecha sigue tus medidas.</Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: ortoedro de fondo 3 cm con ancho a y altura h arrastrables">
                  {/* Cuadrícula fija 1..7 cm */}
                  <g pointerEvents="none">
                    {Array.from({ length: 8 }, (_, k) => (
                      <g key={k}>
                        <line x1={OX + k * U} y1={OY - 7 * U} x2={OX + k * U} y2={OY} stroke="#e3e5f3" strokeWidth={1.1} />
                        <line x1={OX} y1={OY - k * U} x2={OX + 7 * U} y2={OY - k * U} stroke="#e3e5f3" strokeWidth={1.1} />
                      </g>
                    ))}
                  </g>

                  {/* Ortoedro 3D a escala fija */}
                  <g pointerEvents="none">
                    {/* Cara trasera (aristas ocultas) */}
                    <line x1={OX + dx} y1={OY + dy} x2={OX + dx + wPx} y2={OY + dy} stroke={col} strokeWidth={1.2} strokeDasharray="4 4" strokeOpacity={0.55} />
                    <line x1={OX + dx} y1={OY + dy} x2={OX + dx} y2={OY - hPx + dy} stroke={col} strokeWidth={1.2} strokeDasharray="4 4" strokeOpacity={0.55} />
                    <line x1={OX} y1={OY} x2={OX + dx} y2={OY + dy} stroke={col} strokeWidth={1.2} strokeDasharray="4 4" strokeOpacity={0.55} />
                    {/* Cara superior */}
                    <polygon
                      points={`${OX},${OY - hPx} ${OX + wPx},${OY - hPx} ${OX + wPx + dx},${OY - hPx + dy} ${OX + dx},${OY - hPx + dy}`}
                      fill={`${col}28`}
                      stroke={col}
                      strokeWidth={2}
                    />
                    {/* Cara lateral derecha */}
                    <polygon
                      points={`${OX + wPx},${OY - hPx} ${OX + wPx + dx},${OY - hPx + dy} ${OX + wPx + dx},${OY + dy} ${OX + wPx},${OY}`}
                      fill={`${col}1c`}
                      stroke={col}
                      strokeWidth={2}
                    />
                    {/* Cara frontal */}
                    <rect x={OX} y={OY - hPx} width={wPx} height={hPx} fill={`${col}14`} stroke={col} strokeWidth={2.2} />

                    {/* Rótulos por fuera */}
                    <text x={OX + wPx / 2} y={OY + 30} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.point}>
                      a = {es(a)} cm
                    </text>
                    <text x={OX - 14} y={OY - hPx / 2 + 5} textAnchor="end" fontSize={14} fontWeight={600} fill={C.point}>
                      h = {es(h)} cm
                    </text>
                    <text x={OX + wPx + dx + 8} y={OY + dy / 2 + 4} fontSize={13} fill={C.curve}>
                      b = 3 cm
                    </text>
                  </g>

                  {/* Mini desarrollo plano en vivo */}
                  <g pointerEvents="none">
                    <text x={375} y={42} textAnchor="middle" fontSize={13} fill={C.muted}>
                      desarrollo plano
                    </text>
                    <rect x={nx0} y={ny0} width={na} height={nh} fill={`${col}22`} stroke={col} strokeWidth={1.4} />
                    <rect x={nx0 + na} y={ny0} width={nb} height={nh} fill={`${col}14`} stroke={col} strokeWidth={1.4} />
                    <rect x={nx0 + na + nb} y={ny0} width={na} height={nh} fill={`${col}22`} stroke={col} strokeWidth={1.4} />
                    <rect x={nx0 + 2 * na + nb} y={ny0} width={nb} height={nh} fill={`${col}14`} stroke={col} strokeWidth={1.4} />
                    <rect x={nx0} y={ny0 - nb} width={na} height={nb} fill={`${C.secant}2a`} stroke={C.secant} strokeWidth={1.5} />
                    <rect x={nx0} y={ny0 + nh} width={na} height={nb} fill={`${C.secant}2a`} stroke={C.secant} strokeWidth={1.5} />
                  </g>

                  {/* Asas arrastrables */}
                  <DraggablePoint
                    x={OX + wPx}
                    y={OY}
                    label="Ancho a"
                    color={solved ? C.tangent : C.point}
                    step={U}
                    onMove={(mx) => {
                      const nextA = Math.max(MIN_A, Math.min(MAX_A, Math.round((mx - OX) / U)));
                      setState((s) => ({ ...s, a: nextA, checked: false }));
                    }}
                  />
                  <DraggablePoint
                    x={OX}
                    y={OY - hPx}
                    label="Altura h"
                    color={solved ? C.tangent : C.point}
                    step={U}
                    onMove={(_, my) => {
                      const nextH = Math.max(MIN_H, Math.min(MAX_H, Math.round((OY - my) / U)));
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

"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";
import { Round, Solid } from "../naturales-1eso/solidos";

import { hsub } from "../svg-sub";
const DEPOSITO_SRC = "/lesson/notebook/cuerpos-vol-3eso/deposito-cilindrico.png";

function DepositoFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <rect x={x - 28} y={y - 30} width={56} height={60} fill="#dbeafe" stroke={C.ink} strokeWidth={1.7} />
      <ellipse cx={x} cy={y - 30} rx={28} ry={8} fill="#eff6ff" stroke={C.ink} strokeWidth={1.7} />
      <ellipse cx={x} cy={y + 30} rx={28} ry={8} fill="#bfdbfe" stroke={C.ink} strokeWidth={1.7} />
      <rect x={x - 8} y={y - 36} width={16} height={6} rx={2} fill="#93c5fd" stroke={C.ink} strokeWidth={1.4} />
      <path d={`M${x + 28},${y + 14} H${x + 38} V${y + 20}`} fill="none" stroke={C.ink} strokeWidth={2} strokeLinecap="round" />
    </g>
  );
}

const MIN_R = 1;
const MAX_R = 6;
const MIN_H = 1;
const MAX_H = 12;

type State = { r: number; h: number; checked: boolean };
const INITIAL: State = { r: 2, h: 6, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    r: Math.round(num(s.r, INITIAL.r, MIN_R, MAX_R)),
    h: Math.round(num(s.h, INITIAL.h, MIN_H, MAX_H)),
    checked: s.checked === true,
  };
};

/**
 * Reto: depósito cilíndrico de radio r (dm) y altura h (dm) con capacidad 282,6 l = 282,6 dm³ (π ≈ 3,14).
 * Solución entera única en el rango: r = 3 dm, h = 10 dm.
 */
export function checkCylinderTank(r: number, h: number) {
  const vol = Math.round(3.14 * r * r * h * 100) / 100;
  if (r === 3 && h === 10) {
    return {
      ok: true,
      message: "Conseguido: con r = 3 dm y h = 10 dm, V = 3,14 · 3² · 10 = 282,6 dm³ = 282,6 l.",
    };
  }
  if (vol < 282.6) {
    return {
      ok: false,
      message: `Con r = ${r} dm y h = ${h} dm, V = ${es(vol, 2)} l. Falta capacidad para llegar a 282,6 l.`,
    };
  }
  return {
    ok: false,
    message: `Con r = ${r} dm y h = ${h} dm, V = ${es(vol, 2)} l. Te pasas de 282,6 l: reduce el radio o la altura.`,
  };
}

const CX = 240;
const CY = 266;
const R_SCALE = 18; // 1 dm = 18 px en radio (max 108 px)
const H_SCALE = 15; // 1 dm = 15 px en altura (max 180 px)

export default function T62VolumenPrismaCilindro() {
  const [state, setState] = useNotebookState("n3e-62", INITIAL, validate);
  const result = state.checked ? checkCylinderTank(state.r, state.h) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Área de la base por la altura",
      beats: 3,
      tutor: {
        say: ["Todo prisma o cilindro —recto u oblicuo— tiene volumen igual al área de su base por la altura perpendicular."],
        doubts: [
          {
            id: "cavalieri",
            label: "¿Por qué vale también si está inclinado?",
            message: "Cada sección paralela a la base mantiene exactamente el mismo área; deslizar las capas no cambia el volumen total.",
          },
        ],
      },
    },
    {
      title: "Ejemplos de prisma y cilindro",
      beats: 3,
      tutor: {
        say: ["Calcula primero el área del polígono o círculo de la base y multiplica por la altura."],
        doubts: [
          {
            id: "cuadrado",
            label: "¿En el cilindro se multiplica por 2r o por r²?",
            message: "Siempre por r²: el área del círculo es π · r², nunca 2πr.",
          },
        ],
      },
    },
    {
      title: "Capacidad: de dm³ a litros",
      beats: 3,
      tutor: {
        say: ["Recuerda la equivalencia directa: 1 dm³ equivale exactamente a 1 litro."],
        doubts: [
          {
            id: "unidades",
            label: "¿Conviene pasar las medidas a decímetros?",
            message: "Sí: si pasas centímetros a decímetros antes de multiplicar, el volumen sale ya en dm³ = litros.",
          },
        ],
      },
    },
    {
      title: "Reto: depósito de 282,6 litros",
      done: solved,
      tutor: {
        say: ["Arrastra el radio R y la altura H (en dm) hasta que V = 3,14 · r² · h = 282,6 l."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Divide 282,6 : 3,14 = 90. Busca enteros r y h con r² · h = 90.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-62"
      title="Volumen del prisma y del cilindro"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar; dos bases iguales y paralelas">Área de la base por la altura</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Si cortas un prisma o un cilindro con un plano paralelo a la base, la sección es igual a la base. Su volumen es el producto de la base por la altura:
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="V_{\text{prisma}} = A_{\text{base}} \cdot h \qquad V_{\text{ortoedro}} = a \cdot b \cdot c" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>En el cilindro, la base es un círculo de radio r:</p>
                    <Formula tex="V_{\text{cilindro}} = \pi r^2 \cdot h" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Prisma recto, prisma oblicuo y cilindro de igual base y altura">
                    <Solid kind="prisma" n={4} cx={102} cy={236} r={54} h={138} color={C.curve} />
                    <text x={102} y={278} textAnchor="middle" fontSize={13} fill={C.curve}>
                      Prisma recto
                    </text>

                    {beat >= 1 && (
                      <g>
                        {/* Prisma oblicuo con capas paralelas */}
                        <polygon points="184,236 250,236 286,98 220,98" fill={`${C.secant}1e`} stroke={C.secant} strokeWidth={2} />
                        <line x1={196} y1={190} x2={262} y2={190} stroke={C.secant} strokeWidth={1.3} strokeDasharray="4 3" />
                        <line x1={208} y1={144} x2={274} y2={144} stroke={C.secant} strokeWidth={1.3} strokeDasharray="4 3" />
                        <text x={232} y={278} textAnchor="middle" fontSize={13} fill={C.secant}>
                          Mismo V = A<tspan fontSize={10} dy={2}>base</tspan><tspan dy={-2}> · h</tspan>
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <Round kind="cilindro" cx={376} cy={236} r={52} h={138} color={C.tangent} />
                        <text x={376} y={278} textAnchor="middle" fontSize={13} fill={C.tangent}>
                          {hsub("Cilindro: πr² · h")}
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
              <PageHeading eyebrow="Explicar; paso a paso">Ejemplos de prisma y cilindro</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    <strong>1. Prisma triangular:</strong> base triángulo rectángulo de catetos 3 cm y 4 cm, y altura 10 cm.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="A_{\text{base}} = \dfrac{3 \cdot 4}{2} = 6\,\text{cm}^2 \;\Rightarrow\; V = 6 \cdot 10 = 60\,\text{cm}^3" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      <strong>2. Cilindro:</strong> radio 5 cm y altura 8 cm:
                    </p>
                    <Formula tex="V = \pi \cdot 5^2 \cdot 8 = 200\pi \approx 628\,\text{cm}^3" />
                    <Note tone="red">El radio va al cuadrado (5² = 25), no multiplicado por 2.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Prisma triangular y cilindro con sus dimensiones">
                    <Solid kind="prisma" n={3} cx={126} cy={226} r={62} h={132} color={C.curve} />
                    <text x={126} y={262} textAnchor="middle" fontSize={13} fill={C.curve}>
                      {hsub("base: 3 · 4 / 2 = 6 cm²")}
                    </text>
                    <text x={126} y={282} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink}>
                      {hsub("h = 10 cm → V = 60 cm³")}
                    </text>

                    {beat >= 2 && (
                      <g>
                        <Round kind="cilindro" cx={344} cy={226} r={58} h={132} color={C.tangent} />
                        <line x1={344} y1={226} x2={402} y2={226} stroke={C.point} strokeWidth={2} />
                        <text x={373} y={216} textAnchor="middle" fontSize={13} fill={C.point}>
                          r = 5 cm
                        </text>
                        <text x={274} y={162} textAnchor="end" fontSize={13} fill={C.tangent}>
                          h = 8 cm
                        </text>
                        <text x={344} y={266} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.tangent}>
                          {hsub("V = 200π ≈ 628 cm³")}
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
              <PageHeading eyebrow="Explicar; 1 dm³ = 1 litro">Capacidad: de dm³ a litros</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Un depósito con forma de ortoedro mide <strong>20 cm × 30 cm × 50 cm</strong>. ¿Cuántos litros caben?
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>Pasamos primero cada arista a decímetros (1 dm = 10 cm):</p>
                    <Formula tex="2\,\text{dm} \cdot 3\,\text{dm} \cdot 5\,\text{dm} = 30\,\text{dm}^3 = 30\,\text{l}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Y un depósito cilíndrico de radio 3 dm y altura 5 dm:</p>
                    <Formula tex="V \approx 3{,}14 \cdot 3^2 \cdot 5 = 141{,}3\,\text{dm}^3 = 141{,}3\,\text{l}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Depósito ortoédrico y depósito cilíndrico con sus capacidades en litros">
                    <g>
                      <rect x={48} y={108} width={118} height={96} fill={`${C.curve}1c`} stroke={C.curve} strokeWidth={2} />
                      <polygon points="48,108 82,78 200,78 166,108" fill={`${C.curve}2e`} stroke={C.curve} strokeWidth={2} />
                      <polygon points="166,108 200,78 200,174 166,204" fill={`${C.curve}24`} stroke={C.curve} strokeWidth={2} />
                      <text x={107} y={224} textAnchor="middle" fontSize={13} fill={C.ink}>
                        5 dm (50 cm)
                      </text>
                      <text x={196} y={198} fontSize={12} fill={C.ink}>
                        3 dm
                      </text>
                      <text x={38} y={160} textAnchor="end" fontSize={12} fill={C.ink}>
                        2 dm
                      </text>
                      {beat >= 1 && (
                        <text x={122} y={252} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.tangent}>
                          {hsub("30 dm³ = 30 l")}
                        </text>
                      )}
                    </g>

                    {beat >= 2 && (
                      <g>
                        <Sketch
                          src={DEPOSITO_SRC}
                          x={348}
                          y={146}
                          w={136}
                          h={136}
                          fallback={
                            <g transform="translate(348 146) scale(1.7) translate(-348 -146)">
                              <DepositoFallback x={348} y={146} />
                            </g>
                          }
                        />
                        <text x={348} y={248} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.curve}>
                          r = 3 dm, h = 5 dm → 141,3 l
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const rPx = state.r * R_SCALE;
        const hPx = state.h * H_SCALE;
        const cylColor = solved ? C.tangent : C.curve;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Depósito de 282,6 litros</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Arrastra el <strong>radio (R)</strong> y la <strong>altura (H)</strong> (en decímetros) para construir un depósito cilíndrico de{" "}
                  <strong>282,6 litros</strong> (usa π ≈ 3,14).
                </p>
                <Note tone="blue">
                  Medidas actuales: r = {state.r} dm · h = {state.h} dm. Cada paso equivale a 1 dm.
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: depósito cilíndrico con radio y altura ajustables">
                  {/* Regla vertical de altura (0..12 dm) */}
                  <g pointerEvents="none">
                    <line x1={74} y1={CY} x2={74} y2={CY - MAX_H * H_SCALE} stroke="#cbd5e1" strokeWidth={1.6} />
                    {[0, 3, 6, 9, 12].map((dm) => (
                      <g key={`h${dm}`}>
                        <line x1={68} y1={CY - dm * H_SCALE} x2={80} y2={CY - dm * H_SCALE} stroke={C.muted} strokeWidth={1.3} />
                        <text x={62} y={CY - dm * H_SCALE + 4} textAnchor="end" fontSize={12} fill={C.muted}>
                          {dm}
                        </text>
                      </g>
                    ))}
                    <text x={74} y={CY - MAX_H * H_SCALE - 14} textAnchor="middle" fontSize={12} fill={C.muted}>
                      h (dm)
                    </text>
                  </g>

                  {/* Regla horizontal de radio (0..6 dm) */}
                  <g pointerEvents="none">
                    <line x1={CX} y1={296} x2={CX + MAX_R * R_SCALE} y2={296} stroke="#cbd5e1" strokeWidth={1.6} />
                    {[0, 2, 4, 6].map((dm) => (
                      <g key={`r${dm}`}>
                        <line x1={CX + dm * R_SCALE} y1={291} x2={CX + dm * R_SCALE} y2={301} stroke={C.muted} strokeWidth={1.3} />
                        <text x={CX + dm * R_SCALE} y={314} textAnchor="middle" fontSize={12} fill={C.muted}>
                          {dm}
                        </text>
                      </g>
                    ))}
                    <text x={CX + MAX_R * R_SCALE + 26} y={300} fontSize={12} fill={C.muted}>
                      r (dm)
                    </text>
                  </g>

                  <g pointerEvents="none">
                    <Round kind="cilindro" cx={CX} cy={CY} r={rPx} h={hPx} color={cylColor} />
                    <line x1={CX} y1={CY} x2={CX + rPx} y2={CY} stroke={C.point} strokeWidth={2} />
                    <line x1={CX} y1={CY} x2={CX} y2={CY - hPx} stroke={INK.red} strokeWidth={2} strokeDasharray="4 3" />
                    <text x={CX + rPx / 2} y={CY - 8} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.point}>
                      r = {state.r} dm
                    </text>
                    <text x={CX + 14} y={CY - hPx - 14} fontSize={13} fontWeight={600} fill={INK.red}>
                      h = {state.h} dm
                    </text>
                  </g>

                  <DraggablePoint
                    x={CX + rPx}
                    y={CY}
                    label="Radio R del depósito"
                    color={C.point}
                    step={R_SCALE}
                    onMove={(mx) => {
                      const nextR = Math.max(MIN_R, Math.min(MAX_R, Math.round((mx - CX) / R_SCALE)));
                      setState((s) => ({ ...s, r: nextR, checked: false }));
                    }}
                  />
                  <DraggablePoint
                    x={CX}
                    y={CY - hPx}
                    label="Altura H del depósito"
                    color={INK.red}
                    step={H_SCALE}
                    onMove={(_, my) => {
                      const nextH = Math.max(MIN_H, Math.min(MAX_H, Math.round((CY - my) / H_SCALE)));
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

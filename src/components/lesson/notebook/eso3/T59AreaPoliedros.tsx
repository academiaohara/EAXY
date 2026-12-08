"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";
import { regular } from "../naturales-1eso/geo";
import { Solid } from "../naturales-1eso/solidos";

const MIN_HALF = 2;
const MAX_HALF = 8;
const MIN_H = 3;
const MAX_H = 12;

type State = { halfSide: number; h: number; checked: boolean };
const INITIAL: State = { halfSide: 3, h: 5, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    halfSide: Math.round(num(s.halfSide, INITIAL.halfSide, MIN_HALF, MAX_HALF)),
    h: Math.round(num(s.h, INITIAL.h, MIN_H, MAX_H)),
    checked: s.checked === true,
  };
};

/**
 * Reto 3.º ESO: pirámide cuadrangular regular con base de 144 cm² (l = 12 cm, semilado 6 cm)
 * y altura h = 8 cm para obtener apotema m = 10 cm y área total 240 + 144 = 384 cm².
 */
export function checkPyramidTotalArea(halfSide: number, h: number) {
  const side = 2 * halfSide;
  const baseArea = side * side;
  const m = Math.hypot(h, halfSide);
  const totalArea = baseArea + 4 * ((side * m) / 2);
  if (halfSide !== 6) {
    return {
      ok: false,
      message: `Con lado l = ${es(side)} cm (semilado ${es(halfSide)} cm), la base cuadrada mide ${es(baseArea)} cm², y debe medir 144 cm².`,
    };
  }
  if (h !== 8) {
    const mTxt = Number.isInteger(m) ? `= ${es(m)}` : `≈ ${es(m, 2)}`;
    const totTxt = Number.isInteger(totalArea) ? `= ${es(totalArea)}` : `≈ ${es(totalArea, 2)}`;
    return {
      ok: false,
      message: `La base ya mide 144 cm² (l = 12 cm), pero con h = ${es(h)} cm la apotema vale m ${mTxt} cm y el área total ${totTxt} cm², en lugar de 384 cm² (m = 10 cm).`,
    };
  }
  return {
    ok: true,
    message:
      "Conseguido: con lado 12 cm (semilado 6 cm) y altura 8 cm, la apotema es m = √(8² + 6²) = 10 cm, el área lateral 240 cm² y el área total 240 + 144 = 384 cm².",
  };
}

const SCALE = 10.5;
const CX = 166;
const CY = 248;

export default function T59AreaPoliedros() {
  const [state, setState] = useNotebookState("n3e-59", INITIAL, validate);
  const result = state.checked ? checkPyramidTotalArea(state.halfSide, state.h) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Desarrollo y superficie de prismas",
      beats: 3,
      tutor: {
        say: ["El área de un poliedro es la suma de sus caras; desplegarlo en un plano ayuda a no olvidar ninguna."],
        doubts: [
          {
            id: "ortoedro",
            label: "¿Por qué el ortoedro es 2(ab + ac + bc)?",
            message: "Porque tiene tres parejas de rectángulos iguales: dos bases ab y cuatro paredes laterales ac y bc.",
          },
        ],
      },
    },
    {
      title: "Pirámide cuadrangular y apotema m",
      beats: 3,
      tutor: {
        say: ["Distingue la altura h de la pirámide de la apotema m de cada cara triangular."],
        doubts: [
          {
            id: "apotema",
            label: "¿Cómo calculo m a partir de h?",
            message: "En una pirámide cuadrada de lado l y altura h, m es la hipotenusa del triángulo rectángulo de catetos h y l/2.",
          },
        ],
      },
    },
    {
      title: "Pirámide hexagonal con arista lateral",
      beats: 3,
      tutor: {
        say: ["Si conoces la arista lateral y el lado de la base, usa Pitágoras en el triángulo rectángulo de la cara."],
        doubts: [
          {
            id: "hexagono",
            label: "¿Por qué la apotema de la base sale de 5² − 2,5²?",
            message: "Un hexágono regular se divide en 6 triángulos equiláteros de lado 5 cm, así que su altura es √(5² − 2,5²).",
          },
        ],
      },
    },
    {
      title: "Reto: pirámide de 384 cm²",
      done: solved,
      tutor: {
        say: ["Fija la base de 144 cm² con M y sube H hasta que la apotema m sea 10 cm (área total 384 cm²)."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "De l² = 144 sale l = 12 cm (semilado 6 cm). Con m = 10 cm, cada cara mide 12 · 10 / 2 = 60 cm² y 4 · 60 + 144 = 384 cm²; h = √(10² − 6²) = 8 cm.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-59"
      title="Superficie de prismas y pirámides"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · suma de todas las caras">Desarrollo y superficie de prismas</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    El área de un poliedro es la suma de las áreas de todas sus caras. Su <strong>desarrollo</strong> permite verlas juntas:
                  </p>
                  <Formula tex="A_{\text{total}} = A_{\text{lateral}} + A_{\text{bases}}" />
                  <Reveal at={1} beat={beat}>
                    <p>En un ortoedro de aristas a = 5, b = 3 y c = 4 cm:</p>
                    <Formula tex="A = 2(ab + ac + bc) = 2(15 + 20 + 12) = 94\text{ cm}^2" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>En un prisma triangular recto (catetos 3 y 4 cm, hipotenusa 5 cm, h = 10 cm):</p>
                    <Formula tex="A = (3+4+5)\cdot 10 + 2 \cdot \dfrac{3 \cdot 4}{2} = 132\text{ cm}^2" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Desarrollo del ortoedro y prisma triangular recto">
                    <g>
                      <text x={118} y={38} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.curve}>
                        ortoedro 5 × 3 × 4 cm
                      </text>
                      <rect x={44} y={96} width={60} height={48} fill={`${C.curve}22`} stroke={C.curve} strokeWidth={1.6} />
                      <rect x={104} y={96} width={36} height={48} fill={`${C.secant}22`} stroke={C.secant} strokeWidth={1.6} />
                      <rect x={140} y={96} width={60} height={48} fill={`${C.curve}22`} stroke={C.curve} strokeWidth={1.6} />
                      <rect x={200} y={96} width={36} height={48} fill={`${C.secant}22`} stroke={C.secant} strokeWidth={1.6} />
                      <rect x={44} y={60} width={60} height={36} fill={`${C.point}22`} stroke={C.point} strokeWidth={1.6} />
                      <rect x={44} y={144} width={60} height={36} fill={`${C.point}22`} stroke={C.point} strokeWidth={1.6} />
                      {beat >= 1 && (
                        <text x={136} y={208} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.curve}>
                          A = 94 cm²
                        </text>
                      )}
                    </g>

                    {beat >= 2 && (
                      <g>
                        <text x={358} y={38} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.tangent}>
                          prisma triangular (h = 10)
                        </text>
                        <rect x={282} y={92} width={36} height={110} fill={`${C.curve}1e`} stroke={C.curve} strokeWidth={1.6} />
                        <rect x={318} y={92} width={48} height={110} fill={`${C.curve}28`} stroke={C.curve} strokeWidth={1.6} />
                        <rect x={366} y={92} width={60} height={110} fill={`${C.curve}1e`} stroke={C.curve} strokeWidth={1.6} />
                        <polygon points="318,92 366,92 318,56" fill={`${C.tangent}2a`} stroke={C.tangent} strokeWidth={1.8} />
                        <polygon points="318,202 366,202 318,238" fill={`${C.tangent}2a`} stroke={C.tangent} strokeWidth={1.8} />
                        <text x={354} y={266} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.tangent}>
                          120 + 12 = 132 cm²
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
              <PageHeading eyebrow="Explicar · apotema de la pirámide">Pirámide cuadrangular regular</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    En una pirámide cuadrada de lado <strong>16 cm</strong> y altura <strong>h = 15 cm</strong>, la{" "}
                    <strong>apotema m</strong> es la altura de cada cara triangular:
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="m = \sqrt{15^2 + 8^2} = \sqrt{289} = 17\text{ cm}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Cada cara triangular mide 16 · 17 / 2 = 136 cm², así que:</p>
                    <Formula tex="A_{\text{total}} = 4 \cdot 136 + 16^2 = 544 + 256 = 800\text{ cm}^2" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Pirámide cuadrada de lado 16 cm, altura 15 cm y apotema 17 cm">
                    <Solid kind="piramide" n={4} cx={220} cy={246} r={126} h={184} color={C.curve} />
                    <line x1={220} y1={62} x2={220} y2={246} stroke={C.secant} strokeWidth={2.2} strokeDasharray="5 4" />
                    <text x={206} y={162} textAnchor="end" fontSize={14} fontWeight={600} fill={C.secant}>
                      h = 15 cm
                    </text>

                    <line x1={220} y1={246} x2={309} y2={246} stroke={C.point} strokeWidth={2.4} />
                    <rect x={220} y={234} width={11} height={12} fill="none" stroke={C.point} strokeWidth={1.3} />
                    <text x={265} y={268} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.point}>
                      8 cm
                    </text>

                    {beat >= 1 && (
                      <g>
                        <polygon points="220,62 220,246 309,246" fill={`${C.tangent}22`} />
                        <line x1={220} y1={62} x2={309} y2={246} stroke={C.tangent} strokeWidth={2.8} />
                        <text x={278} y={144} fontSize={15} fontWeight={700} fill={C.tangent}>
                          m = 17 cm
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <text x={240} y={300} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.ink}>
                        4 · 136 + 256 = 800 cm²
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          const hex = regular(6, 360, 148, 72);
          const hexMid: [number, number] = [(hex[0]![0] + hex[1]![0]) / 2, (hex[0]![1] + hex[1]![1]) / 2];
          return (
            <>
              <PageHeading eyebrow="Explicar · ejemplo desarrollado">Pirámide hexagonal con arista lateral</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Pirámide hexagonal regular de arista básica <strong>5 cm</strong> y arista lateral <strong>13 cm</strong>:
                  </p>
                  <Reveal at={0} beat={beat}>
                    <p>1. Apotema m en una cara lateral (triángulo isósceles de base 5 y lados 13):</p>
                    <Formula tex="m = \sqrt{13^2 - 2{,}5^2} \approx 12{,}76\text{ cm}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>2. Apotema de la base hexagonal:</p>
                    <Formula tex="ap_{\text{base}} = \sqrt{5^2 - 2{,}5^2} \approx 4{,}33\text{ cm}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>3. Lateral y base:</p>
                    <Formula tex="A_{\text{total}} \approx 6 \cdot \dfrac{5 \cdot 12{,}76}{2} + \dfrac{30 \cdot 4{,}33}{2} = 191{,}4 + 64{,}95 = 256{,}35\text{ cm}^2" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cara lateral y base hexagonal de la pirámide">
                    {/* Cara lateral */}
                    <polygon points="62,226 190,226 126,56" fill={`${C.curve}1e`} stroke={C.curve} strokeWidth={2.2} />
                    <line x1={126} y1={56} x2={126} y2={226} stroke={C.tangent} strokeWidth={2.4} strokeDasharray="5 4" />
                    <text x={118} y={148} textAnchor="end" fontSize={13} fontWeight={600} fill={C.tangent}>
                      m ≈ 12,76
                    </text>
                    <text x={172} y={136} fontSize={13} fontWeight={600} fill={C.curve}>
                      13 cm
                    </text>
                    <text x={158} y={248} textAnchor="middle" fontSize={13} fill={C.point}>
                      2,5 cm
                    </text>
                    <text x={126} y={274} textAnchor="middle" fontSize={13} fill={C.ink}>
                      cara lateral (base 5 cm)
                    </text>

                    {beat >= 1 && (
                      <g>
                        <path d={`M${hex.map((p) => p.join(",")).join(" L")} Z`} fill={`${C.secant}1e`} stroke={C.secant} strokeWidth={2.2} />
                        <line x1={360} y1={148} x2={hex[0]![0]} y2={hex[0]![1]} stroke={C.curve} strokeWidth={1.8} />
                        <line x1={360} y1={148} x2={hexMid[0]} y2={hexMid[1]} stroke={C.point} strokeWidth={2.2} strokeDasharray="4 4" />
                        <text x={352} y={196} textAnchor="end" fontSize={12} fontWeight={600} fill={C.point}>
                          ap ≈ 4,33
                        </text>
                        <text x={402} y={182} fontSize={12} fill={C.curve}>
                          5 cm
                        </text>
                        <text x={360} y={274} textAnchor="middle" fontSize={13} fill={C.ink}>
                          base hexagonal
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const { halfSide, h } = state;
        const side = 2 * halfSide;
        const dx = halfSide * SCALE;
        const dy = halfSide * SCALE * 0.34;
        const skew = halfSide * SCALE * 0.28;
        const topY = CY - h * SCALE;
        const col = solved ? C.tangent : C.curve;

        const pFL: [number, number] = [CX - dx - skew, CY + dy];
        const pFR: [number, number] = [CX + dx - skew, CY + dy];
        const pBR: [number, number] = [CX + dx + skew, CY - dy];
        const pBL: [number, number] = [CX - dx + skew, CY - dy];
        const apex: [number, number] = [CX, topY];
        const midR: [number, number] = [CX + dx, CY];

        const m = Math.hypot(h, halfSide);
        const faceScale = 7;
        const faceHalfW = halfSide * faceScale;
        const faceH = m * faceScale;
        const fCx = 388;
        const fBy = 228;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Pirámide de 384 cm²</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Construye una pirámide cuadrangular regular cuya <strong>base mida 144 cm²</strong> y cuya{" "}
                  <strong>apotema lateral sea m = 10 cm</strong> (área total <strong>384 cm²</strong>). Arrastra{" "}
                  <strong>M</strong> para ajustar el semilado de la base y <strong>H</strong> para la altura.
                </p>
                <Note tone="blue">Cada paso mueve 1 cm en el semilado (l/2) o en la altura h. A la derecha ves una cara lateral a escala fija.</Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: pirámide cuadrada y cara lateral a escala fija">
                  <g pointerEvents="none">
                    <polygon
                      points={`${pFL.join(",")} ${pFR.join(",")} ${pBR.join(",")} ${pBL.join(",")}`}
                      fill={`${col}18`}
                      stroke="none"
                    />
                    <line x1={pFL[0]} y1={pFL[1]} x2={pBL[0]} y2={pBL[1]} stroke={col} strokeWidth={1.2} strokeDasharray="4 4" strokeOpacity={0.5} />
                    <line x1={pBL[0]} y1={pBL[1]} x2={pBR[0]} y2={pBR[1]} stroke={col} strokeWidth={1.2} strokeDasharray="4 4" strokeOpacity={0.5} />
                    <line x1={pBL[0]} y1={pBL[1]} x2={apex[0]} y2={apex[1]} stroke={col} strokeWidth={1.2} strokeDasharray="4 4" strokeOpacity={0.5} />

                    <line x1={pFL[0]} y1={pFL[1]} x2={pFR[0]} y2={pFR[1]} stroke={col} strokeWidth={2.1} />
                    <line x1={pFR[0]} y1={pFR[1]} x2={pBR[0]} y2={pBR[1]} stroke={col} strokeWidth={2.1} />
                    <line x1={pFL[0]} y1={pFL[1]} x2={apex[0]} y2={apex[1]} stroke={col} strokeWidth={2.1} />
                    <line x1={pFR[0]} y1={pFR[1]} x2={apex[0]} y2={apex[1]} stroke={col} strokeWidth={2.1} />
                    <line x1={pBR[0]} y1={pBR[1]} x2={apex[0]} y2={apex[1]} stroke={col} strokeWidth={2.1} />

                    <polygon points={`${CX},${CY} ${midR[0]},${midR[1]} ${apex[0]},${apex[1]}`} fill={`${C.point}1c`} />
                    <line x1={CX} y1={CY} x2={apex[0]} y2={apex[1]} stroke={C.secant} strokeWidth={2} strokeDasharray="5 4" />
                    <line x1={CX} y1={CY} x2={midR[0]} y2={midR[1]} stroke={C.point} strokeWidth={2.2} />
                    <line x1={apex[0]} y1={apex[1]} x2={midR[0]} y2={midR[1]} stroke={solved ? C.tangent : C.ink} strokeWidth={2.2} />
                    <rect x={CX} y={CY - 10} width={10} height={10} fill="none" stroke={C.point} strokeWidth={1.3} />

                    <text x={CX - 14} y={(CY + topY) / 2 + 4} textAnchor="end" fontSize={13.5} fontWeight={600} fill={C.secant}>
                      h = {es(h)} cm
                    </text>
                    <text x={CX + dx + 16} y={CY + 5} fontSize={13.5} fontWeight={600} fill={C.point}>
                      l/2 = {es(halfSide)}
                    </text>
                    <text x={(pFL[0] + pFR[0]) / 2} y={pFL[1] + 24} textAnchor="middle" fontSize={13.5} fill={col}>
                      lado l = {es(side)} cm
                    </text>

                    {/* Cara lateral a escala fija a la derecha */}
                    <text x={fCx} y={42} textAnchor="middle" fontSize={13} fill={C.muted}>
                      1 cara lateral
                    </text>
                    <polygon
                      points={`${fCx - faceHalfW},${fBy} ${fCx + faceHalfW},${fBy} ${fCx},${fBy - faceH}`}
                      fill={`${col}1c`}
                      stroke={col}
                      strokeWidth={2}
                    />
                    <line x1={fCx} y1={fBy} x2={fCx} y2={fBy - faceH} stroke={solved ? C.tangent : C.ink} strokeWidth={1.8} strokeDasharray="4 4" />
                    <text x={fCx} y={fBy + 22} textAnchor="middle" fontSize={13} fill={col}>
                      base {es(side)} cm
                    </text>
                  </g>

                  <DraggablePoint
                    x={midR[0]}
                    y={midR[1]}
                    label="Punto medio M del lado"
                    color={solved ? C.tangent : C.point}
                    step={SCALE}
                    onMove={(mx) => {
                      const nextHalf = Math.max(MIN_HALF, Math.min(MAX_HALF, Math.round((mx - CX) / SCALE)));
                      setState((s) => ({ ...s, halfSide: nextHalf, checked: false }));
                    }}
                  />
                  <DraggablePoint
                    x={apex[0]}
                    y={apex[1]}
                    label="Cúspide H"
                    color={solved ? C.tangent : C.secant}
                    step={SCALE}
                    onMove={(_, my) => {
                      const nextH = Math.max(MIN_H, Math.min(MAX_H, Math.round((CY - my) / SCALE)));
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

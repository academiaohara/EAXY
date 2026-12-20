"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";
import { Round } from "../naturales-1eso/solidos";

import { hsub } from "../svg-sub";
const MIN_R = 2;
const MAX_R = 8;

type State = { r: number; cylPart: number; checked: boolean };
const INITIAL: State = { r: 3, cylPart: 45, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    r: Math.round(num(s.r, INITIAL.r, MIN_R, MAX_R)),
    cylPart: Math.round(num(s.cylPart, INITIAL.cylPart, 0, 90) / 15) * 15,
    checked: s.checked === true,
  };
};

/**
 * Reto:
 * 1) Ajustar el radio R (cm) de la esfera hasta obtener V = 904,32 cm³ (π ≈ 3,14 -> R = 6 cm).
 * 2) En el cilindro envolvente de 90 cm³, marcar qué volumen ocupa la esfera (2/3 · 90 = 60 cm³).
 */
export function checkSphereAndCylinder(r: number, cylPart: number) {
  const vol = Math.round(((4 / 3) * 3.14 * r * r * r) * 100) / 100;
  if (r !== 6) {
    if (r === 3) {
      return {
        ok: false,
        message: "Con R = 3 cm, V = 113,04 cm³ (es ocho veces menor: 2³ = 8). Prueba a duplicar el radio.",
      };
    }
    return {
      ok: false,
      message: `Con R = ${r} cm, V = 4/3 · 3,14 · ${r}³ = ${es(vol, 2)} cm³ (debe valer 904,32 cm³).`,
    };
  }
  if (cylPart !== 60) {
    return {
      ok: false,
      message: `La esfera ya mide 904,32 cm³ (R = 6 cm), pero en el cilindro envolvente de 90 cm³ marcas ${cylPart} cm³. La esfera ocupa los 2/3 del cilindro.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: con R = 6 cm, V = 4/3 · 3,14 · 6³ = 904,32 cm³, y la esfera ocupa 2/3 · 90 = 60 cm³ del cilindro.",
  };
}

const SPH_CX = 148;
const SPH_CY = 166;
const R_SCALE = 13; // 8 cm = 104 px
const BAR_X = 326;
const BAR_W = 80;
const BAR_TOP = 74;
const BAR_BOT = 264;

export default function T64VolumenEsfera() {
  const [state, setState] = useNotebookState("n3e-64", INITIAL, validate);
  const result = state.checked ? checkSphereAndCylinder(state.r, state.cylPart) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Dos tercios del cilindro envolvente",
      beats: 3,
      tutor: {
        say: ["Cono, esfera y cilindro de radio R y altura 2R están en proporción exacta 1 : 2 : 3."],
        doubts: [
          {
            id: "envolvente",
            label: "¿Por qué la altura del cilindro es 2R?",
            message: "Porque una esfera de radio R mide exactamente 2R de polo a polo, igual que su diámetro.",
          },
        ],
      },
    },
    {
      title: "Secciones y ejemplos de esfera",
      beats: 3,
      tutor: {
        say: ["En la semiesfera, cada rodaja horizontal tiene el mismo área que la corona entre el cilindro y el cono invertido."],
        doubts: [
          {
            id: "cubo",
            label: "¿Cómo crece el volumen al duplicar el radio?",
            message: "Como el radio va al cubo (R³), al duplicar el radio el volumen se multiplica por 2³ = 8.",
          },
        ],
      },
    },
    {
      title: "Zona esférica entre dos planos",
      beats: 3,
      tutor: {
        say: ["El volumen de una zona esférica es el de la porción de cilindro menos el tronco de cono interior."],
        doubts: [
          {
            id: "tronco",
            label: "¿Por qué los radios del tronco coinciden con las distancias al centro?",
            message: "El cono interior tiene ángulo de 45° (radio = altura): a distancia d del centro, su radio mide también d.",
          },
        ],
      },
    },
    {
      title: "Reto: esfera de 904,32 cm³",
      done: solved,
      tutor: {
        say: ["Ajusta R para conseguir 904,32 cm³ y marca qué parte de un cilindro envolvente de 90 cm³ ocupa la esfera."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "6³ = 216 y 4/3 · 3,14 · 216 = 904,32 cm³. Y dos tercios de 90 cm³ son 60 cm³.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-64"
      title="Volumen de la esfera y de la zona esférica"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar; proporción 1 : 2 : 3">Dos tercios del cilindro envolvente</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    El cilindro que envuelve a una esfera de radio <strong>R</strong> tiene radio R y altura{" "}
                    <strong>2R</strong>: su volumen es 2πR³.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>La esfera ocupa exactamente los dos tercios de ese cilindro:</p>
                    <Formula tex="V = \dfrac{2}{3} \cdot 2\pi R^3 = \dfrac{4}{3}\pi R^3" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      Con el mismo radio R y altura 2R: V<sub>cono</sub> : V<sub>esfera</sub> : V<sub>cilindro</sub> = 1 : 2 : 3.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Proporción 1 a 2 a 3 entre cono, esfera y cilindro de radio R y altura 2R">
                    <Round kind="cono" cx={90} cy={176} r={44} h={88} color={C.tangent} />
                    <Round kind="esfera" cx={238} cy={176} r={44} h={88} color={C.curve} />
                    <Round kind="cilindro" cx={386} cy={176} r={44} h={88} color={C.secant} />
                    <text x={90} y={200} textAnchor="middle" fontSize={13} fill={C.tangent}>
                      cono (1/3)
                    </text>
                    <text x={238} y={200} textAnchor="middle" fontSize={13} fill={C.curve}>
                      esfera (2/3)
                    </text>
                    <text x={386} y={200} textAnchor="middle" fontSize={13} fill={C.secant}>
                      cilindro (1)
                    </text>
                    {beat >= 2 && (
                      <g>
                        {[
                          { x: 90, k: 1, col: C.tangent },
                          { x: 238, k: 2, col: C.curve },
                          { x: 386, k: 3, col: C.secant },
                        ].map((b) => (
                          <g key={b.k}>
                            <rect x={b.x - 24} y={288 - b.k * 20} width={48} height={b.k * 20} rx={4} fill={`${b.col}38`} stroke={b.col} strokeWidth={1.6} />
                            <text x={b.x + 34} y={288 - b.k * 10 + 5} fontSize={15} fontWeight={700} fill={b.col}>
                              {b.k}
                            </text>
                          </g>
                        ))}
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
              <PageHeading eyebrow="Explicar; Cavalieri y cálculo">Secciones y ejemplos de esfera</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    A altura <em>d</em> del centro, la rodaja de la semiesfera tiene radio √(R² − d²), igual que el área de la corona entre el cilindro y el cono invertido.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>Esfera de radio R = 3 cm (π ≈ 3,14):</p>
                    <Formula tex="V = \dfrac{4}{3} \cdot 3{,}14 \cdot 3^3 = 113{,}04\,\text{cm}^3" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Si el radio se duplica a R = 6 cm, el volumen se multiplica por 2³ = 8:</p>
                    <Formula tex="V = \dfrac{4}{3} \cdot 3{,}14 \cdot 6^3 = 904{,}32\,\text{cm}^3" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Principio de Cavalieri: semiesfera comparada con cilindro menos cono invertido">
                    {/* Semiesfera izquierda */}
                    <path d="M58,216 A84,84 0 0 1 226,216 Z" fill={`${C.curve}28`} stroke={C.curve} strokeWidth={2.2} />
                    <ellipse cx={142} cy={216} rx={84} ry={22} fill="none" stroke={C.curve} strokeWidth={1.6} />
                    <line x1={142} y1={216} x2={226} y2={216} stroke={C.ink} strokeWidth={1.5} />
                    <text x={184} y={208} textAnchor="middle" fontSize={12} fill={C.ink}>
                      R
                    </text>

                    {/* Rodaja a altura d */}
                    {beat >= 1 && (
                      <g>
                        <rect x={76} y={162} width={132} height={10} fill={`${C.tangent}55`} stroke={C.tangent} strokeWidth={1.4} />
                        <text x={142} y={266} textAnchor="middle" fontSize={13} fill={C.curve}>
                          Semiesfera
                        </text>
                      </g>
                    )}

                    {/* Cilindro menos cono invertido a la derecha */}
                    <g>
                      <rect x={274} y={132} width={168} height={84} fill={`${C.secant}1e`} stroke={C.secant} strokeWidth={2} />
                      <polygon points="274,132 442,132 358,216" fill="#ffffff" stroke={INK.red} strokeWidth={1.8} strokeDasharray="4 3" />
                      {beat >= 1 && (
                        <>
                          <rect x={274} y={162} width={30} height={10} fill={`${C.tangent}55`} stroke={C.tangent} strokeWidth={1.3} />
                          <rect x={412} y={162} width={30} height={10} fill={`${C.tangent}55`} stroke={C.tangent} strokeWidth={1.3} />
                        </>
                      )}
                      <text x={358} y={266} textAnchor="middle" fontSize={13} fill={C.secant}>
                        Cilindro − Cono (igual sección)
                      </text>
                    </g>

                    {beat >= 2 && (
                      <text x={240} y={298} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.tangent}>
                        {hsub("R = 3 cm → 113,04 cm³ · R = 6 cm → 904,32 cm³ (×8)")}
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
              <PageHeading eyebrow="Explicar; porción entre dos planos">Zona esférica entre dos planos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    El volumen de una <strong>zona esférica</strong> entre dos planos paralelos se calcula restando al cilindro envolvente el tronco de cono interior:
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="V_{\text{zona}} = V_{\text{porción de cilindro}} - V_{\text{tronco de cono}}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Esfera de R = 20 cm cortada por planos a 5 cm y 15 cm del centro (h = 10 cm):</p>
                    <Formula tex="V_{\text{zona}} = 4\,000\pi - \left(\tfrac{1}{3}\pi\cdot 15^3 - \tfrac{1}{3}\pi\cdot 5^3\right) \approx 9\,158{,}34\,\text{cm}^3" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Zona esférica entre 5 cm y 15 cm del centro de una esfera de radio 20 cm">
                    {/* Cilindro envolvente */}
                    <rect x={120} y={56} width={220} height={220} fill="none" stroke={C.muted} strokeWidth={1.4} strokeDasharray="4 4" />
                    {/* Esfera */}
                    <circle cx={230} cy={166} r={110} fill={`${C.curve}14`} stroke={C.curve} strokeWidth={2} />
                    <line x1={120} y1={166} x2={340} y2={166} stroke={C.muted} strokeWidth={1.2} strokeDasharray="4 3" />
                    <circle cx={230} cy={166} r={3.5} fill={C.ink} />
                    {/* Zona entre d=5 (y=138.5) y d=15 (y=83.5) */}
                    <rect x={120} y={83.5} width={220} height={55} fill={`${C.secant}1e`} stroke={C.secant} strokeWidth={1.4} />
                    <path d="M157.5,83.5 A110,110 0 0 0 123.5,138.5 H336.5 A110,110 0 0 0 302.5,83.5 Z" fill={`${C.tangent}38`} stroke={C.tangent} strokeWidth={2} />
                    {/* Tronco de cono interior (45 deg: x = 230 ± d) */}
                    {beat >= 1 && (
                      <polygon
                        points="147.5,83.5 312.5,83.5 257.5,138.5 202.5,138.5"
                        fill={`${INK.red}28`}
                        stroke={INK.red}
                        strokeWidth={1.8}
                      />
                    )}
                    <text x={352} y={88} fontSize={12} fill={C.ink}>
                      15 cm
                    </text>
                    <text x={352} y={142} fontSize={12} fill={C.ink}>
                      5 cm
                    </text>
                    <text x={230} y={298} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.tangent}>
                      {hsub("R = 20 cm, h = 10 cm → V ≈ 9 158,34 cm³")}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const rPx = state.r * R_SCALE;
        const fillH = (state.cylPart / 90) * (BAR_BOT - BAR_TOP);
        const levelY = BAR_BOT - fillH;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Esfera de 904,32 cm³</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  1. Arrastra el radio <strong>R</strong> de la esfera hasta lograr un volumen de{" "}
                  <strong>904,32 cm³</strong> (usa π ≈ 3,14).
                </p>
                <p>
                  2. Si el cilindro que la envuelve tiene <strong>90 cm³</strong>, marca en la columna de la derecha qué volumen ocupa la esfera.
                </p>
                <Note tone="blue">
                  Radio actual: R = {state.r} cm (diámetro = {2 * state.r} cm).
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: radio de la esfera y fracción del cilindro de 90 cm³">
                  {/* Esfera a la izquierda */}
                  <g pointerEvents="none">
                    <text x={SPH_CX} y={34} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.curve}>
                      Esfera (R en cm)
                    </text>
                    <Round kind="esfera" cx={SPH_CX} cy={SPH_CY + rPx} r={rPx} h={2 * rPx} color={solved ? C.tangent : C.curve} />
                    <circle cx={SPH_CX} cy={SPH_CY} r={3.5} fill={C.ink} />
                    <line x1={SPH_CX} y1={SPH_CY} x2={SPH_CX + rPx} y2={SPH_CY} stroke={C.point} strokeWidth={2.2} />
                    <text x={SPH_CX} y={294} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.point}>
                      R = {state.r} cm
                    </text>
                  </g>
                  <DraggablePoint
                    x={SPH_CX + rPx}
                    y={SPH_CY}
                    label="Radio R de la esfera"
                    color={C.point}
                    step={R_SCALE}
                    onMove={(mx) => {
                      const nextR = Math.max(MIN_R, Math.min(MAX_R, Math.round((mx - SPH_CX) / R_SCALE)));
                      setState((s) => ({ ...s, r: nextR, checked: false }));
                    }}
                  />

                  {/* Cilindro de 90 cm³ a la derecha */}
                  <g pointerEvents="none">
                    <text x={BAR_X + BAR_W / 2} y={34} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.secant}>
                      {hsub("Cilindro de 90 cm³")}
                    </text>
                    <rect
                      x={BAR_X}
                      y={levelY}
                      width={BAR_W}
                      height={fillH}
                      fill={solved ? `${C.tangent}40` : `${C.secant}36`}
                    />
                    <rect x={BAR_X} y={BAR_TOP} width={BAR_W} height={BAR_BOT - BAR_TOP} fill="none" stroke={C.ink} strokeWidth={2} />
                    {[0, 15, 30, 45, 60, 75, 90].map((v) => {
                      const yy = BAR_BOT - (v / 90) * (BAR_BOT - BAR_TOP);
                      return (
                        <g key={`c${v}`}>
                          <line x1={BAR_X} x2={v % 30 === 0 ? BAR_X + 14 : BAR_X + 8} y1={yy} y2={yy} stroke={C.ink} strokeWidth={1.2} />
                          {v % 30 === 0 && (
                            <text x={BAR_X - 8} y={yy + 4} textAnchor="end" fontSize={11} fill={C.muted}>
                              {v}
                            </text>
                          )}
                        </g>
                      );
                    })}
                    <line x1={BAR_X} y1={levelY} x2={BAR_X + BAR_W + 16} y2={levelY} stroke={C.secant} strokeWidth={2} />
                    <text x={BAR_X + BAR_W / 2} y={294} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.secant}>
                      Esfera = {state.cylPart}{hsub(" cm³")}
                    </text>
                  </g>
                  <DraggablePoint
                    x={BAR_X + BAR_W + 16}
                    y={levelY}
                    label="Volumen de la esfera en el cilindro de 90 cm³"
                    color={C.secant}
                    step={(15 / 90) * (BAR_BOT - BAR_TOP)}
                    onMove={(_, my) => {
                      const raw = ((BAR_BOT - my) / (BAR_BOT - BAR_TOP)) * 90;
                      const nextV = Math.max(0, Math.min(90, Math.round(raw / 15) * 15));
                      setState((s) => ({ ...s, cylPart: nextV, checked: false }));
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

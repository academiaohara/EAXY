"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";
import { Round } from "../naturales-1eso/solidos";

const BALON_ESFERA_SRC = "/lesson/notebook/volumen-2eso/balon-esfera.png";

function BalonEsferaFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <circle cx={x} cy={y} r={34} fill="#fef3c7" stroke={C.ink} strokeWidth={1.8} />
      <path d={`M${x - 24},${y - 24} Q${x},${y} ${x - 24},${y + 24}`} fill="none" stroke={C.curve} strokeWidth={1.6} />
      <path d={`M${x + 24},${y - 24} Q${x},${y} ${x + 24},${y + 24}`} fill="none" stroke={C.secant} strokeWidth={1.6} />
      <line x1={x} y1={y - 34} x2={x} y2={y + 34} stroke={C.ink} strokeWidth={1.3} />
    </g>
  );
}

type State = { r: number; sixths: number; checked: boolean };
const INITIAL: State = { r: 2, sixths: 3, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    r: Math.round(num(s.r, INITIAL.r, 1, 6) * 2) / 2,
    sixths: Math.round(num(s.sixths, INITIAL.sixths, 1, 6)),
    checked: s.checked === true,
  };
};

/**
 * Reto:
 * 1) Ajustar el radio R de la esfera para obtener 113,04 cm³ (pi ≈ 3,14 -> R = 3 cm).
 * 2) Indicar la fracción del cilindro envolvente (radio R, altura 2R) que ocupa la esfera: 2/3 (4/6).
 */
export function checkSphereChallenge(r: number, sixths: number) {
  const vol = Math.round(((4 / 3) * 3.14 * r * r * r) * 100) / 100;
  if (Math.abs(r - 3) > 1e-9) {
    if (Math.abs(r - 6) < 1e-9) {
      return {
        ok: false,
        message: "Con R = 6 cm el volumen es 904,32 cm³: 6 cm sería el diámetro, no el radio. Prueba con R = 3 cm.",
      };
    }
    const rel = Math.abs((4 / 3) * 3.14 * r * r * r - vol) < 1e-6 ? "=" : "≈";
    return {
      ok: false,
      message: `Con R = ${es(r, 1)} cm, V = 4/3 · 3,14 · ${es(r, 1)}³ ${rel} ${es(vol, 2)} cm³. Debe valer 113,04 cm³.`,
    };
  }
  if (sixths !== 4) {
    return {
      ok: false,
      message: `El radio ya es R = 3 cm (113,04 cm³), pero has marcado ${sixths}/6 del cilindro. La esfera ocupa los 2/3 del cilindro que la envuelve.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: con R = 3 cm, V = 4/3 · 3,14 · 3³ = 113,04 cm³, y la esfera ocupa 2/3 (4/6) del cilindro envolvente.",
  };
}

const SPH_CX = 152;
const SPH_CY = 166;
const R_SCALE = 17; // 1 cm = 17 px
const BAR_X = 338;
const BAR_W = 68;
const BAR_TOP = 64;
const BAR_BOT = 256;
const STEP_Y = (BAR_BOT - BAR_TOP) / 6;

/** Barra de `parts` trozos iguales, `filled` de ellos coloreados. */
function PartsBar({ x, bottom, parts, filled, cell, color }: { x: number; bottom: number; parts: number; filled: number; cell: number; color: string }) {
  return (
    <g pointerEvents="none">
      {Array.from({ length: parts }, (_, k) => (
        <rect
          key={k}
          x={x}
          y={bottom - (k + 1) * cell}
          width={50}
          height={cell}
          fill={k < filled ? `${color}44` : "#ffffff"}
          stroke={color}
          strokeWidth={1.6}
        />
      ))}
    </g>
  );
}

export default function E58VolumenEsfera() {
  const [state, setState] = useNotebookState("n2e-58", INITIAL, validate);
  const result = state.checked ? checkSphereChallenge(state.r, state.sixths) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Dos tercios del cilindro",
      beats: 3,
      tutor: {
        say: ["Una esfera de radio R ocupa dos tercios del cilindro de radio R y altura 2R que la envuelve."],
        doubts: [
          {
            id: "arquimedes",
            label: "¿Y el cono de esa misma base y altura?",
            message: "Cono = (2/3)πR³, esfera = (4/3)πR³ y cilindro = 2πR³: sus volúmenes están en proporción 1 : 2 : 3.",
          },
        ],
      },
    },
    {
      title: "Ejemplos con diámetro y cuña",
      beats: 3,
      tutor: {
        say: ["Si te dan el diámetro, divídelo entre 2 para hallar R antes de aplicar (4/3) · π · R³."],
        doubts: [
          {
            id: "cuna",
            label: "¿Cómo calculo una cuña esférica?",
            message: "Multiplica el volumen total de la esfera por α/360° (para 60°, es 1/6 de la esfera).",
          },
        ],
      },
    },
    {
      title: "Esfera hueca: balón de goma",
      beats: 3,
      tutor: {
        say: ["El volumen de material de una esfera hueca es la esfera exterior menos la esfera interior."],
        doubts: [
          {
            id: "grosor",
            label: "¿Cómo hallo el radio interior?",
            message: "Resta el grosor al radio exterior: 25 cm − 0,3 cm = 24,7 cm.",
          },
        ],
      },
    },
    {
      title: "Reto: esfera de 113,04 cm³",
      done: solved,
      tutor: {
        say: ["Ajusta el radio R para conseguir 113,04 cm³ y marca qué fracción del cilindro ocupa la esfera."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Calcula 4/3 · 3,14 · R³ para el radio que hayas puesto. En la barra, cada trozo es 1/6 del cilindro envolvente.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n2e-58"
      title="Volumen de la esfera"
      level="2.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · relación con el cilindro">Dos tercios del cilindro</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Mete una esfera de radio <strong>R</strong> en el cilindro que la envuelve justo: radio R y altura 2R.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="V_{\text{cilindro}} = \pi R^2 \cdot 2R = 2\pi R^3" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      La esfera ocupa los <strong>dos tercios</strong> de ese cilindro:
                    </p>
                    <Formula tex="V_{\text{esfera}} = \dfrac{2}{3} \cdot 2\pi R^3 = \dfrac{4}{3}\pi R^3" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Esfera dentro del cilindro que la envuelve: ocupa dos tercios">
                    <g pointerEvents="none">
                      <Round kind="cilindro" cx={150} cy={270} r={75} h={150} color={C.secant} />
                      <Round kind="esfera" cx={150} cy={270} r={75} h={150} color={C.curve} />
                    </g>
                    {beat >= 1 && (
                      <g pointerEvents="none">
                        <line x1={150} y1={195} x2={225} y2={195} stroke={C.point} strokeWidth={2} />
                        <circle cx={150} cy={195} r={3} fill={C.ink} />
                        <text x={188} y={187} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.point}>
                          R
                        </text>
                        <g stroke={C.ink} strokeWidth={1.4}>
                          <line x1={58} y1={120} x2={58} y2={270} />
                          <line x1={52} y1={120} x2={64} y2={120} />
                          <line x1={52} y1={270} x2={64} y2={270} />
                        </g>
                        <text x={48} y={200} textAnchor="end" fontSize={14} fontWeight={700} fill={C.ink}>
                          2R
                        </text>
                      </g>
                    )}
                    {beat >= 2 && (
                      <g pointerEvents="none">
                        <PartsBar x={300} bottom={270} parts={3} filled={3} cell={50} color={C.secant} />
                        <PartsBar x={390} bottom={270} parts={3} filled={2} cell={50} color={C.curve} />
                        <text x={325} y={292} textAnchor="middle" fontSize={13} fill={C.secant}>
                          cilindro
                        </text>
                        <text x={415} y={292} textAnchor="middle" fontSize={13} fill={C.curve}>
                          esfera
                        </text>
                        <text x={415} y={110} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.curve}>
                          2/3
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
              <PageHeading eyebrow="Explicar · radio y fracción de esfera">Ejemplos con diámetro y cuña</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Esfera de 12 cm de diámetro → R = 6 cm:</p>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="V = \dfrac{4}{3} \cdot 3{,}14 \cdot 6^3 = 904{,}32\,\text{cm}^3" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Cuña esférica de 60° en una esfera de 9 cm de radio (60°/360° = 1/6):</p>
                    <Formula tex="V = \dfrac{1}{6} \cdot \dfrac{4}{3} \cdot 3{,}14 \cdot 9^3 = 508{,}68\,\text{cm}^3" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Esfera de diámetro 12 cm y cuña esférica de 60 grados vista desde arriba">
                    <g pointerEvents="none">
                      <Round kind="esfera" cx={136} cy={222} r={74} h={148} color={C.curve} />
                      <line x1={62} y1={148} x2={210} y2={148} stroke={C.muted} strokeDasharray="4 3" strokeWidth={1.6} />
                      <line x1={136} y1={148} x2={210} y2={148} stroke={C.secant} strokeWidth={2.4} />
                      <circle cx={136} cy={148} r={4} fill={C.ink} />
                      <text x={173} y={138} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.secant}>
                        R = 6 cm
                      </text>
                      <text x={136} y={248} textAnchor="middle" fontSize={13} fill={C.muted}>
                        diámetro = 12 cm
                      </text>
                      {beat >= 1 && (
                        <text x={136} y={274} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.tangent}>
                          V = 904,32 cm³
                        </text>
                      )}
                    </g>

                    {beat >= 2 && (
                      <g pointerEvents="none">
                        <circle cx={354} cy={148} r={72} fill={`${C.curve}12`} stroke={C.muted} strokeWidth={1.4} strokeDasharray="4 3" />
                        <path d="M354,148 L426,148 A72,72 0 0 0 390,85.65 Z" fill={`${C.tangent}44`} stroke={C.tangent} strokeWidth={2.2} />
                        <text x={370} y={140} fontSize={12} fontWeight={700} fill={C.tangent}>
                          60°
                        </text>
                        <text x={390} y={168} textAnchor="middle" fontSize={12} fill={C.ink}>
                          R = 9 cm
                        </text>
                        <text x={354} y={248} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.tangent}>
                          Cuña de 60° = 1/6 de esfera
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
              <PageHeading eyebrow="Explicar · resta de esferas">Esfera hueca: balón de goma</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Un balón tiene <strong>25 cm</strong> de radio exterior y goma de <strong>3 mm = 0,3 cm</strong> de grosor (π ≈ 3,14).
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>El radio interior es 25 − 0,3 = 24,7 cm:</p>
                    <Formula tex="V_{\text{ext}} = \tfrac{4}{3} \cdot 3{,}14 \cdot 25^3 \approx 65\,417\,\text{cm}^3" />
                    <Formula tex="V_{\text{int}} = \tfrac{4}{3} \cdot 3{,}14 \cdot 24{,}7^3 \approx 63\,090\,\text{cm}^3" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>La goma es lo que hay entre las dos esferas:</p>
                    <Formula tex="V_{\text{goma}} \approx 65\,417 - 63\,090 = 2\,327\,\text{cm}^3" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Balón de goma y su corte: esfera exterior menos esfera interior">
                    <Sketch
                      src={BALON_ESFERA_SRC}
                      x={110}
                      y={156}
                      w={118}
                      h={118}
                      fallback={
                        <g transform="translate(110 156) scale(1.6) translate(-110 -156)">
                          <BalonEsferaFallback x={110} y={156} />
                        </g>
                      }
                    />
                    {/* Corte (el grosor no está a escala) */}
                    <g pointerEvents="none">
                      {beat >= 2 && (
                        <path
                          d="M262,156 a82,82 0 1,0 164,0 a82,82 0 1,0 -164,0 M278,156 a66,66 0 1,0 132,0 a66,66 0 1,0 -132,0"
                          fillRule="evenodd"
                          fill={`${C.secant}55`}
                        />
                      )}
                      <circle cx={344} cy={156} r={82} fill="none" stroke={C.secant} strokeWidth={2} />
                      <line x1={344} y1={156} x2={415} y2={115} stroke={C.secant} strokeWidth={2} />
                      <circle cx={344} cy={156} r={3} fill={C.ink} />
                      <text x={420} y={104} fontSize={13} fontWeight={600} fill={C.secant}>
                        25 cm
                      </text>
                      {beat >= 1 && (
                        <>
                          <circle cx={344} cy={156} r={66} fill="none" stroke={C.curve} strokeWidth={2} strokeDasharray="5 3" />
                          <line x1={344} y1={156} x2={278} y2={156} stroke={C.curve} strokeWidth={2} />
                          <text x={311} y={148} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.curve}>
                            24,7 cm
                          </text>
                        </>
                      )}
                      {beat >= 2 && (
                        <text x={344} y={266} textAnchor="middle" fontSize={13} fill={C.ink}>
                          goma = V<tspan fontSize={10} dy={3}>ext</tspan>
                          <tspan dy={-3}> − V</tspan>
                          <tspan fontSize={10} dy={3}>int</tspan>
                        </text>
                      )}
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const rPx = state.r * R_SCALE;
        const fillH = state.sixths * STEP_Y;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Esfera de 113,04 cm³</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  1. Arrastra el radio <strong>R</strong> de la esfera hasta que su volumen valga <strong>113,04 cm³</strong> (π ≈ 3,14). R cambia de medio en medio centímetro.
                </p>
                <p>
                  2. La barra de la derecha es el cilindro que envuelve la esfera (radio R y altura 2R), partido en sextos. Sube su nivel hasta la parte que ocupa la esfera.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: radio de la esfera y fracción del cilindro">
                  {/* Esfera con su cilindro envolvente a trazos; R debajo para no pisar el asa */}
                  <g pointerEvents="none">
                    <text x={SPH_CX} y={34} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.curve}>
                      Esfera
                    </text>
                    <rect
                      x={SPH_CX - rPx}
                      y={SPH_CY - rPx}
                      width={2 * rPx}
                      height={2 * rPx}
                      fill="none"
                      stroke={C.secant}
                      strokeWidth={1.2}
                      strokeDasharray="4 4"
                      strokeOpacity={0.7}
                    />
                    <Round kind="esfera" cx={SPH_CX} cy={SPH_CY + rPx} r={rPx} h={2 * rPx} color={solved ? C.tangent : C.curve} />
                    <circle cx={SPH_CX} cy={SPH_CY} r={3.5} fill={C.ink} />
                    <line x1={SPH_CX} y1={SPH_CY} x2={SPH_CX + rPx} y2={SPH_CY} stroke={C.point} strokeWidth={2.2} />
                    <text x={SPH_CX} y={SPH_CY + rPx + 20} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.point}>
                      R = {es(state.r, 1)} cm
                    </text>
                  </g>
                  <DraggablePoint
                    x={SPH_CX + rPx}
                    y={SPH_CY}
                    label="Radio R de la esfera"
                    color={C.point}
                    step={R_SCALE * 0.5}
                    onMove={(mx) => {
                      const raw = (mx - SPH_CX) / R_SCALE;
                      const nextR = Math.max(1, Math.min(6, Math.round(raw * 2) / 2));
                      setState((s) => ({ ...s, r: nextR, checked: false }));
                    }}
                  />

                  {/* Cilindro envolvente partido en sextos */}
                  <g pointerEvents="none">
                    <text x={BAR_X + BAR_W / 2} y={34} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.secant}>
                      Cilindro envolvente
                    </text>
                    <rect
                      x={BAR_X}
                      y={BAR_BOT - fillH}
                      width={BAR_W}
                      height={fillH}
                      fill={solved ? `${C.tangent}40` : `${C.secant}36`}
                    />
                    <rect x={BAR_X} y={BAR_TOP} width={BAR_W} height={BAR_BOT - BAR_TOP} fill="none" stroke={C.ink} strokeWidth={2} />
                    {[1, 2, 3, 4, 5].map((k) => (
                      <line
                        key={`s${k}`}
                        x1={BAR_X}
                        x2={BAR_X + BAR_W}
                        y1={BAR_BOT - k * STEP_Y}
                        y2={BAR_BOT - k * STEP_Y}
                        stroke={C.ink}
                        strokeOpacity={0.35}
                        strokeWidth={1.1}
                      />
                    ))}
                  </g>
                  <DraggablePoint
                    x={BAR_X + BAR_W + 14}
                    y={BAR_BOT - fillH}
                    label="Fracción del cilindro que ocupa la esfera"
                    color={C.secant}
                    step={STEP_Y}
                    onMove={(_, my) => {
                      const k = Math.round((BAR_BOT - my) / STEP_Y);
                      setState((s) => ({ ...s, sixths: Math.max(1, Math.min(6, k)), checked: false }));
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

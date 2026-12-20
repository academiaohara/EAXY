"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

import { hsub } from "../svg-sub";
type State = { liters: number; checked: boolean };
const INITIAL: State = { liters: 2, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    liters: Math.round(num(s.liters, INITIAL.liters, 0, 8) * 4) / 4,
    checked: s.checked === true,
  };
};

/**
 * Reto: pecera de 25 × 20 × 16 cm (8 000 cm³ = 8 l) con:
 * - prisma de 10 × 10 × 10 cm = 1 000 cm³ = 1 l
 * - pirámide de base 10 × 15 cm y altura 15 cm = 750 cm³ = 0,75 l
 * Espacio libre para el agua = 8 − 1,75 = 6,25 l.
 */
export function checkPeceraVolume(liters: number) {
  if (Math.abs(liters - 6.25) < 1e-9) {
    return {
      ok: true,
      message: "Conseguido: 8 − (1 + 0,75) = 6,25 l. La pecera queda llena hasta el borde sin derramarse.",
    };
  }
  if (Math.abs(liters - 8) < 1e-9) {
    return {
      ok: false,
      message: "8 l es el volumen de la pecera vacía: resta el prisma (1 l) y la pirámide (0,75 l) que hay dentro.",
    };
  }
  if (Math.abs(liters - 1.75) < 1e-9) {
    return {
      ok: false,
      message: "1,75 l es lo que ocupan los adornos dentro de la pecera, no el agua que cabe.",
    };
  }
  if (liters < 6.25) {
    return {
      ok: false,
      message: `Con ${es(liters)} l de agua y 1,75 l de adornos sumas ${es(liters + 1.75)} l: aún falta agua para llenar los 8 l.`,
    };
  }
  return {
    ok: false,
    message: `Con ${es(liters)} l de agua y 1,75 l de adornos sumas ${es(liters + 1.75)} l: supera los 8 l y se derrama.`,
  };
}

/** cm³ que ocupan los adornos por debajo de la altura z (cm). */
const decorBelow = (z: number) => {
  const zp = Math.min(Math.max(z, 0), 15);
  return 100 * Math.min(Math.max(z, 0), 10) + 750 * (1 - (1 - zp / 15) ** 3);
};

/** Altura (cm) que alcanza en la pecera un volumen de agua dado (cm³); 16 si la llena. */
export function peceraLevel(waterCm3: number) {
  const water = (z: number) => 500 * z - decorBelow(z);
  if (waterCm3 >= water(16)) return 16;
  let lo = 0;
  let hi = 16;
  for (let i = 0; i < 40; i += 1) {
    const mid = (lo + hi) / 2;
    if (water(mid) < waterCm3) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

// Jarra graduada (0..8 l) y pecera de frente (25 × 16 cm a 11 px/cm).
const JUG_X = 46;
const JUG_W = 50;
const TOP = 92;
const BOT = 268;
const PX_L = (BOT - TOP) / 8; // 22 px por litro
const TANK_X = 170;
const TANK_W = 275;
const PX_CM = 11;

function Cota({ x, y1, y2 }: { x: number; y1: number; y2: number }) {
  return (
    <g stroke={C.ink} strokeWidth={1.4}>
      <line x1={x} y1={y1} x2={x} y2={y2} />
      <line x1={x - 5} y1={y1} x2={x + 5} y2={y1} />
      <line x1={x - 5} y1={y2} x2={x + 5} y2={y2} />
    </g>
  );
}

export default function E59ProblemasVolumen() {
  const [state, setState] = useNotebookState("n2e-59", INITIAL, validate);
  const result = state.checked ? checkPeceraVolume(state.liters) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Cómo plantear un problema",
      beats: 3,
      tutor: {
        say: ["Haz un esquema con las medidas, calcula cada volumen en la misma unidad y termina con la operación que pide el enunciado."],
        doubts: [
          {
            id: "m3-litros",
            label: "¿Por qué 1 m³ son 1 000 l?",
            message: "1 m³ = 1 000 dm³ y en cada dm³ cabe 1 l.",
          },
        ],
      },
    },
    {
      title: "Bolas en una caja",
      beats: 3,
      tutor: {
        say: ["Para hallar el espacio libre, resta al volumen total del recipiente el volumen de los objetos que hay dentro."],
        doubts: [
          {
            id: "aceite",
            label: "¿Por qué restar?",
            message: "Las bolas ocupan 3 925 cm³ de los 8 000 cm³ de la caja: el aceite solo llena el hueco restante.",
          },
        ],
      },
    },
    {
      title: "Desplazamiento y densidad",
      beats: 3,
      tutor: {
        say: ["Al sumergir un cuerpo, el agua sube lo que ocupa el cuerpo. Y masa = volumen · densidad."],
        doubts: [
          {
            id: "densidad",
            label: "¿Cómo paso kg/m³ a g/cm³?",
            message: "Divide entre 1 000: 7 850 kg/m³ = 7,85 g/cm³.",
          },
        ],
      },
    },
    {
      title: "Reto: llena la pecera",
      done: solved,
      tutor: {
        say: ["Prepara en la jarra el agua que cabe en la pecera con los dos adornos dentro y compruébalo."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Calcula el volumen de la pecera, el del prisma y el de la pirámide (1/3 · Abase · h), y pásalos a litros.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n2e-59"
      title="Problemas de volumen"
      level="2.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar; método en tres pasos">Cómo plantear un problema</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Un depósito mide 10 m × 9 m × 5 m. ¿Cuántas botellas de 0,75 l se llenan con él?</p>
                  <p>1. Haz un esquema con las medidas.</p>
                  <Reveal at={1} beat={beat}>
                    <p>2. Calcula el volumen y pásalo a la unidad del enunciado:</p>
                    <Formula tex="V = 10 \cdot 9 \cdot 5 = 450\,\text{m}^3 = 450\,000\,\text{l}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>3. Opera según lo que se pregunta:</p>
                    <Formula tex="450\,000 : 0{,}75 = 600\,000\ \text{botellas}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Depósito de 10 por 9 por 5 metros y botella de 0,75 litros">
                    <g pointerEvents="none">
                      <rect x={70} y={170} width={150} height={75} fill={`${C.curve}1c`} stroke={C.curve} strokeWidth={2.2} />
                      <polygon points="70,170 117.7,122.3 267.7,122.3 220,170" fill={`${C.curve}2e`} stroke={C.curve} strokeWidth={2.2} />
                      <polygon points="220,170 267.7,122.3 267.7,197.3 220,245" fill={`${C.curve}24`} stroke={C.curve} strokeWidth={2.2} />
                      <text x={145} y={265} textAnchor="middle" fontSize={13} fill={C.ink}>
                        10 m
                      </text>
                      <text x={62} y={212} textAnchor="end" fontSize={13} fill={C.ink}>
                        5 m
                      </text>
                      <text x={250} y={240} fontSize={13} fill={C.ink}>
                        9 m
                      </text>
                    </g>
                    {beat >= 1 && (
                      <g pointerEvents="none">
                        <rect x={70} y={230} width={15} height={15} fill={`${C.secant}88`} stroke={C.secant} strokeWidth={1.4} />
                        <polygon points="70,230 75.3,224.7 90.3,224.7 85,230" fill={`${C.secant}aa`} stroke={C.secant} strokeWidth={1.2} />
                        <text x={70} y={292} fontSize={13} fill={C.secant}>
                          {hsub("■ 1 m³ = 1 000 l")}
                        </text>
                        <text x={169} y={104} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.curve}>
                          {hsub("450 m³ = 450 000 l")}
                        </text>
                      </g>
                    )}
                    {beat >= 2 && (
                      <g pointerEvents="none">
                        <path
                          d="M372,150 h16 v18 q14,8 14,24 v62 q0,6 -6,6 h-32 q-6,0 -6,-6 v-62 q0,-16 14,-24 z"
                          fill={`${C.tangent}22`}
                          stroke={C.tangent}
                          strokeWidth={2}
                        />
                        <rect x={370} y={142} width={20} height={8} rx={2} fill={C.tangent} />
                        <text x={380} y={282} textAnchor="middle" fontSize={13} fill={C.tangent}>
                          0,75 l
                        </text>
                        <text x={380} y={124} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.tangent}>
                          × 600 000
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
              <PageHeading eyebrow="Explicar; volumen que queda libre">Bolas en una caja</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    En una caja de 25 cm × 20 cm × 16 cm se meten 60 bolas de radio 2,5 cm. ¿Cuántos litros de aceite caben todavía?
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>Cada bola mide 5 cm de diámetro: caben 5 · 4 · 3 = 60.</p>
                    <Formula tex="V_{\text{bolas}} = 60 \cdot \dfrac{4}{3} \cdot 3{,}14 \cdot 2{,}5^3 = 3\,925\,\text{cm}^3" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>El aceite llena lo que queda:</p>
                    <Formula tex="V_{\text{aceite}} = 8\,000 - 3\,925 = 4\,075\,\text{cm}^3 = 4{,}075\,\text{l}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Caja con 60 bolas en capas y el aceite que llena el hueco">
                    <g pointerEvents="none">
                      <rect x={100} y={100} width={250} height={160} fill={beat >= 2 ? "#fde04788" : `${C.curve}10`} stroke={C.curve} strokeWidth={2.2} />
                      <polygon points="100,100 142,58 392,58 350,100" fill={beat >= 2 ? "#fde04755" : `${C.curve}22`} stroke={C.curve} strokeWidth={2.2} />
                      <polygon points="350,100 392,58 392,218 350,260" fill={beat >= 2 ? "#fde04766" : `${C.curve}1a`} stroke={C.curve} strokeWidth={2.2} />
                      {beat >= 1 &&
                        Array.from({ length: 15 }, (_, k) => (
                          <circle
                            key={k}
                            cx={125 + (k % 5) * 50}
                            cy={235 - Math.floor(k / 5) * 50}
                            r={24}
                            fill="#ffffff"
                            stroke={C.secant}
                            strokeWidth={1.6}
                          />
                        ))}
                      <text x={225} y={282} textAnchor="middle" fontSize={13} fill={C.ink}>
                        25 cm
                      </text>
                      <text x={90} y={184} textAnchor="end" fontSize={13} fill={C.ink}>
                        16 cm
                      </text>
                      <text x={380} y={256} fontSize={13} fill={C.ink}>
                        20 cm
                      </text>
                      {beat >= 1 && (
                        <text x={246} y={44} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.secant}>
                          5 de largo · 4 de fondo · 3 de alto
                        </text>
                      )}
                      {beat >= 2 && (
                        <text x={225} y={306} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.tangent}>
                          {hsub("aceite: 4 075 cm³")}
                        </text>
                      )}
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          const level = beat >= 1 ? 140 : 160;
          return (
            <>
              <PageHeading eyebrow="Explicar; lo sumergido desplaza su volumen">Desplazamiento y densidad</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Un recipiente de base 25 cm × 20 cm tiene agua hasta 10 cm. Al meter una piedra, el agua sube hasta 12 cm.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>El agua que sube ocupa lo mismo que la piedra:</p>
                    <Formula tex="V_{\text{piedra}} = 25 \cdot 20 \cdot 2 = 1\,000\,\text{cm}^3" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Si la piedra tiene una densidad de 2,5 g/cm³:</p>
                    <Formula tex="m = V \cdot d = 1\,000 \cdot 2{,}5 = 2\,500\,\text{g} = 2{,}5\,\text{kg}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Recipiente con agua: al meter la piedra el nivel sube 2 cm">
                    <g pointerEvents="none">
                      <rect x={100} y={level} width={250} height={260 - level} fill="#38bdf833" />
                      {beat >= 1 && <rect x={100} y={140} width={250} height={20} fill={`${C.secant}55`} />}
                      <line x1={100} y1={level} x2={350} y2={level} stroke={C.curve} strokeWidth={2} />
                      {beat >= 1 && <line x1={100} y1={160} x2={350} y2={160} stroke={C.curve} strokeWidth={1.2} strokeDasharray="4 4" />}
                      <path
                        d={
                          beat >= 1
                            ? "M196,258 q-6,-22 14,-30 q20,-10 40,-2 q18,8 10,26 q-2,6 -8,6 h-50 z"
                            : "M196,78 q-6,-22 14,-30 q20,-10 40,-2 q18,8 10,26 q-2,6 -8,6 h-50 z"
                        }
                        fill="#cbd5e1"
                        stroke={C.ink}
                        strokeWidth={1.8}
                      />
                      <path d="M100,100 V260 H350 V100" fill="none" stroke={C.ink} strokeWidth={2.4} />
                      <text x={92} y={164} textAnchor="end" fontSize={13} fill={C.muted}>
                        10 cm
                      </text>
                      {beat >= 1 && (
                        <>
                          <Cota x={364} y1={140} y2={160} />
                          <text x={376} y={155} fontSize={13} fontWeight={600} fill={C.secant}>
                            sube 2 cm
                          </text>
                        </>
                      )}
                      <text x={225} y={282} textAnchor="middle" fontSize={13} fill={C.ink}>
                        base 25 × 20 cm
                      </text>
                      {beat >= 2 && (
                        <text x={225} y={306} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.tangent}>
                          {hsub("piedra: 1 000 cm³ · 2,5 g/cm³ = 2,5 kg")}
                        </text>
                      )}
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const jugY = BOT - state.liters * PX_L;
        const level = state.checked ? peceraLevel(state.liters * 1000) : 0;
        const overflow = state.checked && state.liters > 6.25 + 1e-9;
        const waterTop = BOT - level * PX_CM;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Llena la pecera</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Una pecera mide <strong>25 cm × 20 cm × 16 cm</strong>. En el fondo hay un <strong>prisma de 10 × 10 × 10 cm</strong> y una{" "}
                  <strong>pirámide de base 10 × 15 cm y altura 15 cm</strong>.
                </p>
                <p>Arrastra el nivel de la jarra hasta el agua justa para llenar la pecera hasta el borde. Al comprobar, la jarra se vacía en la pecera.</p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: jarra graduada en litros y pecera con dos adornos">
                  {/* Jarra graduada: marcas cada 0,25 l y número cada litro, a la izquierda */}
                  <g pointerEvents="none">
                    <text x={JUG_X + JUG_W / 2} y={76} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.curve}>
                      Jarra
                    </text>
                    {!state.checked && <rect x={JUG_X} y={jugY} width={JUG_W} height={BOT - jugY} fill="#38bdf844" />}
                    <path d={`M${JUG_X},${TOP} V${BOT} H${JUG_X + JUG_W} V${TOP}`} fill="none" stroke={C.ink} strokeWidth={2} />
                    {Array.from({ length: 33 }, (_, k) => {
                      const yy = BOT - (k / 4) * PX_L;
                      const whole = k % 4 === 0;
                      return (
                        <g key={`j${k}`}>
                          <line x1={JUG_X} x2={JUG_X + (whole ? 12 : k % 2 === 0 ? 8 : 5)} y1={yy} y2={yy} stroke={C.ink} strokeWidth={whole ? 1.4 : 1} />
                          {whole && (
                            <text x={JUG_X - 6} y={yy + 4} textAnchor="end" fontSize={11} fill={C.muted}>
                              {k / 4} l
                            </text>
                          )}
                        </g>
                      );
                    })}
                    <line x1={JUG_X} x2={JUG_X + JUG_W + 12} y1={jugY} y2={jugY} stroke={C.curve} strokeWidth={2} />
                  </g>
                  <DraggablePoint
                    x={JUG_X + JUG_W + 12}
                    y={jugY}
                    label="Nivel de agua de la jarra"
                    color={C.curve}
                    step={PX_L / 4}
                    onMove={(_, my) => {
                      const raw = (BOT - my) / PX_L;
                      const nextL = Math.max(0, Math.min(8, Math.round(raw * 4) / 4));
                      setState((s) => ({ ...s, liters: nextL, checked: false }));
                    }}
                  />

                  {/* Pecera de frente: prisma (10 cm) y pirámide (15 cm de base y de alto) */}
                  <g pointerEvents="none">
                    <text x={TANK_X + TANK_W / 2} y={76} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink}>
                      Pecera 25 × 20 × 16 cm
                    </text>
                    {state.checked && (
                      <rect x={TANK_X} y={waterTop} width={TANK_W} height={BOT - waterTop} fill={solved ? `${C.tangent}38` : "#38bdf844"} />
                    )}
                    <rect x={TANK_X} y={BOT - 10 * PX_CM} width={10 * PX_CM} height={10 * PX_CM} fill="#e2e8f0" stroke={C.secant} strokeWidth={2} />
                    <text x={TANK_X + 5 * PX_CM} y={BOT - 5 * PX_CM + 4} textAnchor="middle" fontSize={12} fill={C.secant}>
                      prisma
                    </text>
                    <polygon
                      points={`${TANK_X + 10 * PX_CM},${BOT} ${TANK_X + TANK_W},${BOT} ${TANK_X + 17.5 * PX_CM},${BOT - 15 * PX_CM}`}
                      fill="#e2e8f0"
                      stroke={C.point}
                      strokeWidth={2}
                    />
                    <text x={TANK_X + 17.5 * PX_CM} y={BOT - 12} textAnchor="middle" fontSize={12} fill={C.point}>
                      pirámide
                    </text>
                    <rect x={TANK_X} y={TOP} width={TANK_W} height={BOT - TOP} fill="none" stroke={C.ink} strokeWidth={2.2} />
                    {overflow && (
                      <g fill="#38bdf8">
                        <ellipse cx={TANK_X + TANK_W + 8} cy={TOP + 14} rx={3} ry={5} />
                        <ellipse cx={TANK_X + TANK_W + 12} cy={TOP + 36} rx={3} ry={5} />
                        <ellipse cx={TANK_X + TANK_W + 8} cy={TOP + 58} rx={3} ry={5} />
                      </g>
                    )}
                  </g>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

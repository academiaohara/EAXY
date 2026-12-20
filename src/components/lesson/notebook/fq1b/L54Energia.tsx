"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { miles } from "./gravedad";
import { hsub } from "../svg-sub";
import { CoheteEscapeSketch } from "./tema12-sketches";

/** Física y Química 1.º Bachillerato · 12 Fuerzas gravitatorias · 4. Energía potencial gravitatoria. */

/** Reto: planeta de R = 2000 km y g₀ = 8 m/s² (G·M = g₀·R² = 3,2 · 10⁴ km³/s²). Velocidad de lanzamiento vertical
 *  para subir hasta h = R = 2000 km: ½·v² − G·M/R = −G·M/(2R) → v² = G·M/R = 16 → v = 4 km/s. */
export const R = 2000;
export const GM = 32000;
export const TARGET_H = 2000;
export const V_MIN = 1;
export const V_MAX = 6;
export const V_STEP = 0.25;

type State = { v: number; checked: boolean };
const INITIAL: State = { v: V_MIN, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.v === "number" && s.v >= V_MIN && s.v <= V_MAX && Number.isInteger(s.v / V_STEP);
  return { v: ok ? (s.v as number) : V_MIN, checked: s.checked === true };
};

/** Velocidad de escape del planeta, km/s. */
export const V_ESCAPE = Math.sqrt((2 * GM) / R);
/** Altura máxima (km) lanzando en vertical a v km/s; infinito si escapa. */
export const maxHeight = (v: number) => {
  const den = 1 - (v * v * R) / (2 * GM);
  return den <= 0 ? Infinity : Math.round((R / den - R) * 1e6) / 1e6;
};

export function checkLaunch(v: number) {
  const h = maxHeight(v);
  if (h === TARGET_H) return { ok: true, message: "Conseguido: a 4 km/s, ½·v² = 8 km²/s², justo lo que sube la energía potencial de −G·M/R = −16 a −G·M/2R = −8 por kilogramo." };
  if (h === Infinity) return { ok: false, message: `A ${num(v)} km/s supera la velocidad de escape, ≈ 5,66 km/s: no vuelve nunca.` };
  return { ok: false, message: `A ${num(v)} km/s sube hasta unos ${miles(h)} km de altura. ${h < TARGET_H ? "Lánzalo más rápido." : "Te has pasado."}` };
}

/** Dibujo del reto: planeta a la izquierda, 1 px = 44 km. */
const S = 44;
const P = { x: 136, y: 214 };
const round2 = (n: number) => Number(n.toFixed(2));

export default function L54Energia() {
  const [state, setState] = useNotebookState("fq1b-54", INITIAL, validate);
  const result = state.checked ? checkLaunch(state.v) : null;
  const solved = result?.ok === true;
  const h = maxHeight(state.v);
  const escapes = h === Infinity;
  const topY = escapes ? 48 : round2(P.y - R / S - Math.min(h, 6500) / S);
  const rp = round2(R / S);
  const rTarget = round2((R + TARGET_H) / S);
  const kinPerKg = round2(0.5 * state.v * state.v);

  const pages: NotebookPage[] = [
    {
      title: "Energía potencial gravitatoria",
      beats: 3,
      tutor: {
        say: ["Lejos de la superficie, m·g·h deja de valer porque g cambia con la altura. Hay que usar la expresión general, con el cero en el infinito."],
        doubts: [{ id: "negativa", label: "¿Cómo puede ser negativa una energía?", message: "Solo importan las diferencias. Con el cero en el infinito, un cuerpo ligado a un planeta tiene menos energía que si estuviera libre: por eso sale negativa." }],
      },
    },
    {
      title: "Velocidad de escape",
      beats: 2,
      tutor: {
        say: ["Para escapar, la energía cinética tiene que compensar la potencial negativa: la energía mecánica total debe llegar a cero."],
        doubts: [{ id: "direccion", label: "¿Importa hacia dónde se lance?", message: "Para escapar, no: la energía no depende de la dirección. Sí importa para no chocar con el propio planeta, y lanzar hacia el este aprovecha su giro." }],
      },
    },
    {
      title: "Lanza hasta 2000 km",
      done: solved,
      tutor: {
        say: ["Elige la velocidad de lanzamiento vertical para que el proyectil suba justo 2000 km."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Conserva la energía por kilogramo: ½·v² − G·M/R = −G·M/(2R). Arriba la velocidad es cero." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq1b-54" title="Energía potencial gravitatoria" level="Física y Química; 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; Ep = −G·M·m / r">Energía potencial gravitatoria</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El cero de energía potencial se pone en el infinito, donde la atracción desaparece.</p>
                    <Formula tex="E_p = -\,G\,\dfrac{M\,m}{r}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Más cerca del planeta, más negativa: subir un cuerpo aumenta su energía potencial, igual que con m·g·h.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Cerca de la superficie, la diferencia entre dos alturas vuelve a ser m·g·h.</p>
                    <Note tone="blue">m·g·h solo vale si h es pequeña frente al radio.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Gráfica de la energía potencial frente a la distancia">
                    <rect x={14} y={14} width={452} height={292} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                    <rect x={28} y={24} width={224} height={24} rx={8} fill="#efe6d2" stroke="#c8b896" />
                    <text x={140} y={40} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      {hsub("Pozo de potencial: Ep = −G·M·m / r")}
                    </text>
                    <rect x={28} y={56} width={424} height={236} rx={12} fill="#fffef7" stroke="#ddd0b8" />
                    <line x1={74} x2={426} y1={84} y2={84} stroke={C.ink} strokeWidth={1.6} />
                    <line x1={74} x2={74} y1={68} y2={274} stroke={C.ink} strokeWidth={1.6} />
                    <text x={426} y={76} textAnchor="end" fontSize={12} fill={C.muted}>
                      r
                    </text>
                    <text x={66} y={88} textAnchor="end" fontSize={11.5} fontWeight={600} fill={C.ink}>
                      0
                    </text>
                    <text x={82} y={272} fontSize={12} fontWeight={600} fill={C.muted}>
                      {hsub("Ep")}
                    </text>
                    <path
                      d={Array.from({ length: 30 }, (_, i) => {
                        const r = 1 + i * 0.23;
                        return `${i === 0 ? "M" : "L"}${round2(74 + r * 44)},${round2(84 + 162 / r)}`;
                      }).join(" ")}
                      fill="none"
                      stroke={C.curve}
                      strokeWidth={2.8}
                      strokeLinecap="round"
                    />
                    {beat >= 1 && (
                      <g>
                        <circle cx={118} cy={246} r={6} fill={C.point} stroke="#fffef7" strokeWidth={1.4} />
                        <circle cx={162} cy={165} r={6} fill={C.point} stroke="#fffef7" strokeWidth={1.4} />
                        <text x={174} y={176} fontSize={12} fontWeight={700} fill={C.point}>
                          más arriba, menos negativa
                        </text>
                      </g>
                    )}
                    {beat >= 2 && (
                      <text x={128} y={266} fontSize={11.5} fontWeight={700} fill={C.tangent}>
                        superficie (R)
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; energía mecánica igual a cero">Velocidad de escape</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un cuerpo lanzado hacia arriba frena y vuelve si su energía mecánica es negativa.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si es cero o positiva, llega al infinito sin volver. El límite da la velocidad de escape.</p>
                    <Formula tex="\tfrac12 m v_e^2 - G\,\dfrac{M m}{R} = 0 \;\Rightarrow\; v_e = \sqrt{\dfrac{2 G M}{R}}" />
                    <Note tone="blue">En la Tierra, unos 11,2 km/s.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Lanzamiento que vuelve y lanzamiento que escapa">
                    <rect x={14} y={14} width={452} height={292} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                    <rect x={28} y={24} width={224} height={24} rx={8} fill="#efe6d2" stroke="#c8b896" />
                    <text x={140} y={40} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      Condición de escape (Em ≥ 0)
                    </text>
                    <rect x={28} y={56} width={424} height={236} rx={12} fill="#fffef7" stroke="#ddd0b8" />
                    <path d="M132,292 A108,108 0 0 1 348,292 Z" fill={`${C.curve}2e`} stroke={C.curve} strokeWidth={2} />
                    <Arrow x1={196} y1={200} x2={196} y2={114} color={C.derivative} width={2.6} />
                    <text x={186} y={118} textAnchor="end" fontSize={12} fontWeight={700} fill={C.derivative}>
                      vuelve (Em &lt; 0)
                    </text>
                    {beat >= 1 && (
                      <g>
                        <Arrow x1={284} y1={200} x2={284} y2={76} color={C.tangent} width={2.6} />
                        <CoheteEscapeSketch x={338} y={96} w={40} />
                        <text x={294} y={88} fontSize={12} fontWeight={700} fill={C.tangent}>
                          escapa (Em ≥ 0)
                        </text>
                        <text x={240} y={272} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.ink}>
                          {hsub("En la Tierra: v_e ≈ 11,2 km/s")}
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Lanza hasta 2000 km</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un planeta sin atmósfera tiene 2000 km de radio y g = 8 m/s² en la superficie. Elige la velocidad de lanzamiento vertical para que el proyectil suba justo 2000 km.</p>
                <p className="nb-caption">Arrastra el punto de la escala de velocidad. La línea marca hasta dónde sube.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: velocidad de lanzamiento para subir 2000 kilómetros">
                  <defs>
                    <clipPath id="fq1b54-clip">
                      <rect x={24} y={42} width={432} height={214} rx={11} />
                    </clipPath>
                  </defs>
                  <rect x={14} y={6} width={452} height={260} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                  <rect x={24} y={13} width={210} height={22} rx={8} fill="#efe6d2" stroke="#c8b896" />
                  <text x={129} y={28} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.ink}>
                    R = 2000 km · escape ≈ 5,66 km/s
                  </text>
                  <rect
                    x={244}
                    y={13}
                    width={212}
                    height={22}
                    rx={8}
                    fill={escapes ? `${C.curve}22` : solved ? `${C.tangent}22` : "#fffef7"}
                    stroke={escapes ? C.curve : solved ? C.tangent : "#d8ccb4"}
                  />
                  <text x={350} y={28} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={escapes ? C.curve : solved ? C.tangent : C.ink}>
                    {escapes ? "escapa al infinito" : `sube ${miles(h)} km`}
                  </text>

                  <rect x={24} y={42} width={432} height={214} rx={11} fill="#fffef7" stroke="#ddd0b8" />
                  <g clipPath="url(#fq1b54-clip)">
                    <path d={`M${round2(P.x - rTarget)},${P.y} A${rTarget},${rTarget} 0 0 1 ${round2(P.x + rTarget)},${P.y}`} fill="none" stroke={C.ink} strokeDasharray="4 4" />
                    <text x={P.x + 64} y={round2(P.y - rTarget - 6)} fontSize={11} fontWeight={600} fill={C.ink}>
                      2000 km de altura
                    </text>
                    <circle cx={P.x} cy={P.y} r={rp} fill={`${C.curve}38`} stroke={C.curve} strokeWidth={2} />
                    {escapes ? (
                      <Arrow x1={P.x} y1={round2(P.y - rp)} x2={P.x} y2={48} color={C.curve} width={3} />
                    ) : (
                      <line x1={P.x} x2={P.x} y1={round2(P.y - rp)} y2={topY} stroke={solved ? C.tangent : C.point} strokeWidth={3} strokeDasharray="6 4" />
                    )}
                    {!escapes && <circle cx={P.x} cy={topY} r={6} fill={solved ? C.tangent : C.point} stroke="#fffef7" strokeWidth={1.4} />}
                  </g>

                  <rect x={286} y={54} width={158} height={188} rx={10} fill="#faf6ec" stroke="#d8ccb4" />
                  <CoheteEscapeSketch x={365} y={84} w={40} />
                  <text x={365} y={124} textAnchor="middle" fontSize={11} fontWeight={700} fill={C.ink}>
                    Energía por kg
                  </text>
                  <text x={365} y={148} textAnchor="middle" fontSize={11.5} fill={C.point}>
                    {`½·v² = ${num(kinPerKg, 2)} km²/s²`}
                  </text>
                  <text x={365} y={170} textAnchor="middle" fontSize={11} fill={C.muted}>
                    {hsub("meta (2R): 8 km²/s²")}
                  </text>
                  <text x={365} y={196} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={solved ? C.tangent : escapes ? C.curve : C.muted}>
                    {escapes ? "Em ≥ 0 (no vuelve)" : solved ? "¡Altura exacta!" : h < TARGET_H ? "Falta energía" : "Demasiado impulso"}
                  </text>

                  <Scale x0={240} y={300} width={160} min={V_MIN} max={V_MAX} step={V_STEP} value={state.v} label="velocidad de lanzamiento" unit="km/s" color={C.point} onChange={(v) => setState((s) => { const r = Math.round(v / V_STEP) * V_STEP; return s.v === r ? s : { v: r, checked: false }; })} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

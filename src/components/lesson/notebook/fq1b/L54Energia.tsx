"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { miles } from "./gravedad";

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

/** Dibujo del reto: planeta a la izquierda, 1 px = 40 km. */
const S = 40;
const P = { x: 110, y: 220 };

export default function L54Energia() {
  const [state, setState] = useNotebookState("fq1b-54", INITIAL, validate);
  const result = state.checked ? checkLaunch(state.v) : null;
  const solved = result?.ok === true;
  const h = maxHeight(state.v);
  const topY = P.y - R / S - Math.min(h, 10000) / S;
  const escapes = h === Infinity;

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
    <Notebook lessonId="fq1b-54" title="Energía potencial gravitatoria" level="Física y Química · 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · Ep = −G·M·m / r">Energía potencial gravitatoria</PageHeading>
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
                    <line x1={60} x2={450} y1={60} y2={60} stroke={C.muted} />
                    <line x1={60} x2={60} y1={40} y2={290} stroke={C.muted} />
                    <text x={450} y={50} textAnchor="end" fontSize={12} fill={C.muted}>
                      r
                    </text>
                    <text x={52} y={64} textAnchor="end" fontSize={12} fill={C.muted}>
                      0
                    </text>
                    <text x={68} y={286} fontSize={12} fill={C.muted}>
                      Ep
                    </text>
                    <path d={Array.from({ length: 30 }, (_, i) => { const r = 1 + i * 0.25; return `${i === 0 ? "M" : "L"}${60 + r * 45},${60 + 200 / r}`; }).join(" ")} fill="none" stroke={C.curve} strokeWidth={2.5} />
                    {beat >= 1 && <circle cx={105} cy={260} r={6} fill={C.point} />}
                    {beat >= 1 && <circle cx={150} cy={160} r={6} fill={C.point} />}
                    {beat >= 1 && (
                      <text x={162} y={178} fontSize={12} fill={C.point}>
                        más arriba, menos negativa
                      </text>
                    )}
                    {beat >= 2 && (
                      <text x={120} y={274} fontSize={12} fill={C.tangent}>
                        superficie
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
              <PageHeading eyebrow="Explicar · energía mecánica igual a cero">Velocidad de escape</PageHeading>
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
                    <path d="M130.5,320 A110,110 0 0 1 349.5,320 Z" fill={`${C.curve}33`} stroke={C.curve} strokeWidth={2} />
                    <Arrow x1={200} y1={222} x2={200} y2={130} color={C.derivative} width={2.5} />
                    <text x={190} y={130} textAnchor="end" fontSize={12} fill={C.derivative}>
                      vuelve
                    </text>
                    {beat >= 1 && <Arrow x1={280} y1={222} x2={280} y2={30} color={C.tangent} width={2.5} />}
                    {beat >= 1 && (
                      <text x={292} y={40} fontSize={12} fill={C.tangent}>
                        escapa
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Lanza hasta 2000 km</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un planeta sin atmósfera tiene 2000 km de radio y g = 8 m/s² en la superficie. Elige la velocidad de lanzamiento vertical para que el proyectil suba justo 2000 km.</p>
                <p className="nb-caption">Arrastra el punto de la escala de velocidad. La línea marca hasta dónde sube.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: velocidad de lanzamiento para subir 2000 kilómetros">
                  <path d={`M${P.x - (R + TARGET_H) / S},${P.y} A${(R + TARGET_H) / S},${(R + TARGET_H) / S} 0 0 1 ${P.x + (R + TARGET_H) / S},${P.y}`} fill="none" stroke={C.ink} strokeDasharray="3 4" />
                  <text x={P.x + 70} y={P.y - (R + TARGET_H) / S - 6} fontSize={12} fill={C.ink}>
                    2000 km de altura
                  </text>
                  <circle cx={P.x} cy={P.y} r={R / S} fill={`${C.curve}44`} stroke={C.curve} strokeWidth={2} />
                  {escapes ? (
                    <Arrow x1={P.x} y1={P.y - R / S} x2={P.x} y2={14} color={C.curve} width={3} />
                  ) : (
                    <line x1={P.x} x2={P.x} y1={P.y - R / S} y2={topY} stroke={solved ? C.tangent : C.point} strokeWidth={3} strokeDasharray="6 4" />
                  )}
                  {!escapes && <circle cx={P.x} cy={topY} r={6} fill={solved ? C.tangent : C.point} />}
                  <text x={460} y={24} textAnchor="end" fontSize={13} fill={solved ? C.tangent : C.ink}>
                    {escapes ? "escapa" : `sube ${miles(h)} km`}
                  </text>
                  <text x={460} y={48} textAnchor="end" fontSize={12} fill={C.muted}>
                    escape ≈ 5,66 km/s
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

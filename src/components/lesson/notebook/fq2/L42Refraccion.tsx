"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { Ray } from "./luz";

/** Física y Química 2.º ESO · 09 La luz y el sonido · 3. Refracción de la luz. */

/** Velocidades en miles de km/s. c = 300 mil km/s; reto: un vidrio de n = 1,5. */
export const LIGHT = 300;
export const TARGET_N = 1.5;
export const INCIDENCE = 50;

type State = { v: number; checked: boolean };
const INITIAL: State = { v: 275, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.v === "number" && Number.isInteger(s.v / 25) && s.v >= 100 && s.v <= LIGHT;
  return { v: ok ? (s.v as number) : 275, checked: s.checked === true };
};

/** Índice de refracción de un medio en el que la luz va a `v` (miles de km/s). */
export const index = (v: number) => LIGHT / v;

/** Ángulo de refracción (grados) al pasar del aire a un medio de índice n con incidencia `i` grados. */
export const refracted = (n: number, i = INCIDENCE) => (Math.asin(Math.sin((i * Math.PI) / 180) / n) * 180) / Math.PI;

export function checkGlass(v: number) {
  const n = index(v);
  if (n === TARGET_N) return { ok: true, message: "Conseguido: n = 300 000 / 200 000 = 1,5. En este vidrio la luz va a 200 000 km/s y el rayo se acerca a la normal." };
  return { ok: false, message: `Con v = ${v} 000 km/s, n = 300 000 / ${v} 000 ${plainRelation(n, 2)}; tiene que ser 1,5. ${n < TARGET_N ? "La luz tiene que ir más despacio." : "La luz tiene que ir más deprisa."}` };
}

const OX = 246;
const OY = 146;
const LENGTH = 112;
// A radio fijo, la ley de Snell hace que el desplazamiento horizontal sea proporcional a v.
const STEP_X = LENGTH * Math.sin(INCIDENCE * Math.PI / 180) * 25 / LIGHT;

/** Rayo que pasa del aire (arriba) a un medio de índice n (abajo) en el punto (246, 146). */
function Refraction({ n, color = C.curve, label, showStraightHint = false }: { n: number; color?: string; label?: string; showStraightHint?: boolean }) {
  const ox = OX;
  const oy = OY;
  const L = LENGTH;
  const i = (INCIDENCE * Math.PI) / 180;
  const r = (refracted(n) * Math.PI) / 180;
  const alphaHex = Math.round(18 + Math.min(1.5, n - 1) * 32)
    .toString(16)
    .padStart(2, "0");


  return (
    <g>
      {/* Bloque del segundo medio */}
      <rect x={32} y={oy} width={416} height={112} rx={6} fill={`${C.curve}${alphaHex}`} />
      <line x1={32} x2={448} y1={oy} y2={oy} stroke={C.ink} strokeWidth={1.8} />

      <path d="M32 252 L40 261 H438 L448 252 Z" fill="#9ccbe0" stroke="#6597b5" />
      <path d="M47 246 L63 230 M58 246 L82 222" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
      <g transform="translate(160 74) rotate(40)" stroke={C.ink} strokeWidth={1.4}>
        <rect x={-60} y={-10} width={52} height={20} rx={4} fill="#386589" />
        <path d="M-50 -5 H-26" stroke="#90c9e8" strokeWidth={3} />
        <rect x={-12} y={-8} width={12} height={16} rx={2} fill="#fac96e" />
      </g>
      {/* Normal */}
      <line x1={ox} x2={ox} y1={oy - 114} y2={oy + 112} stroke={C.muted} strokeDasharray="5 4" strokeWidth={1.5} />

      {/* Prolongación recta del rayo incidente */}
      <line x1={ox} y1={oy} x2={ox + L * Math.sin(i)} y2={oy + L * Math.cos(i)} stroke={C.muted} strokeDasharray="3 4" strokeOpacity={0.55} />
      {showStraightHint && (
        <text x={ox + L * Math.sin(i) + 6} y={oy + L * Math.cos(i) - 18} textAnchor="start" fontSize={10.5} fill={C.muted} paintOrder="stroke" stroke="#fffef7" strokeWidth={3}>
          sin desviarse
        </text>
      )}

      {/* Rayos incidente y refractado */}
      <Ray x1={ox - L * Math.sin(i)} y1={oy - L * Math.cos(i)} x2={ox} y2={oy} color={C.secant} width={2.3} />
      <Ray x1={ox} y1={oy} x2={ox + L * Math.sin(r)} y2={oy + L * Math.cos(r)} color={color} width={2.4} />

      {/* Arcos de ángulo */}
      <path d={`M${ox - 40 * Math.sin(i)},${oy - 40 * Math.cos(i)} A40,40 0 0 1 ${ox},${oy - 40}`} fill="none" stroke={C.secant} strokeWidth={1.8} />
      <path d={`M${ox},${oy + 40} A40,40 0 0 0 ${ox + 40 * Math.sin(r)},${oy + 40 * Math.cos(r)}`} fill="none" stroke={color} strokeWidth={1.8} />

      {/* Rótulos y pastillas en z-order superior */}
      <text x={ox + 8} y={oy - 102} fontSize={11.5} fontWeight={600} fill={C.muted} paintOrder="stroke" stroke="#fffef7" strokeWidth={4}>
        normal
      </text>
      <text x={ox - 12} y={oy - 63} textAnchor="end" fontSize={13} fontWeight={700} fill={C.secant} paintOrder="stroke" stroke="#fffef7" strokeWidth={4}>
        i = 50°
      </text>
      <text x={392} y={234} textAnchor="middle" fontSize={13} fontWeight={700} fill={color} paintOrder="stroke" stroke="#fffef7" strokeWidth={4}>
        {`r ${plainRelation(refracted(n), 0)}°`}
      </text>

      <rect x={42} y={oy - 32} width={96} height={22} rx={6} fill="#fffef7" stroke={`${C.muted}66`} />
      <text x={90} y={oy - 17} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.muted}>
        aire (n ≈ 1)
      </text>
      {label && (
        <g>
          <rect x={42} y={oy + 10} width={Math.max(96, label.length * 7.2 + 20)} height={24} rx={6} fill="#fffef7" stroke={`${color}77`} />
          <text x={42 + Math.max(96, label.length * 7.2 + 20) / 2} y={oy + 26} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={color}>
            {label}
          </text>
        </g>
      )}
    </g>
  );
}

const MEDIA = [
  { name: "aire", v: 300, n: "n ≈ 1" },
  { name: "agua", v: 225, n: "n ≈ 1,33" },
  { name: "vidrio", v: 200, n: "n ≈ 1,5" },
  { name: "diamante", v: 124, n: "n ≈ 2,42" },
];

export default function L42Refraccion() {
  const [state, setState] = useNotebookState("fq2-42", INITIAL, validate);
  const result = state.checked ? checkGlass(state.v) : null;
  const solved = result?.ok === true;
  const n = index(state.v);

  const pages: NotebookPage[] = [
    {
      title: "La luz cambia de velocidad",
      beats: 2,
      tutor: {
        say: ["La luz va más despacio en el agua o en el vidrio que en el aire. El índice de refracción mide cuánto se frena."],
        doubts: [{ id: "menor", label: "¿Puede ser n menor que 1?", message: "No: ningún medio deja que la luz vaya más deprisa que en el vacío, así que n ≥ 1." }],
      },
    },
    {
      title: "Se acerca o se aleja de la normal",
      beats: 2,
      tutor: {
        say: ["Al cambiar de velocidad, la luz cambia de dirección: es la refracción."],
        doubts: [{ id: "vuelta", label: "¿Y al salir del agua?", message: "El camino es el mismo pero al revés: al pasar a un medio de menor n, el rayo se aleja de la normal." }],
      },
    },
    {
      title: "Fabrica un vidrio",
      done: solved,
      tutor: {
        say: ["Ajusta la velocidad de la luz en el material para que su índice de refracción sea 1,5, el de un vidrio corriente."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "n = c / v, con c = 300 000 km/s. Busca la v que hace que el cociente sea 1,5." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-42" title="Refracción de la luz" level="Física y Química; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; el índice de refracción">La luz cambia de velocidad</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En el vacío la luz va a c = 300 000 km/s. En los materiales transparentes va más despacio.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="n = \dfrac{c}{v}" />
                    <p>Aire: n ≈ 1. Agua: n ≈ 1,33. Vidrio: n ≈ 1,5. Diamante: n ≈ 2,42.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Velocidad de la luz en el aire, el agua, el vidrio y el diamante">
                    <text x={240} y={34} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink}>
                      Velocidad de la luz en cada medio
                    </text>

                    {MEDIA.map((m, k) => {
                      const barW = (m.v / 300) * 160;
                      const y = 66 + k * 52;
                      return (
                        <g key={m.name}>
                          <text x={82} y={y + 16} textAnchor="end" fontSize={13} fontWeight={600} fill={C.ink}>
                            {m.name}
                          </text>
                          <rect x={92} y={y} width={160} height={22} rx={5} fill="#f8fafc" stroke={`${C.muted}44`} />
                          <rect x={92} y={y} width={barW} height={22} rx={5} fill={k === 0 ? "#fde68a" : "#fed7aa"} stroke={C.secant} strokeWidth={1.4} />
                          <text x={262} y={y + 16} fontSize={12} fontWeight={600} fill={C.ink}>
                            {`≈ ${m.v} 000 km/s`}
                          </text>
                          {beat >= 1 && (
                            <g>
                              <rect x={386} y={y - 1} width={78} height={24} rx={7} fill="#eef5fc" stroke={`${C.curve}66`} />
                              <text x={425} y={y + 15} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.curve}>
                                {m.n}
                              </text>
                            </g>
                          )}
                        </g>
                      );
                    })}

                    {beat >= 1 && (
                      <g>
                        <rect x={102} y={272} width={276} height={28} rx={14} fill="#eef5fc" stroke={`${C.curve}66`} />
                        <text x={240} y={291} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink}>
                          Más lenta → mayor índice n
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; el rayo se desvía">Se acerca o se aleja de la normal</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Al pasar del aire al agua (mayor n), el rayo se <strong>acerca a la normal</strong>. Al pasar a un medio de menor n, se aleja.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Por eso un lápiz parece quebrado en un vaso de agua y una piscina parece menos profunda de lo que es.</p>
                    <Note tone="blue">Las lentes de gafas y cámaras funcionan gracias a la refracción.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Rayo que pasa del aire al agua y se acerca a la normal">
                    <Refraction n={4 / 3} label="agua (n ≈ 1,33)" showStraightHint />
                    {beat >= 1 && (
                      <g>
                        <rect x={82} y={274} width={316} height={28} rx={14} fill="#eef5fc" stroke={`${C.curve}66`} />
                        <text x={240} y={292} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink}>
                          Al frenarse, el rayo se acerca a la normal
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
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Fabrica un vidrio</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un vidrio corriente tiene n = 1,5. ¿A qué velocidad tiene que ir la luz en el material para que su índice sea ese?</p>
                <p className="nb-caption">Arrastra la punta del rayo dentro del material. Observa qué velocidad corresponde a cada desviación. Afina con las flechas.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: velocidad de la luz en un vidrio de índice 1,5">
                  <Refraction n={n} color={solved ? C.tangent : C.curve} label={`material: n ${plainRelation(n, 2)}`} />
                  <text x={240} y={299} textAnchor="middle" fontWeight={700} fontSize={16} fill={C.ink}>
                    {state.v} 000 km/s
                  </text>
                  <DraggablePoint
                    x={OX + STEP_X * state.v / 25}
                    y={OY + LENGTH * Math.cos(refracted(n) * Math.PI / 180)}
                    label={`Rayo refractado a ${state.v} 000 km/s`}
                    step={STEP_X}
                    color={solved ? C.tangent : C.curve}
                    onMove={x => {
                      const v = Math.max(100, Math.min(LIGHT, 25 * Math.round((x - OX) / STEP_X)));
                      setState(s => s.v === v ? s : { v, checked: false });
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

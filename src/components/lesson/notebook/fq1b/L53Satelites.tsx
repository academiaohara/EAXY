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
import { CronometroGravitacionSketch, SateliteEspacialSketch, TierraGravitacionSketch } from "./tema12-sketches";

/** Física y Química 1.º Bachillerato · 12 Fuerzas gravitatorias · 3. Satélites y órbitas. */

/** Reto (G·M_T = 4 · 10⁵ km³/s², R_T = 6400 km): un satélite se suelta a 16 000 km del centro con velocidad horizontal.
 *  Órbita circular si v² = G·M/r = 25 → v = 5 km/s. Con otra v sale una elipse cuyo otro extremo está en r / (2·v_c²/v² − 1). */
export const GM = 400000;
export const R_EARTH = 6400;
export const R0 = 16000;
export const V_MIN = 3;
export const V_MAX = 7;
export const V_STEP = 0.25;

type State = { v: number; checked: boolean };
const INITIAL: State = { v: V_MIN, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.v === "number" && s.v >= V_MIN && s.v <= V_MAX && Number.isInteger(s.v / V_STEP);
  return { v: ok ? (s.v as number) : V_MIN, checked: s.checked === true };
};

/** Velocidad de la órbita circular a R0, en km/s. */
export const V_CIRC = Math.sqrt(GM / R0);
/** Distancia al centro del otro extremo de la órbita (km); infinito si escapa. */
export const otherApsis = (v: number) => {
  const den = (2 * GM) / (R0 * v * v) - 1;
  return den <= 0 ? Infinity : Math.round((R0 / den) * 1e6) / 1e6;
};

export function checkOrbit(v: number) {
  const r2 = otherApsis(v);
  if (r2 === R0) return { ok: true, message: "Conseguido: a 5 km/s el peso da justo la fuerza centrípeta, v² = G·M / r = 400 000 / 16 000 = 25. La órbita es una circunferencia." };
  if (r2 < R_EARTH) return { ok: false, message: `A ${num(v)} km/s la elipse baja hasta unos ${miles(r2)} km del centro, por debajo de la superficie: choca contra la Tierra.` };
  if (r2 < R0) return { ok: false, message: `A ${num(v)} km/s se queda corto: la órbita es una elipse que baja hasta unos ${miles(r2)} km del centro.` };
  return { ok: false, message: `A ${num(v)} km/s va de más: la órbita es una elipse que se aleja hasta unos ${miles(r2)} km del centro.` };
}

/** Dibujo del reto: 1 px = 260 km, Tierra en el centro. */
const S = 260;
const E = { x: 196, y: 152 };
const round2 = (n: number) => Number(n.toFixed(2));

export default function L53Satelites() {
  const [state, setState] = useNotebookState("fq1b-53", INITIAL, validate);
  const result = state.checked ? checkOrbit(state.v) : null;
  const solved = result?.ok === true;
  const r1 = round2(R0 / S);
  const rawOther = otherApsis(state.v);
  const r2 = round2(Math.min(rawOther, 400000) / S);
  const a = round2((r1 + r2) / 2);
  const b = round2(Math.sqrt(r1 * r2));
  const crashes = rawOther < R_EARTH;

  const pages: NotebookPage[] = [
    {
      title: "Velocidad orbital",
      beats: 3,
      tutor: {
        say: ["En una órbita circular, la atracción de la Tierra hace de fuerza centrípeta. De ahí sale la velocidad que necesita el satélite."],
        doubts: [{ id: "masa", label: "¿No depende de la masa del satélite?", message: "No: m aparece a los dos lados y se cancela. Una tuerca y la Estación Espacial a la misma altura van igual de rápido." }],
      },
    },
    {
      title: "Periodo y satélites geoestacionarios",
      beats: 2,
      tutor: {
        say: ["El periodo sale de dividir la vuelta entre la velocidad. Más arriba, más vuelta y menos velocidad: tarda mucho más."],
        doubts: [{ id: "geo", label: "¿Por qué los geoestacionarios están sobre el ecuador?", message: "Su órbita tiene que tener el centro de la Tierra en su plano y girar con ella: la única que se queda siempre sobre el mismo punto es la ecuatorial." }],
      },
    },
    {
      title: "Pon el satélite en órbita",
      done: solved,
      tutor: {
        say: ["Elige la velocidad de lanzamiento horizontal para que la órbita sea una circunferencia."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "En órbita circular m·v² / r = G·M·m / r², así que v² = G·M / r." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq1b-53" title="Satélites y órbitas" level="Física y Química; 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; peso = fuerza centrípeta">Velocidad orbital</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El satélite gira en una circunferencia de radio r alrededor del centro de la Tierra.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La única fuerza es la atracción gravitatoria, que apunta al centro: es la fuerza centrípeta.</p>
                    <Formula tex="G\,\dfrac{M\,m}{r^2} = m\,\dfrac{v^2}{r}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Despejando, la velocidad solo depende del astro y del radio.</p>
                    <Formula tex="v = \sqrt{\dfrac{G\,M}{r}}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Satélite en órbita circular con su velocidad y la fuerza hacia el centro">
                    <rect x={14} y={14} width={452} height={292} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                    <rect x={28} y={24} width={224} height={24} rx={8} fill="#efe6d2" stroke="#c8b896" />
                    <text x={140} y={40} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      Órbita circular estable
                    </text>
                    <rect x={28} y={56} width={424} height={204} rx={12} fill="#fffef7" stroke="#ddd0b8" />
                    <circle cx={224} cy={166} r={90} fill="none" stroke={C.muted} strokeDasharray="5 5" strokeWidth={1.6} />
                    <TierraGravitacionSketch x={224} y={166} w={74} />
                    <line x1={224} x2={224} y1={166} y2={76} stroke={C.muted} strokeDasharray="3 3" />
                    <text x={232} y={120} fontSize={12} fontWeight={600} fill={C.muted}>
                      r
                    </text>
                    <SateliteEspacialSketch x={224} y={76} w={38} />
                    {beat >= 1 && (
                      <g>
                        <Arrow x1={224} y1={84} x2={224} y2={126} color={C.derivative} width={2.5} />
                        <text x={214} y={108} textAnchor="end" fontSize={13} fontWeight={700} fill={C.derivative}>
                          F
                        </text>
                      </g>
                    )}
                    {beat >= 2 && <Arrow x1={236} y1={76} x2={316} y2={76} color={C.tangent} label="v" width={2.5} />}
                    <rect x={28} y={266} width={424} height={30} rx={8} fill="#fffef7" stroke="#ddd0b8" />
                    <text x={240} y={285} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                      v = √(G·M / r) · no depende de la masa del satélite
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; T = 2πr / v">Periodo y satélites geoestacionarios</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El periodo es el tiempo de una vuelta. Con la velocidad orbital sale la tercera ley de Kepler.</p>
                    <Formula tex="T = \dfrac{2\pi r}{v} \;\Rightarrow\; T^2 = \dfrac{4\pi^2}{G M}\,r^3" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Un satélite rasante tarda unos 85 minutos. A unos 36 000 km de altura tarda 24 h y acompaña al giro de la Tierra: es geoestacionario.</p>
                    <Note tone="blue">Los de comunicaciones y meteorología usan esa órbita.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Órbita baja y órbita geoestacionaria">
                    <rect x={14} y={14} width={452} height={292} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                    <rect x={28} y={24} width={224} height={24} rx={8} fill="#efe6d2" stroke="#c8b896" />
                    <text x={140} y={40} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      Órbita baja vs. geoestacionaria
                    </text>
                    <CronometroGravitacionSketch x={432} y={42} w={40} />
                    <rect x={28} y={56} width={424} height={236} rx={12} fill="#fffef7" stroke="#ddd0b8" />
                    <TierraGravitacionSketch x={228} y={174} w={50} />
                    <circle cx={228} cy={174} r={34} fill="none" stroke={C.derivative} strokeWidth={2.2} />
                    <text x={268} y={158} fontSize={12} fontWeight={700} fill={C.derivative}>
                      85 min
                    </text>
                    {beat >= 1 && (
                      <g>
                        <circle cx={228} cy={174} r={104} fill="none" stroke={C.tangent} strokeWidth={2.2} strokeDasharray="6 4" />
                        <SateliteEspacialSketch x={332} y={174} w={36} />
                        <rect x={346} y={144} width={88} height={36} rx={8} fill={`${C.tangent}1c`} stroke={`${C.tangent}66`} />
                        <text x={390} y={160} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.tangent}>
                          T = 24 h
                        </text>
                        <text x={390} y={174} textAnchor="middle" fontSize={10} fill={C.muted}>
                          36 000 km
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
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Pon el satélite en órbita</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un satélite se suelta a 16 000 km del centro de la Tierra con velocidad horizontal. Elige esa velocidad para que la órbita sea circular (G·M = 4 · 10⁵ km³/s²).</p>
                <p className="nb-caption">Arrastra el punto de la escala de velocidad. La línea es la órbita que sale.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: velocidad para una órbita circular a 16 000 kilómetros del centro">
                  <defs>
                    <clipPath id="fq1b53-clip">
                      <rect x={24} y={42} width={432} height={214} rx={11} />
                    </clipPath>
                  </defs>
                  <rect x={14} y={6} width={452} height={260} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                  <rect x={24} y={13} width={224} height={22} rx={8} fill="#efe6d2" stroke="#c8b896" />
                  <text x={136} y={28} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.ink}>
                    {hsub("r₀ = 16 000 km · G·M = 4·10⁵")}
                  </text>
                  <rect
                    x={256}
                    y={13}
                    width={150}
                    height={22}
                    rx={8}
                    fill={crashes ? `${C.curve}22` : solved ? `${C.tangent}22` : "#fffef7"}
                    stroke={crashes ? C.curve : solved ? C.tangent : "#d8ccb4"}
                  />
                  <text x={331} y={28} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={crashes ? C.curve : solved ? C.tangent : C.ink}>
                    {crashes ? "choca" : solved ? "circunferencia" : "elipse"}
                  </text>
                  <SateliteEspacialSketch x={432} y={32} w={38} />

                  <rect x={24} y={42} width={432} height={214} rx={11} fill="#fffef7" stroke="#ddd0b8" />
                  <g clipPath="url(#fq1b53-clip)">
                    <circle cx={E.x} cy={E.y} r={r1} fill="none" stroke={C.muted} strokeDasharray="4 4" />
                    <ellipse cx={E.x} cy={round2(E.y - r1 + a)} rx={b} ry={a} fill="none" stroke={solved ? C.tangent : crashes ? C.curve : C.derivative} strokeWidth={2.5} />
                  </g>
                  <TierraGravitacionSketch x={E.x} y={E.y} w={round2((2 * R_EARTH) / S)} />
                  <circle cx={E.x} cy={round2(E.y - r1)} r={6} fill={C.point} stroke="#fffef7" strokeWidth={1.4} />
                  <Arrow x1={E.x + 6} y1={round2(E.y - r1)} x2={E.x + 6 + state.v * 10} y2={round2(E.y - r1)} color={C.point} width={2.5} />
                  <text x={E.x} y={round2(E.y - r1 - 11)} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.ink}>
                    16 000 km del centro
                  </text>
                  <text x={E.x} y={E.y + 34} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={C.muted}>
                    Tierra
                  </text>
                  <Scale x0={200} y={300} width={176} min={V_MIN} max={V_MAX} step={V_STEP} value={state.v} label="velocidad" unit="km/s" color={C.point} onChange={(v) => setState((s) => { const r = Math.round(v / V_STEP) * V_STEP; return s.v === r ? s : { v: r, checked: false }; })} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

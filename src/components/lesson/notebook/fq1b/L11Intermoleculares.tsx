"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";

import { CubitoHieloSketch, GloboHelioSketch, TazaCafeSketch } from "./tema3-sketches";

/** Física y Química 1.º Bachillerato · 03 Enlace químico · 4. Fuerzas intermoleculares. */

/** Temperaturas de ebullición (K) de los hidruros del grupo 16, por periodo. */
export const HYDRIDES = [
  { period: 2, f: "H₂O", bp: 373 },
  { period: 3, f: "H₂S", bp: 213 },
  { period: 4, f: "H₂Se", bp: 232 },
  { period: 5, f: "H₂Te", bp: 271 },
];
/**
 * Reto: llevar el H₂O a donde le tocaría hervir sin enlaces de hidrógeno, prolongando la
 * tendencia de H₂Te, H₂Se y H₂S. Recta por Se y S: 213 − 19 = 194 K; se acepta de 185 a 215 K.
 */
export const RANGE = { lo: 185, hi: 215 };
export const T_MIN = 100;
export const T_MAX = 400;
export const T_STEP = 5;
export const REAL = 373;

type State = { t: number; checked: boolean };
const INITIAL: State = { t: REAL, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.t === "number" && Number.isInteger(s.t) && (s.t === REAL || s.t % T_STEP === 0) && s.t >= T_MIN && s.t <= T_MAX;
  return { t: ok ? (s.t as number) : REAL, checked: s.checked === true };
};

export function checkTrend(t: number) {
  if (t >= RANGE.lo && t <= RANGE.hi)
    return {
      ok: true,
      message: `Conseguido: siguiendo la tendencia, el agua herviría hacia ${t} K, es decir, −${273 - t} °C. Hierve a 373 K: los enlaces de hidrógeno le suben la temperatura de ebullición en unos ${REAL - t} K.`,
    };
  if (t > RANGE.hi)
    return {
      ok: false,
      message: `${t} K se sale de la tendencia: al subir de periodo, H₂Te → H₂Se → H₂S, la temperatura baja porque las moléculas son más pequeñas. Sigue bajando.`,
    };
  return { ok: false, message: `${t} K baja demasiado: de H₂Se a H₂S solo cae 19 K. Prolonga esa recta un periodo más.` };
}

/** Gráfica: periodo 2…5 en x = 112…352; T de 100 a 400 K en y = 246…36. */
const PX = (p: number) => 112 + (p - 2) * 80;
const TY = (t: number) => 246 - ((t - 100) / 300) * 210;

const HALOGENS = [
  { f: "F₂", bp: 85, state: "gas" },
  { f: "Cl₂", bp: 239, state: "gas" },
  { f: "Br₂", bp: 332, state: "líquido" },
  { f: "I₂", bp: 457, state: "sólido" },
];

export default function L11Intermoleculares() {
  const [state, setState] = useNotebookState("fq1b-11", INITIAL, validate);
  const result = state.checked ? checkTrend(state.t) : null;
  const solved = result?.ok === true;
  const S = HYDRIDES[1];
  const change = (v: number) => {
    const t = Math.max(T_MIN, Math.min(T_MAX, Math.round(v / T_STEP) * T_STEP));
    setState((s) => (s.t === t ? s : { t, checked: false }));
  };
  const inTarget = state.t >= RANGE.lo && state.t <= RANGE.hi;

  const pages: NotebookPage[] = [
    {
      title: "Tipos de fuerzas",
      beats: 3,
      tutor: {
        say: [
          "Las fuerzas intermoleculares actúan entre moléculas. Son mucho más débiles que un enlace, pero deciden si una sustancia es gas, líquido o sólido.",
        ],
        doubts: [
          {
            id: "london",
            label: "¿Por qué hay fuerzas entre moléculas apolares?",
            message:
              "La nube de electrones se deforma un instante y crea un dipolo que induce otro en la vecina: fuerzas de London. Crecen con el tamaño de la molécula.",
          },
        ],
      },
    },
    {
      title: "Cómo ordenar sustancias",
      beats: 2,
      tutor: {
        say: ["Para comparar temperaturas de ebullición, mira primero si hay enlace de hidrógeno, luego la polaridad y por último el tamaño."],
        doubts: [
          {
            id: "hielo",
            label: "¿Por qué flota el hielo?",
            message: "Los enlaces de hidrógeno ordenan las moléculas del hielo en una red abierta, con huecos: es menos denso que el agua líquida.",
          },
        ],
      },
    },
    {
      title: "Quita los enlaces de hidrógeno al agua",
      done: solved,
      tutor: {
        say: [
          "El agua hierve mucho más alto de lo que le toca en su grupo. Lleva su punto a donde estaría sin enlaces de hidrógeno, siguiendo la tendencia de los otros hidruros.",
        ],
        doubts: [
          { id: "pista", label: "Dame una pista", message: "Fíjate en cuánto baja la temperatura de H₂Se a H₂S y repite esa bajada un periodo más." },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="fq1b-11"
      title="Fuerzas intermoleculares"
      level="Física y Química; 1.º Bachillerato"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; London, dipolo y enlace de H">Tipos de fuerzas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      <strong>London</strong>: entre todas las moléculas, por dipolos instantáneos. Crecen con la masa y el tamaño.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>Dipolo-dipolo</strong>: entre moléculas polares, el δ+ de una atrae al δ− de otra.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      <strong>Enlace de hidrógeno</strong>: un H unido a F, O o N atrae un par solitario de otro F, O o N. Es la más fuerte, de 10 a
                      40 kJ/mol.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fuerzas de London, dipolo-dipolo y enlace de hidrógeno">
                    {[
                      { y: 60, tag: "London · dipolos instantáneos", kind: 1, sketch: "globo" as const },
                      { y: 156, tag: "Dipolo-dipolo (polares)", kind: 2, sketch: null },
                      { y: 252, tag: "Enlace de H (O–H ··· O)", kind: 3, sketch: "hielo" as const },
                    ]
                      .filter((_, i) => i <= beat)
                      .map((row) => (
                        <g key={row.tag}>
                          <rect x={16} y={row.y - 40} width={448} height={80} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.4} />
                          <rect
                            x={row.kind === 3 ? 300 : 24}
                            y={row.y - 34}
                            width={row.kind === 3 ? 150 : 190}
                            height={20}
                            rx={9}
                            fill="#fffef7"
                            stroke={C.derivative}
                          />
                          <text
                            x={row.kind === 3 ? 375 : 119}
                            y={row.y - 20}
                            textAnchor="middle"
                            fontSize={10.5}
                            fontWeight={600}
                            fill={C.derivative}
                          >
                            {row.tag}
                          </text>
                          <g transform={`translate(0 ${row.y + 12})`}>
                            <line x1={193} x2={280} y1={0} y2={0} stroke={C.derivative} strokeWidth={2.2} strokeDasharray="3 4" />
                            {[0, 1].map((side) => {
                              const water = row.kind === 3;
                              const left = side === 0 ? 144 : 280;
                              const right = left + 49;
                              const atoms = water ? ["O", "H"] : row.kind === 1 ? ["Cl", "Cl"] : ["H", "Cl"];
                              return (
                                <g key={side}>
                                  {row.kind === 1 && <ellipse cx={left + 29} cy={0} rx={56} ry={23} stroke={C.curve} fill={C.curve + "12"} />}
                                  <path d={`M${left} 0h49`} stroke={C.ink} strokeWidth={3} />
                                  {water && (
                                    <>
                                      <line x1={left} y1={0} x2={left - 8} y2={-32} stroke={C.ink} strokeWidth={2.5} />
                                      <circle cx={left - 8} cy={-32} r={10} stroke={C.curve} fill="#fff" />
                                      <text x={left - 8} y={-28} fill={C.curve} textAnchor="middle" fontSize={12}>
                                        H
                                      </text>
                                    </>
                                  )}
                                  {atoms.map((a, j) => {
                                    const x = j ? right : left;
                                    const color = a === "Cl" ? C.tangent : a === "O" ? C.derivative : C.curve;
                                    return (
                                      <g key={j}>
                                        <circle cx={x} cy={0} r={a === "H" ? 11 : 16} fill="#fff" stroke={color} strokeWidth={1.6} />
                                        <circle cx={x} cy={0} r={a === "H" ? 10 : 15} fill={color + "22"} />
                                        <text x={x} y={5} textAnchor="middle" fontSize={14} fontWeight={700} fill={color}>
                                          {a}
                                        </text>
                                        <text
                                          x={x + (j ? 29 : -29)}
                                          y={-8}
                                          textAnchor="middle"
                                          style={{ fontFamily: "system-ui" }}
                                          fontSize={11}
                                          fill={C.ink}
                                        >
                                          {(water ? j === 1 : j === 0) ? "δ+" : "δ−"}
                                        </text>
                                      </g>
                                    );
                                  })}
                                </g>
                              );
                            })}
                          </g>
                          {row.sketch === "globo" && <GloboHelioSketch x={422} y={row.y + 6} w={42} />}
                          {row.sketch === "hielo" && <CubitoHieloSketch x={422} y={row.y + 6} w={44} />}
                          {row.sketch === null && (
                            <text x={422} y={row.y + 12} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={C.muted}>
                              HCl
                            </text>
                          )}
                        </g>
                      ))}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; de las fuerzas a la ebullición">Cómo ordenar sustancias</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Primero: ¿hay enlace de hidrógeno? Después: ¿es polar? Si todas son apolares, manda el tamaño: F₂ &lt; Cl₂ &lt; Br₂ &lt; I₂.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>A 25 °C (298 K) el flúor y el cloro son gases, el bromo es líquido y el yodo, sólido.</p>
                    <Note tone="blue">Lo semejante disuelve a lo semejante: polar en polar, apolar en apolar.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Temperaturas de ebullición de los halógenos">
                    <rect x={18} y={14} width={444} height={292} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                    <rect x={32} y={24} width={236} height={22} rx={11} fill="#fffef7" stroke="#d9d0be" />
                    <text x={150} y={39} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                      Ebullición de los halógenos (London)
                    </text>
                    <TazaCafeSketch x={418} y={54} w={48} />

                    {HALOGENS.map((h, i) => {
                      const top = 258 - (h.bp / 480) * 196;
                      return (
                        <g key={h.f}>
                          <rect
                            x={84 + i * 84}
                            y={top}
                            width={46}
                            height={258 - top}
                            rx={4}
                            fill={`${C.secant}55`}
                            stroke={C.secant}
                            strokeWidth={1.4}
                          />
                          <text x={107 + i * 84} y={276} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink}>
                            {hsub(h.f)}
                          </text>
                          <text x={107 + i * 84} y={292} textAnchor="middle" fontSize={10} fill={C.muted}>
                            {h.state}
                          </text>
                          <text x={107 + i * 84} y={top - 6} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.ink}>
                            {`${h.bp} K`}
                          </text>
                        </g>
                      );
                    })}
                    {beat >= 1 && (
                      <g>
                        <line
                          x1={62}
                          x2={402}
                          y1={258 - (298 / 480) * 196}
                          y2={258 - (298 / 480) * 196}
                          stroke={C.derivative}
                          strokeWidth={1.8}
                          strokeDasharray="5 4"
                        />
                        <rect x={378} y={258 - (298 / 480) * 196 - 11} width={72} height={22} rx={8} fill="#fffef7" stroke={C.derivative} />
                        <text x={414} y={258 - (298 / 480) * 196 + 4} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.derivative}>
                          25 °C (298 K)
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
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Quita los enlaces de hidrógeno al agua</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Los hidruros del grupo 16 hierven a menos temperatura cuanto más pequeños son, salvo el agua. ¿A qué temperatura herviría el agua
                  sin enlaces de hidrógeno?
                </p>
                <p className="nb-caption">
                  Arrastra el punto del H₂O para prolongar la tendencia de los otros hidruros. El círculo vacío señala la ebullición real.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg
                  className="nb-graph"
                  viewBox="0 0 480 320"
                  role="group"
                  aria-label="Reto: temperatura de ebullición del agua sin enlaces de hidrógeno"
                >
                  <rect x={14} y={12} width={452} height={262} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.3} />
                  {[100, 200, 300, 400].map((t) => (
                    <g key={t}>
                      <line x1={76} x2={382} y1={TY(t)} y2={TY(t)} stroke="#e6dcc6" strokeDasharray="3 3" />
                      <text x={70} y={TY(t) + 4} textAnchor="end" fontSize={10} fill={C.muted}>
                        {`${t} K`}
                      </text>
                    </g>
                  ))}
                  <line x1={76} x2={382} y1={TY(100)} y2={TY(100)} stroke={C.muted} />
                  <line x1={76} x2={76} y1={TY(100)} y2={TY(400)} stroke={C.muted} />
                  {HYDRIDES.map((h) => (
                    <text key={h.f} x={PX(h.period)} y={TY(100) + 16} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      {hsub(h.f)}
                    </text>
                  ))}
                  <polyline
                    points={HYDRIDES.slice(1)
                      .map((h) => `${PX(h.period)},${TY(h.bp)}`)
                      .join(" ")}
                    fill="none"
                    stroke={C.curve}
                    strokeWidth={2.2}
                  />
                  {HYDRIDES.slice(1).map((h) => (
                    <circle key={h.f} cx={PX(h.period)} cy={TY(h.bp)} r={5} fill={C.curve} stroke="#fffef7" strokeWidth={1.2} />
                  ))}
                  <circle cx={PX(2)} cy={TY(REAL)} r={6} fill="none" stroke={C.muted} strokeWidth={2} />
                  <text x={PX(2) + 12} y={TY(REAL) + 4} fontSize={11} fontWeight={600} fill={C.muted}>
                    real, 373 K
                  </text>
                  <line
                    x1={PX(2)}
                    y1={TY(state.t)}
                    x2={PX(S.period)}
                    y2={TY(S.bp)}
                    stroke={solved ? C.tangent : C.derivative}
                    strokeWidth={2.2}
                    strokeDasharray="5 4"
                  />
                  <g
                    onKeyDownCapture={(e) => {
                      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                        e.stopPropagation();
                        e.preventDefault();
                        change(state.t + (e.key === "ArrowLeft" ? -T_STEP : T_STEP));
                      }
                    }}
                  >
                    <line x1={PX(2)} x2={PX(2)} y1={TY(REAL)} y2={TY(state.t)} stroke={C.derivative} strokeDasharray="2 4" />
                    <DraggablePoint
                      x={PX(2)}
                      y={TY(state.t)}
                      color={solved ? C.tangent : C.derivative}
                      label={`H₂O sin enlace de H: ${state.t} K`}
                      step={TY(T_MIN) - TY(T_MIN + T_STEP)}
                      onMove={(_, y) => change(T_MIN + ((TY(T_MIN) - y) * (T_MAX - T_MIN)) / (TY(T_MIN) - TY(T_MAX)))}
                    />
                  </g>

                  <rect x={286} y={22} width={168} height={98} rx={10} fill="#fffef7" stroke={inTarget ? C.tangent : "#d9d0be"} strokeWidth={1.4} />
                  <CubitoHieloSketch x={430} y={48} w={36} />
                  <text x={300} y={42} fontSize={11} fontWeight={600} fill={C.muted}>
                    Sin enlace de H
                  </text>
                  <text x={300} y={64} fontSize={14} fontWeight={700} fill={inTarget ? C.tangent : C.ink}>
                    {`${state.t} K (${state.t - 273} °C)`}
                  </text>
                  <text x={300} y={84} fontSize={11} fill={C.derivative}>
                    {`Diferencia: ${REAL > state.t ? "+" : ""}${REAL - state.t} K`}
                  </text>
                  <text x={300} y={104} fontSize={10.5} fontWeight={600} fill={inTarget ? C.tangent : C.muted}>
                    {inTarget ? "Sigue la tendencia ✓" : state.t > RANGE.hi ? "Aún demasiado alto" : "Demasiado bajo"}
                  </text>

                  {HYDRIDES.map((h) => (
                    <g key={h.f}>
                      <rect x={PX(h.period) - 34} y={279} width={68} height={31} rx={8} fill={(h.period === 2 ? C.derivative : C.curve) + "16"} />
                      <text
                        x={PX(h.period)}
                        y={299}
                        textAnchor="middle"
                        fontWeight={650}
                        fontSize={14}
                        fill={h.period === 2 ? C.derivative : C.curve}
                      >
                        {h.period === 2 ? state.t : h.bp} K
                      </text>
                    </g>
                  ))}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

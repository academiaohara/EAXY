"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { Control } from "../fq4/laboratorio";
import { Arrow } from "../fq2/fuerzas";
import { plainRelation } from "../format";
import { GotaAguaSketch } from "./tema3-sketches";

/** Física y Química 1.º Bachillerato · 03 Enlace químico · 3. Geometría molecular y polaridad. */

/**
 * Reto: abrir el ángulo H–O–H hasta que la suma de los dos dipolos O–H (1,51 D cada uno)
 * dé el momento dipolar medido del agua, 1,85 D → θ ≈ 104,5°.
 */
export const MU_OH = 1.51;
export const MU_WATER = 1.85;
export const A_MIN = 95;
export const A_MAX = 120;
export const A_STEP = 0.5;

/** Momento dipolar total (D) de dos dipolos iguales que forman un ángulo θ (grados). */
export const totalDipole = (theta: number, mu = MU_OH) => 2 * mu * Math.cos(((theta / 2) * Math.PI) / 180);

type State = { theta: number; checked: boolean };
const INITIAL: State = { theta: A_MAX, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.theta === "number" && Number.isInteger(s.theta / A_STEP) && s.theta >= A_MIN && s.theta <= A_MAX;
  return { theta: ok ? (s.theta as number) : A_MAX, checked: s.checked === true };
};

export function checkWater(theta: number) {
  const mu = totalDipole(theta);
  if (Math.abs(mu - MU_WATER) < 0.006)
    return {
      ok: true,
      message: `Conseguido: con θ = ${num(theta, 1)}°, μ = 2 · 1,51 · cos(θ/2) ≈ 1,85 D. Es menor que 109,5° porque los dos pares solitarios del O empujan los enlaces.`,
    };
  return {
    ok: false,
    message: `Con θ = ${num(theta, 1)}° la suma da ${plainRelation(mu)} D y el agua tiene 1,85 D. ${mu > MU_WATER ? "Sobra: abre más el ángulo." : "Falta: cierra el ángulo."}`,
  };
}

const PX_PER_D = 38;
const O = { x: 164, y: 158 };
const BOND = 74;

/** Moléculas de la teoría RPECV, vistas en el plano. */
const SHAPES = [
  { n: 2, name: "lineal · 180°", f: "CO₂", hyb: "sp", angles: [90, 270] },
  { n: 3, name: "trigonal plana · 120°", f: "BF₃", hyb: "sp²", angles: [90, 210, 330] },
  { n: 4, name: "tetraédrica · 109,5°", f: "CH₄", hyb: "sp³", angles: [90, 200, 270, 340] },
];

export default function L10Geometria() {
  const [state, setState] = useNotebookState("fq1b-10", INITIAL, validate);
  const result = state.checked ? checkWater(state.theta) : null;
  const solved = result?.ok === true;
  const adjust = (raw: number) => {
    const theta = Math.max(A_MIN, Math.min(A_MAX, Math.round(raw / A_STEP) * A_STEP));
    setState((s) => (s.theta === theta ? s : { theta, checked: false }));
  };
  const half = ((state.theta / 2) * Math.PI) / 180;
  const mu = totalDipole(state.theta);
  const exactMu = Math.abs(mu - MU_WATER) < 0.006;
  const H = [-1, 1].map((sgn) => ({ x: O.x + sgn * BOND * Math.sin(half), y: O.y + BOND * Math.cos(half), sgn }));
  const arcR = 28;
  const arcDx = arcR * Math.sin(half);
  const arcDy = arcR * Math.cos(half);

  const pages: NotebookPage[] = [
    {
      title: "Teoría RPECV",
      beats: 3,
      tutor: {
        say: ["Los pares de electrones del átomo central se repelen y se colocan lo más lejos posible unos de otros."],
        doubts: [
          {
            id: "doble",
            label: "¿Un doble enlace cuenta como dos dominios?",
            message: "No: un enlace sencillo, doble o triple es un solo dominio, igual que un par solitario.",
          },
        ],
      },
    },
    {
      title: "Polaridad de las moléculas",
      beats: 2,
      tutor: {
        say: ["Una molécula es polar si la suma de los dipolos de sus enlaces no es cero, y eso depende de su forma."],
        doubts: [
          {
            id: "ccl4",
            label: "¿Por qué el CCl₄ es apolar?",
            message: "Sus cuatro enlaces C–Cl son polares, pero apuntan a los vértices de un tetraedro y se anulan.",
          },
        ],
      },
    },
    {
      title: "Abre el ángulo del agua",
      done: solved,
      tutor: {
        say: ["Cada enlace O–H tiene un dipolo de 1,51 D. Cambia el ángulo H–O–H hasta que la suma dé el momento dipolar medido del agua, 1,85 D."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Con los enlaces en línea (180°) los dipolos se anulan; cuanto más cierras el ángulo, mayor es la suma.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="fq1b-10"
      title="Geometría molecular y polaridad"
      level="Física y Química; 1.º Bachillerato"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; repulsión de pares">Teoría RPECV</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Cada enlace y cada par solitario del átomo central es un dominio. Los dominios se separan al máximo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>2 dominios: lineal. 3: trigonal plana. 4: tetraédrica, con 109,5°.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Los pares solitarios ocupan más y cierran los ángulos: CH₄ 109,5°, NH₃ ≈ 107°, H₂O ≈ 104,5°.</p>
                    <Note tone="blue">Hibridación del átomo central: 2 dominios sp, 3 sp², 4 sp³.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Geometrías lineal, trigonal plana y tetraédrica">
                    {SHAPES.filter((_, i) => i === 0 || beat >= 1).map((sh, i) => {
                      const cx = 88 + i * 152;
                      const cy = 112;
                      return (
                        <g key={sh.f}>
                          <rect x={cx - 68} y={16} width={136} height={224} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.4} />
                          <rect x={cx - 32} y={26} width={64} height={22} rx={10} fill="#fffef7" stroke="#d9d0be" />
                          <text x={cx} y={41} textAnchor="middle" fontSize={11} fontWeight={700} fill={C.derivative}>
                            {hsub(sh.hyb)}
                          </text>
                          {sh.angles.map((a) => {
                            const r = (a * Math.PI) / 180;
                            const x = cx + 44 * Math.sin(r);
                            const y = cy - 44 * Math.cos(r);
                            return (
                              <g key={a}>
                                {sh.n === 4 && a === 270 ? (
                                  <path d={`M${cx} ${cy} L${x} ${y - 6} V${y + 6}Z`} fill={C.ink} />
                                ) : (
                                  <line
                                    x1={cx}
                                    y1={cy}
                                    x2={x}
                                    y2={y}
                                    stroke={C.ink}
                                    strokeDasharray={sh.n === 4 && a === 340 ? "3 3" : undefined}
                                    strokeWidth={2}
                                  />
                                )}
                                <circle cx={x} cy={y} r={8.5} fill={`${C.secant}55`} stroke={C.secant} />
                              </g>
                            );
                          })}
                          <circle cx={cx} cy={cy} r={11} fill={`${C.curve}55`} stroke={C.curve} />
                          <rect x={cx - 56} y={178} width={112} height={48} rx={8} fill="#fffef7" stroke="#d9d0be" />
                          <text x={cx} y={198} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink}>
                            {hsub(sh.f)}
                          </text>
                          <text x={cx} y={217} textAnchor="middle" fontSize={10.5} fill={C.muted}>
                            {sh.name}
                          </text>
                        </g>
                      );
                    })}
                    {beat >= 2 && (
                      <g>
                        <rect x={20} y={254} width={440} height={42} rx={12} fill="#fffef7" stroke={C.derivative} strokeWidth={1.4} />
                        <text x={240} y={280} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.derivative}>
                          {hsub("con pares solitarios: NH₃ ≈ 107° · H₂O ≈ 104,5°")}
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
              <PageHeading eyebrow="Explicar; suma de dipolos">Polaridad de las moléculas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Un enlace entre átomos de distinta electronegatividad tiene un momento dipolar μ, un vector que apunta al más electronegativo.
                    </p>
                    <p>En el CO₂, lineal, los dos dipolos son iguales y opuestos: la molécula es apolar.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En el H₂O, angular, no se anulan: es polar. Lo semejante disuelve a lo semejante.</p>
                    <Formula tex="\vec\mu = \vec\mu_1 + \vec\mu_2" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dipolos del CO₂ y del H₂O">
                    <rect x={18} y={14} width={444} height={122} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                    <rect x={32} y={24} width={166} height={22} rx={11} fill="#fffef7" stroke="#d9d0be" />
                    <text x={115} y={39} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                      {hsub("CO₂ · lineal y apolar")}
                    </text>
                    <text x={240} y={76} textAnchor="middle" fontSize={22} fontWeight={700} fill={C.ink}>
                      O = C = O
                    </text>
                    <Arrow x1={232} y1={92} x2={168} y2={92} color={C.derivative} />
                    <Arrow x1={248} y1={92} x2={312} y2={92} color={C.derivative} />
                    <rect x={198} y={106} width={84} height={20} rx={9} fill="#fffef7" stroke="#d9d0be" />
                    <text x={240} y={120} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.muted}>
                      μ = 0 (se anulan)
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={18} y={148} width={444} height={158} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                        <rect x={32} y={158} width={166} height={22} rx={11} fill="#fffef7" stroke="#d9d0be" />
                        <text x={115} y={173} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                          {hsub("H₂O · angular y polar")}
                        </text>
                        <GotaAguaSketch x={412} y={228} w={54} />
                        <text x={240} y={228} textAnchor="middle" fontSize={22} fontWeight={700} fill={C.ink}>
                          O
                        </text>
                        <text x={176} y={288} textAnchor="middle" fontSize={20} fontWeight={700} fill={C.ink}>
                          H
                        </text>
                        <text x={304} y={288} textAnchor="middle" fontSize={20} fontWeight={700} fill={C.ink}>
                          H
                        </text>
                        <Arrow x1={188} y1={274} x2={224} y2={236} color={C.derivative} />
                        <Arrow x1={292} y1={274} x2={256} y2={236} color={C.derivative} />
                        <Arrow x1={240} y1={204} x2={240} y2={164} color={C.tangent} />
                        <rect x={256} y={172} width={66} height={22} rx={9} fill="#fffef7" stroke={C.tangent} />
                        <text x={289} y={187} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.tangent}>
                          μ ≠ 0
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
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Abre el ángulo del agua</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Cada enlace O–H tiene un momento dipolar de 1,51 D. El del agua, medido, es 1,85 D. ¿Qué ángulo H–O–H lo explica?
                </p>
                <p className="nb-caption">
                  Arrastra un hidrógeno y observa la suma de los dipolos. Ajusta de medio grado en medio grado hasta alcanzar 1,85 D.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: ángulo de la molécula de agua y su momento dipolar">
                  <rect x={14} y={12} width={302} height={248} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.3} />
                  <path
                    d={`M ${(O.x - arcDx).toFixed(1)},${(O.y + arcDy).toFixed(1)} A ${arcR},${arcR} 0 0,0 ${(O.x + arcDx).toFixed(1)},${(O.y + arcDy).toFixed(1)}`}
                    fill="none"
                    stroke={C.point}
                    strokeWidth={1.8}
                  />
                  <text x={O.x} y={O.y + arcR + 16} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.point}>
                    {`${num(state.theta, 1)}°`}
                  </text>

                  {H.map((h) => (
                    <g key={h.sgn}>
                      <line x1={O.x} y1={O.y} x2={h.x} y2={h.y} stroke={C.ink} strokeWidth={2.2} />
                      <g
                        onKeyDownCapture={(e) => {
                          if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                            e.stopPropagation();
                            e.preventDefault();
                            adjust(state.theta + (e.key === "ArrowLeft" ? -A_STEP : A_STEP));
                          }
                        }}
                      >
                        <DraggablePoint
                          x={h.x}
                          y={h.y}
                          label={h.sgn === 1 ? `ángulo: ${num(state.theta, 1)}°` : "Mover hidrógeno izquierdo"}
                          onMove={(x, y) => adjust((360 / Math.PI) * Math.atan2(Math.abs(x - O.x), Math.max(0, y - O.y)))}
                        />
                        <circle pointerEvents="none" cx={h.x} cy={h.y} r={13} fill="#fffef7" stroke={C.point} strokeWidth={2} />
                      </g>
                      <text pointerEvents="none" x={h.x} y={h.y + 5} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink}>
                        H
                      </text>
                      <Arrow
                        x1={h.x + h.sgn * 16 * Math.cos(half)}
                        y1={h.y - 16 * Math.sin(half)}
                        x2={h.x + h.sgn * 16 * Math.cos(half) - h.sgn * MU_OH * PX_PER_D * Math.sin(half)}
                        y2={h.y - 16 * Math.sin(half) - MU_OH * PX_PER_D * Math.cos(half)}
                        color={C.derivative}
                        width={2}
                      />
                    </g>
                  ))}
                  <circle cx={O.x} cy={O.y} r={16} fill={`${C.derivative}33`} stroke={C.derivative} strokeWidth={1.6} />
                  <text x={O.x} y={O.y + 6} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.ink}>
                    O
                  </text>
                  <Arrow x1={O.x} y1={O.y - 18} x2={O.x} y2={O.y - 18 - mu * PX_PER_D} color={solved ? C.tangent : C.secant} />
                  <line
                    x1={O.x + 38}
                    x2={O.x + 38}
                    y1={O.y - 18}
                    y2={O.y - 18 - MU_WATER * PX_PER_D}
                    stroke={C.muted}
                    strokeWidth={2}
                    strokeDasharray="4 4"
                  />
                  <text x={O.x + 46} y={O.y - 18 - MU_WATER * PX_PER_D + 4} fontSize={11} fontWeight={600} fill={C.muted}>
                    1,85 D
                  </text>

                  <rect x={324} y={12} width={142} height={248} rx={12} fill="#faf6ec" stroke={solved ? C.tangent : "#d9d0be"} strokeWidth={1.5} />
                  <text x={395} y={32} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.muted}>
                    Dipolo del agua
                  </text>
                  <GotaAguaSketch x={395} y={76} w={52} />

                  <rect x={336} y={118} width={118} height={42} rx={9} fill="#fffef7" stroke="#d9d0be" />
                  <text x={395} y={135} textAnchor="middle" fontSize={10.5} fill={C.muted}>
                    resultante
                  </text>
                  <text x={395} y={152} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={solved ? C.tangent : C.ink}>
                    {`μ ${plainRelation(mu)} D`}
                  </text>

                  <rect x={336} y={168} width={118} height={36} rx={9} fill="#fffef7" stroke="#d9d0be" />
                  <text x={395} y={184} textAnchor="middle" fontSize={10.5} fill={C.muted}>
                    meta experimental
                  </text>
                  <text x={395} y={199} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                    1,85 D
                  </text>

                  <rect
                    x={336}
                    y={214}
                    width={118}
                    height={30}
                    rx={9}
                    fill={exactMu ? `${C.tangent}1c` : "#fffef7"}
                    stroke={exactMu ? C.tangent : "#d9d0be"}
                  />
                  <text x={395} y={233} textAnchor="middle" fontSize={11} fontWeight={600} fill={exactMu ? C.tangent : C.curve}>
                    {exactMu ? "Coincide ✓" : mu > MU_WATER ? "μ alto → abre θ" : "μ bajo → cierra θ"}
                  </text>

                  <Control label="Cerrar 0,5°" act={() => adjust(state.theta - A_STEP)} disabled={state.theta <= A_MIN}>
                    <rect x={28} y={269} width={200} height={42} rx={12} fill={C.point + "14"} stroke={C.point} />
                    <text x={128} y={295} textAnchor="middle" fill={C.point} fontSize={14} fontWeight={650}>
                      Cerrar 0,5°
                    </text>
                  </Control>
                  <Control label="Abrir 0,5°" act={() => adjust(state.theta + A_STEP)} disabled={state.theta >= A_MAX}>
                    <rect x={252} y={269} width={200} height={42} rx={12} fill={C.point + "14"} stroke={C.point} />
                    <text x={352} y={295} textAnchor="middle" fill={C.point} fontSize={14} fontWeight={650}>
                      Abrir 0,5°
                    </text>
                  </Control>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

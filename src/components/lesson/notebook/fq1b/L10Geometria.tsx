"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { plainRelation } from "../format";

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
  if (Math.abs(mu - MU_WATER) < 0.006) return { ok: true, message: `Conseguido: con θ = ${num(theta, 1)}°, μ = 2 · 1,51 · cos(θ/2) ≈ 1,85 D. Es menor que 109,5° porque los dos pares solitarios del O empujan los enlaces.` };
  return { ok: false, message: `Con θ = ${num(theta, 1)}° la suma da ${plainRelation(mu)} D y el agua tiene 1,85 D. ${mu > MU_WATER ? "Sobra: abre más el ángulo." : "Falta: cierra el ángulo."}` };
}

const PX_PER_D = 40;
const O = { x: 240, y: 150 };
const BOND = 80;

/** Moléculas de la teoría RPECV, vistas en el plano. */
const SHAPES = [
  { n: 2, name: "lineal · 180°", f: "CO₂", angles: [90, 270] },
  { n: 3, name: "trigonal plana · 120°", f: "BF₃", angles: [90, 210, 330] },
  { n: 4, name: "tetraédrica · 109,5°", f: "CH₄", angles: [90, 200, 270, 340] },
];

export default function L10Geometria() {
  const [state, setState] = useNotebookState("fq1b-10", INITIAL, validate);
  const result = state.checked ? checkWater(state.theta) : null;
  const solved = result?.ok === true;
  const half = ((state.theta / 2) * Math.PI) / 180;
  const mu = totalDipole(state.theta);
  const H = [-1, 1].map((sgn) => ({ x: O.x + sgn * BOND * Math.sin(half), y: O.y + BOND * Math.cos(half), sgn }));

  const pages: NotebookPage[] = [
    {
      title: "Teoría RPECV",
      beats: 3,
      tutor: {
        say: ["Los pares de electrones del átomo central se repelen y se colocan lo más lejos posible unos de otros."],
        doubts: [{ id: "doble", label: "¿Un doble enlace cuenta como dos dominios?", message: "No: un enlace sencillo, doble o triple es un solo dominio, igual que un par solitario." }],
      },
    },
    {
      title: "Polaridad de las moléculas",
      beats: 2,
      tutor: {
        say: ["Una molécula es polar si la suma de los dipolos de sus enlaces no es cero, y eso depende de su forma."],
        doubts: [{ id: "ccl4", label: "¿Por qué el CCl₄ es apolar?", message: "Sus cuatro enlaces C–Cl son polares, pero apuntan a los vértices de un tetraedro y se anulan." }],
      },
    },
    {
      title: "Abre el ángulo del agua",
      done: solved,
      tutor: {
        say: ["Cada enlace O–H tiene un dipolo de 1,51 D. Cambia el ángulo H–O–H hasta que la suma dé el momento dipolar medido del agua, 1,85 D."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Con los enlaces en línea (180°) los dipolos se anulan; cuanto más cierras el ángulo, mayor es la suma." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq1b-10" title="Geometría molecular y polaridad" level="Física y Química · 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · repulsión de pares">Teoría RPECV</PageHeading>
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
                      const cx = 90 + i * 150;
                      const cy = 140;
                      return (
                        <g key={sh.f}>
                          {sh.angles.map((a) => {
                            const r = (a * Math.PI) / 180;
                            const x = cx + 50 * Math.sin(r);
                            const y = cy - 50 * Math.cos(r);
                            return (
                              <g key={a}>
                                <line x1={cx} y1={cy} x2={x} y2={y} stroke={C.ink} strokeWidth={2} />
                                <circle cx={x} cy={y} r={9} fill={`${C.secant}55`} stroke={C.secant} />
                              </g>
                            );
                          })}
                          <circle cx={cx} cy={cy} r={12} fill={`${C.curve}55`} stroke={C.curve} />
                          <text x={cx} y={225} textAnchor="middle" fontSize={14} fill={C.ink}>
                            {sh.f}
                          </text>
                          <text x={cx} y={245} textAnchor="middle" fontSize={11} fill={C.muted}>
                            {sh.name}
                          </text>
                        </g>
                      );
                    })}
                    {beat >= 2 && (
                      <text x={240} y={290} textAnchor="middle" fontSize={13} fill={C.derivative}>
                        con pares solitarios: NH₃ ≈ 107° · H₂O ≈ 104,5°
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
              <PageHeading eyebrow="Explicar · suma de dipolos">Polaridad de las moléculas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un enlace entre átomos de distinta electronegatividad tiene un momento dipolar μ, un vector que apunta al más electronegativo.</p>
                    <p>En el CO₂, lineal, los dos dipolos son iguales y opuestos: la molécula es apolar.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En el H₂O, angular, no se anulan: es polar. Lo semejante disuelve a lo semejante.</p>
                    <Formula tex="\vec\mu = \vec\mu_1 + \vec\mu_2" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dipolos del CO₂ y del H₂O">
                    <text x={240} y={75} textAnchor="middle" fontSize={22} fill={C.ink}>
                      O = C = O
                    </text>
                    <Arrow x1={232} y1={90} x2={172} y2={90} color={C.derivative} />
                    <Arrow x1={248} y1={90} x2={308} y2={90} color={C.derivative} />
                    <text x={240} y={120} textAnchor="middle" fontSize={12} fill={C.muted}>
                      μ = 0
                    </text>
                    {beat >= 1 && (
                      <g>
                        <text x={240} y={228} textAnchor="middle" fontSize={22} fill={C.ink}>
                          O
                        </text>
                        <text x={180} y={288} textAnchor="middle" fontSize={20} fill={C.ink}>
                          H
                        </text>
                        <text x={300} y={288} textAnchor="middle" fontSize={20} fill={C.ink}>
                          H
                        </text>
                        <Arrow x1={192} y1={274} x2={226} y2={236} color={C.derivative} />
                        <Arrow x1={288} y1={274} x2={254} y2={236} color={C.derivative} />
                        <Arrow x1={240} y1={206} x2={240} y2={168} color={C.tangent} />
                        <text x={250} y={186} fontSize={12} fill={C.tangent}>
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
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Abre el ángulo del agua</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Cada enlace O–H tiene un momento dipolar de 1,51 D. El del agua, medido, es 1,85 D. ¿Qué ángulo H–O–H lo explica?</p>
                <p className="nb-caption">Arrastra el punto de la escala del ángulo: los hidrógenos se mueven y la flecha vertical suma los dos dipolos. La raya discontinua mide 1,85 D.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: ángulo de la molécula de agua y su momento dipolar">
                  {H.map((h) => (
                    <g key={h.sgn}>
                      <line x1={O.x} y1={O.y} x2={h.x} y2={h.y} stroke={C.ink} strokeWidth={2} />
                      <circle cx={h.x} cy={h.y} r={12} fill="#fffef7" stroke={C.ink} />
                      <text x={h.x} y={h.y + 5} textAnchor="middle" fontSize={14} fill={C.ink}>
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
                  <circle cx={O.x} cy={O.y} r={16} fill={`${C.derivative}33`} stroke={C.derivative} />
                  <text x={O.x} y={O.y + 6} textAnchor="middle" fontSize={16} fill={C.ink}>
                    O
                  </text>
                  <Arrow x1={O.x} y1={O.y - 18} x2={O.x} y2={O.y - 18 - mu * PX_PER_D} color={solved ? C.tangent : C.secant} />
                  <line x1={O.x + 40} x2={O.x + 40} y1={O.y - 18} y2={O.y - 18 - MU_WATER * PX_PER_D} stroke={C.muted} strokeWidth={2} strokeDasharray="4 4" />
                  <text x={O.x + 48} y={O.y - 18 - MU_WATER * PX_PER_D + 4} fontSize={11} fill={C.muted}>
                    1,85 D
                  </text>
                  <text x={120} y={40} textAnchor="middle" fontSize={14} fill={solved ? C.tangent : C.ink}>
                    {`μ ${plainRelation(mu)} D`}
                  </text>
                  <Scale
                    x0={150}
                    y={292}
                    width={200}
                    min={A_MIN}
                    max={A_MAX}
                    step={A_STEP}
                    value={state.theta}
                    label="ángulo"
                    unit="°"
                    color={C.point}
                    onChange={(v) => {
                      const t = Math.round(v / A_STEP) * A_STEP;
                      setState((s) => (s.theta === t ? s : { theta: t, checked: false }));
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

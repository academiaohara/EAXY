"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";

import { SalCristalSketch } from "./tema3-sketches";

/** Física y Química 1.º Bachillerato · 03 Enlace químico · 1. Enlace iónico y redes cristalinas. */

/** Radios iónicos (pm) y distancia de equilibrio del par Na⁺ Cl⁻: d₀ = 102 + 181 = 283 pm. */
export const R_NA = 102;
export const R_CL = 181;
export const D0 = R_NA + R_CL;
export const D_MIN = 200;
export const D_MAX = 400;
/** La escala va de 5 en 5 pm; se acepta lo que queda a 4 pm o menos de d₀ (280 y 285). */
export const STEP = 5;
export const TOL = 4;

/**
 * Energía del par, normalizada para que valga −1 en el mínimo: atracción −1/d y
 * repulsión de Born ∝ 1/d⁹ (modelo de Born-Landé con n = 9).
 */
export const energy = (d: number) => (9 / 8) * (-(D0 / d) + (D0 / d) ** 9 / 9);

type State = { d: number; checked: boolean };
const INITIAL: State = { d: D_MAX, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.d === "number" && Number.isInteger(s.d) && s.d % STEP === 0 && s.d >= D_MIN && s.d <= D_MAX;
  return { d: ok ? (s.d as number) : D_MAX, checked: s.checked === true };
};

export function checkDistance(d: number) {
  if (Math.abs(d - D0) <= TOL)
    return {
      ok: true,
      message: `Conseguido: con d ≈ ${D0} pm la energía es mínima. Coincide con la suma de radios, ${R_NA} + ${R_CL} = ${D0} pm: los iones se tocan sin solapar sus nubes.`,
    };
  if (d < D0) return { ok: false, message: `A ${d} pm las nubes electrónicas se solapan y la repulsión dispara la energía. Separa los iones.` };
  return { ok: false, message: `A ${d} pm la atracción aún puede bajar la energía: acerca más los iones.` };
}

/** Gráfica de la energía: d de 200 a 400 pm en x = 58…422; E de 1,4 a −1,1 en y = 34…164. */
const GX = (d: number) => 58 + ((d - D_MIN) / (D_MAX - D_MIN)) * 364;
const GY = (e: number) => 34 + ((1.4 - e) / 2.5) * 130;
const CURVE = Array.from({ length: 101 }, (_, i) => D_MIN + i * 2)
  .map((d, i) => `${i ? "L" : "M"}${GX(d).toFixed(1)},${GY(energy(d)).toFixed(1)}`)
  .join(" ");
/** Escala de los iones dibujados: px por pm. */
const S = 0.28;

/** Escala de Δχ: 0 en x = 60 y 3,3 en x = 420. */
const XE = (dx: number) => 60 + (dx / 3.3) * 360;
const PAIRS = [
  { f: "Cl₂", dx: 0, kind: "apolar" },
  { f: "HCl", dx: 0.96, kind: "polar" },
  { f: "NaCl", dx: 2.23, kind: "iónico" },
];

export default function L08Ionico() {
  const [state, setState] = useNotebookState("fq1b-08", INITIAL, validate);
  const result = state.checked ? checkDistance(state.d) : null;
  const solved = result?.ok === true;
  const d = state.d;
  const chlorideX = 210 + d * S;
  const move = (raw: number) => {
    const v = Math.max(D_MIN, Math.min(D_MAX, Math.round(raw / STEP) * STEP));
    setState((s) => (s.d === v ? s : { d: v, checked: false }));
  };
  const overlap = d < D0 - TOL;
  const nearMin = Math.abs(d - D0) <= TOL;
  const regime = overlap ? "Repulsión (solapamiento)" : nearMin ? "Mínimo de energía ✓" : "Atracción electrostática";

  const pages: NotebookPage[] = [
    {
      title: "Por qué se unen los átomos",
      beats: 2,
      tutor: {
        say: ["Los átomos se unen si así bajan su energía. El tipo de enlace depende de lo distinta que sea su electronegatividad."],
        doubts: [
          {
            id: "frontera",
            label: "¿El 1,7 es una frontera exacta?",
            message: "No: el paso de covalente polar a iónico es gradual. 1,7 es solo una referencia práctica.",
          },
        ],
      },
    },
    {
      title: "Iones y red cristalina",
      beats: 2,
      tutor: {
        say: ["El enlace iónico no tiene dirección: cada ion se rodea de tantos iones de signo contrario como caben."],
        doubts: [{ id: "molecula", label: "¿Existe la molécula de NaCl?", message: "No: NaCl solo indica la proporción 1 : 1 de iones en la red." }],
      },
    },
    {
      title: "Lleva los iones al mínimo de energía",
      done: solved,
      tutor: {
        say: ["Acerca o separa los iones Na⁺ y Cl⁻ hasta la distancia en la que su energía es mínima."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Sigue el punto por la curva: baja mientras acercas los iones, hasta que la repulsión la hace subir.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="fq1b-08"
      title="Enlace iónico y redes cristalinas"
      level="Física y Química; 1.º Bachillerato"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; diferencia de electronegatividad">Por qué se unen los átomos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Dos átomos se enlazan si juntos tienen menos energía que separados, casi siempre completando el octeto.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Según la diferencia de electronegatividad Δχ: compartición igual (apolar), desigual (polar) o transferencia de electrones
                      (iónico, Δχ &gt; 1,7 aprox.).
                    </p>
                    <Note tone="blue">Es una gradación continua, no tres cajas cerradas.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tipo de enlace según la diferencia de electronegatividad">
                    <rect x={18} y={14} width={444} height={292} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                    <rect x={32} y={26} width={226} height={24} rx={12} fill="#fffef7" stroke="#d9d0be" />
                    <text x={145} y={42} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      Carácter del enlace según Δχ
                    </text>

                    <rect x={XE(0)} y={114} width={XE(0.4) - XE(0)} height={34} rx={4} fill={`${C.tangent}44`} stroke={C.tangent} />
                    <rect x={XE(0.4)} y={114} width={XE(1.7) - XE(0.4)} height={34} rx={4} fill={`${C.secant}44`} stroke={C.secant} />
                    <rect x={XE(1.7)} y={114} width={XE(3.3) - XE(1.7)} height={34} rx={4} fill={`${C.derivative}44`} stroke={C.derivative} />
                    <text x={XE(0.2)} y={102} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.tangent}>
                      apolar
                    </text>
                    <text x={XE(1.05)} y={102} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.secant}>
                      covalente polar
                    </text>
                    <text x={XE(2.5)} y={102} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.derivative}>
                      iónico
                    </text>
                    {[0, 0.4, 1.7, 3.3].map((v) => (
                      <text key={v} x={XE(v)} y={166} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.muted}>
                        {String(v).replace(".", ",")}
                      </text>
                    ))}
                    <text x={240} y={184} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.muted}>
                      Δχ = |χ₁ − χ₂|
                    </text>

                    {beat >= 1 && (
                      <g>
                        <SalCristalSketch x={412} y={248} w={48} />
                        {PAIRS.map((p) => (
                          <g key={p.f}>
                            <line x1={XE(p.dx)} x2={XE(p.dx)} y1={148} y2={224} stroke={C.ink} strokeDasharray="3 3" />
                            <rect x={XE(p.dx) - 24} y={224} width={48} height={36} rx={8} fill="#fffef7" stroke="#d9d0be" />
                            <text x={XE(p.dx)} y={242} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.ink}>
                              {hsub(p.f)}
                            </text>
                            <text x={XE(p.dx)} y={255} textAnchor="middle" fontSize={9.5} fill={C.muted}>
                              {p.kind}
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
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; índice de coordinación">Iones y red cristalina</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El metal cede electrones (catión) y el no metal los capta (anión). Se atraen por fuerzas electrostáticas y forman una red.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En el NaCl cada ion tiene 6 vecinos de signo contrario (4 en este plano, uno encima y otro debajo): coordinación 6 : 6.</p>
                    <Formula tex="U \propto \dfrac{q_+\,q_-}{d}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Capa de la red del cloruro de sodio">
                    <rect x={18} y={14} width={444} height={292} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                    <rect x={32} y={24} width={186} height={22} rx={11} fill="#fffef7" stroke="#d9d0be" />
                    <text x={125} y={39} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                      Red iónica de NaCl
                    </text>
                    <SalCristalSketch x={424} y={50} w={46} />

                    {[0, 1, 2, 3].map((j) => (
                      <line key={`h${j}`} x1={116} x2={364} y1={78 + j * 56} y2={78 + j * 56} stroke="#d9d0be" strokeDasharray="3 3" />
                    ))}
                    {[0, 1, 2, 3, 4].map((i) => (
                      <line key={`v${i}`} x1={116 + i * 62} x2={116 + i * 62} y1={78} y2={246} stroke="#d9d0be" strokeDasharray="3 3" />
                    ))}

                    {Array.from({ length: 20 }, (_, k) => {
                      const i = k % 5;
                      const j = Math.floor(k / 5);
                      const na = (i + j) % 2 === 0;
                      const near = beat >= 1 && Math.abs(i - 2) + Math.abs(j - 1) === 1;
                      const center = beat >= 1 && i === 2 && j === 1;
                      return (
                        <g key={k}>
                          <circle
                            cx={116 + i * 62}
                            cy={78 + j * 56}
                            r={na ? 13 : 22}
                            fill={na ? `${C.curve}55` : `${C.tangent}44`}
                            stroke={center ? C.derivative : near ? C.derivative : na ? C.curve : C.tangent}
                            strokeWidth={center || near ? 2.8 : 1.2}
                          />
                          <text x={116 + i * 62} y={82 + j * 56} textAnchor="middle" fontSize={10} fontWeight={600} fill={C.ink}>
                            {hsub(na ? "Na⁺" : "Cl⁻")}
                          </text>
                        </g>
                      );
                    })}

                    {beat >= 1 && (
                      <g>
                        <rect x={86} y={272} width={308} height={24} rx={10} fill="#fffef7" stroke={C.derivative} />
                        <text x={240} y={288} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.derivative}>
                          Coordinación 6 : 6 (4 vecinos planos + arriba + abajo)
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
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Lleva los iones al mínimo de energía</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Un ion Na⁺ y un ion Cl⁻ se atraen, pero si se acercan demasiado sus nubes de electrones se repelen. Colócalos a la distancia de
                  mínima energía.
                </p>
                <p className="nb-caption">Arrastra el ion Cl⁻ o el punto de la curva. Busca la distancia a la que la energía es mínima.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: energía del par Na⁺ Cl⁻ según su distancia">
                  <rect x={14} y={10} width={452} height={172} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.3} />
                  <rect x={GX(D_MIN)} y={24} width={GX(D0 - TOL) - GX(D_MIN)} height={144} fill={`${C.curve}12`} />
                  <rect x={GX(D0 - TOL)} y={24} width={GX(D0 + TOL) - GX(D0 - TOL)} height={144} fill={`${C.tangent}18`} />

                  <line x1={GX(D_MIN)} x2={GX(D_MAX)} y1={GY(0)} y2={GY(0)} stroke={C.muted} strokeDasharray="4 4" />
                  <line x1={GX(D_MIN)} x2={GX(D_MIN)} y1={28} y2={168} stroke={C.muted} />
                  <text x={GX(D_MIN) - 8} y={36} textAnchor="end" fontSize={12} fontWeight={600} fill={C.muted}>
                    E
                  </text>
                  <text x={GX(D_MAX) + 6} y={GY(0) + 4} fontSize={12} fontWeight={600} fill={C.muted}>
                    d
                  </text>
                  <path d={CURVE} fill="none" stroke={C.curve} strokeWidth={2.2} />
                  <line x1={GX(d)} x2={GX(d)} y1={GY(0)} y2={GY(energy(d))} stroke={solved ? C.tangent : C.derivative} strokeDasharray="3 3" />
                  <DraggablePoint
                    x={GX(d)}
                    y={GY(energy(d))}
                    step={GX(D_MIN + STEP) - GX(D_MIN)}
                    label={`distancia: ${d} pm`}
                    color={solved ? C.tangent : C.derivative}
                    onMove={(x) => move(D_MIN + ((x - GX(D_MIN)) * STEP) / (GX(D_MIN + STEP) - GX(D_MIN)))}
                  />

                  <rect
                    x={282}
                    y={20}
                    width={172}
                    height={24}
                    rx={9}
                    fill={nearMin ? `${C.tangent}1c` : "#fffef7"}
                    stroke={nearMin ? C.tangent : overlap ? C.curve : "#d9d0be"}
                  />
                  <text x={368} y={36} textAnchor="middle" fontSize={11} fontWeight={600} fill={nearMin ? C.tangent : overlap ? C.curve : C.ink}>
                    {regime}
                  </text>

                  <rect x={14} y={190} width={452} height={118} rx={12} fill="#faf6ec" stroke="#d9d0be" />
                  <text x={91} y={241} textAnchor="middle" fill={C.muted} fontSize={12}>
                    Distancia
                  </text>
                  <text x={91} y={266} textAnchor="middle" fill={C.ink} fontWeight={700} fontSize={21}>
                    {d} pm
                  </text>
                  <circle cx={210} cy={249} r={R_NA * S} fill={C.curve + "33"} stroke={C.curve} strokeWidth={2} />
                  <circle cx={chlorideX} cy={249} r={R_CL * S} fill={C.tangent + "33"} stroke={C.tangent} strokeWidth={2} />
                  <text x={210} y={254} textAnchor="middle" fontSize={14} fill={C.ink}>
                    {hsub("Na⁺")}
                  </text>
                  <text x={chlorideX} y={249} textAnchor="middle" fontSize={17} fill={C.ink}>
                    {hsub("Cl⁻")}
                  </text>
                  <path d={`M${chlorideX - 21} 266h42m-6 -5l6 5-6 5m-30 -10l-6 5 6 5`} fill="none" stroke={C.tangent} strokeWidth={2} />
                  <DraggablePoint
                    x={chlorideX}
                    y={266}
                    step={STEP * S}
                    label="Mover cloruro"
                    hitArea={{ x: chlorideX - 36, y: 215, width: 72, height: 70 }}
                    color={C.tangent}
                    onMove={(x) => move((x - 210) / S)}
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

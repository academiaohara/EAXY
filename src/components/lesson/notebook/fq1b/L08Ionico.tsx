"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";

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
  if (Math.abs(d - D0) <= TOL) return { ok: true, message: `Conseguido: con d ≈ ${D0} pm la energía es mínima. Coincide con la suma de radios, ${R_NA} + ${R_CL} = ${D0} pm: los iones se tocan sin solapar sus nubes.` };
  if (d < D0) return { ok: false, message: `A ${d} pm las nubes electrónicas se solapan y la repulsión dispara la energía. Separa los iones.` };
  return { ok: false, message: `A ${d} pm la atracción aún puede bajar la energía: acerca más los iones.` };
}

/** Gráfica de la energía: d de 200 a 400 pm en x = 60…420; E de 1,4 a −1,1 en y = 40…180. */
const GX = (d: number) => 60 + ((d - D_MIN) / (D_MAX - D_MIN)) * 360;
const GY = (e: number) => 40 + ((1.4 - e) / 2.5) * 140;
const CURVE = Array.from({ length: 101 }, (_, i) => D_MIN + i * 2)
  .map((d, i) => `${i ? "L" : "M"}${GX(d).toFixed(1)},${GY(energy(d)).toFixed(1)}`)
  .join(" ");
/** Escala de los iones dibujados: px por pm. */
const S = 0.22;

/** Escala de Δχ: 0 en x = 60 y 3,3 en x = 420. */
const XE = (dx: number) => 60 + (dx / 3.3) * 360;
const PAIRS = [
  { f: "Cl₂", dx: 0 },
  { f: "HCl", dx: 0.96 },
  { f: "NaCl", dx: 2.23 },
];

export default function L08Ionico() {
  const [state, setState] = useNotebookState("fq1b-08", INITIAL, validate);
  const result = state.checked ? checkDistance(state.d) : null;
  const solved = result?.ok === true;
  const d = state.d;
  const overlap = d < D0 - TOL;

  const pages: NotebookPage[] = [
    {
      title: "Por qué se unen los átomos",
      beats: 2,
      tutor: {
        say: ["Los átomos se unen si así bajan su energía. El tipo de enlace depende de lo distinta que sea su electronegatividad."],
        doubts: [{ id: "frontera", label: "¿El 1,7 es una frontera exacta?", message: "No: el paso de covalente polar a iónico es gradual. 1,7 es solo una referencia práctica." }],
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
        doubts: [{ id: "pista", label: "Dame una pista", message: "Sigue el punto por la curva: baja mientras acercas los iones, hasta que la repulsión la hace subir." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq1b-08" title="Enlace iónico y redes cristalinas" level="Física y Química · 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · diferencia de electronegatividad">Por qué se unen los átomos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Dos átomos se enlazan si juntos tienen menos energía que separados, casi siempre completando el octeto.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Según la diferencia de electronegatividad Δχ: compartición igual (apolar), desigual (polar) o transferencia de electrones (iónico, Δχ &gt; 1,7 aprox.).</p>
                    <Note tone="blue">Es una gradación continua, no tres cajas cerradas.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tipo de enlace según la diferencia de electronegatividad">
                    <rect x={XE(0)} y={130} width={XE(0.4) - XE(0)} height={30} fill={`${C.tangent}44`} />
                    <rect x={XE(0.4)} y={130} width={XE(1.7) - XE(0.4)} height={30} fill={`${C.secant}44`} />
                    <rect x={XE(1.7)} y={130} width={XE(3.3) - XE(1.7)} height={30} fill={`${C.derivative}44`} />
                    <text x={XE(0.2)} y={120} textAnchor="middle" fontSize={11} fill={C.tangent}>
                      apolar
                    </text>
                    <text x={XE(1.05)} y={120} textAnchor="middle" fontSize={11} fill={C.secant}>
                      covalente polar
                    </text>
                    <text x={XE(2.5)} y={120} textAnchor="middle" fontSize={11} fill={C.derivative}>
                      iónico
                    </text>
                    {[0, 0.4, 1.7, 3.3].map((v) => (
                      <text key={v} x={XE(v)} y={178} textAnchor="middle" fontSize={11} fill={C.muted}>
                        {String(v).replace(".", ",")}
                      </text>
                    ))}
                    <text x={240} y={200} textAnchor="middle" fontSize={12} fill={C.muted}>
                      Δχ
                    </text>
                    {beat >= 1 &&
                      PAIRS.map((p) => (
                        <g key={p.f}>
                          <line x1={XE(p.dx)} x2={XE(p.dx)} y1={125} y2={240} stroke={C.ink} strokeDasharray="3 3" />
                          <text x={XE(p.dx) + (p.dx === 0 ? 4 : 0)} y={258} textAnchor={p.dx === 0 ? "start" : "middle"} fontSize={13} fill={C.ink}>
                            {p.f}
                          </text>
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
              <PageHeading eyebrow="Explicar · índice de coordinación">Iones y red cristalina</PageHeading>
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
                    {Array.from({ length: 20 }, (_, k) => {
                      const i = k % 5;
                      const j = Math.floor(k / 5);
                      const na = (i + j) % 2 === 0;
                      const near = beat >= 1 && Math.abs(i - 2) + Math.abs(j - 1) === 1;
                      const center = beat >= 1 && i === 2 && j === 1;
                      return (
                        <g key={k}>
                          <circle cx={120 + i * 60} cy={70 + j * 60} r={na ? 14 : 25} fill={na ? `${C.curve}55` : `${C.tangent}44`} stroke={center ? C.derivative : near ? C.derivative : na ? C.curve : C.tangent} strokeWidth={center || near ? 3 : 1} />
                          <text x={120 + i * 60} y={74 + j * 60} textAnchor="middle" fontSize={10} fill={C.ink}>
                            {na ? "Na⁺" : "Cl⁻"}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Lleva los iones al mínimo de energía</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un ion Na⁺ y un ion Cl⁻ se atraen, pero si se acercan demasiado sus nubes de electrones se repelen. Colócalos a la distancia de mínima energía.</p>
                <p className="nb-caption">Arrastra el punto de la escala de distancia: los iones se mueven y el punto recorre la curva de energía.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: energía del par Na⁺ Cl⁻ según su distancia">
                  <line x1={GX(D_MIN)} x2={GX(D_MAX)} y1={GY(0)} y2={GY(0)} stroke={C.muted} strokeDasharray="4 4" />
                  <line x1={GX(D_MIN)} x2={GX(D_MIN)} y1={36} y2={184} stroke={C.muted} />
                  <text x={GX(D_MIN) - 6} y={44} textAnchor="end" fontSize={12} fill={C.muted}>
                    E
                  </text>
                  <text x={GX(D_MAX) + 4} y={GY(0) + 4} fontSize={12} fill={C.muted}>
                    d
                  </text>
                  <path d={CURVE} fill="none" stroke={C.curve} strokeWidth={2} />
                  <circle cx={GX(d)} cy={GY(energy(d))} r={6} fill={solved ? C.tangent : C.derivative} />
                  <circle cx={240 - (d * S) / 2} cy={232} r={R_NA * S} fill={`${C.curve}55`} stroke={overlap ? C.derivative : C.curve} />
                  <circle cx={240 + (d * S) / 2} cy={232} r={R_CL * S} fill={`${C.tangent}44`} stroke={overlap ? C.derivative : C.tangent} />
                  <text x={240 - (d * S) / 2} y={236} textAnchor="middle" fontSize={10} fill={C.ink}>
                    Na⁺
                  </text>
                  <text x={240 + (d * S) / 2} y={236} textAnchor="middle" fontSize={11} fill={C.ink}>
                    Cl⁻
                  </text>
                  <Scale x0={150} y={296} width={240} min={D_MIN} max={D_MAX} step={STEP} value={d} label="distancia" unit="pm" color={C.point} onChange={(v) => setState((s) => (s.d === v ? s : { d: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

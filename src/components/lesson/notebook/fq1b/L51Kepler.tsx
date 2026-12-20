"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { hsub } from "../svg-sub";
import { CronometroGravitacionSketch, SolOrbitaSketch } from "./tema12-sketches";

/** Física y Química 1.º Bachillerato · 12 Fuerzas gravitatorias · 1. Las leyes de Kepler. */

/** Reto: un cometa pasa por el perihelio a 2 UA del Sol a 24 km/s; su afelio está a 6 UA.
 *  Segunda ley (áreas iguales en tiempos iguales): r_p·v_p = r_a·v_a → v_a = 8 km/s. */
export const R_P = 2;
export const R_A = 6;
export const V_P = 24;
export const V_MIN = 2;
export const V_MAX = 30;

type State = { v: number; checked: boolean };
const INITIAL: State = { v: V_MIN, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.v === "number" && Number.isInteger(s.v) && s.v >= V_MIN && s.v <= V_MAX;
  return { v: ok ? (s.v as number) : V_MIN, checked: s.checked === true };
};

/** «Área» barrida en un mismo intervalo: ½·r·v (en UA · km/s). */
export const sweptArea = (r: number, v: number) => (r * v) / 2;

export function checkAphelion(v: number) {
  const ap = sweptArea(R_P, V_P);
  const aa = sweptArea(R_A, v);
  if (aa === ap) return { ok: true, message: "Conseguido: 2 UA · 24 km/s = 6 UA · 8 km/s. Tres veces más lejos, el cometa va tres veces más despacio y barre la misma área." };
  return { ok: false, message: `A ${v} km/s, en el afelio barre ½ · 6 · ${v} = ${aa} y en el perihelio ½ · 2 · 24 = ${ap}. ${aa < ap ? "Va demasiado despacio." : "Va demasiado deprisa."}` };
}

/** Órbita del reto: 28 px por UA, Sol en el foco izquierdo. */
const U = 28;
const SUN = { x: 164, y: 152 };
const PERI = SUN.x - R_P * U;
const APHE = SUN.x + R_A * U;
/** Cada km/s es 1,8 px de arco recorrido en el intervalo. */
const K = 1.8;

export default function L51Kepler() {
  const [state, setState] = useNotebookState("fq1b-51", INITIAL, validate);
  const result = state.checked ? checkAphelion(state.v) : null;
  const solved = result?.ok === true;
  const ap = sweptArea(R_P, V_P);
  const aa = sweptArea(R_A, state.v);
  const a = ((R_P + R_A) / 2) * U;
  const b = Number((Math.sqrt(R_P * R_A) * U).toFixed(2));
  const cx = (PERI + APHE) / 2;

  const pages: NotebookPage[] = [
    {
      title: "Órbitas elípticas",
      beats: 3,
      tutor: {
        say: ["Kepler sacó sus leyes de las medidas de Tycho Brahe sobre Marte, sin saber aún por qué se cumplían. Newton lo explicó con la gravitación."],
        doubts: [{ id: "circulo", label: "¿Entonces las órbitas no son circunferencias?", message: "Las de los planetas son elipses casi circulares: la de la Tierra se aparta menos de un 2 %. Los cometas sí tienen elipses muy alargadas." }],
      },
    },
    {
      title: "Áreas iguales",
      beats: 3,
      tutor: {
        say: ["La línea Sol-planeta barre áreas iguales en tiempos iguales: cerca del Sol el planeta va más deprisa."],
        doubts: [{ id: "porque", label: "¿Por qué se cumple?", message: "La fuerza apunta siempre al Sol, así que no cambia el momento angular m·r·v. En el perihelio y el afelio eso da r·v constante." }],
      },
    },
    {
      title: "Velocidad en el afelio",
      done: solved,
      tutor: {
        say: ["Elige la velocidad del cometa en el afelio para que barra la misma área que en el perihelio."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "En los extremos de la elipse la velocidad es perpendicular al radio: r_p·v_p = r_a·v_a." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq1b-51" title="Las leyes de Kepler" level="Física y Química; 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; primera y tercera ley">Órbitas elípticas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Primera ley: los planetas describen elipses con el Sol en uno de los focos.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El punto más cercano al Sol es el perihelio; el más lejano, el afelio. El semieje mayor a es la media de las dos distancias.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Tercera ley: el cuadrado del periodo es proporcional al cubo del semieje mayor, con la misma constante para todos los planetas.</p>
                    <Formula tex="\dfrac{T^2}{a^3} = \text{constante}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Órbita elíptica con el Sol en un foco">
                    <rect x={14} y={14} width={452} height={292} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                    <rect x={28} y={24} width={224} height={24} rx={8} fill="#efe6d2" stroke="#c8b896" />
                    <text x={140} y={40} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      1.ª y 3.ª ley de Kepler
                    </text>
                    <rect x={28} y={56} width={424} height={236} rx={12} fill="#fffef7" stroke="#ddd0b8" />
                    <ellipse cx={240} cy={156} rx={154} ry={92} fill={`${C.curve}0e`} stroke={C.curve} strokeWidth={2.5} />
                    <line x1={86} x2={394} y1={156} y2={156} stroke="#e2d7c1" strokeDasharray="3 3" />
                    <SolOrbitaSketch x={136} y={156} w={36} />
                    <text x={136} y={186} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.ink}>
                      Sol
                    </text>
                    <circle cx={344} cy={156} r={3.5} fill={C.muted} />
                    <text x={344} y={174} textAnchor="middle" fontSize={10} fill={C.muted}>
                      foco vacío
                    </text>
                    {beat >= 1 && (
                      <g>
                        <circle cx={86} cy={156} r={7} fill={C.point} stroke="#fffef7" strokeWidth={1.4} />
                        <text x={78} y={142} textAnchor="end" fontSize={11.5} fontWeight={700} fill={C.point}>
                          perihelio
                        </text>
                        <circle cx={394} cy={156} r={7} fill={C.point} stroke="#fffef7" strokeWidth={1.4} />
                        <text x={402} y={142} textAnchor="start" fontSize={11.5} fontWeight={700} fill={C.point}>
                          afelio
                        </text>
                      </g>
                    )}
                    {beat >= 2 && (
                      <g>
                        <line x1={86} x2={394} y1={262} y2={262} stroke={C.tangent} strokeWidth={2} />
                        <text x={240} y={280} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.tangent}>
                          {hsub("eje mayor = 2a · T² / a³ = cte")}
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
              <PageHeading eyebrow="Explicar; segunda ley">Áreas iguales</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En un mismo intervalo de tiempo, la línea que une el Sol con el planeta barre la misma área en cualquier tramo de la órbita.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cerca del Sol el radio es corto: para barrer la misma área el planeta recorre más arco, va más deprisa.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>En el perihelio y el afelio la velocidad es perpendicular al radio y queda una relación sencilla.</p>
                    <Formula tex="r_p\,v_p = r_a\,v_a" />
                    <Note tone="blue">Es la conservación del momento angular.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dos sectores de igual área barridos cerca y lejos del Sol">
                    <rect x={14} y={14} width={452} height={292} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                    <rect x={28} y={24} width={224} height={24} rx={8} fill="#efe6d2" stroke="#c8b896" />
                    <text x={140} y={40} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      2.ª ley: áreas iguales en tiempos iguales
                    </text>
                    <CronometroGravitacionSketch x={432} y={42} w={40} />
                    <rect x={28} y={56} width={424} height={236} rx={12} fill="#fffef7" stroke="#ddd0b8" />
                    <ellipse cx={240} cy={160} rx={154} ry={96} fill="none" stroke={C.muted} strokeWidth={2} />
                    <polygon points="136,160 86,160 95,124" fill={`${C.curve}44`} stroke={C.curve} strokeWidth={1.8} />
                    <text x={82} y={114} textAnchor="end" fontSize={11.5} fontWeight={700} fill={C.curve}>
                      arco largo
                    </text>
                    {beat >= 1 && (
                      <g>
                        <polygon points="136,160 394,160 394,168" fill={`${C.derivative}44`} stroke={C.derivative} strokeWidth={1.8} />
                        <text x={402} y={184} textAnchor="end" fontSize={11.5} fontWeight={700} fill={C.derivative}>
                          arco corto
                        </text>
                      </g>
                    )}
                    <SolOrbitaSketch x={136} y={160} w={34} />
                    {beat >= 2 && (
                      <g>
                        <rect x={116} y={260} width={248} height={24} rx={7} fill={`${C.tangent}1e`} stroke={`${C.tangent}66`} />
                        <text x={240} y={276} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.tangent}>
                          {hsub("las dos áreas son iguales (r_p·v_p = r_a·v_a)")}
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
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Velocidad en el afelio</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un cometa pasa por el perihelio, a 2 UA del Sol, a 24 km/s. Su afelio está a 6 UA. Elige su velocidad en el afelio.</p>
                <p className="nb-caption">Arrastra el punto de la escala de velocidad. Los triángulos son las áreas que barre en un mismo intervalo de tiempo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: velocidad del cometa en el afelio">
                  <rect x={14} y={6} width={452} height={260} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                  <rect x={24} y={13} width={236} height={22} rx={8} fill="#efe6d2" stroke="#c8b896" />
                  <text x={142} y={28} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.ink}>
                    {`Área perihelio = ${ap} · afelio = ${aa}`}
                  </text>
                  <rect x={270} y={13} width={186} height={22} rx={8} fill={solved ? `${C.tangent}22` : "#fffef7"} stroke={solved ? C.tangent : "#d8ccb4"} />
                  <text x={363} y={28} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={solved ? C.tangent : C.ink}>
                    {aa === ap ? "áreas iguales" : aa < ap ? "barre menos área" : "barre más área"}
                  </text>

                  <rect x={24} y={42} width={432} height={214} rx={11} fill="#fffef7" stroke="#ddd0b8" />
                  <ellipse cx={cx} cy={SUN.y} rx={a} ry={b} fill="none" stroke={C.muted} strokeWidth={1.8} />
                  <polygon points={`${SUN.x},${SUN.y} ${PERI},${SUN.y} ${PERI},${SUN.y - V_P * K}`} fill={`${C.curve}44`} stroke={C.curve} strokeWidth={1.8} />
                  <polygon
                    points={`${SUN.x},${SUN.y} ${APHE},${SUN.y} ${APHE},${SUN.y + state.v * K}`}
                    fill={solved ? `${C.tangent}55` : `${C.derivative}44`}
                    stroke={solved ? C.tangent : C.derivative}
                    strokeWidth={1.8}
                  />
                  <SolOrbitaSketch x={SUN.x} y={SUN.y} w={30} />
                  <circle cx={PERI} cy={SUN.y} r={5.5} fill={C.point} stroke="#fffef7" strokeWidth={1.3} />
                  <circle cx={APHE} cy={SUN.y} r={5.5} fill={C.point} stroke="#fffef7" strokeWidth={1.3} />
                  <text x={PERI - 6} y={SUN.y + 18} textAnchor="end" fontSize={11.5} fontWeight={700} fill={C.curve}>
                    2 UA · 24 km/s
                  </text>
                  <text x={APHE + 8} y={SUN.y - 8} textAnchor="start" fontSize={11.5} fontWeight={700} fill={C.derivative}>
                    {`6 UA · ${state.v} km/s`}
                  </text>

                  <Scale x0={230} y={300} width={140} min={V_MIN} max={V_MAX} step={1} value={state.v} label="velocidad en el afelio" unit="km/s" color={C.point} onChange={(v) => setState((s) => (s.v === v ? s : { v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

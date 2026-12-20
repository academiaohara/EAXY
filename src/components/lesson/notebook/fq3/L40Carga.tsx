"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { hsub } from "../svg-sub";
import { Atomo } from "./instrumentos";
import { GloboHelio } from "./materiales";

/** Física y Química 3.º ESO · 09 Electricidad · 1. Carga eléctrica y electrización. */

/** Reto: dos cargas se repelen con 8 N a 1 m. Separarlas hasta que la fuerza sea 2 N. */
export const F1 = 8;
export const TARGET_F = 2;

type State = { r2: number; checked: boolean };
const INITIAL: State = { r2: 2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.r2 === "number" && Number.isInteger(s.r2) && s.r2 >= 1 && s.r2 <= 6;
  return { r2: ok ? (s.r2 as number) : 2, checked: s.checked === true };
};

/** Fuerza (N) a la distancia r (m) si a 1 m vale F1: va con 1/r². */
export const coulombAt = (r: number, f1 = F1) => f1 / (r * r);

export function checkDistance(r2: number) {
  const r = r2 / 2;
  const f = coulombAt(r);
  if (f === TARGET_F) return { ok: true, message: "Conseguido: a doble distancia, la fuerza se divide entre 2² = 4: 8 / 4 = 2 N." };
  return { ok: false, message: `A ${num(r)} m la fuerza es 8 / ${num(r)}² ${plainRelation(f, 2)} N; tiene que ser 2 N. ${f > TARGET_F ? "Sepáralas más." : "Acércalas."}` };
}

/** Partícula cargada con su signo. */
function Charge({ x, y, sign, r = 18 }: { x: number; y: number; sign: "+" | "−"; r?: number }) {
  const color = sign === "+" ? C.derivative : C.curve;
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="#fffef7" />
      <circle cx={x} cy={y} r={r} fill={`${color}36`} stroke={color} strokeWidth={2} />
      <circle cx={x - r * 0.3} cy={y - r * 0.32} r={Math.max(2.2, r * 0.18)} fill="#fffef7" fillOpacity={0.8} />
      <text x={x} y={y + 6} textAnchor="middle" fontSize={18} fontWeight={700} fill={color}>
        {sign}
      </text>
    </g>
  );
}

const X0 = 120;
const PXM = 84;

export default function L40Carga() {
  const [state, setState] = useNotebookState("fq3-40", INITIAL, validate);
  const result = state.checked ? checkDistance(state.r2) : null;
  const solved = result?.ok === true;
  const r = state.r2 / 2;
  const f = coulombAt(r);
  const unit = f > F1 ? 2.8 : 10;
  const len = f * unit;
  const x2 = X0 + r * PXM;

  const pages: NotebookPage[] = [
    {
      title: "La carga eléctrica",
      beats: 2,
      tutor: {
        say: ["Los átomos tienen protones, con carga positiva, y electrones, con carga negativa. Un cuerpo neutro tiene tantos de unos como de otros."],
        doubts: [{ id: "protones", label: "¿Se mueven los protones?", message: "No: al electrizar un cuerpo solo pasan electrones de uno a otro. La carga total se conserva." }],
      },
    },
    {
      title: "Electrizar un cuerpo",
      beats: 3,
      tutor: {
        say: ["Un cuerpo se electriza por frotamiento, por contacto o por inducción."],
        doubts: [{ id: "globo", label: "¿Por qué se pega un globo a la pared?", message: "El globo cargado reorganiza las cargas de la pared (inducción) y se atraen." }],
      },
    },
    {
      title: "Separa las cargas",
      done: solved,
      tutor: {
        say: ["Dos cargas iguales se repelen con 8 N cuando están a 1 m. Sepáralas hasta que la fuerza sea de 2 N."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Ley de Coulomb: la fuerza va con 1/r². Para dividirla entre 4, ¿por cuánto se multiplica la distancia?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-40" title="Carga eléctrica y electrización" level="Física y Química; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; protones y electrones">La carga eléctrica</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si un cuerpo gana electrones queda cargado negativamente; si los pierde, positivamente. La carga se mide en culombios (C).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cargas del mismo signo se <strong>repelen</strong>; de signo contrario, se <strong>atraen</strong>.</p>
                    <Note tone="blue">Carga de un electrón: 1,6 · 10⁻¹⁹ C.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cargas que se repelen y cargas que se atraen">
                    {/* Tarjeta 1: Repulsión */}
                    <rect x={28} y={22} width={424} height={124} rx={12} fill="#fffef7" stroke={C.derivative} strokeWidth={1.3} />
                    <g pointerEvents="none">
                      <Atomo x={60} y={54} w={36} h={36} />
                    </g>
                    <text x={240} y={48} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.derivative}>
                      Mismo signo → se repelen
                    </text>
                    <Charge x={176} y={96} sign="+" />
                    <Charge x={304} y={96} sign="+" />
                    <Arrow x1={154} y1={96} x2={88} y2={96} color={C.derivative} />
                    <Arrow x1={326} y1={96} x2={392} y2={96} color={C.derivative} />

                    {/* Tarjeta 2: Atracción */}
                    <g opacity={beat >= 1 ? 1 : 0.15}>
                      <rect x={28} y={166} width={424} height={124} rx={12} fill="#fffef7" stroke={C.tangent} strokeWidth={1.3} />
                      <text x={240} y={194} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.tangent}>
                        Signo contrario → se atraen
                      </text>
                      <Charge x={146} y={240} sign="+" />
                      <Charge x={334} y={240} sign="−" />
                      <Arrow x1={168} y1={240} x2={230} y2={240} color={C.tangent} />
                      <Arrow x1={312} y1={240} x2={250} y2={240} color={C.tangent} />
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; pasar electrones">Electrizar un cuerpo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Frotamiento</strong>: al frotar un globo con un jersey, pasan electrones del jersey al globo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Contacto</strong> e <strong>inducción</strong>: un cuerpo cargado cede electrones al tocar, o reorganiza las cargas de otro sin tocarlo.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="F = k\,\dfrac{|q_1\,q_2|}{r^2}" />
                    <p>Ley de Coulomb: a doble distancia, la cuarta parte de fuerza.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Globo frotado que queda con carga negativa">
                    <g pointerEvents="none">
                      <GloboHelio x={46} y={48} w={32} h={42} />
                    </g>
                    <ellipse cx={154} cy={136} rx={50} ry={62} fill={`${C.curve}2e`} stroke={C.curve} strokeWidth={2} />
                    <path d="M154,198 q-6,20 4,38" fill="none" stroke={C.ink} strokeWidth={1.4} />
                    {[
                      [134, 118],
                      [168, 108],
                      [144, 158],
                      [174, 148],
                    ].map(([x, y], i) => (
                      <text key={i} x={x} y={y} fontSize={17} fontWeight={700} fill={C.curve}>
                        −
                      </text>
                    ))}
                    <text x={154} y={256} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.curve}>
                      frotamiento (−)
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={306} y={54} width={44} height={192} rx={6} fill={`${C.muted}26`} stroke={C.ink} strokeWidth={1.4} />
                        {[86, 128, 170, 212].map((y) => (
                          <g key={y}>
                            <text x={315} y={y} fontSize={16} fontWeight={700} fill={C.derivative}>
                              +
                            </text>
                            <text x={335} y={y} fontSize={16} fontWeight={700} fill={C.curve}>
                              −
                            </text>
                          </g>
                        ))}
                        <Arrow x1={212} y1={136} x2={296} y2={136} color={C.tangent} label="inducción: se atraen" labelSide="above" />
                      </g>
                    )}

                    {beat >= 2 && (
                      <>
                        <rect x={44} y={272} width={392} height={30} rx={9} fill="#fffef7" stroke={C.ink} strokeWidth={1.1} />
                        <text x={240} y={291} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.ink}>
                          {hsub("Ley de Coulomb: ×2 distancia ⇒ ÷4 fuerza (F ∝ 1/r²)")}
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Separa las cargas</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Dos cargas positivas se repelen con una fuerza de 8 N cuando están a 1 m. ¿A qué distancia hay que ponerlas para que se repelan con 2 N?</p>
                <p className="nb-caption">Arrastra la carga con el aro violeta. Compara las flechas de repulsión con la referencia de 8 N, dibujada a la misma escala.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: distancia para que la fuerza entre cargas sea 2 newtons">
                  <rect x={76} y={16} width={328} height={50} rx={11} fill="#fffef7" stroke={solved ? C.tangent : "#d9d0be"} strokeWidth={1.3} />
                  <text x={240} y={38} textAnchor="middle" fontSize={15} fontWeight={700} fill={solved ? C.tangent : C.ink}>
                    {`F ${plainRelation(f, 2)} N · distancia r = ${num(r)} m`}
                  </text>
                  <text x={240} y={56} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.tangent}>
                    meta: F = 2 N
                  </text>

                  {/* Cota de distancia entre cargas */}
                  <line x1={X0} x2={x2} y1={108} y2={108} stroke={C.muted} strokeWidth={1.3} strokeDasharray="4 3" />
                  <line x1={X0} x2={X0} y1={103} y2={113} stroke={C.muted} strokeWidth={1.3} />
                  <line x1={x2} x2={x2} y1={103} y2={113} stroke={C.muted} strokeWidth={1.3} />
                  <text x={(X0 + x2) / 2} y={100} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.muted}>
                    {`r = ${num(r)} m`}
                  </text>

                  <rect x={110} y={273} width={260} height={38} rx={10} fill="#eef5fb" />
                  <text x={130} y={297} fill={C.ink} fontSize={14}>Referencia · 8 N</text>
                  <Arrow x1={256} y1={292} x2={256+F1*unit} y2={292} color={C.muted} />
                  {/* Regla graduada */}
                  <line x1={X0} x2={X0 + 3 * PXM} y1={232} y2={232} stroke={C.ink} strokeWidth={1.6} />
                  {[0, 0.5, 1, 1.5, 2, 2.5, 3].map((m) => (
                    <g key={m}>
                      <line x1={X0 + m * PXM} x2={X0 + m * PXM} y1={226} y2={238} stroke={C.ink} strokeWidth={1.2} />
                      <text x={X0 + m * PXM} y={256} textAnchor="middle" fontSize={11} fill={C.muted}>
                        {`${num(m)} m`}
                      </text>
                    </g>
                  ))}

                  <Charge x={X0} y={150} sign="+" />

                  <Arrow x1={X0 - 20} y1={150} x2={X0 - 20 - len} y2={150} color={solved ? C.tangent : C.derivative} />
                  <Arrow x1={x2 + 20} y1={150} x2={x2 + 20 + len} y2={150} color={solved ? C.tangent : C.derivative} />

                  <DraggablePoint
                    x={x2}
                    y={150}
                    label={`Segunda carga a ${num(r)} m`}
                    color={C.point}
                    step={PXM / 2}
                    onMove={(mx) => {
                      const r2 = Math.max(1, Math.min(6, Math.round(((mx - X0) / PXM) * 2)));
                      setState((s) => (s.r2 === r2 ? s : { r2, checked: false }));
                    }}
                  />
                  <g pointerEvents="none">
                    <path d={`M${x2} 176V226`} stroke={C.point} strokeDasharray="4 4" />
                    <circle cx={x2} cy={150} r={20} fill="white" stroke={C.point} strokeWidth={2} />
                    <Charge x={x2} y={150} sign="+" />
                  </g>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

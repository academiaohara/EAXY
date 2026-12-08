"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";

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
      <circle cx={x} cy={y} r={r} fill={`${color}44`} stroke={color} strokeWidth={2} />
      <text x={x} y={y + 6} textAnchor="middle" fontSize={18} fill={color}>
        {sign}
      </text>
    </g>
  );
}

const X0 = 90;
const PXM = 100;

export default function L40Carga() {
  const [state, setState] = useNotebookState("fq3-40", INITIAL, validate);
  const result = state.checked ? checkDistance(state.r2) : null;
  const solved = result?.ok === true;
  const r = state.r2 / 2;
  const f = coulombAt(r);
  const len = Math.min(80, f * 8);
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
    <Notebook lessonId="fq3-40" title="Carga eléctrica y electrización" level="Física y Química · 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · protones y electrones">La carga eléctrica</PageHeading>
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
                    <Charge x={160} y={100} sign="+" />
                    <Charge x={320} y={100} sign="+" />
                    <Arrow x1={140} y1={100} x2={80} y2={100} color={C.derivative} />
                    <Arrow x1={340} y1={100} x2={400} y2={100} color={C.derivative} />
                    {beat >= 1 && (
                      <>
                        <Charge x={160} y={220} sign="+" />
                        <Charge x={320} y={220} sign="−" />
                        <Arrow x1={180} y1={220} x2={240} y2={220} color={C.tangent} />
                        <Arrow x1={300} y1={220} x2={250} y2={220} color={C.tangent} />
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · pasar electrones">Electrizar un cuerpo</PageHeading>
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
                    <ellipse cx={160} cy={140} rx={50} ry={62} fill={`${C.curve}33`} stroke={C.curve} strokeWidth={2} />
                    <path d="M160,202 q-6,20 4,40" fill="none" stroke={C.ink} />
                    {beat >= 0 &&
                      [
                        [140, 120],
                        [170, 110],
                        [150, 160],
                        [180, 150],
                      ].map(([x, y], i) => (
                        <text key={i} x={x} y={y} fontSize={16} fill={C.curve}>
                          −
                        </text>
                      ))}
                    {beat >= 1 && (
                      <g>
                        <rect x={300} y={60} width={24} height={200} fill={`${C.muted}33`} stroke={C.ink} />
                        {[90, 130, 170].map((y) => (
                          <text key={y} x={306} y={y} fontSize={16} fill={C.derivative}>
                            +
                          </text>
                        ))}
                        <Arrow x1={215} y1={140} x2={292} y2={140} color={C.tangent} label="se atraen" />
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Separa las cargas</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Dos cargas positivas se repelen con una fuerza de 8 N cuando están a 1 m. ¿A qué distancia hay que ponerlas para que se repelan con 2 N?</p>
                <p className="nb-caption">Arrastra la segunda carga por la regla. Las flechas crecen con la fuerza.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: distancia para que la fuerza entre cargas sea 2 newtons">
                  <line x1={X0} x2={X0 + 3 * PXM} y1={230} y2={230} stroke={C.ink} />
                  {[0, 0.5, 1, 1.5, 2, 2.5, 3].map((m) => (
                    <g key={m}>
                      <line x1={X0 + m * PXM} x2={X0 + m * PXM} y1={224} y2={236} stroke={C.ink} />
                      <text x={X0 + m * PXM} y={254} textAnchor="middle" fontSize={11} fill={C.muted}>
                        {`${num(m)} m`}
                      </text>
                    </g>
                  ))}
                  <Charge x={X0} y={150} sign="+" />
                  <Charge x={x2} y={150} sign="+" />
                  <Arrow x1={X0 - 20} y1={150} x2={X0 - 20 - len} y2={150} color={solved ? C.tangent : C.derivative} />
                  <Arrow x1={x2 + 20} y1={150} x2={x2 + 20 + len} y2={150} color={solved ? C.tangent : C.derivative} />
                  <text x={240} y={70} textAnchor="middle" fontSize={15} fill={solved ? C.tangent : C.ink}>
                    {`F ${plainRelation(f, 2)} N`}
                  </text>
                  <DraggablePoint
                    x={x2}
                    y={200}
                    label={`Segunda carga a ${num(r)} m`}
                    color={C.point}
                    step={PXM / 2}
                    onMove={(mx) => {
                      const r2 = Math.max(1, Math.min(6, Math.round(((mx - X0) / PXM) * 2)));
                      setState((s) => (s.r2 === r2 ? s : { r2, checked: false }));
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

"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { Arrow } from "../fq2/fuerzas";
import { hsub } from "../svg-sub";
import { CajaTaller, Dinamometro } from "./mecanica";

/** Física y Química 3.º ESO · 07 Las fuerzas y sus efectos · 1. Composición de fuerzas y equilibrio. */

/** Cuadrícula: cada cuadro de 21 px vale 10 N. Todas las fuerzas salen del punto O. */
const CELL = 21;
const O = { x: 218, y: 184 };
const GX = (c: number) => O.x + c * CELL;
const GY = (c: number) => O.y - c * CELL;

/** Fuerzas fijas del reto, en cuadros: 30 N hacia la derecha y 40 N hacia arriba. */
export const F1: [number, number] = [3, 0];
export const F2: [number, number] = [0, 4];

type State = { cx: number; cy: number; checked: boolean };
const INITIAL: State = { cx: -1, cy: 1, checked: false };
const cell = (v: unknown, lo: number, hi: number, d: number) => (typeof v === "number" && Number.isInteger(v) && v >= lo && v <= hi ? v : d);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { cx: cell(s.cx, -6, 6, -1), cy: cell(s.cy, -4, 4, 1), checked: s.checked === true };
};

/** Módulo en newtons de una fuerza de componentes (cx, cy) cuadros. */
export const modulus = (cx: number, cy: number) => Math.hypot(cx, cy) * 10;

/** Resultante, en cuadros, de las dos fuerzas fijas y la tercera. */
export const sumWith = (cx: number, cy: number): [number, number] => [F1[0] + F2[0] + cx, F1[1] + F2[1] + cy];

export function checkEquilibrium(cx: number, cy: number) {
  const [rx, ry] = sumWith(cx, cy);
  if (rx === 0 && ry === 0) return { ok: true, message: "Conseguido: tu fuerza mide √(30² + 40²) = 50 N y apunta justo al revés que la resultante de las otras dos. ΣF = 0." };
  if (cx === 3 && cy === 4) return { ok: false, message: "Has dibujado la resultante de las dos fuerzas. Para anularla, la tercera tiene que tener el mismo módulo y sentido contrario." };
  return { ok: false, message: `Con tu fuerza, la resultante aún mide ${plainRelation(modulus(rx, ry), 1).replace(/^=\s/, "")} N: el cuerpo no está en equilibrio.` };
}

function Grid({ extended = false }: { extended?: boolean }) {
  return (
    <g>
      {Array.from({ length: extended ? 16 : 13 }, (_, i) => (
        <line key={`v${i}`} x1={GX(i - 6)} x2={GX(i - 6)} y1={GY(extended ? 8 : 4)} y2={GY(-4)} stroke={C.muted} strokeOpacity={i === 6 ? 0.38 : 0.18} />
      ))}
      {Array.from({ length: extended ? 13 : 9 }, (_, i) => (
        <line key={`h${i}`} x1={GX(-6)} x2={GX(extended ? 9 : 6)} y1={GY(i - 4)} y2={GY(i - 4)} stroke={C.muted} strokeOpacity={i === 4 ? 0.38 : 0.18} />
      ))}
      <circle cx={O.x} cy={O.y} r={5.5} fill={C.ink} />
    </g>
  );
}

export default function L30Composicion() {
  const [state, setState] = useNotebookState("fq3-30", INITIAL, validate);
  const result = state.checked ? checkEquilibrium(state.cx, state.cy) : null;
  const solved = result?.ok === true;
  const [rx, ry] = sumWith(state.cx, state.cy);

  const pages: NotebookPage[] = [
    {
      title: "Las fuerzas son vectores",
      beats: 2,
      tutor: {
        say: ["Una fuerza tiene módulo, dirección y sentido. Varias fuerzas juntas actúan como una sola: la resultante."],
        doubts: [{ id: "dinamometro", label: "¿Cómo se mide una fuerza?", message: "Con un dinamómetro: un muelle que se alarga más cuanto mayor es la fuerza. Se mide en newtons." }],
      },
    },
    {
      title: "Casos sencillos",
      beats: 3,
      tutor: {
        say: ["En la misma dirección, las fuerzas se suman o se restan. Si son perpendiculares, se usa Pitágoras."],
        doubts: [{ id: "angulo", label: "¿Y si forman otro ángulo?", message: "Se dibuja el paralelogramo: la resultante es su diagonal. Cuanto más abierto el ángulo, menor la resultante." }],
      },
    },
    {
      title: "Equilibra las dos fuerzas",
      done: solved,
      tutor: {
        say: ["Sobre un cuerpo tiran 30 N hacia la derecha y 40 N hacia arriba. Dibuja una tercera fuerza que lo deje en equilibrio."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Mira hacia dónde apunta la resultante de las dos fuerzas. La tercera tiene que ser igual y de sentido contrario." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-30" title="Composición de fuerzas y equilibrio" level="Física y Química; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; una flecha">Las fuerzas son vectores</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una <strong>fuerza</strong> puede cambiar el movimiento de un cuerpo o deformarlo. Se mide en newtons (N) y se dibuja con una flecha: su longitud es el <strong>módulo</strong>, su recta la <strong>dirección</strong> y su punta el <strong>sentido</strong>.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si actúan varias fuerzas, su efecto conjunto es el de una sola: la <strong>resultante</strong>, ΣF.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dos personas tiran de una caja y su resultante">
                    <rect x={80} y={16} width={360} height={28} rx={10} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.2} />
                    <text x={260} y={34} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      módulo (longitud) · dirección (recta) · sentido (punta)
                    </text>
                    <g pointerEvents="none">
                      <Dinamometro x={44} y={62} w={34} h={52} />
                    </g>

                    {/* Suelo y caja */}
                    <line x1={32} y1={204} x2={448} y2={204} stroke={C.ink} strokeWidth={1.6} />
                    <g pointerEvents="none">
                      <CajaTaller x={106} y={176} w={72} h={56} />
                    </g>

                    <Arrow x1={144} y1={160} x2={264} y2={160} color={C.curve} label="F₁ = 30 N" labelSide="above" />
                    {beat >= 1 && (
                      <>
                        <Arrow x1={144} y1={180} x2={224} y2={180} color={C.derivative} label="F₂ = 20 N" labelSide="below" />
                        <line x1={144} y1={208} x2={144} y2={252} stroke="#d9d0be" strokeWidth={1.2} strokeDasharray="3 3" />
                        <line x1={344} y1={208} x2={344} y2={252} stroke="#d9d0be" strokeWidth={1.2} strokeDasharray="3 3" />
                        <Arrow x1={144} y1={254} x2={344} y2={254} color={C.tangent} label="ΣF = 30 + 20 = 50 N" labelSide="above" />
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
              <PageHeading eyebrow="Explicar; sumar flechas">Casos sencillos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Mismo sentido:</strong> se suman.</p>
                    <Formula tex="R = 30 + 40 = 70\ \text{N}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Sentidos opuestos:</strong> se restan; gana el lado de la mayor.</p>
                    <Formula tex="R = 500 - 450 = 50\ \text{N}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p><strong>Perpendiculares:</strong> la resultante es la hipotenusa.</p>
                    <Formula tex="R = \sqrt{30^2 + 40^2} = 50\ \text{N}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Resultante de dos fuerzas perpendiculares">
                    {beat < 2 ? (
                      <>
                        <rect x={110} y={20} width={260} height={28} rx={10} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.2} />
                        <text x={240} y={38} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink}>
                          {beat === 0 ? "Mismo sentido → se suman" : "Sentidos opuestos → se restan"}
                        </text>
                        {beat === 0 ? (
                          <>
                            <circle cx={90} cy={150} r={5} fill={C.ink} />
                            <Arrow x1={90} y1={134} x2={210} y2={134} color={C.curve} label="30 N" labelSide="above" />
                            <Arrow x1={90} y1={166} x2={250} y2={166} color={C.derivative} label="40 N" labelSide="below" />
                            <line x1={60} y1={202} x2={420} y2={202} stroke="#d9d0be" strokeDasharray="4 4" />
                            <circle cx={90} cy={244} r={5} fill={C.tangent} />
                            <Arrow x1={90} y1={244} x2={370} y2={244} color={C.tangent} label="R = 70 N" labelSide="above" />
                          </>
                        ) : (
                          <>
                            <circle cx={240} cy={150} r={5} fill={C.ink} />
                            <Arrow x1={240} y1={134} x2={430} y2={134} color={C.curve} label="500 N" labelSide="above" />
                            <Arrow x1={240} y1={166} x2={70} y2={166} color={C.derivative} label="450 N" labelSide="below" />
                            <line x1={60} y1={202} x2={420} y2={202} stroke="#d9d0be" strokeDasharray="4 4" />
                            <circle cx={240} cy={244} r={5} fill={C.tangent} />
                            <Arrow x1={240} y1={244} x2={275} y2={244} color={C.tangent} label="R = 50 N" labelSide="above" />
                          </>
                        )}
                      </>
                    ) : (
                      <>
                        <g transform="translate(-22 -94) scale(1.2)">
                        <Grid />
                        <path d={`M${O.x + 12},${O.y} V${O.y - 12} H${O.x}`} fill="none" stroke={C.muted} strokeWidth={1.2} />
                        <path d={`M${GX(3)},${GY(0)} V${GY(4)} H${GX(0)}`} stroke={C.muted} strokeDasharray="5 4" fill="none" />
                        <Arrow x1={O.x} y1={O.y} x2={GX(3)} y2={GY(0)} color={C.curve} label="30 N" labelSide="below" />
                        <Arrow x1={O.x} y1={O.y} x2={GX(0)} y2={GY(4)} color={C.derivative} label="40 N" labelSide="left" />
                        <Arrow x1={O.x} y1={O.y} x2={GX(3)} y2={GY(4)} color={C.tangent} label="R = 50 N" />
                        </g>
                        <rect x={151} y={258} width={178} height={28} rx={9} fill="#fffef7" stroke={C.tangent} strokeWidth={1.2} />
                        <text x={240} y={276} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.tangent}>
                          {hsub("R = √(30² + 40²) = 50 N")}
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        const mUser = modulus(state.cx, state.cy);
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Equilibra las dos fuerzas</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Sobre un cuerpo tiran 30 N hacia la derecha y 40 N hacia arriba. Dibuja la tercera fuerza que lo deja en equilibrio.</p>
                <p className="nb-caption">Cada cuadro vale 10 N. Arrastra la punta de la flecha naranja hasta anular la resultante verde.</p>
                <Note tone="blue">Equilibrio: ΣF = 0.</Note>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: tercera fuerza que equilibra 30 N y 40 N perpendiculares">
                  <Grid extended />
                  <path d={`M${O.x + 12},${O.y} V${O.y - 12} H${O.x}`} fill="none" stroke={C.muted} strokeWidth={1.2} />
                  <rect x={24} y={14} width={120} height={24} rx={8} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.1} />
                  <text x={84} y={30} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.muted}>
                    1 cuadro = 10 N
                  </text>

                  <Arrow x1={O.x} y1={O.y} x2={GX(F1[0])} y2={GY(F1[1])} color={C.curve} label="30 N" labelSide="below" />
                  <Arrow x1={O.x} y1={O.y} x2={GX(F2[0])} y2={GY(F2[1])} color={C.derivative} label="40 N" labelSide="left" />
                  <Arrow x1={O.x} y1={O.y} x2={GX(state.cx)} y2={GY(state.cy)} color={C.secant} />

                  {!(rx === 0 && ry === 0) && (
                    <Arrow x1={O.x} y1={O.y} x2={GX(rx)} y2={GY(ry)} color={C.tangent} width={2.8} />
                  )}

                  <rect x={24} y={282} width={166} height={26} rx={9} fill="#fffef7" stroke={C.secant} strokeWidth={1.1} pointerEvents="none" />
                  <text x={107} y={299} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.secant} pointerEvents="none">
                    {`tu fuerza ${plainRelation(mUser, 1)} N`}
                  </text>

                  <rect x={294} y={282} width={162} height={26} rx={9} fill={rx === 0 && ry === 0 ? `${C.tangent}18` : "#fffef7"} stroke={C.tangent} strokeWidth={1.2} pointerEvents="none" />
                  <text x={375} y={299} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.tangent} pointerEvents="none">
                    {rx === 0 && ry === 0 ? "ΣF = 0 · ¡equilibrio!" : `ΣF ${plainRelation(modulus(rx, ry), 1)} N`}
                  </text>

                  <DraggablePoint
                    x={GX(state.cx)}
                    y={GY(state.cy)}
                    label={`Punta de la tercera fuerza: ${String(state.cx).replace("-", "−")} cuadros en horizontal y ${String(state.cy).replace("-", "−")} en vertical`}
                    color={solved ? C.tangent : C.secant}
                    step={CELL}
                    onMove={(mx, my) => {
                      const cx = Math.max(-6, Math.min(6, Math.round((mx - O.x) / CELL)));
                      const cy = Math.max(-4, Math.min(4, Math.round((O.y - my) / CELL)));
                      setState((s) => (s.cx === cx && s.cy === cy ? s : { cx, cy, checked: false }));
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

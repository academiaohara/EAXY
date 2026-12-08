"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { Arrow } from "../fq2/fuerzas";

/** Física y Química 3.º ESO · 07 Las fuerzas y sus efectos · 1. Composición de fuerzas y equilibrio. */

/** Cuadrícula: cada cuadro de 30 px vale 10 N. Todas las fuerzas salen del punto O. */
const CELL = 30;
const O = { x: 240, y: 170 };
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
  return { ok: false, message: `Con tu fuerza, la resultante aún mide ${plainRelation(modulus(rx, ry), 1).replace(/^= /, "")} N: el cuerpo no está en equilibrio.` };
}

function Grid() {
  return (
    <g>
      {Array.from({ length: 13 }, (_, i) => (
        <line key={`v${i}`} x1={GX(i - 6)} x2={GX(i - 6)} y1={GY(4)} y2={GY(-4)} stroke={C.muted} strokeOpacity={0.18} />
      ))}
      {Array.from({ length: 9 }, (_, i) => (
        <line key={`h${i}`} x1={GX(-6)} x2={GX(6)} y1={GY(i - 4)} y2={GY(i - 4)} stroke={C.muted} strokeOpacity={0.18} />
      ))}
      <circle cx={O.x} cy={O.y} r={6} fill={C.ink} />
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
    <Notebook lessonId="fq3-30" title="Composición de fuerzas y equilibrio" level="Física y Química · 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · una flecha">Las fuerzas son vectores</PageHeading>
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
                    <rect x={200} y={140} width={80} height={60} rx={4} fill={`${C.secant}22`} stroke={C.ink} strokeWidth={1.6} />
                    <Arrow x1={240} y1={170} x2={360} y2={170} color={C.curve} label="30 N" />
                    {beat >= 1 && (
                      <>
                        <Arrow x1={240} y1={170} x2={320} y2={170} color={C.derivative} />
                        <Arrow x1={240} y1={185} x2={440} y2={185} color={C.tangent} label="ΣF = 50 N" />
                        <text x={340} y={150} fontSize={12} fill={C.derivative}>
                          + 20 N
                        </text>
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
              <PageHeading eyebrow="Explicar · sumar flechas">Casos sencillos</PageHeading>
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
                        <circle cx={120} cy={160} r={5} fill={C.ink} />
                        {beat === 0 ? (
                          <>
                            <Arrow x1={120} y1={150} x2={210} y2={150} color={C.curve} label="30 N" />
                            <Arrow x1={120} y1={170} x2={240} y2={170} color={C.derivative} label="40 N" />
                            <Arrow x1={120} y1={230} x2={330} y2={230} color={C.tangent} label="R = 70 N" />
                          </>
                        ) : (
                          <>
                            <Arrow x1={240} y1={150} x2={440} y2={150} color={C.curve} label="500 N" />
                            <Arrow x1={240} y1={170} x2={60} y2={170} color={C.derivative} label="450 N" />
                            <Arrow x1={240} y1={230} x2={260} y2={230} color={C.tangent} label="R = 50 N" />
                          </>
                        )}
                      </>
                    ) : (
                      <>
                        <Grid />
                        <path d={`M${GX(3)},${GY(0)} V${GY(4)} H${GX(0)}`} stroke={C.muted} strokeDasharray="5 4" fill="none" />
                        <Arrow x1={O.x} y1={O.y} x2={GX(3)} y2={GY(0)} color={C.curve} label="30 N" />
                        <Arrow x1={O.x} y1={O.y} x2={GX(0)} y2={GY(4)} color={C.derivative} label="40 N" />
                        <Arrow x1={O.x} y1={O.y} x2={GX(3)} y2={GY(4)} color={C.tangent} label="R = 50 N" />
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Equilibra las dos fuerzas</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Sobre un cuerpo tiran 30 N hacia la derecha y 40 N hacia arriba. Dibuja la tercera fuerza que lo deja en equilibrio.</p>
                <p className="nb-caption">Cada cuadro vale 10 N. Arrastra la punta de la flecha sin rótulo; la resultante de las tres aparece en verde.</p>
                <Note tone="blue">Equilibrio: ΣF = 0.</Note>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: tercera fuerza que equilibra 30 N y 40 N perpendiculares">
                  <Grid />
                  <Arrow x1={O.x} y1={O.y} x2={GX(F1[0])} y2={GY(F1[1])} color={C.curve} label="30 N" />
                  <Arrow x1={O.x} y1={O.y} x2={GX(F2[0])} y2={GY(F2[1])} color={C.derivative} label="40 N" />
                  <Arrow x1={O.x} y1={O.y} x2={GX(state.cx)} y2={GY(state.cy)} color={C.secant} />
                  {rx === 0 && ry === 0 ? (
                    <text x={GX(6)} y={GY(-4) + 24} textAnchor="end" fontSize={15} fill={C.tangent}>
                      ΣF = 0
                    </text>
                  ) : (
                    <Arrow x1={O.x} y1={O.y} x2={GX(rx)} y2={GY(ry)} color={C.tangent} width={2} label={`ΣF ${plainRelation(modulus(rx, ry), 1)} N`} />
                  )}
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

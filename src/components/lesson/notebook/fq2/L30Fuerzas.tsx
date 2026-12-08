"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { Arrow, Block } from "./fuerzas";

/** Física y Química 2.º ESO · 07 Las fuerzas · 1. Las fuerzas y su representación. */

/** Cuadrícula: cada cuadro de 30 px vale 10 N. Origen de la fuerza en (O.x, O.y). */
const CELL = 30;
const O = { x: 150, y: 250 };
const GX = (c: number) => O.x + c * CELL;
const GY = (c: number) => O.y - c * CELL;

/** Reto: una fuerza de 50 N, hacia arriba, cuyo efecto horizontal sea 30 N hacia la derecha. */
type State = { cx: number; cy: number; checked: boolean };
const INITIAL: State = { cx: 2, cy: 0, checked: false };
const cell = (v: unknown, lo: number, hi: number, d: number) => (typeof v === "number" && Number.isInteger(v) && v >= lo && v <= hi ? v : d);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { cx: cell(s.cx, -4, 8, 2), cy: cell(s.cy, -1, 7, 0), checked: s.checked === true };
};

/** Módulo en newtons de la fuerza de componentes (cx, cy) cuadros. */
export const modulus = (cx: number, cy: number) => Math.hypot(cx, cy) * 10;

export function checkForce(cx: number, cy: number) {
  if (cx === 3 && cy === 4) return { ok: true, message: "Conseguido: 30 N hacia la derecha y 40 N hacia arriba dan una flecha de 5 cuadros, 50 N." };
  if (cx !== 3) return { ok: false, message: `El efecto horizontal de tu fuerza es de ${Math.abs(cx) * 10} N${cx < 0 ? " hacia la izquierda" : ""}; tiene que ser 30 N hacia la derecha.` };
  if (cy <= 0) return { ok: false, message: "La fuerza tiene que tirar hacia arriba." };
  return { ok: false, message: `Tu fuerza mide ${plainRelation(modulus(cx, cy), 1)} N; tiene que medir 50 N.` };
}

export default function L30Fuerzas() {
  const [state, setState] = useNotebookState("fq2-30", INITIAL, validate);
  const result = state.checked ? checkForce(state.cx, state.cy) : null;

  const pages: NotebookPage[] = [
    {
      title: "Qué hace una fuerza",
      beats: 2,
      tutor: {
        say: ["Una fuerza es una interacción entre dos cuerpos. Puede deformarlos o cambiar su movimiento."],
        doubts: [{ id: "contacto", label: "¿Hace falta tocar?", message: "No siempre: el peso o la fuerza de un imán actúan a distancia." }],
      },
    },
    {
      title: "La fuerza es un vector",
      beats: 2,
      tutor: {
        say: ["No basta con decir cuánto: hay que decir hacia dónde. Por eso una fuerza se dibuja con una flecha."],
        doubts: [{ id: "newton", label: "¿Qué es un newton?", message: "La unidad de fuerza del SI. Sostener un yogur de 100 g cuesta más o menos 1 N." }],
      },
    },
    {
      title: "Dibuja la fuerza",
      done: result?.ok === true,
      tutor: {
        say: ["Dibuja una fuerza de 50 N que tire hacia arriba y cuyo efecto horizontal sea de 30 N hacia la derecha."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Cada cuadro son 10 N. Avanza 3 cuadros a la derecha y sube hasta que la flecha mida 5 cuadros." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-30" title="Las fuerzas y su representación" level="Física y Química · 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · efectos">Qué hace una fuerza</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Deforma:</strong> al apretar una pelota de goma, se aplasta.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Cambia el movimiento:</strong> al empujar un carro parado, empieza a moverse; al frenar, se para.</p>
                    <Note tone="blue">Las fuerzas se miden en newtons (N) con un dinamómetro.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Una pelota que se aplasta y un bloque que empieza a moverse">
                    <ellipse cx={120} cy={110} rx={beat === 0 ? 52 : 40} ry={beat === 0 ? 30 : 40} fill={`${C.derivative}44`} stroke={C.derivative} strokeWidth={2} />
                    <Arrow x1={120} y1={30} x2={120} y2={beat === 0 ? 76 : 66} color={C.curve} label="F" />
                    <line x1={40} x2={440} y1={270} y2={270} stroke={C.ink} strokeWidth={1.6} />
                    <g opacity={beat >= 1 ? 1 : 0.2}>
                      <Block x={beat >= 1 ? 330 : 260} y={270} />
                      <Arrow x1={beat >= 1 ? 210 : 140} y1={242} x2={beat >= 1 ? 288 : 218} y2={242} color={C.curve} label="F" />
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · cuatro datos">La fuerza es un vector</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una flecha dice todo de una fuerza: su <strong>módulo</strong> (la longitud), su <strong>dirección</strong> (la recta), su <strong>sentido</strong> (la punta) y su <strong>punto de aplicación</strong> (el origen).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con una escala, 1 cuadro = 10 N, una fuerza de 40 N se dibuja con 4 cuadros.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Partes de una flecha de fuerza">
                    {Array.from({ length: 11 }, (_, i) => (
                      <line key={`v${i}`} x1={90 + i * CELL} x2={90 + i * CELL} y1={60} y2={270} stroke={C.muted} strokeOpacity={0.2} />
                    ))}
                    {Array.from({ length: 8 }, (_, i) => (
                      <line key={`h${i}`} x1={90} x2={390} y1={60 + i * CELL} y2={60 + i * CELL} stroke={C.muted} strokeOpacity={0.2} />
                    ))}
                    <line x1={60} x2={420} y1={180} y2={180} stroke={C.muted} strokeDasharray="5 4" />
                    <circle cx={150} cy={180} r={5} fill={C.ink} />
                    <Arrow x1={150} y1={180} x2={beat >= 1 ? 270 : 300} y2={180} color={C.curve} label={beat >= 1 ? "40 N" : "F"} />
                    <text x={150} y={204} textAnchor="middle" fontSize={12} fill={C.ink}>
                      punto de aplicación
                    </text>
                    <text x={410} y={170} textAnchor="end" fontSize={12} fill={C.muted}>
                      dirección
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Dibuja la fuerza</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Dibuja una fuerza de 50 N que tire hacia arriba y cuyo efecto horizontal sea de 30 N hacia la derecha.</p>
                <p className="nb-caption">Arrastra la punta de la flecha. Cada cuadro son 10 N.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: dibujar una fuerza en la cuadrícula">
                  {Array.from({ length: 13 }, (_, i) => (
                    <line key={`v${i}`} x1={GX(i - 4)} x2={GX(i - 4)} y1={GY(7)} y2={GY(-1)} stroke={C.muted} strokeOpacity={0.25} />
                  ))}
                  {Array.from({ length: 9 }, (_, i) => (
                    <line key={`h${i}`} x1={GX(-4)} x2={GX(8)} y1={GY(i - 1)} y2={GY(i - 1)} stroke={C.muted} strokeOpacity={0.25} />
                  ))}
                  <path d={`M${GX(0)},${GY(0)} H${GX(state.cx)} V${GY(state.cy)}`} stroke={C.muted} strokeDasharray="5 4" fill="none" />
                  <Arrow x1={GX(0)} y1={GY(0)} x2={GX(state.cx)} y2={GY(state.cy)} color={solved ? C.tangent : C.curve} />
                  <circle cx={GX(0)} cy={GY(0)} r={5} fill={C.ink} />
                  <text x={GX(-4) + 4} y={GY(7) + 16} fontSize={14} fill={C.ink}>
                    {`módulo ${plainRelation(modulus(state.cx, state.cy), 1)} N`}
                  </text>
                  <DraggablePoint
                    x={GX(state.cx)}
                    y={GY(state.cy)}
                    label={`Punta de la fuerza: ${state.cx * 10} N en horizontal, ${state.cy * 10} N en vertical`}
                    color={C.point}
                    step={CELL}
                    onMove={(mx, my) => {
                      const cx = Math.max(-4, Math.min(8, Math.round((mx - O.x) / CELL)));
                      const cy = Math.max(-1, Math.min(7, Math.round((O.y - my) / CELL)));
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

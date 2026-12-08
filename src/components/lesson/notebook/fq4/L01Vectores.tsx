"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { Arrow } from "../fq2/fuerzas";

/** Física y Química 4.º ESO · 01 La actividad científica · 1. Magnitudes escalares y vectoriales. */

/** Reto: A = (4, 1). Colocar B para que la resultante sea R = (1, 5). */
export const A = { x: 4, y: 1 };
export const TARGET = { x: 1, y: 5 };

type State = { bx: number; by: number; checked: boolean };
const INITIAL: State = { bx: 1, by: 1, checked: false };
/** B se limita para que la punta de R quede dentro de la cuadrícula (−5 a 5). */
const BX = { min: -5 - A.x, max: 5 - A.x };
const BY = { min: -5 - A.y, max: 5 - A.y };
const inRange = (v: unknown, r: { min: number; max: number }): v is number => typeof v === "number" && Number.isInteger(v) && v >= r.min && v <= r.max;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return inRange(s.bx, BX) && inRange(s.by, BY) ? { bx: s.bx, by: s.by, checked: s.checked === true } : INITIAL;
};

/** Módulo de un vector y suma por componentes. */
export const modulus = (x: number, y: number) => Math.hypot(x, y);
export const add = (u: { x: number; y: number }, v: { x: number; y: number }) => ({ x: u.x + v.x, y: u.y + v.y });
/** Producto escalar. */
export const dot = (u: { x: number; y: number }, v: { x: number; y: number }) => u.x * v.x + u.y * v.y;

const sgn = (n: number) => (n < 0 ? `−${-n}` : String(n));

export function checkSum(bx: number, by: number) {
  const R = add(A, { x: bx, y: by });
  if (R.x === TARGET.x && R.y === TARGET.y) return { ok: true, message: `Conseguido: B = (−3, 4), con módulo √(9 + 16) = 5. R = (4 − 3, 1 + 4) = (1, 5).` };
  const notes = [
    R.x !== TARGET.x && `Rₓ = 4 + (${sgn(bx)}) = ${sgn(R.x)}; tiene que ser 1.`,
    R.y !== TARGET.y && `R_y = 1 + (${sgn(by)}) = ${sgn(R.y)}; tiene que ser 5.`,
  ].filter(Boolean);
  return { ok: false, message: notes.join(" ") };
}

/** Cuadrícula de −5 a 5 en ambos ejes, 26 px por unidad, con el origen en (240, 160). */
const U = 26;
const GX = (x: number) => 240 + x * U;
const GY = (y: number) => 160 - y * U;

function Grid() {
  return (
    <g>
      {Array.from({ length: 11 }, (_, i) => i - 5).map((k) => (
        <g key={k}>
          <line x1={GX(k)} x2={GX(k)} y1={GY(-5)} y2={GY(5)} stroke={C.muted} strokeOpacity={k === 0 ? 0.9 : 0.2} />
          <line x1={GX(-5)} x2={GX(5)} y1={GY(k)} y2={GY(k)} stroke={C.muted} strokeOpacity={k === 0 ? 0.9 : 0.2} />
        </g>
      ))}
      <text x={GX(5) + 6} y={GY(0) + 4} fontSize={12} fill={C.muted}>
        x
      </text>
      <text x={GX(0) + 6} y={GY(5) + 4} fontSize={12} fill={C.muted}>
        y
      </text>
    </g>
  );
}

export default function L01Vectores() {
  const [state, setState] = useNotebookState("fq4-01", INITIAL, validate);
  const result = state.checked ? checkSum(state.bx, state.by) : null;
  const solved = result?.ok === true;
  const R = add(A, { x: state.bx, y: state.by });

  const pages: NotebookPage[] = [
    {
      title: "Escalares y vectores",
      beats: 2,
      tutor: {
        say: ["Una magnitud escalar es un número con su unidad; una vectorial necesita además dirección y sentido."],
        doubts: [{ id: "ejemplos", label: "¿Ejemplos de cada una?", message: "Escalares: masa, tiempo, temperatura, energía. Vectoriales: desplazamiento, velocidad, aceleración, fuerza." }],
      },
    },
    {
      title: "Componentes y operaciones",
      beats: 3,
      tutor: {
        say: ["Un vector se descompone en sus componentes sobre los ejes; para sumar vectores se suman las componentes."],
        doubts: [{ id: "escalar", label: "¿Qué da el producto escalar?", message: "Un número: A · B = Aₓ Bₓ + A_y B_y. Vale cero si los vectores son perpendiculares." }],
      },
    },
    {
      title: "Completa la suma",
      done: solved,
      tutor: {
        say: ["El vector A = (4, 1) ya está dibujado. Coloca B para que la resultante sea R = (1, 5)."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Componente a componente: Bₓ = Rₓ − Aₓ y B_y = R_y − A_y." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-01" title="Magnitudes escalares y vectoriales" level="Física y Química · 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · módulo, dirección y sentido">Escalares y vectores</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Masa, tiempo, temperatura o energía quedan definidas con un número y una unidad: son <strong>escalares</strong>.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Desplazamiento, velocidad o fuerza necesitan además dirección y sentido: son <strong>vectoriales</strong>. Se dibujan con una flecha cuya longitud es el <strong>módulo</strong>.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un vector con su módulo, dirección y sentido">
                    <text x={70} y={80} fontSize={15} fill={C.ink}>
                      m = 5 kg
                    </text>
                    <text x={70} y={110} fontSize={15} fill={C.ink}>
                      t = 12 s
                    </text>
                    {beat >= 1 && (
                      <>
                        <line x1={110} x2={410} y1={250} y2={130} stroke={C.muted} strokeDasharray="4 5" />
                        <Arrow x1={160} y1={230} x2={330} y2={162} color={C.curve} label="v = 20 m/s" />
                        <text x={400} y={150} fontSize={12} fill={C.muted}>
                          dirección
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
              <PageHeading eyebrow="Explicar · trabajar con componentes">Componentes y operaciones</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="v_x = v\cos\alpha \qquad v_y = v\,\text{sen}\,\alpha" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Para sumar, se suman las componentes; en el dibujo, la cola de B va en la punta de A.</p>
                    <Formula tex="\vec A + \vec B = (A_x + B_x,\ A_y + B_y)" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="|\vec R| = \sqrt{R_x^2 + R_y^2}" />
                    <Note tone="blue">(3, 4) tiene módulo √(9 + 16) = 5.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Suma de dos vectores colocando uno tras otro">
                    <Grid />
                    <Arrow x1={GX(0)} y1={GY(0)} x2={GX(3)} y2={GY(1)} color={C.curve} label="A" />
                    {beat >= 1 && <Arrow x1={GX(3)} y1={GY(1)} x2={GX(3)} y2={GY(4)} color={C.derivative} label="B" />}
                    {beat >= 1 && <Arrow x1={GX(0)} y1={GY(0)} x2={GX(3)} y2={GY(4)} color={C.tangent} label="R = (3, 4)" />}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Completa la suma</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El vector A = (4, 1) ya está dibujado. Coloca el vector B, que empieza en la punta de A, para que la resultante sea R = (1, 5).</p>
                <p className="nb-caption">Arrastra la punta de B por la cuadrícula.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: vector B para que la resultante sea (1, 5)">
                  <Grid />
                  <circle cx={GX(TARGET.x)} cy={GY(TARGET.y)} r={6} fill="none" stroke={C.tangent} strokeDasharray="3 3" />
                  <Arrow x1={GX(0)} y1={GY(0)} x2={GX(A.x)} y2={GY(A.y)} color={C.curve} label="A" />
                  {(state.bx !== 0 || state.by !== 0) && <Arrow x1={GX(A.x)} y1={GY(A.y)} x2={GX(R.x)} y2={GY(R.y)} color={C.derivative} />}
                  {(R.x !== 0 || R.y !== 0) && <Arrow x1={GX(0)} y1={GY(0)} x2={GX(R.x)} y2={GY(R.y)} color={solved ? C.tangent : C.ink} width={2} />}
                  <text x={20} y={30} fontSize={13} fill={C.derivative}>
                    {`B = (${sgn(state.bx)}, ${sgn(state.by)}) · |B| ${plainRelation(modulus(state.bx, state.by), 2)}`}
                  </text>
                  <text x={20} y={50} fontSize={13} fill={solved ? C.tangent : C.ink}>
                    {`R = (${sgn(R.x)}, ${sgn(R.y)})`}
                  </text>
                  <DraggablePoint
                    x={GX(R.x)}
                    y={GY(R.y)}
                    label={`Punta de B: B = (${sgn(state.bx)}, ${sgn(state.by)})`}
                    color={C.derivative}
                    step={U}
                    onMove={(mx, my) => {
                      const bx = Math.max(BX.min, Math.min(BX.max, Math.round((mx - GX(0)) / U) - A.x));
                      const by = Math.max(BY.min, Math.min(BY.max, Math.round((GY(0) - my) / U) - A.y));
                      setState((s) => (s.bx === bx && s.by === by ? s : { bx, by, checked: false }));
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

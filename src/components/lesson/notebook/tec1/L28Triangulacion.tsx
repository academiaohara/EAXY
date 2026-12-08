"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Arrow } from "../fq2/fuerzas";
import { Card } from "./piezas";

/** Tecnología 1.º ESO · 04 Estructuras · 5. Triangulación. */

/** Reto: un marco hexagonal de barras articuladas. Hay que hacerlo rígido con el mínimo de diagonales (3), sin que
 *  dos barras se crucen sin nudo. Cualquier triangulación vale. */
export const NAMES = ["A", "B", "C", "D", "E", "F"];
export const DIAGONALS: [number, number][] = [0, 1, 2, 3].flatMap((i) =>
  [2, 3, 4, 5].filter((j) => j >= i + 2 && !(i === 0 && j === 5)).map((j): [number, number] => [i, j]),
);

type State = { on: boolean[]; checked: boolean };
const INITIAL: State = { on: DIAGONALS.map(() => false), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.on) && s.on.length === DIAGONALS.length && s.on.every((v) => typeof v === "boolean");
  return { on: ok ? (s.on as boolean[]) : INITIAL.on, checked: s.checked === true };
};

const label = ([i, j]: [number, number]) => `${NAMES[i]}${NAMES[j]}`;
/** Dos diagonales se cruzan si sus extremos se alternan alrededor del hexágono. */
export const cross = ([a, b]: [number, number], [c, d]: [number, number]) => {
  if (a === c || a === d || b === c || b === d) return false;
  const inside = (x: number) => x > a && x < b;
  return inside(c) !== inside(d);
};

export function checkTruss(on: boolean[]) {
  const chosen = DIAGONALS.filter((_, k) => on[k]);
  for (let p = 0; p < chosen.length; p += 1)
    for (let q = p + 1; q < chosen.length; q += 1)
      if (cross(chosen[p], chosen[q])) return { ok: false, message: `Las barras ${label(chosen[p])} y ${label(chosen[q])} se cruzan sin nudo. Elige diagonales que no se corten.` };
  if (chosen.length === 0) return { ok: false, message: "Sin diagonales, el hexágono se deforma como un acordeón al empujarlo de lado." };
  if (chosen.length < 3) return { ok: false, message: `Con ${chosen.length === 1 ? "una diagonal" : "dos diagonales"} aún queda una zona de más de tres lados, que se deforma.` };
  return { ok: true, message: "Conseguido: tres diagonales dividen el hexágono en cuatro triángulos. Ninguno puede cambiar de forma, así que el marco entero es rígido." };
}

/** Hexágono del reto. */
const CX = 240;
const CY = 140;
const R = 105;
const P = NAMES.map((_, i) => ({ x: CX + R * Math.cos(((i * 60 - 120) * Math.PI) / 180), y: CY + R * Math.sin(((i * 60 - 120) * Math.PI) / 180) }));

export default function L28Triangulacion() {
  const [state, setState] = useNotebookState("tec1-28", INITIAL, validate);
  const result = state.checked ? checkTruss(state.on) : null;
  const solved = result?.ok === true;
  const toggle = (k: number) => setState((s) => ({ on: s.on.map((v, j) => (j === k ? !v : v)), checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "El triángulo no se deforma",
      beats: 2,
      tutor: {
        say: ["Triangular es dividir una estructura en triángulos con barras diagonales."],
        doubts: [{ id: "porque", label: "¿Por qué el triángulo?", message: "Con tres lados fijos solo hay un triángulo posible: sus ángulos no pueden cambiar. Un cuadrilátero puede cambiar de ángulos sin cambiar de lados." }],
      },
    },
    {
      title: "Dónde se ve la triangulación",
      beats: 2,
      tutor: {
        say: ["Grúas, torres eléctricas, tejados y bicicletas usan triángulos para ser rígidas con poco material."],
        doubts: [{ id: "aspa", label: "¿Por qué a veces se ponen en aspa?", message: "Una diagonal trabaja a tracción o a compresión según por dónde empuje el viento. Con dos en cruz, siempre hay una tirando." }],
      },
    },
    {
      title: "Triangula el hexágono",
      done: solved,
      tutor: {
        say: ["Pulsa las diagonales para colocarlas o quitarlas hasta que el marco sea rígido con las mínimas barras."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Prueba a sacar todas las diagonales desde un mismo vértice." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-28" title="Triangulación" level="Tecnología · 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · el único polígono indeformable">El triángulo no se deforma</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un cuadrado de barras articuladas, empujado de lado, se aplasta como un paralelogramo: los lados no cambian, pero sí los ángulos.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con una diagonal queda dividido en dos triángulos y ya no se mueve.</p>
                    <Note tone="blue">Rígido = todo dividido en triángulos.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuadrado deformado y cuadrado con diagonal">
                    <polygon points="60,240 160,240 200,140 100,140" fill={`${C.derivative}22`} stroke={C.derivative} strokeWidth={3} />
                    <polygon points="60,240 160,240 160,140 60,140" fill="none" stroke={C.muted} strokeDasharray="4 3" />
                    <Arrow x1={40} y1={140} x2={92} y2={140} color={C.ink} />
                    <text x={130} y={270} textAnchor="middle" fontSize={12} fill={C.derivative}>
                      se deforma
                    </text>
                    {beat >= 1 && <polygon points="290,240 390,240 390,140 290,140" fill={`${C.tangent}22`} stroke={C.tangent} strokeWidth={3} />}
                    {beat >= 1 && <line x1={290} x2={390} y1={240} y2={140} stroke={C.tangent} strokeWidth={3} />}
                    {beat >= 1 && <Arrow x1={240} y1={140} x2={286} y2={140} color={C.ink} />}
                    {beat >= 1 && (
                      <text x={340} y={270} textAnchor="middle" fontSize={12} fill={C.tangent}>
                        rígido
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
              <PageHeading eyebrow="Explicar · cerchas, torres, bicicletas">Dónde se ve la triangulación</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Las cerchas de un tejado o de un puente metálico son cadenas de triángulos.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El cuadro de una bicicleta son dos triángulos unidos; una estantería se refuerza con una escuadra o un tablero trasero.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cercha de tejado y cuadro de bicicleta">
                    <polyline points="60,150 240,50 420,150 60,150" fill="none" stroke={C.secant} strokeWidth={3} />
                    {[
                      [120, 150, 120, 117],
                      [180, 150, 180, 83],
                      [300, 150, 300, 83],
                      [360, 150, 360, 117],
                      [120, 150, 180, 83],
                      [180, 150, 240, 50],
                      [360, 150, 300, 83],
                      [300, 150, 240, 50],
                    ].map(([x1, y1, x2, y2]) => (
                      <line key={`${x1}-${x2}-${y2}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.secant} strokeWidth={2} />
                    ))}
                    <line x1={240} x2={240} y1={50} y2={150} stroke={C.secant} strokeWidth={2} />
                    <text x={240} y={172} textAnchor="middle" fontSize={12} fill={C.secant}>
                      cercha
                    </text>
                    {beat >= 1 && (
                      <g>
                        <circle cx={150} cy={260} r={30} fill="none" stroke={C.muted} strokeWidth={2} />
                        <circle cx={330} cy={260} r={30} fill="none" stroke={C.muted} strokeWidth={2} />
                        <polyline points="150,260 220,260 190,205 150,260" fill="none" stroke={C.curve} strokeWidth={3} />
                        <polyline points="220,260 290,205 190,205" fill="none" stroke={C.curve} strokeWidth={3} />
                        <line x1={290} x2={330} y1={205} y2={260} stroke={C.curve} strokeWidth={3} />
                        <Card x={420} y={215} w={100} h={32} label="bicicleta" color={C.curve} />
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Triangula el hexágono</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un marco de seis barras articuladas se deforma al empujarlo. Hazlo rígido con el menor número de diagonales, sin que dos barras se crucen sin nudo.</p>
                <p className="nb-caption">Pulsa una diagonal para ponerla o quitarla.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: diagonales de un marco hexagonal">
                  {DIAGONALS.map((d, k) => (
                    <g
                      key={label(d)}
                      role="button"
                      tabIndex={0}
                      aria-label={`barra ${label(d)}: ${state.on[k] ? "puesta" : "quitada"}`}
                      style={{ cursor: "pointer" }}
                      onClick={() => toggle(k)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          toggle(k);
                        }
                      }}
                    >
                      <line x1={P[d[0]].x} y1={P[d[0]].y} x2={P[d[1]].x} y2={P[d[1]].y} stroke="transparent" strokeWidth={12} />
                      <line x1={P[d[0]].x} y1={P[d[0]].y} x2={P[d[1]].x} y2={P[d[1]].y} stroke={state.on[k] ? (solved ? C.tangent : C.secant) : C.muted} strokeWidth={state.on[k] ? 4 : 1} strokeDasharray={state.on[k] ? undefined : "4 4"} />
                    </g>
                  ))}
                  <polygon points={P.map((p) => `${p.x},${p.y}`).join(" ")} fill="none" stroke={solved ? C.tangent : C.ink} strokeWidth={4} />
                  {P.map((p, i) => (
                    <g key={NAMES[i]}>
                      <circle cx={p.x} cy={p.y} r={5} fill="#fff" stroke={C.ink} strokeWidth={2} />
                      <text x={CX + (R + 18) * Math.cos(((i * 60 - 120) * Math.PI) / 180)} y={CY + (R + 18) * Math.sin(((i * 60 - 120) * Math.PI) / 180) + 4} textAnchor="middle" fontSize={13} fill={C.ink}>
                        {NAMES[i]}
                      </text>
                    </g>
                  ))}
                  <text x={240} y={290} textAnchor="middle" fontSize={13} fill={solved ? C.tangent : C.ink}>
                    {`diagonales: ${state.on.filter(Boolean).length}`}
                  </text>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { plainRelation } from "../format";

/** Física y Química 1.º Bachillerato · 10 Estática y dinámica · 4. Fuerzas elásticas y dinámica circular. */

/** Reto (g = 10 m/s²): cubo de agua que gira en vertical con R = 0,9 m. Menor rapidez en lo alto sin que caiga el agua:
 *  m·g = m·v²/R → v = √(g·R) = 3 m/s. */
export const RADIUS = 0.9;
export const G = 10;
export const V_MIN = 3;

type State = { v: number; checked: boolean };
const INITIAL: State = { v: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.v === "number" && s.v >= 0 && s.v <= 6 && Number.isInteger(s.v * 2);
  return { v: ok ? (s.v as number) : 0, checked: s.checked === true };
};

/** Aceleración centrípeta necesaria en lo alto. */
export const neededAcc = (v: number) => Math.round(((v * v) / RADIUS) * 1e9) / 1e9;

export function checkBucket(v: number) {
  const ac = neededAcc(v);
  if (ac === G) return { ok: true, message: "Conseguido: a 3 m/s, v²/R = 9 / 0,9 = 10 m/s² = g. El peso solo basta para girar: el cubo no tiene que empujar al agua y el agua no cae." };
  if (ac < G) return { ok: false, message: `A ${num(v, 1)} m/s solo hace falta v²/R ${plainRelation(ac, 1)} m/s² hacia el centro, pero la gravedad tira con 10 m/s²: el agua cae antes de completar el giro.` };
  return { ok: false, message: `A ${num(v, 1)} m/s el agua no cae (v²/R ${plainRelation(ac, 1)} m/s² > g), pero puedes ir más despacio.` };
}

const O = { x: 220, y: 170 };
const RP = 110;

export default function L44Elastica() {
  const [state, setState] = useNotebookState("fq1b-44", INITIAL, validate);
  const result = state.checked ? checkBucket(state.v) : null;
  const solved = result?.ok === true;
  const ac = neededAcc(state.v);
  const falls = ac < G;
  const top = { x: O.x, y: O.y - RP };

  const pages: NotebookPage[] = [
    {
      title: "Ley de Hooke",
      beats: 3,
      tutor: {
        say: ["Un muelle tira o empuja hacia su longitud natural con una fuerza proporcional a lo que se ha deformado."],
        doubts: [{ id: "serie", label: "¿Y si pongo dos muelles?", message: "En paralelo se suman las constantes: k = k₁ + k₂. En serie se suman las inversas: 1/k = 1/k₁ + 1/k₂, y el conjunto es más blando." }],
      },
    },
    {
      title: "La fuerza centrípeta",
      beats: 3,
      tutor: {
        say: ["Para girar hace falta una resultante hacia el centro. No es una fuerza nueva: la aportan el rozamiento, una cuerda, la gravedad…"],
        doubts: [{ id: "centrifuga", label: "¿Y la fuerza centrífuga?", message: "Es lo que se nota desde dentro del objeto que gira, un efecto de la inercia. Desde fuera, solo hay fuerzas reales hacia el centro." }],
      },
    },
    {
      title: "Gira el cubo sin mojarte",
      done: solved,
      tutor: {
        say: ["Busca la menor rapidez en lo alto del giro con la que el agua se queda dentro del cubo."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "En lo alto, el peso apunta al centro. Si basta para dar la aceleración v²/R, el agua sigue la circunferencia." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq1b-44" title="Fuerzas elásticas y dinámica circular" level="Física y Química · 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · F proporcional a x">Ley de Hooke</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un muelle colgado tiene su longitud natural.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con una carga se alarga x, hasta que su fuerza iguala al peso.</p>
                    <Formula tex="F = k\,x" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Con el doble de carga, el doble de alargamiento: la constante k mide la rigidez, en N/m.</p>
                    <Note tone="blue">Solo vale dentro del límite elástico.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Muelle sin carga, con una carga y con el doble de carga">
                    <line x1={80} x2={400} y1={40} y2={40} stroke={C.ink} strokeWidth={3} />
                    {[0, 1, 2].filter((k) => k <= beat).map((k) => {
                      const x = 130 + k * 110;
                      const len = 80 + k * 50;
                      const coil = Array.from({ length: 9 }, (_, i) => `${x + (i % 2 === 0 ? -12 : 12)},${40 + 10 + ((i + 1) * (len - 20)) / 10}`).join(" ");
                      return (
                        <g key={k}>
                          <polyline points={`${x},40 ${x},50 ${coil} ${x},${40 + len}`} fill="none" stroke={C.curve} strokeWidth={2} />
                          {k > 0 && <rect x={x - 18} y={40 + len} width={36} height={30} fill={`${C.secant}33`} stroke={C.ink} />}
                          {k > 0 && (
                            <text x={x} y={40 + len + 20} textAnchor="middle" fontSize={12} fill={C.ink}>
                              {k === 1 ? "m" : "2m"}
                            </text>
                          )}
                          {k > 0 && <line x1={x + 30} x2={x + 30} y1={120} y2={40 + len} stroke={C.derivative} strokeWidth={2} />}
                          {k > 0 && (
                            <text x={x + 36} y={(120 + 40 + len) / 2 + 4} fontSize={12} fill={C.derivative}>
                              {k === 1 ? "x" : "2x"}
                            </text>
                          )}
                        </g>
                      );
                    })}
                    <line x1={100} x2={400} y1={120} y2={120} stroke={C.muted} strokeDasharray="4 4" />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · una resultante hacia el centro">La fuerza centrípeta</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Todo giro necesita una resultante hacia el centro.</p>
                    <Formula tex="F_c = m\,\dfrac{v^2}{R}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En una curva plana la da el rozamiento; en una órbita, la gravedad; en una honda, la cuerda.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>En lo alto de un giro vertical, peso y tensión apuntan los dos al centro: T + m·g = m·v²/R.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Piedra que gira atada a una cuerda en vertical">
                    <circle cx={O.x} cy={O.y} r={RP} fill="none" stroke={C.muted} strokeDasharray="5 5" />
                    <circle cx={O.x} cy={O.y} r={4} fill={C.ink} />
                    <line x1={O.x} y1={O.y} x2={beat >= 2 ? top.x : O.x + RP} y2={beat >= 2 ? top.y : O.y} stroke={C.ink} strokeWidth={1.5} />
                    <circle cx={beat >= 2 ? top.x : O.x + RP} cy={beat >= 2 ? top.y : O.y} r={10} fill={`${C.secant}55`} stroke={C.ink} />
                    {beat < 2 && <Arrow x1={O.x + RP - 14} y1={O.y} x2={O.x + RP - 74} y2={O.y} color={C.derivative} label="F centrípeta" />}
                    {beat < 2 && <Arrow x1={O.x + RP} y1={O.y - 14} x2={O.x + RP} y2={O.y - 74} color={C.curve} label="v" width={2} />}
                    {beat >= 2 && <Arrow x1={top.x + 16} y1={top.y + 4} x2={top.x + 16} y2={top.y + 54} color={C.curve} label="m·g" width={2} />}
                    {beat >= 2 && <Arrow x1={top.x - 34} y1={top.y + 4} x2={top.x - 34} y2={top.y + 40} color={C.tangent} label="T" width={2} />}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Gira el cubo sin mojarte</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Giras un cubo con agua en un círculo vertical de 0,9 m de radio. Busca la menor rapidez en lo alto con la que el agua no se cae (g = 10 m/s²).</p>
                <p className="nb-caption">Arrastra el punto de la escala de rapidez. Las flechas comparan la gravedad con la aceleración hacia el centro que hace falta para girar.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: menor rapidez para que el agua no caiga del cubo en lo alto del giro">
                  <circle cx={O.x} cy={O.y} r={RP} fill="none" stroke={solved ? C.tangent : C.muted} strokeDasharray="5 5" />
                  <circle cx={O.x} cy={O.y} r={4} fill={C.ink} />
                  <line x1={O.x} y1={O.y} x2={top.x} y2={top.y + 14} stroke={C.ink} strokeWidth={1.5} />
                  <path d={`M${top.x - 16},${top.y - 16} L${top.x - 12},${top.y + 14} L${top.x + 12},${top.y + 14} L${top.x + 16},${top.y - 16}`} fill="#fffef7" stroke={C.ink} strokeWidth={2} />
                  <rect x={top.x - 14} y={top.y - 16} width={28} height={10} fill={`${C.curve}88`} />
                  {falls && state.v < V_MIN &&
                    [0, 1, 2].map((k) => <circle key={k} cx={top.x - 8 + k * 8} cy={top.y - 30 - k * 6} r={3} fill={C.curve} opacity={0.7} />)}
                  <Arrow x1={top.x + 40} y1={top.y} x2={top.x + 40} y2={top.y + 60} color={C.curve} label="g" width={2.5} />
                  {ac > 0 && <Arrow x1={top.x + 90} y1={top.y} x2={top.x + 90} y2={top.y + Math.min(ac, 20) * 6} color={solved ? C.tangent : C.derivative} label="v²/R" width={2.5} />}
                  <text x={440} y={40} textAnchor="end" fontSize={13} fill={C.ink}>
                    {`v²/R ${plainRelation(ac, 1)} m/s²`}
                  </text>
                  <Scale x0={150} y={300} width={192} min={0} max={6} step={0.5} value={state.v} label="rapidez arriba" unit="m/s" color={C.point} onChange={(v) => setState((s) => { const r = Math.round(v * 2) / 2; return s.v === r ? s : { v: r, checked: false }; })} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

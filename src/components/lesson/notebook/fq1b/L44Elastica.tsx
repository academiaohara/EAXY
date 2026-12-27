"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { plainRelation } from "../format";
import { hsub } from "../svg-sub";
import { CuboAguaSketch, MuelleEspiralSketch } from "./tema10-sketches";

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

const O = { x: 176, y: 162 };
const RP = 86;

export default function L44Elastica() {
  const [state, setState] = useNotebookState("fq1b-44", INITIAL, validate);
  const result = state.checked ? checkBucket(state.v) : null;
  const solved = result?.ok === true;
  const ac = neededAcc(state.v);
  const falls = ac < G;
  const top = { x: O.x, y: O.y - RP };
  const gaugeMax = 40;
  const acBarH = Math.min(ac / gaugeMax, 1) * 144;
  const gLineY = 232 - (G / gaugeMax) * 144;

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
    <Notebook lessonId="fq1b-44" title="Fuerzas elásticas y dinámica circular" level="Física y Química; 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; F proporcional a x">Ley de Hooke</PageHeading>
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
                    <rect x={14} y={14} width={452} height={292} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                    <rect x={28} y={24} width={224} height={24} rx={8} fill="#efe6d2" stroke="#c8b896" />
                    <text x={140} y={40} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      Alargamiento lineal: F = k·x
                    </text>
                    <MuelleEspiralSketch x={432} y={42} w={40} />
                    <rect x={28} y={56} width={424} height={236} rx={12} fill="#fffef7" stroke="#ddd0b8" />
                    <line x1={74} x2={406} y1={72} y2={72} stroke={C.ink} strokeWidth={3.5} strokeLinecap="round" />
                    <line x1={74} x2={406} y1={144} y2={144} stroke={C.muted} strokeDasharray="4 4" />
                    <text x={68} y={148} textAnchor="end" fontSize={10.5} fontWeight={600} fill={C.muted}>
                      {hsub("L₀")}
                    </text>
                    {[0, 1, 2].filter((k) => k <= beat).map((k) => {
                      const x = 124 + k * 108;
                      const len = 72 + k * 42;
                      const coil = Array.from({ length: 9 }, (_, i) => `${x + (i % 2 === 0 ? -11 : 11)},${72 + 8 + ((i + 1) * (len - 16)) / 10}`).join(" ");
                      return (
                        <g key={k}>
                          <polyline points={`${x},72 ${x},80 ${coil} ${x},${72 + len}`} fill="none" stroke={C.curve} strokeWidth={2.2} strokeLinejoin="round" />
                          {k > 0 && (
                            <g>
                              <rect x={x - 18} y={72 + len} width={36} height={28} rx={4} fill={`${C.secant}33`} stroke={C.ink} strokeWidth={1.5} />
                              <text x={x} y={72 + len + 18} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.ink}>
                                {k === 1 ? "m" : "2m"}
                              </text>
                              <line x1={x + 28} x2={x + 28} y1={144} y2={72 + len} stroke={C.derivative} strokeWidth={2.2} />
                              <line x1={x + 23} x2={x + 33} y1={72 + len} y2={72 + len} stroke={C.derivative} strokeWidth={1.8} />
                              <text x={x + 35} y={(144 + 72 + len) / 2 + 4} fontSize={12} fontWeight={700} fill={C.derivative}>
                                {k === 1 ? "x" : "2x"}
                              </text>
                            </g>
                          )}
                        </g>
                      );
                    })}
                    <rect x={144} y={258} width={192} height={24} rx={7} fill={`${C.curve}18`} stroke={`${C.curve}66`} />
                    <text x={240} y={274} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.curve}>
                      Doble peso → doble x
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; una resultante hacia el centro">La fuerza centrípeta</PageHeading>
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
                    <rect x={14} y={14} width={452} height={292} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                    <rect x={28} y={24} width={228} height={24} rx={8} fill="#efe6d2" stroke="#c8b896" />
                    <text x={142} y={40} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      Dinámica del giro vertical
                    </text>
                    <rect x={28} y={56} width={424} height={204} rx={12} fill="#fffef7" stroke="#ddd0b8" />
                    <circle cx={216} cy={164} r={90} fill="none" stroke={C.muted} strokeDasharray="5 5" strokeWidth={1.6} />
                    <circle cx={216} cy={164} r={4} fill={C.ink} />
                    <line x1={216} y1={164} x2={beat >= 2 ? 216 : 306} y2={beat >= 2 ? 74 : 164} stroke={C.ink} strokeWidth={1.8} />
                    <circle cx={beat >= 2 ? 216 : 306} cy={beat >= 2 ? 74 : 164} r={10} fill={`${C.secant}55`} stroke={C.ink} strokeWidth={1.6} />
                    {beat < 2 && <Arrow x1={292} y1={164} x2={236} y2={164} color={C.derivative} label="F centrípeta" />}
                    {beat < 2 && <Arrow x1={306} y1={150} x2={306} y2={92} color={C.curve} label="v" width={2.2} />}
                    {beat >= 2 && <Arrow x1={234} y1={80} x2={234} y2={132} color={C.curve} label="m·g" width={2.2} />}
                    {beat >= 2 && <Arrow x1={188} y1={80} x2={188} y2={118} color={C.tangent} label="T" width={2.2} />}
                    <rect x={28} y={266} width={424} height={30} rx={8} fill="#fffef7" stroke="#ddd0b8" />
                    <text x={240} y={285} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                      {hsub("En lo alto: T + m·g = m·v² / R · mínimo sin caer cuando T = 0")}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Gira el cubo sin mojarte</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Giras un cubo con agua en un círculo vertical de 0,9 m de radio. Busca la menor rapidez en lo alto con la que el agua no se cae (g = 10 m/s²).</p>
                <p className="nb-caption">Arrastra el punto de la escala de rapidez. Las flechas comparan la gravedad con la aceleración hacia el centro que hace falta para girar.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: menor rapidez para que el agua no caiga del cubo en lo alto del giro">
                  <rect x={14} y={6} width={452} height={260} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                  <rect x={24} y={13} width={166} height={22} rx={8} fill="#efe6d2" stroke="#c8b896" />
                  <text x={107} y={28} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.ink}>
                    R = 0,9 m · g = 10 m/s²
                  </text>
                  <rect x={198} y={13} width={200} height={22} rx={8} fill={solved ? `${C.tangent}22` : "#fffef7"} stroke={solved ? C.tangent : "#d8ccb4"} />
                  <text x={298} y={28} textAnchor="middle" fontSize={11} fontWeight={700} fill={falls ? C.curve : solved ? C.tangent : C.ink}>
                    {falls ? "El agua cae (v²/R < g)" : solved ? "Rapidez mínima exacta" : "No cae, pero sobra v"}
                  </text>
                  <CuboAguaSketch x={432} y={32} w={42} />

                  <circle cx={O.x} cy={O.y} r={RP} fill="#fffef7" stroke={solved ? C.tangent : C.muted} strokeDasharray="5 5" strokeWidth={1.6} />
                  <circle cx={O.x} cy={O.y} r={4} fill={C.ink} />
                  <line x1={O.x} y1={O.y} x2={top.x} y2={top.y + 12} stroke={C.ink} strokeWidth={1.6} />
                  <path d={`M${top.x - 16},${top.y - 16} L${top.x - 12},${top.y + 12} L${top.x + 12},${top.y + 12} L${top.x + 16},${top.y - 16}`} fill="#fffef7" stroke={C.ink} strokeWidth={2} strokeLinejoin="round" />
                  <rect x={top.x - 13} y={top.y - 16} width={26} height={9} fill={`${C.curve}88`} />
                  {falls &&
                    state.v < V_MIN &&
                    [0, 1, 2].map((k) => <circle key={k} cx={top.x - 8 + k * 8} cy={top.y + 24 + k * 6} r={3} fill={C.curve} opacity={0.75} />)}
                  <Arrow x1={top.x + 34} y1={top.y} x2={top.x + 34} y2={top.y + 46} color={C.curve} label="g" width={2.4} />
                  {ac > 0 && <Arrow x1={top.x + 76} y1={top.y} x2={top.x + 76} y2={top.y + Math.min(ac, 18) * 4.6} color={solved ? C.tangent : C.derivative} label="v²/R" width={2.4} />}

                  <rect x={312} y={48} width={142} height={206} rx={11} fill="#fffef7" stroke="#ddd0b8" />
                  <text x={383} y={72} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.ink}>
                    {hsub(`v²/R ${plainRelation(ac, 1)} m/s²`)}
                  </text>
                  <rect x={392} y={88} width={24} height={144} rx={6} fill="#faf6ec" stroke={C.ink} strokeWidth={1.4} />
                  {acBarH > 0 && <rect x={396} y={232 - acBarH} width={16} height={acBarH} rx={4} fill={falls ? C.curve : solved ? C.tangent : C.derivative} />}
                  <line x1={376} x2={426} y1={gLineY} y2={gLineY} stroke={C.ink} strokeDasharray="3 3" strokeWidth={1.6} />
                  <text x={372} y={gLineY + 4} textAnchor="end" fontSize={10.5} fontWeight={700} fill={C.ink}>
                    g = 10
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

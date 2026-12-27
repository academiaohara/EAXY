"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { plainRelation } from "../format";
import { hsub } from "../svg-sub";
import { CocheCurvaSketch, CronometroCinematicaSketch, MotoArranqueSketch } from "./tema9-sketches";

/** Física y Química 1.º Bachillerato · 09 Cinemática · 2. MRU y MRUA. */

/** Reto: un coche pasa a 20 m/s junto a una moto parada, que arranca en ese instante.
 *  ¿Qué aceleración debe tener la moto para alcanzarlo justo en la salida, a 400 m? 20t = ½at² → x = 800/a → a = 2 m/s². */
export const V_CAR = 20;
export const EXIT = 400;
export const A_MIN = 0.5;
export const A_MAX = 5;
export const A_STEP = 0.5;

type State = { a: number; checked: boolean };
const INITIAL: State = { a: A_MIN, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.a === "number" && s.a >= A_MIN && s.a <= A_MAX && Number.isInteger(s.a / A_STEP);
  return { a: ok ? (s.a as number) : A_MIN, checked: s.checked === true };
};

/** Instante y posición del alcance: 20t = ½at². */
export const catchTime = (a: number) => (2 * V_CAR) / a;
export const catchPos = (a: number) => V_CAR * catchTime(a);

export function checkChase(a: number) {
  const x = catchPos(a);
  if (x === EXIT) return { ok: true, message: "Conseguido: con a = 2 m/s² la moto alcanza al coche a los 20 s, en x = 400 m. En ese instante ya va a 40 m/s, el doble que el coche." };
  return { ok: false, message: `Con a = ${num(a, 1)} m/s² se encuentran a los ${num(catchTime(a), 1)} s, en x ${plainRelation(x, 0)} m: ${x > EXIT ? "pasada la salida. Más aceleración." : "antes de la salida. Menos aceleración."}` };
}

/** Ejes x–t del reto: t de 0 a 30 s, x de 0 a 800 m. */
const TX = (t: number) => 76 + t * 11.6;
const XY = (x: number) => 240 - x * 0.22;
const parabola = (a: number) =>
  Array.from({ length: 61 }, (_, i) => i / 2)
    .filter((t) => 0.5 * a * t * t <= 800)
    .map((t, i) => `${i === 0 ? "M" : "L"}${TX(t)},${XY(0.5 * a * t * t)}`)
    .join(" ");

export default function L37Mrua() {
  const [state, setState] = useNotebookState("fq1b-37", INITIAL, validate);
  const result = state.checked ? checkChase(state.a) : null;
  const solved = result?.ok === true;
  const tc = catchTime(state.a);
  const xc = catchPos(state.a);
  const inside = tc <= 30 && xc <= 800;

  const pages: NotebookPage[] = [
    {
      title: "Las gráficas v–t",
      beats: 3,
      tutor: {
        say: ["En una gráfica v–t, la pendiente es la aceleración y el área bajo la recta es el desplazamiento."],
        doubts: [{ id: "signo", label: "¿Y si la velocidad es negativa?", message: "El área por debajo del eje cuenta con signo menos: el móvil va hacia atrás." }],
      },
    },
    {
      title: "Frenadas y encuentros",
      beats: 3,
      tutor: {
        say: ["Para un encuentro se igualan las posiciones de los dos móviles; para una parada, se impone v = 0."],
        doubts: [{ id: "segundo", label: "¿Qué hago con dos soluciones de t?", message: "Quédate con las que tengan t ≥ 0 y sentido físico. En un alcance desde el mismo punto, t = 0 es la salida y la otra es el alcance." }],
      },
    },
    {
      title: "Alcanza al coche en la salida",
      done: solved,
      tutor: {
        say: ["Ajusta la aceleración de la moto para que alcance al coche justo en la salida, a 400 m."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Iguala 20·t con ½·a·t². La moto alcanza al coche cuando la parábola corta a la recta." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq1b-37" title="MRU y MRUA" level="Física y Química; 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; pendiente y área">Las gráficas v–t</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>MRU: la velocidad es constante y la gráfica v–t es una recta horizontal.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>MRUA: la velocidad cambia lo mismo cada segundo. La recta se inclina y su pendiente es a.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>El área bajo la recta es el desplazamiento. De ahí sale la ecuación de la posición.</p>
                    <Formula tex="x = x_0 + v_0 t + \tfrac12 a t^2" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Gráfica velocidad-tiempo de un MRU y de un MRUA">
                    <rect x={14} y={14} width={452} height={292} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                    <rect x={28} y={24} width={220} height={24} rx={8} fill="#efe6d2" stroke="#c8b896" />
                    <text x={138} y={40} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      Gráficas v–t: pendiente y área
                    </text>
                    <CronometroCinematicaSketch x={432} y={42} w={42} />
                    <rect x={28} y={56} width={424} height={236} rx={12} fill="#fffef7" stroke="#ddd0b8" />
                    {[150, 240, 330].map((gx) => (
                      <line key={gx} x1={gx} x2={gx} y1={76} y2={256} stroke="#efe8d8" />
                    ))}
                    {[120, 180].map((gy) => (
                      <line key={gy} x1={70} x2={420} y1={gy} y2={gy} stroke="#efe8d8" />
                    ))}
                    <line x1={70} x2={424} y1={256} y2={256} stroke={C.ink} strokeWidth={1.6} />
                    <line x1={70} x2={70} y1={256} y2={74} stroke={C.ink} strokeWidth={1.6} />
                    <text x={422} y={276} textAnchor="end" fontSize={12} fill={C.muted}>
                      t
                    </text>
                    <text x={54} y={84} fontSize={12} fill={C.muted}>
                      v
                    </text>
                    {beat >= 2 && (
                      <g>
                        <rect x={70} y={196} width={320} height={60} fill={`${C.curve}1e`} />
                        <polygon points="70,196 390,94 390,196" fill={`${C.tangent}2b`} />
                      </g>
                    )}
                    <line x1={70} x2={390} y1={196} y2={196} stroke={C.curve} strokeWidth={beat === 0 ? 3 : 1.6} strokeDasharray={beat === 0 ? undefined : "5 5"} strokeLinecap="round" />
                    <text x={396} y={200} fontSize={11.5} fontWeight={700} fill={C.curve}>
                      MRU
                    </text>
                    {beat >= 1 && (
                      <g>
                        <line x1={70} x2={390} y1={196} y2={94} stroke={C.derivative} strokeWidth={3} strokeLinecap="round" />
                        <text x={396} y={98} fontSize={11.5} fontWeight={700} fill={C.derivative}>
                          MRUA
                        </text>
                        <text x={58} y={200} textAnchor="end" fontSize={12} fontWeight={600} fill={C.ink}>
                          {hsub("v₀")}
                        </text>
                        <rect x={170} y={96} width={118} height={22} rx={7} fill={`${C.derivative}18`} stroke={`${C.derivative}66`} />
                        <text x={229} y={111} textAnchor="middle" fontSize={11} fontWeight={700} fill={C.derivative}>
                          pendiente = a
                        </text>
                      </g>
                    )}
                    {beat >= 2 && (
                      <g>
                        <text x={230} y={232} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.curve}>
                          {hsub("v₀·t")}
                        </text>
                        <text x={324} y={168} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.tangent}>
                          ½·a·t²
                        </text>
                        <rect x={150} y={262} width={174} height={22} rx={7} fill={`${C.tangent}1e`} stroke={`${C.tangent}66`} />
                        <text x={237} y={277} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.tangent}>
                          área total = Δx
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
              <PageHeading eyebrow="Explicar; v = 0 y x₁ = x₂">Frenadas y encuentros</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Al frenar, la parábola x–t se aplana hasta su vértice: ahí v = 0 y el coche se para.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Sin tiempo de por medio, la distancia de frenado sale de v² = v₀² + 2·a·Δx.</p>
                    <Formula tex="\Delta x = \dfrac{v_0^2}{2|a|}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Dos móviles se encuentran donde se cortan sus gráficas x–t.</p>
                    <Note tone="blue">Origen y sentido positivo primero; luego el signo de cada dato.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Gráfica posición-tiempo de una frenada y de un encuentro">
                    <rect x={14} y={14} width={452} height={292} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                    <rect x={28} y={24} width={224} height={24} rx={8} fill="#efe6d2" stroke="#c8b896" />
                    <text x={140} y={40} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      Gráficas x–t: frenada y cruce
                    </text>
                    <CocheCurvaSketch x={428} y={42} w={48} />
                    <rect x={28} y={56} width={424} height={236} rx={12} fill="#fffef7" stroke="#ddd0b8" />
                    {[150, 240, 330].map((gx) => (
                      <line key={gx} x1={gx} x2={gx} y1={74} y2={256} stroke="#efe8d8" />
                    ))}
                    {[120, 188].map((gy) => (
                      <line key={gy} x1={70} x2={420} y1={gy} y2={gy} stroke="#efe8d8" />
                    ))}
                    <line x1={70} x2={420} y1={256} y2={256} stroke={C.ink} strokeWidth={1.6} />
                    <line x1={70} x2={70} y1={256} y2={74} stroke={C.ink} strokeWidth={1.6} />
                    <text x={418} y={276} textAnchor="end" fontSize={12} fill={C.muted}>
                      t
                    </text>
                    <text x={54} y={84} fontSize={12} fill={C.muted}>
                      x
                    </text>
                    <path d="M70,256 Q165,98 260,98 L410,98" fill="none" stroke={C.curve} strokeWidth={3} strokeLinecap="round" />
                    {beat < 2 && (
                      <g>
                        <circle cx={260} cy={98} r={6} fill={C.derivative} />
                        <rect x={198} y={66} width={124} height={22} rx={7} fill={`${C.derivative}1e`} stroke={`${C.derivative}66`} />
                        <text x={260} y={81} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.derivative}>
                          se para: v = 0
                        </text>
                      </g>
                    )}
                    {beat === 1 && (
                      <g>
                        <line x1={78} x2={78} y1={256} y2={98} stroke={C.tangent} strokeWidth={2.4} />
                        <line x1={73} x2={83} y1={98} y2={98} stroke={C.tangent} strokeWidth={2} />
                        <rect x={88} y={162} width={132} height={22} rx={7} fill={`${C.tangent}1e`} stroke={`${C.tangent}66`} />
                        <text x={154} y={177} textAnchor="middle" fontSize={11} fontWeight={700} fill={C.tangent}>
                          distancia de frenado
                        </text>
                      </g>
                    )}
                    {beat >= 2 && (
                      <g>
                        <line x1={70} x2={410} y1={78} y2={212} stroke={C.derivative} strokeWidth={3} strokeLinecap="round" />
                        <circle cx={190} cy={125} r={6.5} fill={C.tangent} stroke="#fffef7" strokeWidth={1.5} />
                        <rect x={108} y={142} width={144} height={24} rx={7} fill={`${C.tangent}1e`} stroke={`${C.tangent}66`} />
                        <text x={180} y={158} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.tangent}>
                          {hsub("encuentro (x₁ = x₂)")}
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
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Alcanza al coche en la salida</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un coche pasa a 20 m/s junto a una moto parada, que arranca en ese instante. Elige su aceleración para que lo alcance justo en la salida de la autovía, a 400 m.</p>
                <p className="nb-caption">Arrastra el punto de la escala de aceleración. La recta es el coche y la parábola, la moto.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: aceleración de la moto para alcanzar al coche a 400 metros">
                  <rect x={14} y={8} width={452} height={256} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                  <rect x={24} y={14} width={286} height={22} rx={8} fill="#efe6d2" stroke="#c8b896" />
                  <text x={167} y={29} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.ink}>
                    {`a = ${num(state.a, 1)} m/s² · alcance x ${plainRelation(xc, 0)} m (${num(tc, 1)} s)`}
                  </text>
                  <MotoArranqueSketch x={430} y={34} w={44} />
                  <rect x={24} y={44} width={432} height={212} rx={11} fill="#fffef7" stroke="#ddd0b8" />
                  {[10, 20, 30].map((t) => (
                    <g key={t}>
                      <line x1={TX(t)} x2={TX(t)} y1={60} y2={240} stroke="#efe8d8" />
                      <text x={TX(t)} y={253} textAnchor="middle" fontSize={10.5} fill={C.muted}>
                        {t}
                      </text>
                    </g>
                  ))}
                  {[200, 400, 600].map((xx) => (
                    <g key={xx}>
                      <line x1={76} x2={434} y1={XY(xx)} y2={XY(xx)} stroke={xx === EXIT ? C.ink : "#efe8d8"} strokeDasharray={xx === EXIT ? "4 4" : undefined} />
                      <text x={68} y={XY(xx) + 3.5} textAnchor="end" fontSize={10.5} fontWeight={xx === EXIT ? 700 : 400} fill={xx === EXIT ? C.ink : C.muted}>
                        {xx}
                      </text>
                    </g>
                  ))}
                  <line x1={76} x2={434} y1={240} y2={240} stroke={C.ink} strokeWidth={1.5} />
                  <line x1={76} x2={76} y1={240} y2={58} stroke={C.ink} strokeWidth={1.5} />
                  <text x={442} y={253} textAnchor="end" fontSize={11} fill={C.muted}>
                    t (s)
                  </text>
                  <text x={68} y={56} textAnchor="end" fontSize={11} fill={C.muted}>
                    x (m)
                  </text>
                  <rect x={378} y={XY(EXIT) - 18} width={54} height={15} rx={5} fill="#faf6ec" stroke="#c8b896" />
                  <text x={405} y={XY(EXIT) - 7} textAnchor="middle" fontSize={10} fontWeight={700} fill={C.ink}>
                    salida
                  </text>
                  <line x1={TX(0)} y1={XY(0)} x2={TX(30)} y2={XY(600)} stroke={C.curve} strokeWidth={2.5} strokeLinecap="round" />
                  <text x={TX(29)} y={XY(580) - 8} textAnchor="end" fontSize={11.5} fontWeight={700} fill={C.curve}>
                    coche (20 m/s)
                  </text>
                  <path d={parabola(state.a)} fill="none" stroke={solved ? C.tangent : C.derivative} strokeWidth={2.8} strokeLinecap="round" />
                  {inside && (
                    <g>
                      <line x1={TX(tc)} x2={TX(tc)} y1={XY(xc)} y2={240} stroke={solved ? C.tangent : C.point} strokeDasharray="3 3" strokeWidth={1.2} />
                      <circle cx={TX(tc)} cy={XY(xc)} r={6.5} fill={solved ? C.tangent : C.point} stroke="#fffef7" strokeWidth={1.6} />
                    </g>
                  )}
                  <Scale x0={180} y={294} width={180} min={A_MIN} max={A_MAX} step={A_STEP} value={state.a} label="aceleración moto" unit="m/s²" color={C.point} onChange={(v) => setState((s) => { const a = Math.round(v * 2) / 2; return s.a === a ? s : { a, checked: false }; })} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

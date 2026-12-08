"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { plainRelation } from "../format";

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
const TX = (t: number) => 70 + t * 12;
const XY = (x: number) => 250 - x * 0.2625;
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
    <Notebook lessonId="fq1b-37" title="MRU y MRUA" level="Física y Química · 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · pendiente y área">Las gráficas v–t</PageHeading>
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
                    <line x1={60} x2={440} y1={260} y2={260} stroke={C.muted} />
                    <line x1={60} x2={60} y1={260} y2={40} stroke={C.muted} />
                    <text x={436} y={280} textAnchor="end" fontSize={12} fill={C.muted}>
                      t
                    </text>
                    <text x={44} y={50} fontSize={12} fill={C.muted}>
                      v
                    </text>
                    {beat >= 2 && <polygon points="60,260 60,200 400,80 400,260" fill={`${C.tangent}33`} />}
                    <line x1={60} x2={400} y1={200} y2={200} stroke={C.curve} strokeWidth={beat === 0 ? 3 : 1.5} strokeDasharray={beat === 0 ? undefined : "5 5"} />
                    <text x={404} y={204} fontSize={12} fill={C.curve}>
                      MRU
                    </text>
                    {beat >= 1 && <line x1={60} x2={400} y1={200} y2={80} stroke={C.derivative} strokeWidth={3} />}
                    {beat >= 1 && (
                      <text x={404} y={84} fontSize={12} fill={C.derivative}>
                        MRUA
                      </text>
                    )}
                    {beat >= 1 && (
                      <text x={54} y={204} textAnchor="end" fontSize={12} fill={C.ink}>
                        v₀
                      </text>
                    )}
                    {beat >= 2 && (
                      <text x={230} y={230} textAnchor="middle" fontSize={14} fill={C.tangent}>
                        área = Δx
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
              <PageHeading eyebrow="Explicar · v = 0 y x₁ = x₂">Frenadas y encuentros</PageHeading>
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
                    <line x1={60} x2={440} y1={260} y2={260} stroke={C.muted} />
                    <line x1={60} x2={60} y1={260} y2={40} stroke={C.muted} />
                    <text x={436} y={280} textAnchor="end" fontSize={12} fill={C.muted}>
                      t
                    </text>
                    <text x={44} y={50} fontSize={12} fill={C.muted}>
                      x
                    </text>
                    <path d="M60,260 Q160,80 260,80 L420,80" fill="none" stroke={C.curve} strokeWidth={3} />
                    {beat < 2 && <circle cx={260} cy={80} r={6} fill={C.derivative} />}
                    {beat < 2 && (
                      <text x={260} y={68} textAnchor="middle" fontSize={12} fill={C.derivative}>
                        se para: v = 0
                      </text>
                    )}
                    {beat === 1 && (
                      <g>
                        <line x1={66} x2={66} y1={260} y2={80} stroke={C.tangent} strokeWidth={2} />
                        <text x={74} y={170} fontSize={12} fill={C.tangent}>
                          distancia de frenado
                        </text>
                      </g>
                    )}
                    {beat >= 2 && <line x1={60} x2={420} y1={60} y2={200} stroke={C.derivative} strokeWidth={3} />}
                    {beat >= 2 && <circle cx={182} cy={107} r={6} fill={C.tangent} />}
                    {beat >= 2 && (
                      <text x={164} y={138} textAnchor="end" fontSize={12} fill={C.tangent}>
                        encuentro
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Alcanza al coche en la salida</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un coche pasa a 20 m/s junto a una moto parada, que arranca en ese instante. Elige su aceleración para que lo alcance justo en la salida de la autovía, a 400 m.</p>
                <p className="nb-caption">Arrastra el punto de la escala de aceleración. La recta es el coche y la parábola, la moto.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: aceleración de la moto para alcanzar al coche a 400 metros">
                  <line x1={70} x2={440} y1={250} y2={250} stroke={C.muted} />
                  <line x1={70} x2={70} y1={250} y2={34} stroke={C.muted} />
                  <text x={440} y={282} textAnchor="end" fontSize={12} fill={C.muted}>
                    t (s)
                  </text>
                  <text x={62} y={36} textAnchor="end" fontSize={12} fill={C.muted}>
                    x (m)
                  </text>
                  {[10, 20, 30].map((t) => (
                    <text key={t} x={TX(t)} y={266} textAnchor="middle" fontSize={11} fill={C.muted}>
                      {t}
                    </text>
                  ))}
                  <line x1={70} x2={440} y1={XY(EXIT)} y2={XY(EXIT)} stroke={C.ink} strokeDasharray="3 4" />
                  <text x={62} y={XY(EXIT) + 4} textAnchor="end" fontSize={11} fill={C.ink}>
                    400
                  </text>
                  <text x={438} y={XY(EXIT) - 6} textAnchor="end" fontSize={11} fill={C.ink}>
                    salida
                  </text>
                  <line x1={TX(0)} y1={XY(0)} x2={TX(30)} y2={XY(600)} stroke={C.curve} strokeWidth={2.5} />
                  <path d={parabola(state.a)} fill="none" stroke={solved ? C.tangent : C.derivative} strokeWidth={2.5} />
                  {inside && <circle cx={TX(tc)} cy={XY(xc)} r={6} fill={solved ? C.tangent : C.point} />}
                  <text x={TX(30)} y={XY(600) - 8} textAnchor="end" fontSize={12} fill={C.curve}>
                    coche
                  </text>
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

"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";

/** Física y Química 3.º ESO · 04 La reacción química · 3. Velocidad de reacción. */

/** Modelo sencillo: la reacción tarda 12 min a 20 °C y va el doble de rápido cada 10 °C más. */
export const BASE = { t: 12, T: 20 };
export const TARGET_MIN = 3;

type State = { T: number; checked: boolean };
const INITIAL: State = { T: 20, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.T === "number" && Number.isInteger(s.T / 10) && s.T >= 0 && s.T <= 60;
  return { T: ok ? (s.T as number) : 20, checked: s.checked === true };
};

/** Factor de velocidad respecto de 20 °C y tiempo de reacción (min) a la temperatura T. */
export const speedFactor = (T: number) => 2 ** ((T - BASE.T) / 10);
export const reactionTime = (T: number) => BASE.t / speedFactor(T);

export function checkTemperature(T: number) {
  const t = reactionTime(T);
  if (t === TARGET_MIN) return { ok: true, message: "Conseguido: de 20 °C a 40 °C hay dos saltos de 10 °C. La velocidad se multiplica por 2 · 2 = 4 y el tiempo pasa de 12 a 3 min." };
  return { ok: false, message: `A ${T} °C la reacción va ${num(speedFactor(T))} veces más rápida que a 20 °C y tarda ${num(t)} min; tiene que tardar 3 min. ${t > TARGET_MIN ? "Calienta más." : "Te has pasado: enfría."}` };
}

/** Partículas con flechas de velocidad de largo proporcional a `speed`. */
function Particles({ x, y, speed, color }: { x: number; y: number; speed: number; color: string }) {
  const pts = [
    [0, 0, 0.3],
    [60, 30, 2.2],
    [20, 70, 4.1],
    [80, 90, 1.2],
    [-10, 110, 5.3],
  ];
  return (
    <g>
      {pts.map(([dx, dy, a], i) => (
        <g key={i}>
          <circle cx={x + dx} cy={y + dy} r={8} fill={`${color}55`} stroke={color} />
          <Arrow x1={x + dx} y1={y + dy} x2={x + dx + Math.cos(a) * speed} y2={y + dy + Math.sin(a) * speed} color={color} width={2} />
        </g>
      ))}
    </g>
  );
}

export default function L18Velocidad() {
  const [state, setState] = useNotebookState("fq3-18", INITIAL, validate);
  const result = state.checked ? checkTemperature(state.T) : null;
  const solved = result?.ok === true;
  const t = reactionTime(state.T);

  const pages: NotebookPage[] = [
    {
      title: "Choques entre partículas",
      beats: 2,
      tutor: {
        say: ["Para reaccionar, las partículas tienen que chocar con energía suficiente y con la orientación adecuada."],
        doubts: [{ id: "velocidad", label: "¿Qué es la velocidad de reacción?", message: "Cuánto reactivo se gasta, o cuánto producto se forma, por unidad de tiempo." }],
      },
    },
    {
      title: "Factores que aceleran",
      beats: 3,
      tutor: {
        say: ["Todo lo que aumenta los choques eficaces acelera la reacción."],
        doubts: [{ id: "nevera", label: "¿Por eso se usa la nevera?", message: "Sí: a baja temperatura las reacciones que estropean los alimentos van mucho más despacio." }],
      },
    },
    {
      title: "Acelera la reacción",
      done: solved,
      tutor: {
        say: ["A 20 °C la reacción tarda 12 min. Calienta hasta que tarde solo 3 min."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "En este modelo, cada 10 °C más la reacción va el doble de rápido: tarda la mitad." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-18" title="Velocidad de reacción" level="Física y Química · 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · teoría de colisiones">Choques entre partículas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Hay reacciones muy rápidas, como una explosión, y otras muy lentas, como la oxidación de un clavo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Solo los choques con energía suficiente rompen enlaces: son los <strong>choques eficaces</strong>. Cuantos más haya por segundo, más rápida es la reacción.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dos partículas que chocan">
                    <circle cx={150} cy={150} r={26} fill={`${C.curve}44`} stroke={C.curve} />
                    <circle cx={330} cy={150} r={26} fill={`${C.derivative}44`} stroke={C.derivative} />
                    <Arrow x1={180} y1={150} x2={230} y2={150} color={C.curve} />
                    <Arrow x1={300} y1={150} x2={250} y2={150} color={C.derivative} />
                    {beat >= 1 && (
                      <text x={240} y={230} textAnchor="middle" fontSize={15} fill={C.tangent}>
                        choque con energía suficiente → reacción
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
              <PageHeading eyebrow="Explicar · más choques eficaces">Factores que aceleran</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Temperatura</strong>: las partículas se mueven más deprisa y chocan con más energía.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Concentración</strong> y <strong>superficie de contacto</strong>: más partículas expuestas, más choques. El polvo reacciona antes que el trozo.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p><strong>Catalizador</strong>: acelera la reacción sin gastarse. Las enzimas son catalizadores biológicos.</p>
                    <Formula tex="\text{velocidad} \times 2 \ \text{cada}\ 10\ ^\circ\text{C (modelo sencillo)}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Temperatura, superficie de contacto y catalizador">
                    <Particles x={50} y={40} speed={14} color={C.curve} />
                    <Particles x={170} y={40} speed={34} color={C.derivative} />
                    <text x={80} y={190} textAnchor="middle" fontSize={12} fill={C.curve}>
                      frío
                    </text>
                    <text x={200} y={190} textAnchor="middle" fontSize={12} fill={C.derivative}>
                      caliente
                    </text>
                    {beat >= 1 && (
                      <g>
                        <rect x={300} y={50} width={50} height={50} fill={`${C.secant}55`} stroke={C.secant} />
                        {Array.from({ length: 9 }, (_, i) => (
                          <rect key={i} x={380 + (i % 3) * 22} y={50 + Math.floor(i / 3) * 22} width={14} height={14} fill={`${C.secant}55`} stroke={C.secant} />
                        ))}
                        <text x={325} y={125} textAnchor="middle" fontSize={12} fill={C.ink}>
                          trozo
                        </text>
                        <text x={405} y={125} textAnchor="middle" fontSize={12} fill={C.ink}>
                          polvo
                        </text>
                      </g>
                    )}
                    {beat >= 2 && (
                      <g>
                        <path d="M260,280 C300,280 320,190 350,190 C380,190 400,290 450,290" fill="none" stroke={C.muted} strokeWidth={2} />
                        <path d="M260,280 C300,280 320,240 350,240 C380,240 400,290 450,290" fill="none" stroke={C.tangent} strokeWidth={2.4} />
                        <text x={350} y={182} textAnchor="middle" fontSize={12} fill={C.muted}>
                          sin catalizador
                        </text>
                        <text x={350} y={232} textAnchor="middle" fontSize={12} fill={C.tangent}>
                          con catalizador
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
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Acelera la reacción</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">A 20 °C una reacción tarda 12 min. Si la velocidad se duplica cada 10 °C, ¿a qué temperatura tarda 3 min?</p>
                <p className="nb-caption">Arrastra el punto de la escala de temperatura. Las flechas de las partículas crecen con su velocidad.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: temperatura para que la reacción tarde 3 minutos">
                  <rect x={30} y={20} width={200} height={190} rx={10} fill="#fffef7" stroke={C.ink} />
                  <Particles x={80} y={45} speed={Math.min(60, 10 * speedFactor(state.T))} color={state.T >= 40 ? C.derivative : C.curve} />
                  <text x={350} y={60} textAnchor="middle" fontSize={14} fill={C.muted}>
                    tiempo de reacción
                  </text>
                  <rect x={260} y={80} width={180} height={22} rx={4} fill="none" stroke={C.muted} />
                  <rect x={260} y={80} width={Math.min(180, (t / 24) * 180)} height={22} rx={4} fill={solved ? `${C.tangent}88` : `${C.secant}88`} />
                  <line x1={260 + (TARGET_MIN / 24) * 180} x2={260 + (TARGET_MIN / 24) * 180} y1={74} y2={108} stroke={C.tangent} strokeDasharray="3 3" />
                  <text x={350} y={135} textAnchor="middle" fontSize={20} fill={solved ? C.tangent : C.ink}>
                    {`${num(t)} min`}
                  </text>
                  <text x={350} y={165} textAnchor="middle" fontSize={13} fill={C.muted}>
                    {`× ${num(speedFactor(state.T))} de velocidad`}
                  </text>
                  <Scale x0={110} y={270} width={240} min={0} max={60} step={10} value={state.T} label="T" unit="°C" color={C.derivative} onChange={(T) => setState((s) => (s.T === T ? s : { T, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

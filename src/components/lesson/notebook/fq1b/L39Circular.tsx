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
import { CronometroCinematicaSketch, MuelaDiscoSketch } from "./tema9-sketches";

/** Física y Química 1.º Bachillerato · 09 Cinemática · 4. Movimiento circular. */

/** Reto: una muela gira a 20 rad/s y tiene que pararse tras girar 100 rad. ω₀² = 2·α·φ → α = 2 rad/s². */
export const W0 = 20;
export const STOP_ANGLE = 100;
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

export const stopTime = (alpha: number) => W0 / alpha;
export const stopAngle = (alpha: number) => (W0 * W0) / (2 * alpha);

export function checkGrinder(alpha: number) {
  const phi = stopAngle(alpha);
  if (phi === STOP_ANGLE) return { ok: true, message: "Conseguido: con α = 2 rad/s² la muela se para en 10 s tras girar 100 rad, casi 16 vueltas. Es el área del triángulo de la gráfica ω–t." };
  return { ok: false, message: `Con α = ${num(alpha, 1)} rad/s² se para en ${num(stopTime(alpha), 1)} s y gira φ ${plainRelation(phi, 1)} rad. ${phi > STOP_ANGLE ? "Gira demasiado: frena más." : "Se para antes: frena menos."}` };
}

/** Ejes ω–t del reto: t de 0 a 40 s, ω de 0 a 20 rad/s. */
const TX = (t: number) => 76 + t * 8.6;
const WY = (w: number) => 236 - w * 7.6;

export default function L39Circular() {
  const [state, setState] = useNotebookState("fq1b-39", INITIAL, validate);
  const result = state.checked ? checkGrinder(state.a) : null;
  const solved = result?.ok === true;
  const ts = stopTime(state.a);
  const phi = stopAngle(state.a);

  const pages: NotebookPage[] = [
    {
      title: "Magnitudes angulares",
      beats: 3,
      tutor: {
        say: ["En un giro, todos los puntos de un sólido barren el mismo ángulo. Lo que cambia con la distancia al eje es el camino recorrido."],
        doubts: [{ id: "rad", label: "¿Por qué radianes y no grados?", message: "Porque con radianes el arco es simplemente s = φ·R, sin factores de conversión. Una vuelta son 2π rad." }],
      },
    },
    {
      title: "MCU y MCUA",
      beats: 3,
      tutor: {
        say: ["Si la velocidad angular es constante, solo hay aceleración normal. Si cambia, aparece también la tangencial."],
        doubts: [{ id: "analogia", label: "¿Se parece al MRUA?", message: "Las ecuaciones son las mismas cambiando x por φ, v por ω y a por α: ω = ω₀ + α·t, ω² = ω₀² + 2·α·Δφ." }],
      },
    },
    {
      title: "Para la muela",
      done: solved,
      tutor: {
        say: ["Ajusta la deceleración angular para que la muela se pare justo después de girar 100 rad."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "El ángulo girado es el área bajo la gráfica ω–t: un triángulo de altura 20 rad/s." }],
      },
    },
  ];

  const r1 = 58;
  const r2 = 114;

  return (
    <Notebook lessonId="fq1b-39" title="Movimiento circular" level="Física y Química; 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; ángulo, arco y radio">Magnitudes angulares</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La posición angular φ se mide en radianes y la velocidad angular ω = Δφ/Δt, en rad/s.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El arco recorrido es s = φ·R: a doble distancia del eje, doble camino.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Por eso la rapidez lineal crece con el radio, aunque ω sea la misma.</p>
                    <Formula tex="v = \omega R \qquad \omega = \dfrac{2\pi}{T}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Disco con dos puntos a distinta distancia del eje">
                    <rect x={14} y={14} width={452} height={292} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                    <rect x={28} y={24} width={224} height={24} rx={8} fill="#efe6d2" stroke="#c8b896" />
                    <text x={140} y={40} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      Misma ω, distinto arco y v
                    </text>
                    <CronometroCinematicaSketch x={432} y={42} w={42} />
                    <rect x={28} y={56} width={424} height={236} rx={12} fill="#fffef7" stroke="#ddd0b8" />
                    <circle cx={210} cy={180} r={r2} fill="#faf6ec" stroke={C.ink} strokeWidth={1.6} />
                    <path
                      d={`M210,180 L${210 + r2},180 A${r2},${r2} 0 0 0 ${210 + r2 * Math.SQRT1_2},${180 - r2 * Math.SQRT1_2} Z`}
                      fill={`${C.point}18`}
                    />
                    <circle cx={210} cy={180} r={4.5} fill={C.ink} />
                    <line x1={210} y1={180} x2={210 + r2} y2={180} stroke={C.muted} strokeWidth={1.4} />
                    <line x1={210} y1={180} x2={210 + r2 * Math.SQRT1_2} y2={180 - r2 * Math.SQRT1_2} stroke={C.muted} strokeWidth={1.4} />
                    <path d={`M238,180 A28,28 0 0 0 ${210 + 28 * Math.SQRT1_2},${180 - 28 * Math.SQRT1_2}`} fill="none" stroke={C.point} strokeWidth={2.2} />
                    <text x={246} y={168} fontSize={13} fontWeight={700} fill={C.point}>
                      φ
                    </text>
                    {beat >= 1 && (
                      <path
                        d={`M${210 + r1},180 A${r1},${r1} 0 0 0 ${210 + r1 * Math.SQRT1_2},${180 - r1 * Math.SQRT1_2}`}
                        fill="none"
                        stroke={C.curve}
                        strokeWidth={3.2}
                        strokeLinecap="round"
                      />
                    )}
                    {beat >= 1 && (
                      <path
                        d={`M${210 + r2},180 A${r2},${r2} 0 0 0 ${210 + r2 * Math.SQRT1_2},${180 - r2 * Math.SQRT1_2}`}
                        fill="none"
                        stroke={C.derivative}
                        strokeWidth={3.2}
                        strokeLinecap="round"
                      />
                    )}
                    {beat >= 2 && (
                      <Arrow
                        x1={210 + r1 * Math.SQRT1_2}
                        y1={180 - r1 * Math.SQRT1_2}
                        x2={210 + r1 * Math.SQRT1_2 - 26}
                        y2={180 - r1 * Math.SQRT1_2 - 26}
                        color={C.curve}
                        label="v"
                        width={2.2}
                      />
                    )}
                    {beat >= 2 && (
                      <Arrow
                        x1={210 + r2 * Math.SQRT1_2}
                        y1={180 - r2 * Math.SQRT1_2}
                        x2={210 + r2 * Math.SQRT1_2 - 52}
                        y2={180 - r2 * Math.SQRT1_2 - 52}
                        color={C.derivative}
                        label="2v"
                        width={2.2}
                      />
                    )}
                    <text x={210 + r1 - 10} y={196} fontSize={11.5} fontWeight={700} fill={C.curve}>
                      R
                    </text>
                    <text x={210 + r2 - 12} y={196} fontSize={11.5} fontWeight={700} fill={C.derivative}>
                      2R
                    </text>
                    <rect x={346} y={70} width={96} height={42} rx={8} fill="#faf6ec" stroke="#d8ccb4" />
                    <text x={394} y={88} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.ink}>
                      s = φ · R
                    </text>
                    <text x={394} y={104} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.muted}>
                      v = ω · R
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; ω constante o variable">MCU y MCUA</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>MCU: ω constante. La única aceleración es la normal, hacia el centro.</p>
                    <Formula tex="a_n = \omega^2 R" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>MCUA: ω cambia a ritmo constante α. Aparece la aceleración tangencial aₜ = α·R.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>La aceleración total es la suma vectorial de las dos.</p>
                    <Note tone="blue">a = √(aₜ² + aₙ²)</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Aceleraciones normal, tangencial y total en un giro">
                    <rect x={14} y={14} width={452} height={292} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                    <rect x={28} y={24} width={220} height={24} rx={8} fill="#efe6d2" stroke="#c8b896" />
                    <text x={138} y={40} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      Aceleraciones en un giro
                    </text>
                    <MuelaDiscoSketch x={432} y={42} w={44} />
                    <rect x={28} y={56} width={424} height={204} rx={12} fill="#fffef7" stroke="#ddd0b8" />
                    <circle cx={216} cy={166} r={104} fill="none" stroke={C.muted} strokeDasharray="5 5" strokeWidth={1.6} />
                    <circle cx={216} cy={166} r={4} fill={C.ink} />
                    <text x={206} y={182} fontSize={11} fill={C.muted}>
                      eje
                    </text>
                    <circle cx={320} cy={166} r={7.5} fill={C.ink} />
                    <Arrow x1={320} y1={166} x2={236} y2={166} color={C.derivative} label="aₙ" />
                    {beat >= 1 && <Arrow x1={320} y1={166} x2={320} y2={106} color={C.tangent} label="aₜ" />}
                    {beat >= 2 && (
                      <g>
                        <line x1={236} y1={166} x2={236} y2={106} stroke={C.muted} strokeDasharray="3 3" />
                        <line x1={320} y1={106} x2={236} y2={106} stroke={C.muted} strokeDasharray="3 3" />
                        <Arrow x1={320} y1={166} x2={236} y2={106} color={C.point} label="a" />
                      </g>
                    )}
                    <rect x={28} y={266} width={424} height={30} rx={8} fill="#fffef7" stroke="#ddd0b8" />
                    <text x={240} y={285} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                      {hsub("aₙ = ω²·R (al centro) · aₜ = α·R (tangente) · a = √(aₜ² + aₙ²)")}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Para la muela</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una muela de afilar gira a 20 rad/s. Al cortar la corriente debe pararse después de girar 100 rad. Ajusta su deceleración angular.</p>
                <p className="nb-caption">Arrastra el punto de la escala. La gráfica ω–t baja hasta cero y el área sombreada es el ángulo girado.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: deceleración para que la muela se pare tras 100 radianes">
                  <rect x={14} y={8} width={452} height={256} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                  <rect x={24} y={14} width={166} height={22} rx={8} fill="#efe6d2" stroke="#c8b896" />
                  <text x={107} y={29} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.ink}>
                    Objetivo: φ = 100 rad
                  </text>
                  <rect x={198} y={14} width={196} height={22} rx={8} fill="#fffef7" stroke={solved ? C.tangent : "#d8ccb4"} />
                  <text x={296} y={29} textAnchor="middle" fontSize={11} fontWeight={700} fill={solved ? C.tangent : C.ink}>
                    {`vueltas ${plainRelation(phi / (2 * Math.PI), 1)} · t = ${num(ts, 1)} s`}
                  </text>
                  <MuelaDiscoSketch x={432} y={32} w={42} />
                  <rect x={24} y={44} width={432} height={210} rx={11} fill="#fffef7" stroke="#ddd0b8" />
                  {[10, 20, 30, 40].map((t) => (
                    <g key={t}>
                      <line x1={TX(t)} x2={TX(t)} y1={72} y2={236} stroke="#efe8d8" />
                      <text x={TX(t)} y={249} textAnchor="middle" fontSize={10.5} fill={C.muted}>
                        {t}
                      </text>
                    </g>
                  ))}
                  {[10, 20].map((w) => (
                    <g key={w}>
                      <line x1={76} x2={426} y1={WY(w)} y2={WY(w)} stroke="#efe8d8" />
                      <text x={68} y={WY(w) + 3.5} textAnchor="end" fontSize={10.5} fill={C.muted}>
                        {w}
                      </text>
                    </g>
                  ))}
                  <line x1={76} x2={426} y1={236} y2={236} stroke={C.ink} strokeWidth={1.5} />
                  <line x1={76} x2={76} y1={236} y2={68} stroke={C.ink} strokeWidth={1.5} />
                  <text x={436} y={249} textAnchor="end" fontSize={11} fill={C.muted}>
                    t (s)
                  </text>
                  <text x={68} y={64} textAnchor="end" fontSize={11} fill={C.muted}>
                    ω
                  </text>
                  <polygon points={`${TX(0)},${WY(0)} ${TX(0)},${WY(W0)} ${TX(ts)},${WY(0)}`} fill={`${solved ? C.tangent : C.derivative}33`} stroke={solved ? C.tangent : C.derivative} strokeWidth={2.5} strokeLinejoin="round" />
                  <circle cx={TX(ts)} cy={WY(0)} r={5.5} fill={solved ? C.tangent : C.point} stroke="#fffef7" strokeWidth={1.4} />
                  <rect x={Math.min(TX(ts) + 10, 314)} y={WY(5)} width={108} height={24} rx={7} fill="#faf6ec" stroke={solved ? C.tangent : "#d8ccb4"} />
                  <text x={Math.min(TX(ts) + 64, 368)} y={WY(5) + 16} textAnchor="middle" fontSize={12} fontWeight={700} fill={solved ? C.tangent : C.ink}>
                    {`φ ${plainRelation(phi, 1)} rad`}
                  </text>
                  <Scale x0={180} y={294} width={180} min={A_MIN} max={A_MAX} step={A_STEP} value={state.a} label="deceleración α" unit="rad/s²" color={C.point} onChange={(v) => setState((s) => { const a = Math.round(v * 2) / 2; return s.a === a ? s : { a, checked: false }; })} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

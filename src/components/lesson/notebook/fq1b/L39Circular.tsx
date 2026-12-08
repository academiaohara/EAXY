"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { plainRelation } from "../format";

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
const TX = (t: number) => 70 + t * 9;
const WY = (w: number) => 250 - w * 8;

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

  return (
    <Notebook lessonId="fq1b-39" title="Movimiento circular" level="Física y Química · 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · ángulo, arco y radio">Magnitudes angulares</PageHeading>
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
                    <circle cx={200} cy={170} r={130} fill="#fffef7" stroke={C.ink} strokeWidth={1.5} />
                    <circle cx={200} cy={170} r={4} fill={C.ink} />
                    <line x1={200} y1={170} x2={330} y2={170} stroke={C.muted} />
                    <line x1={200} y1={170} x2={200 + 130 * Math.cos(-Math.PI / 4)} y2={170 + 130 * Math.sin(-Math.PI / 4)} stroke={C.muted} />
                    <path d={`M230,170 A30,30 0 0 0 ${200 + 30 * Math.SQRT1_2},${170 - 30 * Math.SQRT1_2}`} fill="none" stroke={C.point} strokeWidth={2} />
                    <text x={238} y={156} fontSize={13} fill={C.point}>
                      φ
                    </text>
                    {beat >= 1 && <path d={`M265,170 A65,65 0 0 0 ${200 + 65 * Math.SQRT1_2},${170 - 65 * Math.SQRT1_2}`} fill="none" stroke={C.curve} strokeWidth={3} />}
                    {beat >= 1 && <path d={`M330,170 A130,130 0 0 0 ${200 + 130 * Math.SQRT1_2},${170 - 130 * Math.SQRT1_2}`} fill="none" stroke={C.derivative} strokeWidth={3} />}
                    {beat >= 2 && <Arrow x1={200 + 65 * Math.SQRT1_2} y1={170 - 65 * Math.SQRT1_2} x2={200 + 65 * Math.SQRT1_2 - 30} y2={170 - 65 * Math.SQRT1_2 - 30} color={C.curve} label="v" width={2} />}
                    {beat >= 2 && <Arrow x1={200 + 130 * Math.SQRT1_2} y1={170 - 130 * Math.SQRT1_2} x2={200 + 130 * Math.SQRT1_2 - 60} y2={170 - 130 * Math.SQRT1_2 - 60} color={C.derivative} label="2v" width={2} />}
                    <text x={240} y={190} fontSize={12} fill={C.curve}>
                      R
                    </text>
                    <text x={304} y={190} fontSize={12} fill={C.derivative}>
                      2R
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · ω constante o variable">MCU y MCUA</PageHeading>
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
                    <circle cx={200} cy={170} r={120} fill="none" stroke={C.muted} strokeDasharray="5 5" />
                    <circle cx={200} cy={170} r={4} fill={C.ink} />
                    <circle cx={320} cy={170} r={8} fill={C.ink} />
                    <Arrow x1={320} y1={170} x2={230} y2={170} color={C.derivative} label="aₙ" />
                    {beat >= 1 && <Arrow x1={320} y1={170} x2={320} y2={110} color={C.tangent} label="aₜ" />}
                    {beat >= 2 && <Arrow x1={320} y1={170} x2={230} y2={110} color={C.point} label="a" />}
                    {beat >= 2 && <line x1={230} y1={170} x2={230} y2={110} stroke={C.muted} strokeDasharray="3 3" />}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Para la muela</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una muela de afilar gira a 20 rad/s. Al cortar la corriente debe pararse después de girar 100 rad. Ajusta su deceleración angular.</p>
                <p className="nb-caption">Arrastra el punto de la escala. La gráfica ω–t baja hasta cero y el área sombreada es el ángulo girado.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: deceleración para que la muela se pare tras 100 radianes">
                  <line x1={70} x2={440} y1={250} y2={250} stroke={C.muted} />
                  <line x1={70} x2={70} y1={250} y2={70} stroke={C.muted} />
                  <text x={440} y={282} textAnchor="end" fontSize={12} fill={C.muted}>
                    t (s)
                  </text>
                  <text x={62} y={64} textAnchor="end" fontSize={12} fill={C.muted}>
                    ω
                  </text>
                  <text x={62} y={WY(W0) + 4} textAnchor="end" fontSize={11} fill={C.muted}>
                    20
                  </text>
                  {[10, 20, 30, 40].map((t) => (
                    <text key={t} x={TX(t)} y={266} textAnchor="middle" fontSize={11} fill={C.muted}>
                      {t}
                    </text>
                  ))}
                  <polygon points={`${TX(0)},${WY(0)} ${TX(0)},${WY(W0)} ${TX(ts)},${WY(0)}`} fill={`${solved ? C.tangent : C.derivative}33`} stroke={solved ? C.tangent : C.derivative} strokeWidth={2.5} />
                  <text x={Math.min(TX(ts) + 10, 350)} y={WY(2)} fontSize={13} fill={C.ink}>
                    {`φ ${plainRelation(phi, 1)} rad`}
                  </text>
                  <text x={440} y={60} textAnchor="end" fontSize={12} fill={C.ink}>
                    {`vueltas ${plainRelation(phi / (2 * Math.PI), 1)}`}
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

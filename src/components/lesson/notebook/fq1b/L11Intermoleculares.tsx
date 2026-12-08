"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";

/** Física y Química 1.º Bachillerato · 03 Enlace químico · 4. Fuerzas intermoleculares. */

/** Temperaturas de ebullición (K) de los hidruros del grupo 16, por periodo. */
export const HYDRIDES = [
  { period: 2, f: "H₂O", bp: 373 },
  { period: 3, f: "H₂S", bp: 213 },
  { period: 4, f: "H₂Se", bp: 232 },
  { period: 5, f: "H₂Te", bp: 271 },
];
/**
 * Reto: llevar el H₂O a donde le tocaría hervir sin enlaces de hidrógeno, prolongando la
 * tendencia de H₂Te, H₂Se y H₂S. Recta por Se y S: 213 − 19 = 194 K; se acepta de 185 a 215 K.
 */
export const RANGE = { lo: 185, hi: 215 };
export const T_MIN = 100;
export const T_MAX = 400;
export const T_STEP = 5;
export const REAL = 373;

type State = { t: number; checked: boolean };
const INITIAL: State = { t: REAL, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.t === "number" && Number.isInteger(s.t) && s.t % T_STEP === 0 && s.t >= T_MIN && s.t <= T_MAX;
  return { t: ok ? (s.t as number) : REAL, checked: s.checked === true };
};

export function checkTrend(t: number) {
  if (t >= RANGE.lo && t <= RANGE.hi) return { ok: true, message: `Conseguido: siguiendo la tendencia, el agua herviría hacia ${t} K, es decir, −${273 - t} °C. Hierve a 373 K: los enlaces de hidrógeno le suben la temperatura de ebullición en unos ${REAL - t} K.` };
  if (t > RANGE.hi) return { ok: false, message: `${t} K se sale de la tendencia: al subir de periodo, H₂Te → H₂Se → H₂S, la temperatura baja porque las moléculas son más pequeñas. Sigue bajando.` };
  return { ok: false, message: `${t} K baja demasiado: de H₂Se a H₂S solo cae 19 K. Prolonga esa recta un periodo más.` };
}

/** Gráfica: periodo 2…5 en x = 130…390; T de 100 a 400 K en y = 270…40. */
const PX = (p: number) => 130 + (p - 2) * (260 / 3);
const TY = (t: number) => 270 - ((t - 100) / 300) * 230;

const HALOGENS = [
  { f: "F₂", bp: 85 },
  { f: "Cl₂", bp: 239 },
  { f: "Br₂", bp: 332 },
  { f: "I₂", bp: 457 },
];

export default function L11Intermoleculares() {
  const [state, setState] = useNotebookState("fq1b-11", INITIAL, validate);
  const result = state.checked ? checkTrend(state.t) : null;
  const solved = result?.ok === true;
  const S = HYDRIDES[1];

  const pages: NotebookPage[] = [
    {
      title: "Tipos de fuerzas",
      beats: 3,
      tutor: {
        say: ["Las fuerzas intermoleculares actúan entre moléculas. Son mucho más débiles que un enlace, pero deciden si una sustancia es gas, líquido o sólido."],
        doubts: [{ id: "london", label: "¿Por qué hay fuerzas entre moléculas apolares?", message: "La nube de electrones se deforma un instante y crea un dipolo que induce otro en la vecina: fuerzas de London. Crecen con el tamaño de la molécula." }],
      },
    },
    {
      title: "Cómo ordenar sustancias",
      beats: 2,
      tutor: {
        say: ["Para comparar temperaturas de ebullición, mira primero si hay enlace de hidrógeno, luego la polaridad y por último el tamaño."],
        doubts: [{ id: "hielo", label: "¿Por qué flota el hielo?", message: "Los enlaces de hidrógeno ordenan las moléculas del hielo en una red abierta, con huecos: es menos denso que el agua líquida." }],
      },
    },
    {
      title: "Quita los enlaces de hidrógeno al agua",
      done: solved,
      tutor: {
        say: ["El agua hierve mucho más alto de lo que le toca en su grupo. Lleva su punto a donde estaría sin enlaces de hidrógeno, siguiendo la tendencia de los otros hidruros."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Fíjate en cuánto baja la temperatura de H₂Se a H₂S y repite esa bajada un periodo más." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq1b-11" title="Fuerzas intermoleculares" level="Física y Química · 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · London, dipolo y enlace de H">Tipos de fuerzas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>London</strong>: entre todas las moléculas, por dipolos instantáneos. Crecen con la masa y el tamaño.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Dipolo-dipolo</strong>: entre moléculas polares, el δ+ de una atrae al δ− de otra.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p><strong>Enlace de hidrógeno</strong>: un H unido a F, O o N atrae un par solitario de otro F, O o N. Es la más fuerte, de 10 a 40 kJ/mol.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fuerzas de London, dipolo-dipolo y enlace de hidrógeno">
                    {[
                      { y: 70, a: "Cl₂", b: "Cl₂", tag: "London" },
                      { y: 160, a: "δ+ H–Cl δ−", b: "δ+ H–Cl δ−", tag: "dipolo-dipolo" },
                      { y: 250, a: "H₂O", b: "H₂O", tag: "enlace de H (O–H ··· O)" },
                    ]
                      .filter((_, i) => i <= beat)
                      .map((row) => (
                        <g key={row.tag}>
                          <ellipse cx={150} cy={row.y} rx={66} ry={24} fill={`${C.curve}22`} stroke={C.curve} />
                          <ellipse cx={330} cy={row.y} rx={66} ry={24} fill={`${C.curve}22`} stroke={C.curve} />
                          <text x={150} y={row.y + 5} textAnchor="middle" fontSize={13} fill={C.ink}>
                            {row.a}
                          </text>
                          <text x={330} y={row.y + 5} textAnchor="middle" fontSize={13} fill={C.ink}>
                            {row.b}
                          </text>
                          <line x1={218} x2={262} y1={row.y} y2={row.y} stroke={C.derivative} strokeWidth={2} strokeDasharray="3 4" />
                          <text x={240} y={row.y - 30} textAnchor="middle" fontSize={11} fill={C.derivative}>
                            {row.tag}
                          </text>
                        </g>
                      ))}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · de las fuerzas a la ebullición">Cómo ordenar sustancias</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Primero: ¿hay enlace de hidrógeno? Después: ¿es polar? Si todas son apolares, manda el tamaño: F₂ &lt; Cl₂ &lt; Br₂ &lt; I₂.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>A 25 °C (298 K) el flúor y el cloro son gases, el bromo es líquido y el yodo, sólido.</p>
                    <Note tone="blue">Lo semejante disuelve a lo semejante: polar en polar, apolar en apolar.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Temperaturas de ebullición de los halógenos">
                    {HALOGENS.map((h, i) => {
                      const top = 270 - (h.bp / 480) * 230;
                      return (
                        <g key={h.f}>
                          <rect x={110 + i * 80} y={top} width={44} height={270 - top} fill={`${C.secant}55`} stroke={C.secant} />
                          <text x={132 + i * 80} y={290} textAnchor="middle" fontSize={14} fill={C.ink}>
                            {h.f}
                          </text>
                          <text x={132 + i * 80} y={top - 6} textAnchor="middle" fontSize={11} fill={C.muted}>
                            {`${h.bp} K`}
                          </text>
                        </g>
                      );
                    })}
                    {beat >= 1 && (
                      <g>
                        <line x1={90} x2={430} y1={270 - (298 / 480) * 230} y2={270 - (298 / 480) * 230} stroke={C.derivative} strokeDasharray="5 4" />
                        <text x={436} y={274 - (298 / 480) * 230} fontSize={11} fill={C.derivative}>
                          25 °C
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
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Quita los enlaces de hidrógeno al agua</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Los hidruros del grupo 16 hierven a menos temperatura cuanto más pequeños son, salvo el agua. ¿A qué temperatura herviría el agua sin enlaces de hidrógeno?</p>
                <p className="nb-caption">Arrastra el punto de la escala: el punto del agua baja por la gráfica. Prolonga la tendencia de los otros tres.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: temperatura de ebullición del agua sin enlaces de hidrógeno">
                  <line x1={110} x2={410} y1={TY(100)} y2={TY(100)} stroke={C.muted} />
                  <line x1={110} x2={110} y1={TY(100)} y2={TY(400)} stroke={C.muted} />
                  {[100, 200, 300, 400].map((t) => (
                    <text key={t} x={104} y={TY(t) + 4} textAnchor="end" fontSize={10} fill={C.muted}>
                      {`${t} K`}
                    </text>
                  ))}
                  {HYDRIDES.map((h) => (
                    <text key={h.f} x={PX(h.period)} y={TY(100) + 16} textAnchor="middle" fontSize={12} fill={C.ink}>
                      {h.f}
                    </text>
                  ))}
                  <polyline points={HYDRIDES.slice(1).map((h) => `${PX(h.period)},${TY(h.bp)}`).join(" ")} fill="none" stroke={C.curve} strokeWidth={2} />
                  {HYDRIDES.slice(1).map((h) => (
                    <circle key={h.f} cx={PX(h.period)} cy={TY(h.bp)} r={5} fill={C.curve} />
                  ))}
                  <circle cx={PX(2)} cy={TY(REAL)} r={6} fill="none" stroke={C.muted} strokeWidth={2} />
                  <text x={PX(2) + 12} y={TY(REAL) + 4} fontSize={11} fill={C.muted}>
                    real, 373 K
                  </text>
                  <line x1={PX(2)} y1={TY(state.t)} x2={PX(S.period)} y2={TY(S.bp)} stroke={solved ? C.tangent : C.derivative} strokeWidth={2} strokeDasharray="5 4" />
                  <circle cx={PX(2)} cy={TY(state.t)} r={6} fill={solved ? C.tangent : C.derivative} />
                  <Scale
                    x0={170}
                    y={306}
                    width={220}
                    min={T_MIN}
                    max={T_MAX}
                    step={T_STEP}
                    value={state.t}
                    label="H₂O sin enlace de H"
                    unit="K"
                    color={C.derivative}
                    onChange={(v) => setState((s) => (s.t === v ? s : { t: v, checked: false }))}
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

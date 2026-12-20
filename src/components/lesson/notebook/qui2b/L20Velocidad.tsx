"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";

/** Química 2.º Bachillerato · 5 Cinética química · 1. Velocidad de reacción y ecuación de velocidad. */

/** N₂ + 3 H₂ → 2 NH₃. El H₂ desaparece a 0,6 mol/(L·min). */
export const H2_RATE = 0.6;
/** Reto: velocidad de formación del NH₃ → 0,4 mol/(L·min); v = 0,2 mol/(L·min). */
export const TARGET = 0.4;

type State = { nh3: number; checked: boolean };
const INITIAL: State = { nh3: 0.1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.nh3 === "number" && s.nh3 >= 0.1 && s.nh3 <= 1 && Math.abs(Math.round(s.nh3 * 10) - s.nh3 * 10) < 1e-9;
  return { nh3: ok ? (s.nh3 as number) : 0.1, checked: s.checked === true };
};

export const reactionRateFromH2 = () => H2_RATE / 3;
export const reactionRateFromNH3 = (nh3: number) => nh3 / 2;

export function checkRates(nh3: number) {
  if (Math.abs(nh3 - TARGET) < 1e-9)
    return { ok: true, message: "Conseguido: el NH₃ se forma a 0,4 mol/(L·min). Dividiendo cada velocidad entre su coeficiente sale el mismo valor, v = 0,2 mol/(L·min): es la velocidad de la reacción, única aunque cada sustancia cambie a su ritmo." };
  return { ok: false, message: `Con ${num(nh3)} mol/(L·min), la velocidad que da el NH₃ es ${num(reactionRateFromNH3(nh3), 2)} y la del H₂ es 0,2: deben coincidir. Cada 3 H₂ que desaparecen se forman 2 NH₃.` };
}

/** Concentración de un reactivo que se consume (coordenada y en el dibujo). */
const conc = (x: number) => Math.round((50 + 180 * (1 - Math.exp(-(x - 60) / 90))) * 10) / 10;

export default function L20Velocidad() {
  const [state, setState] = useNotebookState("qui2b-20", INITIAL, validate);
  const result = state.checked ? checkRates(state.nh3) : null;
  const solved = result?.ok === true;
  const color = solved ? C.tangent : C.point;
  const vH2 = reactionRateFromH2();
  const vNH3 = reactionRateFromNH3(state.nh3);
  const W = 300;

  const pages: NotebookPage[] = [
    {
      title: "Qué tan deprisa",
      beats: 3,
      tutor: {
        say: ["La velocidad de reacción es cuánto cambia la concentración por unidad de tiempo."],
        doubts: [{ id: "signo", label: "¿Por qué el signo menos?", message: "La concentración de un reactivo baja, así que Δ[R] es negativa. El signo menos hace que la velocidad sea siempre positiva." }],
      },
    },
    {
      title: "La ecuación de velocidad",
      beats: 3,
      tutor: {
        say: ["La velocidad depende de las concentraciones de los reactivos, elevadas a unos exponentes que se miden."],
        doubts: [{ id: "coef", label: "¿Los órdenes son los coeficientes?", message: "No en general. Los órdenes se obtienen experimentalmente; solo coinciden con los coeficientes en una reacción elemental, que ocurre en un solo choque." }],
      },
    },
    {
      title: "Velocidades de cada sustancia",
      done: solved,
      tutor: {
        say: ["En N₂ + 3 H₂ → 2 NH₃, el H₂ desaparece a 0,6 mol/(L·min). Ajusta a qué velocidad se forma el NH₃."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Divide la velocidad de cada sustancia entre su coeficiente: debe salir lo mismo." }],
      },
    },
  ];

  return (
    <Notebook lessonId="qui2b-20" title="Velocidad de reacción" level="Química; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explorar; concentración y tiempo">Qué tan deprisa</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Mientras la reacción avanza, la concentración del reactivo baja: deprisa al principio y cada vez más despacio.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Velocidad media</strong>: la pendiente de la recta entre dos instantes.</p>
                    <Formula tex="v_m = -\dfrac{\Delta[\text{R}]}{\Delta t}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p><strong>Velocidad instantánea</strong>: la pendiente de la tangente en un instante. Se mide en mol/(L·s).</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Concentración de un reactivo frente al tiempo">
                    <line x1={60} y1={30} x2={60} y2={260} stroke={C.muted} />
                    <line x1={60} y1={260} x2={440} y2={260} stroke={C.muted} />
                    <text x={66} y={28} fontSize={10} fill={C.muted}>[R]</text>
                    <text x={440} y={278} textAnchor="end" fontSize={10} fill={C.muted}>t</text>
                    <path d={Array.from({ length: 39 }, (_, i) => `${i ? "L" : "M"}${60 + i * 10},${conc(60 + i * 10)}`).join(" ")} fill="none" stroke={C.point} strokeWidth={2.4} />
                    {beat >= 1 && (
                      <g>
                        <line x1={100} y1={conc(100)} x2={260} y2={conc(260)} stroke={C.secant} strokeWidth={2} />
                        <circle cx={100} cy={conc(100)} r={4} fill={C.secant} />
                        <circle cx={260} cy={conc(260)} r={4} fill={C.secant} />
                        <text x={180} y={(conc(100) + conc(260)) / 2 - 12} textAnchor="middle" fontSize={11} fill={C.secant}>media</text>
                      </g>
                    )}
                    {beat >= 2 && (
                      <g>
                        <line x1={110} y1={conc(180) - 70 * 0.52} x2={250} y2={conc(180) + 70 * 0.52} stroke={C.curve} strokeWidth={2} />
                        <circle cx={180} cy={conc(180)} r={4} fill={C.curve} />
                        <text x={150} y={conc(180) + 40} textAnchor="middle" fontSize={11} fill={C.curve}>instantánea</text>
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
              <PageHeading eyebrow="Demostrar; órdenes y constante">La ecuación de velocidad</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Para a A + b B → productos:</p>
                    <Formula tex="v = k\,[\text{A}]^{m}\,[\text{B}]^{n}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><em>m</em> y <em>n</em> son los <strong>órdenes parciales</strong>; su suma, el orden total. <em>k</em> es la constante de velocidad: depende de la temperatura, no de las concentraciones.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Las unidades de <em>k</em> cambian con el orden total: s⁻¹ si es 1; L·mol⁻¹·s⁻¹ si es 2.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Velocidad frente a concentración para órdenes cero, uno y dos">
                    <line x1={60} y1={30} x2={60} y2={260} stroke={C.muted} />
                    <line x1={60} y1={260} x2={440} y2={260} stroke={C.muted} />
                    <text x={66} y={28} fontSize={10} fill={C.muted}>v</text>
                    <text x={440} y={278} textAnchor="end" fontSize={10} fill={C.muted}>[A]</text>
                    {[0, 1, 2].map((m) =>
                      m === 0 || beat >= 1 ? (
                        <g key={m}>
                          <path d={Array.from({ length: 31 }, (_, i) => { const x = i / 30; return `${i ? "L" : "M"}${60 + x * 360},${(260 - 200 * (m === 0 ? 0.35 : x ** m)).toFixed(1)}`; }).join(" ")} fill="none" stroke={[C.muted, C.secant, C.curve][m]} strokeWidth={2.2} />
                          <text x={m === 1 ? 300 : 340} y={m === 0 ? 182 : m === 1 ? 112 : 182} textAnchor={m === 1 ? "end" : "start"} fontSize={11} fill={[C.muted, C.secant, C.curve][m]}>{`orden ${m}`}</text>
                        </g>
                      ) : null,
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Velocidades de cada sustancia</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">En la síntesis N₂ + 3 H₂ → 2 NH₃, el hidrógeno desaparece a 0,6 mol/(L·min). Ajusta a qué velocidad se forma el amoniaco.</p>
                <p className="nb-caption">Arrastra el punto de la escala. Debajo, cada velocidad dividida entre su coeficiente.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: velocidad de formación del amoniaco">
                  <text x={40} y={40} fontSize={12} fill={C.ink}>{hsub("H₂ desaparece")}</text>
                  <rect x={150} y={28} width={H2_RATE * W} height={18} fill={`${C.curve}99`} />
                  <text x={156 + H2_RATE * W} y={42} fontSize={11} fill={C.ink}>0,6</text>
                  <text x={40} y={80} fontSize={12} fill={C.ink}>{hsub("NH₃ se forma")}</text>
                  <rect x={150} y={68} width={state.nh3 * W} height={18} fill={`${color}99`} />
                  <line x1={40} y1={116} x2={450} y2={116} stroke={C.muted} strokeDasharray="3 4" />
                  <text x={40} y={150} fontSize={12} fill={C.ink}>{hsub("0,6 ÷ 3")}</text>
                  <rect x={150} y={138} width={vH2 * W * 2} height={18} fill={`${C.curve}66`} />
                  <text x={156 + vH2 * W * 2} y={152} fontSize={11} fill={C.ink}>{num(vH2, 2)}</text>
                  <text x={40} y={190} fontSize={12} fill={C.ink}>{`${num(state.nh3)} ÷ 2`}</text>
                  <rect x={150} y={178} width={vNH3 * W * 2} height={18} fill={`${color}66`} />
                  <text x={156 + vNH3 * W * 2} y={192} fontSize={11} fill={C.ink}>{num(vNH3, 2)}</text>
                  <text x={40} y={232} fontSize={11} fill={C.muted}>en mol/(L·min)</text>
                  <Scale x0={180} y={280} width={180} min={0.1} max={1} step={0.1} value={state.nh3} label="NH₃" unit="" color={C.point} onChange={(v) => { const r = Math.round(v * 10) / 10; setState((s) => (s.nh3 === r ? s : { nh3: r, checked: false })); }} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

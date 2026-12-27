"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { round6 } from "./gravedad";
import { curvePath } from "./ondas";

/** Física 2.º Bachillerato · 10 Física nuclear y de partículas · 3. Ley de desintegración. */

/** Carbono-14: T½ = 5730 años. Reto: una muestra conserva el 25 % → dos periodos, 11 460 años.
 *  La escala de edad avanza de medio periodo en medio periodo (2865 años). */
export const HALF_LIFE = 5730;
export const T_STEP = 2865;
export const T_MAX = 28650;
export const TARGET_FRACTION = 0.25;

type State = { t: number; checked: boolean };
const INITIAL: State = { t: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.t === "number" && Number.isInteger(s.t / T_STEP) && s.t >= 0 && s.t <= T_MAX;
  return { t: ok ? (s.t as number) : 0, checked: s.checked === true };
};

/** Fracción de núcleos que quedan al cabo de t años. */
export const remaining = (t: number) => round6(0.5 ** (t / HALF_LIFE));

const years = (t: number) => num(t, 0);

export function checkAge(t: number) {
  const f = remaining(t);
  if (f === TARGET_FRACTION)
    return { ok: true, message: "Conseguido: queda la cuarta parte, es decir, la mitad de la mitad. Han pasado dos periodos: 2 · 5730 = 11 460 años." };
  return { ok: false, message: `Con ${years(t)} años quedaría el ${num(f * 100, 1)} %: ${f > TARGET_FRACTION ? "la muestra es más antigua" : "la muestra es más joven"}.` };
}

/** Gráfica: t de 0 a 28 650 años en x 60…440; fracción de 0 a 1 en y 260…50. */
const toX = (t: number) => 60 + (t / T_MAX) * 380;
const toY = (f: number) => 260 - f * 210;

function Axes() {
  return (
    <g>
      <line x1={60} y1={260} x2={440} y2={260} stroke={C.muted} />
      <line x1={60} y1={40} x2={60} y2={260} stroke={C.muted} />
      {[1, 0.5, 0.25].map((f) => (
        <text key={f} x={52} y={toY(f) + 4} textAnchor="end" fontSize={10} fill={C.muted}>{`${num(f * 100, 0)} %`}</text>
      ))}
      {[1, 2, 3, 4, 5].map((k) => (
        <text key={k} x={toX(k * HALF_LIFE)} y={276} textAnchor="middle" fontSize={10} fill={C.muted}>{`${k}T`}</text>
      ))}
      <text x={440} y={252} textAnchor="end" fontSize={11} fill={C.muted}>t</text>
    </g>
  );
}

export default function L49Desintegracion() {
  const [state, setState] = useNotebookState("fis2b-49", INITIAL, validate);
  const result = state.checked ? checkAge(state.t) : null;
  const solved = result?.ok === true;
  const f = remaining(state.t);
  const color = solved ? C.tangent : C.point;

  const pages: NotebookPage[] = [
    {
      title: "La ley exponencial",
      beats: 3,
      tutor: {
        say: ["No se puede saber cuándo se desintegrará un núcleo concreto, pero con muchos la estadística es muy precisa."],
        doubts: [{ id: "lambda", label: "¿Qué es λ?", message: "La constante de desintegración: la probabilidad por unidad de tiempo de que un núcleo se desintegre. Se mide en s⁻¹." }],
      },
    },
    {
      title: "Datación con carbono-14",
      beats: 3,
      tutor: {
        say: ["Los seres vivos intercambian carbono con la atmósfera. Al morir dejan de hacerlo y su ¹⁴C empieza a disminuir."],
        doubts: [{ id: "limite", label: "¿Hasta qué edad sirve?", message: "Hasta unos 50 000 años. Después queda tan poco ¹⁴C que no se puede medir bien; para rocas se usan otros isótopos, como el uranio-238." }],
      },
    },
    {
      title: "La edad de la muestra",
      done: solved,
      tutor: {
        say: ["Un hueso conserva el 25 % del carbono-14 que tenía en vida. Ajusta su edad."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Cada periodo de semidesintegración, la cantidad se reduce a la mitad. ¿Cuántas mitades hacen falta para llegar al 25 %?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="fis2b-49" title="Ley de desintegración" level="Física; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; N = N₀·e^(−λt)">La ley exponencial</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El número de núcleos que quedan sin desintegrar baja de forma exponencial:</p>
                    <Formula tex="N = N_0\,e^{-\lambda t}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El <strong>periodo de semidesintegración</strong> T½ es el tiempo en que quedan la mitad:</p>
                    <Formula tex="T_{1/2} = \dfrac{\ln 2}{\lambda}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>La <strong>actividad</strong> es el número de desintegraciones por segundo, en becquerelios (Bq):</p>
                    <Formula tex="A = \lambda\,N = A_0\,e^{-\lambda t}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Curva exponencial que se reduce a la mitad cada periodo">
                    <Axes />
                    <path d={curvePath(remaining, 0, T_MAX, toX, toY)} fill="none" stroke={C.secant} strokeWidth={2.5} />
                    {beat >= 1 &&
                      [1, 2, 3].map((k) => (
                        <g key={k}>
                          <line x1={toX(k * HALF_LIFE)} y1={260} x2={toX(k * HALF_LIFE)} y2={toY(0.5 ** k)} stroke={C.curve} strokeDasharray="4 3" />
                          <line x1={60} y1={toY(0.5 ** k)} x2={toX(k * HALF_LIFE)} y2={toY(0.5 ** k)} stroke={C.curve} strokeDasharray="4 3" />
                        </g>
                      ))}
                    {beat >= 1 && <text x={toX(HALF_LIFE) + 6} y={toY(0.5) - 6} fontSize={11} fill={C.curve}>la mitad cada T½</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; T½ = 5730 años">Datación con carbono-14</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En la atmósfera, los rayos cósmicos forman ¹⁴C sin parar. Los seres vivos tienen la misma proporción de ¹⁴C que el aire.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Al morir dejan de incorporarlo y el ¹⁴C se desintegra con T½ = 5730 años.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Midiendo cuánto queda se calcula el tiempo transcurrido:</p>
                    <Formula tex="t = \dfrac{T_{1/2}}{\ln 2}\,\ln\dfrac{N_0}{N}" />
                    <Note tone="blue">Así se fecharon, por ejemplo, las pinturas de Altamira.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Átomos de carbono-14 que van desapareciendo tras la muerte">
                    {[0, 1, 2].map((k) => {
                      const show = k === 0 || beat >= k;
                      const left = 16 >> k;
                      return show ? (
                        <g key={k}>
                          <rect x={30 + k * 150} y={90} width={120} height={120} rx={10} fill="#fff" stroke={C.ink} />
                          {Array.from({ length: 16 }, (_, i) => (
                            <circle key={i} cx={52 + k * 150 + (i % 4) * 26} cy={112 + Math.floor(i / 4) * 26} r={8} fill={i < left ? C.secant : `${C.muted}44`} />
                          ))}
                          <text x={90 + k * 150} y={236} textAnchor="middle" fontSize={11} fill={C.ink}>{["al morir", "5730 años", "11 460 años"][k]}</text>
                        </g>
                      ) : null;
                    })}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">La edad de la muestra</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un hueso conserva el 25 % del carbono-14 que tenía en vida. Ajusta el tiempo transcurrido hasta que la curva marque lo que queda.</p>
                <p className="nb-caption">Arrastra el punto de la escala de edad.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: edad de una muestra con el 25 % del carbono-14">
                  <Axes />
                  <line x1={60} y1={toY(TARGET_FRACTION)} x2={440} y2={toY(TARGET_FRACTION)} stroke={C.ink} strokeDasharray="5 4" />
                  <text x={436} y={toY(TARGET_FRACTION) - 6} textAnchor="end" fontSize={11} fill={C.ink}>queda el 25 %</text>
                  <path d={curvePath(remaining, 0, T_MAX, toX, toY)} fill="none" stroke={C.muted} strokeWidth={2} />
                  <line x1={toX(state.t)} y1={260} x2={toX(state.t)} y2={toY(f)} stroke={color} strokeWidth={1.5} />
                  <circle cx={toX(state.t)} cy={toY(f)} r={7} fill={color} />
                  <text x={toX(state.t) + 10} y={toY(f) - 10} fontSize={12} fill={color}>{`${num(f * 100, 1)} %`}</text>
                  <Scale x0={170} y={304} width={190} min={0} max={T_MAX} step={T_STEP} value={state.t} label="edad" unit="años" color={C.point} onChange={(n) => setState((s) => (s.t === n ? s : { t: n, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

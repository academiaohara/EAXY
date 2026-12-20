"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";

/** Química 2.º Bachillerato · 4 Termodinámica química · 5. Energía libre de Gibbs y espontaneidad. */

/** CaCO₃(s) → CaO(s) + CO₂(g): ΔH° = +178,3 kJ; ΔS° = +160,6 J/K. */
export const DH = 178.3;
export const DS = 160.6;
export const gibbs = (t: number) => Math.round((DH - (t * DS) / 1000) * 10) / 10;
export const crossover = () => (DH * 1000) / DS;

/** Reto: la temperatura más baja (de 50 en 50 K) a la que el horno de cal descompone la caliza → 1150 K (T* ≈ 1110 K). */
export const TARGET = 1150;

type State = { t: number; checked: boolean };
const INITIAL: State = { t: 300, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.t === "number" && s.t >= 300 && s.t <= 1500 && s.t % 50 === 0;
  return { t: ok ? (s.t as number) : 300, checked: s.checked === true };
};

export function checkKiln(t: number) {
  const g = gibbs(t);
  if (g >= 0) return { ok: false, message: `A ${t} K, ΔG = +${num(g, 1)} kJ: todavía no es espontánea. Sube la temperatura.` };
  if (gibbs(t - 50) < 0) return { ok: false, message: `A ${t} K ya es espontánea (ΔG = ${num(g, 1)} kJ), pero a ${t - 50} K también: puedes ahorrar combustible.` };
  return { ok: true, message: `Conseguido: 1150 K (unos 880 °C). ΔG cambia de signo en T = ΔH/ΔS ≈ ${num(crossover(), 0)} K. Por debajo domina la entalpía (cuesta energía); por encima, la entropía del CO₂ que se libera. Los hornos de cal trabajan hacia 900 °C.` };
}

const X = (t: number) => 60 + ((t - 0) / 1500) * 380;
const Y = (g: number) => 150 - g * 0.7;

export default function L19Gibbs() {
  const [state, setState] = useNotebookState("qui2b-19", INITIAL, validate);
  const result = state.checked ? checkKiln(state.t) : null;
  const solved = result?.ok === true;
  const g = gibbs(state.t);
  const color = solved ? C.tangent : g < 0 ? C.secant : C.curve;

  const pages: NotebookPage[] = [
    {
      title: "Entalpía contra entropía",
      beats: 3,
      tutor: {
        say: ["Una reacción espontánea es la que ocurre por sí sola, sin aporte continuo de energía. Su criterio es ΔG."],
        doubts: [{ id: "rapida", label: "¿Espontánea significa rápida?", message: "No. El diamante pasa a grafito espontáneamente, pero tan despacio que no lo veremos nunca. ΔG dice si puede ocurrir; la cinética, a qué velocidad." }],
      },
    },
    {
      title: "Los cuatro casos",
      beats: 3,
      tutor: {
        say: ["Con los signos de ΔH y ΔS se sabe si la temperatura importa."],
        doubts: [{ id: "unidades", label: "¿Por qué divido ΔS entre 1000?", message: "ΔH suele darse en kJ y ΔS en J/K. Hay que poner las dos en las mismas unidades antes de restar." }],
      },
    },
    {
      title: "El horno de cal",
      done: solved,
      tutor: {
        say: ["Sube la temperatura del horno hasta la más baja a la que la caliza se descompone espontáneamente."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Busca dónde la recta de ΔG cruza el cero; la escala va de 50 en 50 K." }],
      },
    },
  ];

  return (
    <Notebook lessonId="qui2b-19" title="Energía libre de Gibbs y espontaneidad" level="Química; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explorar; dos tendencias">Entalpía contra entropía</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Los sistemas tienden a bajar su energía (ΔH &lt; 0) y a aumentar su entropía (ΔS &gt; 0). A veces las dos tendencias se oponen.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\Delta G = \Delta H - T\,\Delta S" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>ΔG &lt; 0: espontánea. ΔG &gt; 0: no espontánea (lo es la inversa). ΔG = 0: equilibrio.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fusión del hielo: espontánea por encima de cero grados">
                    <text x={240} y={60} textAnchor="middle" fontSize={13} fill={C.ink}>hielo → agua líquida</text>
                    <text x={240} y={90} textAnchor="middle" fontSize={12} fill={C.curve}>ΔH = +6,0 kJ (cuesta)</text>
                    <text x={240} y={112} textAnchor="middle" fontSize={12} fill={C.secant}>ΔS = +22 J/K (favorece)</text>
                    {beat >= 1 && (
                      <g>
                        <text x={140} y={180} textAnchor="middle" fontSize={12} fill={C.ink}>a −10 °C (263 K)</text>
                        <text x={140} y={204} textAnchor="middle" fontSize={13} fill={C.curve}>ΔG = +0,2 kJ</text>
                        <text x={340} y={180} textAnchor="middle" fontSize={12} fill={C.ink}>a 10 °C (283 K)</text>
                        <text x={340} y={204} textAnchor="middle" fontSize={13} fill={C.secant}>ΔG = −0,2 kJ</text>
                      </g>
                    )}
                    {beat >= 2 && <text x={240} y={260} textAnchor="middle" fontSize={12} fill={C.ink}>a 0 °C, ΔG = 0: hielo y agua en equilibrio</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Comparar; signos de ΔH y ΔS">Los cuatro casos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>ΔH &lt; 0 y ΔS &gt; 0: espontánea siempre. ΔH &gt; 0 y ΔS &lt; 0: nunca.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si los dos signos coinciden, la temperatura decide. El cambio ocurre en</p>
                    <Formula tex="T^* = \dfrac{\Delta H}{\Delta S}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">ΔH &lt; 0 y ΔS &lt; 0 (como la síntesis del amoniaco): espontánea a baja T. ΔH &gt; 0 y ΔS &gt; 0: a alta T.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla de los cuatro casos de espontaneidad">
                    {[
                      ["ΔH < 0; ΔS > 0", "siempre", C.secant],
                      ["ΔH > 0; ΔS < 0", "nunca", C.curve],
                      ["ΔH < 0; ΔS < 0", "a T baja", C.point],
                      ["ΔH > 0; ΔS > 0", "a T alta", C.point],
                    ].map(([a, b, c], i) =>
                      i < 2 || beat >= 1 ? (
                        <g key={a}>
                          <rect x={70} y={40 + i * 60} width={340} height={46} rx={6} fill="#fffef7" stroke={C.muted} />
                          <text x={90} y={68 + i * 60} fontSize={13} fill={C.ink}>{a}</text>
                          <text x={390} y={68 + i * 60} textAnchor="end" fontSize={13} fill={c}>{b}</text>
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
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">El horno de cal</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Para obtener cal viva se calienta caliza: CaCO₃(s) → CaO(s) + CO₂(g), con ΔH° = +178,3 kJ y ΔS° = +160,6 J/K. Busca la temperatura más baja del horno a la que la reacción es espontánea.</p>
                <p className="nb-caption">Arrastra el punto de la escala de temperatura (de 50 en 50 K).</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: temperatura del horno de cal">
                  <line x1={60} y1={Y(0)} x2={440} y2={Y(0)} stroke={C.muted} />
                  <line x1={60} y1={20} x2={60} y2={250} stroke={C.muted} />
                  <text x={54} y={Y(0) - 6} textAnchor="end" fontSize={10} fill={C.muted}>ΔG</text>
                  <text x={440} y={Y(0) - 6} textAnchor="end" fontSize={10} fill={C.muted}>T (K)</text>
                  {[500, 1000, 1500].map((t) => (
                    <text key={t} x={X(t)} y={Y(0) + 16} textAnchor="middle" fontSize={9} fill={C.muted}>{t}</text>
                  ))}
                  <line x1={X(0)} y1={Y(gibbs(0))} x2={X(1500)} y2={Y(gibbs(1500))} stroke={C.ink} strokeWidth={1.6} />
                  <text x={X(0) + 8} y={Y(gibbs(0)) + 22} fontSize={10} fill={C.ink}>{hsub("a 0 K, ΔG = ΔH = +178,3 kJ")}</text>
                  <line x1={X(state.t)} y1={Y(0)} x2={X(state.t)} y2={Y(g)} stroke={color} strokeDasharray="4 3" />
                  <circle cx={X(state.t)} cy={Y(g)} r={6} fill={color} />
                  <text x={440} y={44} textAnchor="end" fontSize={14} fill={color}>{`ΔG = ${g > 0 ? "+" : ""}${num(g, 1)} kJ`}</text>
                  <text x={440} y={64} textAnchor="end" fontSize={12} fill={color}>{g < 0 ? "espontánea" : "no espontánea"}</text>
                  <Scale x0={200} y={290} width={160} min={300} max={1500} step={50} value={state.t} label="T" unit="K" color={C.point} onChange={(t) => setState((s) => (s.t === t ? s : { t, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

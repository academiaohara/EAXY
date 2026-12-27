"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { plainRelation } from "../format";
import { round6 } from "./gravedad";
import { C_LIGHT } from "./relatividad";

/** Física 2.º Bachillerato · 8 Relatividad · 4. Masa y energía. */

/** Reto: central de 1000 MW durante un año (365 días): E = 10⁹ · 3,1536·10⁷ ≈ 3,15·10¹⁶ J.
 *  m = E / c² ≈ 0,35 kg = 350 g. */
export const POWER_W = 1e9;
export const YEAR_S = 365 * 24 * 3600;
export const M_MIN = 50;
export const M_MAX = 500;
export const M_STEP = 50;

type State = { m: number; checked: boolean };
const INITIAL: State = { m: M_MIN, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.m === "number" && Number.isInteger(s.m / M_STEP) && s.m >= M_MIN && s.m <= M_MAX;
  return { m: ok ? (s.m as number) : M_MIN, checked: s.checked === true };
};

/** Energía del año, en unidades de 10¹⁶ J. */
export const yearEnergy16 = round6((POWER_W * YEAR_S) / 1e16);
/** Energía en reposo de m gramos, en unidades de 10¹⁶ J. */
export const restEnergy16 = (g: number) => round6(((g / 1000) * C_LIGHT * C_LIGHT) / 1e16);

export function checkMass(g: number) {
  const e = restEnergy16(g);
  if (Math.abs(e - yearEnergy16) / yearEnergy16 < 0.02)
    return { ok: true, message: `Conseguido: E = P·t = 10⁹ W · 3,15·10⁷ s ${plainRelation(yearEnergy16)}·10¹⁶ J, y m = E / c² ≈ 0,35 kg. Unos 350 g de masa dan la energía de toda una central durante un año.` };
  return { ok: false, message: `m·c² con ${num(g)} g ${plainRelation(e)}·10¹⁶ J: ${e < yearEnergy16 ? "no llega; más masa" : "sobra; menos masa"}.` };
}

const POWERS: Record<number, string> = { 7: "10⁷ J", 9: "10⁹ J", 11: "10¹¹ J", 13: "10¹³ J" };

/** Barras del reto: 1·10¹⁶ J = 50 px. */
const K = 50;
const BASE = 250;

export default function L41MasaEnergia() {
  const [state, setState] = useNotebookState("fis2b-41", INITIAL, validate);
  const result = state.checked ? checkMass(state.m) : null;
  const solved = result?.ok === true;
  const e = restEnergy16(state.m);
  const color = solved ? C.tangent : C.point;

  const pages: NotebookPage[] = [
    {
      title: "Masa y energía",
      beats: 3,
      tutor: {
        say: ["La relatividad une dos magnitudes que la física clásica trataba por separado: la masa es una forma de energía."],
        doubts: [{ id: "c2", label: "¿Por qué c²?", message: "Porque c² = 9·10¹⁶ m²/s² es enorme: un poco de masa equivale a muchísima energía. En la vida diaria esa equivalencia pasa desapercibida." }],
      },
    },
    {
      title: "Dónde se nota",
      beats: 3,
      tutor: {
        say: ["En las reacciones químicas el cambio de masa es tan pequeño que no se mide. En las nucleares, sí."],
        doubts: [{ id: "sol", label: "¿El Sol pierde masa?", message: "Unos 4·10⁹ kg cada segundo, que salen como radiación. Aun así, tiene para miles de millones de años." }],
      },
    },
    {
      title: "La masa de un año",
      done: solved,
      tutor: {
        say: ["Elige la masa que, convertida por completo en energía, da lo que produce una central de 1000 MW en un año."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Primero E = P·t, con t = 365 · 24 · 3600 s. Después m = E / c²." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fis2b-41" title="Masa y energía" level="Física; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; E = m·c²">Masa y energía</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un cuerpo en reposo tiene una <strong>energía en reposo</strong>:</p>
                    <Formula tex="E_0 = m\,c^2" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En movimiento, su energía total es γ veces mayor, y la diferencia es la energía cinética:</p>
                    <Formula tex="E = \gamma\,m\,c^2;\qquad E_c = (\gamma - 1)\,m\,c^2" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>A velocidades pequeñas, (γ − 1)·m·c² se reduce a la conocida ½·m·v².</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Energía total como suma de energía en reposo y energía cinética">
                    <rect x={120} y={240 - 120} width={80} height={120} fill={`${C.secant}55`} stroke={C.secant} />
                    <text x={160} y={262} textAnchor="middle" fontSize={12} fill={C.secant}>m·c²</text>
                    {beat >= 1 && (
                      <g>
                        <rect x={280} y={240 - 120} width={80} height={120} fill={`${C.secant}55`} stroke={C.secant} />
                        <rect x={280} y={240 - 190} width={80} height={70} fill={`${C.curve}55`} stroke={C.curve} />
                        <text x={320} y={262} textAnchor="middle" fontSize={12} fill={C.ink}>γ·m·c²</text>
                        <text x={370} y={90} fontSize={12} fill={C.curve}>Ec</text>
                        <text x={160} y={290} textAnchor="middle" fontSize={11} fill={C.muted}>en reposo</text>
                        <text x={320} y={290} textAnchor="middle" fontSize={11} fill={C.muted}>en movimiento</text>
                      </g>
                    )}
                    <line x1={90} y1={240} x2={400} y2={240} stroke={C.muted} />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; defecto de masa">Dónde se nota</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Al quemar 1 kg de carbón se liberan unos 3·10⁷ J: la masa de los productos es menor en unos 3·10⁻¹⁰ kg, imposible de medir.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En la fisión de 1 kg de uranio-235 se pierde casi 1 g de masa: unos 8·10¹³ J, millones de veces más.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Esta pérdida de masa, el defecto de masa, se estudia en el tema 10 de física nuclear.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Energía liberada por kilo de carbón y de uranio en escala logarítmica">
                    <line x1={80} y1={260} x2={440} y2={260} stroke={C.muted} />
                    {[7, 9, 11, 13].map((p) => (
                      <g key={p}>
                        <line x1={80 + (p - 6) * 50} y1={256} x2={80 + (p - 6) * 50} y2={264} stroke={C.muted} />
                        <text x={80 + (p - 6) * 50} y={282} textAnchor="middle" fontSize={11} fill={C.muted}>{POWERS[p]}</text>
                      </g>
                    ))}
                    <rect x={80} y={120} width={(7.5 - 6) * 50} height={30} fill={C.muted} />
                    <text x={80} y={110} fontSize={12} fill={C.ink}>1 kg de carbón</text>
                    {beat >= 1 && (
                      <g>
                        <rect x={80} y={190} width={(13.9 - 6) * 50} height={30} fill={C.curve} />
                        <text x={80} y={180} fontSize={12} fill={C.ink}>1 kg de uranio-235</text>
                      </g>
                    )}
                    <text x={440} y={304} textAnchor="end" fontSize={10} fill={C.muted}>escala logarítmica</text>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">La masa de un año</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una central produce 1000 MW sin parar durante un año (365 días). Elige la masa que, convertida por completo en energía, daría lo mismo.</p>
                <p className="nb-caption">Arrastra el punto de la escala de masa hasta igualar las dos barras.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: masa equivalente a la energía de una central en un año">
                  <line x1={80} y1={BASE} x2={420} y2={BASE} stroke={C.muted} />
                  <rect x={130} y={BASE - yearEnergy16 * K} width={80} height={yearEnergy16 * K} fill={`${C.secant}55`} stroke={C.secant} />
                  <text x={170} y={BASE + 18} textAnchor="middle" fontSize={11} fill={C.secant}>central; 1 año</text>
                  <text x={170} y={BASE - yearEnergy16 * K - 8} textAnchor="middle" fontSize={11} fill={C.secant}>{`${plainRelation(yearEnergy16)}·10¹⁶ J`}</text>
                  <rect x={290} y={BASE - Math.min(e, 4.6) * K} width={80} height={Math.min(e, 4.6) * K} fill={`${color}55`} stroke={color} />
                  <text x={330} y={BASE + 18} textAnchor="middle" fontSize={11} fill={color}>m·c²</text>
                  <text x={330} y={BASE - Math.min(e, 4.6) * K - 8} textAnchor="middle" fontSize={11} fill={color}>{`${plainRelation(e)}·10¹⁶ J`}</text>
                  <Scale x0={180} y={296} width={180} min={M_MIN} max={M_MAX} step={M_STEP} value={state.m} label="masa" unit="g" color={C.point} onChange={(n) => setState((s) => (s.m === n ? s : { m: n, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

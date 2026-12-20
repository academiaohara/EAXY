"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { round6 } from "./gravedad";
import { curvePath } from "./ondas";

/** Física 2.º Bachillerato · 9 Física cuántica · 3. Dualidad onda-partícula. */

/** λ = h / √(2·m·e·V) para un electrón. Reto: λ igual a la separación de una red, 0,123 nm → V = 100 V. */
export const H = 6.63e-34;
export const ME = 9.11e-31;
export const QE = 1.6e-19;
export const SPACING_NM = 0.123;
export const TOLERANCE_NM = 0.004;
export const V_MIN = 20;
export const V_MAX = 300;
export const V_STEP = 20;

type State = { v: number; checked: boolean };
const INITIAL: State = { v: V_MIN, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.v === "number" && Number.isInteger(s.v / V_STEP) && s.v >= V_MIN && s.v <= V_MAX;
  return { v: ok ? (s.v as number) : V_MIN, checked: s.checked === true };
};

/** Longitud de onda de De Broglie (nm) de un electrón acelerado con V voltios. */
export const deBroglieNm = (v: number) => round6((H / Math.sqrt(2 * ME * QE * v)) * 1e9);

export function checkElectron(v: number) {
  const l = deBroglieNm(v);
  if (Math.abs(l - SPACING_NM) <= TOLERANCE_NM)
    return { ok: true, message: `Conseguido: con 100 V, p = √(2·m·e·V) ≈ 5,4·10⁻²⁴ kg·m/s y λ = h / p ${l === SPACING_NM ? "=" : "≈"} 0,123 nm. La onda del electrón encaja con la red y se difracta.` };
  return { ok: false, message: `Con ${num(v, 0)} V, λ ≈ ${num(l, 3)} nm: ${l > SPACING_NM ? "demasiado larga; acelera más" : "demasiado corta; acelera menos"}.` };
}

/** Dibujo del reto: 1 nm = 1000 px; los átomos de la red van cada 0,123 nm = 123 px. */
const PX_PER_NM = 1000;
const WX0 = 60;
const WY = 130;

export default function L44Dualidad() {
  const [state, setState] = useNotebookState("fis2b-44", INITIAL, validate);
  const result = state.checked ? checkElectron(state.v) : null;
  const solved = result?.ok === true;
  const l = deBroglieNm(state.v);
  const color = solved ? C.tangent : C.point;
  const lpx = l * PX_PER_NM;

  const pages: NotebookPage[] = [
    {
      title: "Onda y partícula",
      beats: 3,
      tutor: {
        say: ["La luz se comporta como onda cuando interfiere y como partícula cuando arranca electrones. De Broglie se preguntó si con la materia pasaba lo mismo."],
        doubts: [{ id: "ambas", label: "¿Entonces qué es en realidad?", message: "Ninguna de las dos imágenes clásicas por separado. Según el experimento se ve un aspecto u otro, nunca los dos a la vez." }],
      },
    },
    {
      title: "Electrones que difractan",
      beats: 2,
      tutor: {
        say: ["Para ver difracción hace falta una rendija o una red del tamaño de la longitud de onda."],
        doubts: [{ id: "balon", label: "¿Un balón tiene onda?", message: "Sí, pero λ = h / (m·v) es del orden de 10⁻³⁴ m: no hay ninguna rendija tan pequeña. Por eso no lo notamos." }],
      },
    },
    {
      title: "La onda del electrón",
      done: solved,
      tutor: {
        say: ["Ajusta la tensión que acelera los electrones para que su longitud de onda coincida con la separación entre átomos de la red."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "e·V = p² / (2m) y λ = h / p. Despeja V para λ = 0,123 nm." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fis2b-44" title="Dualidad onda-partícula" level="Física; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; λ = h / p">Onda y partícula</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La luz interfiere en la doble rendija: es una onda. Arranca electrones de uno en uno: son fotones.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>De Broglie (1924) propuso que toda partícula con momento p tiene una onda asociada:</p>
                    <Formula tex="\lambda = \dfrac{h}{p} = \dfrac{h}{m\,v}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Cuanto más momento, más corta es la onda.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un electrón y su onda asociada, larga si va despacio y corta si va deprisa">
                    <circle cx={60} cy={100} r={8} fill={C.secant} />
                    <Arrow x1={70} y1={100} x2={120} y2={100} color={C.secant} label="v" labelSide="above" width={2} />
                    {beat >= 1 && <path d={curvePath((x) => Math.sin((2 * Math.PI * x) / 120), 140, 440, (x) => x, (y) => 100 - 26 * y)} fill="none" stroke={C.curve} strokeWidth={2} />}
                    {beat >= 2 && (
                      <g>
                        <circle cx={60} cy={220} r={8} fill={C.secant} />
                        <Arrow x1={70} y1={220} x2={130} y2={220} color={C.secant} label="2v" labelSide="above" width={2} />
                        <path d={curvePath((x) => Math.sin((2 * Math.PI * x) / 60), 140, 440, (x) => x, (y) => 220 - 26 * y)} fill="none" stroke={C.curve} strokeWidth={2} />
                        <text x={290} y={290} textAnchor="middle" fontSize={12} fill={C.ink}>el doble de rápido: λ a la mitad</text>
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
              <PageHeading eyebrow="Explicar; Davisson y Germer (1927)">Electrones que difractan</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un electrón acelerado con una tensión V gana e·V de energía cinética, y su momento es</p>
                    <Formula tex="p = \sqrt{2\,m\,e\,V};\qquad \lambda = \dfrac{h}{\sqrt{2\,m\,e\,V}}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con unos cientos de voltios, λ es del tamaño de la separación entre átomos de un cristal. Al lanzar electrones contra un cristal aparecen anillos de difracción, como con rayos X.</p>
                    <Note tone="blue">El microscopio electrónico aprovecha esa λ tan corta para ver detalles que la luz no puede.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Haz de electrones que atraviesa un cristal y forma anillos en una pantalla">
                    <rect x={30} y={145} width={50} height={30} fill={C.ink} />
                    <text x={55} y={195} textAnchor="middle" fontSize={11} fill={C.ink}>cañón</text>
                    <line x1={80} y1={160} x2={200} y2={160} stroke={C.secant} strokeWidth={3} />
                    {[0, 1, 2, 3, 4].map((i) => [0, 1, 2, 3, 4].map((j) => <circle key={`${i}-${j}`} cx={200 + i * 10} cy={140 + j * 10} r={3} fill={C.muted} />))}
                    <text x={220} y={210} textAnchor="middle" fontSize={11} fill={C.ink}>cristal</text>
                    {beat >= 1 && (
                      <g>
                        {[22, 48, 74].map((r) => (
                          <ellipse key={r} cx={400} cy={160} rx={r * 0.35} ry={r} fill="none" stroke={C.secant} strokeWidth={2.5} />
                        ))}
                        <line x1={240} y1={160} x2={400} y2={112} stroke={C.secant} strokeWidth={1} strokeDasharray="4 3" />
                        <line x1={240} y1={160} x2={400} y2={208} stroke={C.secant} strokeWidth={1} strokeDasharray="4 3" />
                        <text x={400} y={260} textAnchor="middle" fontSize={11} fill={C.ink}>anillos en la pantalla</text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">La onda del electrón</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Los átomos de un cristal están separados 0,123 nm. Ajusta la tensión que acelera los electrones para que su longitud de onda de De Broglie sea igual a esa separación.</p>
                <p className="nb-caption">Arrastra el punto de la escala de tensión hasta que cada cresta caiga sobre un átomo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: tensión para que la onda del electrón encaje con la red">
                  {[0, 1, 2, 3].map((i) => (
                    <g key={i}>
                      <circle cx={WX0 + i * SPACING_NM * PX_PER_NM} cy={WY + 80} r={9} fill={`${C.muted}aa`} stroke={C.ink} />
                      <line x1={WX0 + i * SPACING_NM * PX_PER_NM} y1={WY - 40} x2={WX0 + i * SPACING_NM * PX_PER_NM} y2={WY + 70} stroke={C.muted} strokeDasharray="3 4" />
                    </g>
                  ))}
                  <text x={WX0 + 0.5 * SPACING_NM * PX_PER_NM} y={WY + 110} textAnchor="middle" fontSize={11} fill={C.ink}>0,123 nm</text>
                  <path d={curvePath((x) => Math.cos((2 * Math.PI * (x - WX0)) / lpx), WX0, 440, (x) => x, (y) => WY - 30 * y)} fill="none" stroke={color} strokeWidth={2.5} />
                  <text x={440} y={40} textAnchor="end" fontSize={13} fill={color}>{`λ ≈ ${num(l, 3)} nm`}</text>
                  <Scale x0={180} y={300} width={180} min={V_MIN} max={V_MAX} step={V_STEP} value={state.v} label="tensión" unit="V" color={C.point} onChange={(n) => setState((s) => (s.v === n ? s : { v: n, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

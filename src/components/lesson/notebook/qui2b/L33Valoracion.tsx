"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { SvgToggle } from "../fis2b/ondas";

/** Química 2.º Bachillerato · 7 Ácidos y bases · 5. Volumetrías y curvas de valoración. */

/** 25 mL de ácido 0,1 M valorados con NaOH 0,1 M. Ka del acético 1,8·10⁻⁵. */
export const VA = 25;
export const CA = 0.1;
export const CB = 0.1;
export const KA_ACETIC = 1.8e-5;

/** pH resolviendo el balance de cargas [H⁺] + [Na⁺] = [A⁻] + [OH⁻] por bisección. Ka = Infinity para un ácido fuerte. */
export function titrationPh(vb: number, ka = KA_ACETIC) {
  const vt = (VA + vb) / 1000;
  const ca = (CA * VA) / 1000 / vt;
  const na = (CB * vb) / 1000 / vt;
  const f = (h: number) => h + na - (ka === Infinity ? ca : (ca * ka) / (ka + h)) - 1e-14 / h;
  let lo = -14;
  let hi = 0;
  for (let i = 0; i < 60; i += 1) {
    const mid = (lo + hi) / 2;
    if (f(10 ** mid) > 0) hi = mid;
    else lo = mid;
  }
  return Math.round(-((lo + hi) / 2) * 100) / 100;
}

export const INDICATORS = [
  { name: "naranja de metilo", from: 3.1, to: 4.4 },
  { name: "fenolftaleína", from: 8.2, to: 10 },
];
/** Reto: volumen de equivalencia (25 mL) y fenolftaleína. */
export const TARGET = { vb: 25, ind: 1 };

type State = { vb: number; ind: number; checked: boolean };
const INITIAL: State = { vb: 5, ind: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const okV = typeof s.vb === "number" && s.vb >= 0 && s.vb <= 40 && Math.abs(Math.round(s.vb * 2) - s.vb * 2) < 1e-9;
  return { vb: okV ? (s.vb as number) : 5, ind: s.ind === 1 ? 1 : 0, checked: s.checked === true };
};

export function checkTitration(vb: number, ind: number) {
  const ph = titrationPh(vb);
  if (vb !== TARGET.vb) return { ok: false, message: `Con ${num(vb)} mL de NaOH, pH = ${num(ph, 2)}. ${vb < TARGET.vb ? "Aún queda ácido sin neutralizar." : "Ya sobra base."} En la equivalencia, los moles de NaOH igualan a los de ácido.` };
  if (ind !== TARGET.ind) return { ok: false, message: `El volumen es el bueno, pero en la equivalencia el pH es ${num(ph, 2)}: el naranja de metilo habría virado mucho antes, en la zona ácida.` };
  return { ok: true, message: `Conseguido: 25 mL de NaOH, pH = ${num(ph, 2)}. La disolución es básica porque queda acetato, que se hidroliza; por eso se usa fenolftaleína, que vira entre 8,2 y 10.` };
}

const X = (v: number) => 60 + (v / 40) * 360;
const Y = (ph: number) => 260 - ph * 16;
const curve = (ka: number) =>
  Array.from({ length: 81 }, (_, i) => `${i ? "L" : "M"}${X(i / 2).toFixed(1)},${Y(titrationPh(i / 2, ka)).toFixed(1)}`).join(" ");

/** Ejes de pH frente a volumen de NaOH. */
function Axes() {
  return (
    <g>
      <line x1={60} y1={30} x2={60} y2={260} stroke={C.muted} />
      <line x1={60} y1={260} x2={420} y2={260} stroke={C.muted} />
      <text x={66} y={28} fontSize={10} fill={C.muted}>pH</text>
      <text x={420} y={276} textAnchor="end" fontSize={10} fill={C.muted}>mL de NaOH</text>
      {[7, 14].map((p) => (
        <text key={p} x={54} y={Y(p) + 4} textAnchor="end" fontSize={9} fill={C.muted}>{p}</text>
      ))}
      {[10, 20, 30, 40].map((v) => (
        <text key={v} x={X(v)} y={274} textAnchor="middle" fontSize={9} fill={C.muted}>{v}</text>
      ))}
    </g>
  );
}

export default function L33Valoracion() {
  const [state, setState] = useNotebookState("qui2b-33", INITIAL, validate);
  const result = state.checked ? checkTitration(state.vb, state.ind) : null;
  const solved = result?.ok === true;
  const color = solved ? C.tangent : C.point;
  const ph = titrationPh(state.vb);
  const ind = INDICATORS[state.ind];

  const pages: NotebookPage[] = [
    {
      title: "Neutralizar gota a gota",
      beats: 3,
      tutor: {
        say: ["En una valoración se añade una base de concentración conocida hasta neutralizar el ácido, y así se calcula su concentración."],
        doubts: [{ id: "neutro", label: "¿Equivalencia es pH 7?", message: "Solo si ácido y base son fuertes. Con un ácido débil, en la equivalencia queda su base conjugada y el pH es mayor que 7." }],
      },
    },
    {
      title: "Ácido fuerte y ácido débil",
      beats: 3,
      tutor: {
        say: ["Las dos curvas acaban igual, pero empiezan y saltan de forma distinta."],
        doubts: [{ id: "mitad", label: "¿Qué pasa a mitad de camino?", message: "Con el ácido débil, a la mitad del volumen de equivalencia hay tanto ácido como base conjugada: pH = pKa. Así se mide el pKa." }],
      },
    },
    {
      title: "Valorar el vinagre",
      done: solved,
      tutor: {
        say: ["Añade NaOH 0,1 M a 25 mL de ácido acético 0,1 M hasta el punto de equivalencia y elige el indicador que vira justo ahí."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Va·Ca = Vb·Cb. Y mira en qué pH cae el salto de la curva." }],
      },
    },
  ];

  return (
    <Notebook lessonId="qui2b-33" title="Curvas de valoración" level="Química; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explorar; bureta y matraz">Neutralizar gota a gota</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Se añade NaOH desde una bureta a 25 mL de HCl 0,1 M, midiendo el pH.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El pH sube despacio y, cerca de la neutralización, da un salto brusco: es el <strong>punto de equivalencia</strong>.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="n_{\text{H}^+} = n_{\text{OH}^-}\ \Rightarrow\ V_a\,C_a = V_b\,C_b" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Curva de valoración de un ácido fuerte">
                    <Axes />
                    {beat >= 1 && <path d={curve(Infinity)} fill="none" stroke={C.curve} strokeWidth={2.4} />}
                    {beat >= 2 && (
                      <g>
                        <circle cx={X(25)} cy={Y(7)} r={5} fill={C.point} />
                        <text x={X(25) + 10} y={Y(7) + 4} fontSize={11} fill={C.point}>equivalencia; 25 mL</text>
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
              <PageHeading eyebrow="Comparar; dos curvas">Ácido fuerte y ácido débil</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El ácido acético empieza con pH más alto: está poco ionizado.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>A los 12,5 mL, pH = pKa = 4,74: hay tanto acético como acetato.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Su equivalencia queda en pH ≈ 8,7, en zona básica. El indicador debe virar dentro del salto.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Curvas de valoración de un ácido fuerte y de uno débil">
                    <Axes />
                    <path d={curve(Infinity)} fill="none" stroke={C.curve} strokeWidth={1.6} opacity={0.5} />
                    <path d={curve(KA_ACETIC)} fill="none" stroke={C.secant} strokeWidth={2.4} />
                    <text x={X(3)} y={Y(1) - 6} fontSize={10} fill={C.curve}>HCl</text>
                    <text x={X(3)} y={Y(4.2) - 8} fontSize={10} fill={C.secant}>acético</text>
                    {beat >= 1 && (
                      <g>
                        <circle cx={X(12.5)} cy={Y(4.74)} r={5} fill={C.point} />
                        <text x={X(12.5)} y={Y(4.74) + 20} textAnchor="middle" fontSize={10} fill={C.point}>pH = pKa</text>
                      </g>
                    )}
                    {beat >= 2 && (
                      <g>
                        <circle cx={X(25)} cy={Y(titrationPh(25))} r={5} fill={C.secant} />
                        <text x={X(25) + 10} y={Y(titrationPh(25)) + 4} fontSize={10} fill={C.secant}>pH ≈ 8,7</text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Valorar el vinagre</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">En el matraz hay 25 mL de ácido acético 0,1 M. Añade NaOH 0,1 M hasta el punto de equivalencia y elige el indicador que vira justo ahí.</p>
                <p className="nb-caption">Arrastra el punto de la escala del volumen y pulsa el indicador para cambiarlo. La franja muestra dónde vira.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: punto de equivalencia e indicador">
                  <g transform="translate(0,-14) scale(1,0.86)">
                    <rect x={60} y={Y(ind.to)} width={360} height={Y(ind.from) - Y(ind.to)} fill={state.ind ? "#ec4899" : "#f97316"} opacity={0.18} />
                    <Axes />
                    <path d={curve(KA_ACETIC)} fill="none" stroke={C.secant} strokeWidth={2.2} />
                    <line x1={X(state.vb)} y1={260} x2={X(state.vb)} y2={Y(ph)} stroke={color} strokeDasharray="4 3" />
                    <circle cx={X(state.vb)} cy={Y(ph)} r={6} fill={color} />
                  </g>
                  <text x={80} y={34} fontSize={14} fill={color}>{`pH = ${num(ph, 2)}`}</text>
                  <text x={80} y={54} fontSize={11} fill={C.muted}>{hsub(`${ind.name}: ${num(ind.from)}–${num(ind.to)}`)}</text>
                  <Scale x0={150} y={282} width={160} min={0} max={40} step={2.5} value={state.vb} label="NaOH" unit="mL" color={C.point} onChange={(v) => { const r = Math.round(v * 2) / 2; setState((s) => (s.vb === r ? s : { ...s, vb: r, checked: false })); }} />
                  <SvgToggle x={420} y={282} label="indicador" value={ind.name} text="cambiar" color={state.ind ? "#db2777" : "#ea580c"} onToggle={() => setState((s) => ({ ...s, ind: 1 - s.ind, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

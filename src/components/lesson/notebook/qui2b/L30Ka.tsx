"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { PhRuler } from "./L29Bronsted";

/** Química 2.º Bachillerato · 7 Ácidos y bases · 2. pH de ácidos y bases débiles: Ka y Kb. */

export const C0 = 0.1;
/** Algunos ácidos débiles y su pKa a 25 °C. */
export const ACIDS = [
  { name: "HF", pka: 3.17 },
  { name: "HNO₂", pka: 3.35 },
  { name: "ácido acético", pka: 4.74 },
  { name: "HClO", pka: 7.52 },
  { name: "HCN", pka: 9.31 },
];
/** Reto: el pKa con el que una disolución 0,1 M tiene pH 3 → 5. */
export const TARGET = 5;

type State = { pka: number; checked: boolean };
const INITIAL: State = { pka: 2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.pka === "number" && s.pka >= 2 && s.pka <= 10 && Math.abs(Math.round(s.pka * 2) - s.pka * 2) < 1e-9;
  return { pka: ok ? (s.pka as number) : 2, checked: s.checked === true };
};

/** pH de un ácido débil HA de concentración c resolviendo x²/(c − x) = Ka. */
export function phWeak(pka: number, c = C0) {
  const ka = 10 ** -pka;
  const x = (-ka + Math.sqrt(ka * ka + 4 * ka * c)) / 2;
  return Math.round(-Math.log10(x) * 100) / 100;
}
export const alphaOf = (pka: number, c = C0) => 10 ** -phWeak(pka, c) / c;

export function checkKa(pka: number) {
  const ph = phWeak(pka);
  if (pka === TARGET) return { ok: true, message: `Conseguido: con pKa = 5 (Ka = 10⁻⁵), una disolución 0,1 M tiene pH = ${num(ph, 2)}; solo se ioniza el ${num(alphaOf(pka) * 100, 1)} % del ácido. El ácido acético (pKa 4,74) se le parece mucho.` };
  return { ok: false, message: `Con pKa = ${num(pka)}, el pH es ${num(ph, 2)}: ${ph < 3 ? "demasiado ácido; el ácido tiene que ser más débil (pKa mayor)" : "poco ácido; hace falta un ácido más fuerte (pKa menor)"}.` };
}

export default function L30Ka() {
  const [state, setState] = useNotebookState("qui2b-30", INITIAL, validate);
  const result = state.checked ? checkKa(state.pka) : null;
  const solved = result?.ok === true;
  const color = solved ? C.tangent : C.point;
  const ph = phWeak(state.pka);
  const near = ACIDS.reduce((a, b) => (Math.abs(b.pka - state.pka) < Math.abs(a.pka - state.pka) ? b : a));

  const pages: NotebookPage[] = [
    {
      title: "Fuertes y débiles",
      beats: 3,
      tutor: {
        say: ["Un ácido fuerte se ioniza por completo; uno débil, solo en parte, y llega a un equilibrio."],
        doubts: [{ id: "concentrado", label: "¿Débil es lo mismo que diluido?", message: "No. «Débil» habla de cuánto se ioniza; «diluido», de cuánto hay disuelto. Puede haber un ácido débil concentrado y uno fuerte muy diluido." }],
      },
    },
    {
      title: "Calcular el pH con Ka",
      beats: 3,
      tutor: {
        say: ["Con Ka y la concentración se plantea el equilibrio y se despeja [H₃O⁺]."],
        doubts: [{ id: "kb", label: "¿Y para una base débil?", message: "Igual, con Kb y [OH⁻]: x²/(c − x) = Kb, pOH = −log x y pH = 14 − pOH. Para un par conjugado, Ka·Kb = Kw." }],
      },
    },
    {
      title: "Qué fuerza debe tener",
      done: solved,
      tutor: {
        say: ["Busca el pKa que debe tener un ácido para que su disolución 0,1 M tenga pH 3."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Mayor pKa significa ácido más débil y pH más alto." }],
      },
    },
  ];

  return (
    <Notebook lessonId="qui2b-30" title="Ácidos y bases débiles" level="Química; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explorar; cuánto se ioniza">Fuertes y débiles</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Dos disoluciones 0,1 M: HCl y ácido acético.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El HCl se ioniza todo: pH = 1. El acético, solo un 1,3 %: pH ≈ 2,9.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\text{HA} + \text{H}_2\text{O} \rightleftharpoons \text{A}^- + \text{H}_3\text{O}^+;\quad K_a = \dfrac{[\text{A}^-][\text{H}_3\text{O}^+]}{[\text{HA}]}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Moléculas ionizadas en un ácido fuerte y en uno débil">
                    {[0, 1].map((k) => (
                      <g key={k}>
                        <rect x={40 + k * 220} y={40} width={180} height={180} fill="#fffef7" stroke={C.ink} strokeWidth={1.6} />
                        <text x={130 + k * 220} y={244} textAnchor="middle" fontSize={12} fill={C.ink}>{k ? "ácido acético" : "HCl"}</text>
                        {Array.from({ length: 16 }, (_, i) => {
                          const cx = 65 + k * 220 + (i % 4) * 43;
                          const cy = 65 + Math.floor(i / 4) * 43;
                          const ion = beat >= 1 && (k === 0 || i === 5);
                          return ion ? (
                            <g key={i}>
                              <circle cx={cx - 6} cy={cy} r={8} fill={`${C.secant}66`} stroke={C.secant} />
                              <circle cx={cx + 9} cy={cy} r={5} fill={`${C.curve}88`} stroke={C.curve} />
                            </g>
                          ) : (
                            <circle key={i} cx={cx} cy={cy} r={11} fill={`${C.point}44`} stroke={C.point} />
                          );
                        })}
                      </g>
                    ))}
                    {beat >= 1 && (
                      <g>
                        <text x={130} y={272} textAnchor="middle" fontSize={12} fill={C.curve}>pH = 1</text>
                        <text x={350} y={272} textAnchor="middle" fontSize={12} fill={C.curve}>pH ≈ 2,9</text>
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
              <PageHeading eyebrow="Demostrar; el equilibrio del ácido">Calcular el pH con Ka</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si se ionizan <em>x</em> mol/L de un ácido de concentración <em>c</em>:</p>
                    <Formula tex="K_a = \dfrac{x^2}{c - x}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si el ácido es muy débil, <em>x</em> ≪ <em>c</em>:</p>
                    <Formula tex="x \approx \sqrt{K_a\,c};\quad \text{pH} = -\log x" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">pKa = −log Ka. Cuanto menor es el pKa, más fuerte es el ácido.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Escala de pKa de varios ácidos débiles">
                    <line x1={60} y1={160} x2={420} y2={160} stroke={C.muted} strokeWidth={2} />
                    {ACIDS.map((a, i) => {
                      const x = 60 + ((a.pka - 2) / 8) * 360;
                      return (
                        <g key={a.name} opacity={beat >= 1 || i === 2 ? 1 : 0.3}>
                          <circle cx={x} cy={160} r={5} fill={C.point} />
                          <text x={x} y={i % 2 ? 196 : 140} textAnchor="middle" fontSize={11} fill={C.ink}>{hsub(a.name)}</text>
                          <text x={x} y={i % 2 ? 212 : 124} textAnchor="middle" fontSize={10} fill={C.muted}>{num(a.pka, 2)}</text>
                        </g>
                      );
                    })}
                    <text x={60} y={250} fontSize={11} fill={C.curve}>← más fuerte</text>
                    <text x={420} y={250} textAnchor="end" fontSize={11} fill={C.secant}>más débil →</text>
                    <text x={240} y={60} textAnchor="middle" fontSize={12} fill={C.muted}>pKa</text>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Qué fuerza debe tener</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Se necesita un ácido que, en disolución 0,1 M, dé exactamente pH 3. Ajusta su pKa.</p>
                <p className="nb-caption">Arrastra el punto de la escala de pKa; el pHmetro marca el pH de la disolución.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: pKa de un ácido para obtener pH 3">
                  <PhRuler x={40} y={110} width={400} ph={ph} color={color} />
                  <text x={240} y={50} textAnchor="middle" fontSize={16} fill={color}>{`pH = ${num(ph, 2)}`}</text>
                  <text x={240} y={190} textAnchor="middle" fontSize={12} fill={C.ink}>{`ionizado: ${num(alphaOf(state.pka) * 100, 1)} %`}</text>
                  <text x={240} y={214} textAnchor="middle" fontSize={11} fill={C.muted}>{hsub(`parecido a: ${near.name} (pKa ${num(near.pka, 2)})`)}</text>
                  <Scale x0={170} y={274} width={200} min={2} max={10} step={0.5} value={state.pka} label="pKa" unit="" color={C.point} onChange={(v) => { const r = Math.round(v * 2) / 2; setState((s) => (s.pka === r ? s : { pka: r, checked: false })); }} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

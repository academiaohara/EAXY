"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { PhRuler } from "./L29Bronsted";

/** Química 2.º Bachillerato · 7 Ácidos y bases · 4. Disoluciones reguladoras e indicadores. */

export const PKA = 4.74;
/** Reto: mililitros de acetato de sodio 0,1 M (de 100 mL con ácido acético 0,1 M) para pH ≈ 5,3 → 80 mL. */
export const TARGET = 80;

type State = { base: number; checked: boolean };
const INITIAL: State = { base: 30, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.base === "number" && s.base >= 10 && s.base <= 90 && s.base % 10 === 0;
  return { base: ok ? (s.base as number) : 30, checked: s.checked === true };
};

export const bufferPh = (base: number) => Math.round((PKA + Math.log10(base / (100 - base))) * 100) / 100;

export function checkBuffer(base: number) {
  const ph = bufferPh(base);
  if (base === TARGET) return { ok: true, message: `Conseguido: 80 mL de acetato y 20 de ácido, razón 4. pH = 4,74 + log 4 = ${num(ph, 2)}. Si ahora se añade un poco de ácido o de base, la razón apenas cambia y el pH se mantiene.` };
  return { ok: false, message: `Con ${base} mL de acetato y ${100 - base} de ácido, pH = ${num(ph, 2)}: ${ph < 5.3 ? "falta base conjugada" : "sobra base conjugada"}.` };
}

/** Color aproximado del rojo de metilo según el pH (rojo por debajo de 4,4; amarillo por encima de 6,2). */
const methylRed = (ph: number) => (ph < 4.4 ? "#dc2626" : ph > 6.2 ? "#eab308" : "#f97316");

export default function L32Reguladoras() {
  const [state, setState] = useNotebookState("qui2b-32", INITIAL, validate);
  const result = state.checked ? checkBuffer(state.base) : null;
  const solved = result?.ok === true;
  const color = solved ? C.tangent : C.point;
  const ph = bufferPh(state.base);

  const pages: NotebookPage[] = [
    {
      title: "Una disolución que resiste",
      beats: 3,
      tutor: {
        say: ["Una disolución reguladora mantiene el pH casi constante al añadir pequeñas cantidades de ácido o de base."],
        doubts: [{ id: "sangre", label: "¿Dónde se usan?", message: "La sangre se regula con el par H₂CO₃/HCO₃⁻ en torno a pH 7,4; también en champús, medicamentos y fermentaciones." }],
      },
    },
    {
      title: "Henderson-Hasselbalch e indicadores",
      beats: 3,
      tutor: {
        say: ["El pH de una reguladora depende del pKa y de la razón entre base y ácido conjugados."],
        doubts: [{ id: "indicador", label: "¿Por qué cambia de color un indicador?", message: "Es un ácido débil cuya forma ácida y cuya forma básica tienen distinto color; vira en torno a su pKa, en un intervalo de unas dos unidades." }],
      },
    },
    {
      title: "Preparar una reguladora",
      done: solved,
      tutor: {
        say: ["Mezcla ácido acético 0,1 M y acetato de sodio 0,1 M hasta 100 mL para regular a pH 5,3."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "pH − pKa = 5,34 − 4,74 = 0,6, y log 4 ≈ 0,6." }],
      },
    },
  ];

  return (
    <Notebook lessonId="qui2b-32" title="Reguladoras e indicadores" level="Química; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explorar; agua frente a reguladora">Una disolución que resiste</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>A 1 L de agua pura (pH 7) se le añade 1 mL de HCl 1 M: el pH cae a 3.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>A 1 L de una mezcla 0,1 M de ácido acético y acetato (pH 4,74), lo mismo: pH 4,73.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>El acetato neutraliza el ácido añadido y el acético, la base añadida.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Caída del pH en agua y en una reguladora">
                    <line x1={60} y1={40} x2={60} y2={260} stroke={C.muted} />
                    <line x1={60} y1={260} x2={440} y2={260} stroke={C.muted} />
                    <text x={66} y={38} fontSize={10} fill={C.muted}>pH</text>
                    {[7, 5, 3].map((p) => (
                      <text key={p} x={54} y={264 - p * 30} textAnchor="end" fontSize={9} fill={C.muted}>{p}</text>
                    ))}
                    <path d={`M60,${260 - 7 * 30} H200 L215,${260 - 3 * 30} H440`} fill="none" stroke={C.curve} strokeWidth={2.4} />
                    <text x={300} y={260 - 3 * 30 - 8} fontSize={11} fill={C.curve}>agua</text>
                    {beat >= 1 && (
                      <g>
                        <path d={`M60,${260 - 4.74 * 30} H200 L215,${260 - 4.73 * 30} H440`} fill="none" stroke={C.secant} strokeWidth={2.4} />
                        <text x={300} y={260 - 4.74 * 30 - 8} fontSize={11} fill={C.secant}>reguladora</text>
                      </g>
                    )}
                    <text x={207} y={284} textAnchor="middle" fontSize={11} fill={C.ink}>+ 1 mL de HCl</text>
                    <line x1={207} y1={40} x2={207} y2={260} stroke={C.muted} strokeDasharray="3 3" />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Demostrar; pH de la mezcla">Henderson-Hasselbalch e indicadores</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\text{pH} = \text{p}K_a + \log\dfrac{[\text{base}]}{[\text{ácido}]}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con igual cantidad de los dos, pH = pKa. La reguladora funciona bien a pKa ± 1.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Un indicador vira cerca de su pKa: el rojo de metilo pasa de rojo a amarillo entre pH 4,4 y 6,2.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Escala de pH con el intervalo de viraje del rojo de metilo">
                    <PhRuler x={40} y={130} width={400} ph={beat >= 1 ? 4.74 : undefined} color={C.point} />
                    {beat >= 1 && <text x={40 + (4.74 / 14) * 400} y={92} textAnchor="middle" fontSize={11} fill={C.point}>pKa del acético</text>}
                    {beat >= 2 && (
                      <g>
                        <rect x={40 + (4.4 / 14) * 400} y={200} width={(1.8 / 14) * 400} height={24} fill="#f97316" opacity={0.6} />
                        <rect x={40} y={200} width={(4.4 / 14) * 400} height={24} fill="#dc2626" opacity={0.5} />
                        <rect x={40 + (6.2 / 14) * 400} y={200} width={(7.8 / 14) * 400} height={24} fill="#eab308" opacity={0.5} />
                        <text x={240} y={246} textAnchor="middle" fontSize={11} fill={C.ink}>rojo de metilo</text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Preparar una reguladora</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Con ácido acético 0,1 M y acetato de sodio 0,1 M, prepara 100 mL de una reguladora de pH 5,3.</p>
                <p className="nb-caption">Arrastra el punto de la escala del acetato; el resto hasta 100 mL es ácido. Una gota de rojo de metilo colorea el vaso.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: mezcla de ácido acético y acetato">
                  <path d="M60,60 V210 H170 V60" fill="none" stroke={C.ink} strokeWidth={1.8} />
                  <rect x={62} y={90} width={106} height={118} fill={methylRed(ph)} opacity={0.4} />
                  <text x={115} y={232} textAnchor="middle" fontSize={11} fill={C.muted}>100 mL</text>
                  <text x={210} y={100} fontSize={12} fill={C.ink}>{hsub(`CH₃COOH: ${100 - state.base} mL`)}</text>
                  <text x={210} y={124} fontSize={12} fill={C.ink}>{hsub(`CH₃COO⁻: ${state.base} mL`)}</text>
                  <text x={210} y={154} fontSize={12} fill={C.muted}>{`razón base/ácido = ${num(state.base / (100 - state.base), 2)}`}</text>
                  <text x={210} y={190} fontSize={16} fill={color}>{`pH = ${num(ph, 2)}`}</text>
                  <Scale x0={180} y={280} width={180} min={10} max={90} step={10} value={state.base} label="acetato" unit="mL" color={C.point} onChange={(v) => setState((s) => (s.base === v ? s : { base: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

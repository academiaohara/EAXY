"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { plainRelation } from "../format";
import { PesaSketch, ProbetaAcidoSketch } from "./tema6-sketches";

/** Física y Química 1.º Bachillerato · 06 Gases y disoluciones · 4. Concentración de las disoluciones. */

/** Reto: HCl comercial del 36,5 % y 1,20 g/mL; volumen que lleva 0,6 mol de HCl → 50 mL. */
export const RICHNESS = 0.365;
export const DENSITY = 1.2;
export const M_HCL = 36.5;
export const TARGET_MOL = 0.6;
export const ML_MAX = 100;
export const ML_STEP = 5;

type State = { ml: number; checked: boolean };
const INITIAL: State = { ml: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.ml === "number" && Number.isInteger(s.ml) && s.ml % ML_STEP === 0 && s.ml >= 0 && s.ml <= ML_MAX;
  return { ml: ok ? (s.ml as number) : 0, checked: s.checked === true };
};

export const solutionMass = (ml: number) => ml * DENSITY;
export const hclMass = (ml: number) => solutionMass(ml) * RICHNESS;
export const hclMoles = (ml: number) => hclMass(ml) / M_HCL;

export function checkAcid(ml: number) {
  const n = hclMoles(ml);
  if (ml === 0) return { ok: false, message: "La probeta está vacía: vierte ácido." };
  if (Math.abs(n - TARGET_MOL) < 1e-9) return { ok: true, message: "Conseguido: 50 mL · 1,20 g/mL = 60 g de disolución; el 36,5 % es HCl, 21,9 g, que son 21,9 / 36,5 = 0,6 mol." };
  return { ok: false, message: `${ml} mL pesan ${plainRelation(solutionMass(ml))} g, con ${plainRelation(hclMass(ml), 2)} g de HCl: ${plainRelation(n, 2)} mol. ${n < TARGET_MOL ? "Falta ácido." : "Sobra ácido."}` };
}

const FORMS = [
  { name: "% en masa", expr: "m soluto / m disolución · 100" },
  { name: "g/L", expr: "m soluto / V disolución" },
  { name: "molaridad (M)", expr: "n soluto / V disolución (L)" },
  { name: "molalidad (m)", expr: "n soluto / m disolvente (kg)" },
  { name: "fracción molar", expr: "n soluto / n total" },
];

export default function L24Concentracion() {
  const [state, setState] = useNotebookState("fq1b-24", INITIAL, validate);
  const result = state.checked ? checkAcid(state.ml) : null;
  const solved = result?.ok === true;
  const ml = state.ml;
  const n = hclMoles(ml);
  const exactN = Math.abs(n - TARGET_MOL) < 1e-9;
  const ratio = Math.min(1, n / TARGET_MOL);
  const level = (ml / ML_MAX) * 168;

  const pages: NotebookPage[] = [
    {
      title: "Formas de expresar la concentración",
      beats: 3,
      tutor: {
        say: ["Todas dicen cuánto soluto hay, pero cada una lo compara con algo distinto."],
        doubts: [{ id: "molalidad", label: "¿Para qué sirve la molalidad?", message: "No depende de la temperatura, porque usa masas y no volúmenes. Por eso se usa en las propiedades coligativas." }],
      },
    },
    {
      title: "Del porcentaje a la molaridad",
      beats: 3,
      tutor: {
        say: ["Con la densidad se pasa de volumen de disolución a masa, y con la riqueza, a masa de soluto."],
        doubts: [{ id: "densidad", label: "¿La densidad es la concentración?", message: "No: la densidad es la masa de 1 mL de disolución entera. La g/L cuenta solo el soluto." }],
      },
    },
    {
      title: "Mide el ácido comercial",
      done: solved,
      tutor: {
        say: ["Vierte en la probeta el ácido clorhídrico comercial que contiene 0,6 mol de HCl."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "0,6 mol · 36,5 g/mol = 21,9 g de HCl. Son el 36,5 % de la disolución, que pesa 1,20 g cada mL." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq1b-24" title="Concentración de las disoluciones" level="Física y Química; 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; cinco medidas">Formas de expresar la concentración</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El porcentaje en masa y la concentración en g/L ya se usaban en la ESO.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En química se cuentan moles: la molaridad, por litro de disolución, y la molalidad, por kilo de disolvente.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">La fracción molar no tiene unidades y todas las del sistema suman 1.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cinco formas de expresar la concentración">
                    <rect x={18} y={14} width={444} height={292} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                    <PesaSketch x={422} y={48} w={42} />

                    {FORMS.filter((_, i) => (beat === 0 ? i < 2 : beat === 1 ? i < 4 : true)).map((f, i) => {
                      const col = i >= 2 ? C.derivative : C.ink;
                      return (
                        <g key={f.name}>
                          <rect x={34} y={38 + i * 50} width={356} height={38} rx={9} fill="#fffef7" stroke={i >= 2 ? C.derivative : "#d9d0be"} />
                          <text x={156} y={62 + i * 50} textAnchor="end" fontSize={13} fontWeight={700} fill={col}>
                            {f.name}
                          </text>
                          <text x={172} y={62 + i * 50} fontSize={13} fill={C.ink}>
                            {f.expr}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; riqueza y densidad">Del porcentaje a la molaridad</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Ácido clorhídrico comercial: 37 % en masa y 1,19 g/mL. Se toma 1 L.</p>
                  <Reveal at={1} beat={beat}>
                    <p>La densidad da la masa del litro; la riqueza, la parte que es HCl.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="M = \dfrac{n}{V} \approx \dfrac{12{,}1\ \text{mol}}{1\ \text{L}}" />
                    <p>Por eso en el laboratorio se le llama «HCl 12 M».</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cálculo de la molaridad del ácido clorhídrico comercial">
                    <rect x={18} y={14} width={444} height={292} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                    <ProbetaAcidoSketch x={418} y={54} w={48} />

                    {[
                      { t: "1 L de disolución", v: "1000 mL" },
                      { t: "· 1,19 g/mL", v: "1190 g" },
                      { t: "· 0,37 (riqueza)", v: "≈ 440 g de HCl" },
                      { t: "÷ 36,5 g/mol", v: "≈ 12,1 mol" },
                    ]
                      .filter((_, i) => i <= beat + 1)
                      .map((r, i) => (
                        <g key={r.t}>
                          {i > 0 && <line x1={210} x2={210} y1={46 + (i - 1) * 58 + 42} y2={46 + i * 58} stroke={C.derivative} strokeDasharray="3 3" />}
                          <rect x={44} y={46 + i * 58} width={332} height={42} rx={10} fill="#fffef7" stroke={i === 3 ? C.derivative : "#d9d0be"} strokeWidth={i === 3 ? 1.6 : 1.2} />
                          <text x={184} y={72 + i * 58} textAnchor="end" fontSize={13} fontWeight={600} fill={C.muted}>
                            {r.t}
                          </text>
                          <text x={204} y={72 + i * 58} fontSize={15} fontWeight={700} fill={i === 3 ? C.derivative : C.ink}>
                            {r.v}
                          </text>
                        </g>
                      ))}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Mide el ácido comercial</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un ácido clorhídrico comercial tiene un 36,5 % en masa de HCl y densidad 1,20 g/mL. ¿Qué volumen contiene 0,6 mol de HCl? (H = 1, Cl = 35,5)</p>
                <p className="nb-caption">Arrastra el punto de la escala para llenar la probeta. Al lado se ven la masa de disolución, la de HCl y sus moles.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: volumen de ácido comercial con 0,6 moles de HCl">
                  <rect x={14} y={10} width={190} height={240} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.3} />
                  <ProbetaAcidoSketch x={44} y={42} w={36} />
                  <path d="M84,36 L84,210 Q84,220 94,220 L138,220 Q148,220 148,210 L148,36" fill="#fffef7" stroke={C.ink} strokeWidth={2} />
                  {ml > 0 && <rect x={86} y={218 - level} width={60} height={level} fill={`${solved ? C.tangent : C.curve}44`} />}
                  {[0, 25, 50, 75, 100].map((t) => (
                    <g key={t}>
                      <line x1={148} x2={156} y1={218 - (t / ML_MAX) * 168} y2={218 - (t / ML_MAX) * 168} stroke={C.muted} />
                      <text x={160} y={222 - (t / ML_MAX) * 168} fontSize={10} fill={C.muted}>
                        {t}
                      </text>
                    </g>
                  ))}
                  <text x={116} y={240} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.ink}>
                    {`${ml} mL vertidos`}
                  </text>

                  <rect x={212} y={10} width={254} height={240} rx={12} fill="#faf6ec" stroke={solved ? C.tangent : "#d9d0be"} strokeWidth={1.5} />
                  <text x={226} y={32} fontSize={11.5} fontWeight={600} fill={C.muted}>
                    HCl 36,5 % · d = 1,20 g/mL
                  </text>

                  {[
                    { y: 42, label: "Masa disolución (× 1,20)", val: `${plainRelation(solutionMass(ml))} g`, col: C.ink },
                    { y: 92, label: "Masa HCl puro (36,5 %)", val: `${plainRelation(hclMass(ml), 2)} g`, col: C.secant },
                    { y: 142, label: "Moles de HCl (÷ 36,5)", val: `n ${plainRelation(n, 2)} mol`, col: solved ? C.tangent : C.derivative },
                  ].map((row) => (
                    <g key={row.label}>
                      <rect x={224} y={row.y} width={230} height={42} rx={9} fill="#fffef7" stroke="#d9d0be" />
                      <text x={236} y={row.y + 16} fontSize={10.5} fill={C.muted}>
                        {row.label}
                      </text>
                      <text x={236} y={row.y + 34} fontSize={13} fontWeight={700} fill={row.col}>
                        {row.val}
                      </text>
                    </g>
                  ))}

                  <rect x={224} y={194} width={230} height={14} rx={7} fill="#fffef7" stroke="#d9d0be" />
                  {ratio > 0 && (
                    <rect x={224} y={194} width={ratio * 230} height={14} rx={7} fill={exactN ? C.tangent : n > TARGET_MOL ? C.curve : C.derivative} />
                  )}
                  <text x={339} y={230} textAnchor="middle" fontSize={11} fontWeight={600} fill={exactN ? C.tangent : C.muted}>
                    {exactN ? "0,60 mol exactos ✓" : "objetivo: 0,6 mol de HCl"}
                  </text>

                  <Scale x0={150} y={288} width={220} min={0} max={ML_MAX} step={ML_STEP} value={ml} label="ácido" unit="mL" color={C.point} onChange={(v) => setState((s) => (s.ml === v ? s : { ml: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

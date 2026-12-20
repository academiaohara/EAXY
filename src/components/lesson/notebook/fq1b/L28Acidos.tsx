"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { plainRelation } from "../format";
import { BuretaValoracionSketch, TazaCafeSketch } from "./tema7-sketches";

/** Física y Química 1.º Bachillerato · 07 Reacciones químicas · 3. Ácidos, bases y valoraciones. */

/** Reto: 10 mL de HCl 0,1 M (0,001 mol de H₃O⁺) diluidos hasta pH 2 → 100 mL. */
export const MOL_H = 0.001;
export const TARGET_PH = 2;
export const V_MIN = 10;
export const V_MAX = 200;
export const V_STEP = 10;

type State = { v: number; checked: boolean };
const INITIAL: State = { v: V_MIN, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.v === "number" && Number.isInteger(s.v) && s.v % V_STEP === 0 && s.v >= V_MIN && s.v <= V_MAX;
  return { v: ok ? (s.v as number) : V_MIN, checked: s.checked === true };
};

/** [H₃O⁺] en mol/L con V en mL, y su pH. */
export const hydronium = (ml: number) => MOL_H / (ml / 1000);
export const phOf = (ml: number) => -Math.log10(hydronium(ml));

export function checkDilution(ml: number) {
  const ph = phOf(ml);
  if (Math.abs(ph - TARGET_PH) < 1e-9) return { ok: true, message: "Conseguido: [H₃O⁺] = 0,001 mol / 0,1 L = 0,01 mol/L y pH = −log 0,01 = 2. Diluir 10 veces sube el pH una unidad." };
  return { ok: false, message: `Con ${ml} mL, [H₃O⁺] ${plainRelation(hydronium(ml), 4)} mol/L y pH ${plainRelation(ph, 2)}. ${ph < TARGET_PH ? "Aún es demasiado ácida: añade agua." : "Te has pasado de agua."}` };
}

/** Color aproximado del indicador universal según el pH. */
const PH_COLORS = ["#c0392b", "#d35400", "#e67e22", "#f1c40f", "#d4ac0d", "#a9cc3a", "#27ae60", "#1e8449", "#16a085", "#2471a3", "#1f4e99", "#4a3b8f", "#6c3483", "#5b2c6f"];
const phColor = (ph: number) => PH_COLORS[Math.max(0, Math.min(13, Math.floor(ph)))];

/** Curva de valoración ácido fuerte con base fuerte (esquemática). */
function titrationPath(x0: number, y0: number, w: number, h: number) {
  const pts = Array.from({ length: 61 }, (_, i) => {
    const u = i / 60;
    const ph = 7 + 6 * Math.tanh((u - 0.5) * 14);
    return `${(x0 + u * w).toFixed(1)},${(y0 + h - (ph / 14) * h).toFixed(1)}`;
  });
  return `M${pts.join(" L")}`;
}

export default function L28Acidos() {
  const [state, setState] = useNotebookState("fq1b-28", INITIAL, validate);
  const result = state.checked ? checkDilution(state.v) : null;
  const solved = result?.ok === true;
  const v = state.v;
  const ph = phOf(v);
  const exactPh = Math.abs(ph - TARGET_PH) < 1e-9;
  const level = (v / V_MAX) * 150;

  const pages: NotebookPage[] = [
    {
      title: "Fuertes y débiles",
      beats: 3,
      tutor: {
        say: ["Un ácido cede protones al agua; una base los acepta. La fuerza depende de cuánto se disocia."],
        doubts: [{ id: "diluido", label: "¿Débil es lo mismo que diluido?", message: "No: «débil» habla de cuánto se disocia; «diluido», de cuánto soluto hay. Puede haber un ácido fuerte muy diluido." }],
      },
    },
    {
      title: "Valoraciones",
      beats: 2,
      tutor: {
        say: ["Se añade una base de concentración conocida hasta neutralizar el ácido. En la equivalencia, los moles de H₃O⁺ y de OH⁻ son iguales."],
        doubts: [{ id: "indicador", label: "¿Cómo se ve la equivalencia?", message: "Con un indicador que cambia de color justo en el salto de pH, o con un pH-metro." }],
      },
    },
    {
      title: "Diluye hasta pH 2",
      done: solved,
      tutor: {
        say: ["Tienes 10 mL de HCl 0,1 M (pH 1). Añade agua hasta que el pH sea 2."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Los moles de H₃O⁺ no cambian al diluir: 0,001 mol. Para pH 2, [H₃O⁺] = 0,01 mol/L." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq1b-28" title="Ácidos, bases y valoraciones" level="Física y Química; 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; protones y pH">Fuertes y débiles</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Brønsted-Lowry: el ácido cede H⁺ y la base lo acepta. En agua el H⁺ forma H₃O⁺.</p>
                    <Formula tex="\text{pH} = -\log\,[\text{H}_3\text{O}^+]" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Un ácido fuerte (HCl) se disocia del todo: HCl 0,1 M tiene pH 1.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Uno débil (ácido acético) solo en parte: CH₃COOH 0,1 M tiene pH ≈ 2,9.</p>
                    <Note tone="blue">A 25 °C, pH + pOH = 14. pH 7 es neutro.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Escala de pH con un ácido fuerte y uno débil">
                    <rect x={18} y={14} width={444} height={292} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                    <rect x={32} y={24} width={220} height={22} rx={11} fill="#fffef7" stroke="#d9d0be" />
                    <text x={142} y={39} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                      Escala de pH (indicador universal)
                    </text>
                    <TazaCafeSketch x={418} y={50} w={44} />

                    {PH_COLORS.map((c, i) => (
                      <rect key={c} x={44 + i * 28} y={144} width={28} height={30} fill={c} opacity={0.82} />
                    ))}
                    {[
                      { p: 0, label: "0 ácido" },
                      { p: 7, label: "7 neutro" },
                      { p: 14, label: "14 básico" },
                    ].map((t) => (
                      <text key={t.p} x={44 + t.p * 28} y={194} textAnchor={t.p === 0 ? "start" : t.p === 14 ? "end" : "middle"} fontSize={11} fontWeight={600} fill={C.muted}>
                        {t.label}
                      </text>
                    ))}
                    {beat >= 1 && (
                      <g>
                        <line x1={72} x2={72} y1={110} y2={144} stroke={C.ink} strokeWidth={2} />
                        <rect x={38} y={84} width={76} height={24} rx={8} fill="#fffef7" stroke={C.ink} />
                        <text x={76} y={100} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.ink}>
                          HCl · pH 1
                        </text>
                      </g>
                    )}
                    {beat >= 2 && (
                      <g>
                        <line x1={44 + 2.9 * 28} x2={44 + 2.9 * 28} y1={180} y2={230} stroke={C.ink} strokeWidth={2} />
                        <rect x={54} y={230} width={154} height={26} rx={9} fill="#fffef7" stroke={C.ink} />
                        <text x={131} y={247} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.ink}>
                          {hsub("CH₃COOH · ≈ 2,9")}
                        </text>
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
              <PageHeading eyebrow="Explicar; el punto de equivalencia">Valoraciones</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="M_a \cdot V_a = M_b \cdot V_b" />
                    <p>Vale para un ácido y una base que intercambian un solo H⁺.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cerca de la equivalencia, una gota cambia el pH varias unidades. Con ácido y base fuertes, el salto está en pH 7.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Curva de valoración de un ácido fuerte con una base fuerte">
                    <rect x={18} y={14} width={444} height={292} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                    <BuretaValoracionSketch x={418} y={62} w={48} />
                    <rect x={54} y={38} width={352} height={232} rx={10} fill="#fffef7" stroke="#d9d0be" />
                    <line x1={74} y1={52} x2={74} y2={256} stroke={C.muted} />
                    <line x1={74} y1={256} x2={394} y2={256} stroke={C.muted} />
                    <text x={68} y={56} textAnchor="end" fontSize={10.5} fontWeight={600} fill={C.muted}>
                      pH 14
                    </text>
                    <text x={394} y={288} textAnchor="end" fontSize={11} fontWeight={600} fill={C.muted}>
                      volumen de base añadido
                    </text>
                    <path d={titrationPath(74, 52, 320, 204)} fill="none" stroke={C.curve} strokeWidth={2.4} />
                    {beat >= 1 && (
                      <g>
                        <line x1={74} x2={394} y1={154} y2={154} stroke="#d9d0be" strokeDasharray="4 3" />
                        <circle cx={234} cy={154} r={6} fill={C.derivative} stroke="#fffef7" strokeWidth={1.5} />
                        <rect x={246} y={136} width={144} height={24} rx={8} fill="#fffef7" stroke={C.derivative} />
                        <text x={318} y={152} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.derivative}>
                          equivalencia · pH 7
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
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Diluye hasta pH 2</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">En el matraz hay 10 mL de HCl 0,1 M. ¿Hasta qué volumen hay que diluirlo con agua para que el pH sea 2?</p>
                <p className="nb-caption">Arrastra el punto de la escala de volumen. El color del indicador universal y el pH cambian al diluir.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: volumen de dilución para que el pH sea 2">
                  <rect x={14} y={10} width={196} height={242} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.3} />
                  <path d="M58,42 L58,198 Q58,208 68,208 L156,208 Q166,208 166,198 L166,42" fill="#fffef7" stroke={C.ink} strokeWidth={2} />
                  <rect x={60} y={206 - level} width={104} height={level} fill={phColor(ph)} opacity={0.62} />
                  {[50, 100, 150, 200].map((m) => (
                    <line key={m} x1={154} x2={164} y1={206 - (m / V_MAX) * 150} y2={206 - (m / V_MAX) * 150} stroke={C.muted} />
                  ))}
                  <rect x={58} y={218} width={108} height={24} rx={8} fill="#fffef7" stroke="#d9d0be" />
                  <text x={112} y={234} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.ink}>
                    {`${v} mL`}
                  </text>

                  <rect x={218} y={10} width={248} height={242} rx={12} fill="#faf6ec" stroke={solved ? C.tangent : "#d9d0be"} strokeWidth={1.5} />
                  <text x={232} y={30} fontSize={11} fontWeight={600} fill={C.muted}>
                    Indicador y pH-metro
                  </text>
                  {[0, 1, 2, 3, 4].map((step) => (
                    <rect key={step} x={232 + step * 44} y={38} width={44} height={14} fill={PH_COLORS[step]} opacity={0.85} />
                  ))}
                  <line x1={232 + Math.min(5, ph) * 44} x2={232 + Math.min(5, ph) * 44} y1={34} y2={56} stroke={C.ink} strokeWidth={2.5} />

                  {[
                    { y: 68, label: "Moles conservados", val: "n(H₃O⁺) = 0,001 mol", col: C.ink },
                    { y: 118, label: "Concentración actual", val: `[H₃O⁺] ${plainRelation(hydronium(v), 4)} mol/L`, col: C.secant },
                    { y: 168, label: "pH = −log [H₃O⁺]", val: `pH ${plainRelation(ph, 2)}`, col: solved ? C.tangent : C.derivative },
                  ].map((row) => (
                    <g key={row.label}>
                      <rect x={230} y={row.y} width={224} height={42} rx={9} fill="#fffef7" stroke="#d9d0be" />
                      <text x={242} y={row.y + 16} fontSize={10.5} fill={C.muted}>
                        {row.label}
                      </text>
                      <text x={242} y={row.y + 34} fontSize={13} fontWeight={700} fill={row.col}>
                        {hsub(row.val)}
                      </text>
                    </g>
                  ))}

                  <text x={342} y={234} textAnchor="middle" fontSize={11} fontWeight={600} fill={exactPh ? C.tangent : C.muted}>
                    {exactPh ? "pH = 2,00 exacto ✓" : "objetivo: pH = 2"}
                  </text>

                  <Scale x0={150} y={288} width={228} min={V_MIN} max={V_MAX} step={V_STEP} value={v} label="volumen" unit="mL" color={C.point} onChange={(x) => setState((s) => (s.v === x ? s : { v: x, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

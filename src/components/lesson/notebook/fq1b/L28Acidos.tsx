"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { plainRelation } from "../format";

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
    return `${x0 + u * w},${y0 + h - (ph / 14) * h}`;
  });
  return `M${pts.join(" L")}`;
}

export default function L28Acidos() {
  const [state, setState] = useNotebookState("fq1b-28", INITIAL, validate);
  const result = state.checked ? checkDilution(state.v) : null;
  const solved = result?.ok === true;
  const v = state.v;
  const ph = phOf(v);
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
    <Notebook lessonId="fq1b-28" title="Ácidos, bases y valoraciones" level="Física y Química · 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · protones y pH">Fuertes y débiles</PageHeading>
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
                    {PH_COLORS.map((c, i) => (
                      <rect key={c} x={30 + i * 30} y={150} width={30} height={30} fill={c} opacity={0.75} />
                    ))}
                    {[0, 7, 14].map((t) => (
                      <text key={t} x={30 + t * 30} y={200} textAnchor="middle" fontSize={11} fill={C.muted}>
                        {t}
                      </text>
                    ))}
                    {beat >= 1 && (
                      <g>
                        <line x1={60} x2={60} y1={110} y2={150} stroke={C.ink} strokeWidth={2} />
                        <text x={60} y={102} textAnchor="middle" fontSize={12} fill={C.ink}>
                          HCl · 1
                        </text>
                      </g>
                    )}
                    {beat >= 2 && (
                      <g>
                        <line x1={30 + 2.9 * 30} x2={30 + 2.9 * 30} y1={190} y2={236} stroke={C.ink} strokeWidth={2} />
                        <text x={30 + 2.9 * 30} y={252} textAnchor="middle" fontSize={12} fill={C.ink}>
                          CH₃COOH · ≈ 2,9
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
              <PageHeading eyebrow="Explicar · el punto de equivalencia">Valoraciones</PageHeading>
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
                    <line x1={60} y1={40} x2={60} y2={260} stroke={C.muted} />
                    <line x1={60} y1={260} x2={440} y2={260} stroke={C.muted} />
                    <text x={50} y={44} textAnchor="end" fontSize={11} fill={C.muted}>
                      pH 14
                    </text>
                    <text x={440} y={282} textAnchor="end" fontSize={11} fill={C.muted}>
                      volumen de base
                    </text>
                    <path d={titrationPath(60, 40, 380, 220)} fill="none" stroke={C.curve} strokeWidth={2} />
                    {beat >= 1 && (
                      <g>
                        <circle cx={250} cy={150} r={6} fill={C.derivative} />
                        <text x={262} y={146} fontSize={12} fill={C.derivative}>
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
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Diluye hasta pH 2</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">En el matraz hay 10 mL de HCl 0,1 M. ¿Hasta qué volumen hay que diluirlo con agua para que el pH sea 2?</p>
                <p className="nb-caption">Arrastra el punto de la escala de volumen. El color del indicador universal y el pH cambian al diluir.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: volumen de dilución para que el pH sea 2">
                  <path d="M90,40 L90,200 Q90,210 100,210 L190,210 Q200,210 200,200 L200,40" fill="none" stroke={C.ink} strokeWidth={2} />
                  <rect x={92} y={208 - level} width={106} height={level} fill={phColor(ph)} opacity={0.55} />
                  <text x={145} y={232} textAnchor="middle" fontSize={12} fill={C.muted}>
                    {`${v} mL`}
                  </text>
                  <text x={330} y={90} textAnchor="middle" fontSize={13} fill={C.ink}>
                    n(H₃O⁺) = 0,001 mol
                  </text>
                  <text x={330} y={120} textAnchor="middle" fontSize={13} fill={C.ink}>
                    {`[H₃O⁺] ${plainRelation(hydronium(v), 4)} mol/L`}
                  </text>
                  <text x={330} y={160} textAnchor="middle" fontSize={18} fill={solved ? C.tangent : C.derivative}>
                    {`pH ${plainRelation(ph, 2)}`}
                  </text>
                  <Scale x0={150} y={280} width={228} min={V_MIN} max={V_MAX} step={V_STEP} value={v} label="volumen" unit="mL" color={C.point} onChange={(x) => setState((s) => (s.v === x ? s : { v: x, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

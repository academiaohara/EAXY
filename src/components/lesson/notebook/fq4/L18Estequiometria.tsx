"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { hsub } from "../svg-sub";
import { Magnesium, WaterEquation } from "./reacciones";
/** Física y Química 4.º ESO · 05 Reacciones químicas · 2. Cálculos estequiométricos. */

/** Reto: 2 Mg + O₂ → 2 MgO. ¿Cuánto magnesio hay que quemar para obtener 80 g de MgO? */
export const M_MG = 24;
export const M_MGO = 40;
export const TARGET_MGO = 80;

type State = { m: number; checked: boolean };
const INITIAL: State = { m: 24, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.m === "number" && Number.isInteger(s.m / 12) && s.m >= 12 && s.m <= 72;
  return { m: ok ? (s.m as number) : 24, checked: s.checked === true };
};

/** Masa de MgO (g) que da m gramos de Mg: n(Mg) = m/24 → n(MgO) = n(Mg) → m(MgO) = n · 40. */
export const mgoFrom = (m: number) => (m / M_MG) * M_MGO;

export function checkMagnesium(m: number) {
  const mgo = mgoFrom(m);
  if (mgo === TARGET_MGO) return { ok: true, message: "Conseguido: 48 g de Mg son 48 / 24 = 2 mol. Los coeficientes (2 : 2) dan 2 mol de MgO, y 2 · 40 = 80 g." };
  return { ok: false, message: `${m} g de Mg son ${num(m / M_MG)} mol, que dan ${num(m / M_MG)} mol de MgO: ${num(mgo)} g. Tienen que salir 80 g.` };
}

export default function L18Estequiometria() {
  const [state, setState] = useNotebookState("fq4-18", INITIAL, validate);
  const result = state.checked ? checkMagnesium(state.m) : null;
  const solved = result?.ok === true;
  const n = state.m / M_MG;

  const pages: NotebookPage[] = [
    {
      title: "La proporción de la ecuación",
      beats: 2,
      tutor: {
        say: ["Una ecuación ajustada dice en qué proporción de moles reaccionan las sustancias."],
        doubts: [{ id: "volumen", label: "¿Y en volumen?", message: "Para gases a la misma presión y temperatura, los coeficientes también dan la proporción en volumen." }],
      },
    },
    {
      title: "Método en tres pasos",
      beats: 3,
      tutor: {
        say: ["Para calcular cantidades en una reacción se pasa siempre por los moles."],
        doubts: [{ id: "gas", label: "¿Y si el dato es un gas?", message: "En condiciones normales, n = V / 22,4. Después se sigue igual." }],
      },
    },
    {
      title: "Pesa el magnesio",
      done: solved,
      tutor: {
        say: ["En 2 Mg + O₂ → 2 MgO, pesa el magnesio que hay que quemar para obtener 80 g de óxido."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Hazlo al revés: 80 g de MgO son 80 / 40 = 2 mol. ¿Cuántos moles de Mg hacen falta y cuánto pesan?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-18" title="Cálculos estequiométricos" level="Física y Química; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; coeficientes y moles">La proporción de la ecuación</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="2\,\text{H}_2 + \text{O}_2 \rightarrow 2\,\text{H}_2\text{O}" />
                    <p>2 mol de H₂ y 1 mol de O₂ dan 2 mol de H₂O.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con 4 g de H₂ (2 mol) salen 2 mol de agua: 2 · 18 = 36 g.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Proporción de moles en la formación del agua">
                    <WaterEquation show={beat >= 1} />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; gramos → moles → moles → gramos">Método en tres pasos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>1. Ajusta la ecuación y pasa el dato a moles: n = m / M.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>2. Usa los coeficientes: n(B) = n(A) · coef(B) / coef(A).</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>3. Pasa a lo que pide el problema: m = n · M, o V = n · 22,4 si es un gas en CN.</p>
                    <Note tone="green">En N₂ + 3 H₂ → 2 NH₃, 28 g de N₂ (1 mol) dan 2 mol de NH₃: 34 g.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cadena de gramos a moles y de moles a gramos">
                    <rect x={14} y={10} width={452} height={300} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.3} />
                    <rect x={28} y={22} width={300} height={22} rx={11} fill={`${C.curve}1c`} stroke={`${C.curve}55`} />
                    <text x={178} y={37} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.curve}>
                      {hsub("RUTA ESTEQUIOMÉTRICA · N₂ + 3 H₂ → 2 NH₃")}
                    </text>

                    {[
                      { text: "28 g N₂", step: "", col: C.ink },
                      { text: "1 mol N₂", step: "÷ 28", col: C.curve },
                      { text: "2 mol NH₃", step: "× 2/1", col: C.derivative },
                      { text: "34 g NH₃", step: "× 17", col: C.tangent },
                    ].map((box, i) => (
                      <g key={box.text} opacity={beat >= Math.max(0, i - 1) ? 1 : 0.16}>
                        <rect x={22 + i * 116} y={126} width={92} height={60} rx={9} fill="#faf6ec" stroke={box.col} strokeWidth={i === 3 ? 1.6 : 1.2} />
                        <text x={68 + i * 116} y={161} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={C.ink}>
                          {hsub(box.text)}
                        </text>
                        {i > 0 && (
                          <>
                            <Arrow x1={115 + (i - 1) * 116} y1={156} x2={136 + (i - 1) * 116} y2={156} color={box.col} />
                            <text x={125 + (i - 1) * 116} y={114} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={box.col}>
                              {box.step}
                            </text>
                          </>
                        )}
                      </g>
                    ))}

                    <rect x={54} y={224} width={372} height={50} rx={9} fill="#faf6ec" stroke="#d9d0be" />
                    <text x={240} y={246} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.ink}>
                      gramos → moles → coeficientes → gramos (o litros en CN)
                    </text>
                    <text x={240} y={264} textAnchor="middle" fontSize={11} fill={C.muted}>
                      nunca se comparan masas directamente sin pasar por moles
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Pesa el magnesio</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El magnesio arde: 2 Mg + O₂ → 2 MgO. ¿Cuántos gramos de magnesio hay que quemar para obtener 80 g de óxido de magnesio? (Mg = 24 g/mol, MgO = 40 g/mol)</p>
                <p className="nb-caption">Pulsa las piezas de magnesio para pesarlas. Para devolver una, púlsala en el plato. Hay oxígeno suficiente para que reaccione todo el magnesio.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" data-notebook-interactive aria-label="Reto: masa de magnesio para obtener 80 gramos de óxido">
                  <Magnesium mass={state.m} oxide={mgoFrom(state.m)} moles={n} change={(m) => setState({ m, checked: false })} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

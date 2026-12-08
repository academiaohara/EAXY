"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";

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
    <Notebook lessonId="fq4-18" title="Cálculos estequiométricos" level="Física y Química · 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · coeficientes y moles">La proporción de la ecuación</PageHeading>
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
                    {["2 mol H₂", "1 mol O₂", "2 mol H₂O"].map((t, i) => (
                      <g key={t}>
                        <rect x={40 + i * 150} y={130} width={110} height={50} rx={8} fill="#fffef7" stroke={i === 2 ? C.tangent : C.ink} />
                        <text x={95 + i * 150} y={160} textAnchor="middle" fontSize={14} fill={C.ink}>
                          {t}
                        </text>
                      </g>
                    ))}
                    {beat >= 1 && (
                      <text x={245} y={230} textAnchor="middle" fontSize={14} fill={C.tangent}>
                        4 g de H₂ → 36 g de H₂O
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · gramos → moles → moles → gramos">Método en tres pasos</PageHeading>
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
                    {["28 g N₂", "1 mol N₂", "2 mol NH₃", "34 g NH₃"].map((t, i) => (
                      <g key={t} opacity={beat >= Math.max(0, i - 1) ? 1 : 0.15}>
                        <rect x={20 + i * 116} y={140} width={96} height={46} rx={8} fill="#fffef7" stroke={i === 3 ? C.tangent : C.ink} />
                        <text x={68 + i * 116} y={168} textAnchor="middle" fontSize={13} fill={C.ink}>
                          {t}
                        </text>
                        {i > 0 && <Arrow x1={118 + (i - 1) * 116} y1={163} x2={134 + (i - 1) * 116} y2={163} color={C.muted} />}
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Pesa el magnesio</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El magnesio arde: 2 Mg + O₂ → 2 MgO. ¿Cuántos gramos de magnesio hay que quemar para obtener 80 g de óxido de magnesio? (Mg = 24, MgO = 40 g/mol)</p>
                <p className="nb-caption">Arrastra el punto de la escala de la balanza.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: masa de magnesio para obtener 80 gramos de óxido">
                  <rect x={120} y={170} width={240} height={60} rx={10} fill={`${C.muted}22`} stroke={C.ink} />
                  <rect x={170} y={185} width={140} height={30} rx={4} fill="#1d2a22" />
                  <text x={240} y={207} textAnchor="middle" fontSize={18} fontFamily="monospace" fill={solved ? "#7cf29a" : "#e9f5b0"}>
                    {`${state.m} g`}
                  </text>
                  {Array.from({ length: state.m / 12 }, (_, i) => (
                    <rect key={i} x={243 - (state.m / 12) * 15 + i * 30} y={150} width={24} height={14} rx={3} fill={`${C.muted}88`} stroke={C.ink} />
                  ))}
                  <text x={240} y={110} textAnchor="middle" fontSize={14} fill={C.ink}>
                    {`n(Mg) = ${num(n)} mol`}
                  </text>
                  <Scale x0={110} y={285} width={240} min={12} max={72} step={12} value={state.m} label="Mg" unit="g" color={C.ink} onChange={(m) => setState((s) => (s.m === m ? s : { m, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";

/** Física y Química 4.º ESO · 04 Formulación y nomenclatura · 1. Números de oxidación. */

/** Reto: número de oxidación del azufre en el H₂SO₄ (H: +1, O: −2). */
export const TARGET_S = 6;

type State = { x: number; checked: boolean };
const INITIAL: State = { x: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.x === "number" && Number.isInteger(s.x) && s.x >= -4 && s.x <= 8;
  return { x: ok ? (s.x as number) : 0, checked: s.checked === true };
};

/** Número con signo: +6, −2, 0. */
export const signed = (n: number) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : "0");
/** Suma de números de oxidación del H₂SO₄ con el azufre en x. */
export const sumH2SO4 = (x: number) => 2 * 1 + x + 4 * -2;

export function checkSulfur(x: number) {
  const s = sumH2SO4(x);
  if (s === 0) return { ok: true, message: "Conseguido: 2 · (+1) + (+6) + 4 · (−2) = 0. El azufre actúa con +6, el mayor de sus números de oxidación." };
  return { ok: false, message: `Con el azufre en ${signed(x)}: 2 · (+1) + (${signed(x)}) + 4 · (−2) = ${signed(s)}. En un compuesto neutro la suma tiene que dar 0.` };
}

/** Fórmula con el número de oxidación de cada átomo encima. */
function Atoms({ x, color }: { x: number | null; color: string }) {
  const atoms = [
    { el: "H", n: 1 },
    { el: "H", n: 1 },
    { el: "S", n: x },
    { el: "O", n: -2 },
    { el: "O", n: -2 },
    { el: "O", n: -2 },
    { el: "O", n: -2 },
  ];
  return (
    <g>
      {atoms.map((a, i) => (
        <g key={i}>
          <rect x={52 + i * 54} y={70} width={44} height={30} rx={6} fill={a.el === "S" ? `${color}22` : "#fffef7"} stroke={a.el === "S" ? color : C.muted} />
          <text x={74 + i * 54} y={91} textAnchor="middle" fontSize={15} fill={a.el === "S" ? color : C.ink}>
            {a.n === null ? "?" : signed(a.n)}
          </text>
          <text x={74 + i * 54} y={135} textAnchor="middle" fontSize={22} fill={C.ink}>
            {a.el}
          </text>
        </g>
      ))}
    </g>
  );
}

export default function L11Oxidacion() {
  const [state, setState] = useNotebookState("fq4-11", INITIAL, validate);
  const result = state.checked ? checkSulfur(state.x) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Qué es el número de oxidación",
      beats: 2,
      tutor: {
        say: ["El número de oxidación es la carga que tendría un átomo si todos sus enlaces fueran iónicos."],
        doubts: [{ id: "varios", label: "¿Un elemento tiene uno solo?", message: "No siempre: el hierro actúa con +2 o +3, y el cloro con −1, +1, +3, +5 o +7." }],
      },
    },
    {
      title: "Reglas básicas",
      beats: 2,
      tutor: {
        say: ["Unas pocas reglas fijas permiten calcular el número de oxidación que falta."],
        doubts: [{ id: "peroxido", label: "¿El oxígeno siempre es −2?", message: "Casi siempre. En los peróxidos (H₂O₂) es −1, y en el O₂ libre, 0." }],
      },
    },
    {
      title: "Calcula el azufre",
      done: solved,
      tutor: {
        say: ["En el ácido sulfúrico, H₂SO₄, el hidrógeno actúa con +1 y el oxígeno con −2. Ajusta el número de oxidación del azufre."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Suma 2 · (+1) y 4 · (−2). El azufre tiene que compensar lo que falte para llegar a 0." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-11" title="Números de oxidación" level="Física y Química · 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · cargas imaginarias">Qué es el número de oxidación</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Se escribe con signo: +3, −2. Dice cuántos electrones cede (+) o gana (−) el átomo al combinarse.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Sirve para formular y nombrar compuestos.</p>
                    <Note tone="blue">En el NaCl: Na +1, Cl −1.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Números de oxidación en el cloruro de sodio">
                    <text x={190} y={180} textAnchor="middle" fontSize={40} fill={C.ink}>
                      Na
                    </text>
                    <text x={290} y={180} textAnchor="middle" fontSize={40} fill={C.ink}>
                      Cl
                    </text>
                    {beat >= 1 && (
                      <>
                        <text x={190} y={120} textAnchor="middle" fontSize={20} fill={C.derivative}>
                          +1
                        </text>
                        <text x={290} y={120} textAnchor="middle" fontSize={20} fill={C.curve}>
                          −1
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · suma cero">Reglas básicas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Elemento libre: 0. Oxígeno: −2. Hidrógeno: +1. Alcalinos: +1. Alcalinotérreos: +2. Aluminio: +3. Flúor: −1.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En un compuesto neutro, la suma es 0; en un ion, su carga. En el CO₂:</p>
                    <Formula tex="x + 2 \cdot (-2) = 0 \;\Rightarrow\; x = +4" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Números de oxidación en el CO₂">
                    {["C", "O", "O"].map((el, i) => (
                      <g key={i}>
                        <text x={160 + i * 80} y={190} textAnchor="middle" fontSize={36} fill={C.ink}>
                          {el}
                        </text>
                        {beat >= (i === 0 ? 1 : 0) && (
                          <text x={160 + i * 80} y={130} textAnchor="middle" fontSize={18} fill={i === 0 ? C.tangent : C.curve}>
                            {i === 0 ? "+4" : "−2"}
                          </text>
                        )}
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Calcula el azufre</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">En el ácido sulfúrico, H₂SO₄, el hidrógeno actúa con +1 y el oxígeno con −2. ¿Con qué número de oxidación actúa el azufre?</p>
                <p className="nb-caption">Arrastra el punto de la escala del azufre.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: número de oxidación del azufre en el ácido sulfúrico">
                  <Atoms x={state.x} color={solved ? C.tangent : C.point} />
                  <Scale x0={110} y={240} width={240} min={-4} max={8} step={1} value={state.x} label="S" unit="" color={C.point} onChange={(x) => setState((s) => (s.x === x ? s : { x, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

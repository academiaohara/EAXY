"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { SulfurBalance } from "./formulacion";
import { hsub } from "../svg-sub";
import { Atom, Scales, Salt } from "./laboratorio";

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
    <Notebook lessonId="fq4-11" title="Números de oxidación" level="Física y Química; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; cargas imaginarias">Qué es el número de oxidación</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Se escribe con signo, por ejemplo +3 o −2. Para calcularlo, se asignan los electrones de cada enlace al átomo más electronegativo. Entre átomos iguales se reparten por igual.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Sirve para formular y nombrar compuestos.</p>
                    <Note tone="blue">En el NaCl: Na +1, Cl −1.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Números de oxidación en el cloruro de sodio">
                    <rect x={14} y={12} width={452} height={296} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.3} />
                    <rect x={28} y={24} width={250} height={22} rx={11} fill={`${C.derivative}1a`} stroke={`${C.derivative}55`} />
                    <text x={153} y={39} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.derivative}>
                      NÚMERO DE OXIDACIÓN · NaCl
                    </text>
                    <Atom x={428} y={48} w={36} h={36} />

                    <circle cx={154} cy={166} r={38} fill={`${C.derivative}14`} stroke={C.derivative} strokeWidth={1.6} />
                    <text x={154} y={178} textAnchor="middle" fontSize={32} fontWeight={700} fill={C.ink}>
                      Na
                    </text>

                    <circle cx={326} cy={166} r={38} fill={`${C.curve}14`} stroke={C.curve} strokeWidth={1.6} />
                    <text x={326} y={178} textAnchor="middle" fontSize={32} fontWeight={700} fill={C.ink}>
                      Cl
                    </text>

                    <path d="M180,130 Q240,92 298,128" fill="none" stroke={C.muted} strokeWidth={1.8} strokeDasharray="4 4" />
                    <polygon points="304,132 293,131 298,123" fill={C.muted} />
                    <text x={240} y={102} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.muted}>
                      {hsub("cede 1 e⁻")}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={122} y={76} width={64} height={30} rx={8} fill={`${C.derivative}20`} stroke={C.derivative} />
                        <text x={154} y={96} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.derivative}>
                          +1
                        </text>

                        <rect x={294} y={76} width={64} height={30} rx={8} fill={`${C.curve}20`} stroke={C.curve} />
                        <text x={326} y={96} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.curve}>
                          −1
                        </text>

                        <rect x={44} y={232} width={392} height={54} rx={10} fill="#faf6ec" stroke="#d9d0be" />
                        <Salt x={78} y={259} w={36} h={36} />
                        <text x={256} y={254} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.ink}>
                          +1 + (−1) = 0
                        </text>
                        <text x={256} y={274} textAnchor="middle" fontSize={11.5} fill={C.muted}>
                          cede electrones (+) · gana electrones (−)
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
              <PageHeading eyebrow="Explicar; suma cero">Reglas básicas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Elemento libre: 0. El oxígeno suele actuar con −2 y el hidrógeno con +1. Alcalinos: +1. Alcalinotérreos: +2. Aluminio: +3. Flúor: −1.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En un compuesto neutro, la suma es 0; en un ion, su carga. En el CO₂:</p>
                    <Formula tex="x + 2 \cdot (-2) = 0 \;\Rightarrow\; x = +4" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Números de oxidación en el CO₂">
                    <rect x={14} y={12} width={452} height={92} rx={11} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.2} />
                    <text x={28} y={34} fontSize={10.5} fontWeight={700} fill={C.curve}>
                      VALORES HABITUALES
                    </text>
                    {[
                      { k: "Libre", v: "0", col: C.muted },
                      { k: "O", v: "−2", col: C.curve },
                      { k: "H", v: "+1", col: C.derivative },
                      { k: "G1/G2/Al/F", v: "+1/+2/+3/−1", col: C.secant },
                    ].map((r, i) => (
                      <g key={r.k}>
                        <rect x={26 + i * 108} y={44} width={100} height={46} rx={8} fill="#faf6ec" stroke="#d9d0be" />
                        <text x={76 + i * 108} y={62} textAnchor="middle" fontSize={11} fontWeight={700} fill={C.ink}>
                          {r.k}
                        </text>
                        <text x={76 + i * 108} y={81} textAnchor="middle" fontSize={12} fontWeight={700} fill={r.col}>
                          {r.v}
                        </text>
                      </g>
                    ))}

                    <rect x={14} y={114} width={452} height={194} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.3} />
                    <text x={28} y={138} fontSize={12} fontWeight={700} fill={C.ink}>
                      {hsub("Ejemplo: CO₂ (suma = 0)")}
                    </text>
                    <Scales x={426} y={148} w={42} h={42} />

                    {["O", "C", "O"].map((el, i) => {
                      const cx = 148 + i * 92;
                      const known = beat >= (i === 1 ? 1 : 0);
                      const col = i === 1 ? C.tangent : C.curve;
                      return (
                        <g key={i}>
                          <rect x={cx - 24} y={154} width={48} height={28} rx={7} fill={known ? `${col}1c` : "#faf6ec"} stroke={known ? col : "#d9d0be"} />
                          <text x={cx} y={173} textAnchor="middle" fontSize={15} fontWeight={700} fill={known ? col : C.muted}>
                            {known ? (i === 1 ? "+4" : "−2") : "x"}
                          </text>
                          <circle cx={cx} cy={214} r={22} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.2} />
                          <text x={cx} y={222} textAnchor="middle" fontSize={24} fontWeight={700} fill={C.ink}>
                            {el}
                          </text>
                        </g>
                      );
                    })}

                    {beat >= 1 && (
                      <g>
                        <rect x={70} y={254} width={340} height={36} rx={9} fill={`${C.tangent}18`} stroke={C.tangent} />
                        <text x={240} y={277} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={C.tangent}>
                          x + 2 · (−2) = 0  ⇒  x = +4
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
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Calcula el azufre</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">En el ácido sulfúrico, H₂SO₄, el hidrógeno actúa con +1 y el oxígeno con −2. ¿Con qué número de oxidación actúa el azufre?</p>
                <p className="nb-caption">Equilibra los dos platillos. Las fichas amarillas muestran cuánto aporta el azufre a la suma. Pulsa una cantidad para sumarla a su número de oxidación.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" data-notebook-interactive aria-label="Reto: número de oxidación del azufre en el ácido sulfúrico">
                  <SulfurBalance value={state.x} update={(x) => setState({x,checked:false})} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

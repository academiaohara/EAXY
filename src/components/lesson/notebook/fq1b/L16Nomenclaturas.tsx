"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Arrow } from "../fq2/fuerzas";
import { IonBench, checkBench, validBench, type Bench, type Ion } from "../fq4/formula";

/** Física y Química 1.º Bachillerato · 04 Formulación inorgánica · 4. Nomenclaturas de composición y de Stock. */

export const CATIONS: Ion[] = [
  { sym: "Fe", q: 2, name: "hierro(II)" },
  { sym: "Fe", q: 3, name: "hierro(III)" },
];
export const ANIONS: Ion[] = [
  { sym: "SO₃", q: -2, name: "sulfito", poly: true },
  { sym: "SO₄", q: -2, name: "sulfato", poly: true },
];
/** Reto: tris(tetraoxidosulfato) de dihierro = sulfato de hierro(III), Fe₂(SO₄)₃. */
export const TARGET = { ci: 1, ai: 1 };
export const TARGET_NAME = "tris(tetraoxidosulfato) de dihierro";

type State = { b: Bench; checked: boolean };
const INITIAL: State = { b: { ci: 0, ai: 0, nc: 1, na: 1 }, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return validBench(s.b, CATIONS.length, ANIONS.length) ? { b: s.b, checked: s.checked === true } : INITIAL;
};

export function checkSystematic(b: Bench) {
  return checkBench(CATIONS, ANIONS, b, TARGET, {
    cation: "«Dihierro» y «tris» piden 2 Fe por cada 3 aniones 2−: cada hierro aporta +3. Cambia a hierro(III).",
    anion: "«Tetraoxido» son 4 oxígenos: el anión es SO₄²⁻, el sulfato.",
    ok: "Conseguido: Fe₂(SO₄)₃. En Stock, sulfato de hierro(III); en composición, tris(tetraoxidosulfato) de dihierro.",
  });
}

const PREFIXES = ["mono", "di", "tri", "tetra", "penta", "hexa", "hepta"];

export default function L16Nomenclaturas() {
  const [state, setState] = useNotebookState("fq1b-16", INITIAL, validate);
  const result = state.checked ? checkSystematic(state.b) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "La regla del aspa",
      beats: 2,
      tutor: {
        say: ["Para formular se escriben las cargas, se cruzan como subíndices y se simplifica."],
        doubts: [{ id: "simplificar", label: "¿Siempre se simplifica?", message: "En las sales y óxidos iónicos, sí. No en los peróxidos (H₂O₂, Na₂O₂) ni en fórmulas moleculares como N₂O₄." }],
      },
    },
    {
      title: "Composición y Stock",
      beats: 2,
      tutor: {
        say: ["La nomenclatura de composición cuenta átomos con prefijos; la de Stock da el número de oxidación en romanos."],
        doubts: [{ id: "na", label: "¿Por qué no se dice sodio(I)?", message: "Stock solo pone el romano cuando el elemento tiene más de un número de oxidación. El sodio solo tiene +1." }],
      },
    },
    {
      title: "Formula el tris(tetraoxidosulfato) de dihierro",
      done: solved,
      tutor: {
        say: [`Formula el ${TARGET_NAME} con los iones del banco.`],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Di- son 2 átomos de hierro; tris, 3 aniones; tetraoxido, 4 oxígenos en cada anión." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq1b-16" title="Nomenclaturas de composición y de Stock" level="Física y Química · 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · de las cargas a la fórmula">La regla del aspa</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Se escribe cada ion con su carga y el número de uno pasa a ser el subíndice del otro.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Después se simplifica y se comprueba que la suma de cargas es cero: 2 · (+3) + 3 · (−2) = 0.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Regla del aspa con el aluminio y el oxígeno">
                    <text x={170} y={110} textAnchor="middle" fontSize={40} fill={C.ink}>
                      Al
                    </text>
                    <text x={205} y={84} fontSize={20} fill={C.derivative}>
                      3+
                    </text>
                    <text x={310} y={110} textAnchor="middle" fontSize={40} fill={C.ink}>
                      O
                    </text>
                    <text x={335} y={84} fontSize={20} fill={C.curve}>
                      2−
                    </text>
                    {beat >= 1 && (
                      <g>
                        <Arrow x1={214} y1={94} x2={298} y2={214} color={C.derivative} width={2} />
                        <Arrow x1={350} y1={96} x2={232} y2={212} color={C.curve} width={2} />
                        <text x={240} y={240} textAnchor="middle" fontSize={40} fill={C.tangent}>
                          Al₂O₃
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
              <PageHeading eyebrow="Explicar · prefijos y romanos">Composición y Stock</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Composición: prefijos griegos con el número de átomos. Mono- se omite en el primer elemento. Para grupos se usan bis-, tris-, tetrakis-.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Stock: el número de oxidación en romanos, entre paréntesis, solo si el elemento tiene varios.</p>
                    <Note tone="blue">Fe₂O₃: trióxido de dihierro · óxido de hierro(III).</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un compuesto con sus dos nombres">
                    <text x={240} y={90} textAnchor="middle" fontSize={36} fill={C.ink}>
                      Fe₂O₃
                    </text>
                    <text x={240} y={150} textAnchor="middle" fontSize={17} fill={C.secant}>
                      trióxido de dihierro
                    </text>
                    {beat >= 1 && (
                      <text x={240} y={190} textAnchor="middle" fontSize={17} fill={C.derivative}>
                        óxido de hierro(III)
                      </text>
                    )}
                    <text x={240} y={270} textAnchor="middle" fontSize={12} fill={C.muted}>
                      {PREFIXES.map((p, i) => `${i + 1} ${p}`).join(" · ")}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Formula el tris(tetraoxidosulfato) de dihierro</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Formula el {TARGET_NAME}.</p>
                <p className="nb-caption">Pulsa el rótulo de un ion para cambiarlo y su fila para añadir iones. La barra compara las cargas.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label={`Reto: formular el ${TARGET_NAME}`}>
                  <IonBench cations={CATIONS} anions={ANIONS} value={state.b} onChange={(b) => setState({ b, checked: false })} done={solved} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

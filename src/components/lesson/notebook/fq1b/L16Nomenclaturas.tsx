"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { Arrow } from "../fq2/fuerzas";
import { IonBench, checkBench, validBench, type Bench, type Ion } from "../fq4/formula";
import { BalanzaPesasSketch, ClavoOxidoSketch, EtiquetaSketch } from "./tema4-sketches";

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
    <Notebook lessonId="fq1b-16" title="Nomenclaturas de composición y de Stock" level="Física y Química; 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; de las cargas a la fórmula">La regla del aspa</PageHeading>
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
                    <rect x={18} y={14} width={444} height={292} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                    <rect x={32} y={24} width={174} height={22} rx={11} fill="#fffef7" stroke="#d9d0be" />
                    <text x={119} y={39} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                      Cruce de cargas (aspa)
                    </text>
                    <BalanzaPesasSketch x={418} y={50} w={48} />

                    <rect x={106} y={64} width={104} height={64} rx={10} fill="#fffef7" stroke={C.derivative} />
                    <text x={150} y={108} textAnchor="middle" fontSize={36} fontWeight={700} fill={C.ink}>
                      Al
                    </text>
                    <text x={182} y={86} fontSize={19} fontWeight={700} fill={C.derivative}>
                      3+
                    </text>

                    <rect x={270} y={64} width={104} height={64} rx={10} fill="#fffef7" stroke={C.curve} />
                    <text x={312} y={108} textAnchor="middle" fontSize={36} fontWeight={700} fill={C.ink}>
                      O
                    </text>
                    <text x={340} y={86} fontSize={19} fontWeight={700} fill={C.curve}>
                      2−
                    </text>

                    {beat >= 1 && (
                      <g>
                        <Arrow x1={184} y1={122} x2={278} y2={206} color={C.derivative} width={2.2} />
                        <Arrow x1={296} y1={122} x2={202} y2={206} color={C.curve} width={2.2} />
                        <rect x={120} y={208} width={240} height={74} rx={12} fill="#fffef7" stroke={C.tangent} strokeWidth={1.6} />
                        <text x={240} y={250} textAnchor="middle" fontSize={34} fontWeight={700} fill={C.tangent}>
                          {hsub("Al₂O₃")}
                        </text>
                        <text x={240} y={272} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.muted}>
                          2 · (+3) + 3 · (−2) = 0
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
              <PageHeading eyebrow="Explicar; prefijos y romanos">Composición y Stock</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Composición: prefijos griegos con el número de átomos. Mono- se omite en el primer elemento. Para grupos se usan bis-, tris-, tetrakis-.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Stock: el número de oxidación en romanos, entre paréntesis, solo si el elemento tiene varios.</p>
                    <Note tone="blue">Fe₂O₃: trióxido de dihierro; óxido de hierro(III).</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un compuesto con sus dos nombres">
                    <rect x={18} y={14} width={444} height={292} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                    <ClavoOxidoSketch x={70} y={64} w={48} />
                    <EtiquetaSketch x={410} y={64} w={48} />

                    <rect x={156} y={32} width={168} height={60} rx={12} fill="#fffef7" stroke={C.ink} strokeWidth={1.4} />
                    <text x={240} y={73} textAnchor="middle" fontSize={34} fontWeight={700} fill={C.ink}>
                      {hsub("Fe₂O₃")}
                    </text>

                    <rect x={54} y={114} width={372} height={48} rx={10} fill="#fffef7" stroke={C.secant} strokeWidth={1.4} />
                    <text x={72} y={134} fontSize={10.5} fontWeight={700} fill={C.secant}>
                      COMPOSICIÓN (prefijos)
                    </text>
                    <text x={286} y={144} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.ink}>
                      trióxido de dihierro
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={54} y={176} width={372} height={48} rx={10} fill="#fffef7" stroke={C.derivative} strokeWidth={1.4} />
                        <text x={72} y={196} fontSize={10.5} fontWeight={700} fill={C.derivative}>
                          STOCK (n.º romanos)
                        </text>
                        <text x={286} y={206} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.ink}>
                          óxido de hierro(III)
                        </text>
                      </g>
                    )}

                    <rect x={36} y={248} width={408} height={34} rx={10} fill="#fffef7" stroke="#d9d0be" />
                    <text x={240} y={270} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.muted}>
                      {PREFIXES.map((p, i) => `${i + 1} ${p}`).join(" · ")}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Formula el tris(tetraoxidosulfato) de dihierro</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Formula el {TARGET_NAME}.</p>
                <p className="nb-caption">Pulsa el rótulo de un ion para cambiarlo y su fila para añadir iones. La barra compara las cargas.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label={`Reto: formular el ${TARGET_NAME}`}>
                  <IonBench cations={CATIONS} anions={ANIONS} value={state.b} onChange={(b) => setState({ b, checked: false })} done={solved} />
                  <g pointerEvents="none">
                    <text x={240} y={25} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.muted}>
                      {`Objetivo: ${TARGET_NAME}`}
                    </text>
                    <EtiquetaSketch x={62} y={282} w={44} opacity={0.9} />
                    <ClavoOxidoSketch x={418} y={282} w={44} opacity={0.9} />
                  </g>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

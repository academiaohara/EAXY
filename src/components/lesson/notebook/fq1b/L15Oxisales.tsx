"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Arrow } from "../fq2/fuerzas";
import { IonBench, checkBench, validBench, type Bench, type Ion } from "../fq4/formula";

/** Física y Química 1.º Bachillerato · 04 Formulación inorgánica · 3. Oxisales y sales ácidas. */

export const CATIONS: Ion[] = [
  { sym: "Na", q: 1, name: "sodio" },
  { sym: "Ca", q: 2, name: "calcio" },
];
export const ANIONS: Ion[] = [
  { sym: "CO₃", q: -2, name: "carbonato", poly: true },
  { sym: "HCO₃", q: -1, name: "hidrogenocarbonato", poly: true },
];
/** Reto: hidrogenocarbonato de calcio, Ca(HCO₃)₂. */
export const TARGET = { ci: 1, ai: 1 };

type State = { b: Bench; checked: boolean };
const INITIAL: State = { b: { ci: 0, ai: 0, nc: 1, na: 1 }, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return validBench(s.b, CATIONS.length, ANIONS.length) ? { b: s.b, checked: s.checked === true } : INITIAL;
};

export const checkBicarbonate = (b: Bench) =>
  checkBench(CATIONS, ANIONS, b, TARGET, {
    cation: "La sal es de calcio: cambia el catión.",
    anion: "El prefijo hidrogeno- indica que el anión conserva un H del ácido carbónico: HCO₃⁻, con carga 1−.",
    ok: "Conseguido: Ca(HCO₃)₂. El H₂CO₃ solo ha perdido un H, así que el anión es HCO₃⁻ y hacen falta dos para el Ca²⁺. Es la sal que endurece el agua.",
  });

/** Pérdida escalonada de H del ácido carbónico. */
const STEPS = [
  { f: "H₂CO₃", n: "ácido carbónico" },
  { f: "HCO₃⁻", n: "hidrogenocarbonato" },
  { f: "CO₃²⁻", n: "carbonato" },
];

export default function L15Oxisales() {
  const [state, setState] = useNotebookState("fq1b-15", INITIAL, validate);
  const result = state.checked ? checkBicarbonate(state.b) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Qué es una oxisal",
      beats: 2,
      tutor: {
        say: ["Una oxisal sale de un oxoácido al cambiar sus hidrógenos por un catión."],
        doubts: [{ id: "sufijo", label: "¿Cómo cambia el nombre?", message: "-ico pasa a -ato y -oso a -ito: ácido sulfúrico → sulfato; ácido hipocloroso → hipoclorito." }],
      },
    },
    {
      title: "Sales ácidas",
      beats: 2,
      tutor: {
        say: ["Si el ácido tiene varios hidrógenos, puede perder solo algunos. El anión que queda conserva H y da sales ácidas."],
        doubts: [{ id: "amonio", label: "¿Y el NH₄⁺?", message: "El ion amonio hace de catión como un metal: (NH₄)₂SO₄ es sulfato de amonio." }],
      },
    },
    {
      title: "Formula el hidrogenocarbonato de calcio",
      done: solved,
      tutor: {
        say: ["Formula el hidrogenocarbonato de calcio con los iones del banco."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Hidrogenocarbonato es HCO₃⁻, con carga 1−. El calcio es Ca²⁺." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq1b-15" title="Oxisales y sales ácidas" level="Física y Química · 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · del ácido a la sal">Qué es una oxisal</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Los hidrógenos del oxoácido se cambian por un catión. El anión se nombra con -ato (de un ácido -ico) o -ito (de un ácido -oso).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se cruzan las cargas, con el anión entre paréntesis si hay más de uno: Fe³⁺ y SO₄²⁻ dan Fe₂(SO₄)₃.</p>
                    <Note tone="blue">Aniones frecuentes: SO₄²⁻, NO₃⁻, CO₃²⁻, PO₄³⁻, ClO₄⁻, MnO₄⁻, Cr₂O₇²⁻.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Del ácido sulfúrico al sulfato de sodio">
                    <text x={130} y={140} textAnchor="middle" fontSize={30} fill={C.ink}>
                      H₂SO₄
                    </text>
                    <Arrow x1={200} y1={130} x2={270} y2={130} color={C.derivative} />
                    <text x={340} y={140} textAnchor="middle" fontSize={30} fill={C.ink}>
                      Na₂SO₄
                    </text>
                    <text x={130} y={180} textAnchor="middle" fontSize={13} fill={C.muted}>
                      ácido sulfúrico
                    </text>
                    <text x={340} y={180} textAnchor="middle" fontSize={13} fill={C.muted}>
                      sulfato de sodio
                    </text>
                    {beat >= 1 && (
                      <text x={240} y={250} textAnchor="middle" fontSize={22} fill={C.derivative}>
                        Fe₂(SO₄)₃ · sulfato de hierro(III)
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
              <PageHeading eyebrow="Explicar · hidrogeno-">Sales ácidas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El H₂CO₃, el H₂SO₄ o el H₃PO₄ pueden perder sus hidrógenos de uno en uno. Cada H que se va suma una carga negativa.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Los aniones que aún tienen H llevan el prefijo hidrogeno- (o dihidrogeno-): NaHCO₃, hidrogenocarbonato de sodio, el «bicarbonato».</p>
                    <Note tone="blue">H₂PO₄⁻ dihidrogenofosfato · HPO₄²⁻ hidrogenofosfato · PO₄³⁻ fosfato.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="El ácido carbónico pierde sus hidrógenos de uno en uno">
                    {STEPS.filter((_, i) => i <= beat + 1).map((s, i) => (
                      <g key={s.f}>
                        <text x={90 + i * 150} y={150} textAnchor="middle" fontSize={24} fill={i === 1 ? C.derivative : C.ink}>
                          {s.f}
                        </text>
                        <text x={90 + i * 150} y={180} textAnchor="middle" fontSize={12} fill={C.muted}>
                          {s.n}
                        </text>
                        {i > 0 && <Arrow x1={90 + (i - 1) * 150 + 46} y1={142} x2={90 + i * 150 - 46} y2={142} color={C.curve} />}
                        {i > 0 && (
                          <text x={90 + (i - 0.5) * 150} y={118} textAnchor="middle" fontSize={12} fill={C.curve}>
                            − H⁺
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
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Formula el hidrogenocarbonato de calcio</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Formula el hidrogenocarbonato de calcio.</p>
                <p className="nb-caption">Pulsa el rótulo de un ion para cambiarlo y su fila para añadir iones. La barra compara las cargas.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: formular el hidrogenocarbonato de calcio">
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

"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";

/** Física y Química 1.º Bachillerato · 04 Formulación inorgánica · 1. Números de oxidación y compuestos binarios. */

/** Reto: número de oxidación del cromo en el K₂Cr₂O₇: 2 · (+1) + 2x + 7 · (−2) = 0 → x = +6. */
export const TARGET = 6;
export const X_MIN = -3;
export const X_MAX = 7;

export const signed = (n: number) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : "0");
/** Suma de números de oxidación del K₂Cr₂O₇ si el cromo vale x. */
export const sumDichromate = (x: number) => 2 * 1 + 2 * x + 7 * -2;

type State = { x: number; checked: boolean };
const INITIAL: State = { x: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.x === "number" && Number.isInteger(s.x) && s.x >= X_MIN && s.x <= X_MAX;
  return { x: ok ? (s.x as number) : 0, checked: s.checked === true };
};

export function checkChromium(x: number) {
  const sum = sumDichromate(x);
  if (sum === 0) return { ok: true, message: "Conseguido: 2 · (+1) + 2 · (+6) + 7 · (−2) = 0. El cromo actúa con +6: el dicromato de potasio." };
  return { ok: false, message: `Con x = ${signed(x)} la suma es 2 · (+1) + 2 · (${signed(x)}) + 7 · (−2) = ${signed(sum)}. El compuesto es neutro: ${sum > 0 ? "baja" : "sube"} el número del cromo. Ojo: hay dos átomos de Cr.` };
}

/** Átomos del K₂Cr₂O₇ en fila, con su número de oxidación. */
const ATOMS = ["K", "K", "Cr", "Cr", "O", "O", "O", "O", "O", "O", "O"];
const AX = (i: number) => 60 + i * 36;

/** Ejemplo resuelto: H₂SO₄. */
const H2SO4 = [
  { s: "H", n: 2, q: 1 },
  { s: "S", n: 1, q: 6 },
  { s: "O", n: 4, q: -2 },
];

const FAMILIES = [
  { name: "Óxidos", ex: "Fe₂O₃ · óxido de hierro(III)" },
  { name: "Peróxidos", ex: "H₂O₂ · peróxido de hidrógeno" },
  { name: "Hidruros", ex: "CaH₂ · NH₃ (azano) · CH₄" },
  { name: "Sales binarias", ex: "FeCl₃ · Al₂S₃ · SF₆" },
];

export default function L13Oxidacion() {
  const [state, setState] = useNotebookState("fq1b-13", INITIAL, validate);
  const result = state.checked ? checkChromium(state.x) : null;
  const solved = result?.ok === true;
  const sum = sumDichromate(state.x);

  const pages: NotebookPage[] = [
    {
      title: "Número de oxidación",
      beats: 2,
      tutor: {
        say: ["El número de oxidación es la carga que tendría cada átomo si todos sus enlaces fueran iónicos."],
        doubts: [{ id: "h", label: "¿El H siempre es +1?", message: "Casi siempre. En los hidruros metálicos, como el NaH, el H es el más electronegativo y vale −1." }],
      },
    },
    {
      title: "Familias de binarios",
      beats: 2,
      tutor: {
        say: ["Los compuestos binarios tienen dos elementos. Se escribe primero el más electropositivo y se nombra al revés, con -uro u óxido."],
        doubts: [{ id: "hidracido", label: "¿HCl es cloruro de hidrógeno o ácido clorhídrico?", message: "Las dos cosas: en gas, cloruro de hidrógeno; disuelto en agua, ácido clorhídrico." }],
      },
    },
    {
      title: "Calcula el cromo del dicromato",
      done: solved,
      tutor: {
        say: ["En el K₂Cr₂O₇ el potasio vale +1 y el oxígeno −2. Ajusta el número de oxidación del cromo hasta que la suma sea cero."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Los dos K suman +2 y los siete O, −14. A los dos Cr les toca +12 entre ambos." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq1b-13" title="Números de oxidación y compuestos binarios" level="Física y Química · 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · reglas y neutralidad">Número de oxidación</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Elementos libres, 0. H, +1. O, −2 (−1 en peróxidos). Alcalinos, +1; alcalinotérreos, +2; Al, +3; F, −1.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En un compuesto neutro los números de oxidación suman 0; en un ion, su carga.</p>
                    <Formula tex="2\,(+1) + x + 4\,(-2) = 0 \;\Rightarrow\; x = +6" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Números de oxidación en el ácido sulfúrico">
                    {H2SO4.map((a, i) => (
                      <g key={a.s}>
                        <text x={150 + i * 90} y={170} textAnchor="middle" fontSize={40} fill={C.ink}>
                          {`${a.s}${a.n > 1 ? ["", "", "₂", "₃", "₄"][a.n] : ""}`}
                        </text>
                        {(a.s !== "S" || beat >= 1) && (
                          <text x={150 + i * 90} y={115} textAnchor="middle" fontSize={18} fill={a.s === "S" ? C.derivative : C.curve}>
                            {signed(a.q)}
                          </text>
                        )}
                        {a.s === "S" && beat === 0 && (
                          <text x={240} y={115} textAnchor="middle" fontSize={18} fill={C.derivative}>
                            x
                          </text>
                        )}
                      </g>
                    ))}
                    {beat >= 1 && (
                      <text x={240} y={240} textAnchor="middle" fontSize={15} fill={C.tangent}>
                        +2 + 6 − 8 = 0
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
              <PageHeading eyebrow="Explicar · dos elementos">Familias de binarios</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Óxidos (con O²⁻), peróxidos (con O₂²⁻) e hidruros (con H). Los no metálicos tienen nombres propios: NH₃, azano o amoniaco.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Sales binarias: metal y no metal, o dos no metales. El más electronegativo va detrás y se nombra con -uro.</p>
                    <Note tone="blue">Fórmula: se cruzan las cargas y se simplifica. Ca²⁺ y O²⁻ dan CaO, no Ca₂O₂.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Familias de compuestos binarios con ejemplos">
                    {FAMILIES.filter((_, i) => i < 3 || beat >= 1).map((f, i) => (
                      <g key={f.name}>
                        <rect x={40} y={50 + i * 60} width={400} height={44} rx={8} fill={`${i === 3 ? C.derivative : C.curve}18`} stroke={i === 3 ? C.derivative : C.curve} />
                        <text x={56} y={78 + i * 60} fontSize={14} fill={C.ink}>
                          {f.name}
                        </text>
                        <text x={190} y={78 + i * 60} fontSize={14} fill={C.muted}>
                          {f.ex}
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
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Calcula el cromo del dicromato</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">¿Con qué número de oxidación actúa el cromo en el dicromato de potasio, K₂Cr₂O₇?</p>
                <p className="nb-caption">Arrastra el punto de la escala: cambia el número de los dos átomos de cromo y la barra suma los de todos los átomos.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: número de oxidación del cromo en el dicromato de potasio">
                  {ATOMS.map((s, i) => {
                    const q = s === "K" ? 1 : s === "O" ? -2 : state.x;
                    const color = s === "Cr" ? (solved ? C.tangent : C.derivative) : s === "K" ? C.secant : C.curve;
                    return (
                      <g key={i}>
                        <circle cx={AX(i)} cy={100} r={15} fill={`${color}33`} stroke={color} />
                        <text x={AX(i)} y={105} textAnchor="middle" fontSize={12} fill={C.ink}>
                          {s}
                        </text>
                        <text x={AX(i)} y={70} textAnchor="middle" fontSize={12} fill={color}>
                          {signed(q)}
                        </text>
                      </g>
                    );
                  })}
                  <line x1={240} x2={240} y1={150} y2={210} stroke={C.ink} />
                  <rect x={sum >= 0 ? 240 : 240 + sum * 10} y={168} width={Math.abs(sum) * 10} height={22} fill={sum === 0 ? C.tangent : `${C.derivative}66`} />
                  <text x={240} y={232} textAnchor="middle" fontSize={15} fill={sum === 0 ? C.tangent : C.ink}>
                    {`suma = 2 · (+1) + 2 · (${signed(state.x)}) + 7 · (−2) = ${signed(sum)}`}
                  </text>
                  <Scale x0={170} y={290} width={200} min={X_MIN} max={X_MAX} step={1} value={state.x} label="cromo" unit="" color={C.derivative} onChange={(v) => setState((s) => (s.x === v ? s : { x: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

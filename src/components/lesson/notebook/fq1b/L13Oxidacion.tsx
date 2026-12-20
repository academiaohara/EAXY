"use client";

import { Control } from "../fq4/laboratorio";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";

import { BalanzaPesasSketch, ClavoOxidoSketch, SalCristalSketch } from "./tema4-sketches";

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
  return {
    ok: false,
    message: `Con x = ${signed(x)} la suma es 2 · (+1) + 2 · (${signed(x)}) + 7 · (−2) = ${signed(sum)}. El compuesto es neutro: ${sum > 0 ? "baja" : "sube"} el número del cromo. Ojo: hay dos átomos de Cr.`,
  };
}

/** Átomos del K₂Cr₂O₇ en fila, con su número de oxidación. */
const ATOMS = ["K", "K", "Cr", "Cr", "O", "O", "O", "O", "O", "O", "O"];
const AX = (i: number) => 62 + i * 35.6;

/** Ejemplo resuelto: H₂SO₄. */
const H2SO4 = [
  { s: "H", n: 2, q: 1, tot: "+2" },
  { s: "S", n: 1, q: 6, tot: "+6" },
  { s: "O", n: 4, q: -2, tot: "−8" },
];

const FAMILIES = [
  { name: "Óxidos", ex: "Fe₂O₃ · óxido de hierro(III)" },
  { name: "Peróxidos", ex: "H₂O₂ · peróxido de hidrógeno" },
  { name: "Hidruros", ex: "CaH₂ · NH₃ (azano); CH₄" },
  { name: "Sales binarias", ex: "FeCl₃ · Al₂S₃ · SF₆" },
];

export default function L13Oxidacion() {
  const [state, setState] = useNotebookState("fq1b-13", INITIAL, validate);
  const result = state.checked ? checkChromium(state.x) : null;
  const solved = result?.ok === true;
  const sum = sumDichromate(state.x);
  const barW = Math.min(180, Math.abs(sum) * 8);

  const pages: NotebookPage[] = [
    {
      title: "Número de oxidación",
      beats: 2,
      tutor: {
        say: ["El número de oxidación es la carga que tendría cada átomo si todos sus enlaces fueran iónicos."],
        doubts: [
          {
            id: "h",
            label: "¿El H siempre es +1?",
            message: "Casi siempre. En los hidruros metálicos, como el NaH, el H es el más electronegativo y vale −1.",
          },
        ],
      },
    },
    {
      title: "Familias de binarios",
      beats: 2,
      tutor: {
        say: ["Los compuestos binarios tienen dos elementos. Se escribe primero el más electropositivo y se nombra al revés, con -uro u óxido."],
        doubts: [
          {
            id: "hidracido",
            label: "¿HCl es cloruro de hidrógeno o ácido clorhídrico?",
            message: "Las dos cosas: en gas, cloruro de hidrógeno; disuelto en agua, ácido clorhídrico.",
          },
        ],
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
    <Notebook
      lessonId="fq1b-13"
      title="Números de oxidación y compuestos binarios"
      level="Física y Química; 1.º Bachillerato"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; reglas y neutralidad">Número de oxidación</PageHeading>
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
                    <rect x={18} y={14} width={444} height={292} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                    <rect x={32} y={24} width={220} height={22} rx={11} fill="#fffef7" stroke="#d9d0be" />
                    <text x={142} y={39} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                      {hsub("Cálculo en el H₂SO₄")}
                    </text>
                    <BalanzaPesasSketch x={418} y={50} w={48} />

                    {H2SO4.map((a, i) => {
                      const cx = 116 + i * 124;
                      const col = a.s === "S" ? C.derivative : C.curve;
                      return (
                        <g key={a.s}>
                          <rect x={cx - 48} y={78} width={96} height={138} rx={10} fill="#fffef7" stroke="#d9d0be" />
                          <rect x={cx - 26} y={88} width={52} height={24} rx={8} fill={`${col}18`} stroke={col} />
                          <text x={cx} y={105} textAnchor="middle" fontSize={14} fontWeight={700} fill={col}>
                            {a.s === "S" && beat === 0 ? "x" : signed(a.q)}
                          </text>
                          <text x={cx} y={156} textAnchor="middle" fontSize={36} fontWeight={700} fill={C.ink}>
                            {hsub(`${a.s}${a.n > 1 ? ["", "", "₂", "₃", "₄"][a.n] : ""}`)}
                          </text>
                          {(a.s !== "S" || beat >= 1) && <rect x={cx - 34} y={180} width={68} height={24} rx={8} fill="#faf6ec" stroke="#d9d0be" />}
                          {(a.s !== "S" || beat >= 1) && (
                            <text x={cx} y={196} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={col}>
                              {`total ${a.tot}`}
                            </text>
                          )}
                        </g>
                      );
                    })}

                    {beat >= 1 && (
                      <g>
                        <rect x={110} y={240} width={260} height={36} rx={12} fill="#fffef7" stroke={C.tangent} strokeWidth={1.5} />
                        <text x={240} y={263} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.tangent}>
                          +2 + 6 − 8 = 0 ✓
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
              <PageHeading eyebrow="Explicar; dos elementos">Familias de binarios</PageHeading>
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
                    <rect x={18} y={14} width={444} height={292} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                    <rect x={32} y={24} width={206} height={22} rx={11} fill="#fffef7" stroke="#d9d0be" />
                    <text x={135} y={39} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                      Familias de compuestos binarios
                    </text>
                    {FAMILIES.filter((_, i) => i < 3 || beat >= 1).map((f, i) => {
                      const col = i === 3 ? C.derivative : C.curve;
                      return (
                        <g key={f.name}>
                          <rect x={32} y={58 + i * 58} width={368} height={46} rx={10} fill="#fffef7" stroke={col} strokeWidth={1.4} />
                          <rect x={42} y={67 + i * 58} width={116} height={28} rx={7} fill={`${col}16`} />
                          <text x={100} y={85 + i * 58} textAnchor="middle" fontSize={13} fontWeight={700} fill={col}>
                            {f.name}
                          </text>
                          <text x={172} y={85 + i * 58} fontSize={13.5} fontWeight={600} fill={C.ink}>
                            {hsub(f.ex)}
                          </text>
                        </g>
                      );
                    })}
                    <ClavoOxidoSketch x={430} y={84} w={42} />
                    {beat >= 1 && <SalCristalSketch x={430} y={254} w={42} />}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Calcula el cromo del dicromato</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">¿Con qué número de oxidación actúa el cromo en el dicromato de potasio, K₂Cr₂O₇?</p>
                <p className="nb-caption">
                  Coloca una ficha de oxidación en los dos átomos de Cr. Busca que las contribuciones de K, Cr y O se compensen.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg
                  className="nb-graph"
                  viewBox="0 0 480 320"
                  role="group"
                  aria-label="Reto: número de oxidación del cromo en el dicromato de potasio"
                >
                  <rect x={14} y={10} width={452} height={122} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.3} />
                  <rect x={AX(2) - 17} y={20} width={70} height={68} rx={12} fill={C.derivative + "0d"} stroke={C.derivative} strokeDasharray="4 3" />
                  {ATOMS.map((s, i) => {
                    const q = s === "K" ? 1 : s === "O" ? -2 : state.x;
                    const color = s === "Cr" ? (solved ? C.tangent : C.derivative) : s === "K" ? C.secant : C.curve;
                    return (
                      <g key={i}>
                        <circle cx={AX(i)} cy={68} r={14.5} fill={`${color}33`} stroke={color} strokeWidth={1.5} />
                        <text x={AX(i)} y={72} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.ink}>
                          {s}
                        </text>
                        <text x={AX(i)} y={38} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={color}>
                          {signed(q)}
                        </text>
                      </g>
                    );
                  })}

                  {[
                    { x: 40, w: 96, text: "2 K: +2", color: C.secant },
                    { x: 162, w: 120, text: `2 Cr: ${signed(2 * state.x)}`, color: solved ? C.tangent : C.derivative },
                    { x: 308, w: 132, text: "7 O: −14", color: C.curve },
                  ].map((g) => (
                    <g key={g.text}>
                      <rect x={g.x} y={96} width={g.w} height={24} rx={8} fill="#fffef7" stroke={g.color} />
                      <text x={g.x + g.w / 2} y={112} textAnchor="middle" fontSize={11} fontWeight={600} fill={g.color}>
                        {g.text}
                      </text>
                    </g>
                  ))}

                  <rect x={14} y={140} width={452} height={118} rx={12} fill="#faf6ec" stroke={sum === 0 ? C.tangent : "#d9d0be"} strokeWidth={1.4} />
                  <rect x={54} y={158} width={372} height={24} rx={6} fill="#fffef7" stroke="#d9d0be" />
                  <line x1={240} x2={240} y1={150} y2={190} stroke={C.ink} strokeWidth={1.6} />
                  {sum !== 0 && <rect x={sum > 0 ? 240 : 240 - barW} y={160} width={barW} height={20} rx={4} fill={`${C.derivative}66`} />}
                  <text x={240} y={208} textAnchor="middle" fontSize={14} fontWeight={600} fill={sum === 0 ? C.tangent : C.ink}>
                    {`suma = 2 · (+1) + 2 · (${signed(state.x)}) + 7 · (−2) = ${signed(sum)}`}
                  </text>
                  <rect
                    x={166}
                    y={222}
                    width={148}
                    height={24}
                    rx={9}
                    fill={sum === 0 ? `${C.tangent}1c` : "#fffef7"}
                    stroke={sum === 0 ? C.tangent : "#d9d0be"}
                  />
                  <text x={240} y={238} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={sum === 0 ? C.tangent : C.curve}>
                    {sum === 0 ? "Compuesto neutro ✓" : sum > 0 ? "Baja el número del Cr" : "Sube el número del Cr"}
                  </text>

                  {Array.from({ length: X_MAX - X_MIN + 1 }, (_, i) => {
                    const v = X_MIN + i;
                    const cx = 40 + 40 * i;
                    const active = v === state.x;
                    const color = v < 0 ? C.curve : v > 0 ? C.derivative : C.muted;
                    return (
                      <Control key={v} label={`Asignar ${signed(v)} a ambos cromos`} act={() => setState({ x: v, checked: false })}>
                        <rect x={cx - 17} y={271} width={34} height={38} rx={9} fill={active ? color : color + "10"} stroke={color} />
                        <text x={cx} y={295} fontSize={15} fontWeight={700} textAnchor="middle" fill={active ? "white" : color}>
                          {signed(v)}
                        </text>
                      </Control>
                    );
                  })}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

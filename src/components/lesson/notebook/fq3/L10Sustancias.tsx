"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Rail } from "../fq2/atomo";
import { AtomBall, formula } from "./ciencia";

/** Física y Química 3.º ESO · 03 Elementos y compuestos químicos · 1. Elementos, compuestos y tipos de sustancias. */

/** Reto: reunir los átomos de una molécula de ácido sulfúrico, H₂SO₄. */
export const TARGET = { H: 2, S: 1, O: 4 };
const ELS = ["H", "S", "O"] as const;
type El = (typeof ELS)[number];
const MAX: Record<El, number> = { H: 4, S: 2, O: 6 };
const NAMES: Record<El, string> = { H: "hidrógeno", S: "azufre", O: "oxígeno" };

type State = { H: number; S: number; O: number; checked: boolean };
const INITIAL: State = { H: 1, S: 1, O: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const pick = (el: El) => {
    const v = s[el];
    return typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= MAX[el] ? v : INITIAL[el];
  };
  return { H: pick("H"), S: pick("S"), O: pick("O"), checked: s.checked === true };
};

export const sulfuric = (H: number, S: number, O: number) => formula([["H", H], ["S", S], ["O", O]]);

export function checkMolecule(H: number, S: number, O: number) {
  const f = sulfuric(H, S, O) || "nada";
  const counts: Record<El, number> = { H, S, O };
  const wrong = ELS.filter((el) => counts[el] !== TARGET[el]);
  if (wrong.length === 0) return { ok: true, message: "Conseguido: H₂SO₄ tiene 2 + 1 + 4 = 7 átomos de 3 elementos distintos. Es un compuesto: sus elementos siempre van en esa proporción." };
  return { ok: false, message: `Has formado ${f}. Revisa los átomos de ${wrong.map((el) => NAMES[el]).join(" y ")}: el subíndice dice cuántos hay de cada elemento, y sin subíndice hay uno.` };
}

export default function L10Sustancias() {
  const [state, setState] = useNotebookState("fq3-10", INITIAL, validate);
  const result = state.checked ? checkMolecule(state.H, state.S, state.O) : null;
  const solved = result?.ok === true;
  const set = (el: El) => (v: number) => setState((s) => (s[el] === v ? s : { ...s, [el]: v, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Elementos y compuestos",
      beats: 2,
      tutor: {
        say: ["Un elemento es un tipo de átomo. Una sustancia simple tiene un solo elemento; un compuesto, dos o más en proporción fija."],
        doubts: [{ id: "o2", label: "¿El O₂ es un compuesto?", message: "No: es una sustancia simple. Tiene dos átomos, pero los dos son de oxígeno." }],
      },
    },
    {
      title: "Átomos, moléculas e iones",
      beats: 3,
      tutor: {
        say: ["Las partículas de una sustancia pueden ser átomos sueltos, moléculas o redes de iones."],
        doubts: [{ id: "metales", label: "¿Y los metales?", message: "Forman redes de cationes rodeados de electrones libres. Lo verás con el enlace metálico." }],
      },
    },
    {
      title: "Reúne el ácido sulfúrico",
      done: solved,
      tutor: {
        say: ["Reúne los átomos de una molécula de ácido sulfúrico, H₂SO₄."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Lee la fórmula símbolo a símbolo: el número pequeño que sigue a cada uno es su cantidad de átomos." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-10" title="Elementos, compuestos y tipos de sustancias" level="Física y Química · 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · uno o varios elementos">Elementos y compuestos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una <strong>sustancia simple</strong> tiene átomos de un solo elemento: O₂, Fe, C.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Un <strong>compuesto</strong> une átomos de dos o más elementos en proporción fija: H₂O, CO₂. Se puede descomponer en sus elementos con una reacción química.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Sustancias simples y compuestos">
                    <AtomBall x={110} y={90} el="O" r={20} />
                    <AtomBall x={145} y={90} el="O" r={20} />
                    <text x={128} y={140} textAnchor="middle" fontSize={14} fill={C.ink}>
                      O₂ · simple
                    </text>
                    {beat >= 1 && (
                      <>
                        <AtomBall x={300} y={90} el="O" r={20} />
                        <AtomBall x={272} y={112} el="H" r={13} />
                        <AtomBall x={328} y={112} el="H" r={13} />
                        <text x={300} y={150} textAnchor="middle" fontSize={14} fill={C.ink}>
                          H₂O · compuesto
                        </text>
                        <AtomBall x={260} y={220} el="O" r={18} />
                        <AtomBall x={296} y={220} el="C" r={18} />
                        <AtomBall x={332} y={220} el="O" r={18} />
                        <text x={296} y={265} textAnchor="middle" fontSize={14} fill={C.ink}>
                          CO₂ · compuesto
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
              <PageHeading eyebrow="Explicar · cómo se agrupan">Átomos, moléculas e iones</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Los gases nobles son <strong>átomos sueltos</strong>: He, Ne, Ar.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Una <strong>molécula</strong> es un grupo definido de átomos unidos: O₂, H₂O, CO₂.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Los compuestos iónicos forman <strong>redes de iones</strong>, sin moléculas sueltas: NaCl.</p>
                    <Note tone="blue">La fórmula NaCl solo dice la proporción: un Na⁺ por cada Cl⁻.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Átomos sueltos, moléculas y red de iones">
                    {[
                      [60, 60],
                      [110, 95],
                      [70, 130],
                    ].map(([x, y], i) => (
                      <AtomBall key={i} x={x} y={y} el="He" r={14} />
                    ))}
                    {beat >= 1 &&
                      [
                        [200, 70],
                        [230, 125],
                      ].map(([x, y], i) => (
                        <g key={i}>
                          <AtomBall x={x} y={y} el="O" r={14} />
                          <AtomBall x={x + 26} y={y} el="O" r={14} />
                        </g>
                      ))}
                    {beat >= 2 &&
                      Array.from({ length: 16 }, (_, i) => (
                        <AtomBall key={i} x={330 + (i % 4) * 32} y={60 + Math.floor(i / 4) * 32} el={(i + Math.floor(i / 4)) % 2 ? "Cl" : "Na"} r={13} label={(i + Math.floor(i / 4)) % 2 ? "Cl⁻" : "Na⁺"} />
                      ))}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reúne el ácido sulfúrico</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Reúne los átomos que forman una molécula de ácido sulfúrico, H₂SO₄.</p>
                <p className="nb-caption">Arrastra los puntos de los tres carriles. La fórmula se escribe sola.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: átomos de una molécula de ácido sulfúrico">
                  {ELS.map((el, row) =>
                    Array.from({ length: state[el] }, (_, i) => <AtomBall key={`${el}${i}`} x={70 + i * 38} y={45 + row * 48} el={el} r={15} />),
                  )}
                  <text x={380} y={110} textAnchor="middle" fontSize={34} fill={solved ? C.tangent : C.ink}>
                    {sulfuric(state.H, state.S, state.O) || "—"}
                  </text>
                  <Rail x0={130} y={245} width={160} value={state.H} max={MAX.H} label="hidrógeno" color={C.muted} onChange={set("H")} />
                  <Rail x0={130} y={272} width={80} value={state.S} max={MAX.S} label="azufre" color={C.secant} onChange={set("S")} />
                  <Rail x0={130} y={299} width={240} value={state.O} max={MAX.O} label="oxígeno" color={C.derivative} onChange={set("O")} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Atom, ELEMENTS, ELEMENT_NAMES, Rail } from "../fq2/atomo";
import { charge, sub, sup } from "./ciencia";

/** Física y Química 3.º ESO · 02 El átomo y el sistema periódico · 2. Número atómico, másico e iones. */

/** Reto: construir el ion óxido del oxígeno-18, ¹⁸O²⁻ (8 p, 10 n, 10 e). */
export const TARGET = { p: 8, n: 10, e: 10 };
const MAX = 12;

type State = { p: number; n: number; e: number; checked: boolean };
const INITIAL: State = { p: 6, n: 6, e: 6, checked: false };
const ok = (v: unknown): v is number => typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= MAX;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { p: ok(s.p) ? s.p : INITIAL.p, n: ok(s.n) ? s.n : INITIAL.n, e: ok(s.e) ? s.e : INITIAL.e, checked: s.checked === true };
};

/** Símbolo completo ᴬ_Z X^q de una partícula con p protones, n neutrones y e electrones. */
export function notation(p: number, n: number, e: number) {
  const q = p - e;
  return { Z: p, A: p + n, q, text: p > 0 ? `${sup(p + n)}${sub(p)}${ELEMENTS[p]}${charge(q)}` : "—" };
}

export function checkIon(p: number, n: number, e: number) {
  const s = notation(p, n, e);
  if (p === TARGET.p && n === TARGET.n && e === TARGET.e) return { ok: true, message: "Conseguido: ¹⁸₈O²⁻ tiene 8 protones, 18 − 8 = 10 neutrones y 8 + 2 = 10 electrones." };
  if (p !== TARGET.p) return { ok: false, message: `Con ${p} protones el elemento es ${ELEMENT_NAMES[p] || "ninguno"}, no el oxígeno: el número atómico decide el elemento.` };
  if (s.A !== 18) return { ok: false, message: `A = p + n = ${p} + ${n} = ${s.A}; para el oxígeno-18 tiene que ser 18.` };
  const q = s.q === 0 ? "0" : s.q > 0 ? `+${s.q}` : `−${-s.q}`;
  return { ok: false, message: `Carga = p − e = 8 − ${e} = ${q}; tiene que ser −2.` };
}

export default function L06Iones() {
  const [state, setState] = useNotebookState("fq3-06", INITIAL, validate);
  const result = state.checked ? checkIon(state.p, state.n, state.e) : null;
  const solved = result?.ok === true;
  const s = notation(state.p, state.n, state.e);
  const set = (k: "p" | "n" | "e") => (v: number) => setState((st) => (st[k] === v ? st : { ...st, [k]: v, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Z y A",
      beats: 2,
      tutor: {
        say: ["El número atómico Z cuenta los protones; el número másico A, protones y neutrones juntos."],
        doubts: [{ id: "electrones", label: "¿Y los electrones?", message: "Su masa es unas 1800 veces menor que la de un protón: casi no cuentan en la masa. En un átomo neutro hay tantos como protones." }],
      },
    },
    {
      title: "Iones",
      beats: 2,
      tutor: {
        say: ["Un ion es un átomo que ha ganado o perdido electrones. Los protones no cambian."],
        doubts: [{ id: "protones", label: "¿Por qué no gana protones?", message: "Los protones están en el núcleo, muy unidos. En las reacciones químicas solo se ganan o pierden electrones de la corteza." }],
      },
    },
    {
      title: "Construye el ion óxido",
      done: solved,
      tutor: {
        say: ["Construye el ion ¹⁸O²⁻: oxígeno-18 que ha ganado dos electrones."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "El oxígeno tiene Z = 8. Con A = 18 te faltan los neutrones, y una carga −2 significa dos electrones más que protones." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-06" title="Número atómico, másico e iones" level="Física y Química · 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · contar partículas">Z y A</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El <strong>número atómico Z</strong> es el número de protones. Define el elemento: si cambia Z, cambia el elemento.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El <strong>número másico A</strong> suma protones y neutrones:</p>
                    <Formula tex="A = Z + N \qquad {}^{23}_{11}\text{Na}:\ 11\ \text{p},\ 12\ \text{n},\ 11\ \text{e}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Átomo de sodio-23 con su símbolo">
                    <Atom cx={170} cy={160} protons={11} neutrons={beat >= 1 ? 12 : 0} electrons={11} scale={0.8} />
                    <text x={380} y={170} textAnchor="middle" fontSize={34} fill={C.ink}>
                      {beat >= 1 ? `${sup(23)}${sub(11)}Na` : `${sub(11)}Na`}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · ganar o perder electrones">Iones</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si pierde electrones queda positivo: <strong>catión</strong> (Na⁺, Ca²⁺).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si gana electrones queda negativo: <strong>anión</strong> (Cl⁻, O²⁻).</p>
                    <Formula tex="\text{carga} = \text{protones} - \text{electrones}" />
                    <Note tone="blue">Ca²⁺: 20 protones y 18 electrones.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Sodio que pierde un electrón y cloro que gana uno">
                    <Atom cx={120} cy={150} protons={11} neutrons={0} electrons={10} scale={0.65} />
                    <text x={120} y={290} textAnchor="middle" fontSize={20} fill={C.derivative}>
                      Na⁺ · 11 p, 10 e
                    </text>
                    {beat >= 1 && (
                      <>
                        <Atom cx={360} cy={150} protons={17} neutrons={0} electrons={18} scale={0.65} />
                        <text x={360} y={290} textAnchor="middle" fontSize={20} fill={C.curve}>
                          Cl⁻ · 17 p, 18 e
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Construye el ion óxido</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Construye el ion ¹⁸O²⁻: un átomo de oxígeno-18 que ha ganado dos electrones.</p>
                <p className="nb-caption">Arrastra los puntos de los tres carriles. El símbolo se escribe solo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((st) => ({ ...st, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: construir el ion oxígeno-18 con carga menos dos">
                  <Atom cx={150} cy={115} protons={state.p} neutrons={state.n} electrons={state.e} scale={0.62} />
                  <text x={370} y={110} textAnchor="middle" fontSize={34} fill={solved ? C.tangent : C.ink}>
                    {s.text}
                  </text>
                  <text x={370} y={140} textAnchor="middle" fontSize={13} fill={C.muted}>
                    {state.p > 0 ? `${ELEMENT_NAMES[state.p]} · A = ${s.A}` : "sin protones no hay elemento"}
                  </text>
                  <Rail x0={130} y={245} width={240} value={state.p} max={MAX} label="protones" color={C.derivative} onChange={set("p")} />
                  <Rail x0={130} y={272} width={240} value={state.n} max={MAX} label="neutrones" color={C.muted} onChange={set("n")} />
                  <Rail x0={130} y={299} width={240} value={state.e} max={MAX} label="electrones" color={C.curve} onChange={set("e")} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

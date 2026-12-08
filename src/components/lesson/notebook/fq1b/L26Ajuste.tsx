"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Rail } from "../fq2/atomo";

/** Física y Química 1.º Bachillerato · 07 Reacciones químicas · 1. Ajuste de ecuaciones y estequiometría. */

/** Reto: Fe₂O₃ + 3 CO → 2 Fe + 3 CO₂ (alto horno). Coeficientes en el orden a Fe₂O₃, b CO, c Fe, d CO₂. */
export const TARGET = [1, 3, 2, 3] as const;
export const MAX_COEF = 6;
const SPECIES = ["Fe₂O₃", "CO", "Fe", "CO₂"];

type Coefs = [number, number, number, number];
type State = { k: Coefs; checked: boolean };
const INITIAL: State = { k: [1, 1, 1, 1], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.k) && s.k.length === 4 && s.k.every((v) => typeof v === "number" && Number.isInteger(v) && v >= 1 && v <= MAX_COEF);
  return ok ? { k: s.k as Coefs, checked: s.checked === true } : INITIAL;
};

/** Átomos de Fe, C y O a cada lado. */
export function tally([a, b, c, d]: readonly number[]) {
  return {
    Fe: [2 * a, c],
    C: [b, d],
    O: [3 * a + b, 2 * d],
  } as Record<"Fe" | "C" | "O", [number, number]>;
}

const gcd = (x: number, y: number): number => (y === 0 ? x : gcd(y, x % y));

export function checkFurnace(k: readonly number[]) {
  const t = tally(k);
  const off = (Object.keys(t) as ("Fe" | "C" | "O")[]).filter((el) => t[el][0] !== t[el][1]);
  if (off.length > 0) return { ok: false, message: `Aún no cuadran: ${off.map((el) => `${el} (${t[el][0]} a la izquierda y ${t[el][1]} a la derecha)`).join(", ")}.` };
  if (k.reduce(gcd) !== 1) return { ok: false, message: "Está ajustada, pero los coeficientes se pueden simplificar: usa los enteros más pequeños." };
  return { ok: true, message: "Conseguido: Fe₂O₃ + 3 CO → 2 Fe + 3 CO₂. Cada CO toma un O del óxido y sale como CO₂." };
}

const coefText = (n: number) => (n === 1 ? "" : `${n} `);

export default function L26Ajuste() {
  const [state, setState] = useNotebookState("fq1b-26", INITIAL, validate);
  const result = state.checked ? checkFurnace(state.k) : null;
  const solved = result?.ok === true;
  const t = tally(state.k);
  const set = (i: number) => (v: number) =>
    setState((s) => (s.k[i] === v || v < 1 ? s : { k: s.k.map((x, j) => (j === i ? v : x)) as Coefs, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Ajustar una ecuación",
      beats: 3,
      tutor: {
        say: ["En una reacción los átomos se reorganizan, pero no aparecen ni desaparecen."],
        doubts: [{ id: "subindices", label: "¿Puedo cambiar un subíndice?", message: "No: un subíndice cambia la sustancia. H₂O₂ no es agua. Solo se tocan los coeficientes." }],
      },
    },
    {
      title: "Proporciones en moles",
      beats: 2,
      tutor: {
        say: ["Una ecuación ajustada es una receta en moles: los coeficientes son las proporciones."],
        doubts: [{ id: "volumen", label: "¿Y en volumen?", message: "Para gases en las mismas condiciones los coeficientes también son proporciones de volumen (Avogadro)." }],
      },
    },
    {
      title: "Ajusta el alto horno",
      done: solved,
      tutor: {
        say: ["En el alto horno el monóxido de carbono reduce el óxido de hierro(III). Ajusta los coeficientes."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Empieza por el Fe, que solo aparece una vez a cada lado. Después el C y deja el O para el final." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq1b-26" title="Ajuste de ecuaciones y estequiometría" level="Física y Química · 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · conservar los átomos">Ajustar una ecuación</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Ley de Lavoisier: la masa se conserva porque se conservan los átomos de cada elemento.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se ajusta con coeficientes delante de cada fórmula, empezando por los elementos que aparecen en una sola sustancia a cada lado.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Al final se comprueba elemento a elemento y se simplifica si todos los coeficientes tienen un divisor común.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ajuste de la combustión del propano">
                    <text x={240} y={90} textAnchor="middle" fontSize={22} fill={C.ink}>
                      {beat >= 1 ? "C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O" : "C₃H₈ + O₂ → CO₂ + H₂O"}
                    </text>
                    {beat >= 1 &&
                      [
                        { el: "C", l: 3, r: 3 },
                        { el: "H", l: 8, r: 8 },
                        { el: "O", l: 10, r: 10 },
                      ].map((row, i) => (
                        <g key={row.el}>
                          <text x={150} y={150 + i * 36} textAnchor="end" fontSize={15} fill={C.ink}>
                            {row.el}
                          </text>
                          <text x={200} y={150 + i * 36} textAnchor="middle" fontSize={15} fill={C.derivative}>
                            {row.l}
                          </text>
                          <text x={260} y={150 + i * 36} textAnchor="middle" fontSize={15} fill={C.muted}>
                            =
                          </text>
                          <text x={320} y={150 + i * 36} textAnchor="middle" fontSize={15} fill={C.derivative}>
                            {row.r}
                          </text>
                        </g>
                      ))}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · la receta">Proporciones en moles</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\dfrac{n_A}{a} = \dfrac{n_B}{b}" />
                    <p>a y b son los coeficientes de A y B en la ecuación ajustada.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con 2 mol de propano: 10 mol de O₂, 6 mol de CO₂ y 8 mol de H₂O. Para gramos, se multiplica cada cantidad por su masa molar.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Moles de cada sustancia al quemar propano">
                    {[
                      { f: "C₃H₈", k: 1 },
                      { f: "O₂", k: 5 },
                      { f: "CO₂", k: 3 },
                      { f: "H₂O", k: 4 },
                    ].map((sp, i) => (
                      <g key={sp.f}>
                        <rect x={60 + i * 100} y={200 - sp.k * 2 * 14} width={60} height={sp.k * 2 * 14} fill={`${i < 2 ? C.curve : C.derivative}44`} stroke={i < 2 ? C.curve : C.derivative} opacity={beat >= 1 ? 1 : 0.25} />
                        <text x={90 + i * 100} y={224} textAnchor="middle" fontSize={14} fill={C.ink}>
                          {sp.f}
                        </text>
                        <text x={90 + i * 100} y={248} textAnchor="middle" fontSize={12} fill={C.muted}>
                          {beat >= 1 ? `${sp.k * 2} mol` : `${sp.k}`}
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
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Ajusta el alto horno</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Ajusta la reducción del óxido de hierro(III) en el alto horno: Fe₂O₃ + CO → Fe + CO₂.</p>
                <p className="nb-caption">Arrastra el punto de cada carril para cambiar los coeficientes. La tabla cuenta los átomos a cada lado.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: coeficientes de la reducción del óxido de hierro">
                  <text x={240} y={40} textAnchor="middle" fontSize={20} fill={solved ? C.tangent : C.ink}>
                    {`${coefText(state.k[0])}Fe₂O₃ + ${coefText(state.k[1])}CO → ${coefText(state.k[2])}Fe + ${coefText(state.k[3])}CO₂`}
                  </text>
                  {(["Fe", "C", "O"] as const).map((el, i) => {
                    const [l, r] = t[el];
                    return (
                      <g key={el}>
                        <text x={170} y={78 + i * 24} textAnchor="end" fontSize={14} fill={C.ink}>
                          {el}
                        </text>
                        <text x={210} y={78 + i * 24} textAnchor="middle" fontSize={14} fill={l === r ? C.tangent : C.curve}>
                          {l}
                        </text>
                        <text x={250} y={78 + i * 24} textAnchor="middle" fontSize={14} fill={C.muted}>
                          {l === r ? "=" : "≠"}
                        </text>
                        <text x={290} y={78 + i * 24} textAnchor="middle" fontSize={14} fill={l === r ? C.tangent : C.curve}>
                          {r}
                        </text>
                      </g>
                    );
                  })}
                  {SPECIES.map((sp, i) => (
                    <Rail key={sp} x0={150} y={164 + i * 38} width={200} value={state.k[i]} max={MAX_COEF} label={sp} color={i < 2 ? C.curve : C.derivative} onChange={set(i)} />
                  ))}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

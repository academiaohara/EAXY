"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { Scale, num } from "../fq2/movimiento";
import { Beaker } from "../fq2/energia";

/** Física y Química 3.º ESO · 05 Disoluciones · 1. Concentración de una disolución. */

/** Reto: 11,7 g de NaCl (M = 58,5 g/mol) enrasados hasta que la disolución sea 1 mol/L. */
export const SALT_G = 11.7;
export const M_NACL = 58.5;

type State = { V: number; checked: boolean };
const INITIAL: State = { V: 500, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.V === "number" && Number.isInteger(s.V / 50) && s.V >= 100 && s.V <= 500;
  return { V: ok ? (s.V as number) : 500, checked: s.checked === true };
};

/** Molaridad (mol/L) de m gramos de soluto de masa molar M en V mililitros de disolución. */
export const molarity = (m: number, M: number, VmL: number) => m / M / (VmL / 1000);

export function checkMolarity(V: number) {
  const c = molarity(SALT_G, M_NACL, V);
  if (Math.abs(c - 1) < 1e-9) return { ok: true, message: "Conseguido: n = 11,7 / 58,5 = 0,2 mol, y 0,2 mol / 0,2 L = 1 mol/L." };
  return { ok: false, message: `Con ${V} mL la molaridad es 0,2 mol / ${num(V / 1000, 3)} L ${plainRelation(c, 3)} mol/L; tiene que ser 1 mol/L. ${c < 1 ? "Hay demasiada agua." : "Falta agua."}` };
}

export default function L21Concentracion() {
  const [state, setState] = useNotebookState("fq3-21", INITIAL, validate);
  const result = state.checked ? checkMolarity(state.V) : null;
  const solved = result?.ok === true;
  const c = molarity(SALT_G, M_NACL, state.V);

  const pages: NotebookPage[] = [
    {
      title: "Soluto, disolvente y disolución",
      beats: 2,
      tutor: {
        say: ["Una disolución es una mezcla homogénea: el soluto se disuelve en el disolvente, casi siempre agua."],
        doubts: [{ id: "concentrada", label: "¿Concentrada o diluida?", message: "Son palabras útiles, pero para trabajar hace falta un número: la concentración." }],
      },
    },
    {
      title: "Formas de expresar la concentración",
      beats: 3,
      tutor: {
        say: ["La concentración relaciona el soluto con la disolución entera, no solo con el disolvente."],
        doubts: [{ id: "grado", label: "¿Qué es el grado alcohólico?", message: "El % en volumen de alcohol: 12 % vol son 12 mL de alcohol por cada 100 mL de bebida." }],
      },
    },
    {
      title: "Enrasa hasta 1 mol/L",
      done: solved,
      tutor: {
        say: ["En el matraz hay 11,7 g de sal. Añade agua hasta que la disolución sea 1 mol/L."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Primero pasa los gramos a moles con M = 58,5 g/mol. Luego, ¿en cuántos litros hay que repartirlos para tener 1 mol por litro?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-21" title="Concentración de una disolución" level="Física y Química · 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · las partes de una disolución">Soluto, disolvente y disolución</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El <strong>soluto</strong> es lo que se disuelve y está en menor cantidad; el <strong>disolvente</strong>, donde se disuelve.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con la misma sal y más agua, la disolución es más diluida: la concentración baja.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="La misma sal en poca y en mucha agua">
                    <Beaker x={150} y={240} fill={0.35} color={C.curve} label="20 g de sal · 100 mL" />
                    {Array.from({ length: 10 }, (_, i) => (
                      <circle key={i} cx={122 + (i % 5) * 14} cy={222 - Math.floor(i / 5) * 14} r={3} fill={C.secant} />
                    ))}
                    {beat >= 1 && (
                      <>
                        <Beaker x={330} y={240} fill={0.9} color={C.curve} label="20 g de sal · 300 mL" />
                        {Array.from({ length: 10 }, (_, i) => (
                          <circle key={i} cx={302 + (i % 5) * 14} cy={222 - Math.floor(i / 5) * 38} r={3} fill={C.secant} />
                        ))}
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
              <PageHeading eyebrow="Explicar · soluto / disolución">Formas de expresar la concentración</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\%\ \text{masa} = \dfrac{\text{g de soluto}}{\text{g de disolución}} \cdot 100" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\text{g/L} = \dfrac{\text{g de soluto}}{\text{L de disolución}}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="M = \dfrac{\text{moles de soluto}}{\text{L de disolución}}" />
                    <Note tone="blue">15 g de azúcar en 250 mL: 15 / 0,25 = 60 g/L.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tres maneras de medir la concentración">
                    {["% en masa", "g/L", "mol/L"].map((t, i) => (
                      <g key={t} opacity={beat >= i ? 1 : 0.15}>
                        <rect x={60 + i * 130} y={120} width={110} height={60} rx={10} fill="#fffef7" stroke={[C.secant, C.curve, C.tangent][i]} strokeWidth={2} />
                        <text x={115 + i * 130} y={156} textAnchor="middle" fontSize={16} fill={C.ink}>
                          {t}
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
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Enrasa hasta 1 mol/L</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">En un matraz hay 11,7 g de cloruro de sodio (M = 58,5 g/mol). ¿Hasta qué volumen hay que añadir agua para que la disolución sea 1 mol/L?</p>
                <p className="nb-caption">Arrastra el punto de la escala de volumen: el nivel del matraz sube o baja.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: volumen de disolución para 1 mol por litro">
                  <Beaker x={150} y={240} fill={state.V / 520} color={solved ? C.tangent : C.curve} label={`${state.V} mL`} />
                  <text x={340} y={110} textAnchor="middle" fontSize={15} fill={C.muted}>
                    11,7 g de NaCl = 0,2 mol
                  </text>
                  <text x={340} y={150} textAnchor="middle" fontSize={24} fill={solved ? C.tangent : C.ink}>
                    {`M ${plainRelation(c, 3)} mol/L`}
                  </text>
                  <Scale x0={110} y={290} width={240} min={100} max={500} step={50} value={state.V} label="V" unit="mL" color={C.curve} onChange={(V) => setState((s) => (s.V === V ? s : { V, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

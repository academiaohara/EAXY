"use client";

import { Air, Valley, countSelected, restoreMask } from "./sociedad";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { Arrow } from "../fq2/fuerzas";
import { hsub } from "../svg-sub";

/** Física y Química 3.º ESO · 10 Química y sociedad · 4. Efecto invernadero y cambio climático. */

/** CO₂ antes de la Revolución Industrial (ppm). Reto: marcar la concentración final sabiendo que ha subido un 50 %. */
export const PRE = 280;
export const TARGET_PCT = 50;

type State = { mask: number; ppm: number; checked: boolean };
const INITIAL: State = { mask: 7, ppm: 340, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.ppm === "number" && Number.isInteger(s.ppm / 20) && s.ppm >= 280 && s.ppm <= 560;
  const ppm = ok ? (s.ppm as number) : INITIAL.ppm;
  return { mask: restoreMask(s.mask, (ppm - PRE) / 20, 14), ppm, checked: s.checked === true };
};

/** Aumento porcentual respecto de 280 ppm. */
export const increase = (ppm: number) => ((ppm - PRE) / PRE) * 100;

export function checkCO2(ppm: number) {
  const p = increase(ppm);
  if (p === TARGET_PCT) return { ok: true, message: "Conseguido: (420 − 280) / 280 · 100 = 140 / 280 · 100 = 50 %." };
  return { ok: false, message: `Con ${ppm} ppm el aumento es (${ppm} − 280) / 280 · 100 ${plainRelation(p, 1)} %; tiene que ser un 50 %.` };
}

export default function L49Invernadero() {
  const [state, setState] = useNotebookState("fq3-49", INITIAL, validate);
  const result = state.checked ? checkCO2(state.ppm) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "El efecto invernadero",
      beats: 2,
      tutor: {
        say: ["La Tierra devuelve como infrarrojo parte de la energía del Sol; algunos gases la retienen y calientan la superficie."],
        doubts: [{ id: "malo", label: "¿El efecto invernadero es malo?", message: "No: es natural y necesario. El problema es que lo estamos intensificando." }],
      },
    },
    {
      title: "Cambio climático",
      beats: 2,
      tutor: {
        say: ["Desde la Revolución Industrial han aumentado los gases de efecto invernadero, sobre todo por quemar combustibles fósiles."],
        doubts: [{ id: "mitigar", label: "¿Qué se puede hacer?", message: "Mitigar (reducir emisiones: renovables, eficiencia, transporte público, reforestar) y adaptarse a los cambios que ya llegan." }],
      },
    },
    {
      title: "Modela el aumento de CO₂",
      done: solved,
      tutor: {
        say: ["Antes de la Revolución Industrial había 280 ppm de CO₂ en el aire. Simula un aumento del 50 %."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Un 50 % más es la mitad más: 280 + 280 / 2." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-49" title="Efecto invernadero y cambio climático" level="Física y Química; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; energía que se queda">El efecto invernadero</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La luz del Sol calienta la superficie, que devuelve energía como radiación infrarroja.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El vapor de agua, el CO₂ y el metano absorben parte de ese infrarrojo y lo devuelven hacia abajo. Sin ellos, la Tierra estaría a −18 °C de media; con ellos, a +15 °C.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Luz del Sol, infrarrojo y gases de efecto invernadero">
                    {/* Sol y Tierra */}
                    <circle cx={58} cy={46} r={24} fill={`${C.secant}77`} stroke={C.secant} strokeWidth={1.4} />
                    <g pointerEvents="none">
                      <circle cx={432} cy={43} r={23} fill="#72b9dd" stroke={C.ink} strokeWidth={1.5}/>
                      <path d="M412 34L424 23 433 25 428 33 419 37 425 42 435 46 425 61 421 48Z M453 42L446 30 437 35 436 42 442 46 444 55Z" fill="#ace099" />
                    </g>

                    {/* Superficie terrestre */}
                    <path d="M20,256 Q240,218 460,256 V320 H20 Z" fill={`${C.tangent}36`} stroke={C.tangent} strokeWidth={1.3} />

                    <Arrow x1={84} y1={66} x2={200} y2={228} color={C.secant} label="luz solar" labelSide="left" />
                    <Arrow x1={250} y1={228} x2={326} y2={112} color={C.derivative} label="infrarrojo" labelSide="left" />

                    {beat >= 1 && (
                      <>
                        <path d="M20,96 Q240,68 460,96 V126 Q240,98 20,126 Z" fill={`${C.muted}2c`} stroke={C.muted} strokeWidth={1} />
                        <text x={240} y={103} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.ink}>
                          {hsub("atmósfera con CO₂, H₂O, CH₄")}
                        </text>
                        <Arrow x1={338} y1={118} x2={388} y2={224} color={C.derivative} label="vuelve abajo" labelSide="right" />
                        <rect x={54} y={272} width={372} height={28} rx={9} fill="#fffef7" stroke={C.tangent} strokeWidth={1.2} />
                        <text x={240} y={290} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                          Sin gases: −18 °C → con efecto invernadero: +15 °C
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
              <PageHeading eyebrow="Explicar; un efecto intensificado">Cambio climático</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Quemar combustibles fósiles, talar bosques y la ganadería han aumentado los gases de efecto invernadero.</p>
                    <Formula tex="\text{aumento} = \dfrac{\text{ahora} - \text{antes}}{\text{antes}} \cdot 100\ \%" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Consecuencias: sube la temperatura media, se funden glaciares, sube el nivel del mar y hay más sequías e inundaciones extremas.</p>
                    <Note tone="red">Sin efecto invernadero: −18 °C. Con él: +15 °C. Son 33 °C de diferencia.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Glaciar que retrocede">
                    <Valley />
                    <g opacity={beat >= 1 ? 1 : 0.15}>
                      <Valley late />
                      <path d="M66 282H121" stroke={C.derivative} strokeWidth={3} strokeDasharray="5 4" />
                      <text x={132} y={287} fontSize={15} fill={C.ink}>Posición inicial del frente del glaciar</text>
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Modela el aumento de CO₂</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Antes de la Revolución Industrial había 280 partes por millón (ppm) de CO₂ en el aire. Si la concentración aumenta un 50 %, ¿qué valor alcanza?</p>
                <p className="nb-caption">Añade grupos con los signos +. Pulsa un grupo añadido para quitarlo. Compara las dos filas del aumento con las de referencia.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: concentración final de CO₂" data-notebook-interactive>
                  <Air percent={plainRelation(increase(state.ppm), 1)} value={state.ppm} mask={state.mask} toggle={(i) => setState((s) => {
                    const mask = s.mask ^ (1 << i);
                    return { mask, ppm: PRE + 20 * countSelected(mask), checked: false };
                  })} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

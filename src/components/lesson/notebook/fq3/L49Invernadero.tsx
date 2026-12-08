"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { Scale } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { EnergyBar } from "../fq2/energia";

/** Física y Química 3.º ESO · 10 Química y sociedad · 4. Efecto invernadero y cambio climático. */

/** CO₂ antes de la Revolución Industrial (ppm). Reto: marcar la concentración actual sabiendo que ha subido un 50 %. */
export const PRE = 280;
export const TARGET_PCT = 50;

type State = { ppm: number; checked: boolean };
const INITIAL: State = { ppm: 340, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.ppm === "number" && Number.isInteger(s.ppm / 20) && s.ppm >= 280 && s.ppm <= 560;
  return { ppm: ok ? (s.ppm as number) : 340, checked: s.checked === true };
};

/** Aumento porcentual respecto de 280 ppm. */
export const increase = (ppm: number) => ((ppm - PRE) / PRE) * 100;

export function checkCO2(ppm: number) {
  const p = increase(ppm);
  if (p === TARGET_PCT) return { ok: true, message: "Conseguido: (420 − 280) / 280 · 100 = 140 / 280 · 100 = 50 %. Es la concentración de CO₂ que hay hoy." };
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
      title: "Marca el CO₂ de hoy",
      done: solved,
      tutor: {
        say: ["Antes de la Revolución Industrial había 280 ppm de CO₂ en el aire. Hoy hay un 50 % más. Marca la concentración actual."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Un 50 % más es la mitad más: 280 + 280 / 2." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-49" title="Efecto invernadero y cambio climático" level="Física y Química · 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · energía que se queda">El efecto invernadero</PageHeading>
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
                    <path d="M20,270 Q240,230 460,270 V320 H20 z" fill={`${C.tangent}44`} />
                    <circle cx={60} cy={50} r={26} fill={`${C.secant}88`} />
                    <Arrow x1={85} y1={70} x2={210} y2={240} color={C.secant} label="luz" />
                    <Arrow x1={260} y1={240} x2={330} y2={110} color={C.derivative} label="infrarrojo" />
                    {beat >= 1 && (
                      <>
                        <rect x={20} y={80} width={440} height={40} fill={`${C.muted}33`} />
                        <text x={440} y={104} textAnchor="end" fontSize={12} fill={C.ink}>
                          CO₂, H₂O, CH₄
                        </text>
                        <Arrow x1={340} y1={120} x2={390} y2={235} color={C.derivative} />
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
              <PageHeading eyebrow="Explicar · un efecto intensificado">Cambio climático</PageHeading>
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
                    <path d="M60,250 L160,120 L260,250 z" fill={`${C.curve}22`} stroke={C.ink} />
                    <path d="M120,172 L160,120 L200,172 z" fill="#fffef7" stroke={C.curve} />
                    {beat >= 1 && (
                      <>
                        <path d="M260,250 L360,120 L460,250 z" fill={`${C.curve}22`} stroke={C.ink} />
                        <path d="M345,140 L360,120 L375,140 z" fill="#fffef7" stroke={C.curve} />
                        <text x={360} y={280} textAnchor="middle" fontSize={12} fill={C.derivative}>
                          menos hielo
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
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Marca el CO₂ de hoy</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Antes de la Revolución Industrial había 280 partes por millón (ppm) de CO₂ en el aire. Hoy hay un 50 % más. ¿Cuánto hay?</p>
                <p className="nb-caption">Arrastra el punto de la escala de concentración.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: concentración actual de CO₂">
                  <EnergyBar x={160} y={230} value={PRE} max={560} unit="ppm" label="hacia 1750" color={C.muted} />
                  <EnergyBar x={260} y={230} value={state.ppm} max={560} unit="ppm" label="hoy" color={solved ? C.tangent : C.derivative} />
                  <Scale x0={110} y={285} width={240} min={280} max={560} step={20} value={state.ppm} label="CO₂" unit="ppm" color={C.derivative} onChange={(ppm) => setState((s) => (s.ppm === ppm ? s : { ppm, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { profilePath } from "./L22Arrhenius";

/** Química 2.º Bachillerato · 5 Cinética química · 4. Catalizadores y mecanismos de reacción. */

/** NO₂ + CO → NO + CO₂, con v = k[NO₂]² medida. Mecanismo en dos etapas. */
export const STEPS = [
  { eq: "2 NO₂ → NO₃ + NO", law: "v = k₁ [NO₂]²" },
  { eq: "NO₃ + CO → NO₂ + CO₂", law: "v = k₂ [NO₃] [CO]" },
];
export const SPECIES = ["NO₂", "CO", "NO₃", "NO", "CO₂"];
/** Reto: etapa lenta la 1 y el intermedio NO₃. */
export const TARGET = { slow: 0, inter: 2 };

type State = { slow: number; inter: number; checked: boolean };
const INITIAL: State = { slow: -1, inter: -1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const okS = typeof s.slow === "number" && Number.isInteger(s.slow) && s.slow >= -1 && s.slow <= 1;
  const okI = typeof s.inter === "number" && Number.isInteger(s.inter) && s.inter >= -1 && s.inter < SPECIES.length;
  return { slow: okS ? (s.slow as number) : -1, inter: okI ? (s.inter as number) : -1, checked: s.checked === true };
};

export function checkMechanism(slow: number, inter: number) {
  if (slow < 0 || inter < 0) return { ok: false, message: "Marca una etapa como lenta y una especie como intermedio." };
  if (inter !== TARGET.inter)
    return { ok: false, message: `El ${SPECIES[inter]} aparece en la ecuación global, así que no es un intermedio. El intermedio se forma en una etapa y se consume en la siguiente.` };
  if (slow !== TARGET.slow) return { ok: false, message: "Si la etapa 2 fuera la lenta, la ley sería v = k₂[NO₃][CO]: dependería del CO, y la medida no depende de él." };
  return { ok: true, message: "Conseguido: la etapa 1 es la lenta y fija la velocidad, v = k₁[NO₂]², justo la ley medida; el CO no aparece porque entra después, en una etapa rápida. El NO₃ es el intermedio: se forma en la 1 y se gasta en la 2." };
}

function Chip({ x, y, text, on, color, label, onPress }: { x: number; y: number; text: string; on: boolean; color: string; label: string; onPress: () => void }) {
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={label}
      aria-pressed={on}
      style={{ cursor: "pointer" }}
      onClick={onPress}
      onKeyDown={(ev) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          onPress();
        }
      }}
    >
      <rect x={x - 34} y={y - 15} width={68} height={30} rx={15} fill={on ? `${color}33` : "#fff"} stroke={on ? color : C.muted} strokeWidth={on ? 2.2 : 1.2} />
      <text x={x} y={y + 5} textAnchor="middle" fontSize={14} fill={C.ink}>{hsub(text)}</text>
    </g>
  );
}

export default function L23Catalizadores() {
  const [state, setState] = useNotebookState("qui2b-23", INITIAL, validate);
  const result = state.checked ? checkMechanism(state.slow, state.inter) : null;
  const solved = result?.ok === true;
  const color = solved ? C.tangent : C.point;

  const pages: NotebookPage[] = [
    {
      title: "Un camino con menos barrera",
      beats: 3,
      tutor: {
        say: ["Un catalizador ofrece otro mecanismo con menor energía de activación, sin gastarse."],
        doubts: [{ id: "equilibrio", label: "¿Cambia el rendimiento?", message: "No. Baja la barrera en los dos sentidos por igual: el equilibrio se alcanza antes, pero en el mismo punto." }],
      },
    },
    {
      title: "Mecanismos de reacción",
      beats: 3,
      tutor: {
        say: ["Muchas reacciones ocurren en varias etapas elementales; la más lenta marca el ritmo de todas."],
        doubts: [{ id: "molec", label: "¿Qué es la molecularidad?", message: "El número de partículas que chocan en una etapa elemental: 1, 2 y muy rara vez 3. Solo en las etapas elementales los órdenes coinciden con los coeficientes." }],
      },
    },
    {
      title: "Qué etapa manda",
      done: solved,
      tutor: {
        say: ["Para NO₂ + CO → NO + CO₂ se mide v = k[NO₂]². Marca la etapa lenta y el intermedio del mecanismo."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "La ley de la etapa lenta debe coincidir con la medida, y en la medida no aparece el CO." }],
      },
    },
  ];

  return (
    <Notebook lessonId="qui2b-23" title="Catalizadores y mecanismos" level="Química; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explorar; misma reacción, otra barrera">Un camino con menos barrera</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Sin catalizador, la reacción debe superar una barrera alta.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El catalizador abre otro camino, con menor energía de activación. Al final se recupera intacto.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Reactivos y productos no cambian, así que ΔH es la misma. Ejemplos: el platino del catalizador de los coches y las enzimas de las células.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Perfil de energía con y sin catalizador">
                    <line x1={50} y1={30} x2={50} y2={280} stroke={C.muted} />
                    <text x={56} y={28} fontSize={10} fill={C.muted}>energía</text>
                    <path d={profilePath(190, 140, -50)} fill="none" stroke={C.curve} strokeWidth={2.4} />
                    <text x={250} y={44} fontSize={11} fill={C.curve}>sin catalizador</text>
                    {beat >= 1 && (
                      <g>
                        <path d={profilePath(190, 70, -50)} fill="none" stroke={C.secant} strokeWidth={2.4} strokeDasharray="6 3" />
                        <text x={250} y={112} fontSize={11} fill={C.secant}>con catalizador</text>
                      </g>
                    )}
                    <text x={80} y={182} fontSize={11} fill={C.ink}>reactivos</text>
                    <text x={410} y={232} textAnchor="end" fontSize={11} fill={C.ink}>productos</text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Demostrar; etapas elementales">Mecanismos de reacción</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un <strong>mecanismo</strong> es la secuencia de etapas elementales; sumadas dan la ecuación global.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Los <strong>intermedios</strong> se forman en una etapa y se consumen en otra: no aparecen en la ecuación global.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>La <strong>etapa lenta</strong> es el cuello de botella: su ley de velocidad es la de toda la reacción.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Perfil de energía de un mecanismo en dos etapas">
                    <line x1={50} y1={30} x2={50} y2={280} stroke={C.muted} />
                    <path d="M60,200 H90 C120,200 130,60 160,60 C190,60 200,150 240,150 C280,150 290,110 310,110 C330,110 340,230 380,230 H430" fill="none" stroke={C.point} strokeWidth={2.4} />
                    <text x={160} y={50} textAnchor="middle" fontSize={11} fill={C.ink}>etapa 1</text>
                    <text x={310} y={100} textAnchor="middle" fontSize={11} fill={C.ink}>etapa 2</text>
                    {beat >= 1 && <text x={240} y={170} textAnchor="middle" fontSize={11} fill={C.secant}>intermedio</text>}
                    {beat >= 2 && <text x={160} y={30} textAnchor="middle" fontSize={12} fill={C.curve}>la más alta: lenta</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Qué etapa manda</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Para NO₂ + CO → NO + CO₂ se ha medido v = k[NO₂]². Se propone este mecanismo en dos etapas. Pulsa la etapa que debe ser la lenta y la especie que hace de intermedio.</p>
                <p className="nb-caption">Junto a cada etapa, la ley de velocidad que tendría si fuera la lenta.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: etapa lenta e intermedio del mecanismo">
                  {STEPS.map((st, i) => {
                    const on = state.slow === i;
                    return (
                      <g
                        key={i}
                        role="button"
                        tabIndex={0}
                        aria-label={`etapa ${i + 1}: ${on ? "lenta" : "rápida"}`}
                        aria-pressed={on}
                        style={{ cursor: "pointer" }}
                        onClick={() => setState((s) => ({ ...s, slow: s.slow === i ? -1 : i, checked: false }))}
                        onKeyDown={(ev) => {
                          if (ev.key === "Enter" || ev.key === " ") {
                            ev.preventDefault();
                            setState((s) => ({ ...s, slow: s.slow === i ? -1 : i, checked: false }));
                          }
                        }}
                      >
                        <rect x={20} y={30 + i * 70} width={440} height={54} rx={8} fill={on ? `${color}22` : "#fffef7"} stroke={on ? color : C.muted} strokeWidth={on ? 2.2 : 1.2} />
                        <text x={36} y={54 + i * 70} fontSize={14} fill={C.ink}>{hsub(`(${i + 1}) ${st.eq}`)}</text>
                        <text x={36} y={74 + i * 70} fontSize={11} fill={C.muted}>{hsub(st.law)}</text>
                        <text x={446} y={62 + i * 70} textAnchor="end" fontSize={12} fill={on ? color : C.muted}>{on ? "lenta" : "rápida"}</text>
                      </g>
                    );
                  })}
                  <text x={240} y={196} textAnchor="middle" fontSize={11} fill={C.muted}>intermedio:</text>
                  {SPECIES.map((sp, i) => (
                    <Chip key={sp} x={64 + i * 88} y={230} text={sp} on={state.inter === i} color={color} label={`${sp}: ${state.inter === i ? "intermedio" : "no"}`} onPress={() => setState((s) => ({ ...s, inter: s.inter === i ? -1 : i, checked: false }))} />
                  ))}
                  <text x={240} y={290} textAnchor="middle" fontSize={12} fill={color}>{hsub("medida: v = k [NO₂]²")}</text>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

"use client";

import { Control } from "../fq4/laboratorio";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { Arrow } from "../fq2/fuerzas";
import { IonBench, checkBench, validBench, type Bench, type Ion } from "../fq4/formula";
import { BicarbonatoVasoSketch, SalCristalSketch } from "./tema4-sketches";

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
  { f: "H₂CO₃", n: "ácido carbónico", q: "0" },
  { f: "HCO₃⁻", n: "hidrogenocarbonato", q: "1−" },
  { f: "CO₃²⁻", n: "carbonato", q: "2−" },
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
        doubts: [
          {
            id: "sufijo",
            label: "¿Cómo cambia el nombre?",
            message: "-ico pasa a -ato y -oso a -ito: ácido sulfúrico → sulfato; ácido hipocloroso → hipoclorito.",
          },
        ],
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
    <Notebook
      lessonId="fq1b-15"
      title="Oxisales y sales ácidas"
      level="Física y Química; 1.º Bachillerato"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; del ácido a la sal">Qué es una oxisal</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Los hidrógenos del oxoácido se cambian por un catión. El anión se nombra con -ato (de un ácido -ico) o -ito (de un ácido -oso).
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se cruzan las cargas, con el anión entre paréntesis si hay más de uno: Fe³⁺ y SO₄²⁻ dan Fe₂(SO₄)₃.</p>
                    <Note tone="blue">Aniones frecuentes: SO₄²⁻, NO₃⁻, CO₃²⁻, PO₄³⁻, ClO₄⁻, MnO₄⁻, Cr₂O₇²⁻.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Del ácido sulfúrico al sulfato de sodio">
                    <rect x={18} y={14} width={444} height={292} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                    <rect x={32} y={24} width={224} height={22} rx={11} fill="#fffef7" stroke="#d9d0be" />
                    <text x={144} y={39} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                      De oxoácido (-ico) a oxisal (-ato)
                    </text>
                    <SalCristalSketch x={418} y={50} w={48} />

                    <rect x={44} y={76} width={144} height={110} rx={10} fill="#fffef7" stroke="#d9d0be" />
                    <text x={116} y={134} textAnchor="middle" fontSize={28} fontWeight={700} fill={C.ink}>
                      {hsub("H₂SO₄")}
                    </text>
                    <text x={116} y={168} textAnchor="middle" fontSize={12.5} fill={C.muted}>
                      ácido sulfúrico
                    </text>

                    <text x={238} y={155} fontSize={11} textAnchor="middle" fill={C.curve} style={{ fontFamily: "system-ui" }}>
                      − 2 H⁺
                    </text>
                    <Arrow x1={198} y1={132} x2={278} y2={132} color={C.derivative} />
                    <rect x={198} y={96} width={80} height={20} rx={9} fill="#fffef7" stroke={C.derivative} />
                    <text x={238} y={110} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.derivative}>
                      <tspan style={{ fontFamily: "system-ui" }}>+ 2 Na⁺</tspan>
                    </text>

                    <rect x={288} y={76} width={152} height={110} rx={10} fill="#fffef7" stroke={C.derivative} />
                    <text x={364} y={134} textAnchor="middle" fontSize={28} fontWeight={700} fill={C.ink}>
                      {hsub("Na₂SO₄")}
                    </text>
                    <text x={364} y={168} textAnchor="middle" fontSize={12.5} fill={C.muted}>
                      sulfato de sodio
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={54} y={214} width={372} height={60} rx={12} fill="#fffef7" stroke={C.derivative} strokeWidth={1.4} />
                        <text x={240} y={248} textAnchor="middle" fontSize={20} fontWeight={700} fill={C.derivative}>
                          {hsub("Fe₂(SO₄)₃ · sulfato de hierro(III)")}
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
              <PageHeading eyebrow="Explicar; hidrogeno-">Sales ácidas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El H₂CO₃, el H₂SO₄ o el H₃PO₄ pueden perder sus hidrógenos de uno en uno. Cada H que se va suma una carga negativa.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Los aniones que aún tienen H llevan el prefijo hidrogeno- (o dihidrogeno-): NaHCO₃, hidrogenocarbonato de sodio, el
                      «bicarbonato».
                    </p>
                    <Note tone="blue">H₂PO₄⁻ dihidrogenofosfato; HPO₄²⁻ hidrogenofosfato; PO₄³⁻ fosfato.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="El ácido carbónico pierde sus hidrógenos de uno en uno">
                    <rect x={18} y={14} width={444} height={292} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                    <rect x={32} y={24} width={226} height={22} rx={11} fill="#fffef7" stroke="#d9d0be" />
                    <text x={145} y={39} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                      Pérdida escalonada de hidrógenos
                    </text>
                    <BicarbonatoVasoSketch x={418} y={54} w={50} />

                    {STEPS.filter((_, i) => i <= beat + 1).map((s, i) => {
                      const cx = 96 + i * 144;
                      const highlight = i === 1;
                      return (
                        <g key={s.f}>
                          <rect
                            x={cx - 56}
                            y={96}
                            width={112}
                            height={134}
                            rx={10}
                            fill="#fffef7"
                            stroke={highlight ? C.derivative : "#d9d0be"}
                            strokeWidth={highlight ? 1.8 : 1.2}
                          />
                          <rect x={cx - 26} y={108} width={52} height={20} rx={8} fill={highlight ? `${C.derivative}18` : "#faf6ec"} />
                          <text x={cx} y={122} textAnchor="middle" fontSize={11} fontWeight={700} fill={highlight ? C.derivative : C.muted}>
                            {`carga ${s.q}`}
                          </text>
                          <text x={cx} y={168} textAnchor="middle" fontSize={22} fontWeight={700} fill={highlight ? C.derivative : C.ink}>
                            {hsub(s.f)}
                          </text>
                          <text x={cx} y={206} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={C.muted}>
                            {s.n}
                          </text>
                          {i > 0 && <Arrow x1={cx - 88} y1={162} x2={cx - 58} y2={162} color={C.curve} />}
                          {i > 0 && (
                            <text x={cx - 73} y={148} textAnchor="middle" fontSize={11} fontWeight={700} fill={C.curve}>
                              <tspan style={{ fontFamily: "system-ui" }}>− H⁺</tspan>
                            </text>
                          )}
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Formula el hidrogenocarbonato de calcio</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Formula el hidrogenocarbonato de calcio.</p>
                <p className="nb-caption">
                  Pulsa el nombre para cambiar de ion y su fila para añadir una unidad. Usa el signo menos para retirar una. Busca la menor proporción
                  neutra.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: formular el hidrogenocarbonato de calcio">
                  <IonBench cations={CATIONS} anions={ANIONS} value={state.b} onChange={(b) => setState({ b, checked: false })} done={solved} />
                  {(["nc", "na"] as const).map((key, i) => {
                    const y = 62 + 82 * i;
                    return (
                      <Control
                        key={key}
                        label={i === 0 ? "Retirar catión" : "Retirar anión"}
                        disabled={state.b[key] === 1}
                        act={() => setState({ b: { ...state.b, [key]: state.b[key] - 1 }, checked: false })}
                      >
                        <circle cx={405} cy={y} r={16} fill="#fffef7" stroke={C.derivative} />
                        <path d={`M398 ${y}h14`} stroke={C.derivative} strokeWidth={2} />
                      </Control>
                    );
                  })}
                  <g pointerEvents="none">
                    <text x={240} y={25} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.muted}>
                      Objetivo: hidrogenocarbonato de calcio
                    </text>
                    <SalCristalSketch x={62} y={282} w={44} opacity={0.9} />
                    <BicarbonatoVasoSketch x={418} y={282} w={44} opacity={0.9} />
                  </g>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { Control } from "./laboratorio";
import { Beaker } from "../fq2/energia";
import { Arrow } from "../fq2/fuerzas";
import { plainRelation } from "../format";
import { Thermometer } from "./termico";
import { TazaCafeSketch, TermometroMercurioSketch } from "./tema11-sketches";

/** Física y Química 4.º ESO · 11 Calor y energía térmica · 1. Temperatura y equilibrio térmico. */

/** Reto: 1 kg de agua a 80 °C se mezcla con agua a 20 °C. ¿Cuánta agua fría deja la mezcla a 40 °C? 1 · 40 = m · 20 → 2 kg. */
export const HOT_M = 1;
export const HOT_T = 80;
export const COLD_T = 20;

type State = { m: number; checked: boolean };
const INITIAL: State = { m: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.m === "number" && Number.isInteger(s.m * 2) && s.m >= 0 && s.m <= 4;
  return { m: ok ? (s.m as number) : 0, checked: s.checked === true };
};

/** Temperatura de equilibrio (°C) al mezclar agua: (m₁T₁ + m₂T₂) / (m₁ + m₂), redondeada a milésimas. */
export const mixTemp = (m: number) => Math.round(((HOT_M * HOT_T + m * COLD_T) / (HOT_M + m)) * 1000) / 1000;

export function checkMix(m: number) {
  const te = mixTemp(m);
  if (te === 40)
    return { ok: true, message: "Conseguido: el agua caliente cede 1 · c · 40 y la fría absorbe 2 · c · 20. Lo mismo: la mezcla queda a 40 °C." };
  return {
    ok: false,
    message: `Con ${num(m)} kg de agua fría, Te = (1 · 80 + ${num(m)} · 20) / (1 + ${num(m)}) ${plainRelation(te)} °C. Tiene que quedar a 40 °C.`,
  };
}

export default function L47Equilibrio() {
  const [state, setState] = useNotebookState("fq4-47", INITIAL, validate);
  const result = state.checked ? checkMix(state.m) : null;
  const solved = result?.ok === true;
  const te = mixTemp(state.m);

  const pages: NotebookPage[] = [
    {
      title: "Temperatura y calor",
      beats: 3,
      tutor: {
        say: ["La temperatura mide la agitación media de las partículas. El calor es energía que pasa de un cuerpo caliente a uno frío."],
        doubts: [
          {
            id: "frio",
            label: "¿El frío también pasa de un cuerpo a otro?",
            message: "No: solo hay flujo de calor, siempre del caliente al frío. Lo que notamos como frío es calor que perdemos.",
          },
        ],
      },
    },
    {
      title: "Equilibrio térmico",
      beats: 2,
      tutor: {
        say: ["Dos cuerpos en contacto intercambian calor hasta tener la misma temperatura."],
        doubts: [
          {
            id: "medio",
            label: "¿Siempre queda a la mitad?",
            message: "Solo si las masas y los materiales son iguales. Si no, queda más cerca de la del cuerpo con más masa o más calor específico.",
          },
        ],
      },
    },
    {
      title: "Templa el agua",
      done: solved,
      tutor: {
        say: ["Tienes 1 kg de agua a 80 °C. Añade agua a 20 °C hasta que la mezcla quede a 40 °C."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message:
              "El agua caliente baja 40 °C y la fría sube 20 °C. Como el calor cedido y el absorbido son iguales, ¿cuánta masa fría hace falta?",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="fq4-47"
      title="Temperatura y equilibrio térmico"
      level="Física y Química; 4.º ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; agitación de las partículas">Temperatura y calor</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Más temperatura = partículas que se agitan más deprisa.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El calor es la energía que pasa del cuerpo caliente al frío. Se mide en julios.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="T(\text{K}) = T(^\circ\text{C}) + 273{,}15" />
                    <Note tone="blue">0 K es el cero absoluto: no se puede bajar de ahí.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Partículas de un cuerpo caliente y de uno frío">
                    <g pointerEvents="none">
                      <rect x={22} y={14} width={436} height={288} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                      <TazaCafeSketch x={64} y={50} w={44} opacity={0.85} />
                      <rect x={118} y={26} width={244} height={24} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.1} />
                      <text x={240} y={42} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                        Más temperatura = mayor agitación
                      </text>
                      <rect x={54} y={76} width={158} height={154} rx={12} fill="#fffef7" stroke={C.derivative} strokeWidth={1.6} />
                      <rect x={54} y={76} width={158} height={154} rx={12} fill={`${C.derivative}14`} />
                      <text x={133} y={96} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.derivative}>
                        cuerpo caliente
                      </text>
                      <rect x={268} y={76} width={158} height={154} rx={12} fill="#fffef7" stroke={C.curve} strokeWidth={1.6} />
                      <rect x={268} y={76} width={158} height={154} rx={12} fill={`${C.curve}14`} />
                      <text x={347} y={96} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.curve}>
                        cuerpo frío
                      </text>
                      {[
                        [88, 124],
                        [158, 134],
                        [118, 174],
                        [178, 204],
                        [84, 208],
                      ].map(([x, y], i) => (
                        <g key={i}>
                          <circle cx={x} cy={y} r={6} fill={C.derivative} />
                          <line x1={x + 7} y1={y - 2} x2={x + 25} y2={y - 12} stroke={C.derivative} strokeWidth={2} strokeLinecap="round" />
                          <circle cx={x + 214} cy={y} r={6} fill={C.curve} />
                          <line x1={x + 221} y1={y - 1} x2={x + 227} y2={y - 4} stroke={C.curve} strokeWidth={1.8} strokeLinecap="round" />
                        </g>
                      ))}
                      {beat >= 1 && <Arrow x1={196} y1={264} x2={292} y2={264} color={C.secant} label="calor" />}
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; Q cedido = Q absorbido">Equilibrio térmico</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="m_1 c_1 (T_1 - T_e) = m_2 c_2 (T_e - T_2)" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>1 kg de agua a 80 °C con 1 kg a 20 °C: las dos acaban a 50 °C.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dos vasos de agua que llegan a la misma temperatura">
                    <g pointerEvents="none">
                      <rect x={20} y={14} width={440} height={288} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                      <TermometroMercurioSketch x={62} y={64} w={44} opacity={0.85} />
                      <rect
                        x={116}
                        y={26}
                        width={276}
                        height={24}
                        rx={12}
                        fill="#fffef7"
                        stroke={beat >= 1 ? C.secant : "#d9d0be"}
                        strokeWidth={1.1}
                      />
                      <text x={254} y={42} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={beat >= 1 ? C.secant : C.ink}>
                        {beat >= 1 ? "Misma temperatura final: Te = 50 °C" : "Al mezclarlos, intercambian calor"}
                      </text>
                      <rect x={68} y={240} width={368} height={12} rx={4} fill="#e8dfd0" />
                      <line x1={68} x2={436} y1={240} y2={240} stroke={C.ink} strokeWidth={1.8} />
                      <Beaker x={136} y={240} fill={0.5} color={beat >= 1 ? C.secant : C.derivative} label="1 kg" />
                      <Beaker x={312} y={240} fill={0.5} color={beat >= 1 ? C.secant : C.curve} label="1 kg" />
                      <Thermometer x={198} y={240} t={beat >= 1 ? 50 : 80} height={150} color={beat >= 1 ? C.secant : C.derivative} />
                      <Thermometer x={374} y={240} t={beat >= 1 ? 50 : 20} height={150} color={beat >= 1 ? C.secant : C.curve} />
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Templa el agua</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Tienes 1 kg de agua a 80 °C. ¿Cuánta agua a 20 °C tienes que añadir para que la mezcla quede a 40 °C? No hay pérdidas.
                </p>
                <p className="nb-caption">
                  Pulsa las jarras para verter agua a 20 °C. Observa el nivel y la temperatura de la mezcla. Si te pasas, prepara una muestra nueva.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: masa de agua fría para templar la mezcla">
                  <rect x="14" y="10" width="452" height="300" rx="16" stroke="#bfd3de" fill="#eff6f9" />
                  <text x="240" y="36" textAnchor="middle" fill={C.ink} fontSize="16">
                    1 kg a 80 °C + {num(state.m)} kg a 20 °C
                  </text>
                  {[0.5, 1].map((kg, i) => (
                    <Control
                      key={kg}
                      label={`Verter ${num(kg)} kg de agua fría`}
                      disabled={state.m + kg > 4}
                      act={() => setState({ m: state.m + kg, checked: false })}
                    >
                      <g transform={`translate(39 ${54 + i * 75})`}>
                        <rect width="138" height="64" rx="12" stroke={C.curve} fill="white" />
                        <g transform="translate(40 31) rotate(15)" stroke={C.ink} strokeWidth="1.7" strokeLinejoin="round">
                          <path d="M-14 -12H-24V12H-14" strokeWidth="4" fill="none" />
                          <path d="M-15 -19H23L14 -9V20H-15Z" fill="#edf8ff" />
                          <path d={`M-13 18H12V${i ? -10 : 3}H-13Z`} fill="#63b6dc" stroke="none" />
                          <path d="M-14 3h7M-14 -6h7M-14 12h7" />
                        </g>
                        <text x="98" y="39" textAnchor="middle" fill={C.curve} fontSize="16">
                          + {num(kg)} kg
                        </text>
                      </g>
                    </Control>
                  ))}
                  <Control label="Nueva muestra" act={() => setState(INITIAL)}>
                    <rect x="39" y="210" width="138" height="39" rx="11" fill="#fffaee" stroke="#bca475" />
                    <text x="108" y="235" textAnchor="middle" fill={C.ink} fontSize="15">
                      Nueva muestra
                    </text>
                  </Control>
                  <path d="M214 66V250H340V66" stroke={C.ink} strokeWidth="2" fill="white" />
                  <rect
                    x="216"
                    width="122"
                    y={248 - 34 * (1 + state.m)}
                    height={34 * (1 + state.m)}
                    fill={te > 40 ? "#ffbb86" : te === 40 ? "#8bd7c5" : "#87c9e6"}
                    style={{ transition: "height .35s, y .35s, fill .35s" }}
                  />
                  {[1, 2, 3, 4, 5].map((i) => (
                    <g key={i}>
                      <path d={`M215 ${248 - i * 34}h13`} stroke={C.ink} />
                      <text x="238" y={252 - i * 34} fontSize="12" fill={C.ink}>
                        {i} kg
                      </text>
                    </g>
                  ))}
                  <Thermometer x={378} y={236} t={te} height={156} color={solved ? C.tangent : C.derivative} />
                  <text x="240" y="287" textAnchor="middle" fill={solved ? C.tangent : C.ink} fontSize="16">
                    Mezcla · {num(1 + state.m)} kg · T {plainRelation(te)} °C
                  </text>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

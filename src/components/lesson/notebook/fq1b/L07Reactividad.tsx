"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Rail } from "../fq2/atomo";
import { Arrow } from "../fq2/fuerzas";

/** Física y Química 1.º Bachillerato · 02 Sistema periódico · 3. Reactividad y estructura electrónica. */

/** Reto: formar el óxido de aluminio con iones Al³⁺ (grupo 13) y O²⁻ (grupo 16) → Al₂O₃. */
export const Q_AL = 3;
export const Q_O = -2;
export const MAX = 4;

type State = { al: number; o: number; checked: boolean };
const INITIAL: State = { al: 1, o: 1, checked: false };
const inRange = (v: unknown) => typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= MAX;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return inRange(s.al) && inRange(s.o) ? { al: s.al as number, o: s.o as number, checked: s.checked === true } : INITIAL;
};

/** Carga típica del ion según el grupo (elementos representativos). */
export function ionCharge(group: number) {
  if (group <= 2) return group;
  if (group === 13) return 3;
  if (group >= 15 && group <= 17) return group - 18;
  return 0;
}
export const netCharge = (al: number, o: number) => al * Q_AL + o * Q_O;
const signed = (q: number) => (q > 0 ? `+${q}` : q < 0 ? `−${-q}` : "0");

export function checkAlumina(al: number, o: number) {
  if (al === 0 || o === 0) return { ok: false, message: "Un óxido de aluminio necesita los dos iones: Al³⁺ y O²⁻." };
  const q = netCharge(al, o);
  if (q !== 0) return { ok: false, message: `Carga total = ${al} · (+3) + ${o} · (−2) = ${signed(q)}. Un compuesto iónico es neutro.` };
  return { ok: true, message: "Conseguido: 2 · (+3) + 3 · (−2) = 0, Al₂O₃. El aluminio pierde sus 3 electrones de valencia y el oxígeno gana 2 para el octeto. Es un óxido anfótero: reacciona con ácidos y con bases." };
}

/** Puntos de valencia alrededor de un símbolo, en las cuatro direcciones (de dos en dos). */
function Lewis({ x, y, sym, dots, color }: { x: number; y: number; sym: string; dots: number; color: string }) {
  const SPOTS = [
    [0, -24, -5],
    [30, 0, -5],
    [0, 24, -5],
    [-30, 0, -5],
    [0, -24, 5],
    [30, 0, 5],
    [0, 24, 5],
    [-30, 0, 5],
  ];
  return (
    <g>
      <text x={x} y={y + 8} textAnchor="middle" fontSize={24} fill={C.ink}>
        {sym}
      </text>
      {SPOTS.slice(0, dots).map(([dx, dy, o], i) => (
        <circle key={i} cx={x + dx + (dy === 0 ? 0 : o)} cy={y + dy + (dx === 0 ? 0 : o)} r={3.5} fill={color} />
      ))}
    </g>
  );
}

export default function L07Reactividad() {
  const [state, setState] = useNotebookState("fq1b-07", INITIAL, validate);
  const result = state.checked ? checkAlumina(state.al, state.o) : null;
  const solved = result?.ok === true;
  const set = (key: "al" | "o") => (v: number) => setState((s) => (s[key] === v ? s : { ...s, [key]: v, checked: false }));
  const q = netCharge(state.al, state.o);

  const pages: NotebookPage[] = [
    {
      title: "El octeto y la carga de los iones",
      beats: 2,
      tutor: {
        say: ["Los elementos reaccionan para quedarse con la configuración de un gas noble: ocho electrones en la capa externa."],
        doubts: [{ id: "h", label: "¿El hidrógeno también busca ocho?", message: "No: el H, el Li y el Be se quedan como el helio, con 2 electrones." }],
      },
    },
    {
      title: "Reactividad en los grupos",
      beats: 2,
      tutor: {
        say: ["En un grupo, la reactividad cambia con lo fácil que es perder o ganar electrones."],
        doubts: [{ id: "desplaza", label: "¿Por qué el cloro desplaza al bromo?", message: "El cloro es más electronegativo y oxidante: Cl₂ + 2 NaBr → 2 NaCl + Br₂. El bromo no puede desplazar al cloro." }],
      },
    },
    {
      title: "Forma el óxido de aluminio",
      done: solved,
      tutor: {
        say: ["El aluminio está en el grupo 13 y el oxígeno en el 16. Junta iones hasta que el compuesto sea neutro, con los menos posibles."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Al³⁺ y O²⁻: busca el número más pequeño que sea múltiplo de 3 y de 2." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq1b-07" title="Reactividad y estructura electrónica" level="Física y Química · 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · regla del octeto">El octeto y la carga de los iones</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Los gases nobles (ns² np⁶) tienen la capa de valencia llena y casi no reaccionan. Los demás buscan esa configuración.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Los metales pierden electrones y forman cationes; los no metales los ganan y forman aniones.</p>
                    <Note tone="blue">Grupo 1: +1 · 2: +2 · 13: +3 · 15: −3 · 16: −2 · 17: −1.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Sodio y cloro alcanzan el octeto">
                    <Lewis x={130} y={120} sym={beat >= 1 ? "Na⁺" : "Na"} dots={beat >= 1 ? 0 : 1} color={C.curve} />
                    <Lewis x={340} y={120} sym={beat >= 1 ? "Cl⁻" : "Cl"} dots={beat >= 1 ? 8 : 7} color={C.derivative} />
                    {beat >= 1 && (
                      <Arrow x1={170} y1={112} x2={296} y2={112} color={C.curve} />
                    )}
                    <text x={130} y={190} textAnchor="middle" fontSize={12} fill={C.muted}>
                      {beat >= 1 ? "configuración del Ne" : "grupo 1 · 3s¹"}
                    </text>
                    <text x={340} y={190} textAnchor="middle" fontSize={12} fill={C.muted}>
                      {beat >= 1 ? "configuración del Ar" : "grupo 17 · 3s² 3p⁵"}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · alcalinos y halógenos">Reactividad en los grupos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Los alcalinos reaccionan con el agua con más violencia cuanto más abajo: la energía de ionización baja y pierden el electrón antes.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Los halógenos van al revés: son menos reactivos hacia abajo, porque baja su electronegatividad. Uno desplaza al de debajo:</p>
                    <Formula tex="\mathrm{Cl_2 + 2\,NaBr \to 2\,NaCl + Br_2}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reactividad de alcalinos y halógenos al bajar en el grupo">
                    {["Li", "Na", "K", "Rb"].map((s, i) => (
                      <g key={s}>
                        <rect x={100} y={60 + i * 50} width={44} height={40} fill={`${C.curve}${["22", "44", "77", "aa"][i]}`} stroke={C.curve} />
                        <text x={122} y={86 + i * 50} textAnchor="middle" fontSize={15} fill={C.ink}>
                          {s}
                        </text>
                      </g>
                    ))}
                    <text x={122} y={280} textAnchor="middle" fontSize={11} fill={C.curve}>
                      más reactivo ↓
                    </text>
                    {beat >= 1 &&
                      ["F", "Cl", "Br", "I"].map((s, i) => (
                        <g key={s}>
                          <rect x={320} y={60 + i * 50} width={44} height={40} fill={`${C.derivative}${["aa", "77", "44", "22"][i]}`} stroke={C.derivative} />
                          <text x={342} y={86 + i * 50} textAnchor="middle" fontSize={15} fill={C.ink}>
                            {s}
                          </text>
                        </g>
                      ))}
                    {beat >= 1 && (
                      <text x={342} y={280} textAnchor="middle" fontSize={11} fill={C.derivative}>
                        más reactivo ↑
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Forma el óxido de aluminio</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El aluminio (grupo 13) y el oxígeno (grupo 16) forman un óxido iónico. Junta los iones necesarios para que sea neutro, con los mínimos posibles.</p>
                <p className="nb-caption">Arrastra el punto de cada carril para poner o quitar iones. Abajo se ve la carga total.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: iones de aluminio y de oxígeno">
                  {Array.from({ length: state.al }, (_, i) => (
                    <g key={`al${i}`}>
                      <circle cx={90 + i * 80} cy={60} r={20} fill={`${C.curve}33`} stroke={solved ? C.tangent : C.curve} />
                      <text x={90 + i * 80} y={65} textAnchor="middle" fontSize={13} fill={C.ink}>
                        Al³⁺
                      </text>
                    </g>
                  ))}
                  {Array.from({ length: state.o }, (_, i) => (
                    <g key={`o${i}`}>
                      <circle cx={90 + i * 80} cy={130} r={30} fill={`${C.derivative}33`} stroke={solved ? C.tangent : C.derivative} />
                      <text x={90 + i * 80} y={135} textAnchor="middle" fontSize={13} fill={C.ink}>
                        O²⁻
                      </text>
                    </g>
                  ))}
                  <text x={240} y={196} textAnchor="middle" fontSize={15} fill={q === 0 ? C.tangent : C.ink}>
                    {`carga total: ${state.al} · (+3) + ${state.o} · (−2) = ${signed(q)}`}
                  </text>
                  <Rail x0={160} y={240} width={200} value={state.al} max={MAX} label="iones Al³⁺" color={C.curve} onChange={set("al")} />
                  <Rail x0={160} y={280} width={200} value={state.o} max={MAX} label="iones O²⁻" color={C.derivative} onChange={set("o")} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

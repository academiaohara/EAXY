"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { EnergyBar } from "../fq2/energia";
import { MOL, ReactionBench, type Species } from "../interactivos/Reaccion";

/** Física y Química 3.º ESO · 04 La reacción química · 5. Aplicaciones industriales y ambientales. */

/** CH₄ + 2 O₂ → CO₂ + 2 H₂O: 16 g de metano consumen 64 g de O₂ y dan 44 g de CO₂ y 36 g de agua. */
export const PER16 = { ch4: 16, o2: 64, co2: 44, h2o: 36 };
export const TARGET_CO2 = 132;

type State = { m: number; checked: boolean };
const INITIAL: State = { m: 16, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.m === "number" && Number.isInteger(s.m / 8) && s.m >= 0 && s.m <= 80;
  return { m: ok ? (s.m as number) : 16, checked: s.checked === true };
};

/** Masas (g) que intervienen al quemar m gramos de metano. */
export function burn(m: number) {
  const k = m / PER16.ch4;
  return { o2: k * PER16.o2, co2: k * PER16.co2, h2o: k * PER16.h2o };
}

export function checkEmission(m: number) {
  const b = burn(m);
  if (b.co2 === TARGET_CO2) return { ok: true, message: "Conseguido: 48 g de metano son 3 veces 16 g, así que emiten 3 · 44 = 132 g de CO₂. El CO₂ pesa más que el combustible: lleva el oxígeno del aire." };
  return { ok: false, message: `Quemar ${m} g de metano emite ${m} · 44 / 16 = ${num(b.co2)} g de CO₂; tienen que ser 132 g.` };
}

const HABER: Species[] = [
  { key: "N2", side: "R", label: "N₂", mol: MOL.N2 },
  { key: "H2", side: "R", label: "H₂", mol: MOL.H2 },
  { key: "NH3", side: "P", label: "NH₃", mol: MOL.NH3 },
];

export default function L20Industria() {
  const [state, setState] = useNotebookState("fq3-20", INITIAL, validate);
  const result = state.checked ? checkEmission(state.m) : null;
  const solved = result?.ok === true;
  const b = burn(state.m);

  const pages: NotebookPage[] = [
    {
      title: "La química en la industria",
      beats: 2,
      tutor: {
        say: ["Fertilizantes, plásticos, medicamentos o cemento salen de reacciones químicas industriales."],
        doubts: [{ id: "catalizador", label: "¿Para qué sirven los catalizadores aquí?", message: "Para obtener más producto, más deprisa y con menos energía. El proceso Haber-Bosch usa un catalizador de hierro." }],
      },
    },
    {
      title: "Impacto ambiental",
      beats: 2,
      tutor: {
        say: ["Quemar combustibles fósiles emite CO₂, un gas de efecto invernadero que contribuye al cambio climático."],
        doubts: [{ id: "verde", label: "¿Qué es la química verde?", message: "La que busca procesos con menos energía, menos residuos y materias primas renovables." }],
      },
    },
    {
      title: "Cuánto CO₂ se emite",
      done: solved,
      tutor: {
        say: ["Al quemar 16 g de metano se forman 44 g de CO₂. Quema el metano justo para emitir 132 g de CO₂."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Las masas son proporcionales: ¿cuántas veces 44 g son 132 g?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-20" title="Aplicaciones industriales y ambientales" level="Física y Química · 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · reacciones a gran escala">La química en la industria</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El amoniaco se fabrica con el proceso Haber-Bosch, N₂ + 3 H₂ → 2 NH₃, y se usa para hacer fertilizantes que alimentan a miles de millones de personas.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La cal y el cemento se obtienen calentando caliza: CaCO₃ → CaO + CO₂. Esa reacción también emite CO₂.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Síntesis del amoniaco">
                    <ReactionBench species={HABER} counts={{ N2: 1, H2: 3, NH3: 2 }} interactive={false} />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · emisiones">Impacto ambiental</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si falta oxígeno, la combustión es <strong>incompleta</strong> y se forma CO, un gas tóxico, o hollín.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Los óxidos de azufre y de nitrógeno se disuelven en el agua de las nubes y causan la <strong>lluvia ácida</strong>.</p>
                    <Note tone="green">Ahorrar energía y usar renovables reduce todas estas emisiones.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Chimenea que emite gases y lluvia ácida">
                    <rect x={90} y={150} width={40} height={130} fill={`${C.muted}55`} stroke={C.ink} />
                    <rect x={40} y={230} width={140} height={50} fill={`${C.muted}33`} stroke={C.ink} />
                    {["CO₂", "CO", "SO₂", "NO₂"].map((g, i) => (
                      <text key={g} x={120 + i * 40} y={130 - i * 22} fontSize={14} fill={i < 2 ? C.ink : C.derivative} opacity={i < 2 || beat >= 1 ? 1 : 0.15}>
                        {g}
                      </text>
                    ))}
                    {beat >= 1 && (
                      <g>
                        <ellipse cx={360} cy={70} rx={70} ry={26} fill={`${C.muted}44`} stroke={C.muted} />
                        {Array.from({ length: 8 }, (_, i) => (
                          <line key={i} x1={310 + i * 14} y1={105 + (i % 2) * 12} x2={304 + i * 14} y2={125 + (i % 2) * 12} stroke={C.derivative} strokeWidth={2} />
                        ))}
                        <text x={360} y={170} textAnchor="middle" fontSize={13} fill={C.derivative}>
                          lluvia ácida
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Cuánto CO₂ se emite</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Al quemar 16 g de metano (CH₄ + 2 O₂ → CO₂ + 2 H₂O) se forman 44 g de CO₂. ¿Cuánto metano hay que quemar para emitir 132 g de CO₂?</p>
                <p className="nb-caption">Arrastra el punto de la escala de metano. Las barras muestran las masas que intervienen.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: metano necesario para emitir 132 gramos de CO₂">
                  <EnergyBar x={80} y={230} value={state.m} max={320} unit="g" label="CH₄" color={C.ink} height={190} />
                  <EnergyBar x={170} y={230} value={b.o2} max={320} unit="g" label="O₂" color={C.curve} height={190} />
                  <text x={215} y={150} textAnchor="middle" fontSize={20} fill={C.muted}>
                    →
                  </text>
                  <EnergyBar x={290} y={230} value={b.co2} max={320} unit="g" label="CO₂" color={solved ? C.tangent : C.derivative} height={190} />
                  <EnergyBar x={380} y={230} value={b.h2o} max={320} unit="g" label="H₂O" color={C.muted} height={190} />
                  <line x1={262} x2={318} y1={230 - (TARGET_CO2 / 320) * 190} y2={230 - (TARGET_CO2 / 320) * 190} stroke={C.tangent} strokeDasharray="4 3" />
                  <Scale x0={110} y={290} width={240} min={0} max={80} step={8} value={state.m} label="CH₄" unit="g" color={C.ink} onChange={(m) => setState((s) => (s.m === m ? s : { m, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

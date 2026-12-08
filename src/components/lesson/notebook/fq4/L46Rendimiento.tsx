"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { EnergyBar } from "../fq2/energia";
import { plainRelation } from "../format";

/** Física y Química 4.º ESO · 10 Trabajo, energía y potencia · 5. Rendimiento. */

/** Reto (g = 10 m/s²): un motor sube 50 kg a 6 m (3000 J útiles) con un rendimiento del 75 %. ¿Cuánta energía consume? → 4000 J. */
export const USEFUL = 50 * 10 * 6;

type State = { e: number; checked: boolean };
const INITIAL: State = { e: 6000, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.e === "number" && Number.isInteger(s.e / 500) && s.e >= 1000 && s.e <= 6000;
  return { e: ok ? (s.e as number) : 6000, checked: s.checked === true };
};

/** Rendimiento (%) con la energía consumida e, redondeado a milésimas. */
export const efficiency = (e: number, useful = USEFUL) => Math.round((useful / e) * 100 * 1000) / 1000;

export function checkEnergy(e: number) {
  if (e < USEFUL) return { ok: false, message: `Con ${e} J no se pueden sacar 3000 J útiles: ninguna máquina da más energía de la que consume.` };
  const eta = efficiency(e);
  if (eta === 75) return { ok: true, message: "Conseguido: η = 3000 / 4000 = 0,75 → 75 %. Los otros 1000 J se pierden como calor." };
  return { ok: false, message: `Con ${e} J consumidos, η = 3000 / ${e} ${plainRelation(eta)} %. Tiene que salir el 75 %.` };
}

export default function L46Rendimiento() {
  const [state, setState] = useNotebookState("fq4-46", INITIAL, validate);
  const result = state.checked ? checkEnergy(state.e) : null;
  const solved = result?.ok === true;
  const lost = Math.max(0, state.e - USEFUL);

  const pages: NotebookPage[] = [
    {
      title: "Rendimiento de una máquina",
      beats: 2,
      tutor: {
        say: ["Ninguna máquina aprovecha toda la energía que consume. El rendimiento dice qué parte se convierte en energía útil."],
        doubts: [{ id: "cien", label: "¿Puede haber un rendimiento del 100 %?", message: "No en una máquina real: siempre hay rozamientos y pérdidas de calor." }],
      },
    },
    {
      title: "La energía se degrada",
      beats: 2,
      tutor: {
        say: ["La energía que se pierde no desaparece: acaba como calor repartido en el entorno, difícil de aprovechar."],
        doubts: [{ id: "ahorro", label: "¿Entonces por qué hay que ahorrar energía?", message: "Porque cada transformación deja energía menos útil. La cantidad se conserva, pero la calidad baja." }],
      },
    },
    {
      title: "Ajusta el consumo",
      done: solved,
      tutor: {
        say: ["Un motor sube 50 kg a 6 m de altura con un rendimiento del 75 %. Ajusta la energía que consume."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Energía útil: m g h = 50 · 10 · 6. Esa energía tiene que ser el 75 % de la consumida." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-46" title="Rendimiento" level="Física y Química · 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · η = útil / consumida">Rendimiento de una máquina</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\eta = \dfrac{E_{\text{útil}}}{E_{\text{consumida}}} \cdot 100" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Una bombilla de filamento convierte en luz solo el 10 % de la energía; una LED, mucho más.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Energía consumida, útil y perdida de una bombilla">
                    <EnergyBar x={150} y={250} value={100} max={100} label="consumida" height={170} color={C.ink} />
                    {beat >= 1 && <EnergyBar x={260} y={250} value={10} max={100} label="luz" height={170} color={C.tangent} />}
                    {beat >= 1 && <EnergyBar x={370} y={250} value={90} max={100} label="calor" height={170} color={C.derivative} />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · conservación y degradación">La energía se degrada</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Consumida = útil + perdida. La energía no se crea ni se destruye.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Pero el calor repartido en el aire ya no sirve para mover un motor: la energía se degrada.</p>
                    <Note tone="blue">Por eso conviene usar máquinas de rendimiento alto.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Energía útil y energía perdida">
                    <path d="M60,130 H260" stroke={C.ink} strokeWidth={60} opacity={0.25} />
                    <path d="M260,112 H420" stroke={C.tangent} strokeWidth={24} opacity={0.6} />
                    <text x={430} y={116} fontSize={12} fill={C.tangent}>
                      útil
                    </text>
                    {beat >= 1 && <path d="M260,148 C320,148 330,200 340,260" fill="none" stroke={C.derivative} strokeWidth={36} opacity={0.4} />}
                    {beat >= 1 && (
                      <text x={360} y={262} fontSize={12} fill={C.derivative}>
                        calor
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Ajusta el consumo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un motor sube una carga de 50 kg a 6 m de altura y tiene un rendimiento del 75 %. ¿Cuánta energía consume? (g = 10 m/s²)</p>
                <p className="nb-caption">Arrastra el punto de la escala de la energía consumida.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: energía consumida por el motor">
                  <EnergyBar x={150} y={230} value={state.e} max={6000} label="consumida" height={170} color={solved ? C.tangent : C.ink} />
                  <EnergyBar x={260} y={230} value={USEFUL} max={6000} label="útil" height={170} color={C.tangent} />
                  <EnergyBar x={370} y={230} value={lost} max={6000} label="perdida" height={170} color={C.derivative} />
                  <Scale x0={110} y={292} width={240} min={1000} max={6000} step={500} value={state.e} label="E" unit="J" color={C.point} onChange={(e) => setState((s) => (s.e === e ? s : { e, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

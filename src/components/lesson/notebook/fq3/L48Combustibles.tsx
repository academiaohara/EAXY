"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { EnergyBar } from "../fq2/energia";

/** Física y Química 3.º ESO · 10 Química y sociedad · 3. Combustibles y contaminación atmosférica. */

/** Emisiones por viajero y kilómetro (g de CO₂). Reto: viajar en tren en vez de en coche y evitar 36 kg de CO₂. */
export const CAR = 120;
export const TRAIN = 30;
export const TARGET_KG = 36;

type State = { km: number; checked: boolean };
const INITIAL: State = { km: 200, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.km === "number" && Number.isInteger(s.km / 50) && s.km >= 50 && s.km <= 600;
  return { km: ok ? (s.km as number) : 200, checked: s.checked === true };
};

/** kg de CO₂ de un viaje de `km` kilómetros a `g` gramos por kilómetro. */
export const emissions = (km: number, g: number) => (km * g) / 1000;
export const avoided = (km: number) => emissions(km, CAR) - emissions(km, TRAIN);

export function checkTrip(km: number) {
  const a = avoided(km);
  if (Math.abs(a - TARGET_KG) < 1e-9) return { ok: true, message: "Conseguido: cada kilómetro en tren evita 120 − 30 = 90 g de CO₂, y 400 · 90 = 36 000 g = 36 kg." };
  return { ok: false, message: `En ${km} km se evitan ${km} · 90 = ${km * 90} g = ${num(a)} kg de CO₂; tienen que ser 36 kg.` };
}

export default function L48Combustibles() {
  const [state, setState] = useNotebookState("fq3-48", INITIAL, validate);
  const result = state.checked ? checkTrip(state.km) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Combustibles",
      beats: 2,
      tutor: {
        say: ["Un combustible reacciona con el oxígeno y desprende energía en forma de calor y luz."],
        doubts: [{ id: "hidrogeno", label: "¿Y el hidrógeno?", message: "Al arder solo produce agua, pero hay que fabricarlo, y eso también gasta energía." }],
      },
    },
    {
      title: "Contaminantes del aire",
      beats: 2,
      tutor: {
        say: ["La combustión emite CO₂ y, según el combustible y cómo se queme, otros gases contaminantes."],
        doubts: [{ id: "co", label: "¿Por qué es peligroso el CO?", message: "Se forma cuando falta oxígeno. Es tóxico e incoloro: por eso hay que ventilar estufas y calderas." }],
      },
    },
    {
      title: "Ve en tren",
      done: solved,
      tutor: {
        say: ["En coche se emiten unos 120 g de CO₂ por km y viajero; en tren, unos 30 g. ¿Qué viaje en tren evita 36 kg de CO₂?"],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Cada kilómetro en tren ahorra 90 g. ¿Cuántos kilómetros hacen 36 000 g?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-48" title="Combustibles y contaminación atmosférica" level="Física y Química · 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · fósiles y alternativas">Combustibles</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Fósiles</strong>: carbón, petróleo y gas natural. Se formaron en millones de años, no son renovables y al quemarse emiten CO₂.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Biocombustibles</strong> y biomasa proceden de materia orgánica reciente; su balance de CO₂ puede ser menor.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Combustibles fósiles y biocombustibles">
                    {["carbón", "petróleo", "gas natural"].map((f, i) => (
                      <g key={f}>
                        <rect x={60 + i * 130} y={90} width={110} height={40} rx={8} fill={`${C.ink}18`} stroke={C.ink} />
                        <text x={115 + i * 130} y={115} textAnchor="middle" fontSize={13} fill={C.ink}>
                          {f}
                        </text>
                      </g>
                    ))}
                    {beat >= 1 &&
                      ["biodiésel", "bioetanol", "biomasa"].map((f, i) => (
                        <g key={f}>
                          <rect x={60 + i * 130} y={190} width={110} height={40} rx={8} fill={`${C.tangent}22`} stroke={C.tangent} />
                          <text x={115 + i * 130} y={215} textAnchor="middle" fontSize={13} fill={C.ink}>
                            {f}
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
              <PageHeading eyebrow="Explicar · CO, NOₓ, SO₂ y partículas">Contaminantes del aire</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Además de CO₂, la combustión puede emitir CO (si falta oxígeno), óxidos de nitrógeno, dióxido de azufre y partículas.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El SO₂ y los NOₓ forman ácidos con el agua del aire: la <strong>lluvia ácida</strong>, que acidifica lagos y corroe la piedra caliza.</p>
                    <Note tone="green">Filtros en las chimeneas, combustibles sin azufre y catalizadores en los coches la reducen.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tubo de escape con sus gases">
                    <rect x={60} y={170} width={120} height={24} rx={4} fill={`${C.muted}66`} stroke={C.ink} />
                    {["CO₂", "CO", "NOₓ", "SO₂"].map((g, i) => (
                      <text key={g} x={200 + i * 55} y={186 - (i % 2) * 24} fontSize={14} fill={i === 0 ? C.ink : C.derivative} opacity={i < 2 || beat >= 1 ? 1 : 0.15}>
                        {g}
                      </text>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Ve en tren</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">En coche se emiten unos 120 g de CO₂ por kilómetro y viajero; en tren, unos 30 g. ¿Qué distancia tiene que tener un viaje para que hacerlo en tren evite 36 kg de CO₂?</p>
                <p className="nb-caption">Arrastra el punto de la escala de distancia. Las barras son el CO₂ de cada viaje.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: distancia en tren que evita 36 kilos de CO₂">
                  <EnergyBar x={150} y={230} value={emissions(state.km, CAR)} max={72} unit="kg" label="coche" color={C.derivative} />
                  <EnergyBar x={240} y={230} value={emissions(state.km, TRAIN)} max={72} unit="kg" label="tren" color={C.tangent} />
                  <text x={360} y={130} textAnchor="middle" fontSize={15} fill={solved ? C.tangent : C.ink}>
                    {`se evitan ${num(avoided(state.km))} kg`}
                  </text>
                  <Scale x0={110} y={285} width={240} min={50} max={600} step={50} value={state.km} label="viaje" unit="km" color={C.ink} onChange={(km) => setState((s) => (s.km === km ? s : { km, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

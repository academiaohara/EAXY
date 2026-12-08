"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "./movimiento";
import { Arrow } from "./fuerzas";
import { Ball, EnergyBar } from "./energia";

/** Física y Química 2.º ESO · 08 La energía · 2. Energía cinética y potencial. */

export const G = 9.8;
/** Maceta de 2 kg a 10 m: Ep = 196 J. */
export const POT_MASS = 2;
export const POT_HEIGHT = 10;
export const BALL_MASS = 2;

/** Reto: que la pelota de 2 kg tenga la misma energía cinética que la maceta tiene de potencial. */
type State = { v: number; checked: boolean };
const INITIAL: State = { v: 5, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.v === "number" && Number.isInteger(s.v) && s.v >= 0 && s.v <= 20;
  return { v: ok ? (s.v as number) : 5, checked: s.checked === true };
};

/** Energía cinética en julios (redondeada a décimas). */
export const kinetic = (m: number, v: number) => Math.round(0.5 * m * v * v * 10) / 10;
/** Energía potencial gravitatoria en julios (redondeada a décimas). */
export const potential = (m: number, h: number) => Math.round(m * G * h * 10) / 10;

export function checkBall(v: number) {
  const ec = kinetic(BALL_MASS, v);
  const ep = potential(POT_MASS, POT_HEIGHT);
  if (ec === ep) return { ok: true, message: "Conseguido: Ec = ½ · 2 · 14² = 196 J, igual que la Ep de la maceta (2 · 9,8 · 10 = 196 J)." };
  return { ok: false, message: `Con ${v} m/s, Ec = ½ · 2 · ${v}² = ${num(ec)} J; tiene que valer 196 J. ${ec < ep ? "Más deprisa." : "Más despacio."}` };
}

export default function L36CineticaPotencial() {
  const [state, setState] = useNotebookState("fq2-36", INITIAL, validate);
  const result = state.checked ? checkBall(state.v) : null;

  const pages: NotebookPage[] = [
    {
      title: "Energía de movimiento y de posición",
      beats: 2,
      tutor: {
        say: ["Un cuerpo en movimiento tiene energía cinética; uno a cierta altura, energía potencial gravitatoria."],
        doubts: [{ id: "mecanica", label: "¿Qué es la energía mecánica?", message: "La suma de las dos: Em = Ec + Ep." }],
      },
    },
    {
      title: "Doble velocidad, cuádruple energía",
      beats: 2,
      tutor: {
        say: ["La energía cinética depende del cuadrado de la velocidad; la potencial es proporcional a la altura."],
        doubts: [{ id: "frenar", label: "¿Por eso cuesta más frenar a 100 km/h?", message: "Sí: a doble velocidad, los frenos tienen que disipar cuatro veces más energía." }],
      },
    },
    {
      title: "Iguala las dos energías",
      done: result?.ok === true,
      tutor: {
        say: ["Una maceta de 2 kg está a 10 m del suelo. Lanza una pelota de 2 kg con la velocidad que le dé la misma energía cinética."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Con m = 2 kg, Ec = ½ · 2 · v² = v². ¿Qué número al cuadrado da 196?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-36" title="Energía cinética y potencial" level="Física y Química · 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · dos fórmulas">Energía de movimiento y de posición</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La energía <strong>cinética</strong> depende de la masa y de la velocidad (m en kg, v en m/s):</p>
                    <Formula tex="E_c = \tfrac{1}{2}\, m \, v^2" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La energía <strong>potencial gravitatoria</strong> depende de la masa y de la altura (g = 9,8 N/kg):</p>
                    <Formula tex="E_p = m \, g \, h" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Una pelota rodando y otra a cierta altura">
                    <line x1={30} x2={450} y1={260} y2={260} stroke={C.ink} />
                    <Ball x={120} y={248} color={C.curve} />
                    <Arrow x1={136} y1={248} x2={200} y2={248} color={C.curve} label="v" />
                    <text x={120} y={290} textAnchor="middle" fontSize={13} fill={C.curve}>
                      Ec
                    </text>
                    {beat >= 1 && (
                      <>
                        <Ball x={340} y={90} color={C.secant} />
                        <line x1={380} x2={380} y1={90} y2={260} stroke={C.secant} strokeDasharray="5 4" />
                        <text x={390} y={180} fontSize={14} fill={C.secant}>
                          h
                        </text>
                        <text x={340} y={290} textAnchor="middle" fontSize={13} fill={C.secant}>
                          Ep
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
              <PageHeading eyebrow="Explicar · el cuadrado de la velocidad">Doble velocidad, cuádruple energía</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un coche de 1000 kg a 10 m/s:</p>
                    <Formula tex="E_c = \tfrac{1}{2} \cdot 1000 \cdot 10^2 = 50\,000\ \text{J}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El mismo coche a 20 m/s:</p>
                    <Formula tex="E_c = \tfrac{1}{2} \cdot 1000 \cdot 20^2 = 200\,000\ \text{J}" />
                    <Note tone="blue">Doble velocidad: cuatro veces más energía. En cambio, doble altura da solo el doble de Ep.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Energía cinética de un coche a 10 y a 20 metros por segundo">
                    <EnergyBar x={130} y={250} value={50} max={200} unit="kJ" label="10 m/s" color={C.curve} height={200} width={50} />
                    <g opacity={beat >= 1 ? 1 : 0.15}>
                      <EnergyBar x={330} y={250} value={200} max={200} unit="kJ" label="20 m/s" color={C.derivative} height={200} width={50} />
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Iguala las dos energías</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una maceta de 2 kg está en un balcón a 10 m del suelo. ¿A qué velocidad tiene que ir una pelota de 2 kg para tener la misma energía cinética?</p>
                <p className="nb-caption">Arrastra el punto de la escala de velocidad y compara las dos barras.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: velocidad de la pelota para igualar la energía potencial de la maceta">
                  <line x1={40} x2={440} y1={240} y2={240} stroke={C.ink} />
                  <path d="M60,70 l4,-22 h22 l4,22 z" fill={`${C.secant}55`} stroke={C.secant} />
                  <line x1={50} x2={100} y1={70} y2={70} stroke={C.ink} strokeWidth={3} />
                  <text x={75} y={258} textAnchor="middle" fontSize={12} fill={C.muted}>
                    10 m · 2 kg
                  </text>
                  <line x1={75} x2={75} y1={72} y2={240} stroke={C.muted} strokeDasharray="4 4" />
                  <Ball x={150} y={228} color={C.curve} />
                  {state.v > 0 && <Arrow x1={166} y1={228} x2={166 + state.v * 4} y2={228} color={C.curve} />}
                  <EnergyBar x={320} y={240} value={potential(POT_MASS, POT_HEIGHT)} max={400} label="Ep maceta" color={C.secant} />
                  <EnergyBar x={400} y={240} value={kinetic(BALL_MASS, state.v)} max={400} label="Ec pelota" color={solved ? C.tangent : C.curve} />
                  <Scale x0={110} y={295} width={240} min={0} max={20} step={1} value={state.v} label="v" unit="m/s" color={C.curve} onChange={(v) => setState((s) => (s.v === v ? s : { v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

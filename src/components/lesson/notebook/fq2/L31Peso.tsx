"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "./movimiento";

/** Física y Química 2.º ESO · 07 Las fuerzas · 2. Peso, masa y gravedad. */

export const G_EARTH = 9.8;
export const G_MOON = 1.6;
export const TARGET_MOON = 16;

/** Reto: cargar la mochila hasta que en la Luna pese 16 N. */
type State = { mass: number; checked: boolean };
const INITIAL: State = { mass: 2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.mass === "number" && Number.isInteger(s.mass) && s.mass >= 0 && s.mass <= 20;
  return { mass: ok ? (s.mass as number) : 2, checked: s.checked === true };
};

/** Peso en newtons, redondeado a décimas para evitar arrastres de coma flotante. */
export const weight = (m: number, g: number) => Math.round(m * g * 10) / 10;

export function checkBackpack(mass: number) {
  const moon = weight(mass, G_MOON);
  if (moon === TARGET_MOON)
    return { ok: true, message: `Conseguido: 10 kg en la Luna pesan 1,6 · 10 = 16 N. En la Tierra, la misma mochila pesa ${num(weight(10, G_EARTH))} N.` };
  return { ok: false, message: `Con ${mass} kg, en la Luna marca ${num(moon)} N; tiene que marcar 16 N. Recuerda: P = m · g, con g = 1,6 N/kg en la Luna.` };
}

/** Dinamómetro con la mochila colgada: el muelle se alarga con el peso. */
function Dynamometer({ x, weightN, label, max, color }: { x: number; weightN: number; label: string; max: number; color: string }) {
  const stretch = 20 + (Math.min(weightN, max) / max) * 110;
  const coils = Array.from({ length: 9 }, (_, i) => `${i % 2 ? x + 10 : x - 10},${60 + ((i + 1) * stretch) / 10}`).join(" L");
  return (
    <g>
      <rect x={x - 20} y={30} width={40} height={22} rx={4} fill="#fffef7" stroke={C.ink} />
      <path d={`M${x},52 L${coils} L${x},${60 + stretch}`} stroke={C.ink} strokeWidth={1.6} fill="none" />
      <rect x={x - 26} y={62 + stretch} width={52} height={44} rx={10} fill={`${C.secant}33`} stroke={C.secant} />
      <text x={x} y={20} textAnchor="middle" fontSize={13} fill={C.muted}>
        {label}
      </text>
      <rect x={x - 44} y={250} width={88} height={30} rx={6} fill="#fffef7" stroke={color} />
      <text x={x} y={270} textAnchor="middle" fontSize={15} fill={color}>
        {`${num(weightN)} N`}
      </text>
    </g>
  );
}

export default function L31Peso() {
  const [state, setState] = useNotebookState("fq2-31", INITIAL, validate);
  const result = state.checked ? checkBackpack(state.mass) : null;

  const pages: NotebookPage[] = [
    {
      title: "Masa y peso",
      beats: 2,
      tutor: {
        say: ["La masa es la cantidad de materia; el peso es la fuerza con que un astro atrae esa masa."],
        doubts: [{ id: "kilos", label: "¿Peso 50 kilos?", message: "En el lenguaje de la calle sí, pero en física 50 kg es tu masa. Tu peso en la Tierra es 490 N." }],
      },
    },
    {
      title: "En otros astros",
      beats: 2,
      tutor: {
        say: ["La masa no cambia al viajar; el peso depende de la gravedad de cada astro."],
        doubts: [{ id: "cero", label: "¿En el espacio no pesas nada?", message: "Lejos de todo astro, el peso sería casi cero, pero la masa sigue siendo la misma." }],
      },
    },
    {
      title: "Carga la mochila",
      done: result?.ok === true,
      tutor: {
        say: ["Carga la mochila de un astronauta para que en la Luna el dinamómetro marque 16 N."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "En la Luna cada kilogramo pesa 1,6 N. ¿Cuántos kilos hacen 16 N?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-31" title="Peso, masa y gravedad" level="Física y Química · 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · dos magnitudes distintas">Masa y peso</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="P = m \cdot g" />
                    <p>La masa se mide en kilogramos y el peso, como toda fuerza, en newtons. En la Tierra, g = 9,8 N/kg.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="P = 50\ \text{kg} \cdot 9{,}8\ \text{N/kg} = 490\ \text{N}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dinamómetro con una masa colgada en la Tierra">
                    <Dynamometer x={240} weightN={beat >= 1 ? 490 : 0} label="Tierra" max={500} color={C.curve} />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · misma masa, otro peso">En otros astros</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una mochila de 5 kg pesa 49 N en la Tierra.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En la Luna, con g = 1,6 N/kg, la misma mochila pesa 8 N. Sigue teniendo 5 kg.</p>
                    <Note tone="blue">Marte: g = 3,7 N/kg. Júpiter: g ≈ 24,8 N/kg.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="La misma mochila en la Tierra y en la Luna">
                    <Dynamometer x={150} weightN={49} label="Tierra · 5 kg" max={200} color={C.curve} />
                    <g opacity={beat >= 1 ? 1 : 0.2}>
                      <Dynamometer x={330} weightN={8} label="Luna · 5 kg" max={200} color={C.derivative} />
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Carga la mochila</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un astronauta quiere llevar en la Luna una mochila que pese 16 N. ¿Cuánta masa tiene que meter?</p>
                <p className="nb-caption">Arrastra el punto de la escala de masa. Los dos dinamómetros marcan el peso de la mochila en la Tierra y en la Luna.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: masa de la mochila para que pese 16 newtons en la Luna">
                  <Dynamometer x={150} weightN={weight(state.mass, G_EARTH)} label="Tierra" max={200} color={C.curve} />
                  <Dynamometer x={330} weightN={weight(state.mass, G_MOON)} label="Luna" max={200} color={solved ? C.tangent : C.derivative} />
                  <Scale x0={110} y={305} width={250} min={0} max={20} step={1} value={state.mass} label="m" unit="kg" color={C.ink} onChange={(mass) => setState((s) => (s.mass === mass ? s : { mass, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

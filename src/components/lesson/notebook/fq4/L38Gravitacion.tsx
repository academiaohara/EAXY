"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";

/** Física y Química 4.º ESO · 09 Fuerzas gravitatorias · 1. Ley de la gravitación universal. */

/** Reto: dos esferas se atraen con F₀ a la distancia d₀. ¿A qué distancia la fuerza es F₀ / 4? → 2 d₀. */
type State = { d: number; checked: boolean };
const INITIAL: State = { d: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.d === "number" && Number.isInteger(s.d * 2) && s.d >= 1 && s.d <= 4;
  return { d: ok ? (s.d as number) : 1, checked: s.checked === true };
};

/** Fuerza relativa F / F₀ a la distancia d (en múltiplos de d₀), con masas en múltiplos de las iniciales. */
export const relForce = (d: number, k1 = 1, k2 = 1) => (k1 * k2) / (d * d);

export function checkDistance(d: number) {
  const f = relForce(d);
  if (f === 0.25) return { ok: true, message: "Conseguido: al doble de distancia, F = F₀ / 2² = F₀ / 4. La fuerza baja con el cuadrado de la distancia." };
  const frac = d === 1 ? "F₀" : `F₀ / ${num(d * d)}`;
  return { ok: false, message: `A ${num(d)} d₀ la fuerza es F₀ / ${num(d)}² = ${frac}. Tiene que quedar F₀ / 4.` };
}

/** Dos esferas a una distancia d (en múltiplos de d₀ = 80 px) con sus fuerzas de atracción. */
function Pair({ d, color, k1 = 1 }: { d: number; color: string; k1?: number }) {
  const x1 = 100;
  const x2 = 100 + d * 80;
  const f = relForce(d, k1) * 70;
  return (
    <g>
      <circle cx={x1} cy={150} r={18 + 6 * (k1 - 1)} fill={`${C.curve}44`} stroke={C.curve} />
      <circle cx={x2} cy={150} r={18} fill={`${C.derivative}44`} stroke={C.derivative} />
      <Arrow x1={x1} y1={110} x2={x1 + f} y2={110} color={color} />
      <Arrow x1={x2} y1={110} x2={x2 - f} y2={110} color={color} />
      <line x1={x1} x2={x2} y1={190} y2={190} stroke={C.muted} strokeDasharray="4 4" />
      <text x={(x1 + x2) / 2} y={208} textAnchor="middle" fontSize={12} fill={C.muted}>
        {d === 1 ? "d₀" : `${num(d)} d₀`}
      </text>
    </g>
  );
}

export default function L38Gravitacion() {
  const [state, setState] = useNotebookState("fq4-38", INITIAL, validate);
  const result = state.checked ? checkDistance(state.d) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Todo atrae a todo",
      beats: 2,
      tutor: {
        say: ["Dos cuerpos cualesquiera se atraen con una fuerza proporcional a sus masas e inversa al cuadrado de la distancia."],
        doubts: [{ id: "noto", label: "¿Por qué no noto la atracción de una mesa?", message: "Porque G es diminuta: solo con masas enormes, como la Tierra, la fuerza se nota." }],
      },
    },
    {
      title: "Masa y distancia",
      beats: 2,
      tutor: {
        say: ["Si una masa se duplica, la fuerza se duplica. Si la distancia se duplica, la fuerza se divide entre 4."],
        doubts: [{ id: "parejas", label: "¿Quién atrae más a quién?", message: "Las dos fuerzas son iguales y opuestas (tercera ley). La Tierra te atrae lo mismo que tú a ella." }],
      },
    },
    {
      title: "Aleja las esferas",
      done: solved,
      tutor: {
        say: ["Dos esferas se atraen con una fuerza F₀ a la distancia d₀. Sepáralas hasta que la fuerza sea la cuarta parte."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "F ∝ 1 / d². ¿Qué número al cuadrado da 4?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-38" title="Ley de la gravitación universal" level="Física y Química · 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · Newton, 1687">Todo atrae a todo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="F = G\,\dfrac{m_1\,m_2}{d^2}" />
                    <p>G = 6,674 · 10⁻¹¹ N·m²/kg². La fuerza siempre es atractiva.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Dos personas de 70 kg a 1 m se atraen con unos 3 · 10⁻⁷ N: nada perceptible.</p>
                    <Note tone="blue">La misma ley explica la caída de una manzana y la órbita de la Luna.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dos masas que se atraen">
                    <Pair d={beat >= 1 ? 3 : 2} color={C.point} />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · proporcionalidad">Masa y distancia</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Doble de masa en una de las esferas → doble de fuerza.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Doble de distancia → fuerza entre 4. Triple → entre 9.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Efecto de la masa y de la distancia en la fuerza">
                    {beat === 0 ? <Pair d={2} k1={2} color={C.tangent} /> : <Pair d={3} color={C.derivative} />}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Aleja las esferas</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Dos esferas se atraen con una fuerza F₀ cuando están a la distancia d₀. ¿A qué distancia la fuerza es F₀ / 4?</p>
                <p className="nb-caption">Arrastra el punto de la escala de distancia: las flechas muestran la fuerza.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: distancia a la que la fuerza es la cuarta parte">
                  <Pair d={state.d} color={solved ? C.tangent : C.point} />
                  <Scale x0={110} y={270} width={240} min={1} max={4} step={0.5} value={state.d} label="d" unit="d₀" color={C.point} onChange={(d) => setState((s) => (s.d === d ? s : { d, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

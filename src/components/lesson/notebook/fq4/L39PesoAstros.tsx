"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Rail } from "../fq2/atomo";
import { plainRelation } from "../format";

/** Física y Química 4.º ESO · 09 Fuerzas gravitatorias · 2. Peso en los cuerpos celestes. */

/** Reto (g Tierra = 10 m/s²): construir un planeta donde una persona de 60 kg pese la mitad que en la Tierra. g = 10 · M / R² → M = 2, R = 2. */
export const G_EARTH = 10;
export const PERSON = 60;
export const MAX = 4;

type State = { m: number; r: number; checked: boolean };
const INITIAL: State = { m: 1, r: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = (v: unknown) => typeof v === "number" && Number.isInteger(v) && v >= 1 && v <= MAX;
  return ok(s.m) && ok(s.r) ? { m: s.m as number, r: s.r as number, checked: s.checked === true } : INITIAL;
};

/** Gravedad en la superficie de un planeta con M y R en múltiplos de los de la Tierra. */
export const surfaceG = (m: number, r: number) => (G_EARTH * m) / (r * r);
export const weightOn = (m: number, r: number, mass = PERSON) => mass * surfaceG(m, r);

export function checkPlanet(m: number, r: number) {
  const w = weightOn(m, r);
  if (w === 300) return { ok: true, message: "Conseguido: g = 10 · 2 / 2² = 5 m/s², y P = 60 · 5 = 300 N, la mitad que en la Tierra. La masa de la persona sigue siendo 60 kg." };
  return { ok: false, message: `Con masa ×${m} y radio ×${r}: g = 10 · ${m} / ${r}² ${plainRelation(surfaceG(m, r))} m/s² y P ${plainRelation(w)} N. Tiene que pesar 300 N.` };
}

export default function L39PesoAstros() {
  const [state, setState] = useNotebookState("fq4-39", INITIAL, validate);
  const result = state.checked ? checkPlanet(state.m, state.r) : null;
  const solved = result?.ok === true;
  const radius = 20 + state.r * 16;

  const pages: NotebookPage[] = [
    {
      title: "El peso es una fuerza gravitatoria",
      beats: 2,
      tutor: {
        say: ["Tu peso es la atracción gravitatoria del astro en el que estás. La masa no cambia; el peso, sí."],
        doubts: [{ id: "bascula", label: "¿La báscula mide masa o peso?", message: "Mide la fuerza con que la empujas, es decir, tu peso, y la convierte a kilos suponiendo g de la Tierra." }],
      },
    },
    {
      title: "Otros astros",
      beats: 2,
      tutor: {
        say: ["La gravedad en la superficie depende de la masa del astro y de su radio."],
        doubts: [{ id: "escape", label: "¿Qué es la velocidad de escape?", message: "La mínima para alejarse sin volver: √(2 G M / R). En la Tierra, unos 11,2 km/s." }],
      },
    },
    {
      title: "Diseña un planeta",
      done: solved,
      tutor: {
        say: ["Construye un planeta en el que una persona de 60 kg pese la mitad que en la Tierra."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "g = 10 · M / R² (en múltiplos de la Tierra). Busca M / R² = 1/2." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-39" title="Peso en los cuerpos celestes" level="Física y Química · 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · P = m g">El peso es una fuerza gravitatoria</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="m\,g = G\,\dfrac{M\,m}{R^2} \;\Rightarrow\; g = G\,\dfrac{M}{R^2}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con la masa y el radio de la Tierra sale g ≈ 9,8 m/s².</p>
                    <Note tone="blue">g no depende de tu masa: todos caemos igual.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Persona sobre la Tierra">
                    <circle cx={240} cy={330} r={170} fill={`${C.curve}33`} stroke={C.curve} />
                    <circle cx={240} cy={140} r={8} fill={C.ink} />
                    <line x1={240} y1={148} x2={240} y2={160} stroke={C.ink} strokeWidth={3} />
                    {beat >= 1 && (
                      <text x={240} y={110} textAnchor="middle" fontSize={14} fill={C.ink}>
                        g ≈ 9,8 m/s²
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · Luna, Marte, Júpiter">Otros astros</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En la Luna, g ≈ 1,6 m/s²: pesarías unas seis veces menos.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En Marte, g ≈ 3,7 m/s²; en Júpiter, g ≈ 24,8 m/s².</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Gravedad en distintos astros">
                    {[
                      { n: "Luna", g: 1.6 },
                      { n: "Marte", g: 3.7 },
                      { n: "Tierra", g: 9.8 },
                      { n: "Júpiter", g: 24.8 },
                    ].map((a, i) => (
                      <g key={a.n} opacity={beat >= 1 || i === 0 || i === 2 ? 1 : 0.15}>
                        <rect x={80 + i * 90} y={260 - a.g * 8} width={50} height={a.g * 8} fill={`${C.derivative}55`} stroke={C.derivative} />
                        <text x={105 + i * 90} y={280} textAnchor="middle" fontSize={12} fill={C.ink}>
                          {a.n}
                        </text>
                        <text x={105 + i * 90} y={252 - a.g * 8} textAnchor="middle" fontSize={11} fill={C.muted}>
                          {String(a.g).replace(".", ",")}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Diseña un planeta</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">En la Tierra, una persona de 60 kg pesa 600 N (g = 10 m/s²). Ajusta la masa y el radio de un planeta, en múltiplos de los de la Tierra, para que allí pese la mitad.</p>
                <p className="nb-caption">Arrastra los puntos de los carriles de masa y de radio.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: planeta donde se pesa la mitad">
                  <circle cx={240} cy={150} r={radius} fill={solved ? `${C.tangent}44` : `${C.curve}${["22", "44", "66", "88"][state.m - 1]}`} stroke={solved ? C.tangent : C.curve} strokeWidth={2} />
                  <circle cx={240} cy={150 - radius - 14} r={6} fill={C.ink} />
                  <line x1={240} y1={150 - radius - 8} x2={240} y2={150 - radius} stroke={C.ink} strokeWidth={3} />
                  <text x={240} y={155} textAnchor="middle" fontSize={12} fill={C.ink}>
                    {`M ×${state.m} · R ×${state.r}`}
                  </text>
                  <Rail x0={140} y={258} width={200} value={state.m} max={MAX} label="masa" color={C.curve} onChange={(v) => {
                    const m = Math.max(1, v);
                    setState((s) => (s.m === m ? s : { ...s, m, checked: false }));
                  }} />
                  <Rail x0={140} y={298} width={200} value={state.r} max={MAX} label="radio" color={C.derivative} onChange={(v) => {
                    const r = Math.max(1, v);
                    setState((s) => (s.r === r ? s : { ...s, r, checked: false }));
                  }} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

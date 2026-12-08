"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Rail, shells } from "../fq2/atomo";

/** Física y Química 3.º ESO · 02 El átomo y el sistema periódico · 4. Distribución electrónica. */

/** Reto: colocar por capas los 15 electrones del fósforo (2 – 8 – 5). */
export const Z_P = 15;
export const CAPS = [2, 8, 8];

type State = { k: number[]; checked: boolean };
const INITIAL: State = { k: [2, 3, 0], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.k) && s.k.length === 3 && s.k.every((v, i) => Number.isInteger(v) && v >= 0 && v <= CAPS[i]);
  return { k: ok ? (s.k as number[]) : INITIAL.k, checked: s.checked === true };
};

/** «2 – 8 – 5»: capas ocupadas separadas por rayas. */
export const layout = (k: number[]) => k.filter((v, i) => v > 0 || k.slice(i + 1).some((w) => w > 0)).join(" – ") || "0";

export function checkShells(k: number[]) {
  const total = k.reduce((a, b) => a + b, 0);
  if (total !== Z_P) return { ok: false, message: `Has colocado ${total} electrones; el fósforo neutro tiene 15.` };
  if (k[0] < 2 || (k[2] > 0 && k[1] < 8))
    return { ok: false, message: "Están los 15, pero una capa interior no está llena. Los electrones ocupan primero la capa más cercana al núcleo: 2 en la 1.ª y 8 en la 2.ª." };
  return { ok: true, message: "Conseguido: 2 – 8 – 5. El fósforo tiene 5 electrones de valencia: tiende a ganar 3 para completar el octeto." };
}

/** Átomo con los electrones repartidos a mano por capas. */
function ShellAtom({ cx, cy, k, label, scale = 1 }: { cx: number; cy: number; k: number[]; label: string; scale?: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={16 * scale} fill={`${C.derivative}44`} stroke={C.derivative} />
      <text x={cx} y={cy + 5} textAnchor="middle" fontSize={14 * scale} fill={C.ink}>
        {label}
      </text>
      {k.map((n, s) => {
        const r = (40 + s * 30) * scale;
        return (
          <g key={s}>
            <circle cx={cx} cy={cy} r={r} fill="none" stroke={C.muted} strokeDasharray="4 4" />
            {Array.from({ length: n }, (_, i) => {
              const a = (2 * Math.PI * i) / n - Math.PI / 2;
              return <circle key={i} cx={cx + r * Math.cos(a)} cy={cy + r * Math.sin(a)} r={5 * scale} fill={C.curve} />;
            })}
          </g>
        );
      })}
    </g>
  );
}

export default function L08Capas() {
  const [state, setState] = useNotebookState("fq3-08", INITIAL, validate);
  const result = state.checked ? checkShells(state.k) : null;
  const solved = result?.ok === true;
  const setK = (i: number) => (v: number) =>
    setState((s) => (s.k[i] === v ? s : { k: s.k.map((w, j) => (j === i ? v : w)), checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Los electrones por capas",
      beats: 2,
      tutor: {
        say: ["Los electrones se colocan en capas alrededor del núcleo, empezando por la más cercana."],
        doubts: [{ id: "cuarta", label: "¿La 3.ª capa solo admite 8?", message: "Admite más, pero en los 20 primeros elementos, tras 8 electrones en la 3.ª se empieza la 4.ª." }],
      },
    },
    {
      title: "La regla del octeto",
      beats: 2,
      tutor: {
        say: ["Los gases nobles tienen la última capa completa y casi no reaccionan. Los demás átomos tienden a conseguirlo."],
        doubts: [{ id: "valencia", label: "¿Qué son los electrones de valencia?", message: "Los de la última capa. Son los que intervienen en las reacciones y los enlaces." }],
      },
    },
    {
      title: "Llena las capas del fósforo",
      done: solved,
      tutor: {
        say: ["El fósforo tiene Z = 15. Reparte sus electrones por capas."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Llena la 1.ª (2) y la 2.ª (8) antes de pasar a la 3.ª. Los que sobren de 15 van a la 3.ª." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-08" title="Distribución electrónica" level="Física y Química · 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · de dentro afuera">Los electrones por capas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La 1.ª capa admite hasta 2 electrones; la 2.ª, hasta 8; la 3.ª, en los primeros elementos, también 8.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El sodio (Z = 11) queda 2 – 8 – 1; el cloro (Z = 17), 2 – 8 – 7.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Capas de electrones del sodio y del cloro">
                    <ShellAtom cx={beat >= 1 ? 125 : 240} cy={150} k={shells(11)} label="Na" scale={0.85} />
                    <text x={beat >= 1 ? 125 : 240} y={290} textAnchor="middle" fontSize={16} fill={C.ink}>
                      2 – 8 – 1
                    </text>
                    {beat >= 1 && (
                      <>
                        <ShellAtom cx={355} cy={150} k={shells(17)} label="Cl" scale={0.85} />
                        <text x={355} y={290} textAnchor="middle" fontSize={16} fill={C.ink}>
                          2 – 8 – 7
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
              <PageHeading eyebrow="Explicar · ganar o perder hasta 8">La regla del octeto</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con 1, 2 o 3 electrones de valencia, al átomo le resulta más fácil <strong>perderlos</strong>: es un metal y forma cationes.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con 5, 6 o 7, le resulta más fácil <strong>ganar</strong> los que faltan hasta 8: es un no metal y forma aniones.</p>
                    <Note tone="green">Na⁺ y Cl⁻ quedan con 2 – 8 y 2 – 8 – 8, como los gases nobles neón y argón.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="El sodio pierde un electrón y el cloro gana uno">
                    <ShellAtom cx={125} cy={150} k={shells(10)} label="Na⁺" scale={0.85} />
                    <text x={125} y={290} textAnchor="middle" fontSize={16} fill={C.derivative}>
                      pierde 1 → 2 – 8
                    </text>
                    {beat >= 1 && (
                      <>
                        <ShellAtom cx={355} cy={150} k={shells(18)} label="Cl⁻" scale={0.85} />
                        <text x={355} y={290} textAnchor="middle" fontSize={16} fill={C.curve}>
                          gana 1 → 2 – 8 – 8
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Llena las capas del fósforo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El fósforo tiene Z = 15. Reparte sus 15 electrones entre las tres primeras capas.</p>
                <p className="nb-caption">Arrastra los puntos de los carriles de cada capa.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: distribución electrónica del fósforo">
                  <ShellAtom cx={160} cy={115} k={state.k} label="P" scale={0.9} />
                  <text x={370} y={110} textAnchor="middle" fontSize={22} fill={solved ? C.tangent : C.ink}>
                    {layout(state.k)}
                  </text>
                  <text x={370} y={138} textAnchor="middle" fontSize={13} fill={C.muted}>
                    {`${state.k.reduce((a, b) => a + b, 0)} de 15 electrones`}
                  </text>
                  <Rail x0={130} y={245} width={80} value={state.k[0]} max={2} label="1.ª capa" color={C.curve} onChange={setK(0)} />
                  <Rail x0={130} y={272} width={240} value={state.k[1]} max={8} label="2.ª capa" color={C.curve} onChange={setK(1)} />
                  <Rail x0={130} y={299} width={240} value={state.k[2]} max={8} label="3.ª capa" color={C.curve} onChange={setK(2)} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

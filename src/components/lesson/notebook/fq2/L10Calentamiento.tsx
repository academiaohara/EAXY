"use client";

import { useState, type ReactNode } from "react";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Agarre } from "../interactivos/Agarre";
import { Feedback } from "../derivadas-1bach/shared";

/** Física y Química 2.º ESO · 02 La materia y sus propiedades · 5. Gráficas de calentamiento y enfriamiento. */

const X = (t: number) => 60 + t * 19;
const Y = (T: number) => 270 - (T + 20) * 1.3;

/** Puntos (tiempo, temperatura) de una gráfica con dos mesetas a `tf` y `te`. */
export function heatingCurve(tf: number, te: number): [number, number][] {
  return [
    [0, -20],
    [3, tf],
    [7, tf],
    [12, te],
    [17, te],
    [20, te + 20],
  ];
}

/** Reto: una sustancia que funde a 60 °C y hierve a 140 °C. */
export const FUSION = 60;
export const BOIL = 140;
type State = { tf: number; te: number; checked: boolean };
const INITIAL: State = { tf: 20, te: 80, checked: false };
const temp = (v: unknown, d: number) => (typeof v === "number" && Number.isFinite(v) ? Math.max(0, Math.min(160, Math.round(v / 10) * 10)) : d);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { tf: temp(s.tf, 20), te: temp(s.te, 80), checked: s.checked === true };
};

export function checkCurve(tf: number, te: number) {
  if (tf === FUSION && te === BOIL) return { ok: true, message: "Conseguido: la primera meseta está a 60 °C (fusión) y la segunda a 140 °C (ebullición)." };
  if (tf >= te) return { ok: false, message: "La fusión tiene que quedar por debajo de la ebullición: primero se funde y luego hierve." };
  if (tf !== FUSION) return { ok: false, message: `${te === BOIL ? "La ebullición está bien. " : ""}La primera meseta, la fusión, está a ${tf} °C en tu gráfica. ¿Qué temperatura se repite mientras queda sólido y aparece líquido?` };
  return { ok: false, message: `La fusión está bien. La segunda meseta, la ebullición, está a ${te} °C en tu gráfica. Busca la temperatura que se repite mientras el líquido se convierte en gas.` };
}

function Axes({ children }: { children?: ReactNode }) {
  return (
    <>
      <line x1={X(0)} x2={X(20) + 10} y1={Y(-20)} y2={Y(-20)} stroke={C.ink} strokeWidth={1.6} />
      <line x1={X(0)} x2={X(0)} y1={Y(-20)} y2={Y(170)} stroke={C.ink} strokeWidth={1.6} />
      {[0, 40, 80, 120, 160].map((T) => (
        <g key={T}>
          <line x1={X(0) - 4} x2={X(0) + 4} y1={Y(T)} y2={Y(T)} stroke={C.ink} />
          <text x={X(0) - 8} y={Y(T) + 4} textAnchor="end" fontSize={11} fill={C.muted}>
            {T}
          </text>
        </g>
      ))}
      <text x={X(0) + 6} y={Y(170)} fontSize={12} fill={C.muted}>
        T (°C)
      </text>
      <text x={X(20)} y={Y(-20) + 20} textAnchor="end" fontSize={12} fill={C.muted}>
        tiempo
      </text>
      {children}
    </>
  );
}

const path = (pts: [number, number][]) => pts.map(([t, T]) => `${X(t)},${Y(T)}`).join(" ");

// Instantes de la curva experimental. La gráfica del alumno es independiente.
const observations = [
  { temperature: -20, solid: 18, gas: 0 },
  { temperature: FUSION, solid: 18, gas: 0 },
  { temperature: FUSION, solid: 9, gas: 0 },
  { temperature: FUSION, solid: 0, gas: 0 },
  { temperature: 100, solid: 0, gas: 0 },
  { temperature: BOIL, solid: 0, gas: 0 },
  { temperature: BOIL, solid: 0, gas: 9 },
  { temperature: BOIL, solid: 0, gas: 18 },
  { temperature: BOIL + 20, solid: 0, gas: 18 },
];

function HeatingSample({ index, select }: { index: number; select: (i: number) => void }) {
  const { temperature, solid, gas } = observations[index];
  const phase = solid === 18 ? "Sólido" : solid ? "Sólido y líquido" : gas === 18 ? "Gas" : gas ? "Líquido y gas" : "Líquido";
  const end = index === observations.length - 1;
  const level = 90 - (temperature + 20) * 0.4;
  return (
    <div data-notebook-interactive>
      <svg className="nb-graph" viewBox="0 0 480 126" role="img" aria-label={`Muestra a ${temperature} °C. ${phase}`}>
        <rect x={16} y={7} width={176} height={95} rx={8} fill={`${C.curve}0a`} stroke={C.ink} strokeWidth={2} />
        {Array.from({ length: 18 }, (_, i) => {
          const ordered = i < solid;
          const free = i >= 18 - gas;
          const k = free ? i - (18 - gas) : i - solid;
          const cols = solid ? 3 : 6;
          const x = free ? 31 + (k % 6) * 28 + Math.sin(k * 4) * 6
            : ordered ? 52 + (i % (solid === 9 ? 3 : 6)) * 14
            : (solid ? 122 : 54) + (k % cols) * 14 + (Math.floor(k / cols) % 2) * 6;
          const y = free ? 21 + Math.floor(k / 6) * 30 + Math.cos(k * 5) * 6
            : ordered ? 92 - Math.floor(i / (solid === 9 ? 3 : 6)) * 14
            : 92 - Math.floor(k / cols) * 12 + Math.sin(k * 3.7) * 2;
          return <circle key={i} cx={x} cy={y} r={5.5} fill={C.curve} />;
        })}
        <rect x={24} y={107} width={160} height={8} rx={4} fill={index ? C.derivative : C.muted} />
        <rect x={216} y={10} width={12} height={91} rx={6} fill="#fffef7" stroke={C.ink} strokeWidth={2} />
        <path d={`M222 100 V${level}`} stroke={C.derivative} strokeWidth={6} strokeLinecap="round" />
        <circle cx={222} cy={101} r={10} fill={C.derivative} stroke={C.ink} strokeWidth={2} />
        <text x={252} y={38} fontSize={23} fill={C.ink}>{temperature} °C</text>
        <text x={252} y={66} fontSize={18} fill={C.curve}>{phase}</text>
        {index > 0 && <text x={252} y={95} fontSize={15} fill={C.muted}>Antes, {observations[index - 1].temperature} °C</text>}
      </svg>
      <div className="nb-controls" aria-live="polite">
        <button type="button" disabled={!index} onClick={() => select(index - 1)}>Lectura anterior</button>
        <button type="button" onClick={() => select(end ? 0 : index + 1)}>{end ? "Repetir" : "Aportar calor"}</button>
        <span>{index + 1} / {observations.length} · {temperature} °C · {phase}</span>
      </div>
    </div>
  );
}

export default function L10Calentamiento() {
  const [sample, setSample] = useState(0);
  const [state, setState] = useNotebookState("fq2-10", INITIAL, validate);
  const result = state.checked ? checkCurve(state.tf, state.te) : null;
  const water = heatingCurve(0, 100);

  const pages: NotebookPage[] = [
    {
      title: "La gráfica de calentamiento",
      beats: 3,
      tutor: {
        say: ["Calentamos hielo a −20 °C hasta convertirlo en vapor y anotamos la temperatura cada minuto."],
        doubts: [{ id: "pura", label: "¿Por qué tramos horizontales?", message: "Mientras cambia de estado, una sustancia pura mantiene la temperatura constante." }],
      },
    },
    {
      title: "¿Adónde va el calor?",
      beats: 2,
      tutor: {
        say: ["En la meseta seguimos calentando, pero la temperatura no sube."],
        doubts: [{ id: "mezcla", label: "¿Y si es una mezcla?", message: "Una mezcla no tiene mesetas tan planas: cambia de estado mientras su temperatura sigue variando." }],
      },
    },
    {
      title: "La gráfica de enfriamiento",
      beats: 2,
      tutor: {
        say: ["Al enfriar se recorre el camino al revés, con las mesetas a las mismas temperaturas."],
        doubts: [{ id: "igual", label: "¿Las mesetas están a la misma altura?", message: "Sí: el agua condensa a 100 °C y solidifica a 0 °C, igual que hierve y funde." }],
      },
    },
    {
      title: "Dibuja la gráfica",
      done: result?.ok === true,
      tutor: {
        say: ["Calienta la muestra y busca dos temperaturas que se repiten mientras cambia de estado. Reconstruye la gráfica con esas medidas."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "La primera meseta es la fusión; la segunda, la ebullición." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-10" title="Gráficas de calentamiento y enfriamiento" level="Física y Química; 2.º ESO" pages={pages} onReset={() => { setSample(0); setState(INITIAL); }}>
      {(page, beat) => {
        if (page === 0) {
          const upto = beat === 0 ? 2 : beat === 1 ? 4 : 6;
          return (
            <>
              <PageHeading eyebrow="Explicar; temperatura frente a tiempo">La gráfica de calentamiento</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El hielo se calienta de −20 °C a 0 °C. Allí empieza a <strong>fundirse</strong>, y la temperatura se queda en 0 °C.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cuando todo es agua líquida, vuelve a subir hasta 100 °C. Allí <strong>hierve</strong>: segunda meseta.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Cuando todo es vapor, la temperatura sube otra vez.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Gráfica de calentamiento del agua">
                    <Axes>
                      <polyline points={path(water.slice(0, upto))} fill="none" stroke={C.curve} strokeWidth={2.6} />
                      {beat >= 0 && (
                        <text x={X(5)} y={Y(0) - 8} textAnchor="middle" fontSize={12} fill={C.tangent}>
                          fusión
                        </text>
                      )}
                      {beat >= 1 && (
                        <text x={X(14.5)} y={Y(100) - 8} textAnchor="middle" fontSize={12} fill={C.derivative}>
                          ebullición
                        </text>
                      )}
                    </Axes>
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; separar partículas">¿Adónde va el calor?</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Durante la meseta el fuego sigue dando energía, pero no se usa en mover más deprisa las partículas.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se usa en <strong>separarlas</strong>: en vencer las fuerzas que las mantienen unidas. Por eso la temperatura no sube hasta que cambia todo.</p>
                    <Note tone="blue">Una meseta bien plana indica una sustancia pura.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Meseta de fusión con las partículas separándose">
                    <Axes>
                      <polyline points={path(water.slice(0, 3))} fill="none" stroke={C.curve} strokeWidth={2.6} />
                      <rect x={X(3)} y={Y(0) - 70} width={X(7) - X(3)} height={60} fill={`${C.derivative}11`} stroke={C.derivative} strokeDasharray="4 3" />
                      {Array.from({ length: 6 }, (_, i) => {
                        const spread = beat >= 1 ? 12 : 0;
                        return <circle key={i} cx={X(3) + 14 + (i % 3) * (14 + spread)} cy={Y(0) - 52 + Math.floor(i / 3) * (14 + spread / 2)} r={5} fill={C.curve} />;
                      })}
                    </Axes>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2) {
          const cooling: [number, number][] = [
            [0, 120],
            [3, 100],
            [8, 100],
            [13, 0],
            [17, 0],
            [20, -20],
          ];
          return (
            <>
              <PageHeading eyebrow="Explicar; el camino de vuelta">La gráfica de enfriamiento</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Ahora enfriamos vapor. A 100 °C <strong>condensa</strong>: meseta.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>A 0 °C <strong>solidifica</strong>: otra meseta. Las mesetas están a las mismas temperaturas que al calentar.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Gráfica de enfriamiento del agua">
                    <Axes>
                      <polyline points={path(cooling.slice(0, beat >= 1 ? 6 : 3))} fill="none" stroke={C.secant} strokeWidth={2.6} />
                    </Axes>
                  </svg>
                </div>
              </div>
            </>
          );
        }
        const solved = result?.ok === true;
        const pts = heatingCurve(state.tf, state.te);
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Dibuja la gráfica</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Se han perdido las temperaturas de las dos mesetas. Calienta la muestra y fíjate en qué lecturas se repiten al cambiar de estado.</p>
                <HeatingSample index={sample} select={setSample} />
                <p className="nb-caption">Agarra cada tramo horizontal y muévelo arriba o abajo con el ratón o las flechas del teclado. Cada paso son 10 °C.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: colocar las mesetas de una gráfica de calentamiento">
                  <Axes>
                    <polyline points={path(pts)} fill="none" stroke={solved ? C.tangent : C.curve} strokeWidth={2.6} />
                    {(["tf", "te"] as const).map((key) => {
                      const fusion = key === "tf";
                      const x = X(fusion ? 5 : 14.5);
                      const y = Y(state[key]);
                      const update = (t: number) => setState((s) => s[key] === t ? s : { ...s, [key]: t, checked: false });
                      return <Agarre key={key} x={x} y={y} label={`Meseta de ${fusion ? "fusión" : "ebullición"} a ${state[key]} grados`}
                        onMove={(_, my) => update(Math.max(0, Math.min(160, Math.round(((270 - my) / 1.3 - 20) / 10) * 10)))}
                        onStep={(d) => update(Math.max(0, Math.min(160, state[key] + d * 10)))}>
                        <path d="M-17 0 H17" stroke={fusion ? C.tangent : C.derivative} strokeWidth={7} strokeLinecap="round" />
                        <path d="M-5 -3 V3 M0 -3 V3 M5 -3 V3" stroke="#fffef7" strokeWidth={1.5} />
                      </Agarre>;
                    })}
                    <text x={X(5)} y={Y(state.tf) - 14} textAnchor="middle" fontSize={12} fill={C.muted}>
                      {`${state.tf} °C`}
                    </text>
                    <text x={X(14.5)} y={Y(state.te) - 14} textAnchor="middle" fontSize={12} fill={C.muted}>
                      {`${state.te} °C`}
                    </text>
                  </Axes>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

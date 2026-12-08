"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { Beaker, EnergyBar } from "../fq2/energia";
import { plainRelation } from "../format";
import { Thermometer } from "./termico";

/** Física y Química 4.º ESO · 11 Calor y energía térmica · 2. Calor específico y cambios de estado. */

/** Reto: un hervidor da 209 kJ a 1 kg de agua a 20 °C (c = 4,18 kJ/kg·K). ¿Hasta qué temperatura llega? ΔT = 50 → 70 °C. */
export const SUPPLIED = 209;
export const C_WATER = 4.18;
export const T0 = 20;

type State = { t: number; checked: boolean };
const INITIAL: State = { t: 30, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.t === "number" && Number.isInteger(s.t / 5) && s.t >= 20 && s.t <= 100;
  return { t: ok ? (s.t as number) : 30, checked: s.checked === true };
};

/** Calor (kJ) para llevar 1 kg de agua de 20 °C a t, redondeado a milésimas. */
export const heatTo = (t: number, m = 1) => Math.round(m * C_WATER * (t - T0) * 1000) / 1000;

export function checkKettle(t: number) {
  const q = heatTo(t);
  if (q === SUPPLIED) return { ok: true, message: "Conseguido: Q = 1 · 4,18 · (70 − 20) = 209 kJ. El agua llega a 70 °C." };
  return { ok: false, message: `Para llegar a ${t} °C hacen falta Q = 1 · 4,18 · ${t - T0} ${plainRelation(q)} kJ, y el hervidor da 209 kJ.` };
}

/** Curva de calentamiento de 1 kg de hielo desde −20 °C (Q en kJ, T en °C). */
const CURVE: [number, number][] = [
  [0, -20],
  [42, 0],
  [376, 0],
  [794, 100],
  [3054, 100],
];

export default function L48CalorEspecifico() {
  const [state, setState] = useNotebookState("fq4-48", INITIAL, validate);
  const result = state.checked ? checkKettle(state.t) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Calor específico",
      beats: 2,
      tutor: {
        say: ["El calor específico es la energía que necesita 1 kg de una sustancia para subir 1 K."],
        doubts: [{ id: "costa", label: "¿Por qué el clima de la costa es más suave?", message: "El agua tiene un calor específico muy alto: tarda en calentarse y en enfriarse, y suaviza las temperaturas de alrededor." }],
      },
    },
    {
      title: "Cambios de estado",
      beats: 2,
      tutor: {
        say: ["Mientras una sustancia cambia de estado, su temperatura no sube: el calor se gasta en separar las partículas."],
        doubts: [{ id: "vapor", label: "¿Por qué quema más el vapor que el agua a 100 °C?", message: "Al condensarse sobre la piel, el vapor suelta además los 2260 kJ/kg de su calor latente." }],
      },
    },
    {
      title: "Calienta el agua",
      done: solved,
      tutor: {
        say: ["Un hervidor da 209 kJ a 1 kg de agua que está a 20 °C. Sube el termómetro hasta la temperatura a la que llega."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Q = m · c · ΔT. Con m = 1 kg y c = 4,18 kJ/kg·K, ¿qué ΔT da 209 kJ?" }],
      },
    },
  ];

  /** Gráfica T–Q: Q de 0 a 3100 kJ en 340 px; T de −20 a 120 °C en 200 px. */
  const gx = (q: number) => 90 + (q / 3100) * 340;
  const gy = (t: number) => 250 - ((t + 20) / 140) * 200;

  return (
    <Notebook lessonId="fq4-48" title="Calor específico y cambios de estado" level="Física y Química · 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · Q = m c ΔT">Calor específico</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="Q = m \cdot c \cdot \Delta T" />
                    <p>Agua: c = 4180 J/kg·K. Hierro: 450 J/kg·K.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con los mismos 4180 J, 1 kg de agua sube 1 K y 1 kg de hierro, más de 9 K.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Agua y hierro con la misma energía">
                    <Beaker x={140} y={250} fill={0.6} color={C.curve} label="1 kg de agua" />
                    <rect x={300} y={190} width={70} height={60} fill="#9aa3ad55" stroke={C.ink} />
                    <text x={335} y={270} textAnchor="middle" fontSize={13} fill={C.ink}>
                      1 kg de hierro
                    </text>
                    <Thermometer x={210} y={250} t={beat >= 1 ? 21 : 20} min={0} max={40} height={150} color={C.curve} />
                    <Thermometer x={400} y={250} t={beat >= 1 ? 29.29 : 20} min={0} max={40} height={150} color={C.derivative} />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · Q = m L">Cambios de estado</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="Q = m \cdot L" />
                    <p>Agua: fusión 334 kJ/kg a 0 °C; vaporización 2260 kJ/kg a 100 °C.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En la gráfica, los tramos planos son los cambios de estado: entra calor y la temperatura no cambia.</p>
                    <Note tone="blue">Hervir el agua cuesta mucho más que calentarla de 0 a 100 °C.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Curva de calentamiento del agua desde hielo">
                    <line x1={90} x2={440} y1={250} y2={250} stroke={C.ink} />
                    <line x1={90} x2={90} y1={40} y2={250} stroke={C.ink} />
                    <text x={440} y={270} textAnchor="end" fontSize={12} fill={C.muted}>
                      Q (kJ)
                    </text>
                    <text x={84} y={44} textAnchor="end" fontSize={12} fill={C.muted}>
                      T (°C)
                    </text>
                    {[0, 100].map((t) => (
                      <text key={t} x={84} y={gy(t) + 4} textAnchor="end" fontSize={11} fill={C.muted}>
                        {t}
                      </text>
                    ))}
                    <polyline points={CURVE.map(([q, t]) => `${gx(q)},${gy(t)}`).join(" ")} fill="none" stroke={C.curve} strokeWidth={2.5} />
                    {beat >= 1 && <line x1={gx(42)} x2={gx(376)} y1={gy(0)} y2={gy(0)} stroke={C.derivative} strokeWidth={5} />}
                    {beat >= 1 && <line x1={gx(794)} x2={gx(3054)} y1={gy(100)} y2={gy(100)} stroke={C.derivative} strokeWidth={5} />}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Calienta el agua</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un hervidor da 209 kJ a 1 kg de agua que está a 20 °C. ¿Hasta qué temperatura llega el agua? (c = 4,18 kJ/kg·K)</p>
                <p className="nb-caption">Arrastra el punto de la escala de temperatura; la barra de la izquierda es el calor que haría falta.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: temperatura que alcanza el agua">
                  <EnergyBar x={90} y={240} value={heatTo(state.t)} max={340} label="necesario" unit="kJ" height={170} color={solved ? C.tangent : C.secant} />
                  <EnergyBar x={170} y={240} value={SUPPLIED} max={340} label="hervidor" unit="kJ" height={170} color={C.derivative} />
                  <Beaker x={300} y={240} fill={0.6} color={solved ? C.tangent : C.curve} label="1 kg de agua" />
                  <Thermometer x={380} y={240} t={state.t} height={170} color={C.derivative} />
                  <Scale x0={110} y={292} width={240} min={20} max={100} step={5} value={state.t} label="T" unit="°C" color={C.point} onChange={(t) => setState((s) => (s.t === t ? s : { t, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

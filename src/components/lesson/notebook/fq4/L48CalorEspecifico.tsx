"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Control } from "./laboratorio";
import { Beaker } from "../fq2/energia";
import { plainRelation } from "../format";
import { Thermometer } from "./termico";

/** Física y Química 4.º ESO · 11 Calor y energía térmica · 2. Calor específico y cambios de estado. */

/** Reto: un hervidor da 209 kJ a 1 kg de agua a 20 °C (c = 4,18 kJ/(kg·K)). ¿Hasta qué temperatura llega? ΔT = 50 → 70 °C. */
export const SUPPLIED = 209;
export const C_WATER = 4.18;
export const T0 = 20;

type State = { t: number; checked: boolean };
const INITIAL: State = { t: T0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.t === "number" && Number.isInteger(s.t / 5) && s.t >= 20 && s.t <= 100;
  return { t: ok ? (s.t as number) : T0, checked: s.checked === true };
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
        doubts: [
          {
            id: "costa",
            label: "¿Por qué el clima de la costa es más suave?",
            message: "El agua tiene un calor específico muy alto: tarda en calentarse y en enfriarse, y suaviza las temperaturas de alrededor.",
          },
        ],
      },
    },
    {
      title: "Cambios de estado",
      beats: 2,
      tutor: {
        say: ["Mientras una sustancia cambia de estado, su temperatura no sube: el calor se gasta en separar las partículas."],
        doubts: [
          {
            id: "vapor",
            label: "¿Por qué quema más el vapor que el agua a 100 °C?",
            message: "Al condensarse sobre la piel, el vapor suelta además los 2260 kJ/kg de su calor latente.",
          },
        ],
      },
    },
    {
      title: "Calienta el agua",
      done: solved,
      tutor: {
        say: ["Un hervidor da 209 kJ a 1 kg de agua que está a 20 °C. Sube el termómetro hasta la temperatura a la que llega."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Q = m · c · ΔT. Con m = 1 kg y c = 4,18 kJ/(kg·K), ¿qué ΔT da 209 kJ?" }],
      },
    },
  ];

  /** Gráfica T–Q: Q de 0 a 3100 kJ en 340 px; T de −20 a 120 °C en 200 px. */
  const gx = (q: number) => 90 + (q / 3100) * 340;
  const gy = (t: number) => 250 - ((t + 20) / 140) * 200;

  return (
    <Notebook
      lessonId="fq4-48"
      title="Calor específico y cambios de estado"
      level="Física y Química; 4.º ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; Q = m c ΔT">Calor específico</PageHeading>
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
                    <g pointerEvents="none">
                      <rect x={20} y={14} width={440} height={288} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                      <rect x={110} y={28} width={260} height={24} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.1} />
                      <text x={240} y={44} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={beat >= 1 ? C.derivative : C.ink}>
                        {beat >= 1 ? "Mismo calor (4180 J): el hierro sube 9 veces más" : "1 kg de agua y 1 kg de hierro a 20 °C"}
                      </text>
                      <rect x={60} y={250} width={380} height={12} rx={4} fill="#e8dfd0" />
                      <line x1={60} x2={440} y1={250} y2={250} stroke={C.ink} strokeWidth={1.8} />
                      <Beaker x={118} y={250} fill={0.6} color={C.curve} label="1 kg de agua" />
                      <rect x={278} y={190} width={72} height={60} rx={5} fill="#b2bac4" stroke={C.ink} strokeWidth={1.8} />
                      <rect x={284} y={196} width={60} height={10} rx={3} fill="#fffef7" fillOpacity={0.35} />
                      <text x={314} y={225} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.ink}>
                        Fe
                      </text>
                      <text x={314} y={276} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                        1 kg de hierro
                      </text>
                      <Thermometer x={184} y={250} t={beat >= 1 ? 21 : 20} min={0} max={40} height={150} color={C.curve} />
                      <Thermometer x={378} y={250} t={beat >= 1 ? 29.29 : 20} min={0} max={40} height={150} color={C.derivative} />
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; Q = m L">Cambios de estado</PageHeading>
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
                    <g pointerEvents="none">
                      <rect x={20} y={14} width={440} height={288} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                      <rect x={42} y={30} width={402} height={256} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.2} />
                      {[0, 100].map((t) => (
                        <line key={`g${t}`} x1={90} x2={430} y1={gy(t)} y2={gy(t)} stroke="#efe9da" strokeDasharray="3 3" />
                      ))}
                      <line x1={90} x2={435} y1={250} y2={250} stroke={C.ink} strokeWidth={1.6} />
                      <line x1={90} x2={90} y1={40} y2={250} stroke={C.ink} strokeWidth={1.6} />
                      <text x={436} y={270} textAnchor="end" fontSize={11.5} fontWeight={600} fill={C.muted}>
                        Q (kJ)
                      </text>
                      <text x={84} y={46} textAnchor="end" fontSize={11.5} fontWeight={600} fill={C.muted}>
                        T (°C)
                      </text>
                      {[0, 100].map((t) => (
                        <text key={t} x={82} y={gy(t) + 4} textAnchor="end" fontSize={11} fill={C.muted}>
                          {t}
                        </text>
                      ))}
                      <polyline
                        points={CURVE.map(([q, t]) => `${Number(gx(q).toFixed(2))},${Number(gy(t).toFixed(2))}`).join(" ")}
                        fill="none"
                        stroke={C.curve}
                        strokeWidth={2.6}
                        strokeLinejoin="round"
                      />
                      {beat >= 1 && (
                        <>
                          <line x1={gx(42)} x2={gx(376)} y1={gy(0)} y2={gy(0)} stroke={C.derivative} strokeWidth={5.2} strokeLinecap="round" />
                          <text x={gx(209)} y={gy(0) - 10} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.derivative}>
                            fusión
                          </text>
                          <line x1={gx(794)} x2={gx(3054)} y1={gy(100)} y2={gy(100)} stroke={C.derivative} strokeWidth={5.2} strokeLinecap="round" />
                          <text x={gx(1924)} y={gy(100) - 10} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.derivative}>
                            vaporización (T constante)
                          </text>
                        </>
                      )}
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Calienta el agua</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Un hervidor da 209 kJ a 1 kg de agua que está a 20 °C. ¿Hasta qué temperatura llega el agua? (c = 4,18 kJ/(kg·K))
                </p>
                <p className="nb-caption">
                  Pulsa los botones del hervidor para aportar calor en tandas. Cuando hayas transferido 209 kJ, lee la temperatura. Puedes volver a
                  empezar con agua a 20 °C.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: temperatura que alcanza el agua">
                  <rect x="14" y="8" width="452" height="304" rx="16" stroke="#bfd3de" fill="#eef5f8" />
                  <text x="240" y="37" textAnchor="middle" fill={solved ? C.tangent : C.ink} fontSize="17">
                    Calor transferido {plainRelation(heatTo(state.t))} kJ
                  </text>
                  <g stroke={C.ink} strokeWidth="2" strokeLinejoin="round">
                    <path d="M253 93H298Q317 93 317 115V155Q317 175 269 183" strokeWidth="15" fill="none" />
                    <path d="M130 108L64 88L113 166Z" fill="#86b1c2" />
                    <path d="M128 81H252L277 194Q280 215 261 219H118Q99 215 103 194Z" fill="white" />
                    <path
                      d="M118 140Q150 134 190 140T262 140L275 195Q278 214 260 217H118Q102 214 105 195Z"
                      stroke="none"
                      fill={`hsl(${202 - 1.6 * (state.t - T0)},70%,77%)`}
                    />
                    <rect x="120" y="72" width="140" height="13" rx="6" fill="#4a7184" />
                    <path d="M167 72V60H216V72" fill="#80b3c2" />
                    <rect x="99" y="216" width="182" height="15" rx="6" fill="#385a72" />
                    <path
                      d="M126 204h16l8-10 12 10 12-10 12 10 12-10 12 10 12-10 10 10h19"
                      stroke={state.t === T0 ? C.muted : C.derivative}
                      strokeWidth="4"
                      fill="none"
                    />
                  </g>
                  {Array.from({ length: (state.t - T0) / 5 }, (_, i) => (
                    <circle key={i} cx={127 + ((i * 29) % 124)} cy={148 + ((i * 17) % 40)} r={2 + (i % 3)} fill="white" opacity=".8" />
                  ))}
                  <rect x="143" y="104" width="94" height="26" rx="10" fill="#eef5f8" />
                  <text x="190" y="122" textAnchor="middle" fill={C.ink} fontSize="14">
                    1 kg de agua
                  </text>
                  <Thermometer x={364} y={218} height={138} t={state.t} color={solved ? C.tangent : C.derivative} />
                  {[5, 20, 0].map((step, i) => (
                    <Control
                      key={step}
                      disabled={state.t + step > 100}
                      label={step ? `Aportar ${String(heatTo(T0 + step)).replace(".", ",")} kJ` : "Renovar agua"}
                      act={() => setState({ t: step ? state.t + step : T0, checked: false })}
                    >
                      <g transform={`translate(${97 + i * 143} 272)`}>
                        <rect
                          x="-65"
                          y="-23"
                          width="130"
                          height="46"
                          rx="12"
                          fill={step ? "#ffeddb" : "white"}
                          stroke={step ? C.derivative : C.curve}
                        />
                        <text y="6" textAnchor="middle" fill={C.ink} fontSize="16">
                          {step ? `+ ${String(heatTo(T0 + step)).replace(".", ",")} kJ` : "Renovar agua"}
                        </text>
                      </g>
                    </Control>
                  ))}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

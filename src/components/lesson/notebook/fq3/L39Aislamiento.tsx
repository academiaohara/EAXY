"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { Scale, num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";

/** Física y Química 3.º ESO · 08 Energía y calor · 5. Transferencia de calor, aislamiento y rendimiento. */

/** Pared de 20 m² aislada con lana de roca (k = 0,04 W/m·°C) y 20 °C de diferencia. Reto: perder 100 W. */
export const K_WOOL = 0.04;
export const AREA = 20;
export const DT = 20;
export const TARGET_P = 100;

type State = { cm: number; checked: boolean };
const INITIAL: State = { cm: 4, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.cm === "number" && Number.isInteger(s.cm / 2) && s.cm >= 2 && s.cm <= 20;
  return { cm: ok ? (s.cm as number) : 4, checked: s.checked === true };
};

/** Calor que atraviesa la pared (W) con un espesor de `cm` centímetros: P = k · A · ΔT / e. */
export const heatLoss = (cm: number, k = K_WOOL) => (k * AREA * DT) / (cm / 100);

export function checkInsulation(cm: number) {
  const p = heatLoss(cm);
  if (Math.abs(p - TARGET_P) < 1e-9) return { ok: true, message: "Conseguido: P = 0,04 · 20 · 20 / 0,16 = 16 / 0,16 = 100 W." };
  return {
    ok: false,
    message: `Con ${cm} cm de lana de roca se pierden 16 / ${num(cm / 100)} ${plainRelation(p, 1)} W; tienen que ser 100 W. ${p > TARGET_P ? "Hace falta más espesor." : "Sobra espesor."}`,
  };
}

export default function L39Aislamiento() {
  const [state, setState] = useNotebookState("fq3-39", INITIAL, validate);
  const result = state.checked ? checkInsulation(state.cm) : null;
  const solved = result?.ok === true;
  const p = heatLoss(state.cm);
  const wall = state.cm * 8;

  const pages: NotebookPage[] = [
    {
      title: "Cómo viaja el calor",
      beats: 3,
      tutor: {
        say: ["El calor se transmite por conducción, por convección y por radiación."],
        doubts: [{ id: "plumas", label: "¿Por qué abrigan las plumas?", message: "Atrapan aire, que conduce muy mal el calor: es un buen aislante." }],
      },
    },
    {
      title: "Aislar y aprovechar",
      beats: 2,
      tutor: {
        say: ["Un buen aislante deja pasar poco calor: tiene una conductividad térmica baja."],
        doubts: [{ id: "rendimiento", label: "¿Qué es el rendimiento?", message: "La energía útil dividida entre la consumida, por 100. Una bombilla incandescente apenas aprovecha un 5 % en luz." }],
      },
    },
    {
      title: "Elige el espesor del aislante",
      done: solved,
      tutor: {
        say: ["Una pared de 20 m² separa 20 °C de diferencia. Elige el espesor de lana de roca para que solo se pierdan 100 W."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "P = k · A · ΔT / e = 0,04 · 20 · 20 / e = 16 / e. ¿Para qué espesor, en metros, sale 100?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-39" title="Transferencia de calor, aislamiento y rendimiento" level="Física y Química · 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · tres caminos">Cómo viaja el calor</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Conducción</strong>: de partícula a partícula en un sólido. Los metales conducen bien; la madera o el aire, mal.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Convección</strong>: un fluido caliente sube y se lleva el calor.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p><strong>Radiación</strong>: ondas electromagnéticas, incluso en el vacío.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Conducción, convección y radiación">
                    <rect x={40} y={150} width={120} height={14} fill={C.muted} />
                    <circle cx={40} cy={157} r={14} fill={`${C.derivative}99`} />
                    <Arrow x1={60} y1={185} x2={150} y2={185} color={C.derivative} />
                    <text x={100} y={215} textAnchor="middle" fontSize={12} fill={C.ink}>
                      conducción
                    </text>
                    <g opacity={beat >= 1 ? 1 : 0.15}>
                      <path d="M200,230 C200,150 280,150 280,230" fill="none" stroke={C.derivative} strokeWidth={2} />
                      <Arrow x1={200} y1={200} x2={200} y2={170} color={C.derivative} />
                      <Arrow x1={280} y1={170} x2={280} y2={200} color={C.curve} />
                      <text x={240} y={250} textAnchor="middle" fontSize={12} fill={C.ink}>
                        convección
                      </text>
                    </g>
                    <g opacity={beat >= 2 ? 1 : 0.15}>
                      <circle cx={390} cy={110} r={24} fill={`${C.secant}66`} stroke={C.secant} />
                      {[0, 1, 2].map((i) => (
                        <path key={i} d={`M${366 + i * 24},150 q6,14 0,28 q-6,14 0,28`} fill="none" stroke={C.secant} strokeWidth={1.8} />
                      ))}
                      <text x={390} y={230} textAnchor="middle" fontSize={12} fill={C.ink}>
                        radiación
                      </text>
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · menos pérdidas">Aislar y aprovechar</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El calor que atraviesa una pared crece con su área y la diferencia de temperatura, y baja con el espesor:</p>
                    <Formula tex="P = \dfrac{k \cdot A \cdot \Delta T}{e}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Doble espesor, la mitad de pérdidas. Aislar ahorra calefacción y emisiones de CO₂.</p>
                    <Note tone="green">Lana de roca, corcho, poliestireno o el aire de una doble ventana: conductividad baja.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Pared fina y pared gruesa con el calor que pasa">
                    <rect x={110} y={60} width={20} height={200} fill={`${C.secant}66`} stroke={C.ink} />
                    <Arrow x1={40} y1={160} x2={200} y2={160} color={C.derivative} width={12} label="2 P" />
                    {beat >= 1 && (
                      <>
                        <rect x={330} y={60} width={40} height={200} fill={`${C.secant}66`} stroke={C.ink} />
                        <Arrow x1={270} y1={160} x2={440} y2={160} color={C.derivative} width={6} label="P" />
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Elige el espesor del aislante</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una pared de 20 m² separa una casa a 20 °C del exterior a 0 °C. Se aísla con lana de roca (k = 0,04 W/m·°C). ¿Qué espesor hace que solo se pierdan 100 W?</p>
                <p className="nb-caption">Arrastra el punto de la escala de espesor. El grosor de la flecha es el calor que se escapa.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: espesor de aislante para perder 100 vatios">
                  <rect x={30} y={40} width={200 - wall / 2} height={180} fill={`${C.derivative}12`} />
                  <text x={60} y={60} fontSize={13} fill={C.derivative}>
                    20 °C
                  </text>
                  <rect x={240 - wall / 2} y={40} width={wall} height={180} fill={`${C.secant}55`} stroke={C.ink} />
                  <text x={420} y={60} textAnchor="end" fontSize={13} fill={C.curve}>
                    0 °C
                  </text>
                  <Arrow x1={70} y1={130} x2={420} y2={130} color={solved ? C.tangent : C.derivative} width={Math.max(2, Math.min(30, p / 20))} />
                  <text x={240} y={250} textAnchor="middle" fontSize={15} fill={solved ? C.tangent : C.ink}>
                    {`se pierden P ${plainRelation(p, 1)} W`}
                  </text>
                  <Scale x0={110} y={295} width={240} min={2} max={20} step={2} value={state.cm} label="e" unit="cm" color={C.secant} onChange={(cm) => setState((s) => (s.cm === cm ? s : { cm, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

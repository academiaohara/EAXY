"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { Scale } from "./movimiento";
import { Ray } from "./luz";

/** Física y Química 2.º ESO · 09 La luz y el sonido · 3. Refracción de la luz. */

/** Velocidades en miles de km/s. c = 300 mil km/s; reto: un vidrio de n = 1,5. */
export const LIGHT = 300;
export const TARGET_N = 1.5;
export const INCIDENCE = 50;

type State = { v: number; checked: boolean };
const INITIAL: State = { v: 275, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.v === "number" && Number.isInteger(s.v / 25) && s.v >= 100 && s.v <= LIGHT;
  return { v: ok ? (s.v as number) : 275, checked: s.checked === true };
};

/** Índice de refracción de un medio en el que la luz va a `v` (miles de km/s). */
export const index = (v: number) => LIGHT / v;

/** Ángulo de refracción (grados) al pasar del aire a un medio de índice n con incidencia `i` grados. */
export const refracted = (n: number, i = INCIDENCE) => (Math.asin(Math.sin((i * Math.PI) / 180) / n) * 180) / Math.PI;

export function checkGlass(v: number) {
  const n = index(v);
  if (n === TARGET_N) return { ok: true, message: "Conseguido: n = 300 000 / 200 000 = 1,5. En este vidrio la luz va a 200 000 km/s y el rayo se acerca a la normal." };
  return { ok: false, message: `Con v = ${v} 000 km/s, n = 300 000 / ${v} 000 ${plainRelation(n, 2)}; tiene que ser 1,5. ${n < TARGET_N ? "La luz tiene que ir más despacio." : "La luz tiene que ir más deprisa."}` };
}

/** Rayo que pasa del aire (arriba) a un medio de índice n (abajo) en el punto (240, 150). */
function Refraction({ n, color = C.curve, label }: { n: number; color?: string; label?: string }) {
  const ox = 240;
  const oy = 150;
  const L = 130;
  const i = (INCIDENCE * Math.PI) / 180;
  const r = (refracted(n) * Math.PI) / 180;
  return (
    <g>
      <rect x={40} y={oy} width={400} height={115} fill={`${C.curve}${Math.round(12 + (n - 1) * 40).toString(16).padStart(2, "0")}`} />
      <line x1={40} x2={440} y1={oy} y2={oy} stroke={C.ink} strokeWidth={1.6} />
      <line x1={ox} x2={ox} y1={oy - 120} y2={oy + 115} stroke={C.muted} strokeDasharray="5 4" />
      <text x={50} y={oy - 10} fontSize={13} fill={C.muted}>
        aire
      </text>
      {label && (
        <text x={50} y={oy + 22} fontSize={13} fill={C.ink}>
          {label}
        </text>
      )}
      <Ray x1={ox - L * Math.sin(i)} y1={oy - L * Math.cos(i)} x2={ox} y2={oy} />
      <Ray x1={ox} y1={oy} x2={ox + L * Math.sin(r)} y2={oy + L * Math.cos(r)} color={color} />
      <text x={ox - 34} y={oy - 40} textAnchor="end" fontSize={13} fill={C.secant}>
        50°
      </text>
      <text x={ox + 30} y={oy + 60} fontSize={13} fill={color}>
        {`${plainRelation(refracted(n), 0)}°`}
      </text>
    </g>
  );
}

const MEDIA = [
  { name: "aire", v: 300 },
  { name: "agua", v: 225 },
  { name: "vidrio", v: 200 },
  { name: "diamante", v: 124 },
];

export default function L42Refraccion() {
  const [state, setState] = useNotebookState("fq2-42", INITIAL, validate);
  const result = state.checked ? checkGlass(state.v) : null;
  const solved = result?.ok === true;
  const n = index(state.v);

  const pages: NotebookPage[] = [
    {
      title: "La luz cambia de velocidad",
      beats: 2,
      tutor: {
        say: ["La luz va más despacio en el agua o en el vidrio que en el aire. El índice de refracción mide cuánto se frena."],
        doubts: [{ id: "menor", label: "¿Puede ser n menor que 1?", message: "No: ningún medio deja que la luz vaya más deprisa que en el vacío, así que n ≥ 1." }],
      },
    },
    {
      title: "Se acerca o se aleja de la normal",
      beats: 2,
      tutor: {
        say: ["Al cambiar de velocidad, la luz cambia de dirección: es la refracción."],
        doubts: [{ id: "vuelta", label: "¿Y al salir del agua?", message: "El camino es el mismo pero al revés: al pasar a un medio de menor n, el rayo se aleja de la normal." }],
      },
    },
    {
      title: "Fabrica un vidrio",
      done: solved,
      tutor: {
        say: ["Ajusta la velocidad de la luz en el material para que su índice de refracción sea 1,5, el de un vidrio corriente."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "n = c / v, con c = 300 000 km/s. Busca la v que hace que el cociente sea 1,5." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-42" title="Refracción de la luz" level="Física y Química · 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · el índice de refracción">La luz cambia de velocidad</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En el vacío la luz va a c = 300 000 km/s. En los materiales transparentes va más despacio.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="n = \dfrac{c}{v}" />
                    <p>Aire: n ≈ 1. Agua: n ≈ 1,33. Vidrio: n ≈ 1,5. Diamante: n ≈ 2,42.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Velocidad de la luz en el aire, el agua, el vidrio y el diamante">
                    {MEDIA.map((m, k) => (
                      <g key={m.name}>
                        <text x={110} y={74 + k * 60} textAnchor="end" fontSize={13} fill={C.ink}>
                          {m.name}
                        </text>
                        <rect x={120} y={58 + k * 60} width={m.v} height={22} rx={4} fill={`${C.secant}${k === 0 ? "88" : "55"}`} stroke={C.secant} />
                        <text x={128 + m.v} y={74 + k * 60} fontSize={12} fill={C.muted}>
                          {`≈ ${m.v} 000 km/s`}
                        </text>
                      </g>
                    ))}
                    {beat >= 1 && (
                      <text x={240} y={300} textAnchor="middle" fontSize={14} fill={C.ink}>
                        más lenta → mayor n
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
              <PageHeading eyebrow="Explicar · el rayo se desvía">Se acerca o se aleja de la normal</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Al pasar del aire al agua (mayor n), el rayo se <strong>acerca a la normal</strong>. Al pasar a un medio de menor n, se aleja.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Por eso un lápiz parece quebrado en un vaso de agua y una piscina parece menos profunda de lo que es.</p>
                    <Note tone="blue">Las lentes de gafas y cámaras funcionan gracias a la refracción.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Rayo que pasa del aire al agua y se acerca a la normal">
                    <Refraction n={4 / 3} label="agua" />
                    {beat >= 1 && (
                      <text x={240} y={300} textAnchor="middle" fontSize={14} fill={C.ink}>
                        se acerca a la normal
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Fabrica un vidrio</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un vidrio corriente tiene n = 1,5. ¿A qué velocidad tiene que ir la luz en el material para que su índice sea ese?</p>
                <p className="nb-caption">Arrastra el punto de la escala de velocidad (en miles de km/s). El rayo se desvía según el índice.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: velocidad de la luz en un vidrio de índice 1,5">
                  <Refraction n={n} color={solved ? C.tangent : C.curve} label={`material: n ${plainRelation(n, 2)}`} />
                  <Scale x0={110} y={298} width={240} min={100} max={LIGHT} step={25} value={state.v} label="v" unit="mil km/s" color={C.curve} onChange={(v) => setState((s) => (s.v === v ? s : { v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

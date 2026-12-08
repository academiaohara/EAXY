"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Curve, Dot, Ejes } from "../ejercicios/ejes";
import { plainRelation } from "../format";
import { Car, Scale, num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";

/** Física y Química 3.º ESO · 06 El movimiento · 1. Rapidez, velocidad y MRU: repaso. */

/** Reto: un ciclista recorre un tramo de 1,8 km en exactamente 300 s a velocidad constante. */
export const TRAMO = 1800;
export const TIEMPO = 300;

type State = { v: number; checked: boolean };
const INITIAL: State = { v: 4, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.v === "number" && Number.isInteger(s.v) && s.v >= 1 && s.v <= 10;
  return { v: ok ? (s.v as number) : 4, checked: s.checked === true };
};

/** Tiempo (s) que tarda en recorrer d metros a v m/s. */
export const timeFor = (d: number, v: number) => d / v;

export function checkSection(v: number) {
  const t = timeFor(TRAMO, v);
  if (t === TIEMPO) return { ok: true, message: "Conseguido: a 6 m/s, 1800 / 6 = 300 s. Son 6 · 3,6 = 21,6 km/h." };
  return { ok: false, message: `A ${v} m/s tarda 1800 / ${v} ${plainRelation(t, 1)} s; tiene que tardar 300 s. ${t > TIEMPO ? "Más deprisa." : "Más despacio."}` };
}

export default function L25MRU() {
  const [state, setState] = useNotebookState("fq3-25", INITIAL, validate);
  const result = state.checked ? checkSection(state.v) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Describir un movimiento",
      beats: 2,
      tutor: {
        say: ["Un cuerpo se mueve si cambia de posición respecto de un sistema de referencia."],
        doubts: [{ id: "vector", label: "¿Rapidez o velocidad?", message: "La rapidez solo dice cuánto; la velocidad dice además en qué dirección y sentido. Es una magnitud vectorial." }],
      },
    },
    {
      title: "El MRU",
      beats: 2,
      tutor: {
        say: ["En el movimiento rectilíneo uniforme, el móvil recorre distancias iguales en tiempos iguales."],
        doubts: [{ id: "unidades", label: "¿Cómo paso de km/h a m/s?", message: "Se divide entre 3,6: 72 km/h son 20 m/s. Al revés, se multiplica." }],
      },
    },
    {
      title: "Cruza el tramo a tiempo",
      done: solved,
      tutor: {
        say: ["Un ciclista tiene que recorrer un tramo de 1,8 km en exactamente 5 minutos, a velocidad constante."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Pasa todo al SI: 1,8 km son 1800 m y 5 min son 300 s. Luego v = d / t." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-25" title="Rapidez, velocidad y MRU: repaso" level="Física y Química · 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · trayectoria, distancia y desplazamiento">Describir un movimiento</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La <strong>trayectoria</strong> es la línea que recorre el móvil; la <strong>distancia recorrida</strong>, su longitud.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El <strong>desplazamiento</strong> va en línea recta del punto de salida al de llegada. Puede ser mucho más corto que la distancia.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Trayectoria curva y desplazamiento recto">
                    <path d="M60,240 C120,60 260,300 320,120 S420,80 430,100" fill="none" stroke={C.curve} strokeWidth={3} />
                    <circle cx={60} cy={240} r={6} fill={C.ink} />
                    <circle cx={430} cy={100} r={6} fill={C.ink} />
                    <text x={180} y={130} fontSize={13} fill={C.curve}>
                      trayectoria
                    </text>
                    {beat >= 1 && <Arrow x1={60} y1={240} x2={424} y2={104} color={C.derivative} label="desplazamiento" />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · velocidad constante">El MRU</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="x = x_0 + v \cdot t" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La gráfica posición–tiempo es una recta. Su pendiente es la velocidad: a 20 m/s, en 30 s recorre 600 m.</p>
                    <Note tone="blue">1 m/s = 3,6 km/h</Note>
                  </Reveal>
                </div>
                <div>
                  <Ejes x0={0} x1={30} y0={0} y1={600} sx={5} sy={100} label="Gráfica posición-tiempo de un MRU a 20 metros por segundo">
                    {(a) => (
                      <>
                        <Curve a={a} f={(t) => 20 * t} from={0} to={30} color={C.curve} />
                        {beat >= 1 && <Dot a={a} x={30} y={600} color={C.tangent} label="600 m" />}
                      </>
                    )}
                  </Ejes>
                </div>
              </div>
            </>
          );
        const t = timeFor(TRAMO, state.v);
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Cruza el tramo a tiempo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un ciclista tiene que recorrer un tramo de 1,8 km en exactamente 5 minutos, a velocidad constante. ¿A qué velocidad va?</p>
                <p className="nb-caption">Arrastra el punto de la escala de velocidad. El dibujo marca por dónde va a los 300 s y cuándo llega a la meta.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: velocidad para recorrer 1800 metros en 300 segundos">
                  <line x1={40} x2={440} y1={70} y2={70} stroke={C.muted} />
                  <rect x={436} y={40} width={6} height={36} fill={C.ink} />
                  <text x={440} y={34} textAnchor="end" fontSize={12} fill={C.ink}>
                    meta · 1800 m
                  </text>
                  <Car x={40 + Math.min(1, (state.v * TIEMPO) / TRAMO) * 400} y={70} color={solved ? C.tangent : C.curve} />
                  <text x={240} y={110} textAnchor="middle" fontSize={13} fill={C.muted}>
                    {`a los 300 s va por ${Math.min(state.v * TIEMPO, 3000)} m`}
                  </text>
                  <text x={240} y={160} textAnchor="middle" fontSize={22} fill={solved ? C.tangent : C.ink}>
                    {`llega a la meta: t ${plainRelation(t, 1)} s`}
                  </text>
                  <text x={240} y={190} textAnchor="middle" fontSize={13} fill={C.muted}>
                    {`${state.v} m/s = ${num(state.v * 3.6)} km/h`}
                  </text>
                  <Scale x0={110} y={270} width={240} min={1} max={10} step={1} value={state.v} label="v" unit="m/s" color={C.curve} onChange={(v) => setState((s) => (s.v === v ? s : { v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Ejes, type Axes } from "../ejercicios/ejes";

/** Física y Química 3.º ESO · 06 El movimiento · 4. Gráficas velocidad-tiempo. */

/** Reto: tren que acelera 5 s hasta 10 m/s, mantiene la velocidad y frena en 5 s. Debe recorrer 150 m. */
export const VMAX = 10;
export const RAMP = 5;
export const TARGET_D = 150;

type State = { tc: number; checked: boolean };
const INITIAL: State = { tc: 4, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.tc === "number" && Number.isInteger(s.tc / 2) && s.tc >= 0 && s.tc <= 20;
  return { tc: ok ? (s.tc as number) : 4, checked: s.checked === true };
};

/** Distancia (área bajo la gráfica) de un viaje: subida de `ramp` s, meseta de `tc` s a `v`, bajada de `ramp` s. */
export const tripDistance = (v: number, ramp: number, tc: number) => (ramp * v) / 2 + v * tc + (ramp * v) / 2;

export function checkTrip(tc: number) {
  const d = tripDistance(VMAX, RAMP, tc);
  if (d === TARGET_D) return { ok: true, message: "Conseguido: 25 m al acelerar + 10 · 10 = 100 m a velocidad constante + 25 m al frenar = 150 m." };
  return { ok: false, message: `Con ${tc} s a velocidad constante, el área es 25 + 10 · ${tc} + 25 = ${d} m; tiene que ser 150 m.` };
}

/** Trapecio v–t sombreado: área = distancia. */
function Trip({ a, v, ramp, tc, color }: { a: Axes; v: number; ramp: number; tc: number; color: string }) {
  const t1 = ramp;
  const t2 = ramp + tc;
  const t3 = t2 + ramp;
  const pts = `${a.X(0)},${a.Y(0)} ${a.X(t1)},${a.Y(v)} ${a.X(t2)},${a.Y(v)} ${a.X(t3)},${a.Y(0)}`;
  return (
    <g>
      <polygon points={pts} fill={`${color}33`} stroke="none" />
      <polyline points={pts} fill="none" stroke={color} strokeWidth={3} />
    </g>
  );
}

export default function L28GraficasVT() {
  const [state, setState] = useNotebookState("fq3-28", INITIAL, validate);
  const result = state.checked ? checkTrip(state.tc) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Leer una gráfica v-t",
      beats: 2,
      tutor: {
        say: ["En una gráfica velocidad–tiempo, la pendiente es la aceleración y el área bajo la línea, la distancia recorrida."],
        doubts: [{ id: "area", label: "¿Por qué el área es la distancia?", message: "En un tramo a velocidad constante, distancia = v · t: justo base por altura del rectángulo." }],
      },
    },
    {
      title: "Un viaje por tramos",
      beats: 3,
      tutor: {
        say: ["Para calcular el área se parte en rectángulos y triángulos."],
        doubts: [{ id: "triangulo", label: "¿Área del triángulo?", message: "Base por altura entre dos: un tramo que acelera de 0 a 12 m/s en 4 s recorre 4 · 12 / 2 = 24 m." }],
      },
    },
    {
      title: "Ajusta el viaje del tren",
      done: solved,
      tutor: {
        say: ["Un tren acelera 5 s hasta 10 m/s, sigue a esa velocidad y frena en 5 s. Ajusta cuánto tiempo va a velocidad constante para que recorra 150 m."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Los dos triángulos suman 50 m. El rectángulo tiene que poner el resto, a 10 m por cada segundo." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-28" title="Gráficas velocidad-tiempo" level="Física y Química · 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · pendiente y área">Leer una gráfica v-t</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Tramo que sube: acelera. Horizontal: velocidad constante. Que baja: frena. La <strong>pendiente</strong> es la aceleración.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El <strong>área</strong> bajo la gráfica es la distancia: a 8 m/s durante 15 s, 8 · 15 = 120 m.</p>
                  </Reveal>
                </div>
                <div>
                  <Ejes x0={0} x1={20} y0={0} y1={12} sx={5} sy={2} label="Gráfica velocidad-tiempo a 8 metros por segundo">
                    {(a) => (
                      <>
                        {beat >= 1 && <rect x={a.X(0)} y={a.Y(8)} width={a.X(15) - a.X(0)} height={a.Y(0) - a.Y(8)} fill={`${C.curve}33`} />}
                        <line x1={a.X(0)} x2={a.X(15)} y1={a.Y(8)} y2={a.Y(8)} stroke={C.curve} strokeWidth={3} />
                        {beat >= 1 && (
                          <text x={a.X(7.5)} y={a.Y(4)} textAnchor="middle" fontSize={14} fill={C.curve}>
                            8 · 15 = 120 m
                          </text>
                        )}
                      </>
                    )}
                  </Ejes>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · triángulos y rectángulos">Un viaje por tramos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un coche acelera de 0 a 12 m/s en 4 s: 4 · 12 / 2 = 24 m.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Sigue 6 s a 12 m/s: 6 · 12 = 72 m.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Frena en 4 s: otros 24 m. En total, 24 + 72 + 24 = 120 m.</p>
                    <Note tone="green">Distancia total = área total.</Note>
                  </Reveal>
                </div>
                <div>
                  <Ejes x0={0} x1={20} y0={0} y1={14} sx={2} sy={2} step={2} label="Viaje en tres tramos con su área">
                    {(a) => (
                      <>
                        <polygon points={`${a.X(0)},${a.Y(0)} ${a.X(4)},${a.Y(12)} ${a.X(4)},${a.Y(0)}`} fill={`${C.secant}44`} />
                        {beat >= 1 && <rect x={a.X(4)} y={a.Y(12)} width={a.X(10) - a.X(4)} height={a.Y(0) - a.Y(12)} fill={`${C.curve}33`} />}
                        {beat >= 2 && <polygon points={`${a.X(10)},${a.Y(12)} ${a.X(14)},${a.Y(0)} ${a.X(10)},${a.Y(0)}`} fill={`${C.secant}44`} />}
                        <polyline points={`${a.X(0)},${a.Y(0)} ${a.X(4)},${a.Y(12)} ${a.X(10)},${a.Y(12)} ${a.X(14)},${a.Y(0)}`} fill="none" stroke={C.ink} strokeWidth={2.4} />
                      </>
                    )}
                  </Ejes>
                </div>
              </div>
            </>
          );
        const d = tripDistance(VMAX, RAMP, state.tc);
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Ajusta el viaje del tren</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un tren acelera durante 5 s hasta 10 m/s, sigue a esa velocidad y frena en 5 s hasta pararse. ¿Cuánto tiempo tiene que ir a velocidad constante para recorrer 150 m?</p>
                <p className="nb-caption">Arrastra a izquierda o derecha el final del tramo horizontal. El área sombreada es la distancia.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <Ejes x0={0} x1={30} y0={0} y1={12} sx={5} sy={2} label="Reto: tiempo a velocidad constante para recorrer 150 metros">
                  {(a) => (
                    <>
                      <Trip a={a} v={VMAX} ramp={RAMP} tc={state.tc} color={solved ? C.tangent : C.curve} />
                      <text x={a.X(15)} y={a.Y(11.3)} textAnchor="middle" fontSize={14} fill={solved ? C.tangent : C.ink}>
                        {`área = ${d} m`}
                      </text>
                      <DraggablePoint
                        x={a.X(RAMP + state.tc)}
                        y={a.Y(VMAX)}
                        label={`Velocidad constante durante ${state.tc} s`}
                        color={C.point}
                        step={a.X(2) - a.X(0)}
                        onMove={(mx) => {
                          const tc = Math.max(0, Math.min(20, Math.round(((mx - a.X(RAMP)) / (a.X(2) - a.X(0)))) * 2));
                          setState((s) => (s.tc === tc ? s : { tc, checked: false }));
                        }}
                      />
                    </>
                  )}
                </Ejes>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

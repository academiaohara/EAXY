"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Ejes, type Axes } from "../ejercicios/ejes";
import { TrenPerfil } from "./mecanica";
import { Coche } from "./instrumentos";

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

/** Trapecio v–t sombreado por tramos: área = distancia. */
function Trip({ a, v, ramp, tc, color }: { a: Axes; v: number; ramp: number; tc: number; color: string }) {
  const t1 = ramp;
  const t2 = ramp + tc;
  const t3 = t2 + ramp;
  const tri1 = `${a.X(0)},${a.Y(0)} ${a.X(t1)},${a.Y(v)} ${a.X(t1)},${a.Y(0)}`;
  const tri2 = `${a.X(t2)},${a.Y(v)} ${a.X(t3)},${a.Y(0)} ${a.X(t2)},${a.Y(0)}`;
  const pts = `${a.X(0)},${a.Y(0)} ${a.X(t1)},${a.Y(v)} ${a.X(t2)},${a.Y(v)} ${a.X(t3)},${a.Y(0)}`;
  return (
    <g>
      <polygon points={tri1} fill={`${C.secant}33`} stroke="none" />
      {tc > 0 && <rect x={a.X(t1)} y={a.Y(v)} width={a.X(t2) - a.X(t1)} height={a.Y(0) - a.Y(v)} fill={`${color}30`} />}
      <polygon points={tri2} fill={`${C.secant}33`} stroke="none" />
      <line x1={a.X(t1)} y1={a.Y(0)} x2={a.X(t1)} y2={a.Y(v)} stroke={color} strokeWidth={1.2} strokeDasharray="4 3" />
      {tc > 0 && <line x1={a.X(t2)} y1={a.Y(0)} x2={a.X(t2)} y2={a.Y(v)} stroke={color} strokeWidth={1.2} strokeDasharray="4 3" />}
      <polyline points={pts} fill="none" stroke={color} strokeWidth={3} strokeLinejoin="round" />
      <text x={a.X(t1 * 0.66)} y={a.Y(2.4)} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.secant} pointerEvents="none">
        25 m
      </text>
      {tc >= 4 && (
        <text x={a.X(t1 + tc / 2)} y={a.Y(5)} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={color} pointerEvents="none">
          {`${v * tc} m`}
        </text>
      )}
      <text x={a.X(t2 + ramp * 0.34)} y={a.Y(2.4)} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.secant} pointerEvents="none">
        25 m
      </text>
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
    <Notebook lessonId="fq3-28" title="Gráficas velocidad-tiempo" level="Física y Química; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; pendiente y área">Leer una gráfica v-t</PageHeading>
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
                        <text x={a.X(0.4)} y={a.Y(11.1)} fontSize={12} fill={C.muted}>
                          v (m/s)
                        </text>
                        <text x={a.X(19.4)} y={a.Y(0.6)} textAnchor="end" fontSize={12} fill={C.muted}>
                          t (s)
                        </text>
                        {beat >= 1 && <rect x={a.X(0)} y={a.Y(8)} width={a.X(15) - a.X(0)} height={a.Y(0) - a.Y(8)} fill={`${C.curve}2c`} />}
                        <line x1={a.X(0)} x2={a.X(15)} y1={a.Y(8)} y2={a.Y(8)} stroke={C.curve} strokeWidth={3} strokeLinecap="round" />
                        <line x1={a.X(15)} x2={a.X(15)} y1={a.Y(0)} y2={a.Y(8)} stroke={C.curve} strokeWidth={1.5} strokeDasharray="4 3" />
                        <text x={a.X(7.5)} y={a.Y(8.6)} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.curve}>
                          velocidad constante = 8 m/s
                        </text>
                        <text x={a.X(15) + 6} y={a.Y(4)} fontSize={12} fill={C.muted}>
                          t = 15 s
                        </text>
                        {beat >= 1 && (
                          <>
                            <rect x={a.X(3.6)} y={a.Y(4) - 14} width={a.X(11.4) - a.X(3.6)} height={28} rx={9} fill="#fffef7" stroke={C.curve} strokeWidth={1.2} />
                            <text x={a.X(7.5)} y={a.Y(4) + 5} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={C.curve}>
                              Área = 8 · 15 = 120 m
                            </text>
                          </>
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
              <PageHeading eyebrow="Explicar; triángulos y rectángulos">Un viaje por tramos</PageHeading>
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
                        <text x={a.X(0.4)} y={a.Y(13.1)} fontSize={12} fill={C.muted}>
                          v (m/s)
                        </text>
                        <text x={a.X(19.4)} y={a.Y(0.6)} textAnchor="end" fontSize={12} fill={C.muted}>
                          t (s)
                        </text>
                        <path d={`M${a.X(0)} ${a.Y(0)} L${a.X(4)} ${a.Y(12)}`} fill="none" stroke={C.secant} strokeWidth={3} />
                        {beat >= 1 && <path d={`M${a.X(4)} ${a.Y(12)}H${a.X(10)}`} stroke={C.curve} strokeWidth={3} />}
                        {beat >= 2 && <path d={`M${a.X(10)} ${a.Y(12)}L${a.X(14)} ${a.Y(0)}`} stroke={C.derivative} strokeWidth={3} />}
                        <polygon points={`${a.X(0)},${a.Y(0)} ${a.X(4)},${a.Y(12)} ${a.X(4)},${a.Y(0)}`} fill={`${C.secant}44`} />
                        <text x={a.X(2.8)} y={a.Y(3)} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.secant}>
                          24 m
                        </text>
                        <text x={a.X(1.7)} y={a.Y(9.2)} textAnchor="middle" fontSize={11.5} fill={C.secant}>
                          acelera
                        </text>

                        {beat >= 1 && (
                          <>
                            <rect x={a.X(4)} y={a.Y(12)} width={a.X(10) - a.X(4)} height={a.Y(0) - a.Y(12)} fill={`${C.curve}30`} />
                            <line x1={a.X(4)} y1={a.Y(0)} x2={a.X(4)} y2={a.Y(12)} stroke={C.muted} strokeWidth={1.2} strokeDasharray="4 3" />
                            <text x={a.X(7)} y={a.Y(6)} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.curve}>
                              72 m
                            </text>
                            <text x={a.X(7)} y={a.Y(12.7)} textAnchor="middle" fontSize={11.5} fill={C.curve}>
                              v constante
                            </text>
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <polygon points={`${a.X(10)},${a.Y(12)} ${a.X(14)},${a.Y(0)} ${a.X(10)},${a.Y(0)}`} fill={`${C.derivative}38`} />
                            <line x1={a.X(10)} y1={a.Y(0)} x2={a.X(10)} y2={a.Y(12)} stroke={C.muted} strokeWidth={1.2} strokeDasharray="4 3" />
                            <text x={a.X(11.3)} y={a.Y(3)} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.derivative}>
                              24 m
                            </text>
                            <text x={a.X(13.2)} y={a.Y(7.6)} fontSize={11.5} fill={C.derivative}>
                              frena
                            </text>
                            <rect x={a.X(10.6)} y={a.Y(13.6)} width={174} height={24} rx={8} fill="#fffef7" stroke={C.tangent} strokeWidth={1.2} />
                            <text x={a.X(10.6) + 87} y={a.Y(13.6) + 16} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.tangent}>
                              Total = 24 + 72 + 24 = 120 m
                            </text>
                            <g pointerEvents="none">
                              <Coche x={a.X(17.2)} y={a.Y(4)} w={54} h={38} />
                            </g>
                          </>
                        )}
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
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Ajusta el viaje del tren</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un tren acelera durante 5 s hasta 10 m/s, sigue a esa velocidad y frena en 5 s hasta pararse. ¿Cuánto tiempo tiene que ir a velocidad constante para recorrer 150 m?</p>
                <p className="nb-caption">Arrastra a izquierda o derecha el final del tramo horizontal. El área sombreada es la distancia.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <Ejes x0={0} x1={30} y0={0} y1={12} sx={5} sy={2} interactive label="Reto: tiempo a velocidad constante para recorrer 150 metros">
                  {(a) => (
                    <>
                      <text x={a.X(0.6)} y={a.Y(9.2)} fontSize={11.5} fill={C.muted}>
                        v (m/s)
                      </text>
                      <text x={a.X(29.4)} y={a.Y(0.6)} textAnchor="end" fontSize={11.5} fill={C.muted}>
                        t (s)
                      </text>
                      <Trip a={a} v={VMAX} ramp={RAMP} tc={state.tc} color={solved ? C.tangent : C.curve} />
                      <rect x={a.X(1.2)} y={a.Y(11.7)} width={174} height={26} rx={9} fill="#fffef7" stroke={solved ? C.tangent : "#d9d0be"} strokeWidth={1.2} pointerEvents="none" />
                      <text x={a.X(1.2) + 87} y={a.Y(11.7) + 17} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={solved ? C.tangent : C.ink} pointerEvents="none">
                        {`área = ${d} m · meta: 150 m`}
                      </text>
                      <g pointerEvents="none">
                        <TrenPerfil x={a.X(27.5)} y={a.Y(11.1)} w={58} h={28} />
                      </g>
                      <DraggablePoint
                        x={a.X(RAMP + state.tc)}
                        y={a.Y(VMAX)}
                        label={`Velocidad constante durante ${state.tc} s`}
                        color={C.point}
                        step={a.X(2) - a.X(0)}
                        onMove={(mx) => {
                          const tc = Math.max(0, Math.min(20, Math.round((mx - a.X(RAMP)) / (a.X(2) - a.X(0))) * 2));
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

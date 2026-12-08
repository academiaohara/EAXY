"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Curve, Ejes } from "../ejercicios/ejes";
import { Scale, num } from "../fq2/movimiento";

/** Física y Química 3.º ESO · 08 Energía y calor · 4. Cambios de estado y calor latente. */

/** Calores latentes del agua (kJ/kg) y reto: 167 kJ deben fundir justo todo el hielo a 0 °C. */
export const L_FUSION = 334;
export const L_VAPOR = 2260;
export const Q_GIVEN = 167;

/** La masa se guarda en décimas de kg (1 a 10) para no arrastrar decimales. */
type State = { m10: number; checked: boolean };
const INITIAL: State = { m10: 2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.m10 === "number" && Number.isInteger(s.m10) && s.m10 >= 1 && s.m10 <= 10;
  return { m10: ok ? (s.m10 as number) : 2, checked: s.checked === true };
};

/** Calor (kJ) para fundir m10 décimas de kg de hielo a 0 °C. */
export const meltHeat = (m10: number) => (m10 * L_FUSION) / 10;

export function checkMelt(m10: number) {
  const need = meltHeat(m10);
  if (need === Q_GIVEN) return { ok: true, message: "Conseguido: Q = m · L = 0,5 · 334 = 167 kJ. Todo el hielo se funde y el agua queda a 0 °C." };
  if (need > Q_GIVEN) return { ok: false, message: `Para fundir ${num(m10 / 10)} kg hacen falta ${num(need)} kJ: con 167 kJ queda hielo sin fundir.` };
  return { ok: false, message: `Fundir ${num(m10 / 10)} kg cuesta ${num(need)} kJ: se funde todo y sobran ${num(Q_GIVEN - need)} kJ que calientan el agua por encima de 0 °C.` };
}

/** Curva de calentamiento de 1 kg de agua desde −20 °C: temperatura (°C) tras recibir Q kJ. */
export function heatingCurve(Q: number) {
  const iceC = 2.1;
  const waterC = 4.18;
  const q1 = 20 * iceC;
  const q2 = q1 + L_FUSION;
  const q3 = q2 + 100 * waterC;
  if (Q <= q1) return -20 + Q / iceC;
  if (Q <= q2) return 0;
  if (Q <= q3) return (Q - q2) / waterC;
  return 100;
}

export default function L38Latente() {
  const [state, setState] = useNotebookState("fq3-38", INITIAL, validate);
  const result = state.checked ? checkMelt(state.m10) : null;
  const solved = result?.ok === true;
  const need = meltHeat(state.m10);
  const meltedFrac = Math.min(1, Q_GIVEN / need);
  const side = 60 + state.m10 * 10;

  const pages: NotebookPage[] = [
    {
      title: "Calor sin cambio de temperatura",
      beats: 2,
      tutor: {
        say: ["Mientras una sustancia cambia de estado, su temperatura no cambia aunque siga recibiendo calor."],
        doubts: [{ id: "donde", label: "¿Adónde va ese calor?", message: "A vencer las fuerzas que mantienen unidas las partículas, no a agitarlas más." }],
      },
    },
    {
      title: "La curva de calentamiento",
      beats: 2,
      tutor: {
        say: ["En la curva de calentamiento, los tramos inclinados calientan una sola fase y los horizontales son cambios de estado."],
        doubts: [{ id: "sudor", label: "¿Por qué refresca el sudor?", message: "Para evaporarse, el agua del sudor toma calor latente de la piel." }],
      },
    },
    {
      title: "Funde el hielo justo",
      done: solved,
      tutor: {
        say: ["Tienes 167 kJ para fundir hielo que ya está a 0 °C. Pon la cantidad de hielo que se funde justo, sin que sobre ni falte calor."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Q = m · L, con L = 334 kJ/kg. Despeja la masa." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-38" title="Cambios de estado y calor latente" level="Física y Química · 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · el calor latente">Calor sin cambio de temperatura</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El calor que necesita 1 kg de sustancia para cambiar de estado es su <strong>calor latente</strong>:</p>
                    <Formula tex="Q = m \cdot L" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Agua: fusión, 334 kJ/kg; vaporización, 2260 kJ/kg. Evaporar cuesta casi siete veces más que fundir.</p>
                    <Note tone="blue">Al solidificarse o condensarse, la sustancia devuelve ese mismo calor.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Calor latente de fusión y de vaporización del agua">
                    <rect x={60} y={260 - 334 / 12} width={110} height={334 / 12} fill={`${C.curve}66`} />
                    <text x={115} y={290} textAnchor="middle" fontSize={13} fill={C.ink}>
                      fundir · 334 kJ
                    </text>
                    {beat >= 1 && (
                      <>
                        <rect x={280} y={260 - 2260 / 12} width={110} height={2260 / 12} fill={`${C.derivative}66`} />
                        <text x={335} y={290} textAnchor="middle" fontSize={13} fill={C.ink}>
                          evaporar · 2260 kJ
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
              <PageHeading eyebrow="Explicar · tramos y mesetas">La curva de calentamiento</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Tramos inclinados: se calienta una sola fase, Q = m · c · ΔT.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Tramos horizontales: cambio de estado a temperatura constante (0 °C y 100 °C para el agua), Q = m · L.</p>
                  </Reveal>
                </div>
                <div>
                  <Ejes x0={0} x1={900} y0={-20} y1={120} sx={100} sy={20} step={2} label="Curva de calentamiento de 1 kg de agua desde −20 grados">
                    {(a) => (
                      <>
                        <Curve a={a} f={heatingCurve} from={0} to={900} color={C.curve} />
                        <text x={a.X(560)} y={a.Y(112)} fontSize={12} fill={C.muted}>
                          Q (kJ) →
                        </text>
                        {beat >= 1 && (
                          <>
                            <text x={a.X(80)} y={a.Y(0) - 8} fontSize={12} fill={C.derivative}>
                              fusión
                            </text>
                            <text x={a.X(800)} y={a.Y(100) - 8} fontSize={12} fill={C.derivative}>
                              ebullición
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
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Funde el hielo justo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Tienes 167 kJ de calor y hielo que ya está a 0 °C (L de fusión = 334 kJ/kg). ¿Cuánto hielo se funde justo, sin que sobre ni falte calor?</p>
                <p className="nb-caption">Arrastra el punto de la escala de masa. El bloque muestra la parte que se funde.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: masa de hielo que se funde con 167 kilojulios">
                  <rect x={150 - side / 2} y={220 - side} width={side} height={side * (1 - meltedFrac)} fill={`${C.curve}33`} stroke={C.curve} strokeWidth={1.6} />
                  <rect x={150 - side / 2} y={220 - side * meltedFrac} width={side} height={side * meltedFrac} fill={`${C.curve}99`} />
                  <text x={150} y={245} textAnchor="middle" fontSize={13} fill={C.ink}>
                    {`${num(state.m10 / 10)} kg de hielo`}
                  </text>
                  <text x={360} y={110} textAnchor="middle" fontSize={14} fill={C.ink}>
                    calor disponible: 167 kJ
                  </text>
                  <text x={360} y={140} textAnchor="middle" fontSize={14} fill={solved ? C.tangent : C.ink}>
                    {`para fundirlo: ${num(need)} kJ`}
                  </text>
                  <Scale
                    x0={110}
                    y={290}
                    width={240}
                    min={0.1}
                    max={1}
                    step={0.1}
                    value={state.m10 / 10}
                    label="m"
                    unit="kg"
                    color={C.curve}
                    onChange={(v) => {
                      const m10 = Math.round(v * 10);
                      setState((s) => (s.m10 === m10 ? s : { m10, checked: false }));
                    }}
                  />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

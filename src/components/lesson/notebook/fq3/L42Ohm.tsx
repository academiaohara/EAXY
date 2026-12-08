"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { Curve, Dot, Ejes } from "../ejercicios/ejes";
import { Scale } from "../fq2/movimiento";
import { Battery, Meter, Resistor, Wire } from "./circuito";

/** Física y Química 3.º ESO · 09 Electricidad · 3. Resistencia y ley de Ohm. */

/** Reto: con una pila de 12 V, elegir la resistencia para que pasen 0,6 A. */
export const V_SOURCE = 12;
export const TARGET_I = 0.6;

type State = { R: number; checked: boolean };
const INITIAL: State = { R: 40, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.R === "number" && Number.isInteger(s.R / 10) && s.R >= 10 && s.R <= 60;
  return { R: ok ? (s.R as number) : 40, checked: s.checked === true };
};

/** Ley de Ohm: I = V / R. */
export const ohm = (V: number, R: number) => V / R;

export function checkOhm(R: number) {
  const I = ohm(V_SOURCE, R);
  if (Math.abs(I - TARGET_I) < 1e-9) return { ok: true, message: "Conseguido: I = 12 / 20 = 0,6 A." };
  return { ok: false, message: `Con ${R} Ω pasan I = 12 / ${R} ${plainRelation(I, 2)} A; tienen que pasar 0,6 A. ${I < TARGET_I ? "Menos resistencia." : "Más resistencia."}` };
}

export default function L42Ohm() {
  const [state, setState] = useNotebookState("fq3-42", INITIAL, validate);
  const result = state.checked ? checkOhm(state.R) : null;
  const solved = result?.ok === true;
  const I = ohm(V_SOURCE, state.R);

  const pages: NotebookPage[] = [
    {
      title: "Resistencia eléctrica",
      beats: 2,
      tutor: {
        say: ["La resistencia mide cuánto se opone un conductor al paso de la corriente. Se mide en ohmios (Ω)."],
        doubts: [{ id: "cables", label: "¿Por qué los cables gruesos?", message: "R = ρ · L / S: más sección, menos resistencia. Los cables que llevan mucha corriente son gruesos y de cobre." }],
      },
    },
    {
      title: "La ley de Ohm",
      beats: 2,
      tutor: {
        say: ["En un conductor óhmico, la intensidad es proporcional a la tensión: V = I · R."],
        doubts: [{ id: "grafica", label: "¿Y en la gráfica?", message: "La gráfica V–I es una recta que pasa por el origen. Su pendiente es la resistencia." }],
      },
    },
    {
      title: "Elige la resistencia",
      done: solved,
      tutor: {
        say: ["Con una pila de 12 V, elige la resistencia para que por el circuito pasen 0,6 A."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Despeja de la ley de Ohm: R = V / I." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-42" title="Resistencia y ley de Ohm" level="Física y Química · 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · oponerse a la corriente">Resistencia eléctrica</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un buen conductor, como el cobre, tiene poca resistencia. Las resistencias se ponen en los circuitos para limitar la corriente o para dar calor.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="R = \rho \, \dfrac{L}{S}" />
                    <p>Más largo, más resistencia; más grueso, menos.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Hilo corto y grueso frente a hilo largo y fino">
                    <rect x={80} y={100} width={120} height={20} rx={4} fill={`${C.secant}88`} />
                    <text x={140} y={145} textAnchor="middle" fontSize={13} fill={C.ink}>
                      corto y grueso: poca R
                    </text>
                    {beat >= 1 && (
                      <>
                        <rect x={60} y={210} width={360} height={5} rx={2} fill={`${C.secant}88`} />
                        <text x={240} y={240} textAnchor="middle" fontSize={13} fill={C.ink}>
                          largo y fino: mucha R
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
              <PageHeading eyebrow="Explicar · V = I · R">La ley de Ohm</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="V = I \cdot R \qquad I = \dfrac{V}{R}" />
                    <p>Una resistencia de 30 Ω con 9 V: I = 9 / 30 = 0,3 A.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con la misma tensión, a más resistencia, menos intensidad.</p>
                    <Note tone="blue">La pendiente de la recta V–I es R.</Note>
                  </Reveal>
                </div>
                <div>
                  <Ejes x0={0} x1={0.5} y0={0} y1={15} sx={0.1} sy={3} label="Gráfica tensión-intensidad de una resistencia de 30 ohmios">
                    {(a) => (
                      <>
                        <Curve a={a} f={(i) => 30 * i} from={0} to={0.5} color={C.curve} />
                        <Dot a={a} x={0.3} y={9} color={C.derivative} label="(0,3 A, 9 V)" />
                        {beat >= 1 && <Curve a={a} f={(i) => 15 * i} from={0} to={0.5} color={C.muted} dashed />}
                        {beat >= 1 && (
                          <text x={a.X(0.42)} y={a.Y(5.4)} fontSize={12} fill={C.muted}>
                            15 Ω
                          </text>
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
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Elige la resistencia</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un circuito tiene una pila de 12 V y una resistencia. ¿Qué resistencia hay que poner para que el amperímetro marque 0,6 A?</p>
                <p className="nb-caption">Arrastra el punto de la escala de resistencia.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: resistencia para que pasen 0,6 amperios">
                  <Wire points={[[90, 150], [90, 60], [380, 60], [380, 136]]} color={solved ? C.tangent : C.ink} />
                  <Wire points={[[90, 190], [90, 240], [380, 240], [380, 180]]} color={solved ? C.tangent : C.ink} />
                  <Battery x={90} y={170} label="12 V" />
                  <Resistor x={380} y={158} vertical label={`${state.R} Ω`} />
                  <Meter x={235} y={60} letter="A" reading={`I ${plainRelation(I, 2)} A`} color={solved ? C.tangent : C.point} />
                  <Scale x0={110} y={290} width={240} min={10} max={60} step={10} value={state.R} label="R" unit="Ω" color={C.ink} onChange={(R) => setState((s) => (s.R === R ? s : { R, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

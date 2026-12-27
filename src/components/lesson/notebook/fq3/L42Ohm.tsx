"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { Curve, Dot, Ejes } from "../ejercicios/ejes";
import { Bandeja } from "./electricidad";
import { Arrow } from "../fq2/fuerzas";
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
    <Notebook lessonId="fq3-42" title="Resistencia y ley de Ohm" level="Física y Química; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; oponerse a la corriente">Resistencia eléctrica</PageHeading>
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
                    {/* Tarjeta 1: Corto y grueso */}
                    <rect x={28} y={24} width={424} height={124} rx={12} fill="#fffef7" stroke={C.tangent} strokeWidth={1.3} />
                    <text x={240} y={50} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.tangent}>
                      Corto y grueso → pasa fácil (poca R)
                    </text>
                    <rect x={150} y={76} width={160} height={30} rx={6} fill={`${C.secant}44`} stroke={C.ink} strokeWidth={1.5} />
                    {[78, 88, 98].map((ay) => (
                      <Arrow key={ay} x1={164} y1={ay} x2={296} y2={ay} color={C.curve} width={1.8} />
                    ))}
                    <text x={230} y={130} textAnchor="middle" fontSize={11.5} fill={C.muted}>
                      mucha sección (S) · poca longitud (L)
                    </text>

                    {/* Tarjeta 2: Largo y fino */}
                    <g opacity={beat >= 1 ? 1 : 0.15}>
                      <rect x={28} y={168} width={424} height={124} rx={12} fill="#fffef7" stroke={C.derivative} strokeWidth={1.3} />
                      <text x={240} y={194} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.derivative}>
                        Largo y fino → cuesta más pasar (mucha R)
                      </text>
                      <rect x={58} y={230} width={364} height={8} rx={3} fill={`${C.secant}55`} stroke={C.ink} strokeWidth={1.3} />
                      <Arrow x1={74} y1={234} x2={140} y2={234} color={C.derivative} width={1.6} />
                      <text x={240} y={268} textAnchor="middle" fontSize={11.5} fill={C.muted}>
                        mucha longitud (L) · poca sección (S)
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
              <PageHeading eyebrow="Explicar; V = I; R">La ley de Ohm</PageHeading>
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
                        <text x={a.X(0.02)} y={a.Y(14)} fontSize={12} fill={C.muted}>
                          V (V)
                        </text>
                        <text x={a.X(0.49)} y={a.Y(0.8)} textAnchor="end" fontSize={12} fill={C.muted}>
                          I (A)
                        </text>
                        <line x1={a.X(0.3)} y1={a.Y(0)} x2={a.X(0.3)} y2={a.Y(9)} stroke={C.muted} strokeWidth={1.2} strokeDasharray="3 3" />
                        <line x1={a.X(0)} y1={a.Y(9)} x2={a.X(0.3)} y2={a.Y(9)} stroke={C.muted} strokeWidth={1.2} strokeDasharray="3 3" />
                        <Curve a={a} f={(i) => 30 * i} from={0} to={0.5} color={C.curve} />
                        <Dot a={a} x={0.3} y={9} color={C.derivative} />
                        <text x={a.X(0.315)} y={a.Y(8.05)} fontSize={12} fontWeight={600} fill={C.derivative}>0,3 A · 9 V</text>
                        <rect x={a.X(0.28)} y={a.Y(14.1)} width={104} height={22} rx={7} fill="#fffef7" stroke={C.curve} strokeWidth={1.1} />
                        <text x={a.X(0.28) + 52} y={a.Y(14.1) + 15} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.curve}>
                          pendiente = 30 Ω
                        </text>
                        {beat >= 1 && (
                          <>
                            <Curve a={a} f={(i) => 15 * i} from={0} to={0.5} color={C.muted} dashed />
                            <rect x={a.X(0.38)} y={a.Y(5.6)} width={56} height={22} rx={7} fill="#fffef7" stroke={C.muted} strokeWidth={1} />
                            <text x={a.X(0.38) + 28} y={a.Y(5.6) + 15} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.muted}>
                              15 Ω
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
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Elige la resistencia</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un circuito tiene una pila de 12 V y una resistencia. ¿Qué resistencia hay que poner para que el amperímetro marque 0,6 A?</p>
                <p className="nb-caption">Elige una resistencia de la bandeja para montarla en el circuito. Observa cómo cambia la lectura del amperímetro.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: resistencia para que pasen 0,6 amperios">
                  <Wire points={[[90, 150], [90, 62], [380, 62], [380, 136]]} color={solved ? C.tangent : C.ink} />
                  <Wire points={[[90, 190], [90, 240], [380, 240], [380, 180]]} color={solved ? C.tangent : C.ink} />
                  <Battery x={90} y={170} label="12 V" />
                  <Resistor x={380} y={158} vertical label={`${state.R} Ω`} />
                  <Meter x={235} y={62} letter="A" reading={`I ${plainRelation(I, 2)} A`} color={solved ? C.tangent : C.point} />

                  <rect x={144} y={128} width={182} height={60} rx={11} fill="#fffef7" stroke={solved ? C.tangent : "#d9d0be"} strokeWidth={1.3} pointerEvents="none" />
                  <text x={235} y={152} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={solved ? C.tangent : C.ink} pointerEvents="none">
                    {`I = 12 V / ${state.R} Ω`}
                  </text>
                  <text x={235} y={174} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.tangent} pointerEvents="none">
                    meta: I = 0,6 A
                  </text>

                  <Bandeja value={state.R} choose={R => setState({R,checked:false})} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

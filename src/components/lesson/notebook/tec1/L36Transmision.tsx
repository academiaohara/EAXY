"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { plainRelation } from "../format";
import { Gear, GearSide } from "./mecanismos";

/** Tecnología 1.º ESO · 05 Mecanismos básicos · 6. Relación de transmisión y trenes de engranajes. */

/** Reto: reductor de dos etapas con piñones de 10 dientes; el motor va a 1600 rpm y la salida debe ir a 100 rpm.
 *  n4 = 1600 · (10 ÷ z2) · (10 ÷ z4) = 100 → z2 · z4 = 1600; entre 10 y 60 de 10 en 10 solo vale 40 y 40. */
export const MOTOR = 1600;
export const TARGET = 100;
export const PINION = 10;

type State = { z2: number; z4: number; checked: boolean };
const INITIAL: State = { z2: 20, z4: 20, checked: false };
const okTeeth = (z: unknown) => typeof z === "number" && z >= 10 && z <= 60 && z % 10 === 0;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { z2: okTeeth(s.z2) ? (s.z2 as number) : 20, z4: okTeeth(s.z4) ? (s.z4 as number) : 20, checked: s.checked === true };
};

export const middle = (z2: number) => (MOTOR * PINION) / z2;
export const output = (z2: number, z4: number) => (middle(z2) * PINION) / z4;

export function checkTrain(z2: number, z4: number) {
  const n = output(z2, z4);
  const calc = `n = 1600 · 10/${z2} · 10/${z4} ${plainRelation(n, 1)} rpm`;
  if (n === TARGET) return { ok: true, message: `Conseguido: ${calc}. Cada etapa divide la velocidad entre 4 y en total entre 16.` };
  if (n > TARGET) return { ok: false, message: `${calc}: la salida va demasiado rápida. Hacen falta ruedas con más dientes.` };
  return { ok: false, message: `${calc}: la salida va demasiado despacio. Hacen falta ruedas con menos dientes.` };
}

/** Dibujo del reto: el árbol intermedio lleva la rueda z2 y el piñón z3 juntos. */
const K = 2;
const YA = 50;
const RP = (PINION * K) / 2;

export default function L36Transmision() {
  const [state, setState] = useNotebookState("tec1-36", INITIAL, validate);
  const result = state.checked ? checkTrain(state.z2, state.z4) : null;
  const solved = result?.ok === true;
  const yb = YA + RP + (state.z2 * K) / 2;
  const yc = yb + RP + (state.z4 * K) / 2;
  const outColor = solved ? C.tangent : C.secant;

  const pages: NotebookPage[] = [
    {
      title: "Relación de transmisión",
      beats: 2,
      tutor: {
        say: ["La relación de transmisión dice cuántas veces más rápido o más despacio gira la salida que la entrada."],
        doubts: [{ id: "reductor", label: "¿Para qué quiero que gire más despacio?", message: "Un motor pequeño gira muy rápido y con poca fuerza; reduciendo la velocidad, la salida gana fuerza." }],
      },
    },
    {
      title: "Trenes de engranajes",
      beats: 2,
      tutor: {
        say: ["Con una sola pareja haría falta una rueda enorme; en varias etapas se reparte la reducción."],
        doubts: [{ id: "arbol", label: "¿Qué es el árbol intermedio?", message: "Un eje que lleva dos ruedas juntas: la grande recibe el giro y el piñón pequeño lo pasa a la siguiente etapa." }],
      },
    },
    {
      title: "Monta el reductor",
      done: solved,
      tutor: {
        say: ["Ajusta los dientes de las dos ruedas grandes del tren."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "De 1600 a 100 hay que dividir entre 16. Repártelo en dos etapas iguales." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-36" title="Relación de transmisión y trenes" level="Tecnología · 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · i = n2 ÷ n1">Relación de transmisión</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La relación de transmisión compara la velocidad de salida con la de entrada:</p>
                    <Formula tex="i = \dfrac{n_2}{n_1} = \dfrac{z_1}{z_2}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si i es menor que 1, el mecanismo es reductor: la salida va más lenta. Si es mayor que 1, es multiplicador.</p>
                    <Note tone="blue">Piñón de 10 contra rueda de 40: i = 10 ÷ 40 = 0,25.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reductor y multiplicador">
                    <Gear cx={90} cy={110} z={10} color={C.curve} />
                    <Gear cx={90 + 20 + 80} cy={110} z={40} color={C.tangent} phase={0.15} />
                    <text x={150} y={210} textAnchor="middle" fontSize={12} fill={C.tangent}>
                      reductor: i = 0,25
                    </text>
                    {beat >= 1 && <Gear cx={320} cy={250} z={20} color={C.secant} />}
                    {beat >= 1 && <Gear cx={320 + 40 + 20} cy={250} z={10} color={C.point} phase={0.2} />}
                    {beat >= 1 && (
                      <text x={350} y={194} textAnchor="middle" fontSize={12} fill={C.point}>
                        multiplicador: i = 2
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
              <PageHeading eyebrow="Explicar · las etapas se multiplican">Trenes de engranajes</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un tren encadena varias parejas. La segunda rueda comparte eje con un piñón, que mueve a la cuarta.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La relación total es el producto de las de cada etapa:</p>
                    <Formula tex="i = \dfrac{z_1}{z_2} \cdot \dfrac{z_3}{z_4}" />
                    <Note tone="blue">Dos etapas de 0,5 dan 0,5 · 0,5 = 0,25.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tren de engranajes de dos etapas visto de canto">
                    <line x1={40} x2={150} y1={60} y2={60} stroke={C.ink} strokeWidth={2} />
                    <line x1={90} x2={330} y1={114} y2={114} stroke={C.ink} strokeWidth={2} />
                    <line x1={250} x2={420} y1={168} y2={168} stroke={C.ink} strokeWidth={2} />
                    <GearSide x={120} y={60} z={12} k={3} color={C.curve} />
                    <GearSide x={120} y={114} z={24} k={3} color={C.secant} />
                    <GearSide x={290} y={114} z={12} k={3} color={C.curve} />
                    <GearSide x={290} y={168} z={24} k={3} color={C.secant} />
                    <text x={132} y={38} fontSize={12} fill={C.curve}>
                      z1
                    </text>
                    <text x={132} y={74} fontSize={12} fill={C.secant}>
                      z2
                    </text>
                    <text x={302} y={92} fontSize={12} fill={C.curve}>
                      z3
                    </text>
                    <text x={302} y={128} fontSize={12} fill={C.secant}>
                      z4
                    </text>
                    <text x={36} y={64} textAnchor="end" fontSize={11} fill={C.muted}>
                      motor
                    </text>
                    <text x={428} y={172} fontSize={11} fill={C.muted}>
                      salida
                    </text>
                    {beat >= 1 && (
                      <text x={240} y={260} textAnchor="middle" fontSize={12} fill={C.ink}>
                        12/24 · 12/24 = 0,25
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Monta el reductor</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El motor de una persiana gira a 1600 rpm y el eje de salida debe ir a 100 rpm. El tren tiene dos piñones de 10 dientes. Elige los dientes de las dos ruedas grandes.</p>
                <p className="nb-caption">Arrastra los puntos de las escalas.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: tren reductor de dos etapas visto de canto">
                  <rect x={24} y={YA - 12} width={30} height={24} fill={`${C.muted}55`} stroke={C.ink} />
                  <text x={39} y={YA + 4} textAnchor="middle" fontSize={11} fill={C.ink}>
                    M
                  </text>
                  <line x1={54} x2={130} y1={YA} y2={YA} stroke={C.ink} strokeWidth={2} />
                  <line x1={70} x2={280} y1={yb} y2={yb} stroke={C.ink} strokeWidth={2} />
                  <line x1={220} x2={290} y1={yc} y2={yc} stroke={C.ink} strokeWidth={2} />
                  <GearSide x={100} y={YA} z={PINION} k={K} color={C.curve} w={18} />
                  <GearSide x={100} y={yb} z={state.z2} k={K} color={C.secant} w={18} />
                  <GearSide x={260} y={yb} z={PINION} k={K} color={C.curve} w={18} />
                  <GearSide x={260} y={yc} z={state.z4} k={K} color={outColor} w={18} />
                  <text x={136} y={YA + 4} fontSize={11} fill={C.curve}>
                    1600 rpm
                  </text>
                  <text x={290} y={yb + 4} fontSize={11} fill={C.secant}>
                    {`n2 ${plainRelation(middle(state.z2), 1)} rpm`}
                  </text>
                  <text x={300} y={yc + 4} fontSize={11} fill={outColor}>
                    {`salida ${plainRelation(output(state.z2, state.z4), 1)} rpm`}
                  </text>
                  <text x={136} y={YA - 14} fontSize={11} fill={C.muted}>
                    {`z1 = z3 = ${num(PINION)}`}
                  </text>
                  <Scale x0={150} y={274} width={200} min={10} max={60} step={10} value={state.z2} label="z2" unit="" color={C.secant} onChange={(v) => setState((s) => (s.z2 === v ? s : { ...s, z2: v, checked: false }))} />
                  <Scale x0={150} y={306} width={200} min={10} max={60} step={10} value={state.z4} label="z4" unit="" color={C.point} onChange={(v) => setState((s) => (s.z4 === v ? s : { ...s, z4: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

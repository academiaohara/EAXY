"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { plainRelation } from "../format";
import { Gear, Spin } from "./mecanismos";

/** Tecnología 1.º ESO · 05 Mecanismos básicos · 5. Engranajes y transmisión del giro. */

/** Reto: un motor mueve un piñón de 12 dientes a 120 rpm y el tambor tiene que girar a 40 rpm.
 *  n1 · z1 = n2 · z2 → z2 = 120 · 12 ÷ 40 = 36 dientes. */
export const Z1 = 12;
export const N1 = 120;
export const TARGET = 40;

type State = { z: number; checked: boolean };
const INITIAL: State = { z: 16, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.z === "number" && s.z >= 8 && s.z <= 48 && s.z % 4 === 0;
  return { z: ok ? (s.z as number) : 16, checked: s.checked === true };
};

export const drivenSpeed = (z: number) => (N1 * Z1) / z;

export function checkGear(z: number) {
  if (z === 36) return { ok: true, message: "Conseguido: n2 = 120 · 12 ÷ 36 = 40 rpm. La rueda grande gira tres veces más despacio y en sentido contrario." };
  const n = drivenSpeed(z);
  if (n > TARGET) return { ok: false, message: `Con ${z} dientes, n2 = 120 · 12 ÷ ${z} ${plainRelation(n, 1)} rpm: demasiado rápido. Hace falta una rueda con más dientes.` };
  return { ok: false, message: `Con ${z} dientes, n2 = 120 · 12 ÷ ${z} ${plainRelation(n, 1)} rpm: demasiado despacio. Hace falta una rueda con menos dientes.` };
}

/** Dibujo del reto. */
const M = 3;
const AX = 110;
const CY = 140;

export default function L35Engranajes() {
  const [state, setState] = useNotebookState("tec1-35", INITIAL, validate);
  const result = state.checked ? checkGear(state.z) : null;
  const solved = result?.ok === true;
  const n2 = drivenSpeed(state.z);
  const bx = AX + ((Z1 + state.z) * M) / 2;
  const rb = (state.z * M) / 2;

  const pages: NotebookPage[] = [
    {
      title: "Dos ruedas que se empujan",
      beats: 2,
      tutor: {
        say: ["Los dientes de una rueda empujan a los de la otra: no patinan."],
        doubts: [{ id: "correa", label: "¿Y con una correa?", message: "Con correa o cadena las dos ruedas giran en el mismo sentido; engranadas directamente, en sentidos contrarios." }],
      },
    },
    {
      title: "Dientes y velocidad",
      beats: 2,
      tutor: {
        say: ["Por el punto de contacto pasan los mismos dientes por segundo en las dos ruedas."],
        doubts: [{ id: "rpm", label: "¿Qué es rpm?", message: "Revoluciones por minuto: vueltas completas que da la rueda en un minuto." }],
      },
    },
    {
      title: "Ajusta el tambor",
      done: solved,
      tutor: {
        say: ["Cambia los dientes de la rueda del tambor."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "El tambor debe ir a la tercera parte de 120 rpm. ¿Cuántos dientes tiene que tener respecto a los 12 del piñón?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-35" title="Engranajes y transmisión del giro" level="Tecnología · 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · diente contra diente">Dos ruedas que se empujan</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un engranaje son dos ruedas dentadas en contacto. La que recibe el motor es la conductora; la otra, la conducida.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Engranadas directamente, giran en sentidos contrarios. Con una cadena entre ellas, como en la bicicleta, giran en el mismo sentido.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Rueda conductora y rueda conducida girando en sentidos contrarios">
                    <Gear cx={150} cy={150} z={16} color={C.curve} />
                    <Gear cx={150 + 32 + 48} cy={150} z={24} color={C.secant} phase={0.13} />
                    <text x={150} y={240} textAnchor="middle" fontSize={12} fill={C.curve}>
                      conductora
                    </text>
                    <text x={230} y={240} textAnchor="start" fontSize={12} fill={C.secant}>
                      conducida
                    </text>
                    {beat >= 1 && <Spin cx={150} cy={150} r={46} cw color={C.curve} />}
                    {beat >= 1 && <Spin cx={230} cy={150} r={62} cw={false} color={C.secant} below />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · n1 · z1 = n2 · z2">Dientes y velocidad</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En cada vuelta, una rueda de z dientes hace pasar z dientes por el contacto. Como las dos comparten ese contacto:</p>
                    <Formula tex="n_1 \cdot z_1 = n_2 \cdot z_2" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si el piñón de 10 dientes va a 90 rpm y la rueda tiene 30 dientes: n2 = 90 · 10 ÷ 30 = 30 rpm.</p>
                    <Note tone="blue">Rueda grande, giro lento; rueda pequeña, giro rápido.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Piñón de 10 dientes y rueda de 30 dientes">
                    <Gear cx={120} cy={160} z={10} color={C.curve} />
                    <Gear cx={120 + 20 + 60} cy={160} z={30} color={C.tangent} phase={0.1} />
                    <text x={120} y={110} textAnchor="middle" fontSize={12} fill={C.curve}>
                      10 dientes
                    </text>
                    <text x={200} y={252} textAnchor="middle" fontSize={12} fill={C.tangent}>
                      30 dientes
                    </text>
                    {beat >= 1 && (
                      <text x={120} y={96} textAnchor="middle" fontSize={12} fill={C.curve}>
                        90 rpm
                      </text>
                    )}
                    {beat >= 1 && (
                      <text x={200} y={268} textAnchor="middle" fontSize={12} fill={C.tangent}>
                        30 rpm
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Ajusta el tambor</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un motor mueve un piñón de 12 dientes a 120 rpm. El tambor de una hormigonera tiene que girar a 40 rpm. Elige cuántos dientes lleva la rueda del tambor.</p>
                <p className="nb-caption">Arrastra el punto de la escala.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: dientes de la rueda conducida">
                  <Gear cx={AX} cy={CY} z={Z1} m={M} color={C.curve} />
                  <Gear cx={bx} cy={CY} z={state.z} m={M} color={solved ? C.tangent : C.secant} phase={state.z % 8 === 0 ? Math.PI / state.z : 0} />
                  <text x={AX} y={CY - 34} textAnchor="middle" fontSize={12} fill={C.curve}>
                    120 rpm
                  </text>
                  <text x={bx} y={CY + rb + 22} textAnchor="middle" fontSize={12} fill={solved ? C.tangent : C.secant}>
                    {`${num(state.z)} dientes · n2 ${plainRelation(n2, 1)} rpm`}
                  </text>
                  <Scale x0={140} y={292} width={240} min={8} max={48} step={4} value={state.z} label="dientes" unit="" color={C.point} onChange={(v) => setState((s) => (s.z === v ? s : { z: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { BoxRow, electronsIn, type BoxState } from "./cajas";

/** Química 2.º Bachillerato · 1 Estructura atómica · 3. Principios de Pauli, Hund y Aufbau. */

/** Reto: oxígeno, 1s² 2s² 2p⁴. En el 2p, un orbital con el par y dos con un electrón cada uno, con el mismo espín. */
export const TARGET_E = 4;

type State = { p: BoxState[]; checked: boolean };
const INITIAL: State = { p: [0, 0, 0], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.p) && s.p.length === 3 && s.p.every((b) => b === 0 || b === 1 || b === 2 || b === 3);
  return { p: ok ? (s.p as BoxState[]) : INITIAL.p, checked: s.checked === true };
};

export const total = (p: BoxState[]) => p.reduce<number>((a, b) => a + electronsIn(b), 0);

export function checkOxygen(p: BoxState[]) {
  const n = total(p);
  if (n !== TARGET_E) return { ok: false, message: `Hay ${n} electrones en el 2p. El oxígeno (Z = 8) tiene 8: 2 en el 1s, 2 en el 2s y 4 en el 2p.` };
  const pairs = p.filter((b) => b === 3).length;
  if (pairs > 1) return { ok: false, message: "Regla de Hund: los electrones ocupan primero cada orbital por separado y solo después se emparejan. Con 4 electrones queda un solo par." };
  const singles = p.filter((b) => b === 1 || b === 2);
  if (singles.length === 2 && singles[0] !== singles[1]) return { ok: false, message: "Los electrones desapareados deben tener el mismo espín (los dos ↑ o los dos ↓): así la multiplicidad es máxima." };
  return { ok: true, message: "Conseguido: 2p⁴ con un par y dos electrones desapareados paralelos. El oxígeno tiene 2 electrones desapareados: es paramagnético, y el O₂ líquido se queda pegado a un imán." };
}

const cycle = (b: BoxState): BoxState => ((b + 1) % 4) as BoxState;

export default function L03PauliHund() {
  const [state, setState] = useNotebookState("qui2b-03", INITIAL, validate);
  const result = state.checked ? checkOxygen(state.p) : null;
  const solved = result?.ok === true;
  const color = solved ? C.tangent : C.point;

  const pages: NotebookPage[] = [
    {
      title: "Pauli y el orden de llenado",
      beats: 3,
      tutor: {
        say: ["Los electrones ocupan los orbitales de menor energía, con una condición: dos electrones nunca pueden ser idénticos."],
        doubts: [{ id: "n+l", label: "¿Por qué el 4s va antes que el 3d?", message: "Porque tiene menor energía: se ordenan por n + l (4 + 0 = 4 frente a 3 + 2 = 5). Con el mismo n + l, va antes el de menor n." }],
      },
    },
    {
      title: "La regla de Hund",
      beats: 3,
      tutor: {
        say: ["Cuando hay varios orbitales de la misma energía, los electrones se reparten antes de emparejarse."],
        doubts: [{ id: "por-que", label: "¿Por qué prefieren estar separados?", message: "Dos electrones en el mismo orbital se repelen más. En orbitales distintos y con el mismo espín, la energía total es menor." }],
      },
    },
    {
      title: "Los electrones del oxígeno",
      done: solved,
      tutor: {
        say: ["Coloca los cuatro electrones 2p del oxígeno en sus cajas, cumpliendo Pauli y Hund."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Pon primero un electrón en cada caja, todos con el mismo espín, y empareja después el que sobra." }],
      },
    },
  ];

  return (
    <Notebook lessonId="qui2b-03" title="Principios de Pauli, Hund y Aufbau" level="Química; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explorar; exclusión y Aufbau">Pauli y el orden de llenado</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Principio de exclusión de Pauli</strong>: en un átomo no puede haber dos electrones con los cuatro números cuánticos iguales. Un orbital admite dos, con espines opuestos.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Aufbau</strong>: se llenan primero los subniveles de menor energía, ordenados por n + l.</p>
                    <Formula tex="1s\ 2s\ 2p\ 3s\ 3p\ 4s\ 3d\ 4p\ 5s \ldots" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Por eso el potasio (Z = 19) acaba en 4s¹ y no en 3d¹.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un orbital con dos electrones de espín opuesto y la escalera de llenado">
                    <BoxRow x={120} y={80} boxes={[3]} label="" color={C.secant} />
                    <text x={120} y={124} textAnchor="middle" fontSize={11} fill={C.ink}>{hsub("mₛ = +½ y −½")}</text>
                    {beat >= 1 && (
                      <g>
                        <path d="M280,284 V60" stroke={C.muted} strokeWidth={1.4} markerEnd="url(#q2b-up)" />
                        <defs>
                          <marker id="q2b-up" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                            <path d="M0,0 L10,5 L0,10 z" fill={C.muted} />
                          </marker>
                        </defs>
                        <text x={272} y={70} textAnchor="end" fontSize={11} fill={C.muted}>energía</text>
                        {["1s", "2s", "2p", "3s", "3p", "4s", "3d"].map((sh, i) => (
                          <g key={sh}>
                            <line x1={310} y1={270 - i * 32} x2={390} y2={270 - i * 32} stroke={C.point} strokeWidth={2.4} />
                            <text x={400} y={275 - i * 32} fontSize={13} fill={C.ink}>{sh}</text>
                          </g>
                        ))}
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explorar; máxima multiplicidad">La regla de Hund</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En orbitales de igual energía, los electrones ocupan el mayor número posible de orbitales, con espines paralelos.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El nitrógeno (2p³) tiene tres electrones desapareados, no un par y uno suelto.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Los átomos con electrones desapareados son <strong>paramagnéticos</strong> (un imán los atrae); si todos están emparejados, <strong>diamagnéticos</strong>.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Nitrógeno 2p3: tres electrones desapareados frente a un reparto incorrecto">
                    <BoxRow x={240} y={90} boxes={[1, 1, 1]} label="2p" color={C.tangent} />
                    <text x={240} y={136} textAnchor="middle" fontSize={12} fill={C.tangent}>bien: 3 desapareados</text>
                    {beat >= 1 && (
                      <g>
                        <BoxRow x={240} y={200} boxes={[3, 1, 0]} label="2p" color={C.curve} />
                        <text x={240} y={246} textAnchor="middle" fontSize={12} fill={C.curve}>mal: se empareja sin necesidad</text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Los electrones del oxígeno</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El oxígeno tiene ocho electrones. El 1s y el 2s ya están llenos. Coloca los cuatro que faltan en las cajas del 2p.</p>
                <p className="nb-caption">Pulsa una caja para pasar de vacía a ↑, a ↓ y a ↑↓.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: diagrama de orbitales del oxígeno">
                  <BoxRow x={110} y={250} boxes={[3]} label="1s" color={C.muted} />
                  <BoxRow x={110} y={170} boxes={[3]} label="2s" color={C.muted} />
                  <BoxRow
                    x={300}
                    y={110}
                    boxes={state.p}
                    label="2p"
                    color={color}
                    w={48}
                    onBox={(i) => setState((s) => ({ p: s.p.map((b, k) => (k === i ? cycle(b) : b)) as BoxState[], checked: false }))}
                  />
                  <text x={300} y={160} textAnchor="middle" fontSize={13} fill={color}>{`2p: ${total(state.p)} electrones`}</text>
                  <path d="M40,280 V70 m-5,8 l5,-8 l5,8" fill="none" stroke={C.muted} strokeWidth={1.4} />
                  <text x={48} y={76} fontSize={11} fill={C.muted}>energía</text>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

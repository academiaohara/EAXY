"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";

/** Química 2.º Bachillerato · 1 Estructura atómica · 2. Números cuánticos y orbitales atómicos. */

/** Reto: el orbital de la ficha tiene forma de dos lóbulos (l = 1) y dos nodos radiales (n − l − 1 = 2) → 4p. */
export const TARGET = { n: 4, l: 1 } as const;
export const LETTERS = ["s", "p", "d", "f"];

type State = { n: number; l: number; checked: boolean };
const INITIAL: State = { n: 1, l: 0, checked: false };
const intIn = (x: unknown, min: number, max: number) => typeof x === "number" && Number.isInteger(x) && x >= min && x <= max;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { n: intIn(s.n, 1, 5) ? (s.n as number) : 1, l: intIn(s.l, 0, 3) ? (s.l as number) : 0, checked: s.checked === true };
};

export const radialNodes = (n: number, l: number) => n - l - 1;
export const valid = (n: number, l: number) => l < n;
export const orbitalName = (n: number, l: number) => `${n}${LETTERS[l]}`;

export function checkOrbital(n: number, l: number) {
  if (!valid(n, l)) return { ok: false, message: `Con n = ${n}, l solo puede valer de 0 a ${n - 1}: ese orbital no existe.` };
  if (n === TARGET.n && l === TARGET.l)
    return { ok: true, message: "Conseguido: l = 1 da la forma de dos lóbulos (orbital p) y n − l − 1 = 2 nodos radiales pide n = 4. Es un orbital 4p: hay tres, con mₗ = −1, 0 y +1." };
  const shapeOk = l === TARGET.l;
  const nodes = radialNodes(n, l);
  return {
    ok: false,
    message: `${orbitalName(n, l)}: ${shapeOk ? "la forma ya es la buena" : `la forma no coincide (l = ${l} es un orbital ${LETTERS[l]})`}, y tiene ${nodes} nodo${nodes === 1 ? "" : "s"} radial${nodes === 1 ? "" : "es"}; la ficha tiene 2.`,
  };
}

/** Lóbulos de un orbital de número cuántico l, centrado en (x, y) y de tamaño r. */
function Lobes({ x, y, l, r, color }: { x: number; y: number; l: number; r: number; color: string }) {
  if (l === 0) return <circle cx={x} cy={y} r={r * 0.8} fill={`${color}33`} stroke={color} strokeWidth={2} />;
  const count = l === 1 ? 2 : l === 2 ? 4 : 6;
  const offset = l === 2 ? 45 : 90;
  return (
    <g>
      {Array.from({ length: count }, (_, i) => {
        const a = offset + (360 / count) * i;
        const rad = (a * Math.PI) / 180;
        const len = r * 0.5;
        return (
          <ellipse
            key={i}
            cx={x + len * Math.cos(rad)}
            cy={y - len * Math.sin(rad)}
            rx={len * (l === 3 ? 0.38 : 0.5)}
            ry={len * 0.98}
            transform={`rotate(${90 - a} ${x + len * Math.cos(rad)} ${y - len * Math.sin(rad)})`}
            fill={i % 2 ? `${color}55` : `${color}22`}
            stroke={color}
            strokeWidth={2}
          />
        );
      })}
    </g>
  );
}

/** Orbital con sus nodos radiales (círculos discontinuos) y su nombre. */
function Orbital({ x, y, n, l, r, color }: { x: number; y: number; n: number; l: number; r: number; color: string }) {
  const nodes = Math.max(0, radialNodes(n, l));
  return (
    <g>
      <Lobes x={x} y={y} l={l} r={r} color={color} />
      {Array.from({ length: nodes }, (_, k) => (
        <circle key={k} cx={x} cy={y} r={(r * 0.8 * (k + 1)) / (nodes + 1.4)} fill="none" stroke={C.ink} strokeDasharray="3 3" />
      ))}
      <circle cx={x} cy={y} r={3} fill={C.ink} />
    </g>
  );
}

export default function L02Orbitales() {
  const [state, setState] = useNotebookState("qui2b-02", INITIAL, validate);
  const result = state.checked ? checkOrbital(state.n, state.l) : null;
  const solved = result?.ok === true;
  const ok = valid(state.n, state.l);
  const color = solved ? C.tangent : ok ? C.point : C.curve;

  const pages: NotebookPage[] = [
    {
      title: "Cuatro números cuánticos",
      beats: 3,
      tutor: {
        say: ["En el modelo mecanocuántico, cada electrón queda descrito por cuatro números cuánticos."],
        doubts: [{ id: "spin", label: "¿El espín es que el electrón gira?", message: "No literalmente. Es una propiedad intrínseca, como la carga, que solo puede valer +1/2 o −1/2. La imagen de un giro solo ayuda a recordarlo." }],
      },
    },
    {
      title: "Forma y nodos",
      beats: 3,
      tutor: {
        say: ["l decide la forma del orbital; n, su tamaño y cuántas capas tiene por dentro."],
        doubts: [{ id: "nodo", label: "¿Qué es un nodo radial?", message: "Una esfera alrededor del núcleo donde la probabilidad de encontrar al electrón es cero. Un orbital tiene n − l − 1." }],
      },
    },
    {
      title: "El orbital de la ficha",
      done: solved,
      tutor: {
        say: ["Ajusta n y l hasta que tu orbital sea igual que el de la ficha: misma forma y mismos nodos radiales."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Primero la forma, con l. Después sube n hasta que salgan dos círculos discontinuos: n − l − 1 = 2." }],
      },
    },
  ];

  return (
    <Notebook lessonId="qui2b-02" title="Números cuánticos y orbitales atómicos" level="Química; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explorar; n, l, mₗ y mₛ">Cuatro números cuánticos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>n</strong> (1, 2, 3…): nivel de energía y tamaño. <strong>l</strong> (0 … n − 1): forma del orbital (s, p, d, f).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>mₗ</strong> (−l … +l): orientación; hay 2l + 1 orbitales de cada tipo. <strong>mₛ</strong> (±1/2): espín del electrón.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Cada nivel admite 2n² electrones:</p>
                    <Formula tex="n = 3:\ 1 + 3 + 5 = 9\ \text{orbitales} \to 18\ e^-" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Orbitales s, p y d">
                    <Orbital x={90} y={150} n={1} l={0} r={70} color={C.secant} />
                    <text x={90} y={260} textAnchor="middle" fontSize={13} fill={C.ink}>s (l = 0)</text>
                    <Orbital x={240} y={140} n={2} l={1} r={90} color={C.point} />
                    <text x={240} y={260} textAnchor="middle" fontSize={13} fill={C.ink}>p (l = 1)</text>
                    {beat >= 1 && (
                      <g>
                        <Orbital x={390} y={140} n={3} l={2} r={90} color={C.curve} />
                        <text x={390} y={260} textAnchor="middle" fontSize={13} fill={C.ink}>d (l = 2)</text>
                        <text x={390} y={282} textAnchor="middle" fontSize={11} fill={C.muted}>5 orientaciones</text>
                        <text x={240} y={282} textAnchor="middle" fontSize={11} fill={C.muted}>3 orientaciones</text>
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
              <PageHeading eyebrow="Comparar; 1s, 2s y 3s">Forma y nodos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Todos los orbitales s son esféricos, pero al subir n crecen y ganan nodos radiales.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\text{nodos radiales} = n - l - 1" />
                    <p>El 3s tiene 2; el 3p, 1; el 3d, ninguno.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Los nodos explican por qué un electrón 3s penetra más cerca del núcleo que uno 3d y tiene menos energía.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Orbitales 1s, 2s y 3s con sus nodos radiales">
                    {[1, 2, 3].map((n, i) => (
                      <g key={n}>
                        <Orbital x={90 + i * 150} y={150} n={n} l={0} r={40 + n * 18} color={C.secant} />
                        <text x={90 + i * 150} y={270} textAnchor="middle" fontSize={13} fill={C.ink}>{`${n}s: ${n - 1} nodo${n === 2 ? "" : "s"}`}</text>
                      </g>
                    ))}
                    {beat >= 1 && <text x={240} y={300} textAnchor="middle" fontSize={12} fill={C.ink}>nodos radiales = n − l − 1</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">El orbital de la ficha</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">La ficha muestra un orbital: su forma y sus nodos radiales (círculos discontinuos). Ajusta n y l hasta que el tuyo sea igual.</p>
                <p className="nb-caption">Arrastra los puntos de las escalas de n y de l.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: números cuánticos del orbital de la ficha">
                  <rect x={330} y={16} width={140} height={168} rx={8} fill="#fffef7" stroke={C.muted} />
                  <text x={400} y={34} textAnchor="middle" fontSize={11} fill={C.muted}>ficha</text>
                  <Orbital x={400} y={108} n={TARGET.n} l={TARGET.l} r={66} color={C.muted} />
                  {ok ? (
                    <Orbital x={160} y={130} n={state.n} l={state.l} r={110} color={color} />
                  ) : (
                    <text x={160} y={134} textAnchor="middle" fontSize={13} fill={C.curve}>{`l ≤ n − 1: con n = ${state.n} no hay l = ${state.l}`}</text>
                  )}
                  <text x={160} y={256} textAnchor="middle" fontSize={14} fill={color}>{ok ? `${orbitalName(state.n, state.l)}; ${radialNodes(state.n, state.l)} nodos radiales` : "no existe"}</text>
                  <Scale x0={200} y={276} width={140} min={1} max={5} step={1} value={state.n} label="n" unit="" color={C.point} onChange={(v) => setState((s) => (s.n === v ? s : { ...s, n: v, checked: false }))} />
                  <Scale x0={200} y={306} width={140} min={0} max={3} step={1} value={state.l} label="l" unit="" color={C.secant} onChange={(v) => setState((s) => (s.l === v ? s : { ...s, l: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

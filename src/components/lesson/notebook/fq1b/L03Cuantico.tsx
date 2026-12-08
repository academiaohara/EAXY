"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Wave } from "../fq2/luz";

/** Física y Química 1.º Bachillerato · 01 Estructura atómica · 3. Modelo mecanocuántico y números cuánticos. */

/** Reto: números cuánticos (n, l, m_l) del orbital 3d con el m_l más bajo → (3, 2, −2). */
export const TARGET = { n: 3, l: 2, m: -2 } as const;
export const LETTERS = ["s", "p", "d", "f"];

type State = { n: number; l: number; m: number; checked: boolean };
const INITIAL: State = { n: 1, l: 0, m: 0, checked: false };
const isInt = (v: unknown, lo: number, hi: number) => typeof v === "number" && Number.isInteger(v) && v >= lo && v <= hi;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  if (!isInt(s.n, 1, 4) || !isInt(s.l, 0, 3) || !isInt(s.m, -3, 3)) return INITIAL;
  return { n: s.n as number, l: s.l as number, m: s.m as number, checked: s.checked === true };
};

/** Motivo por el que (n, l, m_l) no existe, o null si es un orbital válido. */
export function invalidReason(n: number, l: number, m: number) {
  if (l >= n) return `l va de 0 a n − 1: con n = ${n}, l no puede valer ${l}.`;
  if (Math.abs(m) > l) return `m_l va de −l a +l: con l = ${l}, m_l no puede valer ${num(m)}.`;
  return null;
}
/** Orbitales de un subnivel: 2l + 1. */
export const orbitalsIn = (l: number) => 2 * l + 1;
/** Electrones que caben en la capa n: 2n². */
export const shellCapacity = (n: number) => 2 * n ** 2;

export function checkOrbital(n: number, l: number, m: number) {
  const bad = invalidReason(n, l, m);
  if (bad) return { ok: false, message: `Ese orbital no existe. ${bad}` };
  if (n !== TARGET.n || l !== TARGET.l) return { ok: false, message: `(${n}, ${l}, ${num(m)}) es un orbital ${n}${LETTERS[l]}. Buscas uno del subnivel 3d.` };
  if (m !== TARGET.m) return { ok: false, message: `Es un orbital 3d, pero m_l = ${num(m)} no es el más bajo: con l = 2, m_l va de −2 a +2.` };
  return { ok: true, message: "Conseguido: (3, 2, −2). El subnivel 3d tiene 2 · 2 + 1 = 5 orbitales, de m_l = −2 a m_l = +2." };
}

/** Dibujo esquemático de un orbital: esfera (s) o 2l lóbulos girados según m_l. */
function Orbital({ cx, cy, l, m, color, size = 1 }: { cx: number; cy: number; l: number; m: number; color: string; size?: number }) {
  if (l === 0) return <circle cx={cx} cy={cy} r={46 * size} fill={`${color}33`} stroke={color} />;
  return (
    <g>
      {Array.from({ length: 2 * l }, (_, k) => {
        const a = (k * 180) / l + m * 12;
        return <ellipse key={k} cx={cx + 40 * size} cy={cy} rx={36 * size} ry={14 * size} fill={`${color}33`} stroke={color} transform={`rotate(${a} ${cx} ${cy})`} />;
      })}
      <circle cx={cx} cy={cy} r={3} fill={C.ink} />
    </g>
  );
}

export default function L03Cuantico() {
  const [state, setState] = useNotebookState("fq1b-03", INITIAL, validate);
  const result = state.checked ? checkOrbital(state.n, state.l, state.m) : null;
  const solved = result?.ok === true;
  const bad = invalidReason(state.n, state.l, state.m);
  const set = (key: "n" | "l" | "m") => (v: number) => setState((s) => (s[key] === v ? s : { ...s, [key]: v, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Dualidad onda-corpúsculo",
      beats: 2,
      tutor: {
        say: ["El electrón se comporta también como una onda, y eso obliga a cambiar la idea de órbita."],
        doubts: [{ id: "balon", label: "¿Un balón también tiene onda?", message: "Sí, pero con su masa la longitud de onda es del orden de 10⁻³⁴ m: imposible de notar." }],
      },
    },
    {
      title: "Orbitales y números cuánticos",
      beats: 3,
      tutor: {
        say: ["Un orbital es la zona donde es probable encontrar al electrón. Lo describen tres números cuánticos; el espín es un cuarto."],
        doubts: [{ id: "pauli", label: "¿Por qué solo dos electrones por orbital?", message: "Principio de exclusión de Pauli: dos electrones de un átomo no pueden tener los cuatro números cuánticos iguales. En un orbital solo cambia m_s." }],
      },
    },
    {
      title: "Elige el orbital 3d",
      done: solved,
      tutor: {
        say: ["Ajusta n, l y m_l hasta describir el orbital del subnivel 3d con el m_l más bajo."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "En «3d», el 3 es n y la d corresponde a l = 2. Después, m_l va de −l a +l." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq1b-03" title="Modelo mecanocuántico y números cuánticos" level="Física y Química · 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · De Broglie y Heisenberg">Dualidad onda-corpúsculo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>De Broglie (1924): toda partícula en movimiento lleva asociada una onda.</p>
                    <Formula tex="\lambda = \dfrac{h}{m\,v}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Heisenberg (1927): no se pueden conocer a la vez con precisión la posición y la velocidad del electrón. Ya no hay trayectorias, sino probabilidades.</p>
                    <Note tone="blue">Δx · Δp ≥ h / 4π</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Electrón con su onda y nube de probabilidad">
                    {beat === 0 && (
                      <g>
                        <Wave x0={80} x1={360} y={160} lambda={70} amp={30} color={C.curve} />
                        <circle cx={380} cy={160} r={10} fill={C.curve} />
                        <text x={380} y={190} textAnchor="middle" fontSize={12} fill={C.muted}>
                          e⁻
                        </text>
                      </g>
                    )}
                    {beat >= 1 && (
                      <g>
                        {[90, 66, 44, 24].map((r, i) => (
                          <circle key={r} cx={240} cy={160} r={r} fill={C.curve} fillOpacity={0.1 + i * 0.08} />
                        ))}
                        <circle cx={240} cy={160} r={5} fill={C.derivative} />
                        <circle cx={240} cy={160} r={120} fill="none" stroke={C.muted} strokeDasharray="5 5" />
                        <line x1={330} x2={370} y1={60} y2={100} stroke={C.derivative} strokeWidth={2} />
                        <line x1={370} x2={330} y1={60} y2={100} stroke={C.derivative} strokeWidth={2} />
                        <text x={380} y={56} fontSize={12} fill={C.muted}>
                          órbita
                        </text>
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
              <PageHeading eyebrow="Explicar · n, l, m_l, m_s">Orbitales y números cuánticos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>n</strong> = 1, 2, 3…: nivel de energía y tamaño. <strong>l</strong> = 0 … n − 1: forma (s, p, d, f).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>m_l</strong> = −l … +l: orientación. Un subnivel tiene 2l + 1 orbitales: s, 1; p, 3; d, 5.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p><strong>m_s</strong> = +½ o −½: espín. Cada orbital admite 2 electrones, y la capa n, 2n².</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Formas de los orbitales s, p y d">
                    <Orbital cx={100} cy={150} l={0} m={0} color={C.curve} size={0.8} />
                    <text x={100} y={250} textAnchor="middle" fontSize={14} fill={C.ink}>
                      s · l = 0
                    </text>
                    {beat >= 1 && <Orbital cx={240} cy={150} l={1} m={0} color={C.secant} size={0.8} />}
                    {beat >= 1 && (
                      <text x={240} y={250} textAnchor="middle" fontSize={14} fill={C.ink}>
                        p · l = 1
                      </text>
                    )}
                    {beat >= 1 && <Orbital cx={380} cy={150} l={2} m={0} color={C.derivative} size={0.8} />}
                    {beat >= 1 && (
                      <text x={380} y={250} textAnchor="middle" fontSize={14} fill={C.ink}>
                        d · l = 2
                      </text>
                    )}
                    {beat >= 2 && (
                      <text x={240} y={295} textAnchor="middle" fontSize={13} fill={C.muted}>
                        n = 3: 9 orbitales, 18 electrones
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Elige el orbital 3d</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Da los números cuánticos (n, l, m_l) del orbital del subnivel 3d que tiene el m_l más bajo.</p>
                <p className="nb-caption">Arrastra los puntos de las tres escalas: el orbital cambia de forma y de orientación.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: números cuánticos de un orbital">
                  {bad ? (
                    <g>
                      <line x1={200} x2={280} y1={70} y2={150} stroke={C.derivative} strokeWidth={3} />
                      <line x1={280} x2={200} y1={70} y2={150} stroke={C.derivative} strokeWidth={3} />
                      <text x={240} y={196} textAnchor="middle" fontSize={15} fill={C.derivative}>
                        no existe
                      </text>
                    </g>
                  ) : (
                    <g>
                      <Orbital cx={240} cy={110} l={state.l} m={state.m} color={solved ? C.tangent : C.curve} />
                      <text x={240} y={204} textAnchor="middle" fontSize={18} fill={solved ? C.tangent : C.ink}>
                        {`${state.n}${LETTERS[state.l]}`}
                      </text>
                    </g>
                  )}
                  <Scale x0={150} y={236} width={180} min={1} max={4} step={1} value={state.n} label="n" unit="" color={C.point} onChange={set("n")} />
                  <Scale x0={150} y={266} width={180} min={0} max={3} step={1} value={state.l} label="l" unit="" color={C.secant} onChange={set("l")} />
                  <Scale x0={150} y={296} width={180} min={-3} max={3} step={1} value={state.m} label="m_l" unit="" color={C.derivative} onChange={set("m")} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

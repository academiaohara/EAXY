"use client";

import type { KeyboardEvent } from "react";
import { Control } from "../fq4/laboratorio";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { Wave } from "../fq2/luz";
import { BalonSketch, NubeOrbitalSketch } from "./tema1-sketches";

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
  if (n !== TARGET.n || l !== TARGET.l)
    return { ok: false, message: `(${n}, ${l}, ${num(m)}) es un orbital ${n}${LETTERS[l]}. Buscas uno del subnivel 3d.` };
  if (m !== TARGET.m) return { ok: false, message: `Es un orbital 3d, pero m_l = ${num(m)} no es el más bajo: con l = 2, m_l va de −2 a +2.` };
  return { ok: true, message: "Conseguido: (3, 2, −2). El subnivel 3d tiene 2 · 2 + 1 = 5 orbitales, de m_l = −2 a m_l = +2." };
}

/** Perfil polar normalizado de |Y_l^m|² en un plano que contiene el eje z.
 * El signo de m cambia la fase, no la densidad. Se omite la parte radial.
 */
function Orbital({ cx, cy, l, m, color, size = 1 }: { cx: number; cy: number; l: number; m: number; color: string; size?: number }) {
  const points = Array.from({ length: 180 }, (_, i) => {
    const angle = (i * Math.PI) / 90;
    const z = Math.cos(angle),
      x = Math.sin(angle);
    const amplitude = [[1], [z, x], [3 * z * z - 1, x * z, x * x], [z * (5 * z * z - 3), x * (5 * z * z - 1), x * x * z, x ** 3]][l][Math.abs(m)];
    return { x, z, density: amplitude ** 2 };
  });
  const peak = Math.max(...points.map((p) => p.density));
  const radius = (l === 0 ? 49 : 72) * size;
  const outline = points
    .map(({ x, z, density }) => {
      const r = (radius * density) / peak;
      return `${(r * x).toFixed(2)},${(-r * z).toFixed(2)}`;
    })
    .join(" ");
  return (
    <g transform={`translate(${cx} ${cy})`}>
      {[1, 0.76, 0.5].map((scale) => (
        <polygon
          key={scale}
          points={outline}
          transform={`scale(${scale})`}
          stroke={color}
          strokeWidth={scale === 1 ? 1.6 : 0.6}
          fill={color}
          fillOpacity=".18"
        />
      ))}
      <circle r="3" fill={C.ink} />
    </g>
  );
}

export default function L03Cuantico() {
  const [state, setState] = useNotebookState("fq1b-03", INITIAL, validate);
  const result = state.checked ? checkOrbital(state.n, state.l, state.m) : null;
  const solved = result?.ok === true;
  const bad = invalidReason(state.n, state.l, state.m);
  const lValid = state.l < state.n;
  const mValid = Math.abs(state.m) <= state.l;
  const set = (key: "n" | "l" | "m") => (v: number) => setState((s) => (s[key] === v ? s : { ...s, [key]: v, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Dualidad onda-corpúsculo",
      beats: 2,
      tutor: {
        say: ["El electrón se comporta también como una onda, y eso obliga a cambiar la idea de órbita."],
        doubts: [
          {
            id: "balon",
            label: "¿Un balón también tiene onda?",
            message: "Sí, pero con su masa la longitud de onda es del orden de 10⁻³⁴ m: imposible de notar.",
          },
        ],
      },
    },
    {
      title: "Orbitales y números cuánticos",
      beats: 3,
      tutor: {
        say: ["Un orbital es la zona donde es probable encontrar al electrón. Lo describen tres números cuánticos; el espín es un cuarto."],
        doubts: [
          {
            id: "pauli",
            label: "¿Por qué solo dos electrones por orbital?",
            message:
              "Principio de exclusión de Pauli: dos electrones de un átomo no pueden tener los cuatro números cuánticos iguales. En un orbital solo cambia m_s.",
          },
        ],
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

  const mChoices = Array.from({ length: orbitalsIn(state.l) }, (_, i) => -state.l + i);

  return (
    <Notebook
      lessonId="fq1b-03"
      title="Modelo mecanocuántico y números cuánticos"
      level="Física y Química; 1.º Bachillerato"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; De Broglie y Heisenberg">Dualidad onda-corpúsculo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>De Broglie (1924): toda partícula en movimiento lleva asociada una onda.</p>
                    <Formula tex="\lambda = \dfrac{h}{m\,v}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Heisenberg (1927): no se pueden conocer a la vez con precisión la posición y la velocidad del electrón. Ya no hay trayectorias,
                      sino probabilidades.
                    </p>
                    <Note tone="blue">Δx · Δp ≥ h / 4π</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Electrón con su onda y nube de probabilidad">
                    <rect x={18} y={14} width={444} height={292} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                    {beat === 0 && (
                      <g>
                        <rect x={34} y={26} width={218} height={24} rx={12} fill="#fffef7" stroke="#d9d0be" />
                        <text x={143} y={42} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                          Onda de materia (De Broglie)
                        </text>
                        <rect x={44} y={64} width={392} height={116} rx={10} fill="#fffef7" stroke="#d9d0be" />
                        <Wave x0={70} x1={356} y={122} lambda={70} amp={28} color={C.curve} />
                        <circle cx={380} cy={122} r={11} fill={C.curve} stroke="#fffef7" strokeWidth={1.5} />
                        <text x={380} y={154} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.muted}>
                          {hsub("e⁻ (onda apreciable)")}
                        </text>

                        <rect x={44} y={196} width={392} height={92} rx={10} fill="#fffef7" stroke="#d9d0be" />
                        <BalonSketch x={96} y={242} w={58} />
                        <text x={146} y={232} fontSize={12.5} fontWeight={600} fill={C.ink}>
                          ¿Y un balón en movimiento?
                        </text>
                        <text x={146} y={254} fontSize={11.5} fill={C.muted}>
                          {hsub("Su masa es enorme y λ ≈ 10⁻³⁴ m: no se percibe.")}
                        </text>
                      </g>
                    )}
                    {beat >= 1 && (
                      <g>
                        <rect x={34} y={26} width={226} height={24} rx={12} fill="#fffef7" stroke="#d9d0be" />
                        <text x={147} y={42} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                          Nube de probabilidad (Heisenberg)
                        </text>
                        <line x1={126} x2={374} y1={164} y2={164} stroke="#d9d0be" strokeDasharray="4 4" />
                        <line x1={250} x2={250} y1={58} y2={270} stroke="#d9d0be" strokeDasharray="4 4" />
                        {[86, 64, 42, 22].map((r, i) => (
                          <circle key={r} cx={250} cy={164} r={r} fill={C.curve} fillOpacity={0.1 + i * 0.08} />
                        ))}
                        <circle cx={250} cy={164} r={5} fill={C.derivative} stroke="#fffef7" strokeWidth={1.5} />
                        <circle cx={250} cy={164} r={108} fill="none" stroke={C.muted} strokeDasharray="5 5" />
                        <line x1={328} x2={364} y1={72} y2={108} stroke={C.derivative} strokeWidth={2.4} />
                        <line x1={364} x2={328} y1={72} y2={108} stroke={C.derivative} strokeWidth={2.4} />
                        <rect x={368} y={64} width={78} height={22} rx={10} fill="#fffef7" stroke={C.derivative} />
                        <text x={407} y={79} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.derivative}>
                          sin órbita
                        </text>
                        <NubeOrbitalSketch x={86} y={244} w={60} />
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
              <PageHeading eyebrow="Explicar; n, l, m_l, m_s">Orbitales y números cuánticos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      <strong>n</strong> = 1, 2, 3…: nivel de energía y tamaño. <strong>l</strong> = 0 … n − 1: forma (s, p, d, f).
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>mₗ</strong> = −l … +l: orientación. Un subnivel tiene 2l + 1 orbitales: s, 1; p, 3; d, 5.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      <strong>mₛ</strong> = +½ o −½: espín. Cada orbital admite 2 electrones, y la capa n, 2n².
                    </p>
                  </Reveal>
                </div>
                <div>
                  <svg
                    className="nb-graph"
                    viewBox="0 0 480 320"
                    role="img"
                    aria-label="Perfiles de probabilidad angular de orbitales s, p y d con número magnético cero"
                  >
                    {[
                      { cx: 88, l: 0, color: C.curve, title: "s · l = 0", sub: "1 orbital", show: true },
                      { cx: 240, l: 1, color: C.secant, title: "p · l = 1", sub: "3 orbitales", show: beat >= 1 },
                      { cx: 392, l: 2, color: C.derivative, title: "d · l = 2", sub: "5 orbitales", show: beat >= 1 },
                    ].map((card) => (
                      <g key={card.l}>
                        <rect x={card.cx - 68} y={16} width={136} height={224} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.4} />
                        {card.show && (
                          <g>
                            <line x1={card.cx - 52} x2={card.cx + 52} y1={116} y2={116} stroke="#d9d0be" strokeDasharray="3 3" />
                            <line x1={card.cx} x2={card.cx} y1={62} y2={170} stroke="#d9d0be" strokeDasharray="3 3" />
                            <text x={card.cx} y="42" textAnchor="middle" fill={C.muted} fontSize="12">
                              mₗ = 0
                            </text>
                            <Orbital cx={card.cx} cy={116} l={card.l} m={0} color={card.color} size={0.76} />
                            <rect x={card.cx - 48} y={182} width={96} height={44} rx={8} fill="#fffef7" stroke="#d9d0be" />
                            <text x={card.cx} y={201} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.ink}>
                              {card.title}
                            </text>
                            <text x={card.cx} y={219} textAnchor="middle" fontSize={11} fill={C.muted}>
                              {card.sub}
                            </text>
                          </g>
                        )}
                      </g>
                    ))}
                    {beat >= 2 && (
                      <g>
                        <rect x={20} y={254} width={440} height={44} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.4} />
                        <text x={240} y={281} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink}>
                          {hsub("Capa n = 3 → 1 + 3 + 5 = 9 orbitales → máximo 2n² = 18 electrones")}
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Elige el orbital 3d</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Construye el orbital del subnivel 3d con el valor más bajo del número cuántico magnético.</p>
                <p className="nb-caption">
                  Elige la capa y el subnivel. Después pulsa uno de los valores magnéticos disponibles. El dibujo muestra la distribución angular de
                  probabilidad.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: números cuánticos de un orbital">
                  <rect x={14} y={12} width={214} height={198} rx={12} fill="#faf6ec" stroke={solved ? C.tangent : "#d9d0be"} strokeWidth={1.5} />
                  <rect x={26} y={22} width={104} height={22} rx={10} fill="#fffef7" stroke="#d9d0be" />
                  <text x={78} y={37} textAnchor="middle" fontSize={12} fontWeight={700} fill={bad ? C.curve : solved ? C.tangent : C.ink}>
                    {bad ? "no existe" : `Orbital ${state.n}${LETTERS[state.l]}`}
                  </text>

                  <line x1={38} x2={204} y1={122} y2={122} stroke="#d9d0be" strokeDasharray="3 3" />
                  <line x1={121} x2={121} y1={54} y2={192} stroke="#d9d0be" strokeDasharray="3 3" />
                  {bad ? (
                    <g>
                      <line x1={88} x2={154} y1={88} y2={156} stroke={C.derivative} strokeWidth={3} />
                      <line x1={154} x2={88} y1={88} y2={156} stroke={C.derivative} strokeWidth={3} />
                      <text x={121} y={182} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.derivative}>
                        combinación prohibida
                      </text>
                    </g>
                  ) : (
                    <Orbital cx={121} cy={122} l={state.l} m={state.m} color={solved ? C.tangent : C.curve} size={0.82} />
                  )}

                  <rect x={238} y={12} width={228} height={198} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                  <text x={252} y={32} fontSize={11.5} fontWeight={600} fill={C.muted}>
                    Números cuánticos
                  </text>

                  <rect
                    x={252}
                    y={42}
                    width={94}
                    height={24}
                    rx={8}
                    fill={lValid ? `${C.derivative}18` : `${C.curve}18`}
                    stroke={lValid ? C.derivative : C.curve}
                  />
                  <text x={299} y={58} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={lValid ? C.derivative : C.curve}>
                    {lValid ? "l < n ✓" : "l ≥ n ✗"}
                  </text>

                  <rect
                    x={356}
                    y={42}
                    width={96}
                    height={24}
                    rx={8}
                    fill={mValid ? `${C.derivative}18` : `${C.curve}18`}
                    stroke={mValid ? C.derivative : C.curve}
                  />
                  <text x={404} y={58} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={mValid ? C.derivative : C.curve}>
                    {mValid ? "|mₗ| ≤ l ✓" : "|mₗ| > l ✗"}
                  </text>

                  <text x={252} y={86} fontSize={11} fill={C.muted}>
                    {`Valores de mₗ (2l + 1 = ${orbitalsIn(state.l)})`}
                  </text>
                  {mChoices.map((mVal, idx) => {
                    const boxW = 24;
                    const gap = 4;
                    const totalW = mChoices.length * boxW + (mChoices.length - 1) * gap;
                    const startX = 352 - totalW / 2;
                    const bx = startX + idx * (boxW + gap);
                    const active = state.m === mVal;
                    return (
                      <g
                        key={mVal}
                        role="button"
                        tabIndex={0}
                        aria-label={`Elegir m_l = ${num(mVal)}`}
                        style={{ cursor: "pointer" }}
                        onClick={() => set("m")(mVal)}
                        onKeyDown={(ev: KeyboardEvent) => {
                          if (ev.key === "Enter" || ev.key === " ") {
                            ev.preventDefault();
                            set("m")(mVal);
                          }
                        }}
                      >
                        <rect
                          x={bx}
                          y={96}
                          width={boxW}
                          height={28}
                          rx={6}
                          fill={active ? `${C.point}24` : "#fffef7"}
                          stroke={active ? C.point : "#d9d0be"}
                          strokeWidth={active ? 1.8 : 1.2}
                        />
                        <text
                          x={bx + boxW / 2}
                          y={114}
                          textAnchor="middle"
                          fontSize={11}
                          fontWeight={active ? 700 : 500}
                          fill={active ? C.point : C.ink}
                        >
                          {num(mVal)}
                        </text>
                      </g>
                    );
                  })}

                  <rect x={252} y={136} width={200} height={60} rx={9} fill="#fffef7" stroke="#d9d0be" />
                  <text x={352} y={158} textAnchor="middle" fontSize={13} fontWeight={700} fill={bad ? C.curve : solved ? C.tangent : C.ink}>
                    {`(${state.n}, ${state.l}, ${num(state.m)})`}
                  </text>
                  <text x={352} y={178} textAnchor="middle" fontSize={11} fill={C.muted}>
                    {hsub(`capa n = ${state.n}: ${shellCapacity(state.n)} electrones máx.`)}
                  </text>

                  {(["n", "l"] as const).map((key, i) => (
                    <g key={key} transform={`translate(0 ${239 + i * 49})`}>
                      <text x="24" y="5" fontSize="15" fill={C.ink}>
                        {i ? "Subnivel" : "Capa"}
                      </text>
                      {[0, 1, 2, 3].map((j) => {
                        const value = i ? j : j + 1;
                        const active = state[key] === value;
                        const label = i ? `${LETTERS[j]} · l = ${j}` : `n = ${value}`;
                        return (
                          <Control key={value} label={`Elegir ${label}`} act={() => set(key)(value)}>
                            <rect x={104 + j * 91} y="-20" width="82" height="40" rx="10" stroke={C.curve} fill={active ? C.curve : "#e9f4f9"} />
                            <text x={145 + j * 91} y="5" textAnchor="middle" fontSize="15" fill={active ? "white" : C.ink}>
                              {label}
                            </text>
                          </Control>
                        );
                      })}
                    </g>
                  ))}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

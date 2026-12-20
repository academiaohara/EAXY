"use client";

import type { ReactNode } from "react";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { decimalNumber } from "../format";

/** Física y Química 2.º ESO · 03 Sustancias puras y mezclas · 3. Solubilidad y saturación. */

/** Solubilidad aproximada del nitrato de potasio: gramos por 100 g de agua según la temperatura. */
export const solubility = (T: number) => 13 + 0.6 * T + 0.017 * T * T;
export const SALT = 50;
const X = (T: number) => 70 + T * 4.2;
const Y = (g: number) => 270 - g * 1.4;

type State = { temp: number; checked: boolean };
const INITIAL: State = { temp: 10, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const t = typeof s.temp === "number" && Number.isFinite(s.temp) ? Math.max(0, Math.min(80, Math.round(s.temp / 5) * 5)) : 10;
  return { temp: t, checked: s.checked === true };
};

/** Temperatura mínima, de 5 en 5 °C, a la que se disuelven los 50 g. */
export const MIN_TEMP = (() => {
  let T = 0;
  while (solubility(T) < SALT) T += 5;
  return T;
})();

export function checkHeat(T: number) {
  const s = solubility(T);
  if (T === MIN_TEMP) return { ok: true, message: `Conseguido: a ${T} °C se disuelven hasta unos ${decimalNumber(s, 0).plain} g, así que ya se disuelven los 50 g. A 30 °C solo se disuelven 46 g y sobraría sal.` };
  if (s < SALT) return { ok: false, message: `A ${T} °C solo se disuelven unos ${decimalNumber(s, 0).plain} g: quedan ${decimalNumber(SALT - s, 0).plain} g en el fondo.` };
  return { ok: false, message: `A ${T} °C se disuelve todo, pero has calentado de más: con menos temperatura también bastaría.` };
}

function Axes({ children }: { children?: ReactNode }) {
  return (
    <>
      <line x1={X(0)} x2={X(80) + 10} y1={Y(0)} y2={Y(0)} stroke={C.ink} strokeWidth={1.6} />
      <line x1={X(0)} x2={X(0)} y1={Y(0)} y2={Y(150)} stroke={C.ink} strokeWidth={1.6} />
      {[20, 40, 60, 80].map((T) => (
        <text key={T} x={X(T)} y={Y(0) + 18} textAnchor="middle" fontSize={11} fill={C.muted}>
          {T}
        </text>
      ))}
      {[50, 100, 150].map((g) => (
        <text key={g} x={X(0) - 8} y={Y(g) + 4} textAnchor="end" fontSize={11} fill={C.muted}>
          {g}
        </text>
      ))}
      <text x={X(80)} y={Y(0) + 34} textAnchor="end" fontSize={12} fill={C.muted}>
        temperatura (°C)
      </text>
      <text x={X(0) + 6} y={Y(150) - 4} fontSize={12} fill={C.muted}>
        g en 100 g de agua
      </text>
      <polyline
        points={Array.from({ length: 41 }, (_, i) => `${X(i * 2)},${Y(solubility(i * 2))}`).join(" ")}
        fill="none"
        stroke={C.secant}
        strokeWidth={2.6}
      />
      {children}
    </>
  );
}

export default function L13Solubilidad() {
  const [state, setState] = useNotebookState("fq2-13", INITIAL, validate);
  const result = state.checked ? checkHeat(state.temp) : null;

  const pages: NotebookPage[] = [
    {
      title: "Insaturada, saturada o sobresaturada",
      beats: 3,
      tutor: {
        say: ["En una cantidad de agua no se disuelve todo el soluto que queramos: hay un máximo."],
        doubts: [{ id: "precipita", label: "¿Qué es precipitar?", message: "Que el soluto que sobra se separa como sólido y cae al fondo." }],
      },
    },
    {
      title: "La curva de solubilidad",
      beats: 2,
      tutor: {
        say: ["La solubilidad es la máxima cantidad de soluto que se disuelve en 100 g de agua a una temperatura."],
        doubts: [{ id: "gases", label: "¿Con los gases también sube?", message: "Al revés: los gases se disuelven peor en agua caliente. Por eso un refresco caliente pierde el gas." }],
      },
    },
    {
      title: "Con otra cantidad de agua",
      beats: 2,
      tutor: {
        say: ["Con el doble de agua se disuelve el doble de soluto."],
        doubts: [{ id: "remover", label: "¿Remover aumenta la solubilidad?", message: "No: remover hace que se disuelva antes, pero el máximo es el mismo." }],
      },
    },
    {
      title: "Calienta lo justo",
      done: result?.ok === true,
      tutor: {
        say: ["Hay 50 g de nitrato de potasio en 100 g de agua. Calienta lo justo para que se disuelva todo."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Busca en la curva la temperatura a la que la solubilidad llega a 50 g." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-13" title="Solubilidad y saturación" level="Física y Química; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0) {
          const vessels: {
            x: number;
            title: string;
            sub: string;
            tag: string;
            tagColor: string;
            waterFill: string;
            crystals: [number, number][];
            precipitate: boolean;
            subColor?: string;
          }[] = [
            {
              x: 24,
              title: "insaturada",
              sub: "admite más",
              tag: "poco soluto",
              tagColor: C.curve,
              waterFill: `${C.curve}22`,
              crystals: [
                [24, 152],
                [74, 144],
                [48, 178],
                [84, 198],
                [30, 214],
              ],
              precipitate: false,
            },
            {
              x: 185,
              title: "saturada",
              sub: "no cabe más",
              tag: "justo el máximo",
              tagColor: C.tangent,
              waterFill: `${C.curve}38`,
              crystals: [
                [18, 138],
                [46, 134],
                [74, 140],
                [92, 152],
                [28, 162],
                [58, 158],
                [84, 174],
                [18, 186],
                [46, 182],
                [70, 196],
                [92, 202],
                [26, 212],
                [54, 210],
                [80, 220],
                [38, 226],
              ],
              precipitate: false,
            },
            {
              x: 346,
              title: "precipita",
              sub: "el exceso cae al fondo",
              tag: "pasa del máximo",
              tagColor: C.derivative,
              waterFill: `${C.curve}38`,
              crystals: [
                [20, 136],
                [50, 134],
                [82, 142],
                [34, 156],
                [66, 154],
                [92, 168],
                [22, 178],
                [54, 176],
                [78, 190],
                [36, 198],
                [66, 198],
              ],
              precipitate: true,
              subColor: C.derivative,
            },
          ];
          return (
            <>
              <PageHeading eyebrow="Explicar; cuánto cabe">Insaturada, saturada o sobresaturada</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Insaturada:</strong> tiene menos soluto del máximo; admite más.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Saturada:</strong> tiene justo el máximo. Lo que se añada se queda en el fondo.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p><strong>Sobresaturada:</strong> tiene más del máximo, por ejemplo al enfriar una saturada con cuidado. Es inestable y el exceso acaba precipitando. Cuando ya hay cristales en el fondo y se alcanza el equilibrio, el líquido que queda está saturado.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tres vasos: insaturada, saturada y con sal en el fondo">
                    <text x={240} y={34} textAnchor="middle" fontSize={14} fill={C.muted}>
                      En 100 g de agua a la misma temperatura
                    </text>
                    {vessels.map((v, k) => (
                      <g key={v.title} opacity={beat >= k ? 1 : 0.2}>
                        <text x={v.x + 55} y={72} textAnchor="middle" fontSize={12} fill={v.tagColor}>
                          {v.tag}
                        </text>
                        <rect x={v.x} y={122} width={110} height={116} fill={v.waterFill} />
                        <path d={`M${v.x},122 q27.5,-3 55,0 t55,0`} fill="none" stroke={`${C.curve}88`} strokeWidth={1.4} />
                        {v.crystals.map(([dx, cy], i) => (
                          <rect key={i} x={v.x + dx} y={cy} width={4} height={4} fill="#ffffff" stroke="#64748b" strokeWidth={0.7} />
                        ))}
                        {v.precipitate && (
                          <g>
                            <line x1={v.x + 42} y1={198} x2={v.x + 42} y2={214} stroke={C.muted} strokeWidth={1.2} strokeDasharray="3 3" />
                            <line x1={v.x + 68} y1={198} x2={v.x + 68} y2={214} stroke={C.muted} strokeWidth={1.2} strokeDasharray="3 3" />
                            <path d={`M${v.x + 16},237 Q${v.x + 55},204 ${v.x + 94},237 Z`} fill="#f8fafc" stroke="#94a3b8" strokeWidth={1.3} strokeLinejoin="round" />
                            {[
                              [28, 231],
                              [42, 224],
                              [55, 220],
                              [68, 225],
                              [80, 231],
                            ].map(([dx, cy], i) => (
                              <rect key={i} x={v.x + dx} y={cy} width={3.5} height={3.5} fill="#ffffff" stroke="#94a3b8" strokeWidth={0.7} />
                            ))}
                          </g>
                        )}
                        <path d={`M${v.x},84 V238 H${v.x + 110} V84`} fill="none" stroke={C.ink} strokeWidth={2} strokeLinejoin="round" />
                        <text x={v.x + 55} y={264} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.ink}>
                          {v.title}
                        </text>
                        <text x={v.x + 55} y={282} textAnchor="middle" fontSize={12} fill={v.subColor ?? C.muted}>
                          {v.sub}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; solubilidad y temperatura">La curva de solubilidad</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La curva dice cuántos gramos se disuelven como máximo en 100 g de agua a cada temperatura.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Para casi todos los sólidos, la solubilidad <strong>sube al calentar</strong>. A 60 °C se disuelven unos 110 g de nitrato de potasio.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Curva de solubilidad del nitrato de potasio">
                    <Axes>
                      {beat >= 1 && (
                        <>
                          <line x1={X(60)} x2={X(60)} y1={Y(0)} y2={Y(solubility(60))} stroke={C.derivative} strokeDasharray="5 4" />
                          <line x1={X(0)} x2={X(60)} y1={Y(solubility(60))} y2={Y(solubility(60))} stroke={C.derivative} strokeDasharray="5 4" />
                          <circle cx={X(60)} cy={Y(solubility(60))} r={6} fill={C.derivative} />
                        </>
                      )}
                    </Axes>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; proporcional al agua">Con otra cantidad de agua</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>A 20 °C se disuelven 32 g de una sal en 100 g de agua. En 250 g de agua, 2,5 veces más:</p>
                    <Formula tex="32 \cdot \dfrac{250}{100} = 80\ \text{g}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si en 100 g de agua echamos 50 g, se disuelven 32 g y quedan 18 g en el fondo.</p>
                    <Note tone="blue">La solubilidad siempre se refiere a 100 g de agua.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Barras de agua y sal disuelta">
                    {[
                      { y: 90, w: 100, s: 32, t: "100 g de agua: 32 g", k: 0 },
                      { y: 180, w: 250, s: 80, t: "250 g de agua: 80 g", k: 0 },
                    ].map((r) => (
                      <g key={r.y}>
                        <rect x={60} y={r.y} width={r.w * 1.4} height={40} fill={`${C.curve}33`} stroke={C.curve} />
                        <rect x={60} y={r.y} width={r.s * 1.4} height={40} fill={`${C.secant}88`} />
                        <text x={60} y={r.y - 8} fontSize={13} fill={C.ink}>
                          {r.t}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        const s = solubility(state.temp);
        const residue = Math.max(0, SALT - s);
        const grains = Math.round(residue);
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Calienta lo justo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Hay 50 g de nitrato de potasio en 100 g de agua. Busca la primera temperatura de la escala de 5 en 5 °C a la que desaparece el último cristal.</p>
                <p className="nb-caption">Mueve el punto sobre la curva. Compara el vaso con el del paso anterior.</p>
                <svg className="nb-graph" viewBox="0 0 480 136" role="img" aria-label={`A ${state.temp} °C quedan unos ${grains} gramos sin disolver`}>
                  {[Math.max(0, state.temp - 5), state.temp].map((t, i) => {
                    const left = Math.round(Math.max(0, SALT - solubility(t)));
                    if (i === 0 && state.temp === 0) return null;
                    return (
                      <g key={i} transform={`translate(${i * 238 + 14} 4)`}>
                        <path d="M7 34 H101 V112 H7 Z" fill={`${C.curve}22`} />
                        <path d="M7 34 H101" stroke={C.curve} />
                        <path d="M2 14 L7 20 V112 H101 V20 L106 14" stroke={C.ink} fill="none" strokeWidth={2} />
                        {Array.from({ length: left }, (_, j) => (
                          <rect key={j} x={12 + j % 10 * 8.6} y={104 - Math.floor(j / 10) * 7} width={6} height={6} rx={1} stroke={C.muted} fill="#fff" />
                        ))}
                        <text x={114} y={39} fontSize={19} fill={i ? C.curve : C.muted}>{t} °C</text>
                        <text x={114} y={67} fontSize={15} fill={left ? C.ink : C.tangent}>{left ? `≈ ${left} g` : "Sin sólido"}</text>
                        <text x={114} y={87} fontSize={14} fill={C.muted}>en el fondo</text>
                      </g>
                    );
                  })}
                </svg>
                <Formula tex={`T = ${state.temp}\\ ^{\\circ}\\text{C},\\quad \\text{solubilidad} \\approx ${decimalNumber(s, 0).tex}\\ \\text{g}`} />
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((v) => ({ ...v, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: elegir la temperatura en la curva de solubilidad">
                  <Axes>
                    <line x1={X(0)} x2={X(80)} y1={Y(SALT)} y2={Y(SALT)} stroke={C.curve} strokeDasharray="6 4" />
                    <text x={X(80)} y={Y(SALT) - 6} textAnchor="end" fontSize={12} fill={C.curve}>
                      50 g (tu sal)
                    </text>
                    <line x1={X(0)} x2={X(state.temp)} y1={Y(s)} y2={Y(s)} stroke={solved ? C.tangent : C.point} strokeDasharray="4 3" />
                    <line x1={X(state.temp)} x2={X(state.temp)} y1={Y(0)} y2={Y(s)} stroke={solved ? C.tangent : C.point} strokeDasharray="4 3" />
                    <text x={84} y={84} fontSize={13} fontWeight={600} fill={solved ? C.tangent : C.ink}>
                      {`A ${state.temp} °C se disuelven hasta ≈ ${decimalNumber(s, 0).plain} g`}
                    </text>
                    <text x={84} y={102} fontSize={12} fill={s < SALT ? C.derivative : C.tangent}>
                      {s < SALT
                        ? `faltan por disolver ≈ ${decimalNumber(SALT - s, 0).plain} g (en el fondo)`
                        : "≥ 50 g → se disuelve toda la sal"}
                    </text>
                    <DraggablePoint
                      x={X(state.temp)}
                      y={Y(s)}
                      label={`Temperatura ${state.temp} grados`}
                      color={solved ? C.tangent : C.point}
                      step={21}
                      onMove={(mx) => {
                        const T = Math.max(0, Math.min(80, Math.round((mx - 70) / 4.2 / 5) * 5));
                        setState((v) => (v.temp === T ? v : { temp: T, checked: false }));
                      }}
                    />
                  </Axes>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, curvedArrow } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Pieza } from "./instrumentos";
import { BalanzaPesas } from "./materiales";
import { seleccionMasas } from "./industria";
import { hsub } from "../svg-sub";

/** Física y Química 3.º ESO · 04 La reacción química · 2. Conservación de la masa y cálculos con masas. */

/** Reto: 24 g de magnesio forman 40 g de óxido de magnesio. ¿Cuánto oxígeno ha reaccionado? */
export const MG = 24;
export const MGO = 40;

const r2 = (n: number) => Math.round(n * 100) / 100;

const opciones = [2, 4, 6, 8, 10];
const INITIAL = { masas: [6], checked: false };
const validate = seleccionMasas(opciones, INITIAL.masas, "o2");

/** Inclinación del brazo (grados, positiva si baja el plato derecho). */
export const tilt = (left: number, right: number) => Math.max(-14, Math.min(14, (right - left) * 1.2));

export function checkLavoisier(o2: number) {
  const left = MG + o2;
  if (left === MGO) return { ok: true, message: "Conseguido: 24 g de Mg + 16 g de O₂ = 40 g de MgO. La masa de los reactivos es igual a la de los productos." };
  return {
    ok: false,
    message: `A la izquierda hay 24 + ${o2} = ${left} g y a la derecha 40 g. ${left < MGO ? "Falta oxígeno: la balanza baja del lado del óxido." : "Sobra oxígeno: la balanza baja del lado de los reactivos."}`,
  };
}

/** Balanza de brazos iguales con un rótulo en cada plato. */
function Balance({
  left,
  right,
  leftLabel,
  rightLabel,
  color = C.ink,
  cy = 84,
}: {
  left: number;
  right: number;
  leftLabel: string;
  rightLabel: string;
  color?: string;
  cy?: number;
}) {
  const deg = tilt(left, right);
  const a = (deg * Math.PI) / 180;
  const cx = 240;
  const L = 142;
  const lx = r2(cx - L * Math.cos(a));
  const ly = r2(cy - L * Math.sin(a));
  const rx = r2(cx + L * Math.cos(a));
  const ry = r2(cy + L * Math.sin(a));
  const eq = left === right;
  const needleX = r2(cx + 26 * Math.sin(a));
  const needleY = r2(cy - 26 * Math.cos(a));

  return (
    <g pointerEvents="none">
      {/* Base y mástil */}
      <rect x={cx - 48} y={208} width={96} height={12} rx={6} fill={`${C.muted}33`} stroke={C.ink} strokeWidth={1.5} />
      <path d={`M${cx},${cy} L${cx - 14},208 H${cx + 14} Z`} fill={`${C.muted}22`} stroke={C.ink} strokeWidth={1.5} strokeLinejoin="round" />
      <line x1={cx} y1={cy} x2={needleX} y2={needleY} stroke={eq ? C.tangent : C.derivative} strokeWidth={2.2} strokeLinecap="round" />
      <line x1={cx} y1={cy - 30} x2={cx} y2={cy - 22} stroke={C.muted} strokeWidth={1.3} />

      {/* Brazo y pivote */}
      <line x1={lx} y1={ly} x2={rx} y2={ry} stroke={color} strokeWidth={4.5} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={6} fill="#fffef7" stroke={C.ink} strokeWidth={2} />

      {[
        { x: lx, y: ly, label: leftLabel, mass: `${left} g`, tint: C.curve },
        { x: rx, y: ry, label: rightLabel, mass: `${right} g`, tint: eq ? C.tangent : C.derivative },
      ].map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r={3.5} fill={color} />
          <line x1={p.x} y1={p.y} x2={p.x - 36} y2={p.y + 46} stroke={C.muted} strokeWidth={1.3} />
          <line x1={p.x} y1={p.y} x2={p.x + 36} y2={p.y + 46} stroke={C.muted} strokeWidth={1.3} />
          <path d={`M${p.x - 46},${p.y + 46} Q${p.x},${p.y + 72} ${p.x + 46},${p.y + 46} Z`} fill={`${p.tint}18`} stroke={C.ink} strokeWidth={1.6} strokeLinejoin="round" />
          <rect x={p.x - 56} y={p.y + 18} width={112} height={24} rx={12} fill="#fffef7" stroke={p.tint} strokeOpacity={0.5} strokeWidth={1.2} />
          <text x={p.x} y={p.y + 34} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.ink}>
            {hsub(p.label)}
          </text>
          <text x={p.x} y={p.y + 76} textAnchor="middle" fontSize={12} fontWeight={700} fill={p.tint}>
            {p.mass}
          </text>
        </g>
      ))}
    </g>
  );
}

export default function L17Masa() {
  const [state, setState] = useNotebookState("fq3-17", INITIAL, validate);
  const total = state.masas.reduce((a,b) => a+b, 0);
  const result = state.checked ? checkLavoisier(total) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Ley de Lavoisier",
      beats: 2,
      tutor: {
        say: ["En una reacción química, la masa de los reactivos es igual a la masa de los productos."],
        doubts: [{ id: "vela", label: "¿Y una vela que se consume?", message: "Parece que pierde masa porque el CO₂ y el vapor de agua escapan al aire. Si se recogieran, la masa total sería la misma." }],
      },
    },
    {
      title: "Cálculo en tres pasos",
      beats: 3,
      tutor: {
        say: ["Con la ecuación ajustada se pasa de los gramos de una sustancia a los gramos de otra."],
        doubts: [{ id: "proust", label: "¿Siempre en la misma proporción?", message: "Sí: los reactivos reaccionan en proporciones fijas de masa (ley de Proust). 4 g de H₂ siempre con 32 g de O₂." }],
      },
    },
    {
      title: "Equilibra la balanza",
      done: solved,
      tutor: {
        say: ["Al quemar 24 g de magnesio se forman 40 g de óxido de magnesio. Pon en el plato el oxígeno que ha reaccionado."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Los dos platos tienen que pesar lo mismo: la masa se conserva." }],
      },
    },
  ];

  const arrows = [
    { x0: 112, x1: 132, op: "÷ 2 g/mol", col: C.curve },
    { x0: 230, x1: 250, op: "coef. 2 : 2", col: C.point },
    { x0: 348, x1: 368, op: "× 18 g/mol", col: C.tangent },
  ].map((a) => ({ ...a, ...curvedArrow(a.x0, 128, (a.x0 + a.x1) / 2, 112, a.x1, 128, { size: 5.5 }) }));

  return (
    <Notebook lessonId="fq3-17" title="Conservación de la masa y cálculos con masas" level="Física y Química; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; los átomos se conservan">Ley de Lavoisier</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Lavoisier (1789) pesó reacciones en recipientes cerrados: la masa total no cambiaba.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Es lógico: los átomos no se crean ni se destruyen, solo se reorganizan.</p>
                    <Formula tex="12\ \text{g de C} + 32\ \text{g de O}_2 = 44\ \text{g de CO}_2" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Balanza equilibrada con reactivos y productos">
                    <BalanzaPesas x={426} y={44} w={48} h={42} opacity={0.82} />
                    <Balance left={44} right={44} leftLabel="C + O₂" rightLabel={beat >= 1 ? "CO₂" : "?"} color={beat >= 1 ? C.tangent : C.ink} cy={88} />
                    <g pointerEvents="none">
                      <rect
                        x={64}
                        y={252}
                        width={352}
                        height={34}
                        rx={17}
                        fill={beat >= 1 ? `${C.tangent}18` : `${C.curve}12`}
                        stroke={beat >= 1 ? C.tangent : C.curve}
                        strokeOpacity={0.45}
                      />
                      <text x={240} y={274} textAnchor="middle" fontSize={13.5} fontWeight={600} fill={beat >= 1 ? C.tangent : C.curve}>
                        {beat >= 1 ? "masa reactivos (44 g) = masa productos (44 g) ✓" : "recipiente cerrado: nada entra ni sale"}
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
              <PageHeading eyebrow="Explicar; gramos → moles → gramos">Cálculo en tres pasos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En 2 H₂ + O₂ → 2 H₂O, ¿cuánta agua dan 4 g de H₂? Primero, a moles:</p>
                    <Formula tex="n = \dfrac{4}{2} = 2\ \text{mol de H}_2" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Los coeficientes dicen que 2 mol de H₂ dan 2 mol de H₂O.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="m = 2 \cdot 18 = 36\ \text{g de H}_2\text{O}" />
                    <Note tone="green">Gramos → moles → coeficientes → gramos.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Paso de gramos a moles, de moles a moles y de moles a gramos">
                    <g pointerEvents="none">
                      <rect x={24} y={18} width={432} height={36} rx={18} fill={`${C.curve}12`} stroke={C.curve} strokeOpacity={0.35} />
                      <text x={240} y={41} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.curve}>
                        {hsub("2 H₂ + O₂ → 2 H₂O · ¿cuánta agua dan 4 g de H₂?")}
                      </text>
                    </g>

                    {[
                      { t: "4 g H₂", sub: "dato", col: C.ink, step: 0 },
                      { t: "2 mol H₂", sub: "moles R", col: C.curve, step: 0 },
                      { t: "2 mol H₂O", sub: "moles P", col: C.point, step: 1 },
                      { t: "36 g H₂O", sub: "resultado", col: C.tangent, step: 2 },
                    ].map((c, i) => (
                      <g key={c.t} opacity={beat >= c.step ? 1 : 0.16} pointerEvents="none">
                        <rect x={16 + i * 118} y={114} width={96} height={68} rx={10} fill="#fffef7" stroke={c.col} strokeWidth={i === 3 ? 1.8 : 1.3} />
                        <text x={64 + i * 118} y={145} textAnchor="middle" fontSize={14.5} fontWeight={700} fill={c.col}>
                          {hsub(c.t)}
                        </text>
                        <text x={64 + i * 118} y={168} textAnchor="middle" fontSize={11} fill={C.muted}>
                          {c.sub}
                        </text>
                      </g>
                    ))}

                    {arrows.map((a, i) => (
                      <g key={a.op} opacity={beat >= i ? 1 : 0.16} pointerEvents="none">
                        <path d={a.arc} fill="none" stroke={a.col} strokeWidth={1.6} />
                        <path d={a.head} fill={a.col} />
                        <text x={(a.x0 + a.x1) / 2} y={102} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={a.col}>
                          {a.op}
                        </text>
                      </g>
                    ))}

                    <g pointerEvents="none">
                      <rect x={24} y={224} width={432} height={64} rx={10} fill={`${C.tangent}0e`} stroke={C.tangent} strokeOpacity={0.35} />
                      <text x={200} y={261} textAnchor="middle" fontSize={13.5} fontWeight={600} fill={C.ink}>
                        gramos → moles → coeficientes → gramos
                      </text>
                      <BalanzaPesas x={414} y={256} w={48} h={42} opacity={0.85} />
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Equilibra la balanza</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Al quemar 24 g de magnesio se forman 40 g de óxido de magnesio. ¿Cuántos gramos de oxígeno han reaccionado?</p>
                <p className="nb-caption">Pulsa las pesas que representan el oxígeno para equilibrar los platos. Vuelve a pulsar una pesa para retirarla.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: oxígeno que equilibra la balanza del magnesio">
                  <Balance left={MG + total} right={MGO} leftLabel={`24 g Mg + ${total} g O₂`} rightLabel="40 g MgO" color={solved ? C.tangent : C.ink} cy={76} />
                  {opciones.map((m,i) => {
                    const puesta = state.masas.includes(m);
                    return (
                      <Pieza key={m} label={`Pesa de ${m} g de oxígeno`} pressed={puesta}
                        onPress={() => setState({masas: puesta ? state.masas.filter(v => v !== m) : [...state.masas,m], checked:false})}>
                        <g transform={`translate(${60+90*i} 270)`}>
                          <rect x={-40} y={-40} width={80} height={80} rx={13} fill={puesta ? "#dff0ff" : "#fffef8"} stroke={puesta ? C.curve : "#bccbd7"} strokeWidth={puesta ? 2 : 1} />
                          <g stroke={C.ink} strokeWidth={1.6} fill={puesta ? C.curve : "#e4b75c"}>
                            <circle cy={-20} r={8} />
                            <path d="M-18 -14H18L28 21H-28Z" strokeLinejoin="round" />
                          </g>
                          <text y={10} textAnchor="middle" fill={puesta ? "white" : C.ink} fontWeight={700} fontSize={16}>{m} g</text>
                          {puesta && <path d="M17 -26l5 5 10-11" fill="none" stroke={C.curve} strokeWidth={3} />}
                        </g>
                      </Pieza>
                    );
                  })}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

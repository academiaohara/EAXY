"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";

/** Química 2.º Bachillerato · 4 Termodinámica química · 2. Ley de Hess. */

export const SPECIES = ["C", "H₂", "O₂", "CO₂", "H₂O", "CH₄"] as const;
type Sp = (typeof SPECIES)[number];
type Eq = { label: string; dh: number; v: Partial<Record<Sp, number>> };

/** Combustiones conocidas (kJ/mol). Coeficientes: negativos los reactivos, positivos los productos. */
export const EQS: Eq[] = [
  { label: "C(s) + O₂(g) → CO₂(g)", dh: -393.5, v: { C: -1, "O₂": -1, "CO₂": 1 } },
  { label: "H₂(g) + ½ O₂(g) → H₂O(l)", dh: -285.8, v: { "H₂": -1, "O₂": -0.5, "H₂O": 1 } },
  { label: "CH₄(g) + 2 O₂(g) → CO₂(g) + 2 H₂O(l)", dh: -890.3, v: { "CH₄": -1, "O₂": -2, "CO₂": 1, "H₂O": 2 } },
];
/** Reto: formación del metano, C + 2 H₂ → CH₄ → 1·(1) + 2·(2) − 1·(3); ΔH = −74,8 kJ/mol. */
export const TARGET: Partial<Record<Sp, number>> = { C: -1, "H₂": -2, "CH₄": 1 };

type State = { m: number[]; checked: boolean };
const INITIAL: State = { m: [0, 0, 0], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.m) && s.m.length === 3 && s.m.every((x) => Number.isInteger(x) && x >= -2 && x <= 2);
  return { m: ok ? (s.m as number[]) : INITIAL.m, checked: s.checked === true };
};

export const combine = (m: number[]) => {
  const net = {} as Record<Sp, number>;
  SPECIES.forEach((sp) => {
    net[sp] = EQS.reduce((acc, e, i) => acc + m[i] * (e.v[sp] ?? 0), 0);
  });
  const dh = Math.round(EQS.reduce((acc, e, i) => acc + m[i] * e.dh, 0) * 10) / 10;
  return { net, dh };
};

const coef = (n: number) => (n === 1 ? "" : n === 0.5 ? "½ " : `${num(n, 1)} `);
export function equationText(net: Record<Sp, number>) {
  const left = SPECIES.filter((s) => net[s] < 0).map((s) => `${coef(-net[s])}${s}`);
  const right = SPECIES.filter((s) => net[s] > 0).map((s) => `${coef(net[s])}${s}`);
  if (!left.length && !right.length) return "todo se cancela";
  return `${left.join(" + ") || "—"} → ${right.join(" + ") || "—"}`;
}

export function checkHess(m: number[]) {
  const { net, dh } = combine(m);
  const ok = SPECIES.every((s) => net[s] === (TARGET[s] ?? 0));
  if (ok) return { ok: true, message: `Conseguido: (1) + 2·(2) − (3). El O₂, el CO₂ y el H₂O se cancelan y queda C + 2 H₂ → CH₄, con una entalpía de formación de ${num(dh, 1)} kJ/mol. Esta reacción no se puede hacer directamente en el laboratorio; Hess permite calcularla.` };
  const extra = SPECIES.filter((s) => net[s] !== (TARGET[s] ?? 0) && !(s in TARGET));
  if (extra.length) return { ok: false, message: `Todavía sobra ${extra.join(", ")}: elige multiplicadores que lo cancelen.` };
  return { ok: false, message: "Las especies auxiliares se cancelan, pero los coeficientes de C, H₂ o CH₄ no son los de la reacción buscada." };
}

export default function L16Hess() {
  const [state, setState] = useNotebookState("qui2b-16", INITIAL, validate);
  const result = state.checked ? checkHess(state.m) : null;
  const solved = result?.ok === true;
  const color = solved ? C.tangent : C.point;
  const { net, dh } = combine(state.m);

  const pages: NotebookPage[] = [
    {
      title: "La entalpía es función de estado",
      beats: 3,
      tutor: {
        say: ["ΔH solo depende de dónde se empieza y dónde se acaba, no del camino."],
        doubts: [{ id: "estado", label: "¿Qué es una función de estado?", message: "Una magnitud cuyo valor depende solo del estado del sistema, como la altitud de una montaña: la diferencia entre la cumbre y el valle es la misma por cualquier sendero." }],
      },
    },
    {
      title: "Entalpías de formación",
      beats: 3,
      tutor: {
        say: ["Las entalpías de formación permiten calcular la de cualquier reacción sin buscar un camino."],
        doubts: [{ id: "cero", label: "¿Por qué la del O₂ es cero?", message: "Por convenio: los elementos en su forma más estable a 25 °C y 1 bar tienen entalpía de formación nula. Es el «nivel del mar» de la escala." }],
      },
    },
    {
      title: "La formación del metano",
      done: solved,
      tutor: {
        say: ["Multiplica las tres combustiones (por 2, 1, 0, −1 o −2) para que su suma sea C + 2 H₂ → CH₄."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "El CH₄ debe quedar como producto, y en la ecuación (3) está como reactivo: hay que darle la vuelta." }],
      },
    },
  ];

  return (
    <Notebook lessonId="qui2b-16" title="Ley de Hess" level="Química; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explorar; dos caminos">La entalpía es función de estado</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El carbono puede arder hasta CO₂ en un paso o en dos, pasando por CO.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Por los dos caminos, la energía total liberada es la misma: −393,5 kJ.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Ley de Hess: si una reacción es la suma de otras, su ΔH es la suma de sus ΔH. Invertir una ecuación cambia el signo; multiplicarla multiplica ΔH.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Combustión del carbono en uno o dos pasos">
                    <line x1={60} y1={60} x2={420} y2={60} stroke={C.ink} strokeWidth={2} />
                    <text x={70} y={50} fontSize={12} fill={C.ink}>{hsub("C + O₂")}</text>
                    <line x1={60} y1={260} x2={420} y2={260} stroke={C.ink} strokeWidth={2} />
                    <text x={70} y={280} fontSize={12} fill={C.ink}>{hsub("CO₂")}</text>
                    <path d="M120,60 V252 m-5,-8 l5,8 l5,-8" fill="none" stroke={C.curve} strokeWidth={2.4} />
                    <text x={128} y={160} fontSize={11} fill={C.curve}>−393,5</text>
                    {beat >= 1 && (
                      <g>
                        <line x1={280} y1={115} x2={420} y2={115} stroke={C.ink} strokeWidth={1.4} />
                        <text x={360} y={108} fontSize={11} fill={C.ink}>{hsub("CO + ½ O₂")}</text>
                        <path d="M300,60 V107 m-5,-8 l5,8 l5,-8" fill="none" stroke={C.secant} strokeWidth={2.4} />
                        <text x={308} y={92} fontSize={11} fill={C.secant}>−110,5</text>
                        <path d="M340,115 V252 m-5,-8 l5,8 l5,-8" fill="none" stroke={C.secant} strokeWidth={2.4} />
                        <text x={348} y={190} fontSize={11} fill={C.secant}>−283,0</text>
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
              <PageHeading eyebrow="Demostrar; productos menos reactivos">Entalpías de formación</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La <strong>entalpía estándar de formación</strong>, Δ<em>H</em><sub>f</sub>°, es la de formar un mol de compuesto a partir de sus elementos en estado estándar.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\Delta H_r^\circ = \sum n\,\Delta H_f^\circ(\text{prod.}) - \sum n\,\Delta H_f^\circ(\text{react.})" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\text{CH}_4 + 2\,\text{O}_2 \to \text{CO}_2 + 2\,\text{H}_2\text{O}:\ (-393{,}5) + 2(-285{,}8) - (-74{,}8) = -890{,}3\ \text{kJ}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla de entalpías de formación">
                    {[
                      ["CH₄(g)", "−74,8"],
                      ["CO₂(g)", "−393,5"],
                      ["H₂O(l)", "−285,8"],
                      ["O₂(g)", "0"],
                    ].map(([f, v], i) => (
                      <g key={f}>
                        <rect x={120} y={50 + i * 50} width={240} height={40} rx={6} fill="#fffef7" stroke={C.muted} />
                        <text x={140} y={75 + i * 50} fontSize={13} fill={C.ink}>{hsub(f)}</text>
                        <text x={340} y={75 + i * 50} textAnchor="end" fontSize={13} fill={i === 3 ? C.muted : C.point}>{`${v} kJ/mol`}</text>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">La formación del metano</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Con estas tres combustiones medidas, combina las ecuaciones para que la suma sea la formación del metano: C(s) + 2 H₂(g) → CH₄(g).</p>
                <p className="nb-caption">Arrastra los multiplicadores; un valor negativo invierte la ecuación.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: combinación de ecuaciones de combustión">
                  {EQS.map((e, i) => (
                    <g key={i}>
                      <text x={20} y={30 + i * 26} fontSize={11} fill={C.ink}>{hsub(`(${i + 1}) ${e.label}`)}</text>
                      <text x={460} y={30 + i * 26} textAnchor="end" fontSize={11} fill={C.muted}>{`${num(e.dh, 1)}`}</text>
                    </g>
                  ))}
                  <line x1={20} y1={112} x2={460} y2={112} stroke={C.muted} />
                  <text x={240} y={146} textAnchor="middle" fontSize={14} fill={color}>{hsub(equationText(net))}</text>
                  <text x={240} y={172} textAnchor="middle" fontSize={13} fill={color}>{`ΔH = ${num(dh, 1)} kJ`}</text>
                  {[0, 1, 2].map((i) => (
                    <Scale key={i} x0={200} y={214 + i * 34} width={140} min={-2} max={2} step={1} value={state.m[i]} label={`× (${i + 1})`} unit="" color={C.point} onChange={(v) => setState((s) => (s.m[i] === v ? s : { m: s.m.map((x, k) => (k === i ? v : x)), checked: false }))} />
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

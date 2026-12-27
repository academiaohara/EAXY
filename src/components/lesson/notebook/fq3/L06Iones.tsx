"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, curvedArrow } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Atom, ELEMENTS, ELEMENT_NAMES, Piece } from "../fq2/atomo";
import { charge, sub, sup } from "./ciencia";
import { SalCristal } from "./materiales";
import { hsub } from "../svg-sub";

/** Física y Química 3.º ESO · 02 El átomo y el sistema periódico · 2. Número atómico, másico e iones. */

/** Reto: construir el ion óxido del oxígeno-18, ¹⁸O²⁻ (8 p, 10 n, 10 e). */
export const TARGET = { p: 8, n: 10, e: 10 };
const MAX = 12;
const particles = [
  ["p", "protón", "protones", "+", C.derivative],
  ["n", "neutrón", "neutrones", "0", C.muted],
  ["e", "electrón", "electrones", "−", C.curve],
] as const;

type State = { p: number; n: number; e: number; checked: boolean };
const INITIAL: State = { p: 6, n: 6, e: 6, checked: false };
const ok = (v: unknown): v is number => typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= MAX;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { p: ok(s.p) ? s.p : INITIAL.p, n: ok(s.n) ? s.n : INITIAL.n, e: ok(s.e) ? s.e : INITIAL.e, checked: s.checked === true };
};

/** Símbolo completo ᴬ_Z X^q de una partícula con p protones, n neutrones y e electrones. */
export function notation(p: number, n: number, e: number) {
  const q = p - e;
  return { Z: p, A: p + n, q, text: p > 0 ? `${sup(p + n)}${sub(p)}${ELEMENTS[p]}${charge(q)}` : "—" };
}

export function checkIon(p: number, n: number, e: number) {
  const s = notation(p, n, e);
  if (p === TARGET.p && n === TARGET.n && e === TARGET.e) return { ok: true, message: "Conseguido: ¹⁸₈O²⁻ tiene 8 protones, 18 − 8 = 10 neutrones y 8 + 2 = 10 electrones." };
  if (p !== TARGET.p) return { ok: false, message: `Con ${p} protones el elemento es ${ELEMENT_NAMES[p] || "ninguno"}, no el oxígeno: el número atómico decide el elemento.` };
  if (s.A !== 18) return { ok: false, message: `A = p + n = ${p} + ${n} = ${s.A}; para el oxígeno-18 tiene que ser 18.` };
  const q = s.q === 0 ? "0" : s.q > 0 ? `+${s.q}` : `−${-s.q}`;
  return { ok: false, message: `Carga = p − e = 8 − ${e} = ${q}; tiene que ser −2.` };
}

export default function L06Iones() {
  const [state, setState] = useNotebookState("fq3-06", INITIAL, validate);
  const result = state.checked ? checkIon(state.p, state.n, state.e) : null;
  const solved = result?.ok === true;
  const s = notation(state.p, state.n, state.e);
  const set = (k: "p" | "n" | "e") => (v: number) => setState((st) => (st[k] === v ? st : { ...st, [k]: v, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Z y A",
      beats: 2,
      tutor: {
        say: ["El número atómico Z cuenta los protones; el número másico A, protones y neutrones juntos."],
        doubts: [{ id: "electrones", label: "¿Y los electrones?", message: "Su masa es unas 1800 veces menor que la de un protón: casi no cuentan en la masa. En un átomo neutro hay tantos como protones." }],
      },
    },
    {
      title: "Iones",
      beats: 2,
      tutor: {
        say: ["Un ion es un átomo que ha ganado o perdido electrones. Los protones no cambian."],
        doubts: [{ id: "protones", label: "¿Por qué no gana protones?", message: "Los protones están en el núcleo, muy unidos. En las reacciones químicas solo se ganan o pierden electrones de la corteza." }],
      },
    },
    {
      title: "Construye el ion óxido",
      done: solved,
      tutor: {
        say: ["Construye el ion ¹⁸O²⁻: oxígeno-18 que ha ganado dos electrones."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "El oxígeno tiene Z = 8. Con A = 18 te faltan los neutrones, y una carga −2 significa dos electrones más que protones." }],
      },
    },
  ];

  const zCallout = curvedArrow(360, 224, 344, 210, 346, 186, { size: 6.5 });
  const aCallout = curvedArrow(360, 82, 344, 96, 346, 114, { size: 6.5 });
  const loseArrow = curvedArrow(174, 126, 198, 108, 210, 128, { size: 6.5 });
  const gainArrow = curvedArrow(270, 128, 282, 108, 304, 126, { size: 6.5 });
  const qStr = s.q === 0 ? "0" : s.q > 0 ? `+${s.q}` : `−${-s.q}`;

  return (
    <Notebook lessonId="fq3-06" title="Número atómico, másico e iones" level="Física y Química; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; contar partículas">Z y A</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El <strong>número atómico Z</strong> es el número de protones. Define el elemento: si cambia Z, cambia el elemento.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El <strong>número másico A</strong> suma protones y neutrones:</p>
                    <Formula tex="A = Z + N \qquad {}^{23}_{11}\text{Na}:\ 11\ \text{p},\ 12\ \text{n},\ 11\ \text{e}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Átomo de sodio-23 con su símbolo">
                    <Atom cx={148} cy={146} protons={11} neutrons={beat >= 1 ? 12 : 0} electrons={11} scale={0.74} />

                    {/* Leyenda de partículas */}
                    <g pointerEvents="none">
                      <circle cx={58} cy={292} r={5} fill={C.derivative} />
                      <text x={68} y={296} fontSize={12} fill={C.ink}>
                        {hsub("p⁺ protón")}
                      </text>
                      <circle cx={158} cy={292} r={5} fill={C.muted} opacity={beat >= 1 ? 1 : 0.35} />
                      <text x={168} y={296} fontSize={12} fill={C.ink} opacity={beat >= 1 ? 1 : 0.45}>
                        {hsub("n⁰ neutrón")}
                      </text>
                      <circle cx={268} cy={292} r={5} fill={C.curve} />
                      <text x={278} y={296} fontSize={12} fill={C.ink}>
                        {hsub("e⁻ electrón")}
                      </text>
                    </g>

                    {/* Tarjeta del símbolo nuclear */}
                    <g pointerEvents="none">
                      <rect x={294} y={42} width={166} height={214} rx={12} fill="#fffef7" stroke="#264e8238" strokeWidth={1.4} />
                      <text x={392} y={168} textAnchor="middle" fontSize={42} fontWeight={700} fill={C.ink}>
                        Na
                      </text>
                      <text x={346} y={176} textAnchor="end" fontSize={20} fontWeight={700} fill={C.derivative}>
                        11
                      </text>
                      <path d={zCallout.arc} fill="none" stroke={C.derivative} strokeWidth={1.6} />
                      <path d={zCallout.head} fill={C.derivative} />
                      <text x={377} y={240} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.derivative}>
                        Z = 11 protones
                      </text>
                      {beat >= 1 && (
                        <>
                          <text x={346} y={134} textAnchor="end" fontSize={20} fontWeight={700} fill={C.point}>
                            23
                          </text>
                          <path d={aCallout.arc} fill="none" stroke={C.point} strokeWidth={1.6} />
                          <path d={aCallout.head} fill={C.point} />
                          <text x={377} y={74} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.point}>
                            A = 11 p + 12 n = 23
                          </text>
                        </>
                      )}
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; ganar o perder electrones">Iones</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si pierde electrones queda positivo: <strong>catión</strong> (Na⁺, Ca²⁺).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si gana electrones queda negativo: <strong>anión</strong> (Cl⁻, O²⁻).</p>
                    <Formula tex="\text{carga} = \text{protones} - \text{electrones}" />
                    <Note tone="blue">Ca²⁺: 20 protones y 18 electrones.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Sodio que pierde un electrón y cloro que gana uno">
                    {/* Tarjeta catión Na+ */}
                    <g pointerEvents="none">
                      <rect x={14} y={20} width={206} height={278} rx={11} fill="#fffef7" stroke={C.derivative} strokeOpacity={0.4} strokeWidth={1.3} />
                      <rect x={54} y={32} width={126} height={28} rx={14} fill={`${C.derivative}18`} stroke={C.derivative} strokeOpacity={0.5} />
                      <text x={117} y={51} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.derivative}>
                        {hsub("Na⁺ · catión")}
                      </text>
                      <Atom cx={116} cy={146} protons={11} neutrons={12} electrons={10} scale={0.56} />
                      <path d={loseArrow.arc} fill="none" stroke={C.derivative} strokeWidth={1.6} />
                      <path d={loseArrow.head} fill={C.derivative} />
                      <text x={190} y={102} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.derivative}>
                        {hsub("−1 e⁻")}
                      </text>
                      <text x={117} y={256} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink}>
                        {hsub("11 p⁺ y 10 e⁻")}
                      </text>
                      <text x={117} y={278} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.derivative}>
                        carga +1
                      </text>
                    </g>

                    {/* Tarjeta anión Cl- */}
                    {beat >= 1 && (
                      <g pointerEvents="none">
                        <SalCristal x={240} y={48} w={40} />
                        <rect x={260} y={20} width={206} height={278} rx={11} fill="#fffef7" stroke={C.curve} strokeOpacity={0.4} strokeWidth={1.3} />
                        <rect x={300} y={32} width={126} height={28} rx={14} fill={`${C.curve}18`} stroke={C.curve} strokeOpacity={0.5} />
                        <text x={363} y={51} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.curve}>
                          {hsub("Cl⁻ · anión")}
                        </text>
                        <Atom cx={364} cy={146} protons={17} neutrons={18} electrons={18} scale={0.56} />
                        <path d={gainArrow.arc} fill="none" stroke={C.curve} strokeWidth={1.6} />
                        <path d={gainArrow.head} fill={C.curve} />
                        <text x={288} y={102} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.curve}>
                          {hsub("+1 e⁻")}
                        </text>
                        <text x={363} y={256} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink}>
                          {hsub("17 p⁺ y 18 e⁻")}
                        </text>
                        <text x={363} y={278} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.curve}>
                          carga −1
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        const col = solved ? C.tangent : C.ink;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Construye el ion óxido</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Construye el ion ¹⁸O²⁻: un átomo de oxígeno-18 que ha ganado dos electrones.</p>
                <p className="nb-caption">Pulsa una partícula de la bandeja para añadirla. Para retirarla, pulsa su fila en la ficha del ion. Observa qué cambia en el símbolo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((st) => ({ ...st, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: construir el ion oxígeno-18 con carga menos dos">
                  <Atom cx={142} cy={113} protons={state.p} neutrons={state.n} electrons={state.e} scale={0.83} />
                  <rect x={260} y={10} width={202} height={207} rx={14} fill={solved ? "#edf9f2" : "#f4f8fc"} stroke="#b1c9da" />
                  <g aria-label={s.text} fill={col} fontWeight={700} textAnchor="middle">
                    <text x={361} y={48} fontSize={30}>{ELEMENTS[state.p] || "—"}</text>
                    {state.p > 0 && (
                      <>
                        <text x={ELEMENTS[state.p].length === 1 ? 346 : 337} y={31} textAnchor="end" fontSize={15}>{s.A}</text>
                        <text x={ELEMENTS[state.p].length === 1 ? 346 : 337} y={49} textAnchor="end" fontSize={15}>{s.Z}</text>
                        {s.q !== 0 && <text x={ELEMENTS[state.p].length === 1 ? 376 : 385} y={31} textAnchor="start" fontSize={15}>
                          {Math.abs(s.q) === 1 ? "" : Math.abs(s.q)}{s.q > 0 ? "+" : "−"}
                        </text>}
                      </>
                    )}
                  </g>
                  <text x={361} y={66} textAnchor="middle" fontSize={13} fill={C.ink}>
                    {state.p ? ELEMENT_NAMES[state.p] : "sin elemento"}
                  </text>
                  <text x={361} y={86} textAnchor="middle" fontSize={13} fontWeight={700} fill={col}>
                    {`Z = ${state.p} · A = ${s.A} · q = ${qStr}`}
                  </text>
                  {particles.map(([id, name, plural, sign, color], i) => (
                    <g key={id}>
                      <Piece label={`Retirar un ${name}`} disabled={!state[id]} act={() => set(id)(state[id] - 1)}>
                        <g transform={`translate(272 ${96 + 38*i})`} opacity={state[id] ? 1 : 0.4}>
                          <rect width={178} height={32} rx={7} fill="white" stroke={color} />
                          <circle cx={15} cy={16} r={6} fill={color} />
                          <text x={30} y={21} fill={C.ink} fontSize={13}>{state[id]} {state[id] === 1 ? name : plural}</text>
                          <path d="M160 21 V15 Q160 11 156 11 H145 M150 6 L145 11 L150 16" stroke={color} fill="none" strokeWidth={2} />
                        </g>
                      </Piece>
                      <Piece label={`Añadir un ${name}`} disabled={state[id] === MAX} act={() => set(id)(state[id] + 1)}>
                        <g transform={`translate(${16+i*152} 235)`} opacity={state[id] === MAX ? 0.45 : 1}>
                          <rect width={144} height={68} rx={12} stroke={color} fill={`${color}10`} />
                          <circle cx={30} cy={34} r={18} fill={color} />
                          <text x={30} y={40} fontSize={18} fontWeight={700} fill="white" textAnchor="middle">{sign}</text>
                          <text x={91} y={31} textAnchor="middle" fontWeight={700} fontSize={14} fill={color}>{name}</text>
                          <text x={91} y={49} textAnchor="middle" fontSize={11} fill={C.muted}>{state[id] === MAX ? "completo" : "añadir"}</text>
                        </g>
                      </Piece>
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

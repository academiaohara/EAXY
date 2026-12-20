"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { Rail } from "../fq2/atomo";
import { plainRelation } from "../format";
import { GloboHelioSketch } from "./tema6-sketches";

/** Física y Química 1.º Bachillerato · 06 Gases y disoluciones · 3. Mezclas de gases y presiones parciales. */

/** Recipiente de 49,2 L a 300 K: cada mol aporta 0,082 · 300 / 49,2 = 0,5 atm. */
export const ATM_PER_MOL = 0.5;
export const MAX_MOL = 6;
/** Reto: P(O₂) = 1 atm y X(N₂) = 0,6 → 2 mol de O₂ y 3 mol de N₂. */
export const TARGET = { n2: 3, o2: 2 };

type State = { n2: number; o2: number; checked: boolean };
const INITIAL: State = { n2: 0, o2: 0, checked: false };
const ok = (v: unknown) => typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= MAX_MOL;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return ok(s.n2) && ok(s.o2) ? { n2: s.n2 as number, o2: s.o2 as number, checked: s.checked === true } : INITIAL;
};

export const partial = (n: number) => n * ATM_PER_MOL;
export const fraction = (n: number, total: number) => (total === 0 ? 0 : n / total);

export function checkMixture(n2: number, o2: number) {
  const total = n2 + o2;
  if (total === 0) return { ok: false, message: "El recipiente está vacío: añade gas." };
  if (partial(o2) !== 1) return { ok: false, message: `La presión parcial del O₂ es ${o2} · 0,5 = ${String(partial(o2)).replace(".", ",")} atm. Tiene que ser 1 atm.` };
  if (n2 * 5 !== total * 3) return { ok: false, message: `X(N₂) = ${n2} / ${total} ${plainRelation(fraction(n2, total), 2)}. Tiene que ser 0,6.` };
  return { ok: true, message: "Conseguido: 2 mol de O₂ dan 1 atm; con 3 mol de N₂, X(N₂) = 3 / 5 = 0,6 y la presión total es 2,5 atm." };
}

/** Posiciones fijas de las moléculas dentro del matraz. */
const GRID = Array.from({ length: 12 }, (_, i) => ({ x: 64 + (i % 4) * 48, y: 66 + Math.floor(i / 4) * 38 }));
/** Orden de llenado repartido, para que pocas moléculas no se amontonen en una esquina. */
const SPOTS = [0, 10, 5, 3, 8, 1, 11, 6, 2, 9, 4, 7].map((k) => GRID[k]);

function Molecule({ x, y, color, label }: { x: number; y: number; color: string; label: string }) {
  return (
    <g>
      <circle cx={x - 7} cy={y} r={9} fill={`${color}55`} stroke={color} strokeWidth={1.4} />
      <circle cx={x + 7} cy={y} r={9} fill={`${color}55`} stroke={color} strokeWidth={1.4} />
      <text x={x} y={y + 4} textAnchor="middle" fontSize={9} fontWeight={700} fill={C.ink}>
        {hsub(label)}
      </text>
    </g>
  );
}

export default function L23Mezclas() {
  const [state, setState] = useNotebookState("fq1b-23", INITIAL, validate);
  const result = state.checked ? checkMixture(state.n2, state.o2) : null;
  const solved = result?.ok === true;
  const set = (key: "n2" | "o2") => (v: number) => setState((s) => (s[key] === v ? s : { ...s, [key]: v, checked: false }));
  const total = state.n2 + state.o2;
  const molecules = [...Array.from({ length: state.n2 }, () => "N₂"), ...Array.from({ length: state.o2 }, () => "O₂")];
  const o2Ok = partial(state.o2) === 1;
  const xOk = total > 0 && state.n2 * 5 === total * 3;

  const pages: NotebookPage[] = [
    {
      title: "Ley de Dalton",
      beats: 2,
      tutor: {
        say: ["En una mezcla, cada gas empuja las paredes como si estuviera solo."],
        doubts: [{ id: "reaccion", label: "¿Y si los gases reaccionan?", message: "Dalton vale para gases que no reaccionan entre sí. Si reaccionan, primero se hace la estequiometría." }],
      },
    },
    {
      title: "Fracción molar",
      beats: 2,
      tutor: {
        say: ["La fracción molar dice qué parte de los moles es de cada gas, y también qué parte de la presión."],
        doubts: [{ id: "aire", label: "¿Cuánto oxígeno respiro?", message: "El aire tiene X(O₂) ≈ 0,21: a 1 atm, P(O₂) ≈ 0,21 atm. En lo alto del Everest la presión total es un tercio y falta oxígeno." }],
      },
    },
    {
      title: "Prepara la mezcla",
      done: solved,
      tutor: {
        say: ["Llena el recipiente con N₂ y O₂ para que el O₂ ejerza 1 atm y el N₂ sea el 60 % de los moles."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "En este recipiente cada mol aporta 0,5 atm. Primero el O₂; luego, X(N₂) = n(N₂) / n total." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq1b-23" title="Mezclas de gases y presiones parciales" level="Física y Química; 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; presiones que se suman">Ley de Dalton</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La presión parcial de un gas es la que tendría si ocupara él solo todo el recipiente: P<sub>i</sub> = n<sub>i</sub> · R · T / V.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="P_{\text{total}} = P_A + P_B + \dots" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Las presiones parciales de dos gases se suman">
                    <rect x={18} y={14} width={444} height={292} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                    <rect x={32} y={24} width={214} height={22} rx={11} fill="#fffef7" stroke="#d9d0be" />
                    <text x={139} y={39} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                      Presiones parciales aditivas
                    </text>

                    {[
                      { x: 56, p: 1, label: "solo A", c: C.curve },
                      { x: 196, p: 0.5, label: "solo B", c: C.derivative },
                    ].map((b) => (
                      <g key={b.label}>
                        <rect x={b.x} y={232 - b.p * 124} width={82} height={b.p * 124} rx={4} fill={`${b.c}55`} stroke={b.c} strokeWidth={1.6} />
                        <text x={b.x + 41} y={256} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink}>
                          {b.label}
                        </text>
                        <text x={b.x + 41} y={222 - b.p * 124} textAnchor="middle" fontSize={12} fontWeight={700} fill={b.c}>
                          {`${String(b.p).replace(".", ",")} atm`}
                        </text>
                      </g>
                    ))}
                    {beat >= 1 && (
                      <g>
                        <rect x={338} y={108} width={82} height={124} rx={4} fill={`${C.curve}55`} stroke={C.curve} strokeWidth={1.6} />
                        <rect x={338} y={46} width={82} height={62} rx={4} fill={`${C.derivative}55`} stroke={C.derivative} strokeWidth={1.6} />
                        <text x={379} y={256} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.ink}>
                          mezcla
                        </text>
                        <rect x={342} y={18} width={74} height={22} rx={8} fill="#fffef7" stroke={C.tangent} />
                        <text x={379} y={33} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.tangent}>
                          1,5 atm
                        </text>
                      </g>
                    )}
                    <line x1={40} x2={440} y1={232} y2={232} stroke={C.muted} strokeWidth={1.5} />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; X = n / n total">Fracción molar</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="X_i = \dfrac{n_i}{n_{\text{total}}}\qquad P_i = X_i \cdot P_{\text{total}}" />
                    <p>Las fracciones molares suman 1.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Aire seco a 1 atm: X(N₂) ≈ 0,78 y X(O₂) ≈ 0,21, así que P(N₂) ≈ 0,78 atm y P(O₂) ≈ 0,21 atm.</p>
                    <Note tone="blue">La fracción molar no cambia al calentar el recipiente; las presiones parciales sí.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Composición del aire en fracción molar">
                    <rect x={18} y={14} width={444} height={292} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                    <GloboHelioSketch x={418} y={50} w={44} />
                    <rect x={36} y={76} width={344} height={24} rx={10} fill="#fffef7" stroke="#d9d0be" />
                    <text x={208} y={92} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.muted}>
                      aire seco, 1 atm (el 1 % restante es sobre todo argón)
                    </text>

                    <rect x={44} y={128} width={392 * 0.78} height={54} fill={`${C.curve}55`} stroke={C.curve} strokeWidth={1.5} />
                    <rect x={44 + 392 * 0.78} y={128} width={392 * 0.21} height={54} fill={`${C.derivative}55`} stroke={C.derivative} strokeWidth={1.5} />
                    <rect x={44 + 392 * 0.99} y={128} width={4} height={54} fill={C.muted} />
                    <text x={44 + 196 * 0.78} y={161} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.ink}>
                      {hsub("N₂ (78 %)")}
                    </text>
                    <text x={44 + 392 * 0.78 + 41} y={161} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink}>
                      {hsub("O₂")}
                    </text>
                    {beat >= 1 && (
                      <g>
                        <rect x={118} y={206} width={156} height={28} rx={9} fill="#fffef7" stroke={C.curve} />
                        <text x={196} y={224} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.curve}>
                          ≈ 0,78 atm
                        </text>
                        <rect x={324} y={206} width={116} height={28} rx={9} fill="#fffef7" stroke={C.derivative} />
                        <text x={382} y={224} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.derivative}>
                          ≈ 0,21 atm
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
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Prepara la mezcla</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">En un recipiente de 49,2 L a 27 °C se mezclan N₂ y O₂. Prepara la mezcla en la que el O₂ ejerce 1 atm y la fracción molar del N₂ es 0,6.</p>
                <p className="nb-caption">Arrastra el punto de cada carril para añadir moles. En este recipiente, 1 mol aporta 0,082 · 300 / 49,2 = 0,5 atm.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: moles de nitrógeno y de oxígeno en la mezcla">
                  <rect x={14} y={10} width={248} height={200} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.3} />
                  <rect x={30} y={34} width={216} height={134} rx={18} fill="#fffef7" stroke={solved ? C.tangent : C.ink} strokeWidth={1.8} />
                  {molecules.map((m, i) => (
                    <Molecule key={i} x={SPOTS[i].x} y={SPOTS[i].y} color={m === "N₂" ? C.curve : C.derivative} label={m} />
                  ))}
                  <text x={138} y={194} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.muted}>
                    {`recipiente: 49,2 L · 300 K · ${total} mol`}
                  </text>

                  <rect x={270} y={10} width={196} height={200} rx={12} fill="#faf6ec" stroke={solved ? C.tangent : "#d9d0be"} strokeWidth={1.5} />
                  <rect x={282} y={22} width={172} height={58} rx={9} fill={xOk ? `${C.tangent}18` : "#fffef7"} stroke={xOk ? C.tangent : "#d9d0be"} />
                  <text x={368} y={44} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.curve}>
                    {hsub(`P(N₂) = ${String(partial(state.n2)).replace(".", ",")} atm`)}
                  </text>
                  <text x={368} y={66} textAnchor="middle" fontSize={12} fontWeight={600} fill={xOk ? C.tangent : C.muted}>
                    {hsub(`X(N₂) ${plainRelation(fraction(state.n2, total), 2)}`)}
                  </text>

                  <rect x={282} y={88} width={172} height={58} rx={9} fill={o2Ok ? `${C.tangent}18` : "#fffef7"} stroke={o2Ok ? C.tangent : "#d9d0be"} />
                  <text x={368} y={110} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.derivative}>
                    {hsub(`P(O₂) = ${String(partial(state.o2)).replace(".", ",")} atm`)}
                  </text>
                  <text x={368} y={132} textAnchor="middle" fontSize={12} fontWeight={600} fill={o2Ok ? C.tangent : C.muted}>
                    {hsub(`X(O₂) ${plainRelation(fraction(state.o2, total), 2)}`)}
                  </text>

                  <rect x={282} y={156} width={172} height={42} rx={9} fill="#fffef7" stroke={solved ? C.tangent : "#d9d0be"} />
                  <text x={368} y={182} textAnchor="middle" fontSize={14} fontWeight={700} fill={solved ? C.tangent : C.ink}>
                    {`P total = ${String(partial(total)).replace(".", ",")} atm`}
                  </text>

                  <Rail x0={150} y={242} width={180} value={state.n2} max={MAX_MOL} label="moles de N₂" color={C.curve} onChange={set("n2")} />
                  <Rail x0={150} y={288} width={180} value={state.o2} max={MAX_MOL} label="moles de O₂" color={C.derivative} onChange={set("o2")} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

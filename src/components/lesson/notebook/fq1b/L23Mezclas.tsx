"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Rail } from "../fq2/atomo";
import { plainRelation } from "../format";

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
const GRID = Array.from({ length: 12 }, (_, i) => ({ x: 96 + (i % 4) * 50, y: 88 + Math.floor(i / 4) * 42 }));
/** Orden de llenado repartido, para que pocas moléculas no se amontonen en una esquina. */
const SPOTS = [0, 10, 5, 3, 8, 1, 11, 6, 2, 9, 4, 7].map((k) => GRID[k]);

function Molecule({ x, y, color, label }: { x: number; y: number; color: string; label: string }) {
  return (
    <g>
      <circle cx={x - 7} cy={y} r={9} fill={`${color}55`} stroke={color} />
      <circle cx={x + 7} cy={y} r={9} fill={`${color}55`} stroke={color} />
      <text x={x} y={y + 4} textAnchor="middle" fontSize={9} fill={C.ink}>
        {label}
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
    <Notebook lessonId="fq1b-23" title="Mezclas de gases y presiones parciales" level="Física y Química · 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · presiones que se suman">Ley de Dalton</PageHeading>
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
                    {[
                      { x: 40, p: 1, label: "solo A", c: C.curve },
                      { x: 180, p: 0.5, label: "solo B", c: C.derivative },
                    ].map((b) => (
                      <g key={b.label}>
                        <rect x={b.x} y={220 - b.p * 120} width={80} height={b.p * 120} fill={`${b.c}55`} stroke={b.c} />
                        <text x={b.x + 40} y={244} textAnchor="middle" fontSize={13} fill={C.ink}>
                          {b.label}
                        </text>
                        <text x={b.x + 40} y={212 - b.p * 120} textAnchor="middle" fontSize={12} fill={C.muted}>
                          {`${String(b.p).replace(".", ",")} atm`}
                        </text>
                      </g>
                    ))}
                    {beat >= 1 && (
                      <g>
                        <rect x={330} y={100} width={80} height={120} fill={`${C.curve}55`} stroke={C.curve} />
                        <rect x={330} y={40} width={80} height={60} fill={`${C.derivative}55`} stroke={C.derivative} />
                        <text x={370} y={244} textAnchor="middle" fontSize={13} fill={C.ink}>
                          mezcla
                        </text>
                        <text x={370} y={30} textAnchor="middle" fontSize={12} fill={C.muted}>
                          1,5 atm
                        </text>
                      </g>
                    )}
                    <line x1={30} x2={430} y1={220} y2={220} stroke={C.muted} />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · X = n / n total">Fracción molar</PageHeading>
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
                    <rect x={40} y={130} width={400 * 0.78} height={50} fill={`${C.curve}55`} stroke={C.curve} />
                    <rect x={40 + 400 * 0.78} y={130} width={400 * 0.21} height={50} fill={`${C.derivative}55`} stroke={C.derivative} />
                    <rect x={40 + 400 * 0.99} y={130} width={4} height={50} fill={C.muted} />
                    <text x={40 + 200 * 0.78} y={161} textAnchor="middle" fontSize={14} fill={C.ink}>
                      N₂
                    </text>
                    <text x={40 + 400 * 0.78 + 42} y={161} textAnchor="middle" fontSize={14} fill={C.ink}>
                      O₂
                    </text>
                    {beat >= 1 && (
                      <g>
                        <text x={40 + 200 * 0.78} y={210} textAnchor="middle" fontSize={13} fill={C.curve}>
                          ≈ 0,78 atm
                        </text>
                        <text x={40 + 400 * 0.78 + 42} y={210} textAnchor="middle" fontSize={13} fill={C.derivative}>
                          ≈ 0,21 atm
                        </text>
                      </g>
                    )}
                    <text x={240} y={110} textAnchor="middle" fontSize={12} fill={C.muted}>
                      aire seco, 1 atm (el 1 % restante es sobre todo argón)
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Prepara la mezcla</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">En un recipiente de 49,2 L a 27 °C se mezclan N₂ y O₂. Prepara la mezcla en la que el O₂ ejerce 1 atm y la fracción molar del N₂ es 0,6.</p>
                <p className="nb-caption">Arrastra el punto de cada carril para añadir moles. En este recipiente, 1 mol aporta 0,082 · 300 / 49,2 = 0,5 atm.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: moles de nitrógeno y de oxígeno en la mezcla">
                  <rect x={60} y={54} width={220} height={150} rx={20} fill="#fffef7" stroke={solved ? C.tangent : C.ink} strokeWidth={2} />
                  {molecules.map((m, i) => (
                    <Molecule key={i} x={SPOTS[i].x} y={SPOTS[i].y} color={m === "N₂" ? C.curve : C.derivative} label={m} />
                  ))}
                  <text x={380} y={70} textAnchor="middle" fontSize={13} fill={C.curve}>
                    {`P(N₂) = ${String(partial(state.n2)).replace(".", ",")} atm`}
                  </text>
                  <text x={380} y={92} textAnchor="middle" fontSize={12} fill={C.muted}>
                    {`X(N₂) ${plainRelation(fraction(state.n2, total), 2)}`}
                  </text>
                  <text x={380} y={126} textAnchor="middle" fontSize={13} fill={C.derivative}>
                    {`P(O₂) = ${String(partial(state.o2)).replace(".", ",")} atm`}
                  </text>
                  <text x={380} y={148} textAnchor="middle" fontSize={12} fill={C.muted}>
                    {`X(O₂) ${plainRelation(fraction(state.o2, total), 2)}`}
                  </text>
                  <text x={380} y={186} textAnchor="middle" fontSize={14} fill={solved ? C.tangent : C.ink}>
                    {`P total = ${String(partial(total)).replace(".", ",")} atm`}
                  </text>
                  <Rail x0={150} y={240} width={180} value={state.n2} max={MAX_MOL} label="moles de N₂" color={C.curve} onChange={set("n2")} />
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

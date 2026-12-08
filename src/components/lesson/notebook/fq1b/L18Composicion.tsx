"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { plainRelation } from "../format";

/** Física y Química 1.º Bachillerato · 05 Cantidad de sustancia · 2. Composición centesimal. */

/** Masas atómicas redondeadas que usa la lección. */
export const AR = { Fe: 56, O: 16, Ca: 40, C: 12 };
/** Hematita, Fe₂O₃: M = 2 · 56 + 3 · 16 = 160 g/mol; Fe = 112 / 160 = 70 %. */
export const M_HEMATITE = 2 * AR.Fe + 3 * AR.O;
export const FE_FRACTION = (2 * AR.Fe) / M_HEMATITE;
/** Magnetita, Fe₃O₄: M = 232 g/mol; Fe = 168 / 232 ≈ 72,4 %. */
export const FE_FRACTION_MAGNETITE = (3 * AR.Fe) / (3 * AR.Fe + 4 * AR.O);
/** Reto: hematita pura para sacar 70 g de hierro → 100 g. */
export const TARGET_FE = 70;
export const G_MAX = 200;
export const G_STEP = 5;

type State = { g: number; checked: boolean };
const INITIAL: State = { g: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.g === "number" && Number.isInteger(s.g) && s.g % G_STEP === 0 && s.g >= 0 && s.g <= G_MAX;
  return { g: ok ? (s.g as number) : 0, checked: s.checked === true };
};

export const ironIn = (g: number) => g * FE_FRACTION;

export function checkHematite(g: number) {
  const fe = ironIn(g);
  if (Math.abs(fe - TARGET_FE) < 1e-9) return { ok: true, message: `Conseguido: 100 g de Fe₂O₃ · 70 % = 70 g de hierro. El 70 % sale de 2 · 56 / 160.` };
  return { ok: false, message: `${g} g de hematita llevan 0,7 · ${g} ${plainRelation(fe)} g de hierro. ${fe < TARGET_FE ? "Falta mineral." : "Sobra mineral."}` };
}

/** Barra de un compuesto partida por elementos: x0, ancho total y fracciones. */
function SplitBar({ x0, y, width, parts }: { x0: number; y: number; width: number; parts: { f: number; label: string; color: string }[] }) {
  const starts = parts.map((_, i) => parts.slice(0, i).reduce((a, p) => a + p.f, 0));
  return (
    <g>
      {parts.map((p, i) => (
        <g key={i}>
          <rect x={x0 + starts[i] * width} y={y} width={p.f * width} height={36} fill={`${p.color}55`} stroke={p.color} />
          <text x={x0 + (starts[i] + p.f / 2) * width} y={y + 23} textAnchor="middle" fontSize={12} fill={C.ink}>
            {p.label}
          </text>
        </g>
      ))}
    </g>
  );
}

const PX = 360 / G_MAX;

export default function L18Composicion() {
  const [state, setState] = useNotebookState("fq1b-18", INITIAL, validate);
  const result = state.checked ? checkHematite(state.g) : null;
  const solved = result?.ok === true;
  const g = state.g;
  const fe = ironIn(g);

  const pages: NotebookPage[] = [
    {
      title: "Porcentaje en masa",
      beats: 2,
      tutor: {
        say: ["La composición centesimal dice cuántos gramos de cada elemento hay en 100 g de compuesto."],
        doubts: [{ id: "proust", label: "¿Depende de dónde venga la muestra?", message: "No: es una propiedad del compuesto (ley de Proust). El agua tiene siempre un 11,1 % de hidrógeno." }],
      },
    },
    {
      title: "Comparar minerales y abonos",
      beats: 2,
      tutor: {
        say: ["Con el porcentaje se sabe cuánto elemento útil lleva cada sustancia y se pueden comparar."],
        doubts: [{ id: "pureza", label: "¿Y si la muestra no es pura?", message: "Su composición no coincide con la teórica. Comparándolas se calcula la pureza." }],
      },
    },
    {
      title: "Saca 70 g de hierro",
      done: solved,
      tutor: {
        say: ["Necesitas 70 g de hierro. Pon la hematita pura, Fe₂O₃, que hay que tratar."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "M(Fe₂O₃) = 2 · 56 + 3 · 16 = 160 g/mol, de los que 112 g son hierro." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq1b-18" title="Composición centesimal" level="Física y Química · 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · % de cada elemento">Porcentaje en masa</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\%\,X = \dfrac{n_X \cdot A_r(X)}{M} \cdot 100" />
                    <p>n<sub>X</sub> es el número de átomos de X en la fórmula. Los porcentajes suman 100.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>CaCO₃, M = 40 + 12 + 3 · 16 = 100 g/mol: 40 % de Ca, 12 % de C y 48 % de O.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Composición centesimal del carbonato de calcio">
                    <text x={240} y={100} textAnchor="middle" fontSize={22} fill={C.ink}>
                      CaCO₃ · 100 g
                    </text>
                    {beat >= 1 ? (
                      <SplitBar
                        x0={60}
                        y={140}
                        width={360}
                        parts={[
                          { f: 0.4, label: "Ca 40 %", color: C.point },
                          { f: 0.12, label: "C 12 %", color: C.ink },
                          { f: 0.48, label: "O 48 %", color: C.derivative },
                        ]}
                      />
                    ) : (
                      <rect x={60} y={140} width={360} height={36} fill={`${C.muted}33`} stroke={C.muted} />
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · masa de un elemento">Comparar minerales y abonos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Masa de un elemento en una muestra: m = % · m<sub>muestra</sub> / 100.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La magnetita, Fe₃O₄, es algo más rica en hierro que la hematita, Fe₂O₃.</p>
                    <Note tone="blue">Al revés, los porcentajes medidos permiten hallar la fórmula empírica.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Porcentaje de hierro en la hematita y en la magnetita">
                    {[
                      { y: 100, f: FE_FRACTION, name: "Fe₂O₃" },
                      { y: 190, f: FE_FRACTION_MAGNETITE, name: "Fe₃O₄" },
                    ]
                      .filter((_, i) => i === 0 || beat >= 1)
                      .map((m) => (
                        <g key={m.name}>
                          <text x={50} y={m.y - 10} fontSize={15} fill={C.ink}>
                            {m.name}
                          </text>
                          <SplitBar
                            x0={60}
                            y={m.y}
                            width={360}
                            parts={[
                              { f: m.f, label: `Fe ${plainRelation(m.f * 100, 1).replace("= ", "")} %`, color: C.secant },
                              { f: 1 - m.f, label: "O", color: C.derivative },
                            ]}
                          />
                        </g>
                      ))}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Saca 70 g de hierro</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Necesitas 70 g de hierro. ¿Qué masa de hematita pura, Fe₂O₃, hay que tratar? (Fe = 56, O = 16)</p>
                <p className="nb-caption">Arrastra el punto de la escala: la barra del mineral crece y se ve qué parte es hierro. La raya discontinua marca 70 g.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: masa de hematita para obtener 70 gramos de hierro">
                  <line x1={60} x2={60} y1={70} y2={200} stroke={C.muted} />
                  {[0, 50, 100, 150, 200].map((t) => (
                    <text key={t} x={60 + t * PX} y={218} textAnchor="middle" fontSize={10} fill={C.muted}>
                      {`${t} g`}
                    </text>
                  ))}
                  {g > 0 && (
                    <SplitBar
                      x0={60}
                      y={110}
                      width={g * PX}
                      parts={[
                        { f: FE_FRACTION, label: g >= 40 ? "Fe" : "", color: solved ? C.tangent : C.secant },
                        { f: 1 - FE_FRACTION, label: g >= 60 ? "O" : "", color: C.derivative },
                      ]}
                    />
                  )}
                  <line x1={60 + TARGET_FE * PX} x2={60 + TARGET_FE * PX} y1={80} y2={160} stroke={C.ink} strokeDasharray="4 4" />
                  <text x={60 + TARGET_FE * PX} y={72} textAnchor="middle" fontSize={11} fill={C.ink}>
                    70 g de Fe
                  </text>
                  <text x={240} y={250} textAnchor="middle" fontSize={14} fill={solved ? C.tangent : C.ink}>
                    {`hierro: 0,7 · ${g} ${plainRelation(fe)} g`}
                  </text>
                  <Scale x0={150} y={292} width={220} min={0} max={G_MAX} step={G_STEP} value={g} label="hematita" unit="g" color={C.point} onChange={(v) => setState((s) => (s.g === v ? s : { g: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}


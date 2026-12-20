"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { QGauge } from "./L24Kc";

/** Química 2.º Bachillerato · 6 Equilibrio químico · 3. Cálculos con el grado de disociación. */

/** PCl₅ ⇌ PCl₃ + Cl₂ a 250 °C, Kc = 0,04, con 0,08 mol/L iniciales de PCl₅. */
export const KC = 0.04;
export const C0 = 0.08;
/** Reto: grado de disociación en el equilibrio → 0,5. */
export const TARGET = 0.5;

type State = { a: number; checked: boolean };
const INITIAL: State = { a: 0.1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.a === "number" && s.a >= 0.05 && s.a <= 0.95 && Math.abs(Math.round(s.a * 20) - s.a * 20) < 1e-9;
  return { a: ok ? (s.a as number) : 0.1, checked: s.checked === true };
};

export const quotient = (a: number, c0 = C0) => (c0 * a * a) / (1 - a);

export function checkAlpha(a: number) {
  const q = quotient(a);
  if (Math.abs(a - TARGET) < 1e-9) return { ok: true, message: "Conseguido: α = 0,5. Se disocia la mitad del PCl₅: quedan 0,04 mol/L de PCl₅ y se forman 0,04 de PCl₃ y 0,04 de Cl₂. Q = 0,04·0,04/0,04 = 0,04 = Kc." };
  return { ok: false, message: `Con α = ${num(a)}, Q = ${num(q, 4)}: ${q < KC ? "menor que Kc, aún se disocia más" : "mayor que Kc, se ha disociado demasiado"}.` };
}

export default function L26Disociacion() {
  const [state, setState] = useNotebookState("qui2b-26", INITIAL, validate);
  const result = state.checked ? checkAlpha(state.a) : null;
  const solved = result?.ok === true;
  const color = solved ? C.tangent : C.point;
  const a = state.a;
  const rows = [
    ["inicial", "c", "0", "0"],
    ["cambio", "−cα", "+cα", "+cα"],
    ["equilibrio", "c(1 − α)", "cα", "cα"],
  ];

  const pages: NotebookPage[] = [
    {
      title: "El grado de disociación",
      beats: 3,
      tutor: {
        say: ["α es la fracción de cada mol inicial que se ha disociado: va de 0 a 1."],
        doubts: [{ id: "porc", label: "¿Se da en tanto por ciento?", message: "A menudo: α = 0,25 es lo mismo que un 25 % disociado. En las fórmulas, siempre en tanto por uno." }],
      },
    },
    {
      title: "La tabla del equilibrio",
      beats: 3,
      tutor: {
        say: ["Escribir inicial, cambio y equilibrio en una tabla evita errores con los coeficientes."],
        doubts: [{ id: "aprox", label: "¿Cuándo puedo despreciar α?", message: "Si K es muy pequeña frente a c, α ≪ 1 y 1 − α ≈ 1. Hay que comprobar después que α sale menor que 0,05." }],
      },
    },
    {
      title: "Cuánto se disocia el PCl₅",
      done: solved,
      tutor: {
        say: ["Ajusta α hasta que el cociente de reacción coincida con Kc = 0,04."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Q = cα² / (1 − α), con c = 0,08 mol/L." }],
      },
    },
  ];

  return (
    <Notebook lessonId="qui2b-26" title="Grado de disociación" level="Química; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explorar; fracción disociada">El grado de disociación</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Cuando un compuesto se rompe en un equilibrio, como PCl₅ ⇌ PCl₃ + Cl₂, no se rompe todo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\alpha = \dfrac{\text{moles disociados}}{\text{moles iniciales}}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>De cada 10 moléculas, si 3 se disocian, α = 0,3.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Diez moléculas de las que se disocian tres">
                    {Array.from({ length: 10 }, (_, i) => {
                      const cx = 90 + (i % 5) * 75;
                      const cy = 100 + Math.floor(i / 5) * 100;
                      const split = beat >= 2 && i < 3;
                      return split ? (
                        <g key={i}>
                          <circle cx={cx - 12} cy={cy} r={13} fill={`${C.secant}66`} stroke={C.secant} />
                          <circle cx={cx + 16} cy={cy} r={8} fill={`${C.curve}66`} stroke={C.curve} />
                        </g>
                      ) : (
                        <circle key={i} cx={cx} cy={cy} r={17} fill={`${C.point}55`} stroke={C.point} />
                      );
                    })}
                    {beat >= 2 && <text x={240} y={290} textAnchor="middle" fontSize={13} fill={C.ink}>α = 3/10 = 0,3</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Demostrar; inicial, cambio, equilibrio">La tabla del equilibrio</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con concentración inicial <em>c</em>, se disocian <em>c</em>α mol/L.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="K_c = \dfrac{c\alpha \cdot c\alpha}{c(1-\alpha)} = \dfrac{c\,\alpha^2}{1-\alpha}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Al diluir (menor <em>c</em>), α aumenta: el sistema se disocia más.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla de inicial, cambio y equilibrio">
                    {["", "PCl₅", "PCl₃", "Cl₂"].map((h, j) => (
                      <text key={j} x={70 + j * 110} y={70} textAnchor="middle" fontSize={13} fill={C.muted}>{hsub(h)}</text>
                    ))}
                    {rows.map((r, i) =>
                      i <= beat ? (
                        <g key={i}>
                          {r.map((c, j) => (
                            <text key={j} x={70 + j * 110} y={130 + i * 60} textAnchor="middle" fontSize={j === 0 ? 12 : 15} fill={j === 0 ? C.muted : i === 2 ? C.point : C.ink}>{c}</text>
                          ))}
                        </g>
                      ) : null,
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Cuánto se disocia el PCl₅</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">En un recipiente de 1 L se calientan 0,08 mol de PCl₅ a 250 °C, donde Kc = 0,04. Ajusta el grado de disociación hasta el equilibrio.</p>
                <p className="nb-caption">Arrastra el punto de la escala de α; la tabla se rellena sola.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: grado de disociación del pentacloruro de fósforo">
                  {["", "PCl₅", "PCl₃", "Cl₂"].map((h, j) => (
                    <text key={j} x={70 + j * 110} y={36} textAnchor="middle" fontSize={13} fill={C.muted}>{hsub(h)}</text>
                  ))}
                  {[
                    ["inicial", C0, 0, 0],
                    ["equilibrio", C0 * (1 - a), C0 * a, C0 * a],
                  ].map((r, i) => (
                    <g key={i}>
                      {r.map((c, j) => (
                        <text key={j} x={70 + j * 110} y={76 + i * 40} textAnchor="middle" fontSize={j === 0 ? 12 : 15} fill={j === 0 ? C.muted : i === 1 ? color : C.ink}>{typeof c === "number" ? num(c, 3) : c}</text>
                      ))}
                    </g>
                  ))}
                  <text x={440} y={170} textAnchor="end" fontSize={14} fill={color}>{`Q = ${num(quotient(a), 4)}`}</text>
                  <QGauge x={70} y={210} width={340} q={quotient(a)} k={KC} color={color} />
                  <Scale x0={180} y={290} width={180} min={0.05} max={0.95} step={0.05} value={a} label="α" unit="" color={C.point} onChange={(v) => { const r = Math.round(v * 20) / 20; setState((s) => (s.a === r ? s : { a: r, checked: false })); }} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

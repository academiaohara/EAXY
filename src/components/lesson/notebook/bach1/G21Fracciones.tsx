"use client";

import { useState } from "react";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Tap } from "../eso4a/probabilidad-dibujo";
import { DEN21, NUM21, checkSimplificar } from "./algebra";

export { checkSimplificar };

type State = { pairs: [number, number][]; checked: boolean };
const INITIAL: State = { pairs: [], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const pairs = Array.isArray(s.pairs)
    ? s.pairs.filter((p): p is [number, number] => Array.isArray(p) && p.length === 2 && NUM21[p[0]] !== undefined && DEN21[p[1]] !== undefined)
    : [];
  return { pairs, checked: s.checked === true };
};

const CHIP_W = 110;
const chipX = (i: number, n: number) => 240 - (n * CHIP_W + (n - 1) * 20) / 2 + i * (CHIP_W + 20);

/** Ficha de un factor; tachada si `crossed`. */
function Chip({ x, y, text, crossed, selected, color }: { x: number; y: number; text: string; crossed: boolean; selected?: boolean; color: string }) {
  return (
    <g>
      <rect x={x} y={y} width={CHIP_W} height={50} rx={10} fill={selected ? `${C.secant}33` : crossed ? "#f3f3f3" : `${color}18`} stroke={selected ? C.secant : crossed ? "#ccc" : color} strokeWidth={selected ? 3 : 2} />
      <text x={x + CHIP_W / 2} y={y + 33} textAnchor="middle" fontSize={22} fontWeight={700} fill={crossed ? "#aaa" : color} fontFamily="Georgia, serif">
        {text}
      </text>
      {crossed && <line x1={x + 10} y1={y + 44} x2={x + CHIP_W - 10} y2={y + 6} stroke={C.secant} strokeWidth={3} />}
    </g>
  );
}

export default function G21Fracciones() {
  const [state, setState] = useNotebookState("n1b-21", INITIAL, validate);
  const [sel, setSel] = useState<number | null>(null);
  const result = state.checked ? checkSimplificar(state.pairs) : null;
  const solved = result?.ok === true;

  const numCrossed = (i: number) => state.pairs.some(([a]) => a === i);
  const denCrossed = (j: number) => state.pairs.some(([, b]) => b === j);

  const tapNum = (i: number) => {
    if (numCrossed(i)) {
      setState((s) => ({ pairs: s.pairs.filter(([a]) => a !== i), checked: false }));
      return;
    }
    setSel(sel === i ? null : i);
  };
  const tapDen = (j: number) => {
    if (denCrossed(j)) {
      setState((s) => ({ pairs: s.pairs.filter(([, b]) => b !== j), checked: false }));
      return;
    }
    if (sel === null) return;
    setState((s) => ({ pairs: [...s.pairs, [sel, j]], checked: false }));
    setSel(null);
  };

  const pages: NotebookPage[] = [
    {
      title: "Cociente de polinomios",
      beats: 3,
      tutor: {
        say: ["Una fracción algebraica es un cociente de polinomios. No está definida donde se anula el denominador."],
        doubts: [{ id: "dominio", label: "¿Por qué excluir valores?", message: "Porque no se puede dividir entre 0: en x = 0, 1/x no existe." }],
      },
    },
    {
      title: "Simplificar: factorizar y tachar",
      beats: 3,
      tutor: {
        say: ["Para simplificar se factorizan numerador y denominador y se tachan los factores iguales. Nunca se tachan sumandos."],
        doubts: [{ id: "sumandos", label: "¿Por qué no se tachan las x de x + 2 y x?", message: "Porque x + 2 es una suma: la x no es un factor del numerador." }],
      },
    },
    {
      title: "Suma, producto y cociente",
      beats: 3,
      tutor: {
        say: ["Para sumar se busca un denominador común, como con fracciones numéricas. Para multiplicar, se multiplica en línea."],
        doubts: [{ id: "dividir", label: "¿Y para dividir?", message: "Se multiplica por la fracción inversa." }],
      },
    },
    {
      title: "Reto: simplifica",
      done: solved,
      tutor: {
        say: ["Toca un factor de arriba y después el factor igual de abajo para tacharlos. Toca uno tachado para deshacer."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Solo se tachan factores idénticos." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-21" title="Fracciones algebraicas" level="1.º de Bachillerato" pages={pages} onReset={() => { setSel(null); setState(INITIAL); }}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · qué es">Cociente de polinomios</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\dfrac{x + 3}{x^2 - 4}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El denominador se anula en x = 2 y en x = −2.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">La fracción solo tiene sentido para x ≠ ±2.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fracción algebraica">
                    <Chip x={185} y={90} text="x + 3" crossed={false} color={C.curve} />
                    <line x1={140} x2={340} y1={160} y2={160} stroke={C.ink} strokeWidth={2} />
                    <Chip x={185} y={175} text="x² − 4" crossed={false} color={C.point} />
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · simplificar">Simplificar: factorizar y tachar</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">(x² − 4) / (x² − 2x)</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\dfrac{(x - 2)(x + 2)}{x(x - 2)}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se tacha el factor común (x − 2).</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="= \dfrac{x + 2}{x}, \quad x \neq 0,\; x \neq 2" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Factores tachados">
                    <Chip x={chipX(0, 2)} y={80} text="x − 2" crossed={beat >= 1} color={C.curve} />
                    <Chip x={chipX(1, 2)} y={80} text="x + 2" crossed={false} color={C.curve} />
                    <line x1={100} x2={380} y1={150} y2={150} stroke={C.ink} strokeWidth={2} />
                    <Chip x={chipX(0, 2)} y={165} text="x" crossed={false} color={C.point} />
                    <Chip x={chipX(1, 2)} y={165} text="x − 2" crossed={beat >= 1} color={C.point} />
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · operar">Suma, producto y cociente</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\dfrac{1}{x} + \dfrac{1}{x + 1} = \dfrac{(x + 1) + x}{x(x + 1)} = \dfrac{2x + 1}{x(x + 1)}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\dfrac{x}{x - 1} \cdot \dfrac{x - 1}{3} = \dfrac{x}{3}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\dfrac{x}{2} : \dfrac{x^2}{4} = \dfrac{4x}{2x^2} = \dfrac{2}{x}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Denominador común">
                    <text x={240} y={110} textAnchor="middle" fontSize={15} fill={C.muted}>
                      denominador común
                    </text>
                    <text x={240} y={160} textAnchor="middle" fontSize={30} fontWeight={700} fill={C.point} fontFamily="Georgia, serif">
                      x · (x + 1)
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Simplifica</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  (x² − 1) / (x² + x), ya factorizada. Toca un factor de arriba y luego el factor <strong>igual</strong> de abajo para tacharlos.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: simplificar tachando factores" data-notebook-interactive="true">
                  {NUM21.map((t, i) => (
                    <Tap key={t} label={`Numerador: ${t}`} pressed={numCrossed(i) || sel === i} onTap={() => tapNum(i)}>
                      <Chip x={chipX(i, NUM21.length)} y={80} text={t} crossed={numCrossed(i)} selected={sel === i} color={C.curve} />
                    </Tap>
                  ))}
                  <line x1={100} x2={380} y1={150} y2={150} stroke={ink} strokeWidth={2.4} pointerEvents="none" />
                  {DEN21.map((t, j) => (
                    <Tap key={t} label={`Denominador: ${t}`} pressed={denCrossed(j)} onTap={() => tapDen(j)}>
                      <Chip x={chipX(j, DEN21.length)} y={165} text={t} crossed={denCrossed(j)} color={C.point} />
                    </Tap>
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

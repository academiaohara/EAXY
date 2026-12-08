"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { Tap } from "../eso4a/probabilidad-dibujo";
import { RATIOS, checkGeometrica, es, geo } from "./sucesiones";

export { checkGeometrica };

type State = { a1: number; ri: number; checked: boolean };
const INITIAL: State = { a1: 1, ri: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { a1: Math.round(num(s.a1, 1, 1, 10)), ri: Math.round(num(s.ri, 1, 0, RATIOS.length - 1)), checked: s.checked === true };
};

const BASE = 230,
  U = 4.2,
  BX = 50,
  BW = 46,
  GAP = 62;
const bx = (n: number) => BX + (n - 1) * GAP;
const h = (v: number) => Math.max(-14, Math.min(52, v)) * U;

/** Barras de los primeros términos; las negativas bajan del eje. */
function GeoBars({ terms, color, targets }: { terms: number[]; color: string; targets?: Record<number, number> }) {
  return (
    <g pointerEvents="none">
      <line x1={30} x2={380} y1={BASE} y2={BASE} stroke={C.ink} />
      {targets &&
        Object.entries(targets).map(([n, v]) => (
          <rect key={n} x={bx(Number(n)) - 3} y={BASE - h(v) - 3} width={BW + 6} height={h(v) + 3} rx={5} fill="none" stroke={C.secant} strokeWidth={2} strokeDasharray="6 4" />
        ))}
      {terms.map((v, i) => (
        <g key={i}>
          <rect x={bx(i + 1)} y={v >= 0 ? BASE - h(v) : BASE} width={BW} height={Math.abs(h(v))} rx={4} fill={`${color}33`} stroke={color} />
          <text x={bx(i + 1) + BW / 2} y={v >= 0 ? BASE - h(v) - 6 : BASE - h(v) + 14} textAnchor="middle" fontSize={12} fontWeight={700} fill={color}>
            {es(v)}
          </text>
          <text x={bx(i + 1) + BW / 2} y={BASE + 16} textAnchor="middle" fontSize={11} fill={C.muted}>
            {`a${"₁₂₃₄₅₆"[i]}`}
          </text>
        </g>
      ))}
    </g>
  );
}

export default function S33Geometricas() {
  const [state, setState] = useNotebookState("n1b-33", INITIAL, validate);
  const r = RATIOS[state.ri]!;
  const result = state.checked ? checkGeometrica(state.a1, r) : null;
  const solved = result?.ok === true;
  const terms = [1, 2, 3, 4, 5].map((n) => geo(state.a1, r, n));

  const pages: NotebookPage[] = [
    {
      title: "Multiplicar siempre por lo mismo",
      beats: 3,
      tutor: {
        say: ["En una progresión geométrica cada término es el anterior multiplicado por una misma razón r."],
        doubts: [{ id: "r", label: "¿Cómo se calcula r?", message: "Dividiendo un término entre el anterior: 6 : 3 = 2." }],
      },
    },
    {
      title: "Término general",
      beats: 3,
      tutor: {
        say: ["Para llegar a aₙ desde a₁ se multiplica por r un total de n − 1 veces."],
        doubts: [{ id: "crece", label: "¿Por qué crece tan deprisa?", message: "Cada paso multiplica: con r = 2, en 10 pasos se multiplica por 1024." }],
      },
    },
    {
      title: "Aritmética frente a geométrica",
      beats: 3,
      tutor: {
        say: ["La aritmética suma lo mismo en cada paso; la geométrica multiplica. A la larga, la geométrica con r > 1 gana siempre."],
        doubts: [{ id: "suma", label: "¿Y la suma de una geométrica?", message: "Sₙ = a₁(rⁿ − 1)/(r − 1), con r ≠ 1." }],
      },
    },
    {
      title: "Reto: a₂ = 6 y a₅ = 48",
      done: solved,
      tutor: {
        say: ["Ajusta la altura de a₁ y toca la razón r hasta que las barras a₂ y a₅ llenen sus moldes punteados."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "De a₂ a a₅ hay tres pasos: 48 = 6 · r³." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-33" title="Progresiones geométricas" level="1.º de Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · razón">Multiplicar siempre por lo mismo</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Una hucha: 1 € la primera semana y cada semana el doble.</p>
                  <Reveal at={0} beat={beat}>
                    <p>1, 2, 4, 8, 16, … Razón r = 2.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="a_{n+1} = a_n \cdot r" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Con r entre 0 y 1 los términos disminuyen: 16, 8, 4, …</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Barras que se duplican">
                    <GeoBars terms={[1, 2, 4, 8, 16]} color={C.curve} />
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · fórmula">Término general</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="a_n = a_1 \cdot r^{\,n-1}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>3, 6, 12, 24, … tiene a₁ = 3 y r = 2.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="a_6 = 3 \cdot 2^5 = 96" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Barras de 2, 4, 8, 16 y 32">
                    <GeoBars terms={[2, 4, 8, 16, 32]} color={C.curve} />
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · comparar">Aritmética frente a geométrica</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Aritmética: 5, 10, 15, 20, 25 (+5).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Geométrica: 2, 4, 8, 16, 32 (· 2).</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="S_n = \dfrac{a_1 (r^n - 1)}{r - 1}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Barras aritméticas y geométricas">
                    <GeoBars terms={[5, 10, 15, 20, 25]} color={C.point} />
                    {beat >= 1 &&
                      [2, 4, 8, 16, 32].map((v, i) => (
                        <rect key={i} x={bx(i + 1) + 12} y={BASE - h(v)} width={BW - 24} height={h(v)} fill={`${C.curve}88`} pointerEvents="none" />
                      ))}
                  </svg>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">a₂ = 6 y a₅ = 48</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Arrastra la altura de <strong>a₁</strong> y toca la ficha de la <strong>razón</strong> hasta que a₂ y a₅ llenen sus moldes.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: progresión geométrica" data-notebook-interactive="true">
                  <GeoBars terms={terms} color={ink} targets={{ 2: 6, 5: 48 }} />
                  <DraggablePoint
                    x={bx(1) + BW / 2}
                    y={BASE - h(state.a1)}
                    label="Altura de a₁"
                    color={ink}
                    step={U}
                    onMove={(_, my) => setState((s) => ({ ...s, a1: Math.max(1, Math.min(10, Math.round((BASE - my) / U))), checked: false }))}
                  />
                  <Tap label={`Razón r = ${es(r)}`} pressed={false} onTap={() => setState((s) => ({ ...s, ri: (s.ri + 1) % RATIOS.length, checked: false }))}>
                    <rect x={392} y={120} width={76} height={56} rx={12} fill="#fff" stroke={C.secant} strokeWidth={2.4} />
                    <text x={430} y={145} textAnchor="middle" fontSize={12} fill={C.muted}>
                      razón
                    </text>
                    <text x={430} y={166} textAnchor="middle" fontSize={20} fontWeight={700} fill={C.secant}>
                      {`r = ${es(r)}`}
                    </text>
                  </Tap>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

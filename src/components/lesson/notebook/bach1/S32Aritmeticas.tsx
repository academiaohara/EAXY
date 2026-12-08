"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { arit, checkAritmetica, es } from "./sucesiones";

export { checkAritmetica };

type State = { a1: number; a2: number; checked: boolean };
const INITIAL: State = { a1: 1, a2: 2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { a1: Math.round(num(s.a1, 1, 0, 10)), a2: Math.round(num(s.a2, 2, 0, 12)), checked: s.checked === true };
};

const BASE = 285,
  U = 8,
  BX = 50,
  BW = 44,
  GAP = 58;
const bx = (n: number) => BX + (n - 1) * GAP;

/** Barras de los cinco primeros términos y, a la derecha, su suma apilada. */
function Bars({ terms, color, sum = true }: { terms: number[]; color: string; sum?: boolean }) {
  const total = terms.reduce((a, b) => a + b, 0);
  const cum = terms.map((_, i) => terms.slice(0, i + 1).reduce((a, b) => a + Math.max(0, b), 0));
  return (
    <g pointerEvents="none">
      <line x1={30} x2={460} y1={BASE} y2={BASE} stroke={C.ink} />
      {terms.map((v, i) => (
        <g key={i}>
          <rect x={bx(i + 1)} y={BASE - Math.min(32, Math.max(0, v)) * U} width={BW} height={Math.min(32, Math.max(0, v)) * U} rx={4} fill={`${color}33`} stroke={color} />
          <text x={bx(i + 1) + BW / 2} y={BASE - Math.min(32, Math.max(0, v)) * U - 6} textAnchor="middle" fontSize={13} fontWeight={700} fill={color}>
            {es(v)}
          </text>
          <text x={bx(i + 1) + BW / 2} y={BASE + 16} textAnchor="middle" fontSize={11} fill={C.muted}>
            {`a${"₁₂₃₄₅"[i]}`}
          </text>
        </g>
      ))}
      {sum && (
        <g>
          {terms.map((v, i) => {
            const y = BASE - cum[i]! * (U / 2.2);
            return <rect key={i} x={380} y={y} width={50} height={Math.max(0, v) * (U / 2.2)} fill={`${color}${i % 2 ? "44" : "22"}`} stroke={color} />;
          })}
          <text x={405} y={BASE - total * (U / 2.2) - 8} textAnchor="middle" fontSize={13} fontWeight={700} fill={color}>
            {`S₅ = ${es(total)}`}
          </text>
        </g>
      )}
    </g>
  );
}

export default function S32Aritmeticas() {
  const [state, setState] = useNotebookState("n1b-32", INITIAL, validate);
  const d = state.a2 - state.a1;
  const result = state.checked ? checkAritmetica(state.a1, d) : null;
  const solved = result?.ok === true;
  const terms = [1, 2, 3, 4, 5].map((n) => arit(state.a1, d, n));

  const pages: NotebookPage[] = [
    {
      title: "Sumar siempre lo mismo",
      beats: 3,
      tutor: {
        say: ["En una progresión aritmética cada término se obtiene sumando al anterior una misma cantidad d, la diferencia."],
        doubts: [{ id: "negativa", label: "¿d puede ser negativa?", message: "Sí: entonces la progresión decrece." }],
      },
    },
    {
      title: "Término general",
      beats: 3,
      tutor: {
        say: ["Para llegar a aₙ desde a₁ se suma d un total de n − 1 veces."],
        doubts: [{ id: "n-1", label: "¿Por qué n − 1 y no n?", message: "De a₁ a a₂ hay un salto; de a₁ a a₅, cuatro." }],
      },
    },
    {
      title: "La suma de los n primeros términos",
      beats: 3,
      tutor: {
        say: ["Emparejando el primero con el último, el segundo con el penúltimo… todas las parejas suman lo mismo."],
        doubts: [{ id: "gauss", label: "¿De dónde sale el truco?", message: "Se atribuye a Gauss, que sumó de niño del 1 al 100 en un momento: 50 parejas de 101." }],
      },
    },
    {
      title: "Reto: a₅ = 14 y S₅ = 40",
      done: solved,
      tutor: {
        say: ["Arrastra la altura de a₁ y de a₂ (la diferencia es su separación) hasta que a₅ = 14 y la suma de los cinco sea 40."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "S₅ = 5 · (a₁ + a₅) / 2 = 40, así que a₁ + a₅ = 16." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-32" title="Progresiones aritméticas" level="1.º de Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · diferencia">Sumar siempre lo mismo</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">7, 10, 13, 16, 19, …</p>
                  <Reveal at={0} beat={beat}>
                    <p>Cada término es el anterior más 3: d = 3.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="a_{n+1} = a_n + d" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Las barras suben siempre el mismo escalón.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Barras de 7, 10, 13, 16 y 19">
                    <Bars terms={[7, 10, 13, 16, 19]} color={C.curve} sum={false} />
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
                    <Formula tex="a_n = a_1 + (n - 1)\,d" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="a_1 = 7,\; d = 3:\quad a_5 = 7 + 4 \cdot 3 = 19" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="a_{50} = 7 + 49 \cdot 3 = 154" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuatro saltos de 3 desde a1">
                    <Bars terms={[7, 10, 13, 16, 19]} color={C.curve} sum={false} />
                    {beat >= 1 &&
                      [1, 2, 3, 4].map((k) => (
                        <path key={k} d={`M${bx(k) + BW / 2},${BASE - (4 + 3 * k) * U - 22} q29,-16 58,0`} fill="none" stroke={C.secant} strokeWidth={1.6} pointerEvents="none" />
                      ))}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · suma">La suma de los n primeros términos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>7 + 19 = 10 + 16 = 13 + 13 = 26.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="S_n = \dfrac{n\,(a_1 + a_n)}{2}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="S_5 = \dfrac{5 \cdot 26}{2} = 65" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Barras emparejadas con su copia invertida">
                    <Bars terms={[7, 10, 13, 16, 19]} color={C.curve} sum={beat >= 2} />
                    {beat >= 0 &&
                      [19, 16, 13, 10, 7].map((v, i) => (
                        <rect
                          key={i}
                          x={bx(i + 1)}
                          y={BASE - 26 * U}
                          width={BW}
                          height={v * U}
                          rx={4}
                          fill={`${C.secant}22`}
                          stroke={C.secant}
                          strokeDasharray="4 3"
                          pointerEvents="none"
                        />
                      ))}
                  </svg>
                  <p className="nb-caption">Encima de cada barra, la de la progresión al revés: todas las columnas miden 26.</p>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        const handle = (n: 1 | 2, v: number, key: "a1" | "a2", max: number) => (
          <DraggablePoint
            x={bx(n) + BW / 2}
            y={BASE - v * U}
            label={`Altura de a${n === 1 ? "₁" : "₂"}`}
            color={ink}
            step={U}
            onMove={(_, my) => setState((s) => ({ ...s, [key]: Math.max(0, Math.min(max, Math.round((BASE - my) / U))), checked: false }))}
          />
        );
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">a₅ = 14 y S₅ = 40</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Arrastra las alturas de <strong>a₁</strong> y <strong>a₂</strong>. Las demás barras siguen la misma diferencia d = {es(d)}. Consigue <strong>a₅ = 14</strong> y <strong>S₅ = 40</strong>.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: progresión aritmética" data-notebook-interactive="true">
                  <Bars terms={terms} color={ink} />
                  {handle(1, state.a1, "a1", 10)}
                  {handle(2, state.a2, "a2", 12)}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

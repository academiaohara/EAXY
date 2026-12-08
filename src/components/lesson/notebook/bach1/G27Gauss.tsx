"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { Tap } from "../eso4a/probabilidad-dibujo";
import { checkGauss, gaussRows, type Row } from "./sistemas";
import { es } from "./algebra";

export { checkGauss };

type State = { c21: number; c31: number; c32: number; checked: boolean };
const INITIAL: State = { c21: 0, c31: 0, c32: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const k = (v: unknown) => Math.round(num(v, 0, -4, 4));
  return { c21: k(s.c21), c31: k(s.c31), c32: k(s.c32), checked: s.checked === true };
};

const COLS = ["x", "y", "z", ""];

/** Matriz ampliada con los ceros bajo la diagonal resaltados. */
function Matrix({ rows, x0 = 40, y0 = 40, highlight = true }: { rows: Row[]; x0?: number; y0?: number; highlight?: boolean }) {
  return (
    <g pointerEvents="none" fontFamily="Georgia, serif">
      <path d={`M${x0 + 8},${y0 - 10} h-8 v${rows.length * 56} h8`} fill="none" stroke={C.ink} strokeWidth={1.6} />
      <path d={`M${x0 + 252},${y0 - 10} h8 v${rows.length * 56} h-8`} fill="none" stroke={C.ink} strokeWidth={1.6} />
      <line x1={x0 + 186} x2={x0 + 186} y1={y0 - 6} y2={y0 + rows.length * 56 - 14} stroke={C.muted} strokeDasharray="4 3" />
      {rows.map((r, i) =>
        r.map((v, j) => {
          const under = highlight && j < i;
          return (
            <g key={`${i}-${j}`}>
              {under && <rect x={x0 + 14 + j * 58} y={y0 + i * 56 - 4} width={40} height={34} rx={6} fill={v === 0 ? `${C.tangent}33` : `${C.secant}22`} />}
              <text x={x0 + 34 + j * 58 + (j === 3 ? 8 : 0)} y={y0 + i * 56 + 20} textAnchor="middle" fontSize={20} fill={C.ink}>
                {es(v)}
              </text>
            </g>
          );
        }),
      )}
      {COLS.slice(0, 3).map((c, j) => (
        <text key={c} x={x0 + 34 + j * 58} y={y0 - 16} textAnchor="middle" fontSize={12} fill={C.muted} fontFamily="system-ui">
          {c}
        </text>
      ))}
    </g>
  );
}

export default function G27Gauss() {
  const [state, setState] = useNotebookState("n1b-27", INITIAL, validate);
  const result = state.checked ? checkGauss(state.c21, state.c31, state.c32) : null;
  const solved = result?.ok === true;
  const rows = gaussRows(state.c21, state.c31, state.c32);

  const bump = (key: "c21" | "c31" | "c32", d: number) => setState((s) => ({ ...s, [key]: Math.max(-4, Math.min(4, s[key] + d)), checked: false }));
  const chip = (x: number, y: number, text: string, label: string, onTap: () => void) => (
    <Tap key={label} label={label} pressed={false} onTap={onTap}>
      <rect x={x} y={y} width={52} height={30} rx={8} fill="#fff" stroke={C.point} strokeWidth={2} />
      <text x={x + 26} y={y + 20} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.point}>
        {text}
      </text>
    </Tap>
  );
  const op = (k: number, name: string) => (k === 0 ? "" : `${k > 0 ? "+" : "−"} ${Math.abs(k) === 1 ? "" : `${Math.abs(k)}·`}${name}`);

  const pages: NotebookPage[] = [
    {
      title: "Escalonar un sistema",
      beats: 3,
      tutor: {
        say: ["Un sistema escalonado se resuelve de abajo arriba: la última ecuación tiene una incógnita, la anterior dos…"],
        doubts: [{ id: "matriz", label: "¿Por qué una matriz?", message: "Es el sistema sin escribir las letras: solo coeficientes y términos independientes." }],
      },
    },
    {
      title: "Transformaciones permitidas",
      beats: 3,
      tutor: {
        say: ["Se puede intercambiar filas, multiplicar una fila por un número distinto de 0 y sumar a una fila un múltiplo de otra."],
        doubts: [{ id: "cero", label: "¿Por qué no por 0?", message: "La ecuación se convertiría en 0 = 0 y se perdería información." }],
      },
    },
    {
      title: "Un ejemplo completo",
      beats: 3,
      tutor: {
        say: ["Primero se anula la x de las filas 2 y 3 con la fila 1; después, la y de la fila 3 con la nueva fila 2."],
        doubts: [{ id: "comprobar", label: "¿Cómo compruebo?", message: "Sustituye la solución en las tres ecuaciones originales." }],
      },
    },
    {
      title: "Reto: escalona la matriz",
      done: solved,
      tutor: {
        say: ["Toca las fichas para sumar o restar la fila 1 (o la 2) a otra fila. Consigue ceros en las tres casillas de debajo de la diagonal."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Para anular el 2 de la fila 2, réstale dos veces la fila 1." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-27" title="Sistemas lineales: el método de Gauss" level="1.º de Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · forma escalonada">Escalonar un sistema</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\begin{cases} x + y + z = 6 \\ \quad\;\; y + 2z = 8 \\ \qquad\;\; 3z = 9 \end{cases}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>De la última, z = 3. De la segunda, y = 8 − 6 = 2.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>De la primera, x = 6 − 2 − 3 = 1.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Matriz escalonada">
                    <Matrix
                      rows={[
                        [1, 1, 1, 6],
                        [0, 1, 2, 8],
                        [0, 0, 3, 9],
                      ]}
                      x0={90}
                      y0={90}
                    />
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · qué se puede hacer">Transformaciones permitidas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Intercambiar dos filas: F₁ ↔ F₂.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Multiplicar una fila por un número k ≠ 0: F₂ ← 3F₂.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Sumar a una fila un múltiplo de otra: F₂ ← F₂ − 2F₁.</p>
                    <Note tone="green">Ninguna cambia las soluciones del sistema.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Restar dos veces la fila 1 a la fila 2">
                    <Matrix
                      rows={
                        beat >= 2
                          ? [
                              [1, 1, 1, 6],
                              [0, -3, -1, -9],
                            ]
                          : [
                              [1, 1, 1, 6],
                              [2, -1, 1, 3],
                            ]
                      }
                      x0={90}
                      y0={110}
                    />
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · ejemplo">Un ejemplo completo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="F_2 - 2F_1,\quad F_3 - F_1" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="3F_3 + F_2: \quad -7z = -21" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="z = 3,\; y = 2,\; x = 1" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Escalonado del sistema de ejemplo">
                    <Matrix
                      rows={
                        [
                          [
                            [1, 1, 1, 6],
                            [0, -3, -1, -9],
                            [0, 1, -2, -4],
                          ],
                          [
                            [1, 1, 1, 6],
                            [0, -3, -1, -9],
                            [0, 0, -7, -21],
                          ],
                        ][Math.min(beat, 1)]!
                      }
                      x0={90}
                      y0={80}
                    />
                  </svg>
                </div>
              </div>
            </>
          );

        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Escalona la matriz</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  x + y + z = 6, 2x + 3y + z = 11, x + 2y + 3z = 14. Toca las fichas para sumar o restar filas hasta que haya <strong>ceros bajo la diagonal</strong>.
                </p>
                <p>
                  F₂ {op(state.c21, "F₁") || "(sin cambios)"} · F₃ {[op(state.c31, "F₁"), op(state.c32, "F₂")].filter(Boolean).join(" ") || "(sin cambios)"}
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: escalonar la matriz con operaciones de filas" data-notebook-interactive="true">
                  <Matrix rows={rows} x0={20} y0={70} />
                  {chip(300, 120, "− F₁", "Restar F1 a la fila 2", () => bump("c21", -1))}
                  {chip(356, 120, "+ F₁", "Sumar F1 a la fila 2", () => bump("c21", 1))}
                  {chip(300, 176, "− F₁", "Restar F1 a la fila 3", () => bump("c31", -1))}
                  {chip(356, 176, "+ F₁", "Sumar F1 a la fila 3", () => bump("c31", 1))}
                  {chip(300, 212, "− F₂", "Restar F2 a la fila 3", () => bump("c32", -1))}
                  {chip(356, 212, "+ F₂", "Sumar F2 a la fila 3", () => bump("c32", 1))}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

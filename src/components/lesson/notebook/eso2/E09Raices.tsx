"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { dec } from "../naturales-1eso/shared";

export const RADS = [20, 50, 90];
const K = 32,
  X0 = 48;
const px = (v: number) => X0 + v * K;

type State = { at: number[]; checked: boolean };
const INITIAL: State = { at: [1, 1.5, 2], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const at = Array.isArray(s.at) && s.at.length === 3 ? s.at.map((v, i) => Math.round(num(v, INITIAL.at[i]!, 0, 12) * 2) / 2) : INITIAL.at;
  return { at, checked: s.checked === true };
};

/** Reto: situar √20, √50 y √90 entre los dos enteros que les tocan. */
export function checkRoots(at: number[]) {
  for (let i = 0; i < RADS.length; i++) {
    const r = RADS[i]!;
    const n = Math.floor(Math.sqrt(r));
    if (at[i] !== n + 0.5) {
      const where = Number.isInteger(at[i]) ? `justo en el ${at[i]}` : `entre ${at[i]! - 0.5} y ${at[i]! + 0.5}`;
      return { ok: false, message: `√${r} no está ${where}: ${n}² = ${n * n} y ${n + 1}² = ${(n + 1) ** 2}.` };
    }
  }
  return { ok: true, message: "Conseguido: √20 entre 4 y 5, √50 entre 7 y 8, √90 entre 9 y 10. Sus raíces enteras son 4, 7 y 9." };
}

export default function E09Raices() {
  const [state, setState] = useNotebookState("n2e-09", INITIAL, validate);
  const result = state.checked ? checkRoots(state.at) : null;

  const pages: NotebookPage[] = [
    {
      title: "Inversa del cuadrado",
      beats: 2,
      tutor: { say: ["La raíz cuadrada deshace el cuadrado: del área de un cuadrado saca su lado."], doubts: [{ id: "nombre", label: "¿Cómo se llama cada parte?", message: "En √49 = 7, el 49 es el radicando y el 7, la raíz." }] },
    },
    {
      title: "Cuadrados perfectos",
      beats: 1,
      tutor: { say: ["Los cuadrados perfectos son los cuadrados de los naturales: tienen raíz exacta."], doubts: [{ id: "acaba", label: "¿Cómo los reconozco?", message: "Ningún cuadrado perfecto acaba en 2, 3, 7 u 8. Pero acabar en otra cifra no basta." }] },
    },
    {
      title: "Raíces de enteros",
      beats: 2,
      tutor: { say: ["Un radicando positivo tiene dos raíces opuestas; uno negativo, ninguna."], doubts: [{ id: "neg", label: "¿Por qué no hay raíz de −49?", message: "Porque todo número al cuadrado da positivo o 0: ningún entero al cuadrado da −49." }] },
    },
    {
      title: "Raíz entera",
      beats: 2,
      tutor: { say: ["Si el radicando no es un cuadrado perfecto, su raíz está entre dos enteros."], doubts: [{ id: "resto", label: "¿Qué es el resto?", message: "Lo que sobra: 50 − 7² = 1." }] },
    },
    {
      title: "Reto: raíces en la recta",
      done: result?.ok === true,
      tutor: { say: ["Arrastra cada raíz al tramo de la recta que le corresponde."], doubts: [{ id: "pista", label: "Dame una pista", message: "Busca los cuadrados perfectos que rodean al radicando: 16 < 20 < 25, así que 4 < √20 < 5." }] },
    },
  ];

  return (
    <Notebook lessonId="n2e-09" title="Las raíces" level="2.º de ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0) {
          const u = 30;
          return (
            <>
              <PageHeading eyebrow="Explicar · del área al lado">Inversa del cuadrado</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un cuadrado de lado 7 tiene 7² = 49 casillas.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Al revés: si un cuadrado tiene 49 casillas, su lado es la raíz cuadrada.</p>
                    <Formula tex="\sqrt{49} = 7 \quad \text{porque} \quad 7^2 = 49" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuadrado de siete por siete">
                    {Array.from({ length: 49 }, (_, i) => (
                      <rect key={i} x={135 + (i % 7) * u} y={30 + Math.floor(i / 7) * u} width={u} height={u} fill={`${C.curve}33`} stroke={C.curve} strokeWidth={1} />
                    ))}
                    <text x={135 + 3.5 * u} y={30 + 7 * u + 24} textAnchor="middle" fontSize={16} fill={beat >= 1 ? C.secant : C.ink}>
                      {beat >= 1 ? "√49 = 7" : "7"}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · raíz exacta">Cuadrados perfectos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>1, 4, 9, 16, 25, 36, 49, 64, 81, 100… son cuadrados perfectos: se pueden colocar en un cuadrado sin que sobre nada.</p>
                  <Note tone="green">Entre dos cuadrados perfectos seguidos, n² y (n + 1)², ningún número tiene raíz exacta.</Note>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuadrados de lado 1 a 5">
                    {[1, 2, 3, 4, 5].map((n, k) => {
                      const u = 16;
                      const x = 30 + [0, 26, 70, 132, 214][k]!;
                      return (
                        <g key={n}>
                          <rect x={x} y={250 - n * u} width={n * u} height={n * u} fill={`${C.curve}33`} stroke={C.curve} strokeWidth={1.6} />
                          <text x={x + (n * u) / 2} y={274} textAnchor="middle" fontSize={14} fill={C.ink}>
                            {n * n}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · dos, una o ninguna">Raíces de enteros</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>7² = 49 y también (−7)² = 49. El 49 tiene dos raíces cuadradas, opuestas:</p>
                    <Formula tex="\sqrt{49} = \pm 7" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Ningún entero al cuadrado da negativo: −49 no tiene raíz cuadrada. El 0 tiene solo una: 0.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dos raíces opuestas de 49">
                    <line x1={30} x2={450} y1={160} y2={160} stroke={C.ink} strokeWidth={1.6} />
                    {Array.from({ length: 15 }, (_, i) => i - 7).map((v) => (
                      <g key={v}>
                        <line x1={240 + v * 28} x2={240 + v * 28} y1={154} y2={166} stroke={C.ink} />
                        <text x={240 + v * 28} y={186} textAnchor="middle" fontSize={11} fill={C.muted}>
                          {v < 0 ? `−${-v}` : v}
                        </text>
                      </g>
                    ))}
                    <circle cx={240 + 7 * 28} cy={160} r={8} fill={C.curve} />
                    <circle cx={240 - 7 * 28} cy={160} r={8} fill={C.derivative} />
                    <text x={240 + 7 * 28} y={130} textAnchor="middle" fontSize={15} fill={C.curve}>
                      7² = 49
                    </text>
                    <text x={240 - 7 * 28} y={130} textAnchor="middle" fontSize={15} fill={C.derivative}>
                      (−7)² = 49
                    </text>
                    {beat >= 1 && (
                      <text x={240} y={250} textAnchor="middle" fontSize={16} fill={C.muted}>
                        √−49: no existe
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Explicar · entre dos cuadrados">Raíz entera</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>50 está entre 49 = 7² y 64 = 8². Su raíz está entre 7 y 8.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      La <strong>raíz entera</strong> es 7, y sobra 1: 50 = 7² + 1. La calculadora da √50 ≈ {dec(Math.sqrt(50), 2)}.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Raíz de 50 entre 7 y 8">
                    <line x1={px(0)} x2={px(12)} y1={160} y2={160} stroke={C.ink} strokeWidth={1.6} />
                    {Array.from({ length: 13 }, (_, i) => (
                      <g key={i}>
                        <line x1={px(i)} x2={px(i)} y1={154} y2={166} stroke={C.ink} />
                        <text x={px(i)} y={186} textAnchor="middle" fontSize={12} fill={C.ink}>
                          {i}
                        </text>
                        <text x={px(i)} y={140} textAnchor="middle" fontSize={10} fill={C.muted}>
                          {i * i}
                        </text>
                      </g>
                    ))}
                    <rect x={px(7)} y={150} width={K} height={20} fill={`${C.secant}44`} />
                    {beat >= 1 && <circle cx={px(Math.sqrt(50))} cy={160} r={6} fill={C.point} />}
                    <text x={px(0) - 6} y={140} textAnchor="end" fontSize={10} fill={C.muted}>
                      n²
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reto: raíces en la recta</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Arrastra cada raíz al tramo de la recta donde está.</p>
                <p className="nb-caption">Cada marca se coloca en un tramo entre dos enteros, o encima de un entero.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: tres raíces sobre la recta">
                  <line x1={px(0)} x2={px(12)} y1={270} y2={270} stroke={C.ink} strokeWidth={1.8} />
                  {Array.from({ length: 13 }, (_, i) => (
                    <g key={i} pointerEvents="none">
                      <line x1={px(i)} x2={px(i)} y1={40} y2={276} stroke="#bed0e3" />
                      <text x={px(i)} y={294} textAnchor="middle" fontSize={13} fill={C.ink}>
                        {i}
                      </text>
                    </g>
                  ))}
                  {RADS.map((r, i) => {
                    const y = 80 + i * 70;
                    const color = solved ? C.tangent : C.point;
                    return (
                      <g key={r}>
                        <line x1={px(0)} x2={px(12)} y1={y} y2={y} stroke={C.muted} strokeDasharray="4 4" pointerEvents="none" />
                        <text x={px(state.at[i]!)} y={y - 18} textAnchor="middle" fontSize={15} fontWeight={600} fill={color} stroke="#fffef7" strokeWidth={4} paintOrder="stroke" pointerEvents="none">
                          √{r}
                        </text>
                        <DraggablePoint
                          x={px(state.at[i]!)}
                          y={y}
                          label={`Raíz de ${r}`}
                          color={color}
                          step={K / 2}
                          onMove={(mx) => setState((s) => ({ at: s.at.map((v, j) => (j === i ? Math.max(0, Math.min(12, Math.round(((mx - X0) / K) * 2) / 2)) : v)), checked: false }))}
                        />
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

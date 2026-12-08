"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";

const N = 36;
export const divisors = (n: number) => Array.from({ length: n }, (_, i) => i + 1).filter((d) => n % d === 0);

/** `on[d − 1]`: el divisor d ya está anotado. `w`: fichas por fila del rectángulo que se prueba. */
type State = { on: boolean[]; w: number; checked: boolean };
const INITIAL: State = { on: Array.from({ length: N }, () => false), w: 5, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const on = Array.isArray(s.on) && s.on.length === N ? s.on.map((v) => v === true) : INITIAL.on;
  return { on, w: Math.round(num(s.w, INITIAL.w, 1, N)), checked: s.checked === true };
};

/** Reto: encontrar todos los divisores de 36 formando rectángulos con 36 fichas. */
export function checkDivisors(on: boolean[]) {
  const wrong = on.findIndex((v, i) => v && N % (i + 1) !== 0);
  if (wrong >= 0) {
    const d = wrong + 1,
      r = N % d;
    return { ok: false, message: `${d} no es divisor de 36: en filas de ${d} ${r === 1 ? "sobra 1 ficha" : `sobran ${r} fichas`}. Borra lo anotado y prueba otros anchos.` };
  }
  const marked = on.filter(Boolean).length;
  const total = divisors(N).length;
  if (marked === 0) return { ok: false, message: "Todavía no has anotado ningún rectángulo." };
  if (marked < total) return { ok: false, message: `Los ${marked} divisores anotados son correctos, pero faltan rectángulos. Prueba otros anchos de fila, también los muy estrechos y los muy anchos.` };
  return { ok: true, message: "Conseguido: Div(36) = {1, 2, 3, 4, 6, 9, 12, 18, 36}. Cada rectángulo da una pareja de divisores cuyo producto es 36; el cuadrado 6 · 6 da uno solo." };
}

/** Fichas en filas de `per`: las que no completan fila quedan sueltas. */
function Rows({ x, y, n, per, color }: { x: number; y: number; n: number; per: number; color: string }) {
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const full = i < Math.floor(n / per) * per;
        return <circle key={i} cx={x + (i % per) * 28} cy={y + Math.floor(i / per) * 28} r={11} fill={full ? `${color}55` : "#fffef7"} stroke={full ? color : C.derivative} strokeWidth={1.8} />;
      })}
    </g>
  );
}

export default function E01Divisibilidad() {
  const [state, setState] = useNotebookState("n2e-01", INITIAL, validate);
  const result = state.checked ? checkDivisors(state.on) : null;

  const pages: NotebookPage[] = [
    {
      title: "La relación de divisibilidad",
      beats: 2,
      tutor: {
        say: ["Un número es divisible entre otro cuando la división es exacta: el resto es 0."],
        doubts: [
          {
            id: "palabras",
            label: "¿Múltiplo o divisor?",
            message: "Son la misma relación vista desde los dos lados: 12 es múltiplo de 3 y 3 es divisor de 12.",
          },
        ],
      },
    },
    {
      title: "Los múltiplos",
      beats: 2,
      tutor: {
        say: ["Los múltiplos de un número se obtienen multiplicándolo por 0, 1, 2, 3…"],
        doubts: [
          {
            id: "cero",
            label: "¿El 0 es múltiplo?",
            message: "Sí: 0 = 4 · 0. El 0 es múltiplo de todos los números.",
          },
        ],
      },
    },
    {
      title: "Sumar múltiplos",
      beats: 2,
      tutor: {
        say: ["Si juntas dos grupos que se reparten en paquetes de 4, el total también se reparte en paquetes de 4."],
        doubts: [
          {
            id: "resta",
            label: "¿Y con la resta?",
            message: "También: 20 − 12 = 8, múltiplo de 4.",
          },
        ],
      },
    },
    {
      title: "Los divisores",
      beats: 2,
      tutor: {
        say: ["Cada rectángulo de 12 fichas da dos divisores: sus lados."],
        doubts: [
          {
            id: "pares",
            label: "¿Por qué van por parejas?",
            message: "Si 12 : 3 = 4, entonces 12 : 4 = 3. Cada divisor trae a su compañero.",
          },
        ],
      },
    },
    {
      title: "Reto: los divisores de 36",
      done: result?.ok === true,
      tutor: {
        say: ["Coloca las 36 fichas en filas iguales. Cada rectángulo sin fichas sueltas da dos divisores: las fichas por fila y el número de filas."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Prueba filas de 1, 2, 3… fichas. Cuando no sobre ninguna, anota el rectángulo: el número de filas también es divisor.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook lessonId="n2e-01" title="Divisibilidad: múltiplos y divisores" level="2.º de ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · división exacta">La relación de divisibilidad</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>12 fichas en filas de 3: 4 filas completas, no sobra ninguna.</p>
                    <Formula tex="12 : 3 = 4 \quad \text{resto } 0" />
                    <p>12 es <strong>múltiplo</strong> de 3 y 3 es <strong>divisor</strong> de 12.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>14 fichas en filas de 3: sobran 2. La división no es exacta: 14 no es múltiplo de 3.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Doce fichas en filas de tres y catorce con dos sobrantes">
                    <Rows x={80} y={70} n={12} per={3} color={C.curve} />
                    <text x={108} y={40} textAnchor="middle" fontSize={15} fill={C.ink}>
                      12
                    </text>
                    {beat >= 1 && (
                      <>
                        <Rows x={300} y={70} n={14} per={3} color={C.curve} />
                        <text x={328} y={40} textAnchor="middle" fontSize={15} fill={C.ink}>
                          14
                        </text>
                        <text x={360} y={218} fontSize={14} fill={C.derivative}>
                          sobran 2
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1) {
          const x0 = 40,
            k = 10;
          return (
            <>
              <PageHeading eyebrow="Explicar · multiplicar por 0, 1, 2…">Los múltiplos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Los múltiplos de 4 se obtienen saltando de 4 en 4 desde el 0:</p>
                    <Formula tex="0,\ 4,\ 8,\ 12,\ 16,\ 20,\ \ldots" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Note tone="green">Un número tiene infinitos múltiplos. Todo número es múltiplo de 1 y de sí mismo.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Saltos de cuatro en cuatro sobre la recta">
                    <line x1={x0} x2={x0 + 40 * k + 10} y1={200} y2={200} stroke={C.ink} strokeWidth={1.8} />
                    {Array.from({ length: 41 }, (_, i) => (
                      <line key={i} x1={x0 + i * k} x2={x0 + i * k} y1={i % 4 === 0 ? 192 : 196} y2={i % 4 === 0 ? 208 : 204} stroke={C.ink} strokeWidth={i % 4 === 0 ? 1.6 : 1} />
                    ))}
                    {Array.from({ length: 11 }, (_, j) => (
                      <text key={j} x={x0 + j * 4 * k} y={228} textAnchor="middle" fontSize={12} fill={C.ink}>
                        {j * 4}
                      </text>
                    ))}
                    {Array.from({ length: beat >= 1 ? 10 : 5 }, (_, j) => (
                      <path key={j} d={`M${x0 + j * 4 * k},200 Q${x0 + (j * 4 + 2) * k},150 ${x0 + (j + 1) * 4 * k},200`} fill="none" stroke={C.secant} strokeWidth={2.2} />
                    ))}
                    {beat >= 1 && (
                      <text x={x0 + 40 * k + 14} y={190} fontSize={16} fill={C.secant}>
                        …
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 2) {
          const pack = (x: number, y: number, n: number, color: (i: number) => string) =>
            Array.from({ length: n }, (_, i) => (
              <rect key={i} x={x + i * 13 + Math.floor(i / 4) * 6} y={y} width={11} height={26} fill={`${color(i)}55`} stroke={color(i)} strokeWidth={1.2} />
            ));
          return (
            <>
              <PageHeading eyebrow="Explicar · una propiedad">Sumar múltiplos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>12 y 20 son múltiplos de 4: se reparten en paquetes de 4. Juntos, 32, también.</p>
                    <Formula tex="12 + 20 = 32 = 4 \cdot 8" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si se suma un número que no es múltiplo de 4, quedan sueltas: 12 + 7 = 19 no es múltiplo de 4.</p>
                    <Note tone="red">Múltiplo + no múltiplo nunca da múltiplo.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Paquetes de cuatro al sumar múltiplos">
                    <text x={12} y={30} fontSize={14} fill={C.ink}>
                      12
                    </text>
                    <g>{pack(12, 38, 12, () => C.curve)}</g>
                    <text x={12} y={90} fontSize={14} fill={C.ink}>
                      20
                    </text>
                    <g>{pack(12, 98, 20, () => C.secant)}</g>
                    <text x={12} y={150} fontSize={14} fill={C.ink}>
                      12 + 20 = 32: 8 paquetes de 4
                    </text>
                    <g>{pack(12, 158, 32, (i) => (i < 12 ? C.curve : C.secant))}</g>
                    {beat >= 1 && (
                      <>
                        <text x={12} y={226} fontSize={14} fill={C.derivative}>
                          12 + 7 = 19: 4 paquetes y sobran 3
                        </text>
                        <g>{pack(12, 234, 19, (i) => (i < 12 ? C.curve : C.derivative))}</g>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 3) {
          const u = 18;
          const rects = [
            { w: 12, h: 1, x: 30, y: 40 },
            { w: 6, h: 2, x: 30, y: 100 },
            { w: 4, h: 3, x: 200, y: 100 },
          ];
          return (
            <>
              <PageHeading eyebrow="Explicar · rectángulos de 12">Los divisores</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Las 12 fichas se pueden colocar en 1 fila de 12, 2 de 6 o 3 de 4. Los lados de cada rectángulo son divisores de 12.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\text{Div}(12) = \{1, 2, 3, 4, 6, 12\}" />
                    <Note tone="green">Un número tiene pocos divisores. Si es mayor que 1, al menos dos: el 1 y él mismo.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Rectángulos de doce fichas">
                    {rects.map((r) => (
                      <g key={r.w}>
                        {Array.from({ length: r.w * r.h }, (_, i) => (
                          <rect key={i} x={r.x + (i % r.w) * u} y={r.y + Math.floor(i / r.w) * u} width={u} height={u} fill={`${C.curve}44`} stroke={C.curve} strokeWidth={1} />
                        ))}
                        <text x={r.x + r.w * u + 10} y={r.y + (r.h * u) / 2 + 5} fontSize={14} fill={C.ink}>
                          {r.h} · {r.w}
                        </text>
                      </g>
                    ))}
                    {beat >= 1 &&
                      [1, 2, 3, 4, 6, 12].map((d, i) => (
                        <g key={d}>
                          <circle cx={60 + i * 62} cy={250} r={20} fill={`${C.secant}44`} stroke={C.secant} strokeWidth={1.8} />
                          <text x={60 + i * 62} y={256} textAnchor="middle" fontSize={16} fill={C.ink}>
                            {d}
                          </text>
                        </g>
                      ))}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        const w = state.w;
        const cell = 11,
          X0 = 66,
          Y0 = 70;
        const full = Math.floor(N / w),
          loose = N % w;
        const found = state.on.flatMap((v, k) => (v ? [k + 1] : []));
        const note = () =>
          setState((s) => {
            const on = [...s.on];
            on[s.w - 1] = true;
            if (N % s.w === 0) on[N / s.w - 1] = true;
            return { ...s, on, checked: false };
          });
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reto: los divisores de 36</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Coloca las 36 fichas en filas iguales. Arrastra el asa para cambiar cuántas van en cada fila.</p>
                <p className="nb-caption">Si no sobra ninguna, el rectángulo da dos divisores: las fichas por fila y el número de filas. Anota todos los rectángulos.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={note}>
                    Anotar este rectángulo
                  </button>
                  <button type="button" disabled={found.length === 0} onClick={() => setState((s) => ({ ...s, on: INITIAL.on, checked: false }))}>
                    Borrar lo anotado
                  </button>
                </div>
                <p>
                  Anotados: <strong>{found.length ? found.join(", ") : "ninguno"}</strong>
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 480" role="img" aria-label={`Reto: 36 fichas en filas de ${w}`}>
                  <text x={X0} y={Y0 - 38} fontSize={14} fontWeight={600} fill={C.point} pointerEvents="none">
                    Filas de {w}
                  </text>
                  <line x1={X0} x2={X0 + N * cell} y1={Y0 - 16} y2={Y0 - 16} stroke={C.muted} strokeDasharray="3 4" pointerEvents="none" />
                  {full > 0 && <rect x={X0 - 3} y={Y0 - 3} width={w * cell + 6} height={full * cell + 6} rx={4} fill="none" stroke={C.curve} strokeWidth={1.4} pointerEvents="none" />}
                  <g pointerEvents="none">
                    {Array.from({ length: N }, (_, i) => {
                      const inRect = i < full * w;
                      return (
                        <circle
                          key={i}
                          cx={X0 + (i % w) * cell + cell / 2}
                          cy={Y0 + Math.floor(i / w) * cell + cell / 2}
                          r={4.2}
                          fill={inRect ? `${C.curve}55` : "#fffef7"}
                          stroke={inRect ? C.curve : C.derivative}
                          strokeWidth={1.4}
                        />
                      );
                    })}
                  </g>
                  {loose > 0 && (
                    <text x={X0 + loose * cell + 10} y={Y0 + full * cell + cell / 2 + 5} fontSize={13} fill={C.derivative} pointerEvents="none">
                      {loose === 1 ? "sobra 1" : `sobran ${loose}`}
                    </text>
                  )}
                  <DraggablePoint
                    x={X0 + w * cell}
                    y={Y0 - 16}
                    label={`Fichas por fila: ${w}`}
                    color={C.point}
                    step={cell}
                    onMove={(mx) => {
                      const next = Math.max(1, Math.min(N, Math.round((mx - X0) / cell)));
                      setState((s) => (s.w === next ? s : { ...s, w: next, checked: false }));
                    }}
                  />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

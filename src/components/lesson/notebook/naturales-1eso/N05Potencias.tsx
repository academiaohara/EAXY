"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { IsoCube } from "./shared";

type State = { side: number; checked: boolean };
const INITIAL: State = { side: 2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { side: Math.round(num(s.side, 2, 1, 6)), checked: s.checked === true };
};

/** Reto: una caja cúbica en la que caben exactamente 64 cubitos. */
export function checkCube(side: number) {
  const v = side ** 3;
  if (side === 4)
    return { ok: true, message: "Conseguido: 4³ = 4 · 4 · 4 = 64. Una capa de 16 cubitos, y 4 capas." };
  return {
    ok: false,
    message:
      v < 64
        ? `Con arista ${side} caben ${side}³ = ${v} cubitos: faltan. Agranda la caja.`
        : `Con arista ${side} caben ${side}³ = ${v} cubitos: sobran. Achica la caja.`,
  };
}

export default function N05Potencias() {
  const [state, setState] = useNotebookState("n1e-05", INITIAL, validate);
  const result = state.checked ? checkCube(state.side) : null;

  const pages: NotebookPage[] = [
    {
      title: "Base y exponente",
      beats: 3,
      tutor: {
        say: ["Una potencia es una multiplicación de factores iguales. El exponente dice cuántos hay."],
        doubts: [
          {
            id: "leer",
            label: "¿Cómo se lee 2⁵?",
            message: "«Dos elevado a cinco» o «dos a la quinta».",
          },
          {
            id: "error",
            label: "¿No es 2 · 5?",
            message: "No. 2 · 5 = 10, pero 2⁵ = 2 · 2 · 2 · 2 · 2 = 32.",
            detail: ["El exponente cuenta factores; no multiplica a la base."],
          },
        ],
      },
    },
    {
      title: "Cuadrado y cubo",
      beats: 3,
      tutor: {
        say: ["Exponente 2: un cuadrado. Exponente 3: un cubo. De ahí vienen los nombres."],
        doubts: [
          {
            id: "unidades",
            label: "¿Por qué m² y m³?",
            message: "El área se cuenta en cuadraditos y el volumen en cubitos.",
          },
        ],
      },
    },
    {
      title: "Calcular una potencia",
      beats: 3,
      tutor: {
        say: ["Se multiplica paso a paso: cada vez, el resultado anterior por la base."],
        doubts: [
          {
            id: "calculadora",
            label: "¿Y con calculadora?",
            message: "Base, tecla xʸ (o ^), exponente y =.",
          },
          {
            id: "uno",
            label: "¿Cuánto vale 3¹?",
            message: "3¹ = 3: un solo factor.",
          },
        ],
      },
    },
    {
      title: "Reto: una caja de 64 cubitos",
      done: result?.ok === true,
      tutor: {
        say: ["Agranda o achica la caja cúbica hasta que quepan exactamente 64 cubitos de 1 cm³."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Cuenta por capas: la de abajo tiene arista · arista cubitos, y hay tantas capas como la arista.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-05"
      title="Potencias"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const rows = beat === 0 ? 2 : 5;
          return (
            <>
              <PageHeading eyebrow="Explicar · factores iguales">Base y exponente</PageHeading>
              <div className="nb-columns">
                <div>
                  <Formula tex={String.raw`2^5 = \underbrace{2\cdot2\cdot2\cdot2\cdot2}_{5\ \text{factores}} = 32`} />
                  <Reveal at={0} beat={beat}>
                    <p>
                      La <strong>base</strong> (2) es el factor que se repite. El <strong>exponente</strong> (5), cuántas
                      veces aparece.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cada factor más duplica lo que había: 2, 4, 8, 16, 32.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">2⁵ no es 2 · 5 = 10. El exponente dice cuántos factores hay.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Filas de cuadraditos que se duplican: 2, 4, 8, 16 y 32">
                    {Array.from({ length: rows }, (_, r) => {
                      const count = 2 ** (r + 1);
                      return (
                        <g key={r}>
                          <text x={18} y={44 + r * 46} fontSize={16} fill={C.muted}>
                            {`2${["¹", "²", "³", "⁴", "⁵"][r]}`}
                          </text>
                          {Array.from({ length: count }, (_, k) => (
                            <rect key={k} x={60 + k * 11.5} y={28 + r * 46} width={9} height={22} rx={1.5} fill={C.curve} />
                          ))}
                          <text x={60 + count * 11.5 + 8} y={44 + r * 46} fontSize={16} fontWeight={600} fill={C.ink}>
                            {count}
                          </text>
                        </g>
                      );
                    })}
                    {beat >= 2 && (
                      <g>
                        <text x={18} y={290} fontSize={16} fill={C.derivative}>
                          2 · 5
                        </text>
                        {Array.from({ length: 10 }, (_, k) => (
                          <rect key={k} x={60 + k * 11.5} y={274} width={9} height={22} rx={1.5} fill={C.derivative} />
                        ))}
                        <text x={60 + 10 * 11.5 + 8} y={290} fontSize={16} fontWeight={600} fill={C.derivative}>
                          10
                        </text>
                      </g>
                    )}
                  </svg>
                  <p className="nb-caption">Cada fila tiene el doble que la anterior.</p>
                </div>
              </div>
            </>
          );
        }
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · exponentes 2 y 3">Cuadrado y cubo</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Con base 3:</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="3^2 = 3 \cdot 3 = 9" />
                    <p className="nb-caption">«Tres al cuadrado»: los cuadraditos de un cuadrado de lado 3.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="3^3 = 3 \cdot 3 \cdot 3 = 27" />
                    <p className="nb-caption">«Tres al cubo»: los cubitos de un cubo de arista 3. Tres capas de 9.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">El área de un cuadrado es lado². El volumen de un cubo es arista³.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un cuadrado de 3 por 3 y un cubo de 3 por 3 por 3">
                    <g>
                      {Array.from({ length: 9 }, (_, k) => (
                        <rect key={k} x={40 + (k % 3) * 42} y={110 + Math.floor(k / 3) * 42} width={42} height={42} fill="#1d5bbf22" stroke={C.curve} />
                      ))}
                      <text x={103} y={268} textAnchor="middle" fontSize={17} fontWeight={600} fill={C.curve}>
                        3² = 9
                      </text>
                    </g>
                    {beat >= 1 && (
                      <g>
                        <IsoCube x={270} y={130} n={3} u={40} color={C.secant} />
                        <text x={360} y={268} textAnchor="middle" fontSize={17} fontWeight={600} fill={C.secant}>
                          3³ = 27
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2) {
          const chain = [1, 3, 9, 27, 81];
          const shown = beat === 0 ? 2 : beat === 1 ? 4 : 5;
          return (
            <>
              <PageHeading eyebrow="Explicar · paso a paso">Calcular una potencia</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">3⁴: cuatro factores 3.</p>
                  {[
                    ["3^4 = 3 \\cdot 3 \\cdot 3 \\cdot 3", "Se escribe el producto."],
                    ["= 9 \\cdot 3 \\cdot 3 = 27 \\cdot 3", "Se multiplica de izquierda a derecha."],
                    ["= 81", "Cuatro veces «por 3»."],
                  ].map(([tex, why], i) => (
                    <Reveal key={i} at={i} beat={beat}>
                      <div className="nb-step" data-current={i === beat || undefined}>
                        <Formula tex={tex!} />
                        <p className="nb-caption">{why}</p>
                      </div>
                    </Reveal>
                  ))}
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cadena 1, 3, 9, 27, 81 multiplicando por 3">
                    {chain.slice(0, shown).map((v, i) => (
                      <g key={i}>
                        <circle cx={50 + i * 95} cy={160} r={30} fill={i === shown - 1 ? "#f5d85a66" : "#1d5bbf14"} stroke={C.curve} strokeWidth={1.6} />
                        <text x={50 + i * 95} y={167} textAnchor="middle" fontSize={20} fontWeight={600} fill={C.ink}>
                          {v}
                        </text>
                        {i > 0 && (
                          <>
                            <path d={`M${50 + (i - 1) * 95 + 32},${160} H${50 + i * 95 - 34}`} stroke={C.secant} strokeWidth={2} />
                            <path d={`M${50 + i * 95 - 32},${160} l-8,-4 v8 z`} fill={C.secant} />
                            <text x={50 + (i - 0.5) * 95} y={148} textAnchor="middle" fontSize={15} fill={C.secant}>
                              · 3
                            </text>
                          </>
                        )}
                      </g>
                    ))}
                  </svg>
                  <p className="nb-caption">Cada flecha es un factor 3. Cuatro flechas: 3⁴.</p>
                </div>
              </div>
            </>
          );
        }
        const n = state.side;
        const u = 28;
        const x0 = 90;
        const y0 = 270 - n * u;
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Una caja de 64 cubitos</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Arrastra la esquina A para cambiar la arista de la caja cúbica. Tienen que caber exactamente 64
                  cubitos de 1 cm³.
                </p>
                <p className="nb-caption">La arista cambia de 1 cm en 1 cm.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: caja cúbica de arista variable">
                  <IsoCube x={x0} y={y0} n={n} u={u} color={solved ? C.tangent : C.curve} />
                  <text x={x0 + (n * u) / 2} y={292} textAnchor="middle" fontSize={15} fill={C.muted}>
                    arista {n} cm
                  </text>
                  <text x={x0 - 12} y={y0 + 5} textAnchor="end" fontSize={15} fontWeight={600} fill={C.point}>
                    A
                  </text>
                  <DraggablePoint
                    x={x0}
                    y={y0}
                    label="A"
                    color={C.point}
                    step={u}
                    onMove={(_, py) => {
                      const next = Math.round((270 - py) / u);
                      setState((s) => ({ ...s, side: Math.max(1, Math.min(6, next)), checked: false }));
                    }}
                  />
                </svg>
                <p className="nb-caption">Sube A para agrandar la caja; bájala para achicarla.</p>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

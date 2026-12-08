"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { checkTabla } from "./comb";

export { checkTabla };

type State = { cols: number; rows: number; checked: boolean };
const INITIAL: State = { cols: 3, rows: 3, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { cols: Math.round(num(s.cols, 3, 1, 9)), rows: Math.round(num(s.rows, 3, 1, 6)), checked: s.checked === true };
};

const CELL = 40,
  X0 = 60,
  Y0 = 280;

const SHIRTS = ["#e74c3c", "#3498db", "#f1c40f"];
const PANTS = ["#34495e", "#8d6e63"];

/** Camiseta y pantalón dibujados en (x, y). */
function Outfit({ x, y, shirt, pants }: { x: number; y: number; shirt: string; pants: string }) {
  return (
    <g pointerEvents="none">
      {shirt !== "none" && <path d={`M${x - 14},${y - 18} l8,-6 h12 l8,6 l-4,8 h-4 v14 h-12 v-14 h-4 z`} fill={shirt} stroke={C.ink} strokeWidth={1} />}
      {pants !== "none" && <path d={`M${x - 8},${y + 4} h16 l2,22 h-7 l-3,-14 l-3,14 h-7 z`} fill={pants} stroke={C.ink} strokeWidth={1} />}
    </g>
  );
}

export default function B23CombQueEs() {
  const [state, setState] = useNotebookState("n4b-23", INITIAL, validate);
  const result = state.checked ? checkTabla(state.cols, state.rows) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Contar agrupaciones",
      beats: 3,
      tutor: {
        say: ["La combinatoria cuenta cuántas agrupaciones se pueden formar sin tener que escribirlas todas."],
        doubts: [{ id: "listar", label: "¿Por qué no hacer la lista?", message: "Con pocos elementos se puede, pero el número crece muy deprisa." }],
      },
    },
    {
      title: "El principio de multiplicación",
      beats: 3,
      tutor: {
        say: ["Si una elección se hace en pasos, el total es el producto de las opciones de cada paso."],
        doubts: [{ id: "sumar", label: "¿Por qué multiplicar y no sumar?", message: "Porque cada opción del primer paso se combina con todas las del segundo." }],
      },
    },
    {
      title: "Pasos independientes",
      beats: 3,
      tutor: {
        say: ["El principio vale aunque los pasos sean de cosas muy distintas: un dado y una carta, por ejemplo."],
        doubts: [{ id: "tabla", label: "¿Siempre sirve una tabla?", message: "Con dos pasos, sí: una tabla de doble entrada. Con más pasos se usa un árbol." }],
      },
    },
    {
      title: "Reto: dado y moneda",
      done: solved,
      tutor: {
        say: ["Estira la tabla desde la esquina hasta que tenga una casilla por cada resultado de lanzar un dado y una moneda."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Las columnas pueden ser las caras del dado y las filas, las de la moneda." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4b-23" title="En qué consiste la combinatoria" level="4.º de ESO B" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · contar sin listar">Contar agrupaciones</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Irene tiene 3 camisetas y 2 pantalones.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Cada camiseta puede ir con cualquiera de los dos pantalones.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En la tabla, una columna por camiseta y una fila por pantalón.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="3 \cdot 2 = 6 \text{ indumentarias}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla de camisetas por pantalones">
                    {SHIRTS.map((s, i) => (
                      <Outfit key={`s${i}`} x={170 + i * 100} y={50} shirt={s} pants="none" />
                    ))}
                    {PANTS.map((p, j) => (
                      <Outfit key={`p${j}`} x={60} y={150 + j * 90} shirt="none" pants={p} />
                    ))}
                    {beat >= 1 &&
                      SHIRTS.map((s, i) =>
                        PANTS.map((p, j) => (
                          <g key={`${i}${j}`}>
                            <rect x={125 + i * 100} y={110 + j * 90} width={90} height={80} rx={8} fill={`${C.curve}10`} stroke={C.curve} />
                            <Outfit x={170 + i * 100} y={150 + j * 90} shirt={s} pants={p} />
                          </g>
                        )),
                      )}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · la regla">El principio de multiplicación</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Ahora Irene elige pantalón, camiseta y gorra: 4, 6 y 3 opciones.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Cada pantalón da 6 parejas con las camisetas: 4 · 6 = 24.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cada una de esas 24 admite 3 gorras.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="4 \cdot 6 \cdot 3 = 72" />
                    <Note tone="green">Si el paso 1 se hace de m formas y el paso 2 de n, el proceso se hace de m · n formas.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tres pasos con 4, 6 y 3 opciones">
                    {[
                      ["Pantalón", 4],
                      ["Camiseta", 6],
                      ["Gorra", 3],
                    ].map(([name, n], i) => (
                      <g key={name}>
                        <text x={90 + i * 150} y={40} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink}>
                          {name}
                        </text>
                        {Array.from({ length: n as number }, (_, k) => (
                          <circle key={k} cx={90 + i * 150} cy={70 + k * 34} r={12} fill={i <= beat ? `${[C.curve, C.point, C.tangent][i]}88` : "#ddd"} stroke={C.ink} />
                        ))}
                        {i < 2 && (
                          <text x={165 + i * 150} y={150} textAnchor="middle" fontSize={26} fill={C.muted}>
                            ·
                          </text>
                        )}
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · un ejemplo">Pasos independientes</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Lanzamos un dado y sacamos una carta de una baraja de 40.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Paso 1: 6 resultados. Paso 2: 40 cartas.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="6 \cdot 40 = 240 \text{ resultados}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Tres amigos en un banco de 3: el primero elige entre 3 sitios, el segundo entre 2 y el último ocupa el que queda: 3 · 2 · 1 = 6.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla de 6 por 40">
                    {Array.from({ length: 6 }, (_, i) =>
                      Array.from({ length: 40 }, (_, j) => (
                        <rect key={`${i}-${j}`} x={40 + j * 10} y={70 + i * 30} width={9} height={28} fill={beat >= 1 ? `${C.point}66` : `${C.curve}22`} />
                      )),
                    )}
                    <text x={240} y={55} textAnchor="middle" fontSize={13} fill={C.ink}>
                      40 cartas
                    </text>
                    <text x={30} y={165} textAnchor="end" fontSize={13} fill={C.ink}>
                      6
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        const cx = X0 + state.cols * CELL;
        const cy = Y0 - state.rows * CELL;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Dado y moneda</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Arrastra la <strong>esquina</strong> de la tabla hasta que tenga una casilla por cada resultado de lanzar <strong>un dado y una moneda</strong>.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: tabla de dado y moneda" data-notebook-interactive="true">
                  <g pointerEvents="none">
                    {Array.from({ length: state.cols }, (_, i) =>
                      Array.from({ length: state.rows }, (_, j) => (
                        <rect key={`${i}-${j}`} x={X0 + i * CELL + 2} y={Y0 - (j + 1) * CELL + 2} width={CELL - 4} height={CELL - 4} rx={4} fill={`${ink}33`} stroke={ink} />
                      )),
                    )}
                    <text x={(X0 + cx) / 2} y={Y0 + 20} textAnchor="middle" fontSize={13} fill={C.ink}>
                      {`${state.cols} columnas`}
                    </text>
                    <text x={X0 - 8} y={(Y0 + cy) / 2 + 4} textAnchor="end" fontSize={13} fill={C.ink}>
                      {state.rows}
                    </text>
                  </g>
                  <DraggablePoint
                    x={cx}
                    y={cy}
                    label="Esquina de la tabla"
                    color={ink}
                    step={CELL}
                    onMove={(mx, my) =>
                      setState(() => ({
                        cols: Math.max(1, Math.min(9, Math.round((mx - X0) / CELL))),
                        rows: Math.max(1, Math.min(6, Math.round((Y0 - my) / CELL))),
                        checked: false,
                      }))
                    }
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

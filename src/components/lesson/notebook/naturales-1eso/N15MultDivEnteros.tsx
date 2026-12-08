"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { Jump, LinePoint, Mark, nat, NumberLine } from "./shared";

const DEBT = -24,
  PARTNERS = 4;

type State = { j: number; checked: boolean };
const INITIAL: State = { j: -2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { j: Math.round(num(s.j, -2, -7, 1)), checked: s.checked === true };
};

/** Reto: la parte de cada socio de una deuda de −24 € entre 4: (−24) : 4 = −6. */
export function checkShare(j: number) {
  const total = PARTNERS * j;
  if (total === DEBT)
    return { ok: true, message: "Conseguido: (−24) : 4 = −6, porque 4 · (−6) = −24. Cada socio debe 6 €." };
  if (j > 0)
    return { ok: false, message: `Con saltos de +${j}, los socios ganan ${total} €. Es una deuda: los saltos van hacia la izquierda.` };
  if (j === 0) return { ok: false, message: "Con saltos de 0 nadie paga nada." };
  return {
    ok: false,
    message: `Cuatro saltos de ${nat(j)} llegan a ${nat(total)}, ${total > DEBT ? "no alcanzan" : "se pasan de"} −24.`,
  };
}

export default function N15MultDivEnteros() {
  const [state, setState] = useNotebookState("n1e-15", INITIAL, validate);
  const result = state.checked ? checkShare(state.j) : null;

  const pages: NotebookPage[] = [
    {
      title: "De dónde sale el signo",
      beats: 3,
      tutor: {
        say: ["El primer factor dice si el salto se repite (positivo) o se anula (negativo)."],
        doubts: [
          {
            id: "absoluto",
            label: "¿Y el número?",
            message: "Se multiplican los valores absolutos, como con los naturales. Lo nuevo es el signo.",
          },
        ],
      },
    },
    {
      title: "La regla de los signos",
      beats: 2,
      tutor: {
        say: ["Signos iguales dan positivo. Signos distintos dan negativo."],
        doubts: [
          {
            id: "tres",
            label: "¿Y con tres factores o más?",
            message: "Un número par de negativos da +; un número impar, −.",
          },
        ],
      },
    },
    {
      title: "Dividir: la operación inversa",
      beats: 2,
      tutor: {
        say: ["Dividir deshace multiplicar, así que la regla de los signos es la misma."],
        doubts: [
          {
            id: "exacta",
            label: "¿Siempre sale un entero?",
            message: "No: (−4) : 3 no es entero. Solo si la división es exacta.",
          },
          {
            id: "asociativa",
            label: "¿Puedo agrupar como quiera?",
            message: "En la división, no: [(−60) : 6] : (−2) = 5, pero (−60) : [6 : (−2)] = 20.",
          },
        ],
      },
    },
    {
      title: "Reto: reparte la deuda",
      done: result?.ok === true,
      tutor: {
        say: ["Cuatro socios deben 24 € a partes iguales. Arrastra J, la parte de uno: los cuatro saltos tienen que llegar a −24."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "¿Qué número multiplicado por 4 da −24?",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-15"
      title="Multiplicación y división de enteros"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · repetir o anular">De dónde sale el signo</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Llegan 3 facturas de 5 €. Cada factura es −5.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Recibir 3 facturas es repetir el salto −5 tres veces.</p>
                    <Formula tex="(+3) \cdot (-5) = -15" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si el proveedor anula esas 3 facturas, te quita 15 € de deuda: ganas.</p>
                    <Formula tex="(-3) \cdot (-5) = +15" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Un primer factor negativo da la vuelta al salto.</Note>
                  </Reveal>
                </div>
                <div>
                  <NumberLine label="Tres saltos de −5" min={-18} max={18} tick={1} every={3} height={150} y={100}>
                    {(line) => (
                      <>
                        {[0, -5, -10].map((a) => (
                          <Jump key={a} line={line} from={a} to={a - 5} label="−5" color={C.derivative} />
                        ))}
                        <Mark line={line} at={-15} color={C.derivative} />
                      </>
                    )}
                  </NumberLine>
                  {beat >= 1 && (
                    <NumberLine label="Anular tres saltos de −5" min={-18} max={18} tick={1} every={3} height={150} y={100}>
                      {(line) => (
                        <>
                          {[0, 5, 10].map((a) => (
                            <Jump key={a} line={line} from={a} to={a + 5} label="+5" color={C.curve} />
                          ))}
                          <Mark line={line} at={15} color={C.curve} />
                        </>
                      )}
                    </NumberLine>
                  )}
                  <p className="nb-caption">Arriba: (+3) · (−5). Abajo: (−3) · (−5).</p>
                </div>
              </div>
            </>
          );
        if (page === 1) {
          const cells: [string, string, string, boolean][] = [
            ["+", "+", "+", true],
            ["+", "−", "−", false],
            ["−", "+", "−", false],
            ["−", "−", "+", true],
          ];
          return (
            <>
              <PageHeading eyebrow="Explicar · iguales o distintos">La regla de los signos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Signos <strong>iguales</strong>: resultado positivo. Signos <strong>distintos</strong>: negativo.
                    </p>
                    <Formula tex="(-4) \cdot (-3) = 12 \qquad (-4) \cdot 3 = -12" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con varios factores, se cuentan los negativos.</p>
                    <Formula tex="(-1)\cdot(-2)\cdot(-3) = -6" />
                    <Note tone="green">Par de negativos: +. Impar: −.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla de la regla de los signos">
                    <text x={170} y={50} textAnchor="middle" fontSize={16} fill={C.muted}>
                      · +
                    </text>
                    <text x={290} y={50} textAnchor="middle" fontSize={16} fill={C.muted}>
                      · −
                    </text>
                    {cells.map(([a, , r, same], i) => {
                      const row = Math.floor(i / 2),
                        col = i % 2;
                      return (
                        <g key={i}>
                          {col === 0 && (
                            <text x={90} y={116 + row * 110} textAnchor="middle" fontSize={18} fill={C.muted}>
                              {a}
                            </text>
                          )}
                          <rect x={115 + col * 120} y={70 + row * 110} width={110} height={90} rx={10} fill={same ? "#1d5bbf18" : "#b34e4918"} stroke={same ? C.curve : C.derivative} />
                          <text x={170 + col * 120} y={130 + row * 110} textAnchor="middle" fontSize={44} fontWeight={600} fill={same ? C.curve : C.derivative}>
                            {r}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                  <p className="nb-caption">Azul: signos iguales. Rojo: signos distintos.</p>
                </div>
              </div>
            </>
          );
        }
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · deshacer el producto">Dividir: la operación inversa</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="(-15) : 3 = -5 \quad\text{porque}\quad 3 \cdot (-5) = -15" />
                    <p className="nb-caption">Tres saltos iguales hasta −15: cada uno es −5.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="(-15) : (-5) = 3" />
                    <Note tone="green">La misma regla: iguales, +; distintos, −.</Note>
                  </Reveal>
                </div>
                <div>
                  <NumberLine label="−15 partido en tres saltos iguales" min={-18} max={3} tick={1} every={3}>
                    {(line) => (
                      <>
                        <Mark line={line} at={0} />
                        <Mark line={line} at={-15} color={C.derivative} />
                        {[0, -5, -10].map((a) => (
                          <Jump key={a} line={line} from={a} to={a - 5} label="−5" color={C.derivative} />
                        ))}
                      </>
                    )}
                  </NumberLine>
                </div>
              </div>
            </>
          );
        const j = state.j;
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Reparte la deuda</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Cuatro socios deben 24 € a partes iguales. Arrastra J: cada salto es lo que paga uno. Los cuatro saltos
                  juntos tienen que llegar a −24.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <NumberLine label="Reto: recta de −30 a 6" min={-30} max={6} tick={1} every={6}>
                  {(line) => (
                    <>
                      <Mark line={line} at={DEBT} color={C.derivative} />
                      {j !== 0 &&
                        [0, 1, 2, 3].map((k) => (
                          <Jump key={k} line={line} from={k * j} to={(k + 1) * j} color={solved ? C.tangent : C.point} dashed={k > 0} />
                        ))}
                      <text x={line.x(j)} y={line.y + 64} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.point}>
                        J
                      </text>
                      <LinePoint line={line} at={j} name="J" step={1} min={-7} max={1} onMove={(v) => setState((s) => ({ ...s, j: v, checked: false }))} />
                    </>
                  )}
                </NumberLine>
                <p className="nb-caption">Continuo: el salto de un socio. Discontinuos: los de los otros tres.</p>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

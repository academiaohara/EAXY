"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { D17, checkDivisionPrueba, evalPoly, polyText } from "./algebra";

export { checkDivisionPrueba };

type State = { c0: number; c2: number; r: number; checked: boolean };
const INITIAL: State = { c0: 0, c2: 0, r: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    c0: Math.round(num(s.c0, 0, -5, 7)),
    c2: Math.round(num(s.c2, 0, -5, 7)),
    r: Math.round(num(s.r, 0, -5, 7)),
    checked: s.checked === true,
  };
};

const STEPS = [
  ["2x³ : 2x = x²", "x² · (2x + 3) = 2x³ + 3x²", "queda −10x² − 11x + 13"],
  ["−10x² : 2x = −5x", "−5x · (2x + 3) = −10x² − 15x", "queda 4x + 13"],
  ["4x : 2x = 2", "2 · (2x + 3) = 4x + 6", "queda 7"],
];

export default function G17Division() {
  const [state, setState] = useNotebookState("n1b-17", INITIAL, validate);
  const result = state.checked ? checkDivisionPrueba(state.c0, state.c2, state.r) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Dividir paso a paso",
      beats: 3,
      tutor: {
        say: ["Se divide el término de mayor grado del dividendo entre el de mayor grado del divisor, se multiplica y se resta. Se repite hasta que el resto tenga menor grado que el divisor."],
        doubts: [{ id: "huecos", label: "¿Y si faltan grados?", message: "Se dejan huecos con coeficiente 0 para que las columnas no se descuadren." }],
      },
    },
    {
      title: "La prueba de la división",
      beats: 3,
      tutor: {
        say: ["Dividendo = divisor · cociente + resto, con el grado del resto menor que el del divisor."],
        doubts: [{ id: "exacta", label: "¿Cuándo es exacta?", message: "Cuando el resto es 0: entonces el divisor es un factor del dividendo." }],
      },
    },
    {
      title: "Grado del resto",
      beats: 3,
      tutor: {
        say: ["Al dividir entre un polinomio de grado 1, el resto es un número. Entre uno de grado 2, el resto puede ser de grado 1."],
        doubts: [{ id: "cociente", label: "¿Y el grado del cociente?", message: "Grado del dividendo menos grado del divisor." }],
      },
    },
    {
      title: "Reto: la prueba en la gráfica",
      done: solved,
      tutor: {
        say: ["Mueve la recta del cociente y el punto del resto hasta que la curva naranja (x − 1)·c(x) + r tape a la azul, D(x) = x² + x − 4."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "En x = 1 el divisor vale 0: la naranja pasa por (1, r) y la azul por (1, D(1))." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-17" title="División de polinomios" level="1.º de Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · algoritmo">Dividir paso a paso</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">(2x³ − 7x² − 11x + 13) : (2x + 3)</p>
                  {STEPS.map((st, i) => (
                    <Reveal key={i} at={i} beat={beat}>
                      <p>
                        {st[0]}; {st[1]}; {st[2]}.
                      </p>
                    </Reveal>
                  ))}
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cociente que se va formando">
                    <text x={60} y={90} fontSize={15} fill={C.muted}>
                      cociente
                    </text>
                    <text x={60} y={130} fontSize={28} fontWeight={700} fill={C.point} fontFamily="Georgia, serif">
                      {["x²", "x² − 5x", "x² − 5x + 2"][beat] ?? ""}
                    </text>
                    <text x={60} y={200} fontSize={15} fill={C.muted}>
                      resto
                    </text>
                    <text x={60} y={240} fontSize={28} fontWeight={700} fill={C.secant} fontFamily="Georgia, serif">
                      {["−10x² − 11x + 13", "4x + 13", "7"][beat] ?? ""}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · comprobar">La prueba de la división</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="D(x) = d(x) \cdot c(x) + r(x)" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="(2x + 3)(x^2 - 5x + 2) + 7" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="= 2x^3 - 7x^2 - 11x + 13 \;\checkmark" />
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="D(x) y la división reconstruida" xMin={-3} xMax={6} yMin={-25} yMax={25}>
                    {(plot) => (
                      <>
                        <Curve plot={plot} f={(x) => evalPoly([2, -7, -11, 13], x)} color={C.curve} />
                        {beat >= 2 && <Curve plot={plot} f={(x) => (2 * x + 3) * (x * x - 5 * x + 2) + 7} color={C.secant} dashed />}
                      </>
                    )}
                  </CartesianPlane>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · cuándo parar">Grado del resto</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Divisor de grado 1: el resto es un número.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Divisor de grado 2: el resto es de grado 0 o 1.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Se para cuando el grado de lo que queda es menor que el del divisor.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Grados de dividendo, divisor, cociente y resto">
                    {[
                      ["dividendo", 3, C.curve],
                      ["divisor", 1, C.ink],
                      ["cociente", 2, C.point],
                      ["resto", 0, C.secant],
                    ].map(([n, g, col], i) => (
                      <g key={n as string}>
                        <text x={150} y={90 + i * 50} textAnchor="end" fontSize={15} fill={col as string}>
                          {n as string}
                        </text>
                        {Array.from({ length: (g as number) + 1 }, (_, k) => (
                          <rect key={k} x={170 + k * 50} y={72 + i * 50} width={40} height={26} rx={5} fill={`${col}33`} stroke={col as string} />
                        ))}
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        const m = (state.c2 - state.c0) / 2;
        const c = (x: number) => state.c0 + m * x;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">La prueba en la gráfica</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Divide D(x) = x² + x − 4 entre x − 1. Mueve la <strong>recta del cociente</strong> c(x) y el punto del <strong>resto</strong> hasta que la curva naranja tape a la azul.
                </p>
                <p>
                  c(x) = {polyText([m, state.c0])}
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane label="Reto: D(x) = (x − 1)·c(x) + r" xMin={-3} xMax={4} yMin={-6} yMax={8}>
                  {(plot) => {
                    const unit = Math.abs(plot.y(1) - plot.y(0));
                    const handle = (x: number, v: number, label: string, key: "c0" | "c2" | "r", color: string) => (
                      <DraggablePoint
                        x={plot.x(x)}
                        y={plot.y(v)}
                        label={label}
                        color={color}
                        step={unit}
                        onMove={(_, my) => setState((s) => ({ ...s, [key]: Math.max(-5, Math.min(7, Math.round(plot.uny(my)))), checked: false }))}
                      />
                    );
                    return (
                      <>
                        <g pointerEvents="none">
                          <Curve plot={plot} f={(x) => evalPoly(D17, x)} color={C.curve} width={4} />
                          <Curve plot={plot} f={c} color={C.tangent} width={2} />
                          <Curve plot={plot} f={(x) => (x - 1) * c(x) + state.r} color={C.secant} dashed />
                        </g>
                        <g data-notebook-interactive="true">
                          {handle(0, state.c0, "Cociente en x = 0", "c0", C.tangent)}
                          {handle(2, state.c2, "Cociente en x = 2", "c2", C.tangent)}
                          {handle(1, state.r, "Resto", "r", ink)}
                        </g>
                      </>
                    );
                  }}
                </CartesianPlane>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

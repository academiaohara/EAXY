"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { Arrow, Dot, GridHandle, Plane, PText } from "./analitica-dibujo";
import { A90, checkModulo5, type V } from "./analitica";

export { checkModulo5 };

type State = { b: V; checked: boolean };
const INITIAL: State = { b: [7, 1], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const b = Array.isArray(s.b) ? s.b : INITIAL.b;
  return { b: [Math.round(num(b[0], 7, -3, 10)), Math.round(num(b[1], 1, -1, 6))], checked: s.checked === true };
};

/** Triángulo rectángulo con el vector como hipotenusa y sus catetos rotulados. */
function Legs({ plot, from, to, showLabels = true }: { plot: Parameters<typeof Arrow>[0]["plot"]; from: V; to: V; showLabels?: boolean }) {
  const corner: V = [to[0], from[1]];
  return (
    <g pointerEvents="none">
      <polygon
        points={[from, corner, to].map(([x, y]) => `${plot.x(x)},${plot.y(y)}`).join(" ")}
        fill={`${C.tangent}14`}
        stroke="none"
      />
      <line x1={plot.x(from[0])} x2={plot.x(corner[0])} y1={plot.y(from[1])} y2={plot.y(corner[1])} stroke={C.secant} strokeWidth={2} strokeDasharray="5 4" />
      <line x1={plot.x(corner[0])} x2={plot.x(to[0])} y1={plot.y(corner[1])} y2={plot.y(to[1])} stroke={C.tangent} strokeWidth={2} strokeDasharray="5 4" />
      {showLabels && (
        <>
          <PText plot={plot} at={[(from[0] + corner[0]) / 2, from[1]]} dy={18} text={String(Math.abs(to[0] - from[0]))} color={C.secant} />
          <PText plot={plot} at={[to[0], (from[1] + to[1]) / 2]} dx={10} dy={5} anchor="start" text={String(Math.abs(to[1] - from[1]))} color={C.tangent} />
        </>
      )}
    </g>
  );
}

export default function A90AnaliticaModulo() {
  const [state, setState] = useNotebookState("n4a-90", INITIAL, validate);
  const result = state.checked ? checkModulo5(state.b) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "El tamaño de un vector",
      beats: 3,
      tutor: {
        say: ["El módulo es la longitud de la flecha. Sale de Pitágoras con sus dos coordenadas."],
        doubts: [{ id: "signo", label: "¿Y si una coordenada es negativa?", message: "Se eleva al cuadrado y desaparece el signo: |(6, −8)| = √(36 + 64) = 10." }],
      },
    },
    {
      title: "Raíces que no son exactas",
      beats: 3,
      tutor: {
        say: ["Si x² + y² no es un cuadrado perfecto, el módulo es una raíz: se simplifica o se redondea con ≈."],
        doubts: [{ id: "simplificar", label: "¿Cómo simplifico √45?", message: "45 = 9 · 5, así que √45 = 3√5." }],
      },
    },
    {
      title: "Dirección y sentido",
      beats: 3,
      tutor: {
        say: ["Un vector tiene tres rasgos: módulo (cuánto mide), dirección (la recta en que está) y sentido (hacia dónde apunta)."],
        doubts: [{ id: "direccion", label: "¿Qué tienen en común (2, 1) y (−4, −2)?", message: "La dirección: son paralelos. Tienen distinto módulo y sentido contrario." }],
      },
    },
    {
      title: "Reto: módulo 5 inclinado",
      done: solved,
      tutor: {
        say: ["Arrastra B para que AB mida 5 sin ser horizontal ni vertical."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Busca dos enteros con x² + y² = 25 que no sean 0: 9 + 16 = 25." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4a-90" title="Módulo, dirección y sentido" level="4.º de ESO A" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · módulo">El tamaño de un vector</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">
                    El <strong>módulo</strong> |v| de un vector es su longitud.
                  </p>
                  <Reveal at={0} beat={beat}>
                    <p>El vector (3, 4) es la hipotenusa de un triángulo rectángulo de catetos 3 y 4.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="|\vec{v}| = \sqrt{x^2 + y^2} = \sqrt{3^2 + 4^2} = \sqrt{25} = 5" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Con (6, −8): √(36 + 64) = √100 = 10. Los signos no cuentan.</Note>
                  </Reveal>
                </div>
                <div>
                  <Plane label="Vector (3, 4) con sus catetos">
                    {(plot) => (
                      <>
                        {beat >= 0 && <Legs plot={plot} from={[1, 0]} to={[4, 4]} />}
                        <Arrow plot={plot} from={[1, 0]} to={[4, 4]} color={C.point} />
                        {beat >= 1 && <PText plot={plot} at={[2.5, 2]} dx={-10} anchor="end" text="5" color={C.point} size={16} />}
                      </>
                    )}
                  </Plane>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · raíces">Raíces que no son exactas</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">No todos los vectores de coordenadas enteras miden un número entero.</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="|(5, 2)| = \sqrt{25 + 4} = \sqrt{29} \approx 5{,}385" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="|(-3, 6)| = \sqrt{9 + 36} = \sqrt{45} = 3\sqrt{5}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">Error frecuente: √(9 + 36) no es 3 + 6. La raíz de una suma no es la suma de las raíces.</Note>
                  </Reveal>
                </div>
                <div>
                  <Plane label="Vectores (5, 2) y (−3, 6)">
                    {(plot) => (
                      <>
                        <Legs plot={plot} from={[2, -1]} to={[7, 1]} />
                        <Arrow plot={plot} from={[2, -1]} to={[7, 1]} color={C.point} />
                        <PText plot={plot} at={[4.5, 0]} dx={-6} dy={-12} text="√29" color={C.point} />
                        {beat >= 1 && (
                          <>
                            <Legs plot={plot} from={[1, 0]} to={[-2, 6]} />
                            <Arrow plot={plot} from={[1, 0]} to={[-2, 6]} color={C.derivative} />
                            <PText plot={plot} at={[-0.5, 3]} dx={14} anchor="start" text="3√5" color={C.derivative} />
                          </>
                        )}
                      </>
                    )}
                  </Plane>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · los tres rasgos">Dirección y sentido</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Además del módulo, un vector tiene dirección y sentido.</p>
                  <Reveal at={0} beat={beat}>
                    <p>
                      <strong>Dirección</strong>: la recta en la que está. (2, 1) y (4, 2) son paralelos: misma dirección.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>Sentido</strong>: hacia dónde apunta. (2, 1) y (−2, −1) tienen la misma dirección y sentidos contrarios.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Dos vectores son iguales si coinciden en los tres rasgos.</Note>
                  </Reveal>
                </div>
                <div>
                  <Plane label="Vectores de la misma dirección">
                    {(plot) => (
                      <>
                        <Arrow plot={plot} from={[-2, 1]} to={[0, 2]} color={C.point} />
                        <PText plot={plot} at={[-1, 1.5]} dy={-12} text="(2, 1)" color={C.point} />
                        {beat >= 0 && (
                          <>
                            <Arrow plot={plot} from={[2, 1]} to={[6, 3]} color={C.curve} />
                            <PText plot={plot} at={[4, 2]} dy={-12} text="(4, 2)" color={C.curve} />
                          </>
                        )}
                        {beat >= 1 && (
                          <>
                            <Arrow plot={plot} from={[9, 4]} to={[7, 3]} color={C.derivative} />
                            <PText plot={plot} at={[8, 3.5]} dy={-12} text="(−2, −1)" color={C.derivative} />
                          </>
                        )}
                      </>
                    )}
                  </Plane>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Módulo 5 inclinado</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Arrastra B para que el vector AB tenga <strong>módulo 5</strong> y no sea ni horizontal ni vertical.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <Plane label="Reto: vector AB de módulo 5">
                  {(plot) => (
                    <>
                      {state.b[0] !== A90[0] && state.b[1] !== A90[1] && <Legs plot={plot} from={A90} to={state.b} />}
                      <Arrow plot={plot} from={A90} to={state.b} color={ink} />
                      <Dot plot={plot} p={A90} name="A" dx={-10} dy={14} />
                      <PText plot={plot} at={state.b} dx={12} dy={-8} anchor="start" text="B" color={ink} />
                      <GridHandle plot={plot} p={state.b} label="Extremo B" color={ink} onChange={(b) => setState((s) => ({ ...s, b, checked: false }))} />
                    </>
                  )}
                </Plane>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { checkLn, es } from "./sucesiones";

export { checkLn };

type State = { x: number; y: number; checked: boolean };
const INITIAL: State = { x: 1, y: 0, checked: false };
const r1 = (v: number) => Math.round(v * 10) / 10;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { x: r1(num(s.x, 1, 0.1, 4.5)), y: r1(num(s.y, 0, -0.9, 3.4)), checked: s.checked === true };
};

const lnSafe = (x: number) => (x > 0.02 ? Math.log(x) : -10);

export default function S40ExpLn() {
  const [state, setState] = useNotebookState("n1b-40", INITIAL, validate);
  const result = state.checked ? checkLn(state.x, state.y) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "La función exponencial eˣ",
      beats: 3,
      tutor: {
        say: ["f(x) = eˣ es la exponencial de base e: siempre positiva, creciente y pasa por (0, 1)."],
        doubts: [{ id: "especial", label: "¿Por qué base e?", message: "Es la única exponencial cuya pendiente en cada punto coincide con su valor; lo verás con derivadas." }],
      },
    },
    {
      title: "El logaritmo neperiano",
      beats: 3,
      tutor: {
        say: ["ln x es el logaritmo en base e: la inversa de eˣ. Su gráfica es la de eˣ reflejada en la recta y = x."],
        doubts: [{ id: "dominio", label: "¿Por qué solo para x > 0?", message: "Porque eʸ es siempre positivo: ningún exponente da 0 o un negativo." }],
      },
    },
    {
      title: "Valores y propiedades",
      beats: 3,
      tutor: {
        say: ["ln 1 = 0, ln e = 1 y ln eᵏ = k. Cumple las mismas propiedades que cualquier logaritmo."],
        doubts: [{ id: "calculadora", label: "¿Qué tecla es?", message: "La tecla ln. La tecla log es el logaritmo decimal." }],
      },
    },
    {
      title: "Reto: el reflejo de (1, e)",
      done: solved,
      tutor: {
        say: ["El punto naranja (1, e) está en y = eˣ. Arrastra el punto verde a su reflejo respecto a la recta y = x: caerá en y = ln x."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Reflejar en y = x es intercambiar las coordenadas." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-40" title="Función exponencial y logaritmo neperiano" level="1.º de Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page < 3)
          return (
            <>
              <PageHeading eyebrow={["Explicar · eˣ", "Explicar · ln x", "Explicar · valores"][page]}>{["La función exponencial eˣ", "El logaritmo neperiano", "Valores y propiedades"][page]}</PageHeading>
              <div className="nb-columns">
                <div>
                  {page === 0 && (
                    <>
                      <Reveal at={0} beat={beat}>
                        <p>e⁰ = 1: pasa por (0, 1).</p>
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <p>e¹ = e ≈ 2,72; e⁻¹ ≈ 0,37.</p>
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Note tone="blue">Hacia la izquierda se acerca a 0 sin tocarlo: el eje X es asíntota.</Note>
                      </Reveal>
                    </>
                  )}
                  {page === 1 && (
                    <>
                      <Reveal at={0} beat={beat}>
                        <Formula tex="y = \ln x \;\Leftrightarrow\; e^y = x" />
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <p>Cada punto (a, b) de eˣ da el punto (b, a) de ln x.</p>
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Note tone="green">Las dos gráficas son simétricas respecto a y = x.</Note>
                      </Reveal>
                    </>
                  )}
                  {page === 2 && (
                    <>
                      <Reveal at={0} beat={beat}>
                        <Formula tex="\ln 1 = 0 \qquad \ln e = 1" />
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <Formula tex="\ln e^3 = 3" />
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Formula tex="\ln (a \cdot b) = \ln a + \ln b" />
                      </Reveal>
                    </>
                  )}
                </div>
                <div>
                  <CartesianPlane label="Gráficas de eˣ y ln x" xMin={-2} xMax={5} yMin={-2} yMax={4}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Curve plot={plot} f={Math.exp} color={C.secant} />
                        {page > 0 && <Curve plot={plot} f={lnSafe} color={C.curve} />}
                        {page > 0 && <Curve plot={plot} f={(x) => x} color={C.muted} width={1.4} dashed />}
                        {page === 0 && <circle cx={plot.x(0)} cy={plot.y(1)} r={6} fill={C.point} />}
                        {page === 2 && beat >= 0 && <circle cx={plot.x(1)} cy={plot.y(0)} r={6} fill={C.point} />}
                      </g>
                    )}
                  </CartesianPlane>
                </div>
              </div>
            </>
          );

        const ink = C.tangent;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">El reflejo de (1, e)</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Arrastra el punto verde (se mueve de 0,1 en 0,1) hasta el <strong>reflejo de (1, e)</strong> respecto a la recta y = x.
                </p>
                <p>
                  Punto verde: ({es(state.x, 1)}; {es(state.y, 1)})
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div data-notebook-interactive="true">
                <CartesianPlane label="Reto: reflejo de (1, e) sobre y = x" xMin={-2} xMax={5} yMin={-0.9} yMax={3.458}>
                  {(plot) => {
                    const unit = Math.abs(plot.x(1) - plot.x(0));
                    return (
                      <>
                        <g pointerEvents="none">
                          <Curve plot={plot} f={Math.exp} color={C.secant} />
                          <Curve plot={plot} f={lnSafe} color={C.curve} />
                          <Curve plot={plot} f={(x) => x} color={C.muted} width={1.4} dashed />
                          <circle cx={plot.x(1)} cy={plot.y(Math.E)} r={6} fill={C.secant} />
                          <text x={plot.x(1) + 8} y={plot.y(Math.E) - 8} fontSize={12} fontWeight={700} fill={C.secant}>
                            (1, e)
                          </text>
                        </g>
                        <DraggablePoint
                          x={plot.x(state.x)}
                          y={plot.y(state.y)}
                          label="Punto reflejado"
                          color={ink}
                          step={unit / 10}
                          onMove={(mx, my) =>
                            setState(() => ({ x: Math.max(0.1, Math.min(4.5, r1(plot.unx(mx)))), y: Math.max(-0.9, Math.min(3.4, r1(plot.uny(my)))), checked: false }))
                          }
                        />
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

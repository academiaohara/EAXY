"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { CAL, LEVEL_2, q } from "./dibujo";
import { Curva, Grafica, Horizontal, Rotulo } from "./grafica";
import { N03_DOUBTS } from "./tema2-dudas";

/**
 * Cálculo · Tema 2 · 3. Integración por partes e integrales trigonométricas. Son técnicas de cálculo sin una
 * construcción que manipular: la lección no lleva reto (la práctica está en los ejercicios del tema).
 */

/** u dv + v du = d(uv): el rectángulo grande menos el pequeño se reparte en las dos áreas. */
function PartesFigure({ beat }: { beat: number }) {
  const u = (v: number) => 1.2 * Math.sqrt(v);
  const a = 0.6;
  const b = 4;
  return (
    <Grafica
      label="Integración por partes: el área bajo la curva, ∫u dv, más el área a su izquierda, ∫v du, es u(b)v(b) − u(a)v(a)"
      vista={{ xMin: -0.3, xMax: 4.8, yMin: -0.3, yMax: 3.2 }}
      xLabel="v"
      yLabel="u"
      xMarcas={[{ v: a, label: "v(a)" }, { v: b, label: "v(b)" }]}
      yMarcas={[{ v: u(a), label: "u(a)" }, { v: u(b), label: "u(b)" }]}
      sinCuadricula
    >
      {(e) => {
        const xs = Array.from({ length: 81 }, (_, i) => a + (i / 80) * (b - a));
        const curve = xs.map((v) => `${q(e.X(v))},${q(e.Y(u(v)))}`);
        const under = [...curve, `${q(e.X(b))},${q(e.Y(0))}`, `${q(e.X(a))},${q(e.Y(0))}`].join(" ");
        const left = [...curve, `${q(e.X(0))},${q(e.Y(u(b)))}`, `${q(e.X(0))},${q(e.Y(u(a)))}`].join(" ");
        return (
          <>
            <polygon points={under} fill={CAL.f} opacity={0.2} />
            {beat >= 1 && <polygon points={left} fill={CAL.g} opacity={0.3} />}
            <Curva e={e} f={u} from={a} to={b} />
            <Rotulo e={e} x={2.6} y={0.7} color={CAL.f} bold>
              ∫ u dv
            </Rotulo>
            {beat >= 1 && (
              <>
                <rect
                  x={q(e.X(0))}
                  y={q(e.Y(u(b)))}
                  width={q(e.X(b) - e.X(0))}
                  height={q(e.Y(0) - e.Y(u(b)))}
                  fill="none"
                  stroke={CAL.ink}
                  strokeWidth={1.4}
                  strokeDasharray="6 4"
                />
                <Rotulo e={e} x={0.75} y={2.05} color={CAL.g} bold>
                  ∫ v du
                </Rotulo>
              </>
            )}
          </>
        );
      }}
    </Grafica>
  );
}

/** ∫ eˣ sen x: la integral vuelve a aparecer y se despeja. */
function CiclicaFigure({ beat }: { beat: number }) {
  const f = (x: number) => Math.exp(x) * Math.sin(x);
  const F = (x: number) => (Math.exp(x) * (Math.sin(x) - Math.cos(x))) / 2;
  return (
    <Grafica label="eˣ sen x y su primitiva eˣ(sen x − cos x)/2" vista={{ xMin: -2, xMax: 3.2, yMin: -2.5, yMax: 8 }}>
      {(e) => (
        <>
          <Curva e={e} f={f} color={CAL.g} />
          <Rotulo e={e} x={1.9} y={6.6} color={CAL.g} bold>
            eˣ sen x
          </Rotulo>
          {beat >= 1 && (
            <>
              <Curva e={e} f={F} />
              <Rotulo e={e} x={3.05} y={3.1} color={CAL.f} bold anchor="end">
                eˣ(sen x − cos x)/2
              </Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

/** sen² x oscila alrededor de 1/2: es (1 − cos 2x)/2. */
function CuadradoFigure({ beat }: { beat: number }) {
  return (
    <Grafica
      label="sen² x es igual a (1 − cos 2x)/2: oscila entre 0 y 1 alrededor de 1/2"
      vista={{ xMin: -0.3, xMax: 6.6, yMin: -0.4, yMax: 1.5 }}
      xMarcas={[{ v: Math.PI / 2, label: "π/2" }, { v: Math.PI, label: "π" }, { v: 2 * Math.PI, label: "2π" }]}
      yMarcas={[{ v: 0.5, label: "1/2" }, { v: 1, label: "1" }]}
    >
      {(e) => (
        <>
          <Curva e={e} f={(x) => Math.sin(x) ** 2} width={4} color={CAL.g} />
          {beat >= 1 && (
            <>
              <Curva e={e} f={(x) => (1 - Math.cos(2 * x)) / 2} dashed color={CAL.f} />
              <Horizontal e={e} y={0.5} color={CAL.ok} />
              <Rotulo e={e} x={5.2} y={1.3} color={CAL.f} bold>
                (1 − cos 2x)/2
              </Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

export default function N03Partes() {
  const pages: NotebookPage[] = [
    { title: "Integración por partes", beats: 2, tutor: { doubts: N03_DOUBTS[0] } },
    { title: "Partes repetidas y cíclicas", beats: 2, tutor: { doubts: N03_DOUBTS[1] } },
    { title: "Integrales trigonométricas", beats: 2, tutor: { doubts: N03_DOUBTS[2] } },
    { title: "Cómo se calcula: por partes", tutor: { doubts: N03_DOUBTS[3] } },
  ];

  return (
    <Notebook lessonId="cal2-03" title="Por partes y trigonométricas" level={LEVEL_2} pages={pages} onReset={() => undefined}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; la regla del producto al revés">Integración por partes</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>De (uv)′ = u′v + uv′ sale, integrando:</p>
                    <Formula tex={String.raw`\int u\,dv = u\,v - \int v\,du`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En el dibujo: el rectángulo u(b)v(b) menos el pequeño u(a)v(a) se reparte entre el área bajo la curva y el área a su izquierda.</p>
                    <Note tone="blue">Se toma como u lo que se simplifica al derivar (polinomios, ln, arctg) y como dv lo que se integra fácil (eˣ, sen, cos).</Note>
                  </Reveal>
                </div>
                <div>
                  <PartesFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; a veces la integral vuelve">Partes repetidas y cíclicas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con un polinomio de grado n se aplica partes n veces: cada vez baja un grado. Y ln x o arctg x se integran con dv = dx.</p>
                    <Formula tex={String.raw`\int \ln x\,dx = x\ln x - x + c`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con eˣ sen x, tras dos veces vuelve a salir la integral del principio. Se pasa al otro lado y se despeja:</p>
                    <Formula tex={String.raw`I = e^{x}\operatorname{sen} x - e^{x}\cos x - I \Rightarrow I = \frac{e^{x}(\operatorname{sen} x - \cos x)}{2}`} />
                  </Reveal>
                </div>
                <div>
                  <CiclicaFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; bajar el grado con el ángulo doble">Integrales trigonométricas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Las potencias pares de seno y coseno se bajan de grado con el ángulo doble:</p>
                    <Formula tex={String.raw`\operatorname{sen}^2 x = \frac{1 - \cos 2x}{2};\quad \cos^2 x = \frac{1 + \cos 2x}{2}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Los productos con ángulos distintos se pasan a suma:</p>
                    <Formula tex={String.raw`\operatorname{sen} A \cos B = \frac{\operatorname{sen}(A - B) + \operatorname{sen}(A + B)}{2}`} />
                    <Note tone="purple">Con potencias impares se separa un factor y se cambia: en sen³ x, sen² x = 1 − cos² x y t = cos x.</Note>
                  </Reveal>
                </div>
                <div>
                  <CuadradoFigure beat={beat} />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: por partes</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Se pide la integral de un producto de un polinomio por una exponencial, un seno o un coseno.</p>
                <p className="nb-caption">No lleva reto: es una técnica de cálculo. Los ejercicios con números están en los ejercicios del tema.</p>
              </div>
              <WorkedSteps
                id="cal2-03-calculo"
                steps={[
                  { tex: String.raw`u = P(x),\quad dv = g(x)\,dx`, reason: "u, el polinomio, que baja de grado al derivar." },
                  { tex: String.raw`du = P'(x)\,dx,\quad v = \int g(x)\,dx`, reason: "Se deriva u y se integra dv (sin constante)." },
                  { tex: String.raw`\int u\,dv = u\,v - \int v\,du`, reason: "La integral nueva tiene un polinomio de un grado menos." },
                  { tex: String.raw`\text{se repite hasta grado 0}`, reason: "Cuando el polinomio es una constante, la integral que queda es inmediata." },
                ]}
              />
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve, Line, PointOnCurve, Tag } from "../kit";
import { es, Feedback, num, tx } from "../derivadas-1bach/shared";

const LOSS = "#c0392b";

/** Empresa de las tres primeras hojas: I(x) = 40x − x², C(x) = 10x + 50. */
const income = (x: number) => (x < 0 || x > 40 ? NaN : 40 * x - x * x);
const cost = (x: number) => (x < 0 || x > 40 ? NaN : 10 * x + 50);
const profit = (x: number) => (x < 0 || x > 30 ? NaN : -x * x + 30 * x - 50);
const dProfit = (x: number) => 30 - 2 * x;

/** Coste total con el que se estudia el coste medio. */
const total = (x: number) => (x < 0 || x > 22 ? NaN : x * x + 100);

/** Reto: p(x) = 60 − x, I(x) = 60x − x², C(x) = 20x + 100. */
const income2 = (x: number) => (x < 0 || x > 40 ? NaN : 60 * x - x * x);
const cost2 = (x: number) => (x < 0 || x > 40 ? NaN : 20 * x + 100);

type State = { x: number; p: number; q: number; c: number; checked: boolean };
const INITIAL: State = { x: 8, p: 8, q: 4, c: 8, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    x: num(s.x, 8, 0, 40),
    p: num(s.p, 8, 0, 30),
    q: num(s.q, 4, 2, 20),
    c: num(s.c, 8, 1, 39),
    checked: s.checked === true,
  };
};

/**
 * Reto: el beneficio es máximo donde el ingreso marginal iguala al coste
 * marginal, I′(x) = C′(x): 60 − 2x = 20, x = 20.
 */
export function checkMarginal(x: number) {
  const marginal = 60 - 2 * x;
  if (Math.abs(marginal - 20) < 1e-6)
    return {
      ok: true,
      message: "Conseguido: en x = 20 las dos tangentes son paralelas, I′(20) = C′(20) = 20. El beneficio es B(20) = 800 − 500 = 300 €.",
    };
  return {
    ok: false,
    message:
      marginal > 20
        ? `En x = ${es(x)} una unidad más aporta unos ${es(marginal)} € de ingreso y solo 20 € de coste: todavía compensa producir más. Mueve P a la derecha.`
        : `En x = ${es(x)} una unidad más aporta ${marginal > 0 ? `unos ${es(marginal)} €` : "menos de 0 €"} de ingreso y cuesta 20 €: ya se pierde con ella. Mueve P a la izquierda.`,
  };
}

export default function E13AplicacionesEconomicas() {
  const [state, setState] = useNotebookState("dcs1-13", INITIAL, validate);
  const result = state.checked ? checkMarginal(state.c) : null;

  const pages: NotebookPage[] = [
    {
      title: "Ingresos, costes y beneficio",
      beats: 3,
      tutor: {
        say: ["El beneficio es lo que queda de los ingresos al pagar los costes."],
        doubts: [
          {
            id: "ingresos",
            label: "¿Por qué los ingresos son una parábola?",
            message: "Porque para vender más hay que bajar el precio.",
            detail: ["Si el precio es p(x) = 40 − x, al vender x unidades se ingresa I(x) = (40 − x) · x = 40x − x²."],
          },
          {
            id: "fijos",
            label: "¿Qué son los 50 € de C(x)?",
            message: "Los costes fijos: se pagan aunque no se produzca nada.",
            detail: ["Por eso B(0) = −50: sin producir, la empresa pierde 50 €."],
          },
        ],
      },
    },
    {
      title: "Beneficio marginal",
      beats: 3,
      tutor: {
        say: ["B′(x) dice cuánto cambia el beneficio al producir una unidad más."],
        doubts: [
          {
            id: "aproximado",
            label: "¿Por qué «unos» 14 €?",
            message: "La derivada es la pendiente de la tangente, no la de la secante de x = 8 a x = 9.",
            detail: ["El cambio exacto es B(9) − B(8) = 139 − 126 = 13 €. La derivada da una buena aproximación sin calcular dos beneficios."],
          },
        ],
      },
    },
    {
      title: "Con capacidad limitada",
      beats: 3,
      tutor: {
        say: ["Antes de dar el óptimo, comprueba que la fábrica puede producirlo."],
        doubts: [
          {
            id: "extremo",
            label: "¿Por qué el máximo está en 12?",
            message: "Porque en [0, 12] el beneficio solo sube: B′(x) = 30 − 2x > 0.",
            detail: ["Una función que crece en todo el intervalo alcanza su máximo en el extremo derecho."],
          },
        ],
      },
    },
    {
      title: "Coste medio mínimo",
      beats: 3,
      tutor: {
        say: ["El coste medio es lo que cuesta, de media, cada unidad: C(x)/x."],
        doubts: [
          {
            id: "pendiente",
            label: "¿Por qué el coste medio es una pendiente?",
            message: "La recta de O a P sube C(x) en x unidades de avance.",
            detail: ["Su pendiente es C(x)/x, que es justo el coste medio."],
          },
          {
            id: "derivar",
            label: "¿Cómo se calcula sin dibujo?",
            message: "C̄(x) = x + 100/x y C̄′(x) = 1 − 100/x².",
            detail: ["C̄′(x) = 0 da x² = 100, x = 10. Y C̄″(10) = 200/1000 > 0: mínimo, de 20 € por unidad."],
          },
        ],
      },
    },
    {
      title: "Reto: la producción óptima",
      done: result?.ok === true,
      tutor: {
        say: ["Compara lo que aporta y lo que cuesta la siguiente unidad."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "El beneficio deja de subir cuando I′(x) = C′(x).",
            detail: ["B′(x) = I′(x) − C′(x). Busca dónde la tangente a I es paralela a la recta de costes."],
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="dcs1-13"
      title="Aplicaciones económicas de la derivada"
      level="1.º de Bachillerato (CCSS)"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const x = state.x,
            ix = income(x),
            cx = cost(x),
            b = ix - cx;
          return (
            <>
              <PageHeading eyebrow="Explicar · dos curvas y su diferencia">
                Ingresos, costes y beneficio
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">
                    Mueve P: x son las unidades que se producen y se venden.
                  </p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex={String.raw`I(x)=40x-x^2\qquad C(x)=10x+50`} />
                    <p className="nb-caption">Azul: ingresos. Naranja: costes.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      El beneficio es la distancia entre las dos curvas: con{" "}
                      {es(x)} unidades, B = {es(ix)} − {es(cx)} = {es(b)} €.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex={String.raw`B(x)=I(x)-C(x)=-x^2+30x-50`} />
                    <Note tone="green">Verde si se gana dinero; rojo si se pierde.</Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Ingresos y costes según las unidades" xMin={-1} xMax={41} yMin={-80} yMax={430} xLabel="x" yLabel="€">
                    {(plot) => (
                      <>
                        <Curve plot={plot} f={cost} color={C.secant} />
                        <Curve plot={plot} f={income} />
                        {beat >= 2 && <Curve plot={plot} f={profit} color={C.tangent} width={2.5} dashed />}
                        {beat >= 1 && (
                          <>
                            <line x1={plot.x(x)} x2={plot.x(x)} y1={plot.y(cx)} y2={plot.y(ix)} stroke={b >= 0 ? C.tangent : LOSS} strokeWidth={5} />                          </>
                        )}
                        <PointOnCurve plot={plot} f={income} x={x} name="P" color={C.curve} side={-1} min={0} max={40} step={1} onMove={(x) => setState((s) => ({ ...s, x }))} />
                      </>
                    )}
                  </CartesianPlane>
                  <p className="nb-caption">P se mueve de unidad en unidad. El trazo vertical es el beneficio.</p>
                </div>
              </div>
            </>
          );
        }
        if (page === 1) {
          const p = state.p,
            bp = profit(p),
            m = dProfit(p);
          return (
            <>
              <PageHeading eyebrow="Explicar · la pendiente del beneficio">Beneficio marginal</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">
                    Mueve P por B(x) = −x² + 30x − 50. La tangente dice cómo
                    cambia el beneficio.
                  </p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex={String.raw`B'(x)=30-2x\qquad B'(${tx(p)})=${tx(m)}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      B′(8) = 14: cerca de 8 unidades, producir una más aumenta
                      el beneficio en unos 14 €.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex={String.raw`B'(x)=0\Rightarrow x=15\qquad B''(x)=-2<0`} />
                    <Note tone="green">Máximo en 15 unidades: B(15) = 175 €.</Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Beneficio con su tangente en P" xMin={-1} xMax={31} yMin={-80} yMax={230} xLabel="x" yLabel="B">
                    {(plot) => (
                      <>
                        <Curve plot={plot} f={profit} color={C.tangent} />
                        <Line plot={plot} through={[p, bp]} slope={m} color={C.point} dashed />
                        {beat >= 2 && (
                          <>
                            <Line plot={plot} through={[15, 175]} slope={0} color={C.tangent} dashed width={2} />
                            <circle cx={plot.x(15)} cy={plot.y(175)} r={6} fill={C.tangent} />
                            <Tag plot={plot} x={15} y={175} text="175 €" color={C.tangent} side={1} dy={-12} />
                          </>
                        )}
                        <PointOnCurve plot={plot} f={profit} x={p} name="P" color={C.curve} side={-1} min={0} max={30} step={1} onMove={(p) => setState((s) => ({ ...s, p }))} />
                      </>
                    )}
                  </CartesianPlane>
                  <p className="nb-caption">Morado: la tangente en P. Su pendiente es el beneficio marginal.</p>
                </div>
              </div>
            </>
          );
        }
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Atención · el dominio">Con capacidad limitada</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">La fábrica solo puede producir hasta 12 unidades.</p>
                  <Reveal at={0} beat={beat}>
                    <p>El óptimo, x = 15, se queda fuera de [0, 12].</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex={String.raw`x\in[0,12]\ \Rightarrow\ B'(x)=30-2x>0`} />
                    <p className="nb-caption">En todo el intervalo el beneficio sube.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex={String.raw`B(12)=-144+360-50=166`} />
                    <Note tone="green">El máximo está en el extremo: 166 € con 12 unidades.</Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Beneficio con la capacidad de la fábrica sombreada" xMin={-1} xMax={31} yMin={-80} yMax={230} xLabel="x" yLabel="B">
                    {(plot) => (
                      <>
                        <rect x={plot.x(0)} y={plot.top} width={plot.x(12) - plot.x(0)} height={plot.bottom - plot.top} fill="#167a3f1a" />
                        <Curve plot={plot} f={profit} color={C.muted} width={2} />
                        <circle cx={plot.x(15)} cy={plot.y(175)} r={5.5} fill="#fff" stroke={C.point} strokeWidth={2} />
                        <Tag plot={plot} x={15} y={175} text="fuera" color={C.point} side={1} dy={-12} />
                        {beat >= 1 && <Curve plot={plot} f={(x) => (x > 12 ? NaN : profit(x))} color={C.tangent} width={5} />}
                        {beat >= 2 && (
                          <>
                            <circle cx={plot.x(12)} cy={plot.y(166)} r={6} fill={C.tangent} />
                            <Tag plot={plot} x={12} y={166} text="166 €" color={C.tangent} side={-1} dy={-12} />
                          </>
                        )}
                      </>
                    )}
                  </CartesianPlane>
                  <p className="nb-caption">Verde: lo que la fábrica puede producir.</p>
                </div>
              </div>
            </>
          );
        if (page === 3) {
          const q = state.q,
            cq = total(q),
            mean = cq / q;
          const best = Math.abs(q - 10) < 1e-9;
          return (
            <>
              <PageHeading eyebrow="Ver · el coste medio es una pendiente">Coste medio mínimo</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">
                    Producir x unidades cuesta C(x) = x² + 100. Mueve P por la
                    curva de costes.
                  </p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex={String.raw`\bar C(${tx(q)})=\frac{C(${tx(q)})}{${tx(q)}}=${tx(mean)}`} />
                    <p className="nb-caption">Es la pendiente de la recta de O a P.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Esa pendiente baja mientras la recta OP corta la curva, y
                      es mínima cuando la toca: OP es tangente.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex={String.raw`\frac{C(x)}{x}=C'(x)`} />
                    <Formula tex={String.raw`\frac{x^2+100}{x}=2x\ \Rightarrow\ x=10`} />
                    <Note tone="green">Con 10 unidades, cada una cuesta 20 € de media.</Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Costes con la recta de O a P" xMin={-0.5} xMax={22} yMin={-20} yMax={560} xLabel="x" yLabel="€">
                    {(plot) => (
                      <>
                        <Curve plot={plot} f={total} color={C.secant} />
                        <Line plot={plot} through={[0, 0]} slope={mean} color={best ? C.tangent : C.point} />
                        {beat >= 1 && <Line plot={plot} through={[q, cq]} slope={2 * q} color={C.muted} dashed width={2} />}
                        <circle cx={plot.x(0)} cy={plot.y(0)} r={4.5} fill={C.ink} />
                        <Tag plot={plot} x={0} y={0} text="O" color={C.ink} side={1} dy={-8} />
                        <PointOnCurve plot={plot} f={total} x={q} name="P" color={C.secant} side={-1} min={2} max={20} step={1} onMove={(q) => setState((s) => ({ ...s, q }))} />
                      </>
                    )}
                  </CartesianPlane>
                  <p className="nb-caption">Morado: la recta OP. Gris: la tangente en P.</p>
                </div>
              </div>
            </>
          );
        }
        const c = state.c,
          ic = income2(c),
          cc = cost2(c);
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">
              La producción óptima
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Otra empresa vende a p(x) = 60 − x euros la unidad y producir
                  x unidades le cuesta C(x) = 20x + 100. Arrastra P hasta el
                  beneficio máximo.
                </p>
                <Formula tex={String.raw`I(x)=60x-x^2`} />
                <p className="nb-caption">
                  Con {es(c)} unidades, B = {es(ic)} − {es(cc)} = {es(ic - cc)} €.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane label="Reto: ingresos y costes de la segunda empresa" xMin={-1} xMax={41} yMin={-40} yMax={1000} xLabel="x" yLabel="€">
                  {(plot) => (
                    <>
                      <Curve plot={plot} f={cost2} color={C.secant} />
                      <Curve plot={plot} f={income2} />
                      <line x1={plot.x(c)} x2={plot.x(c)} y1={plot.y(cc)} y2={plot.y(ic)} stroke={ic >= cc ? C.tangent : LOSS} strokeWidth={4} />
                      <Line plot={plot} through={[c, ic]} slope={60 - 2 * c} color={C.point} dashed />
                      <PointOnCurve plot={plot} f={income2} x={c} name="P" color={C.curve} side={-1} min={1} max={39} step={1} onMove={(c) => setState((s) => ({ ...s, c, checked: false }))} />
                    </>
                  )}
                </CartesianPlane>
                <p className="nb-caption">Morado: la tangente a los ingresos en P. Verde: el beneficio.</p>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

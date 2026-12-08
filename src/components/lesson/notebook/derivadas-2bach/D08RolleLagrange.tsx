"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve, Line, PointOnCurve, Tag } from "../kit";
import { es, Feedback, num, tx } from "../derivadas-1bach/shared";

const rolleF = (x: number) => x * x - 4 * x + 3;
const sq = (x: number) => x * x;
const cubic = (x: number) => x ** 3 - x;
const dCubic = (x: number) => 3 * x * x - 1;
const LOSS = "#c0392b";

type State = { r: number; l: number; c: number; checked: boolean };
const INITIAL: State = { r: 1.4, l: 0.6, c: -0.5, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    r: num(s.r, 1.4, 1.1, 2.9),
    l: num(s.l, 0.6, 0.1, 2.9),
    c: num(s.c, -0.5, -0.9, 1.9),
    checked: s.checked === true,
  };
};

/**
 * Reto: valor medio para x³ − x en [−1, 2]. La secante tiene pendiente 2 y
 * f′(c) = 3c² − 1 = 2 da c = ±1; solo c = 1 está dentro de (−1, 2).
 */
export function checkMeanValue(c: number) {
  const slope = dCubic(c);
  if (Math.abs(c - 1) < 1e-6)
    return {
      ok: true,
      message: "Conseguido: f′(1) = 3 − 1 = 2, la pendiente de la secante. c = −1 también cumple 3c² − 1 = 2, pero es un extremo del intervalo, no está dentro.",
    };
  return {
    ok: false,
    message:
      slope < 2
        ? `En c = ${es(c)} la tangente tiene pendiente ${es(slope, 2)}: menos que la secante, 2. Mueve C a la derecha.`
        : `En c = ${es(c)} la tangente tiene pendiente ${es(slope, 2)}: más que la secante, 2. Mueve C a la izquierda.`,
  };
}

export default function D08RolleLagrange() {
  const [state, setState] = useNotebookState("d2b-08", INITIAL, validate);
  const result = state.checked ? checkMeanValue(state.c) : null;

  const pages: NotebookPage[] = [
    {
      title: "Teorema de Rolle",
      beats: 3,
      tutor: {
        say: ["Si una curva suave sale y llega a la misma altura, en algún momento tiene que estar plana."],
        doubts: [
          {
            id: "condiciones",
            label: "¿Para qué sirven las condiciones?",
            message: "Sin continuidad la curva podría saltar; sin derivabilidad, hacer un pico.",
            detail: ["En los dos casos puede no haber ningún punto con tangente horizontal. Lo verás en la hoja 3."],
          },
          {
            id: "uno",
            label: "¿Siempre hay un solo c?",
            message: "No: el teorema asegura al menos uno. Puede haber varios.",
          },
        ],
      },
    },
    {
      title: "Teorema del valor medio",
      beats: 3,
      tutor: {
        say: ["Es Rolle con la cuerda inclinada: hay un punto donde la tangente es paralela a la secante."],
        doubts: [
          {
            id: "coche",
            label: "¿Qué significa con un coche?",
            message: "Si haces 300 km en 3 horas, en algún instante ibas exactamente a 100 km/h.",
            detail: ["La velocidad media es la pendiente de la secante; la instantánea, la de la tangente."],
          },
        ],
      },
    },
    {
      title: "Las condiciones importan",
      beats: 2,
      tutor: {
        say: ["Antes de aplicar un teorema, comprueba sus hipótesis."],
        doubts: [
          {
            id: "abs",
            label: "¿Qué falla en |x|?",
            message: "Es continua, pero no es derivable en x = 0.",
            detail: ["Su derivada vale −1 a la izquierda y 1 a la derecha: nunca 0."],
          },
        ],
      },
    },
    {
      title: "Reto: el punto del valor medio",
      done: result?.ok === true,
      tutor: {
        say: ["Busca dónde la tangente es paralela a la secante AB."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "La secante sube de f(−1) = 0 a f(2) = 6 en 3 unidades: pendiente 2.",
            detail: ["Resuelve 3c² − 1 = 2 y quédate con la solución que está dentro de (−1, 2)."],
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="d2b-08"
      title="Teoremas de Rolle y del valor medio"
      level="2.º de Bachillerato"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const r = state.r,
            fr = rolleF(r),
            m = 2 * r - 4;
          return (
            <>
              <PageHeading eyebrow="Explicar · misma altura en los extremos">Teorema de Rolle</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">f(x) = x² − 4x + 3 en [1, 3]. Mueve C entre los extremos.</p>
                  <Reveal at={0} beat={beat}>
                    <p>f(1) = 0 y f(3) = 0: empieza y termina a la misma altura.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex={String.raw`f \text{ continua en } [a,b],\ \text{derivable en } (a,b)`} />
                    <Formula tex={String.raw`\text{y } f(a)=f(b)`} />
                    <Formula tex={String.raw`\Rightarrow\ \exists\,c\in(a,b):\ f'(c)=0`} />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex={String.raw`f'(x)=2x-4=0\ \Rightarrow\ c=2`} />
                    <Note tone="green">Ahora f′({es(r)}) = {es(m, 2)}.</Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Parábola en [1, 3] con la tangente en C" xMin={0.2} xMax={3.8} yMin={-1.4} yMax={1.2}>
                    {(plot) => (
                      <>
                        <Curve plot={plot} f={(x) => (x < 1 || x > 3 ? NaN : rolleF(x))} />
                        <line x1={plot.x(1)} x2={plot.x(3)} y1={plot.y(0)} y2={plot.y(0)} stroke={C.secant} strokeWidth={3} />
                        <circle cx={plot.x(1)} cy={plot.y(0)} r={5.5} fill={C.secant} />
                        <circle cx={plot.x(3)} cy={plot.y(0)} r={5.5} fill={C.secant} />
                        <Tag plot={plot} x={1} y={0} text="A" color={C.secant} side={-1} />
                        <Tag plot={plot} x={3} y={0} text="B" color={C.secant} side={1} />
                        <Line plot={plot} through={[r, fr]} slope={m} color={Math.abs(m) < 1e-9 ? C.tangent : C.point} dashed />
                        <PointOnCurve plot={plot} f={rolleF} x={r} name="C" color={C.curve} side={-1} min={1.1} max={2.9} step={0.1} onMove={(r) => setState((s) => ({ ...s, r }))} />
                      </>
                    )}
                  </CartesianPlane>
                  <p className="nb-caption">Naranja: A y B a la misma altura. La tangente se pone verde cuando es horizontal.</p>
                </div>
              </div>
            </>
          );
        }
        if (page === 1) {
          const l = state.l,
            fl = sq(l),
            m = 2 * l;
          return (
            <>
              <PageHeading eyebrow="Explicar · tangente paralela a la secante">Teorema del valor medio</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">f(x) = x² en [0, 3]. Mueve C.</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex={String.raw`\frac{f(3)-f(0)}{3-0}=\frac{9}{3}=3`} />
                    <p className="nb-caption">La pendiente de la secante AB.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex={String.raw`\exists\,c\in(a,b):\ f'(c)=\frac{f(b)-f(a)}{b-a}`} />
                    <p className="nb-caption">Mismas condiciones que Rolle, sin pedir f(a) = f(b).</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex={String.raw`2c=3\ \Rightarrow\ c=\tfrac32`} />
                    <Note tone="green">Ahora la tangente en C tiene pendiente {es(m, 2)}.</Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Parábola con la secante AB y la tangente en C" xMin={-0.5} xMax={3.6} yMin={-1} yMax={10}>
                    {(plot) => (
                      <>
                        <Curve plot={plot} f={(x) => (x < 0 || x > 3 ? NaN : sq(x))} />
                        <line x1={plot.x(0)} x2={plot.x(3)} y1={plot.y(0)} y2={plot.y(9)} stroke={C.secant} strokeWidth={3} />
                        <circle cx={plot.x(0)} cy={plot.y(0)} r={5.5} fill={C.secant} />
                        <circle cx={plot.x(3)} cy={plot.y(9)} r={5.5} fill={C.secant} />
                        <Tag plot={plot} x={0} y={0} text="A" color={C.secant} side={-1} />
                        <Tag plot={plot} x={3} y={9} text="B" color={C.secant} side={-1} />
                        <Line plot={plot} through={[l, fl]} slope={m} color={Math.abs(m - 3) < 1e-9 ? C.tangent : C.point} dashed />
                        <PointOnCurve plot={plot} f={sq} x={l} name="C" color={C.curve} side={1} min={0.1} max={2.9} step={0.1} onMove={(l) => setState((s) => ({ ...s, l }))} />
                      </>
                    )}
                  </CartesianPlane>
                  <p className="nb-caption">La tangente se pone verde cuando es paralela a la secante.</p>
                </div>
              </div>
            </>
          );
        }
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Atención · las hipótesis">Las condiciones importan</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">f(x) = |x| en [−1, 1]: f(−1) = f(1) = 1.</p>
                  <Reveal at={0} beat={beat}>
                    <p>La tangente tiene pendiente −1 a la izquierda y 1 a la derecha. Nunca es horizontal.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Note tone="purple">Rolle no se puede aplicar: |x| no es derivable en x = 0.</Note>
                    <p className="nb-caption">El teorema no falla: falta una de sus condiciones.</p>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Valor absoluto en [−1, 1]" xMin={-1.6} xMax={1.6} yMin={-0.3} yMax={1.5}>
                    {(plot) => (
                      <>
                        <Curve plot={plot} f={(x) => (Math.abs(x) > 1 ? NaN : Math.abs(x))} />
                        <line x1={plot.x(-1)} x2={plot.x(1)} y1={plot.y(1)} y2={plot.y(1)} stroke={C.secant} strokeWidth={2.5} strokeDasharray="6 5" />
                        <Line plot={plot} through={[-0.5, 0.5]} slope={-1} color={C.point} dashed width={2} />
                        <Line plot={plot} through={[0.5, 0.5]} slope={1} color={C.point} dashed width={2} />
                        {beat >= 1 && <circle cx={plot.x(0)} cy={plot.y(0)} r={9} fill="none" stroke={LOSS} strokeWidth={2.5} />}
                      </>
                    )}
                  </CartesianPlane>
                  <p className="nb-caption">Rojo: el pico donde no hay derivada.</p>
                </div>
              </div>
            </>
          );
        const c = state.c,
          fc = cubic(c);
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">El punto del valor medio</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  f(x) = x³ − x en [−1, 2]. Arrastra C hasta que su tangente sea
                  paralela a la secante AB.
                </p>
                <Formula tex={String.raw`f'(${tx(c)})=${tx(dCubic(c))}`} />
                <p className="nb-caption">C se mueve de 0,1 en 0,1, siempre dentro de (−1, 2).</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane label="Reto: tangente paralela a la secante de x³ − x en [−1, 2]" xMin={-1.6} xMax={2.4} yMin={-1.5} yMax={7}>
                  {(plot) => (
                    <>
                      <Curve plot={plot} f={(x) => (x < -1 || x > 2 ? NaN : cubic(x))} />
                      <line x1={plot.x(-1)} x2={plot.x(2)} y1={plot.y(0)} y2={plot.y(6)} stroke={C.secant} strokeWidth={3} />
                      <circle cx={plot.x(-1)} cy={plot.y(0)} r={5.5} fill={C.secant} />
                      <circle cx={plot.x(2)} cy={plot.y(6)} r={5.5} fill={C.secant} />
                      <Tag plot={plot} x={-1} y={0} text="A" color={C.secant} side={-1} />
                      <Tag plot={plot} x={2} y={6} text="B" color={C.secant} side={-1} />
                      <Line plot={plot} through={[c, fc]} slope={dCubic(c)} color={C.point} />
                      <PointOnCurve plot={plot} f={cubic} x={c} name="C" color={C.curve} side={1} min={-0.9} max={1.9} step={0.1} onMove={(c) => setState((s) => ({ ...s, c, checked: false }))} />
                    </>
                  )}
                </CartesianPlane>
                <p className="nb-caption">Naranja: la secante AB. Morado: la tangente en C.</p>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

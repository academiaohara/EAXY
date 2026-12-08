"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, Note, PageHeading, type Plot } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve, Line, PointOnCurve, Tag } from "../kit";
import { es, Feedback, num, tx } from "../derivadas-1bach/shared";

const xx = (x: number) => (x <= 0 ? NaN : x ** x);
const dxx = (x: number) => x ** x * (Math.log(x) + 1);
const hyper = (x: number) => (x <= 0.05 ? NaN : 1 / x);

/** Ventana con la misma escala en los dos ejes (el área del dibujo mide 408 × 254). */
const RATIO = 408 / 254;
const R = 5;

type Pt = [number, number];
type State = { a: number; c: Pt; h: number; p: Pt; checked: boolean };
const INITIAL: State = { a: 1.5, c: [4, 3], h: 2, p: [0, 5], checked: false };

/** Punto de la circunferencia de radio 5 con abscisa múltiplo de 0,5 y el lado de y que se indica. */
export function snapToCircle(x: number, ySign: number): Pt {
  const sx = Math.max(-R, Math.min(R, Math.round(x * 2) / 2));
  const y = Math.sqrt(Math.max(0, R * R - sx * sx));
  return [sx, Number((ySign < 0 ? -y : y).toFixed(6))];
}
const pt = (v: unknown, fallback: Pt): Pt =>
  Array.isArray(v) && typeof v[0] === "number" && typeof v[1] === "number"
    ? snapToCircle(v[0], v[1])
    : fallback;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    a: num(s.a, 1.5, 0.2, 2),
    c: pt(s.c, [4, 3]),
    h: num(s.h, 2, 0.3, 4),
    p: pt(s.p, [0, 5]),
    checked: s.checked === true,
  };
};

/**
 * Reto: un punto de x² + y² = 25 cuya tangente sea paralela a y = (3/4)x.
 * La pendiente es −x/y, así que vale en (−3, 4) y en (3, −4).
 */
export function checkCircleTangent([x, y]: Pt) {
  if (Math.abs(y) < 1e-9)
    return { ok: false, message: `En (${es(x)}, 0) la tangente es vertical: no tiene pendiente. Sube o baja P.` };
  const slope = -x / y;
  if (Math.abs(slope - 0.75) < 1e-6)
    return {
      ok: true,
      message: `Conseguido: en (${es(x)}, ${es(y)}) la pendiente es −(${es(x)})/(${es(y)}) = 3/4. El otro punto es (${es(-x)}, ${es(-y)}).`,
    };
  if (slope <= 0)
    return {
      ok: false,
      message: `Aquí y′ = −x/y = ${es(slope, 2)}: la tangente baja. Para que suba, x e y deben tener signos distintos.`,
    };
  return {
    ok: false,
    message:
      slope < 0.75
        ? `Aquí y′ = ${es(slope, 2)}: la tangente es menos empinada que la recta gris. Aleja P del eje y.`
        : `Aquí y′ = ${es(slope, 2)}: la tangente es más empinada que la recta gris. Acerca P al eje y.`,
  };
}

function CirclePoint({ plot, p, name, onMove }: { plot: Plot; p: Pt; name: string; onMove: (p: Pt) => void }) {
  return (
    <>
      <Tag plot={plot} x={p[0]} y={p[1]} text={name} color={C.curve} side={p[0] >= 0 ? 1 : -1} dy={p[1] >= 0 ? -10 : 22} />
      <DraggablePoint
        x={plot.x(p[0])}
        y={plot.y(p[1])}
        label={name}
        color={C.curve}
        step={Math.abs(plot.x(0.5) - plot.x(0))}
        onMove={(px, py) => {
          const mx = plot.unx(px),
            my = plot.uny(py);
          const d = Math.hypot(mx, my) || 1;
          onMove(snapToCircle((mx / d) * R, my));
        }}
      />
    </>
  );
}

export default function D06LogaritmicaImplicita() {
  const [state, setState] = useNotebookState("d2b-06", INITIAL, validate);
  const result = state.checked ? checkCircleTangent(state.p) : null;
  const yRange = 13;
  const xHalf = (yRange * RATIO) / 2;

  const pages: NotebookPage[] = [
    {
      title: "xˣ: tomar logaritmos",
      beats: 3,
      tutor: {
        say: ["Con la variable en la base y en el exponente no vale ninguna regla. El logaritmo baja el exponente."],
        doubts: [
          {
            id: "por-que",
            label: "¿Por qué no sirve (xⁿ)′ = n xⁿ⁻¹?",
            message: "Esa regla es para exponente fijo. Aquí el exponente también cambia.",
            detail: ["Y (aˣ)′ = aˣ ln a es para base fija. En xˣ cambian las dos cosas."],
          },
          {
            id: "izquierda",
            label: "¿De dónde sale y′/y?",
            message: "Es la regla de la cadena aplicada a ln y.",
            detail: ["y depende de x, así que (ln y)′ = y′ / y."],
          },
        ],
      },
    },
    {
      title: "Derivación implícita",
      beats: 3,
      tutor: {
        say: ["Una circunferencia no es una función, pero cerca de cada punto sí lo es. Se deriva la ecuación tal cual."],
        doubts: [
          {
            id: "yy",
            label: "¿Por qué la derivada de y² es 2y·y′?",
            message: "Porque y es una función de x: regla de la cadena.",
            detail: ["Igual que (g(x)²)′ = 2g(x)·g′(x)."],
          },
          {
            id: "radio",
            label: "¿Qué tiene que ver con el radio?",
            message: "El radio OP tiene pendiente y/x. La tangente, −x/y.",
            detail: ["Su producto es −1: la tangente es perpendicular al radio, como ya sabías de geometría."],
          },
        ],
      },
    },
    {
      title: "Otra curva: xy = 1",
      beats: 2,
      tutor: {
        say: ["El mismo método: derivar los dos lados respecto de x y despejar y′."],
        doubts: [
          {
            id: "despejar",
            label: "¿Y si despejo y = 1/x?",
            message: "También vale: y′ = −1/x². Es lo mismo que −y/x.",
            detail: ["La derivación implícita sirve cuando no se puede despejar y, o cuesta mucho."],
          },
        ],
      },
    },
    {
      title: "Reto: una tangente paralela",
      done: result?.ok === true,
      tutor: {
        say: ["En la circunferencia la pendiente de la tangente es −x/y."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Necesitas −x/y = 3/4: x e y con signos distintos.",
            detail: ["Prueba con |x| = 3 y |y| = 4."],
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="d2b-06"
      title="Derivación logarítmica e implícita"
      level="2.º de Bachillerato"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const a = state.a,
            fa = xx(a),
            m = dxx(a);
          return (
            <>
              <PageHeading eyebrow="Explicar · bajar el exponente">La derivada de xˣ</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Mueve P por y = xˣ.</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex={String.raw`y=x^x\ \Rightarrow\ \ln y=x\ln x`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex={String.raw`\frac{y'}{y}=\ln x+x\cdot\frac1x=\ln x+1`} />
                    <p className="nb-caption">Se derivan los dos lados: a la derecha, un producto.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex={String.raw`y'=x^x(\ln x+1)\qquad y'(${tx(a)})${Math.abs(m - Number(m.toFixed(2))) < 1e-12 ? "=" : "\\approx"}${tx(m)}`} />
                    <Note tone="green">En x = 1: y′ = 1 · (0 + 1) = 1.</Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="y = x elevado a x con su tangente en P" xMin={-0.1} xMax={2.3} yMin={-0.5} yMax={5}>
                    {(plot) => (
                      <>
                        <Curve plot={plot} f={xx} />
                        {beat >= 2 && <Line plot={plot} through={[a, fa]} slope={m} color={C.tangent} dashed />}
                        <PointOnCurve plot={plot} f={xx} x={a} name="P" color={C.curve} side={-1} min={0.2} max={2} step={0.1} onMove={(a) => setState((s) => ({ ...s, a }))} />
                      </>
                    )}
                  </CartesianPlane>
                  <p className="nb-caption">Verde: la tangente con la pendiente calculada.</p>
                </div>
              </div>
            </>
          );
        }
        if (page === 1) {
          const [x, y] = state.c;
          const vertical = Math.abs(y) < 1e-9;
          const slope = vertical ? NaN : -x / y;
          return (
            <>
              <PageHeading eyebrow="Explicar · derivar la ecuación">Derivación implícita</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Mueve P por la circunferencia x² + y² = 25.</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex={String.raw`2x+2y\,y'=0`} />
                    <p className="nb-caption">Se deriva cada término; y depende de x.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex={vertical ? String.raw`y'=-\frac{x}{y}\ \text{(no existe: }y=0)` : String.raw`y'=-\frac{x}{y}${Math.abs(slope - Number(slope.toFixed(2))) < 1e-9 ? "=" : "\\approx"}${tx(slope)}`} />
                    <p className="nb-caption">
                      En x = {es(x)}: y {Math.abs(y - Number(y.toFixed(2))) < 1e-9 ? "=" : "≈"} {es(y, 2)}.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">El radio OP tiene pendiente y/x: la tangente es perpendicular al radio.</Note>
                    <p>En (3, 4): y′ = −3/4.</p>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Circunferencia de radio 5 con su tangente en P" xMin={-xHalf} xMax={xHalf} yMin={-6.5} yMax={6.5}>
                    {(plot) => (
                      <>
                        <ellipse cx={plot.x(0)} cy={plot.y(0)} rx={plot.x(R) - plot.x(0)} ry={plot.y(0) - plot.y(R)} fill="none" stroke={C.curve} strokeWidth={3} />
                        {beat >= 2 && <line x1={plot.x(0)} y1={plot.y(0)} x2={plot.x(x)} y2={plot.y(y)} stroke={C.muted} strokeWidth={2} strokeDasharray="5 4" />}
                        {vertical ? (
                          <line x1={plot.x(x)} x2={plot.x(x)} y1={plot.top} y2={plot.bottom} stroke={C.tangent} strokeWidth={2.5} strokeDasharray="8 5" />
                        ) : (
                          <Line plot={plot} through={[x, y]} slope={slope} color={C.tangent} dashed />
                        )}
                        <CirclePoint plot={plot} p={state.c} name="P" onMove={(c) => setState((s) => ({ ...s, c }))} />
                      </>
                    )}
                  </CartesianPlane>
                  <p className="nb-caption">P se mueve de 0,5 en 0,5 en horizontal. Verde: la tangente.</p>
                </div>
              </div>
            </>
          );
        }
        if (page === 2) {
          const h = state.h,
            fh = hyper(h),
            m = -fh / h;
          return (
            <>
              <PageHeading eyebrow="Practicar · el mismo método">Otra curva: xy = 1</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Mueve P por la hipérbola xy = 1.</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex={String.raw`(xy)'=0\ \Rightarrow\ y+x\,y'=0\ \Rightarrow\ y'=-\frac{y}{x}`} />
                    <p className="nb-caption">A la izquierda, un producto.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex={String.raw`y'=-\frac{1/x}{x}=-\frac{1}{x^2}`} />
                    <Formula tex={String.raw`y'(${tx(h)})${Math.abs(m - Number(m.toFixed(3))) < 1e-12 ? "=" : "\\approx"}${tx(m, 3)}`} />
                    <Note tone="green">En (1, 1): y′ = −1.</Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Hipérbola xy = 1 con su tangente en P" xMin={-0.3} xMax={4.6} yMin={-0.3} yMax={4.6}>
                    {(plot) => (
                      <>
                        <Curve plot={plot} f={hyper} />
                        {beat >= 1 && <Line plot={plot} through={[h, fh]} slope={m} color={C.tangent} dashed />}
                        <PointOnCurve plot={plot} f={hyper} x={h} name="P" color={C.curve} side={1} min={0.3} max={4} step={0.1} onMove={(h) => setState((s) => ({ ...s, h }))} />
                      </>
                    )}
                  </CartesianPlane>
                </div>
              </div>
            </>
          );
        }
        const [px, py] = state.p;
        const vertical = Math.abs(py) < 1e-9;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">
              Una tangente paralela a y = 3x/4
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Arrastra P por x² + y² = 25 hasta que su tangente sea paralela
                  a la recta gris.
                </p>
                <p className="nb-caption">P se mueve de 0,5 en 0,5 en horizontal.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane label="Reto: tangente a la circunferencia paralela a y = 3x/4" xMin={-xHalf} xMax={xHalf} yMin={-6.5} yMax={6.5}>
                  {(plot) => (
                    <>
                      <Curve plot={plot} f={(x) => 0.75 * x} color={C.muted} width={2} dashed />
                      <ellipse cx={plot.x(0)} cy={plot.y(0)} rx={plot.x(R) - plot.x(0)} ry={plot.y(0) - plot.y(R)} fill="none" stroke={C.curve} strokeWidth={3} />
                      {vertical ? (
                        <line x1={plot.x(px)} x2={plot.x(px)} y1={plot.top} y2={plot.bottom} stroke={C.point} strokeWidth={2.5} />
                      ) : (
                        <Line plot={plot} through={[px, py]} slope={-px / py} color={C.point} />
                      )}
                      <CirclePoint plot={plot} p={state.p} name="P" onMove={(p) => setState((s) => ({ ...s, p, checked: false }))} />
                    </>
                  )}
                </CartesianPlane>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

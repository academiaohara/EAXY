"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, Formula, Note, PageHeading, type Plot } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve, Line, PointOnCurve } from "../kit";
import { es, Feedback, num, texLine, tx } from "../derivadas-1bach/shared";

const sq = (x: number) => x * x;
const cubic = (x: number) => x ** 3 - 3 * x;
const dCubic = (x: number) => 3 * x * x - 3;

/** Alto del dibujo para que los dos ejes tengan la misma escala (área de 408 × 254). */
const sameScale = (xRange: number) => (xRange * 254) / 408;

type State = { a: number; b: number; q: number; checked: boolean };
const INITIAL: State = { a: 1, b: 1.5, q: 0.4, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    a: num(s.a, 1, -1.6, 1.6),
    b: num(s.b, 1.5, -2, 2),
    q: num(s.q, 0.4, -1.5, 1.6),
    checked: s.checked === true,
  };
};

/**
 * Reto: la normal a y = x² en P debe pasar por Q = (3, 0).
 * La normal en (a, a²) corta el eje x en a + 2a³, que vale 3 solo en a = 1.
 */
export function checkNormal(a: number) {
  if (Math.abs(a - 1) < 1e-6)
    return {
      ok: true,
      message: "Conseguido: en P = (1, 1) la tangente tiene pendiente 2 y la normal −1/2: y − 1 = −(x − 1)/2 pasa por (3, 0).",
    };
  if (Math.abs(a) < 1e-9)
    return { ok: false, message: "En el vértice la tangente es horizontal y la normal es el eje y: no pasa por Q. Mueve P a la derecha." };
  const foot = a + 2 * a ** 3;
  return {
    ok: false,
    message:
      foot < 3
        ? `La normal en P corta el eje x en x = ${es(foot, 2)}, antes de Q. Mueve P a la derecha.`
        : `La normal en P corta el eje x en x = ${es(foot, 2)}, después de Q. Mueve P a la izquierda.`,
  };
}

/** Tangente (verde) y normal (morada) a f en (a, f(a)), con la normal vertical si f′(a) = 0. */
function TangentAndNormal({ plot, a, fa, m, showNormal = true }: { plot: Plot; a: number; fa: number; m: number; showNormal?: boolean }) {
  return (
    <>
      <Line plot={plot} through={[a, fa]} slope={m} color={C.tangent} dashed />
      {showNormal &&
        (Math.abs(m) < 1e-9 ? (
          <line x1={plot.x(a)} x2={plot.x(a)} y1={plot.top - 12} y2={plot.bottom + 12} stroke={C.point} strokeWidth={2.5} />
        ) : (
          <Line plot={plot} through={[a, fa]} slope={-1 / m} color={C.point} />
        ))}
    </>
  );
}

export default function D07TangenteNormal() {
  const [state, setState] = useNotebookState("d2b-07", INITIAL, validate);
  const result = state.checked ? checkNormal(state.q) : null;

  const pages: NotebookPage[] = [
    {
      title: "Tangente y normal",
      beats: 3,
      tutor: {
        say: ["La normal es la recta perpendicular a la tangente en el mismo punto."],
        doubts: [
          {
            id: "perpendicular",
            label: "¿Por qué la pendiente es −1/m?",
            message: "Dos rectas son perpendiculares si el producto de sus pendientes es −1.",
            detail: ["Si la tangente sube m por cada 1 que avanza, la normal baja 1 por cada m que avanza: pendiente −1/m."],
          },
        ],
      },
    },
    {
      title: "Dos ejemplos",
      beats: 4,
      beatMs: 3200,
      tutor: {
        say: ["Primero f(a) y f′(a). Con eso salen las dos rectas."],
        doubts: [
          {
            id: "fracciones",
            label: "¿Puedo dejar la normal sin despejar?",
            message: "Sí: y − 2 = −(x − 2)/9 ya es la recta normal.",
            detail: ["Despejar y sirve para leer la pendiente y la ordenada en el origen."],
          },
        ],
      },
    },
    {
      title: "Tangente horizontal",
      beats: 2,
      tutor: {
        say: ["Si f′(a) = 0, la fórmula −1/m no sirve. Mira el dibujo."],
        doubts: [
          {
            id: "vertical",
            label: "¿Una recta vertical tiene ecuación?",
            message: "Sí, pero no de la forma y = mx + n: es x = a.",
            detail: ["Su pendiente no existe (sería «infinita»)."],
          },
        ],
      },
    },
    {
      title: "Reto: la normal por un punto",
      done: result?.ok === true,
      tutor: {
        say: ["Mueve P y mira dónde corta la normal el eje x."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "La normal en (a, a²) es y − a² = −(x − a)/(2a).",
            detail: ["Corta el eje x en x = a + 2a³. Busca a + 2a³ = 3."],
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="d2b-07"
      title="Recta tangente y recta normal"
      level="2.º de Bachillerato"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const a = state.a,
            fa = sq(a),
            m = 2 * a;
          const flat = Math.abs(m) < 1e-9;
          return (
            <>
              <PageHeading eyebrow="Explicar · dos rectas perpendiculares">Tangente y normal</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Mueve P por y = x². Las dos rectas pasan por P.</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex={String.raw`\text{tangente: }y-f(a)=f'(a)\,(x-a)`} />
                    <Formula tex={texLine(m, fa - m * a)} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex={String.raw`\text{normal: }y-f(a)=-\frac{1}{f'(a)}\,(x-a)`} />
                    <p className="nb-caption">Pendiente −1/m: perpendicular a la tangente.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    {flat ? (
                      <Formula tex={`x=${tx(a)}`} />
                    ) : (
                      <Formula
                        tex={String.raw`y-${tx(fa)}=-\frac{1}{${tx(m)}}\,(x${a < 0 ? "+" : "-"}${tx(Math.abs(a))})`}
                      />
                    )}
                    <Note tone="green">En x = 1: tangente y = 2x − 1 y normal y = −x/2 + 3/2.</Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Parábola con la tangente y la normal en P" xMin={-2.6} xMax={2.6} yMin={-0.4} yMax={-0.4 + sameScale(5.2)}>
                    {(plot) => (
                      <>
                        <Curve plot={plot} f={sq} />
                        <TangentAndNormal plot={plot} a={a} fa={fa} m={m} showNormal={beat >= 1} />
                        <PointOnCurve plot={plot} f={sq} x={a} name="P" color={C.curve} side={a >= 0 ? 1 : -1} min={-1.6} max={1.6} step={0.1} onMove={(a) => setState((s) => ({ ...s, a }))} />
                      </>
                    )}
                  </CartesianPlane>
                  <p className="nb-caption">Verde: la tangente. Morado: la normal. Los ejes tienen la misma escala.</p>
                </div>
              </div>
            </>
          );
        }
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Ejemplos · f(a) y f′(a)">Dos ejemplos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">y = x³ − 3x en x = 2</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex={String.raw`f(2)=2\qquad f'(x)=3x^2-3,\ f'(2)=9`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex={String.raw`\text{tangente: }y=2+9(x-2)=9x-16`} />
                    <Formula tex={String.raw`\text{normal: }y-2=-\tfrac19(x-2)`} />
                  </Reveal>
                </div>
                <div>
                  <p className="nb-lead">y = x² en x = 3</p>
                  <Reveal at={2} beat={beat}>
                    <Formula tex={String.raw`f(3)=9\qquad f'(3)=6`} />
                  </Reveal>
                  <Reveal at={3} beat={beat}>
                    <Formula tex={String.raw`\text{tangente: }y=9+6(x-3)=6x-9`} />
                    <Formula tex={String.raw`\text{normal: }y=-\tfrac16x+\tfrac{19}{2}`} />
                    <Note tone="green">La tangente corta el eje y en −9.</Note>
                  </Reveal>
                </div>
              </div>
            </>
          );
        if (page === 2) {
          const b = state.b,
            fb = cubic(b),
            m = dCubic(b);
          const flat = Math.abs(m) < 1e-9;
          return (
            <>
              <PageHeading eyebrow="Atención · pendiente cero">Tangente horizontal, normal vertical</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Mueve P por y = x³ − 3x hasta x = 1 o x = −1.</p>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Ahora f′({es(b)}) = {es(m, 2)}.{" "}
                      {flat ? "La tangente es horizontal." : "La normal tiene pendiente −1/f′."}
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex={String.raw`f'(a)=0\ \Rightarrow\ \text{tangente: } y=f(a)`} />
                    <Formula tex={String.raw`\phantom{f'(a)=0\ \Rightarrow\ }\text{normal: } x=a`} />
                    <Note tone="green">En x = 1: tangente y = −2 y normal x = 1.</Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Cúbica con la tangente y la normal en P" xMin={-4.1} xMax={4.1} yMin={-2.6} yMax={-2.6 + sameScale(8.2)}>
                    {(plot) => (
                      <>
                        <Curve plot={plot} f={cubic} />
                        <TangentAndNormal plot={plot} a={b} fa={fb} m={m} />
                        <PointOnCurve plot={plot} f={cubic} x={b} name="P" color={C.curve} side={b >= 0 ? 1 : -1} min={-2} max={2} step={0.1} onMove={(b) => setState((s) => ({ ...s, b }))} />
                      </>
                    )}
                  </CartesianPlane>
                </div>
              </div>
            </>
          );
        }
        const q = state.q,
          fq = sq(q),
          m = 2 * q;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">
              Una normal que pase por Q
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Arrastra P por y = x² hasta que la normal en P pase por
                  Q = (3, 0).
                </p>
                <p className="nb-caption">P se mueve de 0,1 en 0,1.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane label="Reto: normal a la parábola que pase por Q" xMin={-1.5} xMax={4} yMin={-0.6} yMax={-0.6 + sameScale(5.5)}>
                  {(plot) => (
                    <>
                      <Curve plot={plot} f={sq} />
                      <TangentAndNormal plot={plot} a={q} fa={fq} m={m} />
                      <circle cx={plot.x(3)} cy={plot.y(0)} r={6} fill={C.secant} />
                      <text x={plot.x(3)} y={plot.y(0) + 22} textAnchor="middle" fill={C.secant} fontSize={15}>
                        Q
                      </text>
                      <PointOnCurve plot={plot} f={sq} x={q} name="P" color={C.curve} side={-1} min={-1.5} max={1.6} step={0.1} onMove={(q) => setState((s) => ({ ...s, q, checked: false }))} />
                    </>
                  )}
                </CartesianPlane>
                <p className="nb-caption">Verde: la tangente. Morado: la normal.</p>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve, Line, PointOnCurve, Tag } from "../kit";
import { es, Feedback, num } from "./shared";

const exp = Math.exp;
const ln = (x: number) => (x <= 0 ? NaN : Math.log(x));
const xx = (x: number) => (x <= 0 ? NaN : x ** x);

type State = { a: number; b: number; r: number; checked: boolean };
const INITIAL: State = { a: 0.5, b: 1.5, r: -0.5, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    a: num(s.a, 0.5, -2, 1.8),
    b: num(s.b, 1.5, 0.3, 5),
    r: num(s.r, -0.5, -2, 2),
    checked: s.checked === true,
  };
};

/** Reto: la tangente a eˣ en x = r pasa por el origen solo si r = 1. */
export function checkOriginTangent(r: number) {
  const intercept = exp(r) * (1 - r);
  if (Math.abs(intercept) < 1e-9)
    return {
      ok: true,
      message: "Conseguido: en x = 1 la tangente es y = e · x, que pasa por el origen. Su pendiente, e, coincide con la altura del punto.",
    };
  return {
    ok: false,
    message:
      intercept > 0
        ? `La tangente corta el eje y en ${es(intercept, 2)}, por encima del origen. Mueve P a la derecha.`
        : `La tangente corta el eje y en ${es(intercept, 2)}, por debajo del origen. Mueve P a la izquierda.`,
  };
}

export default function L08ExpLog() {
  const [state, setState] = useNotebookState("d1b-08", INITIAL, validate);
  const result = state.checked ? checkOriginTangent(state.r) : null;

  const pages: NotebookPage[] = [
    {
      title: "eˣ es su propia derivada",
      beats: 3,
      tutor: {
        say: ["Mueve P por eˣ y compara la altura del punto con la pendiente de su tangente."],
        doubts: [
          {
            id: "e",
            label: "¿Qué tiene de especial el número e?",
            message: "Es la única base para la que la pendiente coincide con la altura.",
            detail: [
              "Con 2ˣ la pendiente es 2ˣ · ln 2 ≈ 0,69 · 2ˣ, y con 3ˣ es ≈ 1,10 · 3ˣ. Con e ≈ 2,718 el factor es exactamente ln e = 1.",
            ],
          },
        ],
      },
    },
    {
      title: "ln x: la pendiente es 1/x",
      beats: 2,
      tutor: {
        say: ["El logaritmo crece cada vez más despacio. ¿Cuánto? Mira la pendiente."],
        doubts: [
          {
            id: "cadena",
            label: "¿Cómo derivo ln(x² + 1)?",
            message: "Con la cadena: (ln f)′ = f′/f.",
            detail: ["(ln(x² + 1))′ = 2x / (x² + 1)."],
          },
        ],
      },
    },
    {
      title: "Derivación logarítmica",
      beats: 4,
      beatMs: 3200,
      tutor: {
        say: ["Cuando x está en la base y en el exponente, ninguna regla sirve directamente. Se toman logaritmos."],
        doubts: [
          {
            id: "por-que",
            label: "¿Por qué no sirve (xⁿ)′ = n xⁿ⁻¹?",
            message: "Porque esa regla es para exponentes fijos.",
            detail: ["En xˣ el exponente también cambia. Tampoco sirve la de aˣ, que es para base fija."],
          },
        ],
      },
    },
    {
      title: "Reto: una tangente por el origen",
      done: result?.ok === true,
      tutor: {
        say: ["Busca el punto de eˣ cuya tangente pasa por el origen."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "La tangente en a es y = eᵃ(x − a) + eᵃ.",
            detail: ["En x = 0 vale eᵃ(1 − a). Para que pase por el origen, 1 − a = 0."],
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="d1b-08"
      title="Derivadas de eˣ, aˣ y ln x"
      level="1.º de Bachillerato"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const a = state.a,
            ea = exp(a);
          return (
            <>
              <PageHeading eyebrow="Explorar · una función muy especial">
                eˣ es su propia derivada
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">
                    En cada punto de y = eˣ, la pendiente de la tangente es igual
                    a la altura del punto.
                  </p>
                  <Formula tex={String.raw`e^{${es(a, 2).replace(",", "{,}").replace("−", "-")}}\approx${es(ea, 2).replace(",", "{,}")}`} />
                  <Reveal at={1} beat={beat}>
                    <p>
                      El triángulo verde avanza 1 y sube {es(ea, 2)}: lo mismo
                      que mide el segmento morado.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex={String.raw`(e^x)'=e^x\qquad(a^x)'=a^x\ln a`} />
                    <p className="nb-caption">aˣ = e^(x ln a), y la cadena da el factor ln a.</p>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="eˣ con su tangente en P y el triángulo de pendiente" xMin={-2.5} xMax={3} yMin={-0.6} yMax={7}>
                    {(plot) => (
                      <>
                        <Curve plot={plot} f={exp} />
                        <line x1={plot.x(a)} x2={plot.x(a)} y1={plot.y(0)} y2={plot.y(ea)} stroke={C.point} strokeWidth={3} />
                        {beat >= 1 && (
                          <>
                            <Line plot={plot} through={[a, ea]} slope={ea} color={C.tangent} dashed />
                            <path
                              d={`M ${plot.x(a)} ${plot.y(ea)} H ${plot.x(a + 1)} V ${plot.y(2 * ea)}`}
                              fill="none"
                              stroke={C.tangent}
                              strokeWidth={2}
                            />
                            <Tag plot={plot} x={a + 1} y={1.5 * ea} text="sube eᵃ" color={C.tangent} side={1} dy={5} />
                          </>
                        )}
                        <PointOnCurve plot={plot} f={exp} x={a} name="P" color={C.curve} side={-1} min={-2} max={1.8} step={0.1} onMove={(a) => setState((s) => ({ ...s, a }))} />
                      </>
                    )}
                  </CartesianPlane>
                  <p className="nb-caption">Morado: la altura de P. Verde: la tangente y lo que sube al avanzar 1.</p>
                </div>
              </div>
            </>
          );
        }
        if (page === 1) {
          const b = state.b;
          return (
            <>
              <PageHeading eyebrow="Explorar · el logaritmo">ln x: la pendiente es 1/x</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Mueve P por y = ln x.</p>
                  <Formula tex={String.raw`\text{pendiente en }P=\frac{1}{${es(b, 2).replace(",", "{,}")}}\approx${es(1 / b, 2).replace(",", "{,}")}`} />
                  <Reveal at={1} beat={beat}>
                    <Formula tex={String.raw`(\ln x)'=\frac1x\qquad(\log_a x)'=\frac{1}{x\ln a}`} />
                    <Formula tex={String.raw`(e^{f})'=f'\,e^{f}\qquad(\ln f)'=\frac{f'}{f}`} />
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="ln x, su tangente en P y la curva 1/x" xMin={-0.3} xMax={5.5} yMin={-2.5} yMax={3}>
                    {(plot) => (
                      <>
                        <Curve plot={plot} f={ln} />
                        {beat >= 1 && <Curve plot={plot} f={(x) => (x < 0.25 ? NaN : 1 / x)} color={C.derivative} width={2.5} />}
                        <Line plot={plot} through={[b, ln(b)]} slope={1 / b} color={C.tangent} dashed />
                        {beat >= 1 && <circle cx={plot.x(b)} cy={plot.y(1 / b)} r={5.5} fill={C.derivative} />}
                        <PointOnCurve plot={plot} f={ln} x={b} name="P" color={C.curve} side={-1} min={0.3} max={5} step={0.1} onMove={(b) => setState((s) => ({ ...s, b }))} />
                      </>
                    )}
                  </CartesianPlane>
                  <p className="nb-caption">Naranja: y = 1/x, la derivada de ln x.</p>
                </div>
              </div>
            </>
          );
        }
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Método · tomar logaritmos">Derivación logarítmica</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">f(x) = xˣ, con x &gt; 0.</p>
                  {[
                    [String.raw`\ln f=\ln\left(x^x\right)`, "Se toman logaritmos en los dos miembros."],
                    [String.raw`\ln f=x\ln x`, "Se simplifica con las propiedades de los logaritmos."],
                    [String.raw`\frac{f'}{f}=1\cdot\ln x+x\cdot\frac1x=\ln x+1`, "Se deriva en los dos miembros."],
                    [String.raw`f'(x)=x^x\,(\ln x+1)`, "Se despeja f′."],
                  ].map(([tex, why], i) => (
                    <Reveal key={i} at={i} beat={beat}>
                      <div className="nb-step" data-current={i === beat || undefined}>
                        <Formula tex={tex!} />
                        <p className="nb-caption">{why}</p>
                      </div>
                    </Reveal>
                  ))}
                </div>
                <div>
                  <CartesianPlane label="xˣ y su tangente en x = 1, de pendiente 1" xMin={-0.2} xMax={2.2} yMin={-0.3} yMax={4}>
                    {(plot) => (
                      <>
                        <Curve plot={plot} f={xx} />
                        {beat >= 3 && (
                          <>
                            <Line plot={plot} through={[1, 1]} slope={1} color={C.tangent} dashed />
                            <Tag plot={plot} x={1} y={1} text="f′(1) = 1" color={C.tangent} side={1} dy={22} />
                          </>
                        )}
                      </>
                    )}
                  </CartesianPlane>
                  <Note tone="purple">En x = 1: f′(1) = 1 · (0 + 1) = 1.</Note>
                </div>
              </div>
            </>
          );
        const r = state.r,
          er = exp(r);
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">
              Una tangente a eˣ que pasa por el origen
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Arrastra P por la curva hasta que su tangente pase por el
                  origen.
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
                <CartesianPlane label="Reto: tangente a eˣ que pasa por el origen" xMin={-2.5} xMax={2.5} yMin={-1.5} yMax={7}>
                  {(plot) => (
                    <>
                      <Curve plot={plot} f={exp} />
                      <Line plot={plot} through={[r, er]} slope={er} color={C.point} />
                      <circle cx={plot.x(0)} cy={plot.y(0)} r={6} fill="none" stroke={C.ink} strokeWidth={2} />
                      <Tag plot={plot} x={0} y={0} text="O" color={C.ink} side={-1} dy={18} />
                      <PointOnCurve plot={plot} f={exp} x={r} name="P" color={C.curve} side={-1} min={-2} max={2} step={0.1} onMove={(r) => setState((s) => ({ ...s, r, checked: false }))} />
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

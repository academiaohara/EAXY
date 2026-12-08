"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve, Line, PointOnCurve } from "../kit";
import { es, Feedback, num, QuotientHole } from "../derivadas-1bach/shared";

const expm1 = (x: number) => Math.exp(x) - 1;
const cosQ = (x: number) => (1 - Math.cos(x)) / (x * x);
const logQ = (x: number) => (x <= 0.3 ? NaN : Math.log(x) / x);
/** Reto: (eˣ − 1 − x)/x², con límite 1/2 en 0. */
const challengeQ = (x: number) => (Math.exp(x) - 1 - x) / (x * x);

type State = { x: number; h: number; checked: boolean };
const INITIAL: State = { x: 0.8, h: 1.2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    x: num(s.x, 0.8, -0.9, 1.4),
    h: num(s.h, 1.2, -0.5, 1.8),
    checked: s.checked === true,
  };
};

/** Reto: el tapón H tiene que tapar el hueco de (eˣ − 1 − x)/x² en x = 0, a la altura 1/2. */
export function checkPlug(h: number) {
  if (Math.abs(h - 0.5) < 1e-6)
    return {
      ok: true,
      message: "Conseguido: (eˣ − 1 − x)/x² → (eˣ − 1)/(2x) → eˣ/2, que en 0 vale 1/2. Dos veces L'Hôpital.",
    };
  return {
    ok: false,
    message:
      h > 0.5
        ? `H está a ${es(h)}, por encima del límite. Deriva arriba y abajo hasta que deje de salir 0/0.`
        : `H está a ${es(h)}, por debajo del límite. Deriva arriba y abajo hasta que deje de salir 0/0.`,
  };
}

export default function D09Lhopital() {
  const [state, setState] = useNotebookState("d2b-09", INITIAL, validate);
  const result = state.checked ? checkPlug(state.h) : null;

  const pages: NotebookPage[] = [
    {
      title: "Por qué funciona",
      beats: 3,
      tutor: {
        say: ["Cerca de 0 las dos funciones valen casi 0, pero se parecen a sus tangentes. El cociente es el de las pendientes."],
        doubts: [
          {
            id: "cociente",
            label: "¿Es la derivada del cociente?",
            message: "No. Se derivan numerador y denominador por separado.",
            detail: ["Nada de (f′g − fg′)/g². Es f′ entre g′."],
          },
          {
            id: "cuando",
            label: "¿Cuándo se puede usar?",
            message: "Solo con 0/0 o ∞/∞, y si existe el límite de f′/g′.",
            detail: ["Otras formas (0 · ∞, ∞ − ∞, 1^∞) se pasan antes a un cociente."],
          },
        ],
      },
    },
    {
      title: "Dos veces",
      beats: 3,
      tutor: {
        say: ["Si al derivar sigue saliendo 0/0, se vuelve a aplicar."],
        doubts: [
          {
            id: "comprobar",
            label: "¿Cómo sé cuándo parar?",
            message: "Sustituye en cada paso. Si ya no sale 0/0, ese es el límite.",
            detail: ["En cos x / 2 sale 1/2: ya no hay indeterminación."],
          },
        ],
      },
    },
    {
      title: "Con infinito",
      beats: 2,
      tutor: {
        say: ["La regla vale también para ∞/∞ y cuando x tiende a infinito."],
        doubts: [
          {
            id: "lento",
            label: "¿Qué significa el resultado?",
            message: "ln x crece mucho más despacio que x.",
            detail: ["Por eso su cociente se acerca a 0, aunque los dos tiendan a infinito."],
          },
        ],
      },
    },
    {
      title: "Reto: tapa el hueco",
      done: result?.ok === true,
      tutor: {
        say: ["Cerca de 0 no hay datos: el límite solo se averigua con la regla."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "En x = 0 sale 0/0. Deriva: (eˣ − 1)/(2x), otra vez 0/0.",
            detail: ["Deriva otra vez y sustituye x = 0."],
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="d2b-09"
      title="Regla de L’Hôpital"
      level="2.º de Bachillerato"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const x = state.x;
          const zero = Math.abs(x) < 1e-9;
          const fx = expm1(x);
          return (
            <>
              <PageHeading eyebrow="Explicar · el cociente de dos pendientes">Por qué funciona L’Hôpital</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">
                    Calculamos lim (eˣ − 1)/x cuando x → 0. Mueve X hacia 0.
                  </p>
                  <Reveal at={0} beat={beat}>
                    <p>
                      {zero
                        ? "En x = 0 sale 0/0: no se puede dividir."
                        : `En x = ${es(x)}: el cociente vale ≈ ${es(fx / x, 3)}.`}
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Cerca de 0, eˣ − 1 casi coincide con su tangente, de
                      pendiente f′(0) = 1. El denominador x tiene pendiente
                      g′(0) = 1. El cociente se acerca a 1/1.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex={String.raw`\lim_{x\to0}\frac{e^x-1}{x}=\lim_{x\to0}\frac{e^x}{1}=1`} />
                    <Note tone="green">0/0 o ∞/∞: el límite de f/g es el de f′/g′.</Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="eˣ − 1 y x cerca de 0" xMin={-1} xMax={1.5} yMin={-1} yMax={3.4}>
                    {(plot) => (
                      <>
                        <Curve plot={plot} f={(t) => t} color={C.secant} />
                        <Curve plot={plot} f={expm1} />
                        {beat >= 1 && <Line plot={plot} through={[0, 0]} slope={1} color={C.tangent} dashed />}
                        <line x1={plot.x(x)} x2={plot.x(x)} y1={plot.y(0)} y2={plot.y(fx)} stroke={C.curve} strokeWidth={2} strokeDasharray="3 3" />
                        <PointOnCurve plot={plot} f={expm1} x={x} name="X" color={C.curve} side={-1} min={-0.9} max={1.4} step={0.1} onMove={(x) => setState((s) => ({ ...s, x }))} />
                      </>
                    )}
                  </CartesianPlane>
                  <p className="nb-caption">Azul: eˣ − 1. Naranja: x. Verde: la tangente común en 0.</p>
                </div>
              </div>
            </>
          );
        }
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Ejemplo · repetir la regla">Dos veces L’Hôpital</PageHeading>
              <div className="nb-columns">
                <div>
                  {[
                    [String.raw`\lim_{x\to0}\frac{1-\cos x}{x^2}\quad\left(\tfrac00\right)`, "Sustituir da 0/0."],
                    [String.raw`=\lim_{x\to0}\frac{\sin x}{2x}\quad\left(\tfrac00\right)`, "Se deriva arriba y abajo: otra vez 0/0."],
                    [String.raw`=\lim_{x\to0}\frac{\cos x}{2}=\frac12`, "Se deriva otra vez. Ya no hay indeterminación."],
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
                  <CartesianPlane label="(1 − cos x)/x² con su hueco en 0" xMin={-6.5} xMax={6.5} yMin={-0.05} yMax={0.62}>
                    {(plot) => <QuotientHole plot={plot} q={cosQ} a={0} limit={0.5} showLimit={beat >= 2} />}
                  </CartesianPlane>
                  <p className="nb-caption">La función no existe en 0. El límite tapa el hueco.</p>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Ampliar · infinito entre infinito">Con infinito</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">lim ln x / x cuando x → +∞</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex={String.raw`\frac{\ln x}{x}\quad\left(\tfrac\infty\infty\right)`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex={String.raw`\lim_{x\to+\infty}\frac{1/x}{1}=0`} />
                    <Note tone="green">ln x crece mucho más despacio que x.</Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="ln x / x para x grande" xMin={-1} xMax={40} yMin={-0.1} yMax={0.45}>
                    {(plot) => (
                      <>
                        <Curve plot={plot} f={logQ} />
                        {beat >= 1 && <Line plot={plot} through={[0, 0]} slope={0} color={C.tangent} dashed />}
                      </>
                    )}
                  </CartesianPlane>
                  <p className="nb-caption">La curva se acerca a 0 sin llegar a tocarlo.</p>
                </div>
              </div>
            </>
          );
        const h = state.h;
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Tapa el hueco</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  La gráfica es (eˣ − 1 − x)/x², pero cerca de 0 no se ve. Sube o
                  baja el tapón H hasta la altura del límite en x = 0.
                </p>
                <p className="nb-caption">H se mueve de 0,05 en 0,05.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane label="Reto: el límite de (eˣ − 1 − x)/x² en 0" xMin={-3.2} xMax={3.2} yMin={-0.6} yMax={2}>
                  {(plot) => (
                    <>
                      {!solved && (
                        <rect x={plot.x(-1)} y={plot.top} width={plot.x(1) - plot.x(-1)} height={plot.bottom - plot.top} fill="#67788a22" />
                      )}
                      <Curve plot={plot} f={(x) => (Math.abs(x) < 1e-9 || (!solved && Math.abs(x) < 1) ? NaN : challengeQ(x))} />
                      <circle cx={plot.x(0)} cy={plot.y(0.5)} r={solved ? 6 : 0} fill={C.tangent} />
                      <DraggablePoint
                        x={plot.x(0)}
                        y={plot.y(h)}
                        label="H"
                        color={C.point}
                        step={Math.abs(plot.y(0) - plot.y(0.05))}
                        onMove={(_, py) => {
                          const v = Math.round(plot.uny(py) / 0.05) * 0.05;
                          setState((s) => ({ ...s, h: Number(num(v, 1.2, -0.5, 1.8).toFixed(6)), checked: false }));
                        }}
                      />
                      <text x={plot.x(0) + 14} y={plot.y(h) + 5} fill={C.point} fontSize={15}>
                        H
                      </text>
                    </>
                  )}
                </CartesianPlane>
                <p className="nb-caption">Gris: la zona sin datos. Al acertar se ve la curva entera.</p>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

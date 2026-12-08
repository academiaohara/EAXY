"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { useTween } from "../tween";
import { C, Curve, Line, Tag, type Fn } from "../kit";
import { es, Feedback, num } from "./shared";

const abs = Math.abs;
const texNum = (n: number) => es(Math.abs(n), 2).replace(",", "{,}");
/** «c + m(x − 1)» en TeX, con el signo de m bien escrito. */
const texSigned = (c: number, m: number) =>
  `${c < 0 ? "-" : ""}${texNum(c)}${m < 0 ? "-" : "+"}${texNum(m)}(x-1)`;

type State = { c: number; m: number; checked: boolean };
const INITIAL: State = { c: 2, m: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    c: num(s.c, 2, -2, 5),
    m: num(s.m, 0, -4, 6),
    checked: s.checked === true,
  };
};

/** Reto: x² hasta x = 1 y, a partir de ahí, la recta c + m(x − 1). */
export function checkJoin(c: number, m: number) {
  if (abs(c - 1) > 1e-9)
    return {
      ok: false,
      message: `Hay un salto en x = 1: la parábola llega a altura 1 y la recta sale de ${es(c, 2)}. Sin continuidad no puede haber derivada.`,
    };
  if (abs(m - 2) > 1e-9)
    return {
      ok: false,
      message: `Ya no hay salto, pero hay una esquina: por la izquierda la pendiente es 2 y por la derecha ${es(m, 2)}. Gira la recta.`,
    };
  return {
    ok: true,
    message: "Conseguido: f(1) = 1 por los dos lados y f′(1⁻) = f′(1⁺) = 2. La función es derivable en x = 1.",
  };
}

const CASES: { title: string; text: string; f: Fn; a: number; verdict: string; ok: boolean }[] = [
  {
    title: "Empalme suave",
    text: "x² a la izquierda de 1 y 2x − 1 a la derecha: las dos ramas llegan con pendiente 2.",
    f: (x) => (x <= 1 ? x * x : 2 * x - 1),
    a: 1,
    verdict: "Derivable: f′(1) = 2.",
    ok: true,
  },
  {
    title: "Esquina",
    text: "La rama izquierda llega con pendiente 2 y la derecha sale con pendiente 3.",
    f: (x) => (x <= 1 ? x * x : 3 * x - 2),
    a: 1,
    verdict: "Continua pero no derivable: f′(1⁻) = 2 ≠ 3 = f′(1⁺).",
    ok: false,
  },
  {
    title: "Salto",
    text: "La función salta en x = 1.",
    f: (x) => (x < 1 ? x * x : x + 1),
    a: 1,
    verdict: "Ni siquiera es continua: no puede ser derivable.",
    ok: false,
  },
  {
    title: "Tangente vertical",
    text: "∛x en x = 0: las secantes se ponen cada vez más verticales.",
    f: (x) => Math.cbrt(x),
    a: 0,
    verdict: "Continua pero no derivable: la pendiente límite es infinita.",
    ok: false,
  },
];

export default function L04Derivabilidad() {
  const [state, setState] = useNotebookState("d1b-04", INITIAL, validate);
  const result = state.checked ? checkJoin(state.c, state.m) : null;

  const pages: NotebookPage[] = [
    {
      title: "Derivadas laterales",
      beats: 4,
      beatMs: 2600,
      tutor: {
        say: ["La derivada es un límite, y un límite tiene dos lados. Mira qué pasa en |x|."],
        doubts: [
          {
            id: "lados",
            label: "¿Por qué en |x| salen 1 y −1?",
            message: "Porque |x| son dos rectas pegadas en el origen.",
            detail: ["A la derecha |x| = x, que tiene pendiente 1. A la izquierda |x| = −x, con pendiente −1. Las secantes de cada lado no se ponen de acuerdo."],
          },
        ],
      },
    },
    {
      title: "Cuándo falla la derivabilidad",
      beats: 4,
      beatMs: 3200,
      tutor: {
        say: ["Cuatro situaciones típicas. Fíjate en las pendientes a cada lado del punto marcado."],
        doubts: [
          {
            id: "vertical",
            label: "¿Una tangente vertical no es una tangente?",
            message: "Sí es una tangente, pero su pendiente no es un número.",
            detail: ["La derivada tiene que ser un número finito. Una recta vertical tendría pendiente «infinita»."],
          },
        ],
      },
    },
    {
      title: "Derivable implica continua",
      beats: 2,
      tutor: {
        say: ["Una consecuencia importante, y por qué no funciona al revés."],
      },
    },
    {
      title: "Reto: empalma sin esquina",
      done: result?.ok === true,
      tutor: {
        say: ["Mueve el arranque de la recta y gírala para que la función sea derivable en x = 1."],
        doubts: [
          {
            id: "dos",
            label: "¿Qué dos cosas tengo que conseguir?",
            message: "Que no haya salto y que no haya esquina.",
            detail: ["Primero la recta tiene que empezar donde acaba la parábola, en (1, 1). Después su pendiente tiene que coincidir con la de x² en 1, que es 2."],
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="d1b-04"
      title="Derivadas laterales y derivabilidad"
      level="1.º de Bachillerato"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) return <LateralSheet beat={beat} />;
        if (page === 1) return <CasesSheet beat={beat} />;
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Relacionar · derivabilidad y continuidad">
                Si es derivable, es continua
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex={String.raw`\begin{aligned}f(x)-f(a)&=\frac{f(x)-f(a)}{x-a}\,(x-a)\\&\xrightarrow{\,x\to a\,}\ f'(a)\cdot 0=0\end{aligned}`} />
                    <p>
                      Si existe f′(a), entonces f(x) → f(a): la función es
                      <mark> continua</mark> en a.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Note tone="red">
                      Al revés no: |x| es continua en 0 y no es derivable allí.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Gráfica de |x|, continua pero con una esquina en 0" xMin={-2.5} xMax={2.5} yMin={-0.6} yMax={2.6}>
                    {(plot) => (
                      <>
                        <Curve plot={plot} f={abs} />
                        <circle cx={plot.x(0)} cy={plot.y(0)} r={5.5} fill={C.point} />
                        {beat >= 1 && <Tag plot={plot} x={0} y={0} text="esquina" color={C.point} side={1} dy={18} />}
                      </>
                    )}
                  </CartesianPlane>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">
              Empalma sin esquina
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Hasta x = 1 la función es x². A partir de ahí es una recta.
                  Arrastra su arranque A y su asa H para que la función sea
                  derivable en x = 1.
                </p>
                <Formula tex={String.raw`f(x)=\begin{cases}x^2 & x\le 1\\ ${texSigned(state.c, state.m)} & x>1\end{cases}`} />
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane label="Reto: empalmar x² con una recta en x = 1" xMin={-1.5} xMax={3.2} yMin={-1.5} yMax={6}>
                  {(plot) => (
                    <>
                      <Curve plot={plot} f={(x) => (x <= 1 ? x * x : NaN)} />
                      <Curve plot={plot} f={(x) => (x >= 1 ? state.c + state.m * (x - 1) : NaN)} color={C.point} />
                      <circle cx={plot.x(1)} cy={plot.y(1)} r={4.5} fill={C.curve} />
                      <Tag plot={plot} x={1} y={state.c} text="A" color={C.point} side={-1} />
                      <Tag plot={plot} x={2} y={state.c + state.m} text="H" color={C.point} side={1} />
                      <DraggablePoint
                        x={plot.x(1)}
                        y={plot.y(state.c)}
                        label="A: arranque de la recta"
                        color={C.point}
                        step={Math.abs(plot.y(0) - plot.y(0.25))}
                        onMove={(_, py) =>
                          setState((s) => ({ ...s, c: num(Math.round(plot.uny(py) * 4) / 4, s.c, -2, 5), checked: false }))
                        }
                      />
                      <DraggablePoint
                        x={plot.x(2)}
                        y={plot.y(state.c + state.m)}
                        label="H: inclinación de la recta"
                        color={C.point}
                        step={Math.abs(plot.y(0) - plot.y(0.25))}
                        onMove={(_, py) =>
                          setState((s) => ({ ...s, m: num(Math.round((plot.uny(py) - s.c) * 4) / 4, s.m, -4, 6), checked: false }))
                        }
                      />
                    </>
                  )}
                </CartesianPlane>
                <p className="nb-caption">Los puntos se mueven de 0,25 en 0,25.</p>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

const SIDES = [1.5, 0.6, 1.5, 0.6];

function LateralSheet({ beat }: { beat: number }) {
  const right = beat < 2;
  const h = useTween(SIDES[beat]!, beat, 900);
  const q = right ? h : -h;
  return (
    <>
      <PageHeading eyebrow="Explicar · un límite con dos lados">
        Derivada por la derecha y por la izquierda
      </PageHeading>
      <div className="nb-columns">
        <div>
          <Reveal at={0} beat={beat}>
            <Formula tex={String.raw`f'(a^+)=\lim_{x\to a^+}\frac{f(x)-f(a)}{x-a}`} />
            <p className="nb-caption">Por la derecha: con x &gt; a. En |x| y a = 0 vale 1.</p>
          </Reveal>
          <Reveal at={2} beat={beat}>
            <Formula tex={String.raw`f'(a^-)=\lim_{x\to a^-}\frac{f(x)-f(a)}{x-a}`} />
            <p className="nb-caption">Por la izquierda: con x &lt; a. En |x| y a = 0 vale −1.</p>
          </Reveal>
          <Reveal at={3} beat={beat}>
            <Note tone="green">
              f es derivable en a si existen f′(a⁻) y f′(a⁺), son finitas e
              iguales. En |x| no coinciden: no es derivable en 0.
            </Note>
          </Reveal>
        </div>
        <div>
          <CartesianPlane label="Secantes de |x| desde el origen, por la derecha y por la izquierda" xMin={-2.5} xMax={2.5} yMin={-0.6} yMax={2.6}>
            {(plot) => (
              <>
                <Curve plot={plot} f={abs} />
                <Line plot={plot} through={[0, 0]} slope={right ? 1 : -1} color={right ? C.secant : C.tangent} />
                <circle cx={plot.x(q)} cy={plot.y(abs(q))} r={5} fill={C.point} />
                <Tag plot={plot} x={q} y={abs(q)} text="Q" color={C.point} side={right ? 1 : -1} />
                <circle cx={plot.x(0)} cy={plot.y(0)} r={5} fill={C.curve} />
                <text x={plot.left + 8} y={plot.top + 18} fill={right ? C.secant : C.tangent} fontSize={15}>
                  {right ? "por la derecha: pendiente 1" : "por la izquierda: pendiente −1"}
                </text>
              </>
            )}
          </CartesianPlane>
        </div>
      </div>
    </>
  );
}

function CasesSheet({ beat }: { beat: number }) {
  const item = CASES[beat]!;
  const isJump = beat === 2;
  return (
    <>
      <PageHeading eyebrow="Clasificar · cuatro situaciones">
        Cuándo falla la derivabilidad
      </PageHeading>
      <div className="nb-columns">
        <div>
          {CASES.map((entry, i) => (
            <Reveal key={i} at={i} beat={beat}>
              <div className="nb-step" data-current={i === beat || undefined}>
                <p>
                  <strong>{entry.title}.</strong> {entry.text}
                </p>
                {i === beat && <Note tone={entry.ok ? "green" : "red"}>{entry.verdict}</Note>}
              </div>
            </Reveal>
          ))}
        </div>
        <div>
          <CartesianPlane label={`${item.title}: ${item.text}`} xMin={-2} xMax={3} yMin={-2} yMax={4.5}>
            {(plot) => (
              <>
                {isJump ? (
                  <>
                    <Curve plot={plot} f={(x) => (x < 1 ? x * x : NaN)} />
                    <Curve plot={plot} f={(x) => (x >= 1 ? x + 1 : NaN)} />
                    <circle cx={plot.x(1)} cy={plot.y(1)} r={5} fill="#fff" stroke={C.curve} strokeWidth={2.5} />
                    <circle cx={plot.x(1)} cy={plot.y(2)} r={5} fill={C.curve} />
                  </>
                ) : (
                  <>
                    <Curve plot={plot} f={item.f} />
                    <circle cx={plot.x(item.a)} cy={plot.y(item.f(item.a))} r={5.5} fill={C.point} />
                  </>
                )}
                {beat === 0 && <Line plot={plot} through={[1, 1]} slope={2} color={C.tangent} dashed />}
                {beat === 1 && (
                  <>
                    <Line plot={plot} through={[1, 1]} slope={2} color={C.tangent} dashed />
                    <Line plot={plot} through={[1, 1]} slope={3} color={C.secant} dashed />
                  </>
                )}
                {beat === 3 && <line x1={plot.x(0)} x2={plot.x(0)} y1={plot.top} y2={plot.bottom} stroke={C.secant} strokeWidth={2.5} strokeDasharray="8 5" />}
              </>
            )}
          </CartesianPlane>
        </div>
      </div>
    </>
  );
}

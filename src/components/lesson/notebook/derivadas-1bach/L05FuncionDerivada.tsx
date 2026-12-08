"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { texRelation as rel } from "../format";
import { C, Curve, Line, PointOnCurve, Tag } from "../kit";
import { es, Feedback, num } from "./shared";

const cube = (x: number) => x ** 3;
const g = (x: number) => x ** 3 - 3 * x;
const dg = (x: number) => 3 * x * x - 3;
const XS = [-2, -1, 0, 1, 2];

type State = { p: number; shift: number; marks: number[]; checked: boolean };
const INITIAL: State = { p: 1, shift: 0, marks: [0, 0, 0, 0, 0], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const marks = Array.isArray(s.marks) && s.marks.length === 5 ? s.marks : INITIAL.marks;
  return {
    p: num(s.p, 1, -1.5, 1.5),
    shift: num(s.shift, 0, -3, 4),
    marks: marks.map((m) => num(m, 0, -5, 10)),
    checked: s.checked === true,
  };
};

/** Reto: alturas de f′ en −2, −1, 0, 1, 2 para f(x) = x³ − 3x. */
export function checkMarks(marks: number[]) {
  const wrong = XS.filter((x, i) => Math.abs(marks[i]! - dg(x)) > 1e-9);
  if (wrong.length === 0)
    return {
      ok: true,
      message: "Conseguido: los cinco puntos están sobre f′(x) = 3x² − 3. En x = ±1 la tangente es horizontal y la derivada vale 0.",
    };
  const x = wrong[0]!;
  return {
    ok: false,
    message: `Revisa x = ${es(x)}: la pendiente de la tangente ahí es ${es(dg(x))} y has puesto ${es(marks[XS.indexOf(x)]!)}. ${wrong.length > 1 ? `Hay ${wrong.length} puntos por colocar.` : ""}`,
  };
}

export default function L05FuncionDerivada() {
  const [state, setState] = useNotebookState("d1b-05", INITIAL, validate);
  const result = state.checked ? checkMarks(state.marks) : null;

  const pages: NotebookPage[] = [
    {
      title: "La pendiente es una función",
      beats: 2,
      tutor: {
        say: ["A cada x le asignamos la pendiente de la tangente en ese punto: eso es f′."],
        doubts: [
          {
            id: "segunda",
            label: "¿Qué es f″?",
            message: "La derivada de f′.",
            detail: ["f′ también es una función, así que se puede derivar otra vez. Si f(x) = x³, f′(x) = 3x² y f″(x) = 6x."],
          },
        ],
      },
    },
    {
      title: "Potencias",
      beats: 4,
      beatMs: 3000,
      tutor: {
        say: ["Una regla para todas las potencias: el exponente baja multiplicando y se resta uno."],
        doubts: [
          {
            id: "raiz",
            label: "¿Cómo derivo una raíz?",
            message: "Escríbela como potencia: √x = x^{1/2}.",
            detail: ["(x^{1/2})′ = ½ x^{−1/2} = 1/(2√x). Lo mismo con 1/x = x^{−1}: su derivada es −x^{−2} = −1/x²."],
          },
        ],
      },
    },
    {
      title: "Sumas y constantes",
      beats: 3,
      tutor: {
        say: ["Derivar respeta sumas y constantes multiplicando: es una operación lineal."],
        doubts: [
          {
            id: "constante",
            label: "¿Por qué desaparece el +7?",
            message: "Porque subir la gráfica no cambia sus pendientes.",
            detail: ["Mueve la curva arriba y abajo: las tangentes siguen siendo paralelas. La derivada de una constante es 0."],
          },
        ],
      },
    },
    {
      title: "Reto: dibuja la derivada",
      done: result?.ok === true,
      tutor: {
        say: ["Coloca cada punto a la altura de la pendiente de la tangente en esa x."],
        doubts: [
          {
            id: "como",
            label: "¿Cómo sé la altura de cada punto?",
            message: "Mira la tangente en ese punto de la curva azul, o deriva.",
            detail: ["f(x) = x³ − 3x, así que f′(x) = 3x² − 3. En x = 0 la curva baja con pendiente −3; en x = ±1 la tangente es horizontal."],
          },
        ],
      },
    },
  ];

  const setMark = (i: number, value: number) =>
    setState((s) => {
      const marks = [...s.marks];
      marks[i] = value;
      return { ...s, marks, checked: false };
    });

  return (
    <Notebook
      lessonId="d1b-05"
      title="Función derivada: potencias, sumas y constantes"
      level="1.º de Bachillerato"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const p = state.p;
          return (
            <>
              <PageHeading eyebrow="Explorar · de puntos a una función">
                La pendiente también es una función
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">
                    Mueve P sobre f(x) = x³. El punto naranja marca, en la misma
                    x, la pendiente de la tangente.
                  </p>
                  <Formula tex={String.raw`f'(${es(p, 2).replace(",", "{,}").replace("−", "-")})${rel(3 * p * p)}`} />
                  <Reveal at={1} beat={beat}>
                    <p>
                      Al recorrer todos los puntos, el naranja dibuja
                      <mark> f′(x) = 3x²</mark>: la función derivada.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="x³, su tangente en P y el valor de la derivada 3x²" xMin={-2} xMax={2} yMin={-4} yMax={7}>
                    {(plot) => (
                      <>
                        <Curve plot={plot} f={cube} />
                        {beat >= 1 && <Curve plot={plot} f={(x) => 3 * x * x} color={C.derivative} width={2.5} />}
                        <Line plot={plot} through={[p, cube(p)]} slope={3 * p * p} color={C.tangent} dashed />
                        <line x1={plot.x(p)} x2={plot.x(p)} y1={plot.y(cube(p))} y2={plot.y(3 * p * p)} stroke={C.muted} strokeDasharray="4 4" />
                        <circle cx={plot.x(p)} cy={plot.y(3 * p * p)} r={6} fill={C.derivative} />
                        <PointOnCurve plot={plot} f={cube} x={p} name="P" color={C.curve} side={-1} min={-1.5} max={1.5} onMove={(p) => setState((s) => ({ ...s, p }))} />
                      </>
                    )}
                  </CartesianPlane>
                  <p className="nb-caption">Azul: f. Verde: tangente en P. Naranja: f′.</p>
                </div>
              </div>
            </>
          );
        }
        if (page === 1) return <PowersSheet beat={beat} />;
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Reglas · derivar es lineal">
                Sumas y constantes
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex={String.raw`(k\cdot f)'=k\cdot f'\qquad (f+g)'=f'+g'`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex={String.raw`(3x^4-5x^2+7)'=12x^3-10x`} />
                    <Formula tex={String.raw`f'(1)=12-10=2`} />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      La constante 7 desaparece: mover la gráfica arriba o
                      abajo no cambia ninguna pendiente. Arrastra la curva.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="x³ − 3x desplazada verticalmente: las tangentes en x = 1,5 son paralelas" xMin={-2.5} xMax={2.5} yMin={-4} yMax={7}>
                    {(plot) => {
                      const k = state.shift;
                      const f = (x: number) => g(x) + k;
                      return (
                        <>
                          <Curve plot={plot} f={g} color="#9fb4dc" width={2} dashed />
                          <Curve plot={plot} f={f} />
                          <Line plot={plot} through={[1.5, g(1.5)]} slope={dg(1.5)} color="#9fb4dc" dashed width={2} />
                          <Line plot={plot} through={[1.5, f(1.5)]} slope={dg(1.5)} color={C.tangent} />
                          <Tag plot={plot} x={-1} y={f(-1)} text={`+ ${es(k)}`} color={C.point} side={-1} dy={-14} />
                          <DraggablePoint
                            x={plot.x(-1)}
                            y={plot.y(f(-1))}
                            label="Desplazar la curva"
                            color={C.point}
                            step={Math.abs(plot.y(0) - plot.y(0.5))}
                            onMove={(_, py) =>
                              setState((s) => ({ ...s, shift: num(Math.round((plot.uny(py) - g(-1)) * 2) / 2, 0, -3, 4) }))
                            }
                          />
                        </>
                      );
                    }}
                  </CartesianPlane>
                  <p className="nb-caption">Arrastra el punto morado: la curva sube o baja y su tangente no cambia de inclinación.</p>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">
              Dibuja la derivada de x³ − 3x
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Coloca los cinco puntos naranjas a la altura de f′ en x = −2,
                  −1, 0, 1 y 2.
                </p>
                <p className="nb-caption">
                  La altura de cada punto tiene que ser la pendiente de la
                  tangente a la curva azul en esa x. Se mueven de 0,5 en 0,5.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane label="Reto: colocar cinco puntos de la derivada de x³ − 3x" xMin={-2.6} xMax={2.6} yMin={-5} yMax={10}>
                  {(plot) => (
                    <>
                      <Curve plot={plot} f={g} />
                      {result?.ok && <Curve plot={plot} f={dg} color={C.derivative} width={2} dashed />}
                      {XS.map((x, i) => (
                        <g key={x}>
                          <line x1={plot.x(x)} x2={plot.x(x)} y1={plot.top} y2={plot.bottom} stroke="#5856d61f" />
                          <DraggablePoint
                            x={plot.x(x)}
                            y={plot.y(state.marks[i]!)}
                            label={`f′(${x})`}
                            color={C.derivative}
                            step={Math.abs(plot.y(0) - plot.y(0.5))}
                            onMove={(_, py) => setMark(i, num(Math.round(plot.uny(py) * 2) / 2, 0, -5, 10))}
                          />
                        </g>
                      ))}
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

function PowersSheet({ beat }: { beat: number }) {
  const rows = [
    { f: String.raw`(x^n)'=n\,x^{n-1}`, note: "El exponente baja multiplicando y se le resta 1." },
    { f: String.raw`(6x^{10})'=6\cdot10\,x^{9}=60x^9`, note: "El coeficiente se conserva." },
    { f: String.raw`(\sqrt{x})'=(x^{1/2})'=\tfrac12x^{-1/2}=\frac{1}{2\sqrt{x}}`, note: "Una raíz es una potencia de exponente fraccionario." },
    { f: String.raw`\left(\frac1x\right)'=(x^{-1})'=-x^{-2}=-\frac{1}{x^2}`, note: "Y un cociente 1/xⁿ, una potencia de exponente negativo." },
  ];
  const curves = [
    { f: (x: number) => x ** 3, d: (x: number) => 3 * x * x, name: "x³ → 3x²" },
    { f: (x: number) => x ** 3, d: (x: number) => 3 * x * x, name: "x³ → 3x²" },
    { f: (x: number) => (x < 0 ? NaN : Math.sqrt(x)), d: (x: number) => (x <= 0 ? NaN : 1 / (2 * Math.sqrt(x))), name: "√x → 1/(2√x)" },
    // Sin dibujar junto a la asíntota x = 0, para no unir las dos ramas.
    { f: (x: number) => (Math.abs(x) < 0.08 ? NaN : 1 / x), d: (x: number) => (Math.abs(x) < 0.08 ? NaN : -1 / (x * x)), name: "1/x → −1/x²" },
  ];
  const curve = curves[beat]!;
  return (
    <>
      <PageHeading eyebrow="Reglas · potencias">
        La derivada de una potencia
      </PageHeading>
      <div className="nb-columns">
        <div>
          {rows.map((row, i) => (
            <Reveal key={i} at={i} beat={beat}>
              <div className="nb-step" data-current={i === beat || undefined}>
                <Formula tex={row.f} />
                <p className="nb-caption">{row.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <div>
          <CartesianPlane label={`Función y derivada: ${curve.name}`} xMin={-3} xMax={3} yMin={-4} yMax={6}>
            {(plot) => (
              <>
                <Curve plot={plot} f={curve.f} />
                <Curve plot={plot} f={curve.d} color={C.derivative} width={2.5} />
                <text x={plot.left + 8} y={plot.top + 18} fill={C.ink} fontSize={15}>
                  {curve.name}
                </text>
              </>
            )}
          </CartesianPlane>
          <p className="nb-caption">Azul: la función. Naranja: su derivada.</p>
        </div>
      </div>
    </>
  );
}

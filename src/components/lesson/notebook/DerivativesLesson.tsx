"use client";

import { Notebook, Reveal, type NotebookPage } from "./notebook";
import { useNotebookState } from "./state";
import {
  CartesianPlane,
  DraggablePoint,
  EditableNumber,
  Formula,
  Note,
  PageHeading,
  type Plot,
} from "./primitives";
import {
  checkDerivativeChallenge,
  derivativeSample,
  formatCalculusNumber,
  INITIAL_DERIVATIVE,
  snap,
  validateDerivativeState,
  type DerivativeState,
} from "./calculus";
import { texRelationFine as rel } from "./format";
import { useTween } from "./tween";

const BLUE = "#1d5bbf";
const PURPLE = "#7e3fa0";
const GREEN = "#167a3f";
const ORANGE = "#b45309";
const MUTED = "#67788a";
const fmt = (n: number) => formatCalculusNumber(n).plain;

/** Incrementos que recorre la explicación de la hoja 2: Q se acerca a P. */
const APPROACH = [1, 0.5, 0.2, 0.02];
/** Incrementos de la hoja 3: h = 1 mientras se opera; después h → 0. */
const LIMIT = [1, 1, 0.03, 0.03];

function Parabola({ plot }: { plot: Plot }) {
  return (
    <path d={plot.path((x) => x * x)} stroke={BLUE} strokeWidth={3} fill="none" />
  );
}

function Line({
  plot,
  through,
  slope,
  color,
  dashed = false,
}: {
  plot: Plot;
  through: [number, number];
  slope: number;
  color: string;
  dashed?: boolean;
}) {
  return (
    <path
      d={plot.path((x) => through[1] + slope * (x - through[0]))}
      stroke={color}
      strokeWidth={2.5}
      strokeDasharray={dashed ? "8 5" : undefined}
      fill="none"
    />
  );
}

/** Tramos Δx (horizontal) y Δy (vertical) con su nombre al lado, fuera de la curva. */
function Increments({
  plot,
  a,
  b,
}: {
  plot: Plot;
  a: number;
  b: number;
}) {
  const fa = a * a,
    fb = b * b;
  return (
    <g pointerEvents="none">
      <path
        d={`M ${plot.x(a)} ${plot.y(fa)} H ${plot.x(b)} V ${plot.y(fb)}`}
        fill="none"
        stroke={PURPLE}
        strokeDasharray="4 4"
        strokeWidth={2}
      />
      {Math.abs(plot.x(b) - plot.x(a)) > 26 && (
        <text
          x={(plot.x(a) + plot.x(b)) / 2}
          y={plot.y(fa) + 18}
          textAnchor="middle"
          fill={PURPLE}
          fontSize={14}
        >
          Δx
        </text>
      )}
      {Math.abs(plot.y(fb) - plot.y(fa)) > 22 && (
        <text
          x={plot.x(b) + (b >= a ? 8 : -8)}
          y={(plot.y(fa) + plot.y(fb)) / 2 + 5}
          textAnchor={b >= a ? "start" : "end"}
          fill={PURPLE}
          fontSize={14}
        >
          Δy
        </text>
      )}
    </g>
  );
}

function PointLabel({
  plot,
  x,
  name,
  color,
  side = -1,
}: {
  plot: Plot;
  x: number;
  name: string;
  color: string;
  side?: 1 | -1;
}) {
  return (
    <text
      x={plot.x(x) + side * 14}
      y={plot.y(x * x) - 10}
      textAnchor={side < 0 ? "end" : "start"}
      fill={color}
      fontSize={15}
      pointerEvents="none"
    >
      {name}
    </text>
  );
}

function PointControls({
  state,
  onChange,
}: {
  state: DerivativeState;
  onChange: (patch: Partial<DerivativeState>) => void;
}) {
  return (
    <div className="nb-controls" data-notebook-interactive>
      <EditableNumber
        label="Abscisa de P"
        value={state.a}
        min={-2.5}
        max={2.5}
        step={0.05}
        onChange={(a) => onChange({ a })}
      />
      <EditableNumber
        label="Abscisa de Q"
        value={state.b}
        min={-2.5}
        max={2.5}
        step={0.05}
        onChange={(b) => onChange({ b })}
      />
    </div>
  );
}

export function DerivativesLesson() {
  const [state, setState] = useNotebookState(
    "derivadas",
    INITIAL_DERIVATIVE,
    validateDerivativeState,
  );
  const [checked, setChecked] = useNotebookState(
    "derivadas:check",
    { slope: null as number | null },
    (raw) => {
      const value = (raw as { slope?: unknown } | null)?.slope;
      return {
        slope:
          typeof value === "number" &&
          Number.isFinite(value) &&
          value >= -5 &&
          value <= 5
            ? value
            : null,
      };
    },
  );
  const s = derivativeSample(state.a, state.b);
  const change = (patch: Partial<DerivativeState>) =>
    setState((previous) => validateDerivativeState({ ...previous, ...patch }));
  const result =
    checked.slope === state.slope
      ? checkDerivativeChallenge(state.slope)
      : null;
  const reset = () => {
    setState(INITIAL_DERIVATIVE);
    setChecked({ slope: null });
  };

  const pages: NotebookPage[] = [
    {
      title: "La pendiente entre dos puntos",
      beats: 3,
      tutor: {
        say: [
          "Vamos a medir cuánto sube la parábola entre dos puntos.",
          "Pulsa → o el botón de reproducir y lo vemos paso a paso.",
        ],
        doubts: [
          {
            id: "signo",
            label: "¿Por qué Δx o Δy pueden ser negativos?",
            message: "Porque son cambios, no distancias.",
            detail: [
              "Δx = x(Q) − x(P). Si Q está a la izquierda de P, el cambio es negativo.",
              "Lo mismo con Δy: si al ir de P a Q la curva baja, Δy es negativo.",
            ],
          },
          {
            id: "tasa",
            label: "¿Qué tiene que ver la secante con la tasa media?",
            message: String.raw`Su pendiente es justo $\frac{\Delta y}{\Delta x}$.`,
            detail: [
              "La pendiente de una recta es lo que sube por cada unidad que avanza. La secante pasa por P y Q, así que sube Δy mientras avanza Δx.",
            ],
          },
          {
            id: "coinciden",
            label: "¿Qué pasa si pongo P y Q en el mismo sitio?",
            message: "Que no hay recta que calcular: sale 0/0.",
            detail: [
              "Por un solo punto pasan infinitas rectas. Para hablar de una pendiente en un solo punto hace falta el límite, que es lo que verás en las hojas siguientes.",
            ],
          },
        ],
      },
    },
    {
      title: "De secante a tangente",
      beats: 4,
      beatMs: 2600,
      tutor: {
        say: [
          "Ahora acercamos Q a P. Fíjate en cómo gira la secante.",
          "Mira también la tabla: la pendiente se va acercando a un número.",
        ],
        doubts: [
          {
            id: "2a+h",
            label: "¿De dónde sale 2a + h?",
            message: "De simplificar la pendiente de la secante en $f(x)=x^2$.",
            detail: [
              "Con P = (a, a²) y Q = (a + h, (a + h)²), la pendiente es ((a + h)² − a²) / h = (2ah + h²) / h = 2a + h.",
            ],
          },
          {
            id: "h0",
            label: "¿Por qué no se pone h = 0 directamente?",
            message: "Porque con h = 0, Q es P y la fracción queda 0/0.",
            detail: [
              "El límite estudia qué pasa cuando h se acerca a 0 sin llegar nunca a valer 0. Por eso la tabla usa valores cada vez más pequeños.",
            ],
          },
        ],
      },
    },
    {
      title: "La definición, sin saltos",
      beats: 4,
      beatMs: 3000,
      tutor: {
        say: ["Aquí escribimos con fórmulas lo que acabas de ver en el dibujo."],
        doubts: [
          {
            id: "simplificar",
            label: "¿Por qué se puede tachar la h?",
            message: "Porque mientras calculamos, h no es cero.",
            detail: [
              "Dividir h entre h da 1 siempre que h ≠ 0. Primero se simplifica y solo después se hace el límite.",
            ],
          },
          {
            id: "recta",
            label: "¿Cómo sale y = 2x − 1?",
            message: "Con un punto y una pendiente: $y - y_0 = m(x - x_0)$.",
            detail: [
              "El punto es P = (1, 1) y la pendiente es f′(1) = 2. Queda y − 1 = 2(x − 1), es decir, y = 2x − 1.",
            ],
          },
        ],
      },
    },
    {
      title: "Una derivada en cada punto",
      tutor: {
        say: ["Mueve P por la parábola y mira qué hace el punto verde."],
        doubts: [
          {
            id: "altura",
            label: "¿No es lo mismo f(a) que f′(a)?",
            message: "No: f(a) es la altura y f′(a) es la inclinación.",
            detail: [
              "En el vértice, por ejemplo, la altura es 0 y la pendiente también, pero en a = 1 la altura es 1 y la pendiente es 2.",
            ],
          },
        ],
      },
    },
    {
      title: "Construye la tangente",
      done: result?.ok === true,
      tutor: {
        say: ["Ahora te toca a ti: gira la recta con el asa H hasta que sea tangente."],
        doubts: [
          {
            id: "como",
            label: "¿Cómo sé que es tangente?",
            message: "Cerca de P, la recta y la parábola casi se confunden.",
            detail: [
              "Su pendiente tiene que ser f′(1). Puedes calcularla con lo que viste en la hoja 3, o fijarte en el dibujo: si la recta corta la parábola en otro punto cercano, todavía es una secante.",
            ],
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="derivadas"
      title="Derivadas"
      level="1.º de Bachillerato"
      pages={pages}
      onReset={reset}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <ExploreSheet state={state} beat={beat} onChange={change} />
          );
        if (page === 1)
          return <ApproachSheet a={state.a} beat={beat} onChange={change} />;
        if (page === 2) return <LimitSheet beat={beat} />;
        if (page === 3)
          return <DerivativeFunctionSheet a={s.a} onChange={change} />;
        return (
          <ChallengeSheet
            slope={state.slope}
            result={result}
            onSlope={(slope) => change({ slope })}
            onCheck={() => setChecked({ slope: state.slope })}
            onReset={() => {
              change({ slope: 0 });
              setChecked({ slope: null });
            }}
          />
        );
      }}
    </Notebook>
  );
}

/* ── Hoja 1: dos puntos, dos incrementos, una pendiente ── */
function ExploreSheet({
  state,
  beat,
  onChange,
}: {
  state: DerivativeState;
  beat: number;
  onChange: (patch: Partial<DerivativeState>) => void;
}) {
  const s = derivativeSample(state.a, state.b);
  return (
    <>
      <PageHeading eyebrow="Explorar · una tasa media">
        Entre dos puntos, una pendiente
      </PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">
            P y Q son dos puntos de la parábola f(x) = x². Arrástralos: siempre
            se quedan sobre la curva.
          </p>
          <Reveal at={1} beat={beat}>
            <p>
              Al pasar de P a Q, la abscisa avanza Δx y la altura cambia Δy.
            </p>
            <Formula tex={String.raw`\Delta x${rel(s.dx)}\qquad\Delta y${rel(s.dy)}`} />
          </Reveal>
          <Reveal at={2} beat={beat}>
            {s.secant === null ? null : (
              <>
                <p>
                  La recta que une P y Q es una <mark>secante</mark>. Su
                  pendiente es la tasa media:
                </p>
                <Formula
                  tex={String.raw`m_{\mathrm{sec}}=\frac{\Delta y}{\Delta x}${rel(s.secant)}`}
                />
              </>
            )}
          </Reveal>
          {s.secant === null && (
            <Note tone="red">
              P y Q coinciden. El cociente es 0/0 y no define una secante.
              Separa los puntos para medir una tasa media.
            </Note>
          )}
        </div>
        <div>
          <CartesianPlane
            label="P y Q se desplazan sobre la parábola f(x)=x²"
            xMin={-3}
            xMax={3}
            yMin={-2}
            yMax={8}
          >
            {(plot) => (
              <>
                <Parabola plot={plot} />
                {beat >= 2 && s.secant !== null && (
                  <Line
                    plot={plot}
                    through={[s.a, s.fa]}
                    slope={s.secant}
                    color={ORANGE}
                  />
                )}
                {beat >= 1 && s.secant !== null && (
                  <Increments plot={plot} a={s.a} b={s.b} />
                )}
                <PointLabel
                  plot={plot}
                  x={s.a}
                  name="P"
                  color={BLUE}
                  side={s.b >= s.a ? -1 : 1}
                />
                <PointLabel
                  plot={plot}
                  x={s.b}
                  name="Q"
                  color={PURPLE}
                  side={s.b >= s.a ? 1 : -1}
                />
                <DraggablePoint
                  x={plot.x(s.a)}
                  y={plot.y(s.fa)}
                  label="P"
                  color={BLUE}
                  step={4}
                  onMove={(x) => onChange({ a: snap(plot.unx(x)) })}
                />
                <DraggablePoint
                  x={plot.x(s.b)}
                  y={plot.y(s.fb)}
                  label="Q"
                  color={PURPLE}
                  step={4}
                  onMove={(x) => onChange({ b: snap(plot.unx(x)) })}
                />
              </>
            )}
          </CartesianPlane>
          <PointControls state={state} onChange={onChange} />
          <p className="nb-caption">
            {beat < 2
              ? "Pulsa → o ▶ para seguir la explicación."
              : "Naranja: la secante PQ. Morado: los incrementos, con su signo."}
          </p>
        </div>
      </div>
    </>
  );
}

/* ── Hoja 2: Q se acerca a P y la secante gira hasta la tangente ── */
function ApproachSheet({
  a,
  beat,
  onChange,
}: {
  a: number;
  beat: number;
  onChange: (patch: Partial<DerivativeState>) => void;
}) {
  const h = useTween(APPROACH[beat]!, beat, 900);
  const b = a + h;
  const fa = a * a;
  const atLimit = beat === APPROACH.length - 1;
  return (
    <>
      <PageHeading eyebrow="Comparar · promedio e instante">
        Acercar Q no es hacerlo coincidir
      </PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">
            Dejamos P fijo y acercamos Q. En la parábola, la pendiente de la
            secante es exactamente 2a + h.
          </p>
          <table className="nb-table">
            <thead>
              <tr>
                <th>h</th>
                <th>pendiente de PQ</th>
              </tr>
            </thead>
            <tbody>
              {APPROACH.slice(0, -1).map((value, index) => (
                <Reveal key={index} at={index} beat={beat} as="tr">
                  <td>{fmt(value)}</td>
                  <td>{fmt(2 * a + value)}</td>
                </Reveal>
              ))}
              <Reveal at={APPROACH.length - 1} beat={beat} as="tr">
                <td>h → 0</td>
                <td>
                  <strong>{fmt(2 * a)}</strong>
                </td>
              </Reveal>
            </tbody>
          </table>
          <Reveal at={APPROACH.length - 1} beat={beat}>
            <Note tone="green">
              Las pendientes se acercan a {fmt(2 * a)} = f′({fmt(a)}). Ese
              límite es la pendiente de la tangente. Q nunca llega a P: con h = 0
              no hay secante.
            </Note>
          </Reveal>
        </div>
        <div>
          <CartesianPlane
            label="La secante PQ gira hacia la tangente en P al acercar Q"
            xMin={-3}
            xMax={3}
            yMin={-2}
            yMax={8}
          >
            {(plot) => (
              <>
                <Parabola plot={plot} />
                {atLimit && (
                  <Line
                    plot={plot}
                    through={[a, fa]}
                    slope={2 * a}
                    color={GREEN}
                    dashed
                  />
                )}
                <Line plot={plot} through={[a, fa]} slope={2 * a + h} color={ORANGE} />
                <circle cx={plot.x(b)} cy={plot.y(b * b)} r={5} fill={PURPLE} />
                <PointLabel plot={plot} x={b} name="Q" color={PURPLE} side={1} />
                <PointLabel plot={plot} x={a} name="P" color={BLUE} />
                <DraggablePoint
                  x={plot.x(a)}
                  y={plot.y(fa)}
                  label="P"
                  color={BLUE}
                  step={4}
                  onMove={(x) => onChange({ a: snap(plot.unx(x), -2.4, 2.4) })}
                />
              </>
            )}
          </CartesianPlane>
          <p className="nb-caption">
            {atLimit
              ? "Verde discontinua: la tangente en P. Mueve P: la tabla y las rectas le siguen."
              : "Naranja: la secante PQ. Pulsa → o ▶ para acercar Q."}
          </p>
        </div>
      </div>
    </>
  );
}

/* ── Hoja 3: la definición, con el dibujo siguiendo cada igualdad ── */
function LimitSheet({ beat }: { beat: number }) {
  const h = useTween(LIMIT[beat]!, beat, 1100);
  const steps = [
    {
      tex: String.raw`\frac{f(1+h)-f(1)}{h}=\frac{(1+h)^2-1}{h}`,
      reason: "Pendiente de la secante entre P = (1, 1) y Q = (1 + h, (1 + h)²). Aquí h ≠ 0.",
    },
    {
      tex: String.raw`=\frac{2h+h^2}{h}=2+h`,
      reason: "Desarrollamos y simplificamos h: se puede porque h no es cero.",
    },
    {
      tex: String.raw`f'(1)=\lim_{h\to0}(2+h)=2`,
      reason: "Ahora sí hacemos h → 0. La secante se convierte en la tangente.",
    },
    {
      tex: String.raw`y-1=2(x-1)\ \Rightarrow\ y=2x-1`,
      reason: "Punto y pendiente: la recta tangente en P.",
    },
  ];
  return (
    <>
      <PageHeading eyebrow="Desarrollar · una definición">
        Qué significa h → 0
      </PageHeading>
      <div className="nb-columns">
        <div>
          <Formula tex={String.raw`f'(a)=\lim_{h\to0}\frac{f(a+h)-f(a)}{h}`} />
          {steps.map((step, index) => (
            <Reveal key={index} at={index} beat={beat}>
              <div className="nb-step" data-current={index === beat || undefined}>
                <Formula tex={step.tex} />
                <p className="nb-caption">{step.reason}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <div>
          <CartesianPlane
            label="Secante entre P=(1,1) y Q=(1+h,(1+h)²) que se convierte en la tangente y=2x−1"
            xMin={-1.5}
            xMax={3}
            yMin={-2}
            yMax={7}
          >
            {(plot) => (
              <>
                <Parabola plot={plot} />
                {beat >= 2 && (
                  <Line plot={plot} through={[1, 1]} slope={2} color={GREEN} dashed />
                )}
                {beat < 3 && (
                  <Line plot={plot} through={[1, 1]} slope={2 + h} color={ORANGE} />
                )}
                <circle cx={plot.x(1)} cy={plot.y(1)} r={5} fill={BLUE} />
                <PointLabel plot={plot} x={1} name="P" color={BLUE} />
                {beat < 3 && (
                  <>
                    <circle
                      cx={plot.x(1 + h)}
                      cy={plot.y((1 + h) ** 2)}
                      r={5}
                      fill={PURPLE}
                    />
                    <PointLabel plot={plot} x={1 + h} name="Q" color={PURPLE} side={1} />
                  </>
                )}
                {beat === 1 && (
                  <text
                    x={plot.x(1.8)}
                    y={plot.y(4.6)}
                    textAnchor="end"
                    fill={ORANGE}
                    fontSize={15}
                  >
                    pendiente 2 + h
                  </text>
                )}
                {beat >= 3 && (
                  <text x={plot.x(2.3)} y={plot.y(3.6) + 26} fill={GREEN} fontSize={15}>
                    y = 2x − 1
                  </text>
                )}
              </>
            )}
          </CartesianPlane>
          <p className="nb-caption">
            {beat < 2
              ? `Q está a h = ${fmt(LIMIT[beat]!)} de P.`
              : "Con h cada vez más pequeño, la secante naranja se funde con la tangente verde."}
          </p>
        </div>
      </div>
    </>
  );
}

/* ── Hoja 4: la pendiente como función ── */
function DerivativeFunctionSheet({
  a,
  onChange,
}: {
  a: number;
  onChange: (patch: Partial<DerivativeState>) => void;
}) {
  const fa = a * a,
    slope = 2 * a;
  return (
    <>
      <PageHeading eyebrow="Relacionar · función y función derivada">
        La pendiente también es una función
      </PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">
            Mueve P. El punto verde marca la pendiente de la tangente en la
            misma abscisa: recorre la recta f′(x) = 2x.
          </p>
          <Formula tex={String.raw`f(a)=a^2${rel(fa)}`} />
          <Formula tex={String.raw`f'(a)=2a${rel(slope)}`} />
          <Note tone="green">
            {slope < 0
              ? "Aquí f′ es negativa: al aumentar x, la parábola baja."
              : slope > 0
                ? "Aquí f′ es positiva: al aumentar x, la parábola sube."
                : "En el vértice, f′ = 0: la tangente es horizontal. Altura y pendiente son magnitudes distintas."}
          </Note>
          <div className="nb-controls">
            <EditableNumber
              label="Abscisa de P"
              value={a}
              min={-2.5}
              max={2.5}
              step={0.05}
              onChange={(value) => onChange({ a: value })}
            />
          </div>
        </div>
        <div>
          <CartesianPlane
            label="Parábola x², tangente en P y valor de la función derivada 2x"
            xMin={-3}
            xMax={3}
            yMin={-5.5}
            yMax={8}
          >
            {(plot) => (
              <>
                <Parabola plot={plot} />
                <path
                  d={plot.path((x) => 2 * x)}
                  stroke={GREEN}
                  strokeWidth={2.5}
                  fill="none"
                />
                <Line plot={plot} through={[a, fa]} slope={slope} color={PURPLE} dashed />
                <line
                  x1={plot.x(a)}
                  x2={plot.x(a)}
                  y1={plot.y(fa)}
                  y2={plot.y(slope)}
                  stroke={MUTED}
                  strokeDasharray="4 4"
                />
                <circle cx={plot.x(a)} cy={plot.y(slope)} r={6} fill={GREEN} />
                <PointLabel plot={plot} x={a} name="P" color={BLUE} side={a >= 0 ? -1 : 1} />
                <DraggablePoint
                  x={plot.x(a)}
                  y={plot.y(fa)}
                  label="P"
                  color={BLUE}
                  step={4}
                  onMove={(x) => onChange({ a: snap(plot.unx(x)) })}
                />
              </>
            )}
          </CartesianPlane>
          <p className="nb-caption">
            Azul: f. Verde: f′. Morado discontinuo: tangente a f en P. La
            vertical enlaza las dos lecturas.
          </p>
        </div>
      </div>
    </>
  );
}

/* ── Hoja 5: el reto, solo con el dibujo ── */
function ChallengeSheet({
  slope,
  result,
  onSlope,
  onCheck,
  onReset,
}: {
  slope: number;
  result: { ok: boolean; message: string } | null;
  onSlope: (slope: number) => void;
  onCheck: () => void;
  onReset: () => void;
}) {
  return (
    <>
      <PageHeading eyebrow="Tu construcción · sin respuestas escritas">
        Haz que la recta sea tangente
      </PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">
            P está fijado en (1, 1), sobre f(x) = x². Arrastra el asa H para
            girar la recta alrededor de P hasta que sea tangente.
          </p>
          <p className="nb-caption">
            H está una unidad a la derecha de P: lo que sube o baja es la
            pendiente. Con H seleccionado también sirven las flechas ↑ ↓.
          </p>
          <div className="nb-controls" data-notebook-interactive>
            <button type="button" onClick={onCheck}>
              Comprobar construcción
            </button>
            <button type="button" onClick={onReset}>
              Reiniciar recta
            </button>
          </div>
          {result ? (
            <div className="nb-feedback" role="status" data-correct={result.ok}>
              <Note tone={result.ok ? "green" : "purple"}>{result.message}</Note>
            </div>
          ) : null}
        </div>
        <div>
          <CartesianPlane
            label="Reto: construir una tangente en P=(1,1) moviendo el asa H"
            xMin={-1.5}
            xMax={3}
            yMin={-4.5}
            yMax={8}
          >
            {(plot) => (
              <>
                <Parabola plot={plot} />
                <Line plot={plot} through={[1, 1]} slope={slope} color={PURPLE} />
                <circle cx={plot.x(1)} cy={plot.y(1)} r={6} fill={BLUE} />
                <PointLabel plot={plot} x={1} name="P" color={BLUE} />
                <line
                  x1={plot.x(1)}
                  y1={plot.y(1)}
                  x2={plot.x(2)}
                  y2={plot.y(1)}
                  stroke={PURPLE}
                  strokeDasharray="4 4"
                />
                <text
                  x={plot.x(2) + 12}
                  y={plot.y(1 + slope) - 12}
                  fill={PURPLE}
                  fontSize={15}
                  pointerEvents="none"
                >
                  H
                </text>
                <DraggablePoint
                  x={plot.x(2)}
                  y={plot.y(1 + slope)}
                  label="H"
                  color={PURPLE}
                  step={(plot.y(0) - plot.y(1)) * 0.05}
                  onMove={(_, y) => onSlope(snap(plot.uny(y) - 1, -5, 5))}
                />
              </>
            )}
          </CartesianPlane>
        </div>
      </div>
    </>
  );
}

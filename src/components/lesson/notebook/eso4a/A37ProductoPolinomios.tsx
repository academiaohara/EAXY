"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

import { hsub } from "../svg-sub";
/** Formatea un polinomio c3·x³ + c2·x² + c1·x + c0 en notación española. */
export function formatPoly4Deg3(c3: number, c2: number, c1: number, c0: number) {
  const parts: string[] = [];
  const push = (coef: number, lit: string) => {
    if (coef === 0) return;
    const abs = Math.abs(coef);
    const numTxt = lit === "" || abs !== 1 ? es(abs) : "";
    const body = `${numTxt}${lit}`;
    if (parts.length === 0) {
      parts.push(coef < 0 ? `−${body}` : body);
    } else {
      parts.push(coef < 0 ? `− ${body}` : `+ ${body}`);
    }
  };
  push(c3, "x³");
  push(c2, "x²");
  push(c1, "x");
  push(c0, "");
  return parts.length > 0 ? parts.join(" ") : "0";
}

const BAR_MIN = -6;
const BAR_MAX = 6;
const BAR_ZERO = 210;
const BAR_STEP = 12;
const colX = (i: number) => 96 + i * 96;
const yBar = (v: number) => BAR_ZERO - v * BAR_STEP;

type State = { c3: number; c2: number; c1: number; c0: number; checked: boolean };
const INITIAL: State = { c3: 1, c2: 1, c1: 0, c0: 0, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    c3: Math.round(num(s.c3, INITIAL.c3, BAR_MIN, BAR_MAX)),
    c2: Math.round(num(s.c2, INITIAL.c2, BAR_MIN, BAR_MAX)),
    c1: Math.round(num(s.c1, INITIAL.c1, BAR_MIN, BAR_MAX)),
    c0: Math.round(num(s.c0, INITIAL.c0, BAR_MIN, BAR_MAX)),
    checked: s.checked === true,
  };
};

/**
 * Validador puro del reto:
 *   (x² − 3)(x + 1) − x(2x² + 5x) = (x³ + x² − 3x − 3) − (2x³ + 5x²) = −x³ − 4x² − 3x − 3.
 */
export function checkPolyProduct4(c3: number, c2: number, c1: number, c0: number) {
  if (c3 !== -1) {
    return {
      ok: false,
      message: `El coeficiente de x³ es ${es(c3)}, pero x² · x − x · 2x² = x³ − 2x³ = −x³ (coeficiente −1).`,
    };
  }
  if (c2 !== -4) {
    return {
      ok: false,
      message: `En x² tienes x² · 1 − x · 5x = x² − 5x² = −4x², y marcas ${es(c2)}x².`,
    };
  }
  if (c1 !== -3) {
    return {
      ok: false,
      message: `En x solo queda (−3) · x = −3x, pero marcas ${es(c1)}x.`,
    };
  }
  if (c0 !== -3) {
    return {
      ok: false,
      message: `El término independiente es (−3) · 1 = −3, y marcas ${es(c0)}.`,
    };
  }
  return {
    ok: true,
    message:
      "Conseguido: (x² − 3)(x + 1) − x(2x² + 5x) = (x³ + x² − 3x − 3) − (2x³ + 5x²) = −x³ − 4x² − 3x − 3.",
  };
}

export default function A37ProductoPolinomios() {
  const [state, setState] = useNotebookState("n4a-37", INITIAL, validate);
  const result = state.checked ? checkPolyProduct4(state.c3, state.c2, state.c1, state.c0) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Monomio por polinomio",
      beats: 3,
      tutor: {
        say: ["El monomio multiplica a todos los términos del paréntesis: multiplica coeficientes y suma los exponentes de x."],
        doubts: [
          {
            id: "exponentes",
            label: "¿Por qué 5x² · 6x² = 30x⁴?",
            message: "Porque 5 · 6 = 30 y al multiplicar potencias de la misma base se suman los exponentes: x² · x² = x^(2+2) = x⁴.",
          },
        ],
      },
    },
    {
      title: "Polinomio por polinomio",
      beats: 3,
      tutor: {
        say: ["Cada término del primer factor se multiplica por todos los del segundo y al final se reducen los semejantes."],
        doubts: [
          {
            id: "signos-tabla",
            label: "¿Cómo evito errores de signo en (5x − 2)(3 − 2x)?",
            message: "Escribe cada término con su signo en fila y columna (−2 y −2x incluidos): (−2) · (−2x) = +4x.",
          },
        ],
      },
    },
    {
      title: "Productos combinados y comprobación",
      beats: 3,
      tutor: {
        say: ["Calcula primero cada producto por separado y solo después cambia los signos al restar."],
        doubts: [
          {
            id: "valor-num",
            label: "¿Para qué sirve sustituir x = 2?",
            message: "Si el producto original y el resultado desarrollado no coinciden para x = 2, seguro que hay un error de cálculo.",
          },
        ],
      },
    },
    {
      title: "Reto: simplifica (x² − 3)(x + 1) − x(2x² + 5x)",
      done: solved,
      tutor: {
        say: ["Observa los productos parciales y arrastra las cuatro barras hasta obtener el polinomio reducido."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "(x² − 3)(x + 1) = x³ + x² − 3x − 3 y −x(2x² + 5x) = −2x³ − 5x². Agrupa x³ con x³ y x² con x².",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-37"
      title="Producto de polinomios"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar; propiedad distributiva">Monomio por polinomio</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Por la propiedad distributiva, el monomio multiplica a <strong>todos los términos</strong> del paréntesis: se multiplican coeficientes y se <strong>suman exponentes</strong>.
                    </p>
                    <Formula tex="(2x^2 - 3) \cdot (2x) = 4x^3 - 6x" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con tres términos de mayor grado:</p>
                    <Formula tex="(5x^2)(6x^2 - 4x + 3) = 30x^4 - 20x^3 + 15x^2" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      <span style={{ color: INK.red }}>{"2x(3x² − 2) ≠ 6x³ − 2"}</span>: no olvides repartir también al segundo término (−4x).
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reparto de 5x² sobre 6x² − 4x + 3 en tres celdas de producto">
                    <text x={44} y={40} fontSize={14} fill={C.curve}>
                      {hsub("Reparto término a término: 5x² · (6x² − 4x + 3)")}
                    </text>

                    <text x={74} y={114} textAnchor="end" fontSize={18} fontWeight={700} fill={C.ink}>
                      {hsub("5x²")}
                    </text>

                    {[
                      { x: 92, w: 120, top: "6x²", res: "30x⁴", exp: "x²·x² = x⁴", col: C.curve },
                      { x: 212, w: 116, top: "−4x", res: "−20x³", exp: "x²·x = x³", col: INK.red },
                      { x: 328, w: 108, top: "+3", res: "+15x²", exp: "x²·1 = x²", col: C.tangent },
                    ].map((cell, idx) => {
                      const active = beat >= 1 || idx === 0;
                      return (
                        <g key={cell.top}>
                          <rect
                            x={cell.x}
                            y={76}
                            width={cell.w}
                            height={68}
                            fill={active ? `${cell.col}20` : "#f8fafc"}
                            stroke={active ? cell.col : C.muted}
                            strokeWidth={active ? 2 : 1.3}
                          />
                          <text x={cell.x + cell.w / 2} y={66} textAnchor="middle" fontSize={15} fontWeight={600} fill={cell.col}>
                            {cell.top}
                          </text>
                          <text x={cell.x + cell.w / 2} y={116} textAnchor="middle" fontSize={18} fontWeight={700} fill={active ? cell.col : C.muted}>
                            {active ? cell.res : "?"}
                          </text>
                          {beat >= 1 && (
                            <text x={cell.x + cell.w / 2} y={166} textAnchor="middle" fontSize={12} fill={C.muted}>
                              {cell.exp}
                            </text>
                          )}
                        </g>
                      );
                    })}

                    {beat >= 2 && (
                      <g>
                        <rect x={44} y={208} width={392} height={68} rx={10} fill={`${INK.red}12`} stroke={INK.red} strokeWidth={1.6} />
                        <text x={240} y={236} textAnchor="middle" fontSize={15} fontWeight={600} fill={INK.red}>
                          {hsub("2x(3x² − 2) + 5(3x − 4)")}
                        </text>
                        <text x={240} y={260} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.ink}>
                          {hsub("= 6x³ − 4x + 15x − 20 = 6x³ + 11x − 20")}
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          return (
            <>
              <PageHeading eyebrow="Explicar; todos por todos">Polinomio por polinomio</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Multiplica <strong>cada término</strong> del primer factor por <strong>todos los del segundo</strong> y reduce los términos semejantes al final:
                    </p>
                    <Formula tex="(2x^2 - 1)(3x + 4) = 6x^3 + 8x^2 - 3x - 4" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En dos binomios con signos negativos:</p>
                    <Formula tex="(5x - 2)(3 - 2x) = 15x - 10x^2 - 6 + 4x = -10x^2 + 19x - 6" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Un trinomio por un binomio da 3 · 2 = 6 productos antes de reducir:</p>
                    <Formula tex="(x^2 - 3x + 2)(-2x + 5) = -2x^3 + 11x^2 - 19x + 10" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla 2 por 2 de (5x − 2)(3 − 2x) mostrando los términos semejantes en x">
                    <text x={72} y={36} fontSize={14} fill={C.muted}>
                      Tabla de (5x − 2)(3 − 2x):
                    </text>
                    <text x={206} y={62} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.curve}>
                      3
                    </text>
                    <text x={338} y={62} textAnchor="middle" fontSize={16} fontWeight={600} fill={INK.red}>
                      −2x
                    </text>
                    <text x={126} y={102} textAnchor="end" fontSize={16} fontWeight={600} fill={C.point}>
                      5x
                    </text>
                    <text x={126} y={158} textAnchor="end" fontSize={16} fontWeight={600} fill={INK.red}>
                      −2
                    </text>

                    {[
                      { x: 142, y: 74, t: "15x", col: C.tangent, like: true },
                      { x: 274, y: 74, t: "−10x²", col: C.curve, like: false },
                      { x: 142, y: 130, t: "−6", col: C.muted, like: false },
                      { x: 274, y: 130, t: "+4x", col: C.tangent, like: true },
                    ].map((cell) => {
                      const hi = beat >= 1 && cell.like;
                      return (
                        <g key={cell.t}>
                          <rect
                            x={cell.x}
                            y={cell.y}
                            width={126}
                            height={48}
                            rx={7}
                            fill={hi ? `${C.tangent}26` : `${cell.col}16`}
                            stroke={hi ? C.tangent : cell.col}
                            strokeWidth={hi ? 2.4 : 1.5}
                          />
                          <text x={cell.x + 63} y={cell.y + 30} textAnchor="middle" fontSize={18} fontWeight={700} fill={cell.col}>
                            {cell.t}
                          </text>
                        </g>
                      );
                    })}

                    {beat >= 1 && (
                      <text x={270} y={208} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.tangent}>
                        {hsub("Semejantes en x: 15x + 4x = 19x → −10x² + 19x − 6")}
                      </text>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={54} y={228} width={372} height={60} rx={10} fill={`${C.point}14`} stroke={C.point} strokeWidth={1.6} />
                        <text x={240} y={252} textAnchor="middle" fontSize={14} fill={C.point}>
                          Trinomio × binomio (3 · 2 = 6 productos):
                        </text>
                        <text x={240} y={274} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink}>
                          {hsub("(x² − 3x + 2)(−2x + 5) = −2x³ + 11x² − 19x + 10")}
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          return (
            <>
              <PageHeading eyebrow="Explicar; orden y comprobación">Productos combinados y comprobación</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Si hay una resta entre dos productos, <strong>desarrolla primero cada producto</strong> dentro de su paréntesis:
                    </p>
                    <Formula tex="(x^2 - 3)(x + 1) - x(2x^2 + 5x)" />
                    <Formula tex="= (x^3 + x^2 - 3x - 3) - (2x^3 + 5x^2)" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Después cambia todos los signos del segundo paréntesis y reduce:</p>
                    <Formula tex="= x^3 + x^2 - 3x - 3 - 2x^3 - 5x^2 = -x^3 - 4x^2 - 3x - 3" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      Comprobación en x = 2: (4 − 3)·3 − 2·(8 + 10) = 3 − 36 = <strong>−33</strong>, y −8 − 16 − 6 − 3 = <strong>−33</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Desarrollo de resta de dos productos y comprobación numérica en x = 2">
                    <rect x={36} y={36} width={196} height={84} rx={10} fill={`${C.curve}16`} stroke={C.curve} strokeWidth={1.6} />
                    <text x={134} y={62} textAnchor="middle" fontSize={13} fill={C.curve}>
                      {hsub("1.º producto: (x² − 3)(x + 1)")}
                    </text>
                    <text x={134} y={96} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.ink}>
                      {hsub("x³ + x² − 3x − 3")}
                    </text>

                    <text x={244} y={84} textAnchor="middle" fontSize={22} fontWeight={700} fill={INK.red}>
                      −
                    </text>

                    <rect x={256} y={36} width={188} height={84} rx={10} fill={`${INK.red}14`} stroke={INK.red} strokeWidth={1.6} />
                    <text x={350} y={62} textAnchor="middle" fontSize={13} fill={INK.red}>
                      {hsub("2.º producto: x(2x² + 5x)")}
                    </text>
                    <text x={350} y={96} textAnchor="middle" fontSize={16} fontWeight={700} fill={INK.red}>
                      {hsub(beat >= 1 ? "−2x³ − 5x²" : "(2x³ + 5x²)")}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={54} y={148} width={372} height={60} rx={10} fill={`${C.tangent}18`} stroke={C.tangent} strokeWidth={1.8} />
                        <text x={240} y={173} textAnchor="middle" fontSize={14} fill={C.tangent}>
                          {hsub("Reducimos grados iguales (1 − 2 en x³, 1 − 5 en x²):")}
                        </text>
                        <text x={240} y={197} textAnchor="middle" fontSize={17} fontWeight={700} fill={C.tangent}>
                          {hsub("−x³ − 4x² − 3x − 3")}
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={54} y={230} width={372} height={58} rx={10} fill="#f8fafc" stroke={C.point} strokeWidth={1.6} />
                        <text x={240} y={254} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.point}>
                          Comprobación rápida en x = 2:
                        </text>
                        <text x={240} y={276} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.ink}>
                          Original = 3 − 36 = −33; Reducido = −8 − 16 − 6 − 3 = −33 ✓
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const exprText = formatPoly4Deg3(state.c3, state.c2, state.c1, state.c0);
        const bars = [
          { label: "x³", unit: "x³", val: state.c3, key: "c3" as const },
          { label: "x²", unit: "x²", val: state.c2, key: "c2" as const },
          { label: "x", unit: "x", val: state.c1, key: "c1" as const },
          { label: "1", unit: "", val: state.c0, key: "c0" as const },
        ];

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">
              Simplifica (x² − 3)(x + 1) − x(2x² + 5x)
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Observa los dos productos desarrollados y arrastra las cuatro barras hasta construir el polinomio reducido.
                </p>
                <Note tone="blue">
                  Tu polinomio: <strong>{exprText}</strong>
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg
                  className="nb-graph"
                  viewBox="0 0 480 320"
                  role="group"
                  aria-label="Reto: productos parciales de (x² − 3)(x + 1) − x(2x² + 5x) y barras de coeficientes"
                >
                  <g pointerEvents="none">
                    <rect x={34} y={22} width={210} height={64} rx={8} fill={`${C.curve}16`} stroke={C.curve} strokeWidth={1.5} />
                    <text x={139} y={44} textAnchor="middle" fontSize={12} fill={C.curve}>
                      {hsub("(x² − 3)(x + 1)")}
                    </text>
                    <text x={139} y={69} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.ink}>
                      {hsub("x³ + x² − 3x − 3")}
                    </text>

                    <text x={258} y={60} textAnchor="middle" fontSize={20} fontWeight={700} fill={INK.red}>
                      −
                    </text>

                    <rect x={272} y={22} width={174} height={64} rx={8} fill={`${INK.red}14`} stroke={INK.red} strokeWidth={1.5} />
                    <text x={359} y={44} textAnchor="middle" fontSize={12} fill={INK.red}>
                      {hsub("x(2x² + 5x)")}
                    </text>
                    <text x={359} y={69} textAnchor="middle" fontSize={15} fontWeight={700} fill={INK.red}>
                      {hsub("2x³ + 5x²")}
                    </text>

                    <line x1={48} y1={BAR_ZERO} x2={436} y2={BAR_ZERO} stroke={C.ink} strokeOpacity={0.35} strokeWidth={1.6} />
                    <text x={38} y={BAR_ZERO + 4} textAnchor="end" fontSize={12} fill={C.muted}>
                      0
                    </text>
                  </g>

                  {bars.map((bar, i) => {
                    const cx = colX(i);
                    const val = bar.val;
                    const topY = val >= 0 ? yBar(val) : BAR_ZERO;
                    const h = Math.abs(val) * BAR_STEP;
                    const col = solved ? C.tangent : val < 0 ? INK.red : C.curve;
                    return (
                      <g key={bar.label}>
                        <line
                          x1={cx}
                          y1={yBar(BAR_MAX)}
                          x2={cx}
                          y2={yBar(BAR_MIN)}
                          stroke="#e3e5f3"
                          strokeWidth={3}
                          pointerEvents="none"
                        />
                        <text x={cx} y={304} textAnchor="middle" fontSize={13} fill={C.muted} pointerEvents="none">
                          término {bar.label}
                        </text>
                        {h > 0 && (
                          <rect
                            x={cx - 16}
                            y={topY}
                            width={32}
                            height={h}
                            rx={4}
                            fill={`${col}38`}
                            stroke={col}
                            strokeWidth={1.6}
                            pointerEvents="none"
                          />
                        )}
                        <text
                          x={cx + 22}
                          y={yBar(val) + 5}
                          textAnchor="start"
                          fontSize={13}
                          fontWeight={600}
                          fill={col}
                          pointerEvents="none"
                        >
                          {es(val)}
                          {bar.unit}
                        </text>
                        <DraggablePoint
                          x={cx}
                          y={yBar(val)}
                          label={`Coeficiente de ${bar.label}`}
                          color={solved ? C.tangent : C.point}
                          step={BAR_STEP}
                          onMove={(_, py) => {
                            const nextVal = Math.max(BAR_MIN, Math.min(BAR_MAX, Math.round((BAR_ZERO - py) / BAR_STEP)));
                            setState((s) => ({
                              ...s,
                              [bar.key]: nextVal,
                              checked: false,
                            }));
                          }}
                        />
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

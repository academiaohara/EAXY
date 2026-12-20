"use client";

import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { P } from "./dibujo";
import { SvgButton } from "./agrchart";
import { formatRef, withAnchor } from "./hoja";
import { FormulaBar, LEVEL8, Sheet, type CellLook } from "./hojachart";
import {
  HOURS,
  RATES,
  REF_HOURS,
  REF_RATE,
  anchorFormula,
  anchorGrid,
  checkAnchor,
} from "./tema8-datos";
import { H01_DOUBTS } from "./tema8-dudas";

/** Planificación de la Producción; Tema 8; 1. Referencias relativas, absolutas y mixtas, y nombres de rango. */

const r = String.raw;
const DATA = "#fdf1c7";
const OUT = "#dcefe2";
const BAD = "#fbe0dc";

/** Hoja de horas por tarifa: datos en B3:B6 y C2:F2; `result` da lo que se ve en C3:F6. */
function CostSheet({
  result,
}: {
  result: (dr: number, dc: number) => CellLook | null;
}) {
  return (
    <Sheet
      x={40}
      y={70}
      cols={6}
      rows={6}
      cw={64}
      cell={(c, rr) => {
        if (c === 2 && rr === 2) return { text: "h; €/h", color: P.muted };
        if (c === 2 && rr >= 3)
          return { text: String(HOURS[rr - 3]), fill: DATA, bold: true };
        if (rr === 2 && c >= 3)
          return { text: String(RATES[c - 3]), fill: DATA, bold: true };
        if (c >= 3 && rr >= 3) return result(rr - 3, c - 3);
        return null;
      }}
    />
  );
}

type State = { a: number; b: number; checked: boolean };
const INITIAL: State = { a: 0, b: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = (v: unknown) =>
    Number.isInteger(v) && (v as number) >= 0 && (v as number) <= 3;
  return ok(s.a) && ok(s.b)
    ? { a: s.a!, b: s.b!, checked: s.checked === true }
    : INITIAL;
};

export default function H01Referencias() {
  const [state, setState] = useNotebookState("pcp8-01", INITIAL, validate);
  const result = state.checked ? checkAnchor(state.a, state.b) : null;
  const solved = result?.ok === true;
  const cycle = (key: "a" | "b") =>
    setState((s) => ({ ...s, [key]: (s[key] + 1) % 4, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Fórmulas que se arrastran",
      beats: 2,
      tutor: { doubts: H01_DOUBTS[0] },
    },
    { title: "Fijar con el dólar", beats: 3, tutor: { doubts: H01_DOUBTS[1] } },
    { title: "Nombres de rango", beats: 2, tutor: { doubts: H01_DOUBTS[2] } },
    { title: "Cómo se calcula: referencias", tutor: { doubts: H01_DOUBTS[3] } },
    {
      title: "Reto: fija las referencias",
      done: solved,
      tutor: { doubts: H01_DOUBTS[4] },
    },
  ];

  return (
    <Notebook
      lessonId="pcp8-01"
      title="Referencias y arrastre"
      level={LEVEL8}
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const g = anchorGrid(0, 0);
          return (
            <>
              <PageHeading eyebrow="Explicar; una fórmula para toda la tabla">
                Fórmulas que se arrastran
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      En una hoja de cálculo se escribe la fórmula en una celda
                      y se <strong>arrastra</strong> al resto. Aquí, el coste de
                      cada trabajo es horas por tarifa: en C3 se escribe =B3*C2.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Al copiarla, cada referencia <strong>relativa</strong> se
                      mueve lo mismo que la fórmula. En D4, una fila abajo y una
                      columna a la derecha, queda =C4*D3: ya no apunta a las
                      horas ni a la tarifa.
                    </p>
                    <Note tone="red">
                      Las celdas rojas son las que salen mal al arrastrar =B3*C2
                      sin fijar nada.
                    </Note>
                  </Reveal>
                </div>
                <svg
                  className="nb-graph"
                  viewBox="0 0 480 320"
                  role="img"
                  aria-label="Hoja de horas por tarifa con la fórmula arrastrada"
                >
                  <FormulaBar
                    x={40}
                    y={24}
                    w={420}
                    cell={beat >= 1 ? "D4" : "C3"}
                    formula={beat >= 1 ? g[1]![1]!.formula : "=B3*C2"}
                  />
                  <CostSheet
                    result={(dr, dc) => {
                      if (beat === 0)
                        return dr === 0 && dc === 0
                          ? { text: "20", fill: OUT }
                          : null;
                      const c = g[dr]![dc]!;
                      return {
                        text: c.value === null ? "?" : String(c.value),
                        fill: c.ok ? OUT : BAD,
                      };
                    }}
                  />
                </svg>
              </div>
            </>
          );
        }
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; lo que no debe moverse">
                Fijar con el dólar
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Un <strong>$</strong> delante de la letra fija la columna;
                      delante del número, la fila. Con los dos, la referencia es{" "}
                      <strong>absoluta</strong> y no se mueve nunca.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Las horas están siempre en la columna B, pero cada fila
                      tiene las suyas: $B3. La tarifa está siempre en la fila 2,
                      pero cada columna tiene la suya: C$2. Son referencias{" "}
                      <strong>mixtas</strong>.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">
                      Con =$B3*C$2 en C3, arrastrar a toda la tabla da horas por
                      tarifa en todas las celdas.
                    </Note>
                  </Reveal>
                </div>
                <svg
                  className="nb-graph"
                  viewBox="0 0 480 320"
                  role="img"
                  aria-label="Los cuatro modos de una referencia"
                >
                  {[
                    { ref: "B3", what: "se mueven fila y columna" },
                    { ref: "$B$3", what: "no se mueve nada" },
                    { ref: "B$3", what: "se mueve solo la columna" },
                    { ref: "$B3", what: "se mueve solo la fila" },
                  ].map((m, k) => {
                    const y = 30 + k * 66;
                    const hi = beat >= 1 && k === 3;
                    return (
                      <g
                        key={m.ref}
                        opacity={beat >= 2 && !hi && k !== 2 ? 0.45 : 1}
                      >
                        <rect
                          x={60}
                          y={y}
                          width={360}
                          height={50}
                          rx={10}
                          fill={
                            hi || (beat >= 1 && k === 2) ? "#fde7c7" : "#ffffff"
                          }
                          stroke={P.grid}
                        />
                        <text
                          x={90}
                          y={y + 31}
                          fontSize={18}
                          fontWeight={700}
                          fill={P.blue}
                          fontFamily="ui-monospace, monospace"
                        >
                          {m.ref}
                        </text>
                        <text
                          x={396}
                          y={y + 30}
                          fontSize={13}
                          textAnchor="end"
                          fill={P.ink}
                        >
                          {m.what}
                        </text>
                      </g>
                    );
                  })}
                  {beat >= 2 && (
                    <text
                      x={240}
                      y={306}
                      fontSize={14}
                      textAnchor="middle"
                      fontWeight={700}
                      fill={P.green}
                      fontFamily="ui-monospace, monospace"
                    >
                      =$B3*C$2
                    </text>
                  )}
                </svg>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; tablas con nombre">
                Nombres de rango
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      A un rango se le puede dar un <strong>nombre</strong>, por
                      ejemplo «datos» para A2:C6. En las fórmulas se escribe el
                      nombre en lugar de las celdas.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Un nombre se comporta como una referencia absoluta: al
                      arrastrar, sigue señalando la misma tabla. Y la fórmula se
                      lee mejor.
                    </p>
                    <Note tone="blue">
                      =BUSCARV(E2;datos;2;0) se entiende mejor que
                      =BUSCARV(E2;$A$2:$C$6;2;0).
                    </Note>
                  </Reveal>
                </div>
                <svg
                  className="nb-graph"
                  viewBox="0 0 480 320"
                  role="img"
                  aria-label="Rango con nombre datos"
                >
                  <Sheet
                    x={60}
                    y={50}
                    cols={3}
                    rows={6}
                    cw={90}
                    cell={(c, rr) => {
                      const head = ["Punto", "x", "y"];
                      const pts = [
                        ["A", 1, 1],
                        ["B", 2, 3],
                        ["C", 4, 2],
                        ["D", 4, 4],
                        ["E", 5, 0],
                      ];
                      if (rr === 1) return { text: head[c - 1]!, bold: true };
                      const row = pts[rr - 2]!;
                      return { text: String(row[c - 1]), fill: "#dbe7f7" };
                    }}
                  />
                  <rect
                    x={90}
                    y={97}
                    width={270}
                    height={130}
                    fill="none"
                    stroke={P.blue}
                    strokeWidth={2.4}
                  />
                  <text
                    x={370}
                    y={160}
                    fontSize={16}
                    fontWeight={700}
                    fill={P.blue}
                  >
                    datos
                  </text>
                  {beat >= 1 && (
                    <text
                      x={240}
                      y={268}
                      fontSize={13}
                      textAnchor="middle"
                      fill={P.ink}
                      fontFamily="ui-monospace, monospace"
                    >
                      =BUSCARV(&quot;C&quot;;datos;3;0) → 2
                    </text>
                  )}
                </svg>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">
                Cómo se calcula: referencias
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">
                    Datos: la tabla que hay que rellenar y la celda donde se
                    escribe la fórmula.
                  </p>
                  <p className="nb-caption">
                    Se escribe una sola fórmula, la de la esquina, pensando en
                    cómo se va a arrastrar.
                  </p>
                </div>
                <WorkedSteps
                  id="pcp8-01-calculo"
                  steps={[
                    {
                      tex: r`\text{fórmula de la primera celda}`,
                      reason: "Con referencias a sus datos.",
                    },
                    {
                      tex: r`\text{al bajar: ¿debe cambiar la fila?}`,
                      reason: "Si no, $ delante del número.",
                    },
                    {
                      tex: r`\text{a la derecha: ¿debe cambiar la columna?}`,
                      reason: "Si no, $ delante de la letra.",
                    },
                    {
                      tex: r`\text{comprobar una celda lejana}`,
                      reason:
                        "Por ejemplo, la última: sus referencias deben apuntar a sus datos.",
                    },
                  ]}
                />
              </div>
            </>
          );
        const g = anchorGrid(state.a, state.b);
        const a = formatRef(withAnchor(REF_HOURS, state.a));
        const b = formatRef(withAnchor(REF_RATE, state.b));
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">
              Reto: fija las referencias
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Pon los $ en la fórmula de C3 para que, arrastrada hasta F6,
                  cada celda dé horas por tarifa.
                </p>
                <p className="nb-caption">
                  Pulsa cada referencia de la barra de fórmulas para cambiar sus
                  $. En rojo, las celdas que salen mal.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton
                    onClick={() => setState((s) => ({ ...s, checked: true }))}
                  />
                </div>
                <Feedback result={result} />
              </div>
              <svg
                className="nb-graph"
                viewBox="0 0 480 320"
                role="img"
                aria-label={`Fórmula ${anchorFormula(state.a, state.b)} arrastrada a la tabla`}
              >
                <rect
                  x={40}
                  y={24}
                  width={44}
                  height={28}
                  fill="#ffffff"
                  stroke={P.muted}
                />
                <text
                  x={62}
                  y={43}
                  fontSize={12}
                  textAnchor="middle"
                  fill={P.ink}
                >
                  C3
                </text>
                <rect
                  x={90}
                  y={24}
                  width={370}
                  height={28}
                  fill="#ffffff"
                  stroke={P.muted}
                />
                <text
                  x={100}
                  y={44}
                  fontSize={15}
                  fill={P.ink}
                  fontFamily="ui-monospace, monospace"
                >
                  =
                </text>
                <SvgButton
                  label="Cambiar los $ de la referencia a las horas"
                  onPress={() => cycle("a")}
                >
                  <rect
                    x={114}
                    y={27}
                    width={62}
                    height={22}
                    rx={5}
                    fill="#fde7c7"
                    stroke={P.orange}
                  />
                  <text
                    x={145}
                    y={44}
                    fontSize={15}
                    textAnchor="middle"
                    fontWeight={700}
                    fill={P.orange}
                    fontFamily="ui-monospace, monospace"
                  >
                    {a}
                  </text>
                </SvgButton>
                <text
                  x={186}
                  y={44}
                  fontSize={15}
                  fill={P.ink}
                  fontFamily="ui-monospace, monospace"
                >
                  *
                </text>
                <SvgButton
                  label="Cambiar los $ de la referencia a la tarifa"
                  onPress={() => cycle("b")}
                >
                  <rect
                    x={200}
                    y={27}
                    width={62}
                    height={22}
                    rx={5}
                    fill="#dbe7f7"
                    stroke={P.blue}
                  />
                  <text
                    x={231}
                    y={44}
                    fontSize={15}
                    textAnchor="middle"
                    fontWeight={700}
                    fill={P.blue}
                    fontFamily="ui-monospace, monospace"
                  >
                    {b}
                  </text>
                </SvgButton>
                <CostSheet
                  result={(dr, dc) => {
                    const c = g[dr]![dc]!;
                    return {
                      text: c.value === null ? "?" : String(c.value),
                      fill: c.ok ? OUT : BAD,
                    };
                  }}
                />
              </svg>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

"use client";

import { Formula, Note, type Plot } from "../primitives";
import { C } from "../kit";
import { FnLesson, Graph } from "../bach1/FuncionesLessons";
import { ci } from "../bach1/LimitesLessons";
import { BLUE, Svg, T } from "../bach1/ProbabilidadLessons";
import { DotProduct, pairColors, LEVEL, Mat, ProductLine, Slider } from "./MatricesLessons";
import { A163, B163, c163, checkFilaColumna, checkValorMedio, es } from "./piloto2b";

const isBool = (v: unknown) => v === true;
const r2 = (v: number) => Math.round(v * 100) / 100;

/** A (2 × 3) · B (3 × 2) = C (2 × 2), con una fila de A y una columna de B resaltadas. */
function Product({ row, col, ink, onRow, onCol, show }: { row: number; col: number; ink: string; onRow?: (i: number) => void; onCol?: (j: number) => void; show?: (i: number, j: number) => boolean }) {
  return (
    <>
      <Mat x={40} y={100} rows={2} cols={3} cw={40} ch={38} cell={(i, j) => es(A163[i - 1]![j - 1]!)} lit={(i) => i === row} cellColor={(i, j) => i === row ? pairColors[j - 1] : undefined} onTap={onRow && ((i) => onRow(i))} name={(i, j) => `Fila ${i} de A (elemento ${i}${j})`} />
      <T x={100} y={84} size={14} bold>
        A
      </T>
      <T x={185} y={143} size={18} bold>
        ·
      </T>
      <Mat x={210} y={80} rows={3} cols={2} cw={40} ch={38} cell={(i, j) => es(B163[i - 1]![j - 1]!)} lit={(_, j) => j === col} cellColor={(i, j) => j === col ? pairColors[i - 1] : undefined} onTap={onCol && ((_, j) => onCol(j))} name={(i, j) => `Columna ${j} de B (elemento ${i}${j})`} />
      <T x={250} y={64} size={14} bold>
        B
      </T>
      <T x={322} y={143} size={18} bold>
        =
      </T>
      <Mat x={345} y={100} rows={2} cols={2} cw={48} ch={38} cell={(i, j) => (show?.(i, j) ? es(c163(i, j)) : "")} lit={(i, j) => i === row && j === col} color={ink} />
      <T x={393} y={84} size={14} bold>
        C
      </T>
      {row > 0 && col > 0 && <DotProduct row={row} col={col} left={A163} right={B163} result={c163(row, col)} ink={ink} />}
    </>
  );
}

/* ── n2b-163 · Producto de matrices ── */
type S163 = { row: number; col: number; checked: boolean };
export function Pt163Producto() {
  return (
    <FnLesson<S163>
      id="n2b-163"
      level={LEVEL}
      title="Producto de matrices"
      initial={{ row: 0, col: 0, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<S163>;
        return { row: ci(r.row, 0, 0, 2), col: ci(r.col, 0, 0, 2), checked: isBool(r.checked) };
      }}
      check={(s) => checkFilaColumna(s.row, s.col)}
      theory={[
        {
          eyebrow: "Fila por columna",
          title: "Cada elemento es fila por columna",
          say: "Si A es m × n y B es n × p, el producto C = A · B es m × p. El elemento cᵢⱼ se obtiene multiplicando por parejas la fila i de A por la columna j de B y sumando.",
          doubt: ["¿Y si no coinciden las dimensiones?", "Si las columnas de A no son tantas como las filas de B, el producto no existe."],
          text: [
            <p key="0">Para calcular una casilla de C = AB, toma una <strong>fila de A</strong> y una <strong>columna de B</strong>. Multiplica los números por parejas y suma los productos.</p>,
            <div key="1">
              <p>Los números del mismo color se multiplican entre sí. Para avanzar a la derecha, conserva la fila y cambia de columna.</p>
              <Formula tex="c_{ij}=\sum_{k=1}^{n}a_{ik}b_{kj}" />
            </div>,
          ],
          beats: 5,
          draw: (beat) => (
            <Svg label="Producto de matrices">
              <T x={240} y={28} size={17} bold>{beat ? "Multiplica por parejas y suma" : "Dos filas y dos columnas dan cuatro casillas"}</T>
              <Product row={Math.ceil(beat / 2)} col={beat ? beat % 2 || 2 : 0} ink={C.point} show={(i, j) => 2 * (i - 1) + j <= beat} />
            </Svg>
          ),
        },
        {
          eyebrow: "Dimensión",
          title: "Dimensión del producto",
          say: "Las dimensiones «interiores» tienen que coincidir y las «exteriores» dan la del resultado: (m × n) · (n × p) = m × p.",
          doubt: ["¿2 × 3 por 3 × 4?", "2 × 4."],
          text: [
            <p key="0">El producto existe cuando cada elemento de una fila de A tiene pareja en una columna de B. Por tanto, el <strong>número de columnas de A</strong> debe coincidir con el <strong>número de filas de B</strong>.</p>,
            <p key="1"><strong>Ejemplo.</strong> A tiene 3 columnas y B tiene 3 filas. Los dos 3 interiores coinciden, así que podemos multiplicar las matrices.</p>,
            <p key="2">Para saber el tamaño de C, fíjate en los números exteriores. De A tomamos las <strong style={{ color: BLUE }}>2 filas</strong> y de B, las <strong style={{ color: C.secant }}>2 columnas</strong>. Por eso C es de 2 × 2. En general, si A es m × n y B es n × p, AB es m × p.</p>,
          ],
          draw: (beat) => (
            <Svg label="Dimensiones del producto de A por B">
              <g transform="translate(0 136)">
                <ProductLine a={A163} b={B163} step={beat} />
              </g>
            </Svg>
          ),
        },
        {
          eyebrow: "Orden",
          title: "A · B y B · A",
          say: "Al cambiar el orden de los factores, la primera matriz aporta las filas y la segunda las columnas. Los resultados pueden tener tamaños distintos.",
          doubt: ["¿Aquí existe B · A?", "B es 3 × 2 y A es 2 × 3. Las dos dimensiones interiores coinciden, así que BA existe y es de 3 × 3."],
          text: [
            <p key="0">Vamos a multiplicar las mismas matrices en los dos órdenes. En <strong>AB</strong>, combinamos la primera fila de A con la primera columna de B. La primera casilla vale 1 · 2 + 2 · 3 + 3 · 4 = 20.</p>,
            <p key="1">En <strong>BA</strong>, la primera fila es ahora la de B y la primera columna es la de A. Esta vez solo hay dos parejas. La primera casilla vale 2 · 1 + 1 · 4 = 6.</p>,
            <p key="2">También cambia el tamaño. AB tiene las 2 filas de A y las 2 columnas de B. BA tiene las 3 filas de B y las 3 columnas de A. Aquí existen ambos productos, pero son distintos.</p>,
          ],
          draw: (beat) => (
            <Svg label="Comparación de AB y BA">
              <g transform="translate(0 77)">
                <ProductLine a={A163} b={B163} />
              </g>
              {beat >= 1 && (
                <g transform="translate(0 239)">
                  <ProductLine a={A163} b={B163} reverse />
                </g>
              )}
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "el elemento c₂₁",
        say: "Toca en A la fila y en B la columna que se multiplican para obtener el elemento c₂₁ de A · B.",
        hint: "El primer índice dice la fila de A; el segundo, la columna de B.",
        lead: (
          <>
            Toca la <strong>fila de A</strong> y la <strong>columna de B</strong> que dan <strong>c₂₁</strong>. Prueba otras parejas y observa qué casilla de C cambia y cómo se calcula.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: producto de matrices" group>
            <Product row={s.row} col={s.col} ink={ink} onRow={(row) => set((q) => ({ ...q, row }))} onCol={(col) => set((q) => ({ ...q, col }))} show={(i, j) => i === s.row && j === s.col} />
          </Svg>
        ),
      }}
    />
  );
}

/* ── n2b-164 · Integral definida y teorema fundamental ── */
type SH = { h: number; checked: boolean };
function AreaUnder({ plot, f, a, b, color = C.secant }: { plot: Plot; f: (x: number) => number; a: number; b: number; color?: string }) {
  const n = 40;
  const xs = Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
  const pts = [`${r2(plot.x(a))},${r2(plot.y(0))}`, ...xs.map((x) => `${r2(plot.x(x))},${r2(plot.y(f(x)))}`), `${r2(plot.x(b))},${r2(plot.y(0))}`];
  return <polygon points={pts.join(" ")} fill={`${color}33`} stroke="none" pointerEvents="none" />;
}
export function Pt164Integral() {
  return (
    <FnLesson<SH>
      id="n2b-164"
      level={LEVEL}
      title="Integral definida y teorema fundamental"
      initial={{ h: 7, checked: false }}
      validate={(raw) => ({ h: ci((raw as Partial<SH>)?.h, 7, 1, 8), checked: isBool((raw as Partial<SH>)?.checked) })}
      check={(s) => checkValorMedio(s.h)}
      theory={[
        {
          eyebrow: "Explicar; definición",
          title: "La integral definida",
          say: "La integral definida de f entre a y b es el límite de las sumas de Riemann. Si f ≥ 0, es el área bajo la curva.",
          doubt: ["¿Y si f es negativa?", "La integral resta esa parte: no siempre es un área."],
          text: [<Formula key="0" tex="\int_a^b f(x)\,dx = \lim_{n\to\infty} S_n" />, <p key="1">f ≥ 0: área bajo la curva.</p>, <p key="2">∫₀⁴ 2x dx = 16.</p>],
          draw: () => (
            <Graph label="Área bajo 2x" x0={-0.5} x1={5} y0={-0.5} y1={9}>
              {(plot) => (
                <>
                  <AreaUnder plot={plot} f={(x) => 2 * x} a={0} b={4} />
                  <line x1={plot.x(0)} y1={plot.y(0)} x2={plot.x(4.4)} y2={plot.y(8.8)} stroke={C.curve} strokeWidth={3} pointerEvents="none" />
                </>
              )}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar; teorema fundamental",
          title: "Teorema fundamental del cálculo",
          say: "La función integral F(x) = ∫ₐˣ f(t) dt acumula el área desde a. El teorema fundamental dice que F′(x) = f(x): derivar e integrar son operaciones inversas.",
          doubt: ["¿F(x) = ∫₁ˣ (t² + 1) dt?", "F′(x) = x² + 1, así que F′(2) = 5."],
          text: [<Formula key="0" tex="F(x) = \int_a^x f(t)\,dt" />, <Formula key="1" tex="F'(x) = f(x)" />, <Note key="2" tone="blue">La derivada del área es la altura.</Note>],
          draw: (beat) => (
            <Graph label="Área acumulada" x0={-0.5} x1={5} y0={-0.5} y1={9}>
              {(plot) => (
                <>
                  <AreaUnder plot={plot} f={(x) => 2 * x} a={0} b={[1.5, 2.5, 3.5][beat]!} />
                  <line x1={plot.x(0)} y1={plot.y(0)} x2={plot.x(4.4)} y2={plot.y(8.8)} stroke={C.curve} strokeWidth={3} pointerEvents="none" />
                </>
              )}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar; propiedades",
          title: "Aditividad y valor medio",
          say: "∫ₐᶜ f = ∫ₐᵇ f + ∫ᵦᶜ f. Y si f es continua, existe c con f(c)(b − a) = ∫ₐᵇ f: un rectángulo de altura f(c) con la misma área.",
          doubt: ["¿∫₀² f = 5 y ∫₂⁶ f = 3?", "∫₀⁶ f = 8."],
          text: [<Formula key="0" tex="\int_a^c f = \int_a^b f + \int_b^c f" />, <Formula key="1" tex="f(c)\,(b - a) = \int_a^b f" />, <Note key="2" tone="green">Valor medio.</Note>],
          draw: () => (
            <Graph label="Valor medio" x0={-0.5} x1={5} y0={-0.5} y1={9}>
              {(plot) => (
                <>
                  <rect x={plot.x(0)} width={plot.x(4) - plot.x(0)} y={plot.y(4)} height={plot.y(0) - plot.y(4)} fill={`${BLUE}22`} stroke={BLUE} strokeDasharray="5 4" pointerEvents="none" />
                  <line x1={plot.x(0)} y1={plot.y(0)} x2={plot.x(4.4)} y2={plot.y(8.8)} stroke={C.curve} strokeWidth={3} pointerEvents="none" />
                </>
              )}
            </Graph>
          ),
        },
      ]}
      reto={{
        title: "un rectángulo de igual área",
        say: "f(x) = 2x en [0, 4]. Sube o baja el rectángulo de base [0, 4] hasta que tenga la misma área que la región bajo la recta: su altura será el valor medio de f.",
        hint: "∫₀⁴ 2x dx = [x²]₀⁴.",
        lead: (
          <>
            f(x) = 2x en [0, 4]. Ajusta la <strong>altura</strong> del rectángulo hasta igualar el <strong>área bajo f</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Graph label="Reto: valor medio de una integral" x0={-0.5} x1={5} y0={-0.5} y1={9}>
            {(plot) => (
              <>
                <AreaUnder plot={plot} f={(x) => 2 * x} a={0} b={4} color={C.secant} />
                <rect x={plot.x(0)} width={plot.x(4) - plot.x(0)} y={plot.y(s.h)} height={plot.y(0) - plot.y(s.h)} fill={`${ink}22`} stroke={ink} strokeWidth={2} pointerEvents="none" />
                <line x1={plot.x(0)} y1={plot.y(0)} x2={plot.x(4.4)} y2={plot.y(8.8)} stroke={C.curve} strokeWidth={3} pointerEvents="none" />
                <Slider x0={plot.x(0.9)} w={plot.x(3.4) - plot.x(0.9)} y={plot.y(8.5)} min={1} max={8} value={s.h} label="Altura del rectángulo" color={ink} text={`altura ${es(s.h)}`} onChange={(h) => set((q) => ({ ...q, h }))} />
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

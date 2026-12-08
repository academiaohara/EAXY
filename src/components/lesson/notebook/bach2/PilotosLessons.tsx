"use client";

import { Formula, Note, type Plot } from "../primitives";
import { C } from "../kit";
import { FnLesson, Graph } from "../bach1/FuncionesLessons";
import { ci } from "../bach1/LimitesLessons";
import { BLUE, Svg, T } from "../bach1/ProbabilidadLessons";
import { LEVEL, Mat, Slider } from "./MatricesLessons";
import { A163, B163, c163, checkFilaColumna, checkValorMedio, es } from "./piloto2b";

const isBool = (v: unknown) => v === true;
const r2 = (v: number) => Math.round(v * 100) / 100;

/** A (2 × 3) · B (3 × 2) = C (2 × 2), con una fila de A y una columna de B resaltadas. */
function Product({ row, col, ink, onRow, onCol, show }: { row: number; col: number; ink: string; onRow?: (i: number) => void; onCol?: (j: number) => void; show?: (i: number, j: number) => boolean }) {
  return (
    <>
      <Mat x={40} y={100} rows={2} cols={3} cw={40} ch={38} cell={(i, j) => es(A163[i - 1]![j - 1]!)} lit={(i) => i === row} color={ink} onTap={onRow && ((i) => onRow(i))} name={(i, j) => `Fila ${i} de A (elemento ${i}${j})`} />
      <T x={100} y={84} size={14} bold>
        A
      </T>
      <T x={185} y={143} size={18} bold>
        ·
      </T>
      <Mat x={210} y={80} rows={3} cols={2} cw={40} ch={38} cell={(i, j) => es(B163[i - 1]![j - 1]!)} lit={(_, j) => j === col} color={ink} onTap={onCol && ((_, j) => onCol(j))} name={(i, j) => `Columna ${j} de B (elemento ${i}${j})`} />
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
          eyebrow: "Explicar · fila por columna",
          title: "Cada elemento es fila por columna",
          say: "Si A es m × n y B es n × p, el producto C = A · B es m × p. El elemento cᵢⱼ se obtiene multiplicando por parejas la fila i de A por la columna j de B y sumando.",
          doubt: ["¿Y si no coinciden las dimensiones?", "Si las columnas de A no son tantas como las filas de B, el producto no existe."],
          text: [<Formula key="0" tex="c_{ij} = \sum_{k} a_{ik}\,b_{kj}" />, <p key="1">(2 × 3) · (3 × 2) = 2 × 2.</p>, <Note key="2" tone="blue">Fila de A, columna de B.</Note>],
          draw: (beat) => (
            <Svg label="Producto de matrices">
              <Product row={beat >= 1 ? 1 : 0} col={beat >= 1 ? 1 : 0} ink={C.secant} show={(i, j) => beat >= 2 || (i === 1 && j === 1 && beat >= 1)} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · dimensión",
          title: "Dimensión del producto",
          say: "Las dimensiones «interiores» tienen que coincidir y las «exteriores» dan la del resultado: (m × n) · (n × p) = m × p.",
          doubt: ["¿2 × 3 por 3 × 4?", "2 × 4."],
          text: [<Formula key="0" tex="(m\times n)\cdot(n\times p) = m\times p" />, <p key="1">(2 × 3) · (3 × 4) = 2 × 4.</p>, <Note key="2" tone="green">Las interiores coinciden.</Note>],
          draw: () => (
            <Svg label="Resultado completo">
              <Product row={0} col={0} ink={C.secant} show={() => true} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · orden",
          title: "A · B y B · A",
          say: "Que exista A · B no implica que exista B · A. Aunque existan los dos, casi nunca coinciden: el producto de matrices no es conmutativo.",
          doubt: ["¿Aquí existe B · A?", "B es 3 × 2 y A es 2 × 3: B · A existe y es 3 × 3, distinta de A · B."],
          text: [<p key="0">A · B: 2 × 2.</p>, <p key="1">B · A: 3 × 3.</p>, <Note key="2" tone="red">No conmutativo.</Note>],
          draw: () => (
            <Svg label="Elemento c₁₂">
              <Product row={1} col={2} ink={C.secant} show={(i, j) => i === 1 && j === 2} />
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
            Toca la <strong>fila de A</strong> y la <strong>columna de B</strong> que dan <strong>c₂₁</strong>.
          </>
        ),
        draw: (s, set, ink, solved) => (
          <Svg label="Reto: producto de matrices" group>
            <Product row={s.row} col={s.col} ink={ink} onRow={(row) => set((q) => ({ ...q, row }))} onCol={(col) => set((q) => ({ ...q, col }))} show={(i, j) => solved && i === 2 && j === 1} />
            {s.row > 0 && s.col > 0 && (
              <T x={240} y={260} size={13} color={C.muted}>
                {A163[s.row - 1]!.map((a, k) => `${es(a)} · ${es(B163[k]![s.col - 1]!)}`).join(" + ")}
              </T>
            )}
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
          eyebrow: "Explicar · definición",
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
          eyebrow: "Explicar · teorema fundamental",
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
          eyebrow: "Explicar · propiedades",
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

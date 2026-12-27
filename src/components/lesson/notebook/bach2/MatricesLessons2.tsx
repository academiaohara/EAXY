"use client";

import { Trash2 } from "lucide-react";
import { useState, type CSSProperties, type ReactNode } from "react";
import { Formula } from "../primitives";
import { C } from "../kit";
import { Tap, toggle } from "../eso4a/probabilidad-dibujo";
import { FnLesson, Graph, useFnChallenge } from "../bach1/FuncionesLessons";
import { BLUE, RED, Svg, T, clamp, isStr, pick } from "../bach1/ProbabilidadLessons";
import { Flag, LEVEL, Mat, m2cell } from "./MatricesLessons";
import { A08, EDGES12, GAUSS_SIGNS, addOp, swapOp, gaussRow, gaussLimit, type GaussOrder, rankMatrix, rankPivots, gaussMatrix, gaussOperation, readGaussOp, checkAdyacencia, checkDespeje, checkGaussJordan, checkInversa, checkRango, checkTraspuesta, es, mul2, type M2, type RowOp, type Rows } from "./mat2b";

const I2: M2 = [
  [1, 0],
  [0, 1],
];

/** Botón dibujado. */
export function Btn({ x, y, w, label, text, onTap, color = C.point, active = false }: { x: number; y: number; w: number; label: string; text: ReactNode; onTap: () => void; color?: string; active?: boolean }) {
  return (
    <Tap label={label} pressed={active} onTap={onTap}>
      <rect x={x} y={y} width={w} height={30} rx={8} fill={active ? `${color}22` : "#fff"} stroke={color} strokeWidth={1.8} />
      <T x={x + w / 2} y={y + 20} size={13} bold color={color}>
        {text}
      </T>
    </Tap>
  );
}

/** Matriz ampliada con barra vertical tras la columna `bar`. */
export function Aug({ x, y, m, bar, cw = 46, ch = 36, color }: { x: number; y: number; m: Rows; bar?: number; cw?: number; ch?: number; color?: string }) {
  return (
    <g>
      <Mat x={x} y={y} rows={m.length} cols={m[0]!.length} cw={cw} ch={ch} cell={(i, j) => es(m[i - 1]![j - 1]!)} color={color} />
      {bar !== undefined && <line x1={x + bar * cw} x2={x + bar * cw} y1={y} y2={y + m.length * ch} stroke={C.muted} strokeWidth={1.6} pointerEvents="none" />}
    </g>
  );
}

/** Panel de operaciones por filas: botones, deshacer y empezar de nuevo. */
export function OpsPanel({ ops, ids, set, y, color }: { ops: RowOp[]; ids: string[]; set: (ids: string[]) => void; y: number; color: string }) {
  return (
    <g>
      {ops.map((o, k) => (
        <Btn key={o.id} x={20 + (k % 3) * 150} y={y + Math.floor(k / 3) * 38} w={140} label={`Aplicar ${o.label}`} text={o.label} color={color} onTap={() => set(ids.length < 10 ? [...ids, o.id] : ids)} />
      ))}
      <Btn x={ops.length > 5 ? 165 : 320} y={ops.length > 5 ? y + Math.ceil(ops.length / 3) * 38 : y + 38} w={70} label="Deshacer" text="↶" color={C.muted} onTap={() => set(ids.slice(0, -1))} />
      <Btn x={ops.length > 5 ? 245 : 396} y={ops.length > 5 ? y + Math.ceil(ops.length / 3) * 38 : y + 38} w={70} label="Empezar de nuevo" text="⟲" color={C.muted} onTap={() => set([])} />
    </g>
  );
}

/* ── n2b-07 · Traspuesta, simétricas y antisimétricas ── */
type S07 = { pick: number; place: Record<string, number>; checked: boolean };
const TRANSPOSE_CELLS = [
  { label: "a₁₁", color: "#2457a6" },
  { label: "a₁₂", color: "#a13762" },
  { label: "a₁₃", color: "#895200" },
  { label: "a₂₁", color: "#216640" },
  { label: "a₂₂", color: "#694097" },
  { label: "a₂₃", color: "#126577" },
];

const transposeIndex = (i: number, j: number) => 3 * (i - 1) + j - 1;
const transposeCell = (i: number, j: number) => TRANSPOSE_CELLS[transposeIndex(i, j)]!;

const TRANSPOSE_SOURCE = { x: 36, y: 92, cw: 56, ch: 48 };
const TRANSPOSE_TARGET = { ...TRANSPOSE_SOURCE, x: 296 };
const ROWS_COLOR = C.curve;
const COLUMNS_COLOR = C.secant;

const TRANSPOSE_HEADING_Y = 65;
const DIMENSION_CENTERS = [120, 352];
const DIMENSION_OFFSETS = [-9, 17];
const DIMENSION_BEAT = 3;

const TRANSPOSE_RISE = 9;

function TransposeMark({ children = "A" }: { children?: string }) {
  return <>{children}<tspan dx={2.5} dy={-TRANSPOSE_RISE} fontSize={12} fontFamily="serif" fontStyle="italic" fontWeight={600}>t</tspan></>;
}

function TransposeHeadings({ beat }: { beat?: number }) {
  return (
    <>
      {DIMENSION_CENTERS.map((center, side) => {
        const transposed = side === 1;
        const showDigits = !transposed || beat === undefined || beat >= DIMENSION_BEAT;
        return (
          <g key={center} aria-label={transposed ? "A traspuesta (3 × 2)" : "A (2 × 3)"}>
            <T x={center - 30} y={TRANSPOSE_HEADING_Y} size={16} bold anchor="end">
              {transposed ? <TransposeMark /> : "A"}
            </T>
            <T x={center - 21} y={TRANSPOSE_HEADING_Y} size={16} bold>(</T>
            <T x={center + 4} y={TRANSPOSE_HEADING_Y} size={16} bold>×</T>
            <T x={center + 29} y={TRANSPOSE_HEADING_Y} size={16} bold>)</T>
            {DIMENSION_OFFSETS.map((offset, index) => {
              const rows = transposed ? index === 1 : index === 0;
              const x = center + offset;
              if (!showDigits) return <T key={offset} x={x} y={TRANSPOSE_HEADING_Y} size={16} color={C.muted}>·</T>;
              const moves = transposed && beat === DIMENSION_BEAT;
              const style = {
                "--transpose-dimension-dx": `${DIMENSION_CENTERS[0]! + DIMENSION_OFFSETS[1 - index]! - x}px`,
                "--transpose-dimension-arc": rows ? "-23px" : "23px",
              } as CSSProperties;
              return (
                <g key={offset} className={moves ? "nb-transpose-dimension" : undefined} style={moves ? style : undefined}>
                  <T x={x} y={TRANSPOSE_HEADING_Y} size={20} bold color={rows ? ROWS_COLOR : COLUMNS_COLOR}>
                    {rows ? 2 : 3}
                  </T>
                </g>
              );
            })}
          </g>
        );
      })}
    </>
  );
}

function TransposeDiagram({ beat }: { beat: number }) {
  const { y, cw, ch } = TRANSPOSE_TARGET;
  return (
    <Svg label="Una matriz y su traspuesta">
      <TransposeHeadings beat={beat} />
      <Mat {...TRANSPOSE_SOURCE} rows={2} cols={3}
        cell={(i, j) => transposeCell(i, j).label}
        cellColor={(i, j) => transposeCell(i, j).color}
        lit={(i) => i === beat}
      />
      <Mat {...TRANSPOSE_TARGET} rows={3} cols={2} cell={() => ""} />
      {Array.from({ length: 6 }, (_, index) => {
        const row = Math.floor(index / 2) + 1;
        const column = index % 2 + 1;
        const x = TRANSPOSE_TARGET.x + (column - 1) * cw;
        const top = y + (row - 1) * ch;
        const { label, color } = transposeCell(column, row);
        const moving = column === beat;
        const animation = {
          "--transpose-dx": `${TRANSPOSE_SOURCE.x + (row - 1) * cw - x}px`,
          "--transpose-dy": `${TRANSPOSE_SOURCE.y + (column - 1) * ch - top}px`,
          "--transpose-delay": `${(row - 1) * 650}ms`,
        } as CSSProperties;
        return (
          <g key={label} transform={`translate(${x} ${top})`}>
            <rect x={4} y={3} width={cw - 8} height={ch - 6} rx={7} fill="none" stroke="#c9d3e0" />
            {column <= beat && (
              <g className={moving ? "nb-transpose-moving" : undefined} style={moving ? animation : undefined}>
                <rect x={4} y={3} width={cw - 8} height={ch - 6} rx={7} fill={`${color}${moving ? "33" : "1f"}`} stroke={moving ? color : `${color}66`} strokeWidth={moving ? 2.2 : 1} />
                <T x={cw / 2} y={ch / 2 + 5} size={15} bold={moving} color={color}>{label}</T>
              </g>
            )}
          </g>
        );
      })}
      {beat >= DIMENSION_BEAT && (
        <>
          <T x={240} y={270} size={16} color={ROWS_COLOR} bold>2 filas de A → 2 columnas de <TransposeMark /></T>
          <T x={240} y={295} size={16} color={COLUMNS_COLOR} bold>3 columnas de A → 3 filas de <TransposeMark /></T>
        </>
      )}
    </Svg>
  );
}

const MIRROR_PAIR_COLORS = [C.curve, C.secant, C.point] as const;
const mirrorPairColor = (i: number, j: number) => i === j ? undefined : MIRROR_PAIR_COLORS[i + j - 3];

function SymmetryDiagram({ beat }: { beat: number }) {
  const compare = beat >= 2;
  const sourceX = compare ? 34 : 162;
  return (
    <Svg label={compare ? "Matriz simétrica y matriz antisimétrica" : "Matriz simétrica"}>
      <g aria-label="Simétrica">
        <T x={sourceX + 78} y={71} size={19} bold>Simétrica</T>
        <Mat x={sourceX} y={92} rows={3} cols={3} cw={52} ch={50}
          cell={(i, j) => i === j ? `${i}` : `${i + j}`}
          cellColor={beat >= 1 ? mirrorPairColor : undefined}
        />
        {beat >= 1 && <T x={sourceX + 78} y={267} size={15}>Parejas iguales</T>}
      </g>
      {compare && (
        <g aria-label="Antisimétrica">
          <T x={368} y={71} size={19} bold>Antisimétrica</T>
          <Mat x={290} y={92} rows={3} cols={3} cw={52} ch={50}
            cell={(i, j) => i === j ? "0" : es((i < j ? 1 : -1) * (i + j))}
            cellColor={(i, j) => i === j ? C.muted : mirrorPairColor(i, j)}
          />
          <T x={368} y={267} size={15}>Parejas opuestas</T>
        </g>
      )}
    </Svg>
  );
}

export function M07Traspuesta() {
  return (
    <FnLesson<S07>
      id="n2b-07"
      level={LEVEL}
      title="Matriz traspuesta, simétricas y antisimétricas"
      initial={{ pick: -1, place: {}, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<S07>;
        const place: Record<string, number> = {};
        if (r.place && typeof r.place === "object") for (const [k, v] of Object.entries(r.place)) if (/^[1-3][12]$/.test(k) && Number.isInteger(v) && v >= 0 && v < 6) place[k] = v;
        return { pick: clamp(r.pick, -1, -1, 5), place, checked: r.checked === true };
      }}
      check={(s) => checkTraspuesta(s.place)}
      theory={[
        {
          eyebrow: "Traspuesta",
          title: "Cambiar filas por columnas",
          beats: DIMENSION_BEAT + 1,
          say: "La traspuesta Aᵗ se obtiene escribiendo las filas de A como columnas. Si A es m × n, Aᵗ es n × m.",
          doubt: ["¿Qué pasa con (AB)ᵗ?", "Se invierte el orden: (AB)ᵗ = Bᵗ Aᵗ."],
          text: [
            <div key="0">
              <p>La <strong>traspuesta</strong> de A se escribe Aᵗ. Cada fila de A pasa a ser una columna de Aᵗ.</p>
              <p style={{ marginTop: "0.65em" }}>En el dibujo, A tiene <strong>2 filas y 3 columnas</strong>.</p>
            </div>,
            <p key="1">La primera fila, a₁₁, a₁₂ y a₁₃, pasa a la primera columna. Cada elemento conserva su etiqueta y su color.</p>,
            <div key="2">
              <p>La segunda fila pasa a la segunda columna. Por ejemplo, a₂₃ sale de la fila 2, columna 3, y llega a la fila 3, columna 2.</p>
              <Formula tex="(A^t)_{ij}=a_{ji}" />
            </div>,
            <p key="3">Mira ahora las dimensiones. El 2 pasa de contar filas a contar columnas y el 3 pasa de contar columnas a contar filas. Así, <strong>2 × 3</strong> se convierte en <strong>3 × 2</strong>.</p>,
          ],
          draw: (beat) => <TransposeDiagram beat={beat} />,
        },
        {
          eyebrow: "Simétrica",
          title: "Simétricas y antisimétricas",
          say: "A es simétrica si Aᵗ = A: es un espejo respecto de la diagonal. Es antisimétrica si Aᵗ = −A: la diagonal es nula.",
          doubt: ["¿Puede no ser cuadrada?", "No: para que Aᵗ y A sean iguales tienen que tener la misma dimensión."],
          text: [
            <p key="0">La diagonal principal actúa como un espejo al trasponer una matriz cuadrada. Si los valores de cada pareja reflejada son iguales, la matriz es <strong>simétrica</strong> y Aᵗ = A.</p>,
            <p key="1">Cada color identifica una pareja. Los dos 3 se reflejan al intercambiar fila y columna. Lo mismo ocurre con los 4 y los 5.</p>,
            <div key="2">
              <p>En la matriz <strong>antisimétrica</strong> de la derecha, los valores de cada pareja tienen signos opuestos. Por ejemplo, el 3 se empareja con el −3. Se cumple Aᵗ = −A y la diagonal es cero.</p>
              <p style={{ marginTop: "0.65em" }}>Toda matriz cuadrada se puede descomponer en una parte simétrica y otra antisimétrica.</p>
              <Formula tex={"A=\\frac{A+A^t}{2}+\\frac{A-A^t}{2}"} />
            </div>,
          ],
          draw: (beat) => <SymmetryDiagram beat={beat} />,
        },
        {
          eyebrow: "Producto",
          title: "La traspuesta de un producto",
          say: "Con A de 2 × 3 y D de 3 × 1, AD es 2 × 1 y su traspuesta es 1 × 2 = DᵗAᵗ. En el otro orden ni siquiera se puede multiplicar.",
          doubt: ["¿Por qué se invierte?", "Para que las dimensiones encajen: Dᵗ es 1 × 3 y Aᵗ es 3 × 2."],
          text: [
            <div key="0">
              <p>Al trasponer una suma, (A + B)ᵗ = Aᵗ + Bᵗ. En un producto hay que <strong>invertir el orden</strong> de los factores.</p>
              <p style={{ marginTop: "0.65em" }}><strong>Ejemplo.</strong> Tomemos las filas (1, −1, 2) y (4, 0, −3) para A y la columna con los valores 2, −1 y 3 para D.</p>
            </div>,
            <p key="1">Las dos filas de A dan 2 + 1 + 6 = 9 y 8 + 0 − 9 = −1. Al trasponer AD, la columna se convierte en una fila.</p>,
            <div key="2">
              <p>Obtenemos la misma fila con DᵗAᵗ. En cambio, AᵗDᵗ intentaría multiplicar una matriz de 3 × 2 por otra de 1 × 3. Las dimensiones interiores no coinciden.</p>
              <Formula tex="(AD)^t=D^tA^t" />
            </div>,
          ],
          draw: (beat) => (
            <Svg label="Traspuesta de un producto">
              <T x={122} y={80} bold>AD</T>
              <Mat x={98} y={110} rows={2} cols={1} cell={(i) => i === 1 ? "9" : "−1"} />
              {beat >= 1 && (
                <>
                  <T x={215} y={154} size={20} bold>→</T>
                  <T x={322} y={80} size={16} bold>
                    {beat === 2 ? (
                      <><TransposeMark>D</TransposeMark><tspan dx={5} dy={TRANSPOSE_RISE}><TransposeMark /></tspan></>
                    ) : <TransposeMark>(AD)</TransposeMark>}
                  </T>
                  <Mat x={274} y={129} rows={1} cols={2} cell={(_, j) => j === 1 ? "9" : "−1"} lit={() => true} />
                </>
              )}
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "construir la traspuesta",
        say: "Toca un elemento de A y después la casilla de Aᵗ donde va. Repite hasta llenar Aᵗ.",
        hint: "El elemento de la fila i y columna j de A va a la fila j y columna i de Aᵗ.",
        lead: <>Toca un elemento de <strong>A</strong> y después su destino en <strong>Aᵗ</strong>. Completa las seis casillas intercambiando fila y columna.</>,
        draw: (s, set) => (
          <Svg label="Reto: matriz traspuesta" group>
            <TransposeHeadings />
            <Mat {...TRANSPOSE_SOURCE} rows={2} cols={3}
              cell={(i, j) => transposeCell(i, j).label}
              cellColor={(i, j) => transposeCell(i, j).color}
              lit={(i, j) => s.pick === transposeIndex(i, j)}
              onTap={(i, j) => set((q) => ({ ...q, pick: transposeIndex(i, j) }))}
              name={(i, j) => `Elemento de A en fila ${i}, columna ${j}`}
            />
            <Mat {...TRANSPOSE_TARGET} rows={3} cols={2}
              cell={(i, j) => TRANSPOSE_CELLS[s.place[`${i}${j}`] ?? -1]?.label ?? "?"}
              cellColor={(i, j) => TRANSPOSE_CELLS[s.place[`${i}${j}`] ?? -1]?.color}
              onTap={(i, j) => set((q) => (q.pick < 0 ? q : { ...q, pick: -1, place: { ...q.place, [`${i}${j}`]: q.pick } }))}
              name={(i, j) => `Casilla de la traspuesta en fila ${i}, columna ${j}`}
            />
            {s.pick >= 0 && <T x={120} y={216} size={13} color={C.muted}>Elegido: {TRANSPOSE_CELLS[s.pick]!.label}</T>}
          </Svg>
        ),
      }}
    />
  );
}

/* ── n2b-08 · La matriz inversa ── */
type S08 = { b: [string, string]; checked: boolean };
const INVERSE08: M2 = [[1, -1], [-1, 2]];
const INVERSE_LEFT = { x: 27, y: 112, cw: 57, ch: 46 };

function inverseEntry(value: string) {
  const cleaned = value.trim().replace("−", "-");
  const number = Number(cleaned);
  return /^[+-]?\d+$/.test(cleaned) && Number.isSafeInteger(number) ? number : null;
}

function inverseCandidate([a, b]: S08["b"]): M2 | null {
  const first = inverseEntry(a);
  const second = inverseEntry(b);
  return first === null || second === null ? null : [[first, second], INVERSE08[1]];
}

function InverseProduct({ left, result, activeRow, inputs }: {
  left: (i: number, j: number) => string;
  result?: M2 | null;
  activeRow?: number;
  inputs?: ReactNode;
}) {
  const example = activeRow !== undefined;
  return (
    <Svg label={example ? "Producto para calcular la inversa" : "Reto: matriz inversa"} group={!example}>
      <T x={84} y={84} size={19} bold>B</T>
      <T x={234} y={84} size={19} bold>A</T>
      <T x={396} y={84} size={19} bold>{example ? "I" : "BA"}</T>
      <T x={159} y={162} size={22} bold>·</T>
      <T x={312} y={162} size={22} bold>=</T>
      <Mat {...INVERSE_LEFT} rows={2} cols={2} cell={left} lit={(i) => i === activeRow} />
      {inputs}
      <Mat x={182} y={112} rows={2} cols={2} cw={52} ch={46} cell={m2cell(A08)} />
      <Mat x={341} y={112} rows={2} cols={2} cw={55} ch={46}
        cell={(i, j) => example || i === 2 ? m2cell(I2)(i, j) : result ? m2cell(result)(i, j) : "?"}
        lit={(i, j) => example ? i === activeRow : i === 2 || result?.[i - 1]?.[j - 1] === I2[i - 1]?.[j - 1]}
        color={example ? C.point : C.tangent}
      />
    </Svg>
  );
}

export function M08Inversa() {
  return (
    <FnLesson<S08>
      id="n2b-08"
      level={LEVEL}
      title="La matriz inversa"
      initial={{ b: ["", ""], checked: false }}
      validate={(raw) => {
        const { b, checked } = (raw as { b?: unknown[]; checked?: unknown } | null) ?? {};
        const entry = (index: number) => {
          const value = Array.isArray(b) ? b[index] : undefined;
          return typeof value === "string" || typeof value === "number" ? String(value) : "";
        };
        return { b: [entry(0), entry(1)], checked: checked === true };
      }}
      check={(s) => {
        const candidate = inverseCandidate(s.b);
        return candidate ? checkInversa(candidate.flat()) : { ok: false, message: "Escribe un número entero en cada hueco de B." };
      }}
      theory={[
        {
          eyebrow: "Inversa",
          title: "Una matriz que deshace el cambio",
          say: "La inversa deshace la transformación de A. El producto en los dos órdenes es la identidad, que deja cada punto en su sitio.",
          doubt: ["¿Qué hace la identidad?", "Al multiplicar por I, cada punto conserva sus coordenadas."],
          text: [
            <div key="0">
              <p>La <strong>identidad</strong> I deja cada punto donde está. Si existe una matriz que deshace lo que hace A, se llama <strong>inversa</strong> y se escribe A<sup>−1</sup>.</p>
              <Formula tex="A^{-1}A=AA^{-1}=I" />
            </div>,
            <div key="1">
              <p>La bandera gris está en su posición inicial. Aplicamos A y obtenemos la bandera naranja.</p>
              <Formula tex={"A=\\begin{pmatrix}2&1\\\\1&1\\end{pmatrix}"} />
            </div>,
            <div key="2">
              <p>Ahora aplicamos A<sup>−1</sup> a la bandera naranja y recuperamos la posición gris, marcada en verde. Cuando existe una inversa, A es <strong>regular</strong>. Si no existe, A es <strong>singular</strong>.</p>
              <Formula tex="(AB)^{-1}=B^{-1}A^{-1}" />
              <p>Para deshacer un producto de matrices invertibles, usamos las inversas en orden inverso.</p>
            </div>,
          ],
          draw: (beat) => (
            <Graph label="Una matriz y su inversa sobre una bandera" x0={-2} x1={9} y0={-1} y1={7}>
              {(plot) => (
                <>
                  <Flag plot={plot} m={I2} color={C.muted} dashed />
                  {beat >= 1 && <Flag plot={plot} m={A08} color={C.secant} />}
                  {beat >= 2 && <Flag plot={plot} m={mul2(INVERSE08, A08)} color={C.tangent} />}
                </>
              )}
            </Graph>
          ),
        },
        {
          eyebrow: "Producto fila por columna",
          title: "Calcular la inversa fila a fila",
          say: "Buscamos B tal que BA sea I. Cada fila de B da dos ecuaciones, una por cada columna de A.",
          doubt: ["¿Por qué hay dos ecuaciones por fila?", "La misma fila de B se multiplica una vez por cada columna de A. Cada producto da una casilla de la identidad."],
          text: [
            <p key="0">Buscamos una matriz B con cuatro incógnitas que cumpla <strong>BA = I</strong>. La primera fila del producto debe ser (1, 0) y la segunda, (0, 1).</p>,
            <div key="1">
              <p>Multiplicamos la fila (a, b) de B por las dos columnas de A. Cada resultado debe coincidir con su casilla de I.</p>
              <Formula tex={"\\begin{cases}2a+b=1\\\\a+b=0\\end{cases}"} />
              <p>Al restar la segunda ecuación de la primera queda a = 1. Sustituimos en a + b = 0 y sale b = −1.</p>
            </div>,
            <div key="2">
              <p>La fila (c, d) de B debe producir (0, 1). Repetimos el mismo cálculo.</p>
              <Formula tex={"\\begin{cases}2c+d=0\\\\c+d=1\\end{cases}"} />
              <p>Al restar queda c = −1 y, por sustitución, d = 2.</p>
              <Formula tex={"B=A^{-1}=\\begin{pmatrix}1&-1\\\\-1&2\\end{pmatrix}"} />
            </div>,
          ],
          draw: (beat) => <InverseProduct activeRow={beat} left={(i, j) => i === 1 && beat === 2 ? es(INVERSE08[0][j - 1]!) : ["a", "b", "c", "d"][(i - 1) * 2 + j - 1]!} />,
        },
        {
          eyebrow: "Sin inversa",
          title: "Dos puntos distintos llegan al mismo sitio",
          say: "Esta matriz hace coincidir puntos distintos. Al intentar deshacer el cambio, un mismo punto tendría que volver a dos posiciones a la vez.",
          doubt: ["¿Qué relación tienen las filas?", "La segunda es la mitad de la primera. Por eso la segunda coordenada del resultado siempre es la mitad de la primera."],
          text: [
            <div key="0">
              <p>La segunda fila de esta matriz es la mitad de la primera. Veamos qué le ocurre a un punto (x, y) al aplicarle A.</p>
              <Formula tex={"A=\\begin{pmatrix}2&4\\\\1&2\\end{pmatrix}"} />
            </div>,
            <div key="1">
              <p>La primera coordenada que sale es 2x + 4y y la segunda es x + 2y. La segunda es siempre la mitad de la primera, así que las imágenes quedan en una misma recta.</p>
              <Formula tex={"y'=\\frac{x'}{2}"} />
            </div>,
            <p key="2">P = (2, 0) y Q = (0, 1) acaban en R = (4, 2). Si aplicáramos una inversa a R, tendría que devolverlo a P y a Q a la vez. Eso es imposible. A es <strong>singular</strong>.</p>,
          ],
          draw: (beat) => (
            <Graph label="Dos puntos distintos se transforman en el mismo punto" x0={-1} x1={7} y0={-1} y1={4}
              fns={beat >= 1 ? [{ f: (x) => x / 2, color: C.muted }] : undefined}>
              {(plot) => (
                <>
                  {beat >= 2 && (
                    <>
                      <line x1={plot.x(2)} y1={plot.y(0)} x2={plot.x(4)} y2={plot.y(2)} stroke={BLUE} strokeWidth={2} strokeDasharray="5 4" />
                      <line x1={plot.x(0)} y1={plot.y(1)} x2={plot.x(4)} y2={plot.y(2)} stroke={C.secant} strokeWidth={2} strokeDasharray="5 4" />
                      <circle cx={plot.x(4)} cy={plot.y(2)} r={5} fill={C.point} />
                      <T x={plot.x(4) + 10} y={plot.y(2) - 25} color={C.point} anchor="start" bold>R (4, 2)</T>
                    </>
                  )}
                  <circle cx={plot.x(2)} cy={plot.y(0)} r={5} fill={BLUE} />
                  <T x={plot.x(2)} y={plot.y(0) + 20} color={BLUE} bold>P (2, 0)</T>
                  <circle cx={plot.x(0)} cy={plot.y(1)} r={5} fill={C.secant} />
                  <T x={plot.x(0) + 10} y={plot.y(1) - 22} color={C.secant} anchor="start" bold>Q (0, 1)</T>
                </>
              )}
            </Graph>
          ),
        },
      ]}
      reto={{
        eyebrow: "Completa la inversa",
        title: "deshacer A",
        say: "La segunda fila ya está resuelta. Escribe dos enteros en la primera fila de B para que el producto BA sea la identidad.",
        hint: "Si llamas a y b a los huecos, la primera columna da 2a + b = 1 y la segunda da a + b = 0.",
        lead: <>Escribe dos enteros en la primera fila de <strong>B</strong> para que <strong>BA = I</strong>. La segunda fila ya da (0, 1). Busca (1, 0) en la primera fila del producto.</>,
        draw: (s, set) => {
          const candidate = inverseCandidate(s.b);
          return (
            <InverseProduct
              left={(i, j) => i === 1 ? "" : es(INVERSE08[1][j - 1]!)}
              result={candidate ? mul2(candidate, A08) : null}
              inputs={s.b.map((value, index) => (
                <foreignObject key={index} x={INVERSE_LEFT.x + index * INVERSE_LEFT.cw + 5} y={INVERSE_LEFT.y + 5}
                  width={INVERSE_LEFT.cw - 10} height={INVERSE_LEFT.ch - 10}>
                  <input className="nb-inverse-entry" aria-label={`B fila 1, columna ${index + 1}`}
                    aria-invalid={(value.trim() !== "" && inverseEntry(value) === null) || undefined}
                    value={value}
                    onChange={(event) => {
                      const next = event.target.value;
                      set((old) => ({ ...old, b: index === 0 ? [next, old.b[1]] : [old.b[0], next] }));
                    }}
                  />
                </foreignObject>
              ))}
            />
          );
        },
      }}
    />
  );
}

/* ── n2b-09 · Inversa por Gauss-Jordan ── */
const startPhases = ["intro", "pivot", 1, 2, 3, "result"] as const;
const finishPhases = ["pivot", 2, 3, "result"] as const;
const gaussSteps = [
  {
    title: "Usamos el 1 de arriba para anular el 3",
    operation: "F₂ → F₂ − 3F₁",
    row: 2, pivot: 1,
    calculations: ["3 − 3 · 1", "4 − 3 · 2", "0 − 3 · 1", "1 − 3 · 0"],
    result: ["0", "−2", "−3", "1"],
    summary: "Ya tenemos un cero debajo del 1.",
  },
  {
    title: "El −2 de abajo cancela el 2 de arriba",
    operation: "F₁ → F₁ + F₂",
    row: 1, pivot: 2,
    calculations: ["1 + 0", "2 + (−2)", "1 + (−3)", "0 + 1"],
    result: ["1", "0", "−2", "1"],
    summary: "La primera fila ya empieza por 1 y 0.",
  },
  {
    title: "Dividimos toda la segunda fila entre −2",
    operation: "F₂ → F₂ / (−2)",
    row: 2, pivot: 2,
    calculations: ["0 / (−2)", "−2 / (−2)", "−3 / (−2)", "1 / (−2)"],
    result: ["0", "1", "3/2", "−1/2"],
    summary: "Ya tenemos la identidad a la izquierda.",
  },
] as const;

function GaussExample({ step, phase }: { step: 0 | 1 | 2; phase: "intro" | "pivot" | 1 | 2 | 3 | "result" }) {
  const { title, operation, row, pivot, calculations, result, summary } = gaussSteps[step];
  const intro = phase === "intro";
  const done = phase === "result";
  const final = done && step === 2;
  const matrix: (readonly string[])[] = [["1", "2", "1", "0"], ["3", "4", "0", "1"]];
  for (const change of gaussSteps.slice(0, done ? step + 1 : step)) {
    matrix[change.row - 1] = change.result;
  }
  const heading = intro ? "Partimos de A y añadimos la identidad" : done ? summary : title;
  const visible = typeof phase === "number" ? phase : done ? 4 : 0;
  const activeColumn = visible === 0 ? pivot : visible;
  return (
    <Svg label={heading}>
      <T x={240} y={28} size={19} bold>{heading}</T>
      {intro || final ? (
        <>
          <T x={152} y={62} size={18} bold color={BLUE}>{final ? "I" : "A"}</T>
          <T x={328} y={62} size={18} bold color={C.tangent}>
            {final ? <>A<tspan dx={4} dy={-10} fontSize={12}>−1</tspan></> : "I"}
          </T>
        </>
      ) : <T x={240} y={62} size={19} bold color={C.point}>{operation}</T>}
      <T x={37} y={105} bold color={C.muted}>F₁</T>
      <T x={37} y={147} bold color={C.muted}>F₂</T>
      <Mat x={64} y={78} rows={2} cols={4} cw={88} ch={42}
        cell={(i, j) => matrix[i - 1]![j - 1]!}
        lit={(i, j) => !intro && !final && i === row && (done || j === activeColumn)}
        cellColor={(i, j) => {
          if (intro || final) return j <= 2 ? BLUE : C.tangent;
          if (done) return i === row ? C.tangent : undefined;
          if (i === row) return C.point;
          return step !== 2 && j === activeColumn ? BLUE : undefined;
        }}
      />
      <line x1={240} x2={240} y1={78} y2={162} stroke={C.muted} strokeWidth={1.6} />
      {intro ? (
        <>
          <T x={240} y={210} size={17}>Queremos que A se convierta en</T>
          <Mat x={194} y={228} rows={2} cols={2} cw={46} ch={35}
            cell={(i, j) => i === j ? "1" : "0"} cellColor={() => BLUE} />
        </>
      ) : visible === 0 ? (
        <>
          <T x={240} y={222} size={23} bold color={C.point}>
            {calculations[pivot - 1]} = {result[pivot - 1]}
          </T>
          <T x={240} y={268} size={17}>
            {step === 2 ? "Así convertimos el último pivote en 1." : "Aplicamos la misma operación a las cuatro casillas."}
          </T>
        </>
      ) : (
        <>
          <T x={240} y={203} size={16} bold color={C.point}>
            {row === 1 ? "Nueva F₁" : "Nueva F₂"}
          </T>
          <line x1={240} x2={240} y1={219} y2={295} stroke={C.muted} strokeWidth={1.4} />
          {calculations.slice(0, visible).map((calc, j) => {
            const x = 108 + 88 * j;
            return (
              <g key={j}>
                <T x={x} y={241} size={15}>{calc}</T>
                <path d={'M' + (x - 32) + ' 252 h64'} stroke={C.tangent} strokeWidth={1.4} />
                <T x={x} y={279} size={19} bold color={C.tangent}>{result[j]}</T>
              </g>
            );
          })}
        </>
      )}
    </Svg>
  );
}

const gauss3Start = [
  [-1, 1, 2, 1, 0, 0],
  [1, 0, 3, 0, 1, 0],
  [4, 1, 1, 0, 0, 1],
];

// Filas y columnas numeradas como en el dibujo. Si coinciden las filas, dividimos.
const gauss3Ops = [
  { target: 2, source: 1, factor: 1, column: 1, title: "Sumamos −1 al 1 para hacer el primer cero" },
  { target: 3, source: 1, factor: 4, column: 1, title: "Cuatro veces −1 anulan el 4" },
  { target: 3, source: 2, factor: -5, column: 2, title: "Usamos el 1 de la segunda fila para anular el 5" },
  { target: 1, source: 2, factor: -1, column: 2, title: "Restamos la segunda fila para anular el 1 de arriba" },
  { target: 1, source: 1, factor: -1, column: 1, title: "Cambiamos de signo la primera fila para obtener un 1" },
  { target: 3, source: 3, factor: -16, column: 3, title: "Dividimos entre −16 para obtener el último 1" },
  { target: 2, source: 3, factor: -5, column: 3, title: "Con el nuevo 1 anulamos el 5 de encima" },
  { target: 1, source: 3, factor: -3, column: 3, title: "Solo falta anular el 3 de la primera fila" },
];

// Los únicos valores no enteros del ejemplo son múltiplos impares de 1/16.
function gauss3Value(n: number) {
  return Number.isInteger(n) ? es(n) : es(n * 16) + "/16";
}

function gauss3Frames() {
  let matrix = gauss3Start;
  return gauss3Ops.map(({ target, source, factor, column, title }) => {
    const before = matrix;
    const divide = target === source;
    const sign = factor < 0 ? " − " : " + ";
    const multiple = Math.abs(factor) === 1 ? "" : String(Math.abs(factor));
    const rows = ["", "F₁", "F₂", "F₃"];
    const suffix = divide ? " / (" + es(factor) + ")" : sign + multiple + rows[source];
    const operation = rows[target] + " → " + rows[target] + suffix;
    const calculations = before[target - 1]!.map((a, j) => {
      const b = before[source - 1]![j]!;
      const term = b < 0 ? "(" + gauss3Value(b) + ")" : gauss3Value(b);
      const expression = gauss3Value(a) + (divide ? suffix : sign + (multiple && multiple + " · ") + term);
      return { expression, value: divide ? a / factor : a + factor * b };
    });
    matrix = before.map((row, i) => i === target - 1 ? calculations.map((c) => c.value) : row);
    return { before, after: matrix, title, operation, calculations, source, target, column };
  });
}
const gauss3 = gauss3Frames();

function GaussThree({ beat }: { beat: number }) {
  const final = beat === gauss3.length * 2 + 1;
  const bookend = beat === 0 || final;
  const updated = beat > 0 && (beat % 2 === 0 || final);
  const frame = gauss3[Math.min(gauss3.length - 1, Math.max(0, Math.floor((beat - 1) / 2)))]!;
  const { target, source, column, operation, calculations } = frame;
  const matrix = updated ? frame.after : frame.before;
  const heading = final ? "A la derecha ya tenemos la inversa" : beat === 0 ? "Añadimos la identidad a la derecha de A" : frame.title;
  return (
    <Svg label={heading}>
      <T x={240} y={24} size={16} bold>{heading}</T>
      {bookend ? (
        <>
          <T x={138} y={56} size={18} bold color={BLUE}>{final ? "I" : "A"}</T>
          <T x={342} y={56} size={18} bold color={C.tangent}>
            {final ? <>A<tspan dx={4} dy={-10} fontSize={12}>−1</tspan></> : "I"}
          </T>
        </>
      ) : <T x={240} y={56} size={18} bold color={C.point}>{operation}</T>}
      {["F₁", "F₂", "F₃"].map((name, i) => (
        <T key={name} x={15} y={93 + i * 36} bold color={C.muted}>{name}</T>
      ))}
      <g aria-label="Matriz ampliada de orden 3">
        <Mat x={36} y={70} rows={3} cols={6} cw={68} ch={36}
          cell={(i, j) => gauss3Value(matrix[i - 1]![j - 1]!)}
          lit={(i, j) => !bookend && j === column && (i === target || (!updated && i === source))}
          cellColor={(i, j) => {
            if (bookend) return j <= 3 ? BLUE : C.tangent;
            if (i === target) return updated ? C.tangent : C.point;
            if (!updated && i === source) return BLUE;
          }}
        />
        <line x1={240} x2={240} y1={70} y2={178} stroke={C.muted} strokeWidth={1.6} />
      </g>
      {bookend ? (
        <>
          <T x={240} y={227} size={17} bold color={BLUE}>
            {final ? "La izquierda ya es la identidad." : "Buscamos unos en la diagonal y ceros fuera de ella."}
          </T>
          <T x={240} y={265} size={16}>
            {final ? "Las tres columnas verdes forman la inversa de A." : "Empezamos por los dos números que hay bajo el −1."}
          </T>
        </>
      ) : (
        <>
          <T x={240} y={211} size={16} bold color={updated ? C.tangent : C.point}>
            {updated ? "La misma operación a la derecha" : "Calculamos las tres casillas de la izquierda"}
          </T>
          {calculations.slice(updated ? 3 : 0, updated ? 6 : 3).map(({ expression, value }, i) => (
            <g key={i} transform={`translate(${88 + 152 * i} 0)`}>
              <T x={0} y={248} size={15}>{expression}</T>
              <T x={0} y={282} size={18} bold color={C.tangent}>= {gauss3Value(value)}</T>
            </g>
          ))}
        </>
      )}
    </Svg>
  );
}

function GaussHistory({ ids, truncate }: { ids: string[]; truncate: (index: number) => void }) {
  return (
    <section aria-label="Pasos aplicados" aria-live="polite">
      <h3 className="nb-section-title">Pasos aplicados</h3>
      {ids.length === 0 ? (
        <p style={{ color: C.muted }}>Pulsa = para anotar la primera operación.</p>
      ) : (
        <ol ref={(list) => { if (list) list.scrollTop = list.scrollHeight; }}
          style={{ margin: 0, padding: 0, listStyle: "none", maxHeight: "12.5em", overflowY: "auto" }}>
          {ids.map((id, i) => {
            const latest = i === ids.length - 1;
            const label = i === 0 ? "Volver al inicio" : "Volver al paso " + i;
            return (
              <li key={i} style={{ display: "flex", alignItems: "center", gap: "0.8em", borderBottom: "1px solid #dfe4f1", padding: "0.2em 0" }}>
                <span style={{ width: "1.6em", lineHeight: "1.6em", textAlign: "center", borderRadius: "50%", fontSize: "0.8em",
                  color: latest ? "#fff" : C.muted, background: latest ? C.point : "#eef1fa" }}>{i + 1}</span>
                <span style={{ fontFamily: "Cambria Math, Georgia, serif", fontSize: "1.32em", color: latest ? C.point : C.ink }}>
                  {readGaussOp(id, 3)?.label}
                </span>
                <button type="button" aria-label={"Eliminar paso " + (i + 1) + " y posteriores"} title={label}
                  style={{ marginLeft: "auto", color: C.muted, padding: "0.4em" }} onClick={() => truncate(i)}>
                  <Trash2 size={17} aria-hidden="true" />
                </button>
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}

function GaussHandles({ order, swap }: { order: GaussOrder; swap: (id: string) => void }) {
  const height = 88 / order;
  const center = (i: number) => 39 + (i - 0.5) * height;
  const exchange = (i: number, j: number) => swap(swapOp(Math.min(i, j), Math.max(i, j)).id);
  const [drag, setDrag] = useState<{ row: number; dy: number } | null>(null);
  return Array.from({ length: order }, (_, index) => {
    const row = index + 1;
    const y = center(row);
    const active = drag?.row === row;
    const hovering = drag && !active && Math.round(drag.row + drag.dy / height) === row;
    const offset = (event: React.PointerEvent<SVGGElement>) => {
      const svg = event.currentTarget.ownerSVGElement!;
      const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(svg.getScreenCTM()!.inverse());
      return point.y - y;
    };
    return (
      <g key={row} role="button" tabIndex={0} aria-label={"Arrastrar fila " + row + " para intercambiar filas"}
        style={{ cursor: active ? "grabbing" : "grab", touchAction: "none" }}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); exchange(row, row % order + 1); }
          if (e.key === "ArrowUp" && row > 1) { e.preventDefault(); exchange(row, row - 1); }
          if (e.key === "ArrowDown" && row < order) { e.preventDefault(); exchange(row, row + 1); }
        }}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          setDrag({ row, dy: 0 });
        }}
        onPointerMove={(e) => {
          if (active) setDrag({ row, dy: clamp(offset(e), 0, center(1) - y, center(order) - y) });
        }}
        onPointerCancel={() => setDrag(null)}
        onPointerUp={(e) => {
          const dest = Math.round(row + offset(e) / height);
          setDrag(null);
          if (active && dest >= 1 && dest <= order && dest !== row) exchange(row, dest);
        }}>
        <rect x={7} y={y - height / 2 + 2} width={57} height={height - 4} rx={8} fill={hovering ? "#e7f6ec" : "#f4f3fc"}
          stroke={hovering ? C.tangent : "#ccc5e4"} strokeDasharray={active ? "3 3" : undefined} />
        {!active && <>
          {[0, 1, 2].map((n) => <path key={n} d={`M15 ${y - 5 + n * 5}h9`} stroke={C.muted} strokeWidth={1.6} />)}
          <T x={43} y={y + 6} size={16} bold color={C.point}>{gaussRow(row)}</T>
        </>}
      </g>
    );
  }).concat(drag ? [(
    <g key="drag" pointerEvents="none" transform={`translate(0 ${center(drag.row) + drag.dy})`}>
      <rect x={7} y={2 - height / 2} width={57} height={height - 4} rx={8} fill={C.point} />
      <T x={35} y={6} size={16} bold color="#fff">{gaussRow(drag.row)}</T>
    </g>
  )] : []);
}

function RowCalculator({ order, ids, change, rank = false }: {
  order: GaussOrder; ids: string[]; change: (ids: string[]) => void; rank?: boolean;
}) {
  const [row, selectRow] = useState(1);
  const [source, selectSource] = useState(2);
  const other = source;
  const nextRow = () => {
    const next = row % order + 1;
    if (next === other) selectSource(row);
    selectRow(next);
  };
  const [signIndex, setSign] = useState(0);
  const [input, setInput] = useState("1");
  const sign = GAUSS_SIGNS[signIndex]!;
  const combine = sign === "+" || sign === "−";
  const calculate = (steps: string[]) => rank ? rankMatrix(steps) : gaussMatrix(steps, order);
  const matrix = calculate(ids);
  const columns = matrix[0]!.length;
  const complete = !rank && checkGaussJordan(ids, order).ok;
  const editing = !complete && ids.length < gaussLimit(order);

  const value = /^[-−+]?\d+$/.test(input) ? Number(input.replace("−", "-")) : NaN;
  const operation = gaussOperation(row, sign, value, other);
  const preview = operation && calculate([...ids, operation.id])[row - 1];
  const apply = () => { if (operation) change([...ids, operation.id]); };
  const heading = complete ? "¡Has convertido la matriz de la izquierda en la identidad!"
    : !editing ? "Borra un paso del historial para seguir."
    : "Arrastra una fila sobre otra para intercambiarlas";
  const name = gaussRow(row);
  return (
    <Svg label={rank ? "Reto: rango por escalonamiento" : "Reto: inversa por Gauss-Jordan"} group>
      <T x={240} y={20} size={15} bold color={complete ? C.tangent : C.muted}>{heading}</T>
      <g aria-label="Matriz actual">
        <Mat x={80} y={39} rows={order} cols={columns} cw={368 / columns} ch={88 / order}
          cell={(i, j) => matrix[i - 1]![j - 1]!}
          lit={(i) => editing && row === i}
          cellColor={(i, j) => complete ? j <= order ? BLUE : C.tangent : row === i ? C.point : combine && i === other ? BLUE : undefined}
        />
        {!rank && <line x1={264} x2={264} y1={39} y2={127} stroke={C.muted} strokeWidth={1.5} />}
      </g>
      {editing && <GaussHandles order={order} swap={(id) => change([...ids, id])} />}
      {editing && (
        <g aria-label="Calculadora de filas">
          <T x={60} y={157} color={C.muted} size={13}>Fila</T>
          <T x={200} y={157} color={C.muted} size={13}>Operación</T>
          <T x={283} y={157} color={C.muted} size={13}>{combine ? "Veces" : sign === "÷" ? "Divisor" : "Factor"}</T>
          <Tap label="Cambiar fila" pressed={false} onTap={nextRow}>
            <rect x={28} y={166} width={64} height={38} rx={8} fill={C.point} />
            <T x={60} y={192} size={19} color="#fff" bold>{name}</T>
          </Tap>
          <T x={115} y={192} size={19}>→</T>
          <T x={150} y={192} color={C.point} size={18} bold>{name}</T>
          <Tap label="Cambiar operación" pressed={false} onTap={() => setSign((signIndex + 1) % GAUSS_SIGNS.length)}>
            <rect x={176} y={166} width={48} height={38} rx={8} fill={C.point} />
            <T x={200} y={192} size={21} color="#fff" bold>{sign}</T>
          </Tap>
          <foreignObject x={239} y={165} width={88} height={40}>
            <input className="nb-inverse-entry" aria-label="Número de la operación" aria-invalid={!operation}
              style={{ fontSize: 18 }} value={input} onChange={(e) => setInput(e.target.value)}
              onFocus={(e) => e.target.select()} onKeyDown={(e) => {
                e.stopPropagation();
                if (e.key === "Enter") apply();
              }} />
          </foreignObject>
          {combine && (
            <Tap label="Cambiar segunda fila de la operación" pressed={false}
              onTap={() => {
                if (order === 2) nextRow();
                else selectSource(6 - row - other);
              }}>
              <T x={357} y={157} color={C.muted} size={13}>Usar</T>
              <rect x={334} y={166} width={48} height={38} rx={8} fill={BLUE} />
              <T x={358} y={192} color="#fff" size={18} bold>{gaussRow(other)}</T>
            </Tap>
          )}
          <g role="button" aria-label="Aplicar operación" aria-disabled={!operation} tabIndex={operation ? 0 : -1}
            style={{ cursor: operation ? "pointer" : "default" }} onClick={apply}
            onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); apply(); } }}>
            <rect x={392} y={166} width={64} height={38} rx={8} fill={operation ? C.tangent : C.muted} />
            <T x={424} y={192} size={22} bold color="#fff">=</T>
          </g>
          {preview && operation ? (
            <g aria-label="Vista previa de la fila" aria-live="polite">
              <T x={240} y={234} color={C.point} bold size={16}>{operation.label}</T>
              {preview.map((result, j) => {
                const b = matrix[other - 1]![j]!;
                const k = operation.factor;
                const term = combine ? (Math.abs(k) === 1 ? "" : Math.abs(k) + " · ") + (b.startsWith("−") ? "(" + b + ")" : b)
                  : k < 0 ? "(" + es(k) + ")" : es(k);
                const expression = matrix[row - 1]![j]! + " " + (combine ? k < 0 ? "−" : "+" : sign) + " " + term;
                return (
                  <g key={j} transform={`translate(${(j + 0.5) * 480 / columns} 0)`}>
                    <T x={0} y={265} size={Math.min(14, 700 / columns / expression.length)}>{expression}</T>
                    <T x={0} y={298} bold size={Math.min(18, 700 / columns / (result.length + 2))} color={(rank ? result === "0" : j < order && result === String(Number(row === j + 1))) ? C.tangent : C.point}>= {result}</T>
                  </g>
                );
              })}
              {!rank && <line x1={240} x2={240} y1={244} y2={309} stroke={C.muted} strokeWidth={1.4} />}
            </g>
          ) : <T x={240} y={258} size={16} color={RED}>{sign === "÷" && value === 0 ? "No se puede dividir entre cero." : "Escribe un entero distinto de cero."}</T>}
        </g>
      )}
      {complete && (
        <>
          <T x={172} y={168} size={18} bold color={BLUE}>I</T>
          <T x={356} y={168} size={18} bold color={C.tangent}>A<tspan dx={4} dy={-10} fontSize={12}>−1</tspan></T>
          <T x={240} y={219} size={17}>Las columnas verdes forman la inversa.</T>
        </>
      )}
    </Svg>
  );
}

type S09 = { ids: string[]; checked: boolean };
function gaussConfig(order: GaussOrder) {
  return {
    id: order === 3 ? "n2b-09:3x3" : "n2b-09",
    initial: { ids: [], checked: false } as S09,
    validate: (raw: unknown): S09 => {
      const saved = raw as Partial<S09> | null;
      const ids = Array.isArray(saved?.ids) ? saved.ids.filter((id) => typeof id === "string" && readGaussOp(id, order)) : [];
      return { ids: ids.slice(0, gaussLimit(order)), checked: saved?.checked === true };
    },
    check: (s: S09) => checkGaussJordan(s.ids, order),
    reto: {
      eyebrow: "Reto de Gauss-Jordan · " + order + " × " + order,
      title: order === 3 ? "invierte una matriz de 3 × 3" : "construye la identidad",
      say: "Elige la fila que quieres cambiar y observa las cuentas antes de aplicar la operación.",
      hint: order === 3 ? "Usa la primera fila para anular el 2 de la segunda y el 1 de la tercera." : "Empieza por el 1 de abajo a la izquierda. ¿Qué puedes restarle para convertirlo en 0?",
      lead: order === 3 ? (
        <>
          Consigue <strong>tres unos en la diagonal</strong> y ceros fuera de ella en el bloque izquierdo.
          <br /><br />
          Pulsa la casilla morada para elegir qué fila cambia y la azul para elegir qué fila sumas o restas. Ajusta el signo y el número y pulsa <strong>=</strong>.
        </>
      ) : (
        <>
          A la izquierda de la barra deben quedar <strong>(1, 0)</strong> arriba y <strong>(0, 1)</strong> abajo.
          <br /><br />
          Pulsa la fila y el signo para cambiarlos. Escribe el número y pulsa <strong>=</strong>. Para dividir una fila, elige <strong>÷</strong>.
        </>
      ),
      controls: (s: S09, set: (f: (s: S09) => S09) => void) => <GaussHistory ids={s.ids} truncate={(i) => set((q) => ({ ...q, ids: q.ids.slice(0, i) }))} />,
      draw: (s: S09, set: (f: (s: S09) => S09) => void) => (
        <RowCalculator key={order + ":" + s.ids.join(",")} order={order} ids={s.ids} change={(ids) => set((q) => ({ ...q, ids }))} />
      ),
    },
  };
}

export function M09GaussJordan() {
  const extra = useFnChallenge<S09>(gaussConfig(3));
  return (
    <FnLesson<S09>
      {...gaussConfig(2)}
      extra={extra}
      level={LEVEL}
      title="Inversa por Gauss-Jordan"
      theory={[
        {
          eyebrow: "Método",
          title: "Convertir A en la identidad",
          say: "Se escribe [A | I] y se hacen operaciones por filas hasta que a la izquierda quede I. Lo que queda a la derecha es A⁻¹.",
          doubt: ["¿Qué operaciones valen?", "Intercambiar filas, multiplicar una fila por un número no nulo y sumarle a una fila un múltiplo de otra."],
          beats: 6,
          text: [
            <div key="method">
              <p>En <strong>Gauss-Jordan</strong> colocamos la matriz A junto a la identidad I. Cada operación afecta a la fila entera, a ambos lados de la barra.</p>
              <p>Cuando a la izquierda quede I, a la derecha tendremos la inversa de A.</p>
              <Formula tex="[A\mid I]\longrightarrow[I\mid A^{-1}]" />
              <p><strong>Primer objetivo.</strong> Convertir el 3 en un cero sin cambiar la primera fila.</p>
            </div>,
          ],
          draw: (beat) => <GaussExample step={0} phase={startPhases[beat]!} />,
        },
        {
          eyebrow: "Ejemplo",
          title: "Completar la identidad",
          say: "Sumamos la segunda fila a la primera para anular el 2. Después dividimos la segunda entre −2 para obtener un 1.",
          doubt: ["¿Y si un pivote es 0?", "Se intercambia con una fila de debajo que no lo tenga."],
          beats: 8,
          text: [
            <div key="finish">
              <p>La primera columna ya coincide con la de la identidad. En la segunda necesitamos un <strong>0 arriba</strong> y un <strong>1 abajo</strong>.</p>
              <p>Como la segunda fila empieza por 0, podemos sumarla a la primera sin alterar el 1 de la primera columna.</p>
            </div>,
          ],
          draw: (beat) => beat < 4
            ? <GaussExample step={1} phase={finishPhases[beat]!} />
            : <GaussExample step={2} phase={finishPhases[beat - 4]!} />,
        },
        {
          eyebrow: "3 × 3",
          title: "El mismo método con una 3 × 3",
          say: "Usamos cada pivote para hacer ceros en su columna. Al obtener la identidad a la izquierda, leemos la inversa a la derecha.",
          doubt: ["¿Cómo sé que no tiene inversa?", "Si aparece una fila de ceros a la izquierda, A es singular."],
          beats: gauss3.length * 2 + 2,
          text: [
            <div key="method">
              <p>En una matriz de orden 3 buscamos <strong>tres unos en la diagonal</strong>. Cada uno debe ser el único valor distinto de cero de su columna en el bloque izquierdo.</p>
              <p>En cada operación, la fila <strong>morada</strong> es la que cambia. Cuando usamos otra fila para hacer un cero, la marcamos en azul.</p>
              <p>La barra separa las matrices, pero la operación se aplica a las <strong>seis casillas</strong> de la fila.</p>
              <Formula tex="[A\mid I]\longrightarrow[I\mid A^{-1}]" />
            </div>,
          ],
          draw: (beat) => <GaussThree beat={beat} />,
        },
      ]}
    />
  );
}

/* ── n2b-10 · Ecuaciones matriciales ── */
// Desplazamos el exponente y recuperamos la altura en un espacio de ancho cero.
// Así el siguiente símbolo queda en su sitio incluso sin soporte de baseline-shift.
function InverseA({ color, base = "A" }: { color?: string; base?: string }) {
  return (
    <tspan fill={color}>{base}<tspan dx="0.32em" dy="-0.85em" fontSize="65%">−1</tspan><tspan dy="0.85em" fontSize="65%">{"\u200B"}</tspan></tspan>
  );
}

function IsolateX({ beat }: { beat: number }) {
  const right = beat >= 4;
  const phase = beat % 4;
  const side = right ? "derecha" : "izquierda";
  const inverse = <InverseA color={C.tangent} />;
  const a = <tspan fill={BLUE}>A</tspan>;
  const x = <tspan fill={C.point}>X</tspan>;
  const identity = <tspan fill={C.tangent}>I</tspan>;
  const product = right ? <>B · {inverse}</> : <>{inverse} · B</>;
  const start = right ? <>{x} · {a}</> : <>{a} · {x}</>;
  const pair = right ? <>{a} · {inverse}</> : <>{inverse} · {a}</>;
  const heading = [
    "A está a la " + side + " de X",
    "Multiplicamos ambos miembros por la " + side,
    "A y su inversa juntas forman la identidad",
    "La identidad deja X igual",
  ][phase]!;
  const note = [
    "Para aislar X, la inversa debe quedar junto a A.",
    "Fíjate en qué lado de B hemos colocado la inversa.",
    "Agrupamos los dos factores sin cambiar su orden.",
    right ? "La inversa queda a la derecha de B." : "La inversa queda a la izquierda de B.",
  ][phase]!;
  if (beat === 8) {
    return (
      <Svg label="El orden de los factores al despejar X">
        <T x={240} y={31} size={19} bold>¿A qué lado de B va la inversa?</T>
        {[false, true].map((after, i) => (
          <g key={i} transform={`translate(0 ${i * 110})`}>
            <T x={240} y={78} color={BLUE} size={16} bold>{after ? "A está a la derecha de X" : "A está a la izquierda de X"}</T>
            <T x={122} y={123} size={23} bold>{after ? <>{x} · {a}</> : <>{a} · {x}</>} = B</T>
            <T x={231} y={123} size={22} color={C.muted}>→</T>
            <T x={349} y={123} size={23} bold>{x} = {after ? <>B · {inverse}</> : <>{inverse} · B</>}</T>
          </g>
        ))}
        <T x={240} y={293} size={16}>Cambiar el orden de las matrices puede cambiar el producto.</T>
      </Svg>
    );
  }
  return (
    <Svg label={heading}>
      <T x={240} y={25} size={18} bold>{heading}</T>
      <T x={240} y={71} size={24} bold>{start} = B</T>
      {phase === 0 && (
        <>
          <T x={240} y={134} size={16} color={C.muted}>La pareja que buscamos</T>
          <rect x={149} y={153} width={182} height={59} rx={10} stroke={C.tangent} fill="#eef9f3" />
          <T x={240} y={191} size={24} bold>{pair} = {identity}</T>
          <T x={240} y={253} size={16}>I es la matriz identidad.</T>
        </>
      )}
      {phase >= 1 && (
        <>
          <T x={225} y={126} anchor="end" size={22} bold>
            {right ? <>{x} · {pair}</> : <>{pair} · {x}</>}
          </T>
          <T x={240} y={126} size={22} bold>=</T>
          <T x={256} y={126} anchor="start" size={22} bold>{product}</T>
        </>
      )}
      {phase >= 2 && (
        <>
          <g transform={`translate(${right ? 193 : 160} 138)`} stroke={C.tangent} strokeWidth={1.6} fill="none" strokeLinecap="round">
            <path d="M-34 0 v5 h68 v-5 M0 5 Q0 16 15 16 H22 Q29 16 29 24 v6 m-5 -5 5 5 5 -5" />
          </g>
          <T x={225} y={194} anchor="end" size={22} bold>{right ? <>{x} · {identity}</> : <>{identity} · {x}</>}</T>
          <T x={240} y={194} size={22} bold>=</T>
          <T x={256} y={194} anchor="start" size={22} bold>{product}</T>
        </>
      )}
      {phase === 3 && (
        <>
          <rect x={134} y={217} width={212} height={53} rx={10} stroke={C.tangent} fill="#eef9f3" />
          <T x={240} y={252} size={23} bold>{x} = {product}</T>
        </>
      )}
      <T x={240} y={303} size={16} color={C.ink}>{note}</T>
    </Svg>
  );
}

function EquationExample({ beat, A, Ainv, B }: { beat: number; A: M2; Ainv: M2; B: M2 }) {
  const X = mul2(Ainv, B);
  const inverse = <InverseA color={C.tangent} />;
  if (beat < 2) {
    return (
      <Svg label="Despejamos X en AX = B">
        <T x={240} y={28} size={19} bold>¿Qué matriz X cumple A · X = B?</T>
        <T x={80} y={72} color={BLUE} bold size={18}>A</T>
        <T x={240} y={72} color={C.point} bold size={18}>X</T>
        <T x={400} y={72} color={C.secant} bold size={18}>B</T>
        <Mat x={28} y={88} rows={2} cols={2} cw={52} cell={m2cell(A)} cellColor={() => BLUE} />
        <T x={160} y={135} size={24} bold>·</T>
        <Mat x={188} y={88} rows={2} cols={2} cw={52} cell={() => "?"} cellColor={() => C.point} />
        <T x={320} y={135} size={20} bold>=</T>
        <Mat x={348} y={88} rows={2} cols={2} cw={52} cell={m2cell(B)} cellColor={() => C.secant} />
        {beat === 0 ? (
          <>
            <T x={240} y={225} size={18}>A está a la izquierda de X.</T>
            <T x={240} y={265} size={16}>Multiplicamos por la inversa desde ese mismo lado.</T>
          </>
        ) : (
          <>
            <T x={240} y={215} size={20} bold>{inverse} · A · X = {inverse} · B</T>
            <T x={240} y={254} size={16}>Como {inverse} · A = I, queda</T>
            <T x={240} y={299} size={22} bold><tspan fill={C.point}>X</tspan> = {inverse} · B</T>
          </>
        )}
      </Svg>
    );
  }

  if (beat <= 4) {
    const done = beat === 4;
    const left = done ? I2 : A;
    const right = done ? Ainv : I2;
    const title = ["Colocamos la identidad junto a A", "Queremos un cero encima del segundo 1", "La derecha ya es la inversa de A"][beat - 2]!;
    return (
      <Svg label={title}>
        <T x={240} y={26} size={18} bold>{title}</T>
        <T x={160} y={65} color={BLUE} size={18} bold>{done ? "I" : "A"}</T>
        <T x={320} y={65} color={C.tangent} size={18} bold>{done ? inverse : "I"}</T>
        <Mat x={80} y={80} rows={2} cols={4} cw={80} ch={39}
          cell={(i, j) => j <= 2 ? m2cell(left)(i, j) : m2cell(right)(i, j - 2)}
          lit={(i, j) => beat >= 3 && j === 2 && (!done || i === 1)}
          cellColor={(i, j) => beat === 3 ? i === 1 ? C.point : BLUE : j <= 2 ? BLUE : C.tangent} />
        <line x1={240} x2={240} y1={80} y2={158} stroke={C.muted} strokeWidth={1.5} />
        {beat === 2 ? (
          <>
            <T x={240} y={216} size={17}>A la izquierda solo sobra el 1 de arriba a la derecha.</T>
            <T x={240} y={259} size={17}>La segunda fila ya empieza por 0 y 1.</T>
          </>
        ) : (
          <>
            <T x={240} y={198} size={19} bold color={C.point}>F₁ → F₁ − F₂</T>
            {["1 − 0", "1 − 1", "1 − 0", "0 − 1"].map((calc, j) => (
              <g key={j}>
                <T x={120 + 80 * j} y={232} size={16}>{calc}</T>
                <T x={120 + 80 * j} y={260} bold size={17} color={j < 2 ? BLUE : C.tangent}>= {j < 2 ? I2[0][j] : es(Ainv[0][j - 2]!)}</T>
              </g>
            ))}
            <line x1={240} x2={240} y1={214} y2={266} stroke={C.muted} />
            <T x={240} y={300} size={16}>{done ? "Ahora multiplicamos la matriz verde por B." : "Restamos en las cuatro casillas. La segunda fila se conserva."}</T>
          </>
        )}
      </Svg>
    );
  }

  const check = beat >= 9;
  const final = beat === 11;
  const first = check ? A : Ainv;
  const second = check ? X : B;
  const result = check ? mul2(A, X) : X;
  const row = check ? beat - 9 : Math.floor((beat - 5) / 2);
  const col = (beat - 5) % 2;
  const rowColor = check ? BLUE : C.tangent;
  const colColor = check ? C.point : C.secant;
  const title = final ? "Recuperamos B. La solución es correcta."
    : check ? "Comprobamos la fila " + (row + 1) + " de A · X"
    : "Fila " + (row + 1) + " de la inversa por columna " + (col + 1) + " de B";
  const factor = (n: number) => n < 0 ? "(" + es(n) + ")" : es(n);
  return (
    <Svg label={title}>
      <T x={240} y={27} size={18} bold>{title}</T>
      <T x={80} y={69} size={19} bold color={rowColor}>{check ? "A" : inverse}</T>
      <T x={240} y={69} size={19} bold color={colColor}>{check ? "X" : "B"}</T>
      <T x={400} y={69} size={19} bold color={check ? C.tangent : C.point}>{check ? "B" : "X"}</T>
      <Mat x={28} y={86} rows={2} cols={2} cw={52} cell={m2cell(first)}
        lit={(i) => i === row + 1} color={rowColor} />
      <T x={160} y={132} size={24} bold>·</T>
      <Mat x={188} y={86} rows={2} cols={2} cw={52} cell={m2cell(second)}
        lit={(_, j) => !final && (check || j === col + 1)} color={colColor} />
      <T x={320} y={132} size={20} bold>=</T>
      <g aria-label={check ? "Producto de comprobación" : "Casillas de X"}>
        <Mat x={348} y={86} rows={2} cols={2} cw={52}
          cell={(i, j) => i - 1 < row || (i - 1 === row && (check || j - 1 <= col)) ? m2cell(result)(i, j) : "?"}
          lit={(i, j) => final || (i === row + 1 && (check || j === col + 1))} color={check ? C.tangent : C.point} />
      </g>
      {final ? (
        <>
          <T x={159} y={249} size={22} color={C.point} bold>X =</T>
          <Mat x={197} y={204} rows={2} cols={2} cw={52} cell={m2cell(X)} cellColor={() => C.point} />
        </>
      ) : (
        <>
          <T x={240} y={201} size={16}>{check ? "Calculamos las dos entradas de esta fila." : "Multiplicamos por parejas y sumamos los productos."}</T>
          {(check ? [0, 1] : [col]).map((j, k) => (
            <T key={j} x={240} y={242 + k * 42} size={20} bold>
              <tspan fill={rowColor}>{es(first[row]![0])}</tspan> · <tspan fill={colColor}>{factor(second[0][j]!)}</tspan>
              {" + "}<tspan fill={rowColor}>{factor(first[row]![1])}</tspan> · <tspan fill={colColor}>{factor(second[1][j]!)}</tspan>
              {" = "}<tspan fill={check ? C.tangent : C.point}>{es(result[row]![j]!)}</tspan>
            </T>
          ))}
          {!check && <T x={240} y={289} size={16} color={C.point}>Escribimos {es(X[row]![col]!)} en la fila {row + 1}, columna {col + 1} de X.</T>}
        </>
      )}
    </Svg>
  );
}

const factorSteps = [
  "Localizamos las dos X",
  "Escribimos la segunda X como I · X",
  "Las dos X están a la derecha",
  "Sacamos X como factor común",
  "Multiplicamos a la izquierda por la inversa de la suma",
  "La suma y su inversa dan la identidad",
  "Como I · X = X, ya tenemos la solución",
];

function FactorCommon({ beat }: { beat: number }) {
  const x = <tspan fill={C.point}>X</tspan>;
  const a = <tspan fill={BLUE}>A</tspan>;
  const i = <tspan fill={C.secant}>I</tspan>;
  const sum = <>({a} + {i})</>;
  const inverse = <InverseA base="(A + I)" color={C.tangent} />;
  const heading = factorSteps[beat]!;
  return (
    <Svg label={heading}>
      <T x={240} y={26} size={17} bold>{heading}</T>
      {beat <= 3 ? (
        <>
          <T x={240} y={78} size={24} bold>{a} · {x} + {x} = B</T>
          {beat === 0 ? (
            <>
              <T x={240} y={143} size={18}>¿Qué multiplica a cada X por la izquierda?</T>
              <T x={133} y={204} size={24} bold>{a} · {x}</T>
              <T x={347} y={204} size={24} bold>? · {x}</T>
              <T x={240} y={267} size={16}>Buscamos una matriz que deje X igual.</T>
            </>
          ) : (
            <>
              <path d="M240 91 v19 m-5 -5 5 5 5 -5" fill="none" stroke={C.muted} strokeWidth={1.6} />
              <T x={240} y={147} size={23} bold>{a} · {x} + {i} · {x} = B</T>
              {beat === 1 && (
                <>
                  <T x={240} y={207} size={16}>La identidad hace el mismo papel que el 1 con los números.</T>
                  <T x={240} y={264} size={24} bold>{i} · {x} = {x}</T>
                </>
              )}
              {beat === 2 && (
                <>
                  <T x={133} y={209} color={BLUE} bold size={16}>Sumamos</T>
                  <T x={347} y={209} color={C.point} bold size={16}>Conservamos</T>
                  <T x={133} y={255} size={23} bold>{a} + {i}</T>
                  <T x={347} y={255} size={23} bold>{x}</T>
                  <T x={240} y={303} size={16}>La X debe seguir a la derecha de la suma.</T>
                </>
              )}
              {beat === 3 && (
                <>
                  <path d="M240 163 v20 m-5 -5 5 5 5 -5" fill="none" stroke={C.point} strokeWidth={1.6} />
                  <rect x={116} y={195} width={248} height={52} fill="#f6f1fc" stroke={C.point} rx={10} />
                  <T x={240} y={230} size={23} bold>{sum} · {x} = B</T>
                  <T x={240} y={291} size={16}>Si distribuyes X, recuperas los dos términos de arriba.</T>
                </>
              )}
            </>
          )}
        </>
      ) : (
        <>
          <T x={240} y={73} size={22} bold>{sum} · {x} = B</T>
          <T x={240} y={137} size={19} bold>{inverse} · {sum} · {x} = {inverse} · B</T>
          {beat === 4 ? (
            <>
              <T x={240} y={202} size={17}>Necesitamos que la matriz {a} + {i} tenga inversa.</T>
              <T x={240} y={256} size={20} bold>{inverse} · {sum} = {i}</T>
            </>
          ) : (
            <>
              <T x={240} y={200} size={20} bold>{i} · {x} = {inverse} · B</T>
              {beat === 5 ? (
                <T x={240} y={263} size={17}>Solo queda quitar la identidad que multiplica a X.</T>
              ) : (
                <>
                  <rect x={113} y={232} width={254} height={59} rx={10} fill="#eef9f3" stroke={C.tangent} />
                  <T x={240} y={270} size={23} bold>{x} = {inverse} · B</T>
                </>
              )}
            </>
          )}
        </>
      )}
    </Svg>
  );
}

function EquationChallenge({ A, B, Ainv, side, choose }: {
  A: M2; B: M2; Ainv: M2; side: string; choose: (side: string) => void;
}) {
  const [[r, c], select] = useState<[number, number]>([1, 1]);
  const x = <tspan fill={C.point}>X</tspan>;
  const a = <tspan fill={BLUE}>A</tspan>;
  const b = <tspan fill={C.secant}>B</tspan>;
  const inverse = <InverseA color={C.tangent} />;
  const result = mul2(B, Ainv);
  const factor = (n: number) => n < 0 ? "(" + es(n) + ")" : es(n);
  return (
    <Svg label="Reto: ecuación matricial" group>
      <T x={240} y={23} size={16} bold>¿Dónde colocas la inversa?</T>
      <T x={240} y={68} size={21} bold>{x} · {a} = {b}</T>
      {["izquierda", "derecha"].map((position, index) => {
        const selected = position === side;
        return (
          <Tap key={position} label={"Multiplicar por A⁻¹ por la " + position} pressed={selected} onTap={() => choose(position)}>
            <rect x={10 + 342 * index} y={39} width={118} height={42} rx={9}
              stroke={C.tangent} strokeWidth={1.6} strokeDasharray={selected ? undefined : "5 3"} fill={selected ? "#dcf4e6" : "#fff"} />
            <T x={69 + 342 * index} y={66} bold size={16}>{index ? <>{x} · {a} · {inverse}</> : <>{inverse} · {x} · {a}</>}</T>
          </Tap>
        );
      })}
      {!side ? (
        <>
          <T x={240} y={131} size={16}>La inversa se coloca en el mismo lado de ambos miembros.</T>
          <T x={136} y={178} bold size={18} color={BLUE}>A</T>
          <T x={344} y={178} bold size={18} color={C.secant}>B</T>
          <Mat x={88} y={195} rows={2} cols={2} cell={m2cell(A)} cellColor={() => BLUE} />
          <Mat x={296} y={195} rows={2} cols={2} cell={m2cell(B)} cellColor={() => C.secant} />
        </>
      ) : side === "izquierda" ? (
        <>
          <T x={240} y={143} size={22} bold>{inverse} · {x} · {a} = {inverse} · {b}</T>
          <T x={240} y={203} size={18} color={RED} bold>X separa a la inversa de A.</T>
          <T x={240} y={244} size={16}>No podemos mover X para juntar las dos matrices.</T>
          <T x={240} y={285} size={16}>Prueba a colocar la inversa al otro lado.</T>
        </>
      ) : (
        <>
          <T x={240} y={112} size={18} bold>{x} · {a} · {inverse} = {b} · {inverse}</T>
          <T x={240} y={144} size={16}>Como {a} · {inverse} = I, queda {x} = {b} · {inverse}</T>
          <T x={80} y={172} size={16} bold>{b}</T>
          <T x={240} y={172} size={16} bold>{inverse}</T>
          <T x={400} y={172} size={16} bold>{x}</T>
          <Mat x={32} y={180} rows={2} cols={2} ch={30} cell={m2cell(B)} lit={(i) => i === r} color={C.secant} />
          <T x={160} y={217} size={21} bold>·</T>
          <Mat x={192} y={180} rows={2} cols={2} ch={30} cell={m2cell(Ainv)} lit={(_, j) => j === c} color={C.tangent} />
          <T x={320} y={217} size={19} bold>=</T>
          <Mat x={352} y={180} rows={2} cols={2} ch={30} cell={m2cell(result)} lit={(i, j) => i === r && j === c}
            name={(i, j) => "Calcular X, fila " + i + ", columna " + j} onTap={(i, j) => select([i, j])} />
          <T x={240} y={277} size={18} bold>
            {([0, 1] as const).map((k) => (
              <tspan key={k}>{k === 1 && " + "}<tspan fill={C.secant}>{B[r - 1]![k]}</tspan> · <tspan fill={C.tangent}>{factor(Ainv[k][c - 1]!)}</tspan></tspan>
            ))} = <tspan fill={C.point}>{es(result[r - 1]![c - 1]!)}</tspan>
          </T>
          <T x={240} y={308} size={14} color={C.muted}>Pulsa otra casilla de X para ver su cálculo.</T>
        </>
      )}
    </Svg>
  );
}

type S10 = { side: string; checked: boolean };
export function M10Ecuaciones() {
  const A: M2 = [
    [1, 1],
    [0, 1],
  ];
  const Ainv: M2 = [
    [1, -1],
    [0, 1],
  ];
  const B: M2 = [
    [2, 3],
    [1, 4],
  ];
  return (
    <FnLesson<S10>
      id="n2b-10"
      level={LEVEL}
      title="Ecuaciones matriciales"
      initial={{ side: "", checked: false }}
      validate={(raw) => {
        const v = (raw as Partial<S10>)?.side;
        return { side: v === "izquierda" || v === "derecha" ? v : "", checked: (raw as Partial<S10>)?.checked === true };
      }}
      check={(s) => checkDespeje(s.side)}
      theory={[
        {
          eyebrow: "Despejar",
          title: "Multiplicar por la inversa",
          say: "No se divide entre matrices: se multiplica por la inversa, y por el mismo lado en que está A junto a la incógnita.",
          doubt: ["¿Por qué importa el lado?", "Porque A⁻¹B y BA⁻¹ son, en general, distintas."],
          beats: 9,
          text: [
            <div key="inverse">
              <p>Queremos dejar <strong>X sola</strong>. Si A tiene inversa, podemos multiplicar los dos miembros de la ecuación por A<sup>−1</sup>.</p>
              <p>Primero localiza A. Si está a la izquierda de X, multiplica por la izquierda. Si está a la derecha, multiplica por la derecha.</p>
              <p>Así A y su inversa quedan juntas y su producto es la <strong>identidad</strong>.</p>
            </div>,
          ],
          draw: (beat) => <IsolateX beat={beat} />,
        },
        {
          eyebrow: "Ejemplo",
          title: "Un ejemplo completo",
          say: "Se calcula A⁻¹ por Gauss-Jordan y después se multiplica en el orden correcto.",
          doubt: ["¿Cómo compruebo?", "Sustituyendo: A · X tiene que dar B."],
          beats: 12,
          text: [
            <div key="example">
              <p>Buscamos la matriz <strong>X</strong> que cumple <strong>AX = B</strong>. Primero calculamos la inversa de A. Después la multiplicamos por B, en ese orden.</p>
              <p>Para hallar cada casilla de X, sigue la <strong>fila verde</strong> de la inversa y la <strong>columna naranja</strong> de B.</p>
              <p>Al final sustituimos X en la ecuación original. Si recuperamos B, el resultado es correcto.</p>
            </div>,
          ],
          draw: (beat) => <EquationExample beat={beat} A={A} Ainv={Ainv} B={B} />,
        },
        {
          eyebrow: "Agrupar",
          title: "Sacar factor común",
          say: "En ecuaciones como AX + X = B se saca X factor común: (A + I)X = B. Sin la I no tendría sentido A + 1.",
          doubt: ["¿Por qué I y no 1?", "Porque no se puede sumar un número a una matriz."],
          beats: factorSteps.length,
          text: [
            <div key="factor">
              <p>En <strong>AX + X = B</strong>, la incógnita aparece dos veces. Para despejarla, queremos escribir la suma como un único producto.</p>
              <p>La clave es la <strong>matriz identidad</strong>. Podemos escribir X como IX sin cambiar su valor.</p>
              <p>Fíjate en qué lado aparece X en cada término. Al sacar factor común debe mantenerse en ese lado.</p>
            </div>,
          ],
          draw: (beat) => <FactorCommon beat={beat} />,
        },
      ]}
      reto={{
        eyebrow: "Reto de ecuaciones matriciales",
        title: "despeja X en X · A = B",
        say: "Prueba a colocar la inversa antes o después de cada miembro y observa dónde queda X.",
        hint: "Busca el lado que deja juntas A y su inversa.",
        lead: (
          <>
            Elige dónde colocar <strong>A<sup>−1</sup></strong> para que X quede sola. Observa qué matrices quedan juntas al multiplicar los dos miembros de la ecuación.
            <br /><br />
            Cuando hayas despejado X, pulsa sus casillas para comprobar cómo se calcula cada valor.
          </>
        ),
        draw: (s, set) => (
          <EquationChallenge A={A} Ainv={Ainv} B={B} side={s.side} choose={(side) => set((q) => ({ ...q, side }))} />
        ),
      }}
    />
  );
}

/* ── n2b-11 · Rango de una matriz ── */
const rankExample = [[0, 1, -3], [-1, 0, -4], [-1, 1, -7]];
const rankColors = [BLUE, C.secant, C.point];

function RankGrid({ matrix, column, pivots, colors = rankColors }: {
  matrix: Rows; column?: number; pivots?: boolean; colors?: string[];
}) {
  const starts = matrix.map((row) => row.findIndex((v) => v !== 0));
  return (
    <g aria-label="Filas de la matriz">
      <Mat x={105} y={52} rows={3} cols={3} cw={90} ch={41}
        cell={(i, j) => es(matrix[i - 1]![j - 1]!)}
        cellColor={(i, j) => starts[i - 1] === -1 ? C.muted
          : pivots && starts[i - 1] === j - 1 ? C.tangent : colors[i - 1]}
        lit={(i, j) => pivots ? starts[i - 1] === j - 1 : j === column} />
      {starts.map((start, i) => (
        <g key={i}>
          <T x={71} y={79 + i * 41} size={17} bold color={start < 0 ? C.muted : colors[i]}>{gaussRow(i + 1)}</T>
          {start < 0 && <T x={420} y={79 + i * 41} color={C.muted}>Nula</T>}
          {pivots && start >= 0 && <T x={420} y={79 + i * 41} color={C.tangent} bold>Pivote</T>}
        </g>
      ))}
    </g>
  );
}

function RankSum({ beat }: { beat: number }) {
  const title = ["¿Necesitamos las tres filas?", "Probamos a sumar las dos primeras filas",
    "Sumamos la primera columna", "Repetimos en la segunda columna", "Sumamos los dos números negativos",
    "La suma coincide con la tercera fila", "Las dos primeras filas son independientes"][beat]!;
  return (
    <Svg label={title}>
      <T x={240} y={29} size={18} bold>{title}</T>
      <RankGrid matrix={rankExample} column={beat >= 2 && beat <= 4 ? beat - 1 : undefined} />
      {beat === 0 ? (
        <T x={240} y={240} size={17}>¿Podemos construir la fila morada con las otras dos?</T>
      ) : beat === 6 ? (
        <>
          <T x={240} y={218} size={16}>Ninguna es múltiplo de la otra.</T>
          <T x={240} y={249} size={16}>Multiplicar el 0 de la primera columna nunca da −1.</T>
          <T x={240} y={295} size={21} bold color={C.tangent}>Rango = 2</T>
        </>
      ) : (
        <>
          <T x={240} y={213} size={18} bold><tspan fill={BLUE}>F₁</tspan> + <tspan fill={C.secant}>F₂</tspan> = <tspan fill={C.point}>{beat >= 5 ? "F₃" : "?"}</tspan></T>
          {[0, 1, 2].map((j) => {
            const b = rankExample[1]![j]!;
            return (
              <g key={j} transform={`translate(${150 + j * 90} 0)`}>
                {beat >= j + 2 && <T x={0} y={249} size={15} bold><tspan fill={BLUE}>{es(rankExample[0]![j]!)}</tspan> + <tspan fill={C.secant}>{b < 0 ? "(" + es(b) + ")" : b}</tspan></T>}
                <T x={0} y={286} size={18} bold color={C.point}>{beat >= j + 2 ? "= " + es(rankExample[2]![j]!) : "?"}</T>
              </g>
            );
          })}
        </>
      )}
    </Svg>
  );
}

const rankStairs = [
  "El primer número es cero", "Intercambiamos las dos primeras filas",
  "Usamos el −1 para anular el valor de debajo", "Ahora las dos últimas filas coinciden",
  "Restamos dos filas iguales", "La última fila queda llena de ceros", "Contamos los pivotes de la escalera",
];
const rankMultiples = [
  "Comparamos cada fila con la primera", "La segunda es el doble de la primera",
  "Restamos el doble de la primera fila", "La segunda fila se anula",
  "La tercera es el triple de la primera", "También se anula la tercera fila", "Solo queda una fila no nula",
];
function RankReduction({ beat, multiples = false }: { beat: number; multiples?: boolean }) {
  const title = (multiples ? rankMultiples : rankStairs)[beat]!;
  const initial = multiples ? [[1, 1, 1], [2, 2, 2], [3, 3, 3]] : rankExample;
  const ops = multiples ? [addOp(2, 1, -2), addOp(3, 1, -3)] : [addOp(3, 1, -1), addOp(3, 2, -1)];
  let matrix = !multiples && beat > 0 ? swapOp(1, 2).apply(initial) : initial;
  if (beat >= 3) matrix = ops[0]!.apply(matrix);
  if (beat >= 5) matrix = ops[1]!.apply(matrix);
  const target = multiples && beat < 4 ? 1 : 2;
  const source = !multiples && beat >= 4 ? 1 : 0;
  const multiplier = multiples ? target + 1 : 1;
  const calculating = beat === 2 || beat === 4;
  const result = calculating ? ops[beat === 2 ? 0 : 1]!.apply(matrix) : matrix;
  const colors = [0, 1, 2].map((i) => i === target ? C.point : i === source ? BLUE : C.muted);
  return (
    <Svg label={title}>
      <T x={240} y={29} size={18} bold>{title}</T>
      <RankGrid matrix={matrix} pivots={beat === 6} colors={colors} />
      {calculating ? (
        <>
          <T x={240} y={213} size={18} bold color={C.point}>{ops[beat === 2 ? 0 : 1]!.label}</T>
          {matrix[target]!.map((n, j) => {
            const v = matrix[source]![j]!;
            return (
              <g key={j} transform={`translate(${150 + j * 90} 0)`}>
                <T x={0} y={251} size={15} bold><tspan fill={C.point}>{es(n)}</tspan> − <tspan fill={BLUE}>{multiplier > 1 ? multiplier + " · " : ""}{v < 0 ? "(" + es(v) + ")" : es(v)}</tspan></T>
                <T x={0} y={287} size={18} color={C.tangent} bold>= {es(result[target]![j]!)}</T>
              </g>
            );
          })}
        </>
      ) : (
        <>
          <T x={240} y={227} size={18} bold color={beat === 6 ? C.tangent : C.point}>
            {beat === 6 ? "Rango = " + (multiples ? 1 : 2)
              : (multiples ? ["F₁ = (1, 1, 1)", "F₂ = 2 · F₁", "", "F₂ = (0, 0, 0)", "", "F₃ = (0, 0, 0)"]
                : ["F₁ ↔ F₂", "Primer pivote = −1", "", "F₂ = F₃", "", "F₃ = (0, 0, 0)"])[beat]}
          </T>
          <T x={240} y={273} size={16}>
            {(multiples ? ["¿Por cuánto se ha multiplicado cada 1?", "Cada 2 se obtiene multiplicando 1 por 2.", "", "Aún queda el triple de la primera fila.", "", "Las filas nulas quedan abajo.", "Si todas las filas fueran nulas, el rango sería 0."]
              : ["Subimos la segunda fila para empezar por un −1.", "Buscamos un cero en la primera casilla de F₃.", "", "Basta restar la segunda fila a la tercera.", "", "Ya podemos contar las filas no nulas.", "El segundo pivote queda a la derecha del primero."])[beat]}
          </T>
        </>
      )}
    </Svg>
  );
}


type S11 = { ids: string[]; selected: string[]; checked: boolean };

function MarkPivots({ matrix, pivots, state, mark }: {
  matrix: string[][]; pivots: string[]; state: S11; mark: (key: string) => void;
}) {
  const { checked, selected } = state;
  const solved = checked && checkRango(state.ids, selected).ok;
  const empty = matrix.map((row) => row.every((v) => v === "0"));
  return (
    <Svg label="Reto: marcar los pivotes" group>
      <T x={240} y={31} size={19} bold>{solved ? "Cada pivote cuenta una vez" : "Matriz escalonada. Marca los pivotes."}</T>
      <T x={240} y={63} size={15}>{solved ? "Las filas nulas quedan fuera del recuento." : "Pulsa el primer número distinto de cero de cada fila no nula."}</T>
      <Mat x={105} y={86} rows={3} cols={3} cw={90} ch={47}
        cell={(i, j) => matrix[i - 1]![j - 1]!}
        name={(i, j) => `Pivote en fila ${i}, columna ${j}`}
        onTap={(i, j) => mark(`${i}${j}`)}
        lit={(i, j) => selected.includes(`${i}${j}`)}
        cellColor={(i, j) => {
          const key = `${i}${j}`;
          if (selected.includes(key)) return !checked ? C.point : pivots.includes(key) ? C.tangent : RED;
          return empty[i - 1] ? C.muted : undefined;
        }} />
      {empty.map((zero, i) => (
        <g key={i}>
          <T x={70} y={115 + i * 47} bold size={16} color={zero ? C.muted : BLUE}>{gaussRow(i + 1)}</T>
          {zero && <T x={421} y={115 + i * 47} color={C.muted}>Nula</T>}
          {solved && !zero && <T x={421} y={115 + i * 47} color={C.tangent} bold>Pivote</T>}
        </g>
      ))}
      <T x={240} y={268} size={19} bold color={solved ? C.tangent : C.point}>
        {solved ? "Rango = " + pivots.length : "Casillas marcadas: " + selected.length}
      </T>
      {!solved && <T x={240} y={302} size={15}>Vuelve a pulsar para desmarcar. Al terminar, pulsa Comprobar.</T>}
    </Svg>
  );
}

export function M11Rango() {
  return (
    <FnLesson<S11>
      id="n2b-11"
      level={LEVEL}
      title="Rango de una matriz"
      initial={{ ids: [], selected: [], checked: false }}
      validate={(raw) => {
        const saved = raw as Partial<S11> | null;
        const ids = Array.isArray(saved?.ids) ? saved.ids.filter((id) => isStr(id) && readGaussOp(id, 3)).slice(0, gaussLimit(3)) : [];
        const selected = pick(saved?.selected, isStr).filter((key) => /^[123][123]$/.test(key));
        return { ids, selected, checked: saved?.checked === true && Array.isArray(saved.selected) };
      }}
      check={(s) => checkRango(s.ids, s.selected)}
      theory={[
        {
          eyebrow: "Rango",
          title: "Cuántas filas aportan información",
          say: "El rango es el máximo número de filas linealmente independientes: las que no se obtienen a partir de las demás.",
          doubt: ["¿Y por columnas?", "Sale lo mismo: el rango por filas y por columnas coinciden."],
          beats: 7,
          text: [
            <div key="guide">
              <p>El <strong>rango</strong> es el mayor número de filas linealmente independientes que podemos elegir.</p>
              <p>Si podemos construir una fila sumando múltiplos de las otras, podemos prescindir de ella. Sigue las cuentas por columnas.</p>
            </div>,
          ],
          draw: (beat) => <RankSum beat={beat} />,
        },
        {
          eyebrow: "Escalonar",
          title: "Calcular el rango escalonando",
          say: "Con operaciones por filas se hacen ceros hasta obtener una matriz escalonada. El rango es el número de filas no nulas.",
          doubt: ["¿Las operaciones cambian el rango?", "No: las operaciones elementales lo conservan."],
          beats: rankStairs.length,
          text: [
            <div key="guide">
              <p>El primer número distinto de cero de cada fila no nula es su <strong>pivote</strong>. Las operaciones elementales conservan el rango.</p>
              <p>Al escalonar, cada pivote queda más a la derecha que el anterior y las filas nulas quedan abajo. Entonces contamos los pivotes.</p>
              <p>El rango nunca supera el número de filas ni el de columnas.</p>
            </div>,
          ],
          draw: (beat) => <RankReduction beat={beat} />,
        },
        {
          eyebrow: "Proporcionales",
          title: "Filas proporcionales",
          say: "Si todas las filas son múltiplos de una fila no nula, el rango es 1.",
          doubt: ["¿Y una fila de ceros?", "Nunca aporta: no cuenta para el rango."],
          beats: rankMultiples.length,
          text: [
            <div key="guide">
              <p>Dos filas son <strong>proporcionales</strong> cuando una se obtiene multiplicando la otra por un número distinto de cero.</p>
              <p>Vamos a restar a cada fila el múltiplo de la primera que le corresponde. Observa cuántas filas quedan sin anular.</p>
            </div>,
          ],
          draw: (beat) => <RankReduction multiples beat={beat} />,
        },
      ]}
      reto={{
        eyebrow: "Reto de rango",
        title: "escalonar y contar",
        say: "Escalona la matriz con la calculadora. Después marca los pivotes para determinar el rango.",
        hint: "Usa la primera fila para hacer ceros debajo del 1. Al terminar, busca el primer valor no nulo de cada fila.",
        lead: (
          <>
            <strong>1. Escalona.</strong> Elige la fila morada que cambia, el signo y la fila azul que usas. Escribe el factor y pulsa <strong>=</strong>.
            <br /><br />
            <strong>2. Marca los pivotes.</strong> Cuando la matriz esté escalonada, pulsa los pivotes para indicar el rango.
          </>
        ),
        controls: (s, set) => <GaussHistory ids={s.ids} truncate={(i) => set((q) => ({ ...q, ids: q.ids.slice(0, i), selected: [] }))} />,
        draw: (s, set) => {
          const matrix = rankMatrix(s.ids);
          const pivots = rankPivots(matrix);
          if (pivots) return (
            <MarkPivots matrix={matrix} pivots={pivots} state={s}
              mark={(key) => set((q) => ({ ...q, selected: toggle(q.selected, key) }))} />
          );
          return (
            <RowCalculator key={s.ids.join(",")} rank order={3} ids={s.ids}
              change={(ids) => set((q) => ({ ...q, ids, selected: [] }))} />
          );
        },
      }}
    />
  );
}

/* ── n2b-12 · Grafos y matrices ── */
type S12 = { ones: string[]; checked: boolean };
const NODES: [number, number][] = [
  [80, 90],
  [220, 90],
  [220, 230],
  [80, 230],
];
function Arrow({ a, b, color = C.ink, bend = 0 }: { a: number; b: number; color?: string; bend?: number }) {
  const [x1, y1] = NODES[a - 1]!;
  const [x2, y2] = NODES[b - 1]!;
  const dx = x2 - x1,
    dy = y2 - y1;
  const L = Math.hypot(dx, dy);
  const ux = dx / L,
    uy = dy / L;
  const sx = x1 + ux * 22,
    sy = y1 + uy * 22,
    ex = x2 - ux * 24,
    ey = y2 - uy * 24;
  const mx = (sx + ex) / 2 - uy * bend,
    my = (sy + ey) / 2 + ux * bend;
  const ang = Math.atan2(ey - my, ex - mx);
  return (
    <g pointerEvents="none">
      <path d={`M${sx},${sy} Q${mx},${my} ${ex},${ey}`} fill="none" stroke={color} strokeWidth={2.4} />
      <path d={`M${ex},${ey} l${-10 * Math.cos(ang - 0.4)},${-10 * Math.sin(ang - 0.4)} M${ex},${ey} l${-10 * Math.cos(ang + 0.4)},${-10 * Math.sin(ang + 0.4)}`} stroke={color} strokeWidth={2.4} />
    </g>
  );
}
const vertices = [1, 2, 3, 4];
function Graph4({ edges, active = [], from, to, via }: {
  edges: string[]; active?: string[]; from?: number; to?: number; via?: number;
}) {
  return (
    <g transform="translate(-18 0)">
      {edges.map((e) => (
        <Arrow key={e} a={+e[0]!} b={+e[1]!} color={active.includes(e) ? C.tangent : active.length ? "#a4afbf" : C.ink}
          bend={edges.includes(e[1]! + e[0]!) ? 27 : 0} />
      ))}
      {NODES.map(([x, y], i) => {
        const color = i + 1 === from ? BLUE : i + 1 === to ? C.secant : i + 1 === via ? C.point : C.muted;
        return (
          <g key={i}>
            <circle cx={x} cy={y} r={20} fill={color === C.muted ? "#fff" : color} stroke={color} strokeWidth={2} />
            <T x={x} y={y + 6} size={17} bold color={color === C.muted ? C.ink : "#fff"}>{i + 1}</T>
          </g>
        );
      })}
    </g>
  );
}

function AdjacencyGrid({ edges, from, to, reveal = 4, touch, correct }: {
  edges: string[]; from?: number; to?: number; reveal?: number;
  touch?: (key: string) => void; correct?: string[];
}) {
  return (
    <g aria-label="Matriz de adyacencia">
      <T x={365} y={57} size={14} color={C.secant} bold>Destino</T>
      <g transform="translate(239 164) rotate(-90)"><T x={0} y={0} color={BLUE} bold>Origen</T></g>
      {vertices.map((n) => (
        <g key={n}>
          <T x={260} y={106 + (n - 1) * 40} size={15} bold color={BLUE}>{n}</T>
          <T x={302 + (n - 1) * 42} y={78} size={15} bold color={C.secant}>{n}</T>
        </g>
      ))}
      <Mat x={281} y={81} rows={4} cols={4} cw={42} ch={40}
        cell={(i, j) => i > reveal ? "?" : edges.includes(`${i}${j}`) ? "1" : "0"}
        lit={(i, j) => i === from && j === to}
        cellColor={(i, j) => {
          const key = `${i}${j}`;
          if (edges.includes(key) && i <= reveal) return correct && !correct.includes(key) ? RED : C.tangent;
          if (i === from && j === to) return C.point;
          return i === from ? BLUE : j === to ? C.secant : undefined;
        }}
        onTap={touch ? (i, j) => touch(`${i}${j}`) : undefined} name={(i, j) => `De ${i} a ${j}`} />
    </g>
  );
}

const adjacencySteps = [
  ["Cada flecha tiene un sentido", "Empezamos por las flechas que salen del nodo 1."],
  ["Salimos del nodo 1", "Buscamos la fila 1, marcada en azul."],
  ["Llegamos al nodo 2", "La flecha 1 → 2 pone un 1 en la fila 1, columna 2."],
  ["Ahora salimos del nodo 2", "La flecha 2 → 3 pone un 1 en la fila 2, columna 3."],
  ["El nodo 3 nos lleva de vuelta al 1", "La flecha 3 → 1 pone un 1 en la fila 3, columna 1."],
  ["Del nodo 4 no sale ninguna flecha", "La cuarta fila tiene cuatro ceros."],
  ["Leemos la matriz completa", "La diagonal es cero porque ningún nodo apunta a sí mismo."],
] as const;
function ReadGraph({ beat }: { beat: number }) {
  const edges = ["12", "23", "31"];
  const [title, note] = adjacencySteps[beat]!;
  const from = [undefined, 1, 1, 2, 3, 4, undefined][beat];
  const to = [undefined, undefined, 2, 3, 1][beat];
  return (
    <Svg label={title}>
      <T x={240} y={26} size={18} bold>{title}</T>
      <Graph4 edges={edges} from={from} to={to} active={to ? [`${from}${to}`] : beat === 6 ? edges : []} />
      <AdjacencyGrid edges={edges} from={from} to={to} reveal={Math.min(4, Math.max(0, beat - 1))} />
      <T x={240} y={293} size={16}>{note}</T>
    </Svg>
  );
}

const walks = ["12", "21", "13", "31", "23", "32"];
const flights = ["12", "21", "23", "34", "41"];
const walkSteps = [
  ["¿Podemos volver al nodo 1 en dos pasos?", "Buscamos un nodo intermedio para ir y volver."],
  ["Primera flecha de ida", "Desde el nodo 1 podemos ir al 2."],
  ["Volvemos desde el 2", "El regreso 2 → 1 completa el primer recorrido."],
  ["Probamos la otra salida", "Esta vez salimos del 1 hacia el 3."],
  ["Volvemos desde el 3", "El regreso 3 → 1 completa el segundo recorrido."],
  ["Contamos los recorridos con A²", "Cada producto representa un posible nodo intermedio."],
  ["Hay dos formas de volver", "La casilla (1, 1) de A² vale 2."],
] as const;
const flightSteps = [
  ["Queremos ir del aeropuerto 1 al 3", "Podemos tomar uno o dos vuelos."],
  ["¿Hay un vuelo directo?", "No hay flecha 1 → 3. La casilla (1, 3) de A vale 0."],
  ["El único vuelo que sale del 1 va al 2", "Llevamos un vuelo. Nos queda uno para llegar al 3."],
  ["En el 2 cambiamos de avión", "El vuelo 2 → 3 completa la ruta con una escala."],
  ["Contamos las rutas de dos vuelos", "Solo el aeropuerto 2 permite completar los dos vuelos."],
  ["Sumamos las dos posibilidades", "Hay una única ruta y pasa por el aeropuerto 2."],
] as const;

function TwoSteps({ beat, flight = false }: { beat: number; flight?: boolean }) {
  const edges = flight ? flights : walks;
  const end = flight ? 3 : 1;
  const [title, note] = (flight ? flightSteps : walkSteps)[beat]!;
  const active = (flight ? [[], [], ["12"], ["12", "23"], ["12", "23"], ["12", "23"]]
    : [[], ["12"], ["12", "21"], ["13"], ["13", "31"], ["12", "21", "13", "31"], ["12", "21", "13", "31"]])[beat]!;
  const via = active.length === 1 || active.length === 2 ? Number(active[0]![1]) : undefined;
  const count = vertices.filter((k) => edges.includes("1" + k) && edges.includes(String(k) + end)).length;
  const table = beat === (flight ? 4 : 5);
  return (
    <Svg label={title}>
      <T x={240} y={27} size={18} bold>{title}</T>
      <Graph4 edges={edges} active={active} from={1} to={end} via={via} />
      {table ? (
        <>
          <T x={356} y={63} bold color={C.point}>Nodo intermedio</T>
          {vertices.map((k) => {
            const out = Number(edges.includes("1" + k));
            const back = Number(edges.includes(String(k) + end));
            return (
              <g key={k} transform={`translate(0 ${94 + (k - 1) * 35})`}>
                <T x={270} y={0} color={C.point} bold>Por {k}</T>
                <T x={377} y={0} size={16} bold><tspan fill={BLUE}>{out}</tspan> · <tspan fill={C.secant}>{back}</tspan> = <tspan fill={out * back ? C.tangent : C.muted}>{out * back}</tspan></T>
              </g>
            );
          })}
          <T x={352} y={244} size={18} bold color={C.tangent}>Total = {count}</T>
        </>
      ) : flight ? (
        <>
          <T x={350} y={83} color={C.muted} bold>Vuelo directo</T>
          <T x={350} y={115} size={19} bold>1 → 3 {beat === 0 ? "?" : "  ·  0 rutas"}</T>
          <T x={350} y={156} color={C.muted} bold>Con una escala</T>
          <T x={350} y={191} size={20} bold color={C.tangent}>{beat < 2 ? "1 → ? → 3" : beat === 2 ? "1 → 2 → ?" : "1 → 2 → 3"}</T>
          {beat === 5 && <T x={350} y={244} size={18} bold>(A + A²)₁₃ = 0 + 1 = 1</T>}
        </>
      ) : (
        <>
          <T x={350} y={86} color={C.muted} bold>Salida → paso → vuelta</T>
          <T x={350} y={132} size={21} bold color={C.tangent}>{beat === 0 ? "1 → ? → 1" : beat === 1 ? "1 → 2 → ?" : "1 → 2 → 1"}</T>
          {beat >= 3 && <T x={350} y={179} size={21} bold color={C.tangent}>{beat === 3 ? "1 → 3 → ?" : "1 → 3 → 1"}</T>}
          {beat === 6 && <T x={350} y={236} size={20} bold color={C.point}>(A²)₁₁ = 1 + 1 = {count}</T>}
        </>
      )}
      <T x={240} y={295} size={16}>{note}</T>
    </Svg>
  );
}

function GraphChallenge({ ones, toggleEdge }: { ones: string[]; toggleEdge: (key: string) => void }) {
  const [focus, setFocus] = useState("");
  const active = ones.filter((key) => EDGES12.includes(key));
  const from = Number(focus[0]);
  const to = Number(focus[1]);
  const selected = ones.includes(focus);
  const valid = EDGES12.includes(focus);
  const complete = checkAdyacencia(ones).ok;
  return (
    <Svg label="Reto: matriz de adyacencia" group>
      <T x={240} y={26} size={17} bold color={complete ? C.tangent : C.ink}>Flechas representadas: {active.length} de {EDGES12.length}</T>
      <Graph4 edges={EDGES12} active={active} from={from} to={to} />
      <AdjacencyGrid edges={ones} correct={EDGES12} from={from} to={to}
        touch={(key) => { setFocus(key); toggleEdge(key); }} />
      <T x={240} y={293} size={16} bold color={selected && !valid ? RED : complete ? C.tangent : C.ink}>
        {complete ? "Cada flecha tiene su 1 en la matriz." : !focus ? "Elige la fila de salida y la columna de llegada."
          : !selected ? `La casilla (${from}, ${to}) vuelve a 0.`
          : valid ? `${from} → ${to}  ·  Fila ${from}, columna ${to}.`
          : EDGES12.includes(`${to}${from}`) ? `Revisa el sentido. La flecha va de ${to} a ${from}.` : `No hay flecha de ${from} a ${to}.`}
      </T>
    </Svg>
  );
}


export function M12Grafos() {
  return (
    <FnLesson<S12>
      id="n2b-12"
      level={LEVEL}
      title="Grafos y matrices"
      initial={{ ones: [], checked: false }}
      validate={(raw) => ({ ones: pick((raw as Partial<S12>)?.ones, isStr).filter((x) => /^[1-4][1-4]$/.test(x)), checked: (raw as Partial<S12>)?.checked === true })}
      check={(s) => checkAdyacencia(s.ones)}
      theory={[
        {
          eyebrow: "Adyacencia",
          title: "De un grafo a una matriz",
          say: "Un grafo son nodos unidos por aristas. La matriz de adyacencia tiene un 1 en (i, j) si hay arista de i a j y un 0 si no.",
          doubt: ["¿Y si el grafo no es dirigido?", "Cada arista va en los dos sentidos: la matriz es simétrica."],
          beats: adjacencySteps.length,
          text: [
            <div key="guide">
              <p>En un grafo dirigido, los puntos son <strong>nodos</strong> y cada flecha indica en qué sentido podemos ir de uno a otro.</p>
              <p>En la matriz de adyacencia, la <strong>fila</strong> indica la salida y la <strong>columna</strong>, la llegada. Un 1 indica una flecha directa y un 0, que no la hay.</p>
              <p>Un 1 en la diagonal indicaría una flecha que vuelve al mismo nodo.</p>
            </div>,
          ],
          draw: (beat) => <ReadGraph beat={beat} />,
        },
        {
          eyebrow: "Caminos",
          title: "Contar recorridos con potencias",
          say: "El elemento (i, j) de Aⁿ es el número de recorridos de longitud n de i a j.",
          doubt: ["¿Por qué?", "En el producto fila por columna, aᵢₖ · aₖⱼ vale 1 solo si se puede ir de i a k y de k a j."],
          beats: walkSteps.length,
          text: [
            <div key="guide">
              <p>Cada recorrido de <strong>dos pasos</strong> tiene un nodo intermedio. Para contarlo, necesitamos una flecha de ida y otra que complete el recorrido.</p>
              <p>Al multiplicar la fila de salida de A por la columna de llegada de A, cada producto vale 1 si existen ambas flechas. La suma da la casilla de A².</p>
              <p>En general, Aⁿ cuenta los recorridos de n pasos. Pueden repetirse nodos.</p>
            </div>,
          ],
          draw: (beat) => <TwoSteps beat={beat} />,
        },
        {
          eyebrow: "Aplicación",
          title: "Vuelos con trasbordo",
          say: "Si A recoge los vuelos directos entre ciudades, A² cuenta las rutas con un trasbordo.",
          doubt: ["¿Y A + A²?", "Rutas con como mucho un trasbordo."],
          beats: flightSteps.length,
          text: [
            <div key="guide">
              <p>Cada flecha representa un vuelo directo. Buscamos rutas del 1 al 3 con <strong>una escala como máximo</strong>.</p>
              <p>La casilla (1, 3) de A cuenta los vuelos directos. La misma casilla de A² cuenta las rutas de dos vuelos.</p>
              <p>Para incluir las dos opciones miramos la casilla (1, 3) de A + A².</p>
            </div>,
          ],
          draw: (beat) => <TwoSteps flight beat={beat} />,
        },
      ]}
      reto={{
        title: "la matriz de adyacencia",
        say: "Toca las casillas de la matriz que valen 1 para que sea la matriz de adyacencia del grafo dirigido.",
        hint: "Por cada flecha i → j, un 1 en la fila i y la columna j.",
        lead: (
          <>
            Sigue cada flecha desde su origen hasta su destino. Toca la casilla de la <strong>fila de salida</strong> y la <strong>columna de llegada</strong> para cambiar el 0 por un 1. Vuelve a tocarla para corregirla.
          </>
        ),
        draw: (s, set) => (
          <GraphChallenge ones={s.ones} toggleEdge={(key) => set((q) => ({ ...q, ones: toggle(q.ones, key) }))} />
        ),
      }}
    />
  );
}

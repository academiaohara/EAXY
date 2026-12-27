"use client";

import { useState } from "react";
import { MathRenderer } from "@/components/lesson/MathRenderer";
import { CartesianPlane, DraggablePoint, Formula, Note, type Plot } from "../primitives";
import { C } from "../kit";
import { Tap, toggle } from "../eso4a/probabilidad-dibujo";
import { FnLesson } from "../bach1/FuncionesLessons";
import { BLUE, RED, Svg, T, clamp, isStr, pick } from "../bach1/ProbabilidadLessons";
import { A03, B03, C03, ROT, checkConmuta, checkEscalar, checkIndices, checkPotencia, checkTriangular, es, mul2, pow2, type M2 } from "./mat2b";

export const LEVEL = "2.º de Bachillerato";
const SUB = "₀₁₂₃₄₅";

/** Matriz dibujada con paréntesis. `cell(i, j)` usa índices desde 1. */
export const pairColors = [BLUE, C.secant, C.tangent];
const position = (i: number, j: number) => 2 * (i - 1) + j;
const cellHue = (i: number, j: number) => [...pairColors, C.point][position(i, j) - 1]!;

export function Mat({ x, y, rows, cols, cell, cw = 48, ch = 38, lit, color = C.point, cellColor, onTap, name }: { x: number; y: number; rows: number; cols: number; cell: (i: number, j: number) => string; cw?: number; ch?: number; lit?: (i: number, j: number) => boolean; color?: string; cellColor?: (i: number, j: number) => string | undefined; onTap?: (i: number, j: number) => void; name?: (i: number, j: number) => string }) {
  const H = rows * ch;
  const W = cols * cw;
  return (
    <g>
      <g pointerEvents="none">
        <path d={`M${x},${y - 4} Q${x - 12},${y + H / 2} ${x},${y + H + 4}`} fill="none" stroke={C.ink} strokeWidth={2} />
        <path d={`M${x + W},${y - 4} Q${x + W + 12},${y + H / 2} ${x + W},${y + H + 4}`} fill="none" stroke={C.ink} strokeWidth={2} />
      </g>
      {Array.from({ length: rows }, (_, r) =>
        Array.from({ length: cols }, (_, c) => {
          const i = r + 1,
            j = c + 1;
          const on = lit?.(i, j) ?? false;
          const tint = cellColor?.(i, j);
          const accent = tint ?? color;
          const background = on ? `${accent}33` : tint ? `${tint}1f` : onTap ? "#fffef7" : "transparent";
          const border = on ? accent : tint ? `${tint}66` : onTap ? "#c9d3e0" : "none";
          const box = (
            <g>
              <rect x={x + c * cw + 4} y={y + r * ch + 3} width={cw - 8} height={ch - 6} rx={7} fill={background} stroke={border} strokeWidth={on ? 2.2 : 1} />
              <T x={x + c * cw + cw / 2} y={y + r * ch + ch / 2 + 5} size={15} bold={on} color={on || tint ? accent : C.ink}>
                {cell(i, j)}
              </T>
            </g>
          );
          return onTap ? (
            <Tap key={`${i}${j}`} label={name?.(i, j) ?? `Casilla ${i}, ${j}`} pressed={on} onTap={() => onTap(i, j)}>
              {box}
            </Tap>
          ) : (
            <g key={`${i}${j}`} pointerEvents="none">
              {box}
            </g>
          );
        }),
      )}
    </g>
  );
}
export const m2cell = (m: M2) => (i: number, j: number) => es(m[i - 1]![j - 1]!);

/** Deslizador de enteros. */
export function Slider({ x0 = 120, w = 280, y, min, max, value, label, color, onChange, text }: { x0?: number; w?: number; y: number; min: number; max: number; value: number; label: string; color: string; onChange: (v: number) => void; text: string }) {
  const u = w / (max - min);
  return (
    <g>
      <g pointerEvents="none">
        <line x1={x0} x2={x0 + w} y1={y} y2={y} stroke={C.muted} strokeWidth={4} strokeLinecap="round" />
        <T x={x0 - 10} y={y + 5} anchor="end" size={13} bold color={color}>
          {text}
        </T>
      </g>
      <DraggablePoint x={x0 + (value - min) * u} y={y} label={label} color={color} step={u} onMove={(mx) => onChange(clamp(min + Math.round((mx - x0) / u), value, min, max))} />
    </g>
  );
}

/* ── n2b-01 · Qué es una matriz ── */
type S01 = { sel: string[]; checked: boolean };
export function M01Concepto() {
  const toys = [
    [35, 24, 33],
    [28, 18, 37],
  ];
  return (
    <FnLesson<S01>
      id="n2b-01"
      level={LEVEL}
      title="Qué es una matriz"
      initial={{ sel: [], checked: false }}
      validate={(raw) => ({ sel: pick((raw as Partial<S01>)?.sel, isStr).filter((x) => /^[1-3][1-4]$/.test(x)), checked: (raw as Partial<S01>)?.checked === true })}
      check={(s) => checkIndices(s.sel)}
      theory={[
        {
          eyebrow: "De la tabla a la matriz",
          title: "Ordenar datos en una tabla",
          say: "Una matriz de orden m × n tiene m filas y n columnas. Se nombra con mayúscula y sus elementos con minúscula y dos subíndices.",
          doubt: ["¿Qué orden tiene la de los juguetes?", "2 × 3: dos semanas (filas) y tres tipos (columnas)."],
          text: [
            <div key="0">
              <p>Una <strong>matriz</strong> es una tabla rectangular de números. Las <strong>filas</strong> se leen en horizontal y las <strong>columnas</strong>, en vertical.</p>
              <p style={{ marginTop: "0.8em" }}><strong>Ejemplo.</strong> Esta matriz representa los juguetes recogidos en una campaña de dos semanas. Cada fila corresponde a una semana y cada columna a un tipo de juguete.</p>
            </div>,
            <p key="1">La segunda fila indica que en la segunda semana se recogieron 28 juguetes tradicionales, 18 juegos de mesa y 37 juguetes electrónicos.</p>,
            <div key="2">
              <p>Llamamos <strong>A</strong> a esta matriz. Su <strong>dimensión</strong> se escribe en el orden filas × columnas. Aquí es 2&nbsp;×&nbsp;3, así que hay 6 elementos.</p>
              <Formula tex="A = \begin{pmatrix} 35 & 24 & 33 \\ 28 & 18 & 37 \end{pmatrix}" />
            </div>,
          ],
          draw: (beat) => (
            <Svg label="Tabla de juguetes como matriz">
              <g pointerEvents="none">
                {["tradic.", "mesa", "electr."].map((h, j) => (
                  <T key={h} x={196 + j * 64} y={70} size={12} color={C.muted}>{h}</T>
                ))}
                {["1.ª sem.", "2.ª sem."].map((h, i) => (
                  <T key={h} x={132} y={110 + i * 44} anchor="end" size={12} color={C.muted}>{h}</T>
                ))}
              </g>
              <Mat x={164} y={84} rows={2} cols={3} cw={64} ch={44} cell={(i, j) => `${toys[i - 1]![j - 1]}`} lit={(i) => beat >= 1 && i === 2} />
              {beat >= 2 && <T x={260} y={210} bold color={C.point}>2 filas × 3 columnas</T>}
            </Svg>
          ),
        },
        {
          eyebrow: "Posición de un elemento",
          title: "El elemento aᵢⱼ",
          say: "aᵢⱼ es el elemento de la fila i y la columna j. Siempre va primero la fila.",
          doubt: ["¿Qué pasa si intercambio los índices?", "En esta matriz, a₁₂ vale 24 y a₂₁ vale 28. Al intercambiar los índices cambias de casilla."],
          text: [
            <p key="0">Cada número de A es un <strong>elemento</strong>. En <strong>aᵢⱼ</strong>, el primer subíndice indica la fila y el segundo, la columna. Ambos se cuentan desde 1.</p>,
            <p key="1">Volvamos al ejemplo de los juguetes. Para leer <strong>a₁₃</strong>, sigue la primera fila hasta la tercera columna. Allí aparece el 33, la cantidad de juguetes electrónicos de la primera semana.</p>,
            <Note key="2" tone="blue">Para leer <strong>a₂₁</strong>, busca la segunda fila y la primera columna. El 28 indica cuántos juguetes tradicionales se recogieron la segunda semana.</Note>,
          ],
          draw: (beat) => (
            <Svg label="Elementos de la matriz">
              {[1, 2, 3].map((j) => (
                <T key={j} x={196 + (j - 1) * 64} y={70} size={12} color={C.muted}>col. {j}</T>
              ))}
              {[1, 2].map((i) => (
                <T key={i} x={144} y={110 + (i - 1) * 44} anchor="end" size={12} color={C.muted}>fila {i}</T>
              ))}
              <Mat x={164} y={84} rows={2} cols={3} cw={64} ch={44} cell={(i, j) => `${toys[i - 1]![j - 1]}`} lit={(i, j) => (beat === 1 ? i === 1 && j === 3 : beat === 2 && i === 2 && j === 1)} />
              <T x={260} y={210} bold color={C.point}>{["aᵢⱼ", "a₁₃ = 33", "a₂₁ = 28"][beat]}</T>
            </Svg>
          ),
        },
        {
          eyebrow: "Igualdad de matrices",
          title: "Cuándo dos matrices son iguales",
          say: "A = B si tienen la misma dimensión y coinciden elemento a elemento. Cada posición nos da una ecuación.",
          doubt: ["¿Y si tienen distinta dimensión?", "Nunca son iguales, aunque se parezcan."],
          text: [
            <p key="0">Dos matrices son <strong>iguales</strong> si tienen la misma dimensión y coinciden en cada posición.<br /><br /><strong>Ejemplo.</strong> Las dos matrices del dibujo son de 2&nbsp;×&nbsp;2. ¿Cuánto debe valer cada letra para que se cumpla la igualdad?</p>,
            <p key="1">Compara la diagonal que va de arriba a la izquierda hacia abajo a la derecha. En la primera posición se cumple <strong>a&nbsp;=&nbsp;3</strong> y en la última, <strong>y&nbsp;=&nbsp;5</strong>.</p>,
            <p key="2">En las otras dos posiciones obtenemos <strong>b&nbsp;=&nbsp;−1</strong> arriba a la derecha y <strong>x&nbsp;=&nbsp;1</strong> abajo a la izquierda. Así coinciden los cuatro elementos.</p>,
          ],
          draw: (beat) => (
            <Svg label="Dos matrices iguales">
              <Mat x={108} y={110} rows={2} cols={2} cell={(i, j) => [["a", "−1"], ["1", "y"]][i - 1]![j - 1]!} cellColor={cellHue} lit={(i, j) => beat === 1 ? i === j : beat === 2 && i !== j} />
              <T x={240} y={154} size={22} bold>=</T>
              <Mat x={276} y={110} rows={2} cols={2} cell={(i, j) => [["3", "b"], ["x", "5"]][i - 1]![j - 1]!} cellColor={cellHue} lit={(i, j) => beat === 1 ? i === j : beat === 2 && i !== j} />
            {beat > 0 && <T x={240} y={235} size={20} bold>
                <tspan fill={beat === 1 ? BLUE : C.secant}>{beat === 1 ? "a = 3" : "b = −1"}</tspan>
                <tspan dx={40} fill={beat === 1 ? C.point : C.tangent}>{beat === 1 ? "y = 5" : "x = 1"}</tspan>
              </T>}
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "encontrar los elementos",
        say: "En la matriz A de 3 × 4, toca las casillas de a₁₃, a₂₁ y a₃₂.",
        hint: "Primer subíndice: fila. Segundo: columna.",
        lead: (
          <>
            Esta matriz tiene 3 filas y 4 columnas. Cuenta las filas desde arriba y las columnas desde la izquierda. Toca las casillas de <strong>a₁₃</strong>, <strong>a₂₁</strong> y <strong>a₃₂</strong>. Para desmarcar una casilla, vuelve a tocarla.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: elementos de una matriz" group>
            <g pointerEvents="none">
              {[1, 2, 3, 4].map((j) => (
                <T key={j} x={120 + (j - 1) * 64 + 32} y={56} size={12} color={C.muted}>{`col. ${j}`}</T>
              ))}
              {[1, 2, 3].map((i) => (
                <T key={i} x={104} y={96 + (i - 1) * 54} anchor="end" size={12} color={C.muted}>{`fila ${i}`}</T>
              ))}
            </g>
            <Mat x={120} y={68} rows={3} cols={4} cw={64} ch={54} cell={(i, j) => (s.sel.includes(`${i}${j}`) ? `a${SUB[i]}${SUB[j]}` : "·")} lit={(i, j) => s.sel.includes(`${i}${j}`)} color={ink} onTap={(i, j) => set((q) => ({ ...q, sel: toggle(q.sel, `${i}${j}`) }))} name={(i, j) => `Fila ${i}, columna ${j}`} />
          </Svg>
        ),
      }}
    />
  );
}

/* ── n2b-02 · Tipos de matrices ── */
type S02 = { zeros: string[]; checked: boolean };
export function M02Tipos() {
  return (
    <FnLesson<S02>
      id="n2b-02"
      level={LEVEL}
      title="Tipos de matrices"
      initial={{ zeros: [], checked: false }}
      validate={(raw) => ({ zeros: pick((raw as Partial<S02>)?.zeros, isStr).filter((x) => /^[1-4][1-4]$/.test(x)), checked: (raw as Partial<S02>)?.checked === true })}
      check={(s) => checkTriangular(s.zeros)}
      theory={[
        {
          eyebrow: "Clasificación por la forma",
          title: "Matrices fila, columna y cuadrada",
          say: "Para clasificar una matriz por su forma, cuenta sus filas y sus columnas.",
          doubt: ["¿Qué significa el orden de una matriz cuadrada?", "Es el número de filas, que coincide con el de columnas. Una matriz de orden 3 tiene 3 filas y 3 columnas."],
          text: [
            <div key="0">
              <p>Una <strong>matriz fila</strong> tiene una sola fila (1 × n). Una <strong>matriz columna</strong> tiene una sola columna (m × 1).</p>
              <p style={{ marginTop: "0.8em" }}><strong>Ejemplo.</strong> En una campaña de recogida de juguetes, una fila muestra las cantidades de tres tipos de juguetes en la primera semana. Una columna permite comparar los juegos de mesa recogidos en dos semanas.</p>
            </div>,
            <p key="1">Si hay tantas filas como columnas, la matriz es <strong>cuadrada</strong>. Esta tiene orden 3. Su <strong>diagonal principal</strong> une las posiciones en las que coinciden fila y columna (i = j).</p>,
            <p key="2">La <strong>diagonal secundaria</strong> va de arriba a la derecha a abajo a la izquierda. En una matriz de orden n, sus índices suman n + 1. Aquí suman 4.</p>,
          ],
          draw: (beat) => beat === 0 ? (
            <Svg label="Una fila y una columna de la recogida de juguetes">
              <T x={240} y={46} bold>Primera semana</T>
              <Mat x={150} y={62} rows={1} cols={3} cw={60} cell={(_, j) => ["35", "24", "33"][j - 1]!} lit={(_, j) => j === 2} color={BLUE} />
              <T x={240} y={158} bold>Juegos de mesa</T>
              <Mat x={210} y={174} rows={2} cols={1} cw={60} cell={(i) => ["24", "18"][i - 1]!} lit={(i) => i === 1} cellColor={(i, j) => i === 1 ? pairColors[j - 1] : undefined} />
              <T x={240} y={290} color={BLUE} bold>Los mismos 24 juegos de la primera semana</T>
            </Svg>
          ) : (
            <Svg label="Matriz cuadrada y sus diagonales">
              <Mat x={159} y={70} rows={3} cols={3} cw={54} ch={50} cell={(i, j) => `${(i * 3 + j) % 7}`} lit={(i, j) => beat === 1 ? i === j : i + j === 4} color={beat === 1 ? C.point : C.secant} />
              <T x={240} y={260} bold>{beat === 1 ? "Diagonal principal" : "Diagonal secundaria"}</T>
            </Svg>
          ),
        },
        {
          eyebrow: "Clasificación por la posición de los ceros",
          title: "Triangular, diagonal, escalar e identidad",
          say: "Observa dónde aparecen los ceros y después compara los números de la diagonal principal.",
          doubt: ["¿Puede una matriz ser de varios tipos?", "Sí. La identidad también es escalar, diagonal y triangular."],
          text: [
            <div key="0">
              <p>Una matriz cuadrada es <strong>triangular superior</strong> si todas las posiciones por debajo de la diagonal principal contienen ceros.</p>
              <p style={{ marginTop: "0.8em" }}><strong>Ejemplo.</strong> En la matriz del dibujo, los tres ceros marcados dejan los demás números en la parte superior, formando un triángulo.</p>
            </div>,
            <p key="1">Ahora ponemos ceros también por encima. La matriz es <strong>diagonal</strong> porque solo la diagonal principal puede tener valores distintos de cero. Como en ella se repite el 2, también es <strong>escalar</strong>.</p>,
            <p key="2">Si sustituimos los tres valores de la diagonal por unos, obtenemos la <strong>matriz identidad</strong>. Se representa con la letra I.</p>,
          ],
          draw: (beat) => (
            <Svg label="Tipos de matrices cuadradas">
              <Mat x={159} y={70} rows={3} cols={3} cw={54} ch={50} cell={(i, j) => i === j ? (beat === 2 ? "1" : "2") : beat === 0 && i < j ? `${i + j}` : "0"} lit={(i, j) => beat === 0 ? i > j : beat === 1 ? i !== j : i === j} color={beat === 2 ? C.point : RED} />
              <T x={240} y={260} bold>{["Triangular superior", "Diagonal y escalar", "Identidad"][beat]}</T>
            </Svg>
          ),
        },
        {
          eyebrow: "Matriz triangular superior",
          title: "¿Cuántos ceros hacen falta?",
          say: "Cuenta las posiciones que quedan a la izquierda de la diagonal principal en cada fila.",
          doubt: ["¿Puede haber más ceros?", "Sí. También puede haber ceros en la diagonal o por encima de ella."],
          text: [
            <p key="0">Para construir una <strong>triangular superior</strong>, contamos las casillas que deben valer cero. En el ejemplo de orden 3, la primera fila no necesita ningún cero, la segunda necesita uno y la tercera, dos. En total, 1 + 2 = 3.</p>,
            <p key="1">Al pasar al <strong>orden 4</strong>, la nueva fila añade tres casillas bajo la diagonal. Ahora necesitamos 1 + 2 + 3 = 6 ceros como mínimo.</p>,
            <div key="2">
              <p>En una matriz de orden n, la última fila aporta n − 1 ceros. Al sumar las cantidades de todas las filas obtenemos el mínimo necesario.</p>
              <Formula tex="1 + 2 + \cdots + (n-1) = \frac{n(n-1)}{2}" />
            </div>,
          ],
          draw: (beat) => {
            const n = beat === 0 ? 3 : 4;
            return (
              <Svg label="Posiciones debajo de la diagonal">
                <Mat x={240 - n * 24} y={148 - n * 24} rows={n} cols={n} cw={48} ch={48} cell={(i, j) => (i > j ? "0" : "·")} lit={(i, j) => i > j} color={RED} />
                <T x={240} y={282} bold>{n === 3 ? "1 + 2 = 3" : "1 + 2 + 3 = 6"}</T>
              </Svg>
            );
          },
        },
      ]}
      reto={{
        title: "una triangular superior",
        say: "Toca las casillas que tienen que valer 0 para que la matriz de orden 4 sea triangular superior.",
        hint: "Superior: los ceros quedan por debajo de la diagonal principal.",
        lead: (
          <>
            Cada estrella representa un número distinto de cero. Convierte la matriz en <strong>triangular superior</strong> tocando solo las casillas que deben valer <strong>0</strong>. Si vuelves a tocar un cero, recuperas la estrella.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: matriz triangular superior" group>
            <Mat x={120} y={50} rows={4} cols={4} cw={60} ch={56} cell={(i, j) => (s.zeros.includes(`${i}${j}`) ? "0" : "★")} lit={(i, j) => s.zeros.includes(`${i}${j}`)} color={ink} onTap={(i, j) => set((q) => ({ ...q, zeros: toggle(q.zeros, `${i}${j}`) }))} name={(i, j) => `Fila ${i}, columna ${j}`} />
            <T x={240} y={300} size={12} color={C.muted}>★ = número distinto de 0</T>
          </Svg>
        ),
      }}
    />
  );
}

/* ── n2b-03 · Suma y producto por un número ── */
type S03 = { k: number; checked: boolean };
function ScalarChallenge({ k, result, onChange }: { k: number; result: M2; onChange: (value: number) => void }) {
  const [[row, col], select] = useState<[number, number]>([1, 2]);
  const selected = (i: number, j: number) => i === row && j === col;
  const entry = (m: M2) => m[row - 1]![col - 1]!;
  const a = entry(A03);
  const target = entry(C03);
  const value = entry(result);
  const matches = value === target;
  const complete = result.every((r, i) => r.every((v, j) => v === C03[i]![j]));
  const grid = { y: 58, rows: 2, cols: 2, cw: 36, ch: 36, lit: selected, cellColor: cellHue };
  const accent = complete ? C.tangent : C.point;
  return (
    <Svg label="Reto: producto por un número" group>
      <T x={82} y={38} bold>A</T>
      <T x={194} y={38} bold>B</T>
      <T x={306} y={38} bold color={accent}>Resultado</T>
      <T x={426} y={38} bold>Objetivo C</T>
      <T x={20} y={100} size={19} bold color={accent}>{es(k)}</T>
      <Mat {...grid} x={46} cell={m2cell(A03)} color={accent} />
      <T x={138} y={100} size={19} bold>+</T>
      <Mat {...grid} x={158} cell={m2cell(B03)} color={accent} />
      <T x={250} y={100} size={19} bold>=</T>
      <Mat {...grid} x={270} cell={m2cell(result)} color={accent}
        onTap={(i, j) => select([i, j])}
        name={(i, j) => `Resultado, fila ${i}, columna ${j}`} />
      <line x1={364} x2={364} y1={23} y2={142} stroke={C.muted} opacity={0.4} />
      <Mat {...grid} x={390} cell={m2cell(C03)} color={accent} />

      <g aria-live="polite">
        <T x={240} y={170} size={13} color={C.muted}>Fila {row} · Columna {col}</T>
        <T x={240} y={196} size={19} bold color={cellHue(row, col)}>
          {`${es(k)} · ${a < 0 ? "(" + es(a) + ")" : es(a)} + ${es(entry(B03))} = ${es(value)}`}
        </T>
        <T x={240} y={218} size={14} color={matches ? C.tangent : C.muted}>
          {complete ? "Las cuatro casillas coinciden" : matches ? "Como k · 0 = 0, esta casilla siempre vale 2" : `Objetivo de esta casilla: ${es(target)}`}
        </T>
      </g>

      <line x1={48} x2={432} y1={263} y2={263} stroke={C.muted} strokeWidth={2} />
      {Array.from({ length: 9 }, (_, i) => {
        const n = i - 4;
        const x = 48 + i * 48;
        return (
          <Tap key={n} label={`Elegir k igual a ${n}`} pressed={k === n} onTap={() => onChange(n)}>
            <rect x={x - 22} y={245} width={44} height={59} fill="transparent" />
            <line x1={x} x2={x} y1={258} y2={268} stroke={C.muted} strokeWidth={2} />
            <T x={x} y={293} size={16} color={k === n ? accent : C.ink} bold={k === n}>{es(n)}</T>
          </Tap>
        );
      })}
      <T x={18} y={268} bold color={accent}>k</T>
      <DraggablePoint x={240 + k * 48} y={263} label="Número k" color={accent} step={48}
        onMove={(x) => onChange(clamp(Math.round((x - 240) / 48), k, -4, 4))} />
    </Svg>
  );
}

function EntryOperation({ beat, k }: { beat: number; k: 1 | 2 | 3 }) {
  const scaleOnly = k === 3;
  const row = Math.ceil(beat / 2), col = beat % 2 || 2;
  const color = beat ? cellHue(row, col) : C.ink;
  const value = (i: number, j: number) => k * A03[i - 1]![j - 1]! + (scaleOnly ? 0 : B03[i - 1]![j - 1]!);
  const props = { rows: 2, cols: 2, y: 110, cw: 44, ch: 42, cellColor: cellHue,
    lit: (i: number, j: number) => position(i, j) === beat };
  const x = scaleOnly ? 104 : 50, end = scaleOnly ? 292 : 362;
  const a = beat ? A03[row - 1]![col - 1]! : 0;
  const term = k === 1 ? es(a) : k + " · " + (a < 0 ? "(" + es(a) + ")" : es(a));
  return (
    <Svg label={scaleOnly ? "Producto por un número" : k === 1 ? "Suma de dos matrices" : "Combinación lineal"}>
      <T x={240} y={38} size={18} bold color={color}>{beat ? "Fila " + row + " · Columna " + col : "Sigue el mismo color en cada matriz"}</T>
      {k > 1 && <T x={x - 30} y={158} size={20} color={color} bold>{k} ·</T>}
      <T x={x + 44} y={91} bold>A</T>
      <Mat {...props} x={x} cell={m2cell(A03)} />
      {!scaleOnly && <>
        <T x={172} y={158} size={20} bold>+</T>
        <T x={250} y={91} bold>B</T>
        <Mat {...props} x={206} cell={m2cell(B03)} />
      </>}
      <T x={scaleOnly ? 242 : 328} y={158} size={20} bold>=</T>
      <T x={end + 44} y={91} bold>{scaleOnly ? "3A" : k === 1 ? "A + B" : "2A + B"}</T>
      <Mat {...props} x={end} cell={(i, j) => position(i, j) <= beat ? es(value(i, j)) : ""} />
      {beat > 0 && <T x={240} y={259} size={23} color={color} bold>
        {term + (scaleOnly ? "" : " + " + es(B03[row - 1]![col - 1]!)) + " = " + es(value(row, col))}
      </T>}
    </Svg>
  );
}

export function M03Suma() {
  const add = (a: M2, b: M2): M2 => [
    [a[0][0] + b[0][0], a[0][1] + b[0][1]],
    [a[1][0] + b[1][0], a[1][1] + b[1][1]],
  ];
  const scale = (k: number, a: M2): M2 => [
    [k * a[0][0], k * a[0][1]],
    [k * a[1][0], k * a[1][1]],
  ];
  return (
    <FnLesson<S03>
      id="n2b-03"
      level={LEVEL}
      title="Suma de matrices y producto por un número"
      initial={{ k: 1, checked: false }}
      validate={(raw) => ({ k: clamp((raw as Partial<S03>)?.k, 1, -4, 4), checked: (raw as Partial<S03>)?.checked === true })}
      check={(s) => checkEscalar(s.k)}
      theory={[
        {
          eyebrow: "Suma",
          title: "Suma elemento a elemento",
          say: "Dos matrices de la misma dimensión se suman sumando los elementos que ocupan la misma posición.",
          doubt: ["¿Qué propiedades tiene?", "Las de la suma de números: asociativa, conmutativa, neutro O y opuesta −A."],
          text: [
            <div key="0">
              <p>Para sumar dos matrices, cada número necesita una pareja en la misma posición. Por eso las dos matrices deben tener la <strong>misma dimensión</strong>.</p>
              <p style={{ marginTop: "0.65em" }}><strong>Ejemplo.</strong> Las dos matrices del dibujo tienen dos filas y dos columnas. Su suma también será de 2 × 2.</p>
            </div>,
          ],
          beats: 5,
          draw: (beat) => <EntryOperation beat={beat} k={1} />,
        },
        {
          eyebrow: "Escalar",
          title: "Producto por un número",
          say: "Un número k multiplica a todos los elementos de la matriz.",
          doubt: ["¿Qué propiedades cumple?", "k(A + B) = kA + kB, (k + l)A = kA + lA, k(lA) = (kl)A y 1 · A = A."],
          text: [
            <div key="0">
              <p>Un <strong>escalar</strong> es un número que multiplica a todos los elementos de una matriz. La dimensión se conserva.</p>
              <p style={{ marginTop: "0.65em" }}><strong>Ejemplo.</strong> Vamos a calcular 3A con la primera matriz de la hoja anterior.</p>
            </div>,
          ],
          beats: 5,
          draw: (beat) => <EntryOperation beat={beat} k={3} />,
        },
        {
          eyebrow: "Combinar",
          title: "Combinaciones lineales",
          say: "Con suma y producto por números se forman expresiones como 2A + B: se calcula posición a posición.",
          doubt: ["¿Por qué posición a posición?", "Cada posición es independiente: en cada una se hace la misma cuenta con números."],
          text: [
            <div key="0">
              <p>Una <strong>combinación lineal</strong> se forma multiplicando matrices de la misma dimensión por números y sumando los resultados.</p>
              <p style={{ marginTop: "0.65em" }}><strong>Ejemplo.</strong> Para calcular 2A + B, primero duplicamos cada elemento de A. Después sumamos el elemento de B de la misma posición.</p>
            </div>,
          ],
          beats: 5,
          draw: (beat) => <EntryOperation beat={beat} k={2} />,
        },
      ]}
      reto={{
        title: "¿Qué valor de k hace que kA + B sea C?",
        say: "Elige una casilla del resultado y observa cómo cambia la cuenta al mover k. El mismo valor debe servir para las cuatro posiciones.",
        hint: "Mira la primera fila, segunda columna. ¿Por cuánto tienes que multiplicar 2 para obtener −4?",
        lead: (
          <>
            Busca un único valor de <strong>k</strong> que haga coincidir el resultado con la matriz <strong>C</strong>.
            <br /><br />
            Toca una casilla del resultado para ver su cálculo. Elige un número en la recta o arrastra el punto y observa qué cambia en las demás casillas.
          </>
        ),
        draw: (s, set) => (
          <ScalarChallenge k={s.k} result={add(scale(s.k, A03), B03)} onChange={(k) => set((q) => ({ ...q, k }))} />
        ),
      }}
    />
  );
}

/** Las dimensiones exteriores conservan su color al pasar al producto. */
export function ProductLine({ a, b, reverse = false, step }: { a: number[][]; b: number[][]; reverse?: boolean; step?: number }) {
  const [left, right] = reverse ? [b, a] : [a, b];
  const rows = left.length;
  const inner = right.length;
  const cols = right[0]!.length;
  const compact = step === undefined;
  const showResult = compact || step === 2;
  const ch = compact ? 29 : 38;
  const cw = compact ? 36 : 40;
  const labelY = compact ? -56 : -76;
  const sizeY = compact ? 69 : 88;
  const rowColor = BLUE;
  const colColor = C.secant;

  function dimension(x: number, m: number, n: number, fromRows: boolean, fromCols: boolean) {
    return (
      <g transform={`translate(${x} ${sizeY})`}>
        <T x={-17} y={0} size={17} bold color={fromRows ? rowColor : C.muted}>{m}</T>
        <T x={0} y={0} size={14} color={C.muted}>×</T>
        <T x={17} y={0} size={17} bold color={fromCols ? colColor : C.muted}>{n}</T>
      </g>
    );
  }

  return (
    <g pointerEvents="none">
      <T x={80} y={labelY} bold>{reverse ? "B" : "A"}</T>
      <Mat x={80 - inner * cw / 2} y={-rows * ch / 2} rows={rows} cols={inner} cw={cw} ch={ch}
        cell={(i, j) => es(left[i - 1]![j - 1]!)} lit={(i) => compact && i === 1} color={rowColor} cellColor={(i, j) => compact && i === 1 ? pairColors[j - 1] : undefined} />
      {dimension(80, rows, inner, true, false)}
      <T x={159} y={6} size={20} bold>·</T>
      <T x={234} y={labelY} bold>{reverse ? "A" : "B"}</T>
      <Mat x={234 - cols * cw / 2} y={-inner * ch / 2} rows={inner} cols={cols} cw={cw} ch={ch}
        cell={(i, j) => es(right[i - 1]![j - 1]!)} lit={(_, j) => compact && j === 1} color={colColor} cellColor={(i, j) => compact && j === 1 ? pairColors[i - 1] : undefined} />
      {dimension(234, inner, cols, false, true)}
      {showResult && (
        <>
          <T x={309} y={6} size={19} bold>=</T>
          <T x={390} y={labelY} bold>{reverse ? "BA" : compact ? "AB" : "C"}</T>
          <Mat x={390 - cols * cw / 2} y={-rows * ch / 2} rows={rows} cols={cols} cw={cw} ch={ch}
            cell={(i, j) => es(left[i - 1]!.reduce((sum, a, k) => sum + a * right[k]![j - 1]!, 0))}
            lit={(i, j) => compact && i === 1 && j === 1} />
          {dimension(390, rows, cols, true, true)}
        </>
      )}
      {!compact && (
        <>
          <T x={80} y={sizeY + 28} bold color={rowColor}>{rows} filas</T>
          <T x={234} y={sizeY + 28} bold color={colColor}>{cols} columnas</T>
          {step === 1 && (
            <g>
              <path d="M97 94 v8 H217 v-8" fill="none" stroke={C.muted} strokeWidth={1.4} />
              <T x={157} y={134} color={C.muted}>{inner} columnas y {inner} filas</T>
            </g>
          )}
          {showResult && (
            <text x={390} y={sizeY + 28} textAnchor="middle" fontSize={14} fontWeight={700}>
              <tspan fill={rowColor}>{rows} filas</tspan>
              <tspan fill={C.muted}> × </tspan>
              <tspan fill={colColor}>{cols} columnas</tspan>
            </text>
          )}
        </>
      )}
    </g>
  );
}

/* ── n2b-05 · Propiedades del producto ── */
type S05 = { a: number; d: number; checked: boolean };
export const SHEAR: M2 = [
  [1, 1],
  [0, 1],
];
const diagonal = (a: number, d: number): M2 => [[a, 0], [0, d]];
const tall: number[][] = [[1, 2], [0, 1], [3, 0]];
const wide: number[][] = [[2, 1, 0], [1, 0, 3]];

/** La casilla (1, 2) es la única que puede diferir en el reto. */
function CompareProducts({ a, b, both = true, challenge = false }: {
  a: M2; b: M2; both?: boolean; challenge?: boolean;
}) {
  const ab = mul2(a, b);
  const ba = mul2(b, a);
  const equal = ab.every((row, i) => row.every((v, j) => v === ba[i]![j]));
  const color = both && equal ? C.tangent : C.point;
  const factor = (n: number) => n < 0 ? `(${es(n)})` : es(n);
  const ch = challenge ? 32 : 36;
  const grid = { rows: 2, cols: 2, cw: 44, ch, y: -ch };

  function line(left: M2, right: M2, product: M2, reverse: boolean) {
    const y = challenge ? (reverse ? 179 : 56) : (reverse ? 224 : 66);
    return (
      <g transform={`translate(0 ${y})`} pointerEvents="none">
        <T x={84} y={-ch - 12} bold>{reverse ? "B" : "A"}</T>
        <Mat {...grid} x={40} cell={m2cell(left)} lit={(i) => i === 1} cellColor={(i, j) => i === 1 ? pairColors[j - 1] : undefined} />
        <T x={162} y={6} size={20} bold>·</T>
        <T x={240} y={-ch - 12} bold>{reverse ? "A" : "B"}</T>
        <Mat {...grid} x={196} cell={m2cell(right)} lit={(_, j) => j === 2} cellColor={(i, j) => j === 2 ? pairColors[i - 1] : undefined} />
        <T x={318} y={6} size={19} bold>=</T>
        <T x={396} y={-ch - 12} bold>{reverse ? "BA" : "AB"}</T>
        <Mat {...grid} x={352} cell={m2cell(product)} lit={(i, j) => i === 1 && j === 2} color={color} />
        <text x={240} y={ch + (challenge ? 21 : 24)} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.ink}>
          <tspan fill={BLUE}>{factor(left[0][0])}</tspan> · <tspan fill={BLUE}>{factor(right[0][1])}</tspan>
          {" + "}<tspan fill={C.secant}>{factor(left[0][1])}</tspan> · <tspan fill={C.secant}>{factor(right[1][1])}</tspan>
          {" = "}<tspan fill={color}>{es(product[0][1])}</tspan>
        </text>
      </g>
    );
  }

  return (
    <>
      {line(a, b, ab, false)}
      {both && line(b, a, ba, true)}
    </>
  );
}

function DiagonalControl({ x, name, value, onChange }: {
  x: number; name: "a" | "d"; value: number; onChange: (v: number) => void;
}) {
  return (
    <g>
      <T x={x + 90} y={259} bold color={C.point}>{name} = {es(value)}</T>
      <line x1={x} x2={x + 180} y1={278} y2={278} stroke={C.muted} strokeWidth={2} />
      {[-3, -2, -1, 0, 1, 2, 3].map((n) => (
        <Tap key={n} label={`Elegir ${name} igual a ${n}`} pressed={n === value} onTap={() => onChange(n)}>
          <g transform={`translate(${x + (n + 3) * 30} 0)`}>
            <rect x={-14} y={265} width={28} height={48} fill="transparent" />
            <line x1={0} x2={0} y1={274} y2={282} stroke={C.muted} strokeWidth={1.5} />
            <T x={0} y={304} bold={n === value} color={n === value ? C.point : C.ink}>{es(n)}</T>
          </g>
        </Tap>
      ))}
      <DraggablePoint x={x + (value + 3) * 30} y={278} label={`Elemento ${name}`} color={C.point} step={30}
        onMove={(mx) => onChange(clamp((mx - x) / 30 - 3, value, -3, 3))} />
    </g>
  );
}

export function M05Propiedades() {
  return (
    <FnLesson<S05>
      id="n2b-05"
      level={LEVEL}
      title="Propiedades del producto de matrices"
      initial={{ a: 2, d: 1, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<S05>;
        return { a: clamp(r.a, 2, -3, 3), d: clamp(r.d, 1, -3, 3), checked: r.checked === true };
      }}
      check={(s) => checkConmuta(s.a, s.d)}
      theory={[
        {
          eyebrow: "El orden de los factores",
          title: "¿Por qué AB y BA pueden ser distintos?",
          say: "Compara la primera fila de la matriz de la izquierda y la segunda columna de la derecha. ¿Qué ocurre al intercambiar los factores?",
          doubt: ["¿Puedo cambiar los paréntesis?", "Sí. Por la propiedad asociativa, (AB)C = A(BC) cuando los productos existen. En ambos casos las matrices siguen en el orden A, B, C."],
          text: [
            <div key="0">
                <p>La propiedad asociativa permite cambiar los paréntesis, (AB)C = A(BC). ¿Qué pasa si cambiamos el orden? Dos matrices <strong>conmutan</strong> si AB = BA.</p>
              <p style={{ marginTop: "0.65em" }}><strong>Ejemplo.</strong> En AB, la <strong style={{ color: BLUE }}>primera fila de A</strong> y la <strong style={{ color: C.secant }}>segunda columna de B</strong> dan un 1 en la esquina superior derecha.</p>
            </div>,
            <p key="1">Al invertir el orden, usamos la primera fila de B y la segunda columna de A. Obtenemos un 2. Basta esa diferencia para que <strong>AB&nbsp;≠&nbsp;BA</strong>.</p>,
            <div key="2">
              <p>Esto importa al desarrollar un cuadrado. Al distribuir los factores aparecen AB y BA. Solo si conmutan podemos sustituir su suma por 2AB.</p>
              <Formula tex="(A+B)^2=A^2+AB+BA+B^2" />
            </div>,
          ],
          draw: (beat) => (
            <Svg label="La esquina superior derecha de AB y BA">
              <CompareProducts a={SHEAR} b={diagonal(2, 1)} both={beat >= 1} />
            </Svg>
          ),
        },
        {
          eyebrow: "Dimensiones",
          title: "¿Hace falta calcular los dos productos?",
          say: "Antes de multiplicar, compara las dimensiones. Si los productos van a tener distinto tamaño, ya sabes que no serán iguales.",
          doubt: ["¿Puede existir solo uno de los productos?", "Sí. Con A de 2 × 3 y B de 3 × 4 existe AB. En BA las 4 columnas de B no encajan con las 2 filas de A."],
          text: [
            <div key="0">
              <p>Si dos matrices tienen <strong>dimensiones distintas</strong>, no pueden ser iguales. A veces basta contar las filas y columnas para descartar que dos matrices conmuten.</p>
              <p style={{ marginTop: "0.65em" }}><strong>Ejemplo.</strong> En AB, cada fila de A y cada columna de B tienen dos números. El producto conserva las <strong style={{ color: BLUE }}>3 filas de A</strong> y las <strong style={{ color: C.secant }}>3 columnas de B</strong>.</p>
            </div>,
            <p key="1">En BA, cada pareja de fila y columna tiene tres números. Ahora se conservan las <strong style={{ color: BLUE }}>2 filas de B</strong> y las <strong style={{ color: C.secant }}>2 columnas de A</strong>.</p>,
            <Note key="2" tone="blue">AB es de 3 × 3 y BA es de 2 × 2. El tamaño ya nos dice que AB ≠ BA, sin necesidad de calcular las demás casillas.</Note>,
          ],
          draw: (beat) => (
            <Svg label="Dimensiones de AB y BA">
              <g transform="translate(0 77)"><ProductLine a={tall} b={wide} /></g>
              {beat >= 1 && <g transform="translate(0 239)"><ProductLine a={tall} b={wide} reverse /></g>}
            </Svg>
          ),
        },
        {
          eyebrow: "Casos especiales",
          title: "¿Cuándo se conserva el resultado?",
          say: "Multiplicar por la identidad deja la matriz igual. Con un múltiplo de la identidad, todos los elementos cambian por el mismo factor.",
          doubt: ["¿También conmutan dos diagonales?", "Sí, si tienen el mismo orden. Cada entrada de la diagonal se multiplica por la que ocupa su misma posición y los demás elementos siguen siendo cero."],
          text: [
            <p key="0">Volvamos a la matriz A del primer ejemplo. Esta vez usamos como B la <strong>identidad</strong>. Multiplicar por ella conserva todas las entradas de A. Por eso AI = IA = A.</p>,
            <p key="1">Ahora B = 2I. En AB se duplican las columnas de A. En BA se duplican las filas. De las dos formas se duplica cada elemento.</p>,
            <div key="2">
              <p>Esto funciona con cualquier número k y cualquier matriz cuadrada A del mismo orden que I. Si B = kI, el producto en ambos órdenes es kA.</p>
              <Formula tex="A(kI)=(kI)A=kA" />
              <p>En el dibujo, k = −1. Cada elemento de A cambia de signo.</p>
            </div>,
          ],
          draw: (beat) => {
            const k = [1, 2, -1][beat]!;
            return (
              <Svg label="Producto por un múltiplo de la identidad">
                <CompareProducts a={SHEAR} b={diagonal(k, k)} />
                <T x={240} y={312} color={C.tangent} bold>{["AB = BA = A", "AB = BA = 2A", "AB = BA = −A"][beat]}</T>
              </Svg>
            );
          },
        },
      ]}
      reto={{
        title: "Haz que AB y BA coincidan",
        say: "Modifica la diagonal de B. Observa cómo cambia la esquina superior derecha en cada producto y busca una pareja de valores que haga iguales las dos matrices.",
        hint: "Mueve solo a y observa cuál de las dos esquinas cambia. Después haz lo mismo con d.",
        lead: (
          <>
            A se mantiene fija. En la diagonal de B, <strong>a</strong> ocupa la esquina superior izquierda y <strong>d</strong> la inferior derecha.
            <br /><br />
            Elige los valores en las rectas o arrastra los puntos. Compara las dos cuentas y consigue que <strong>AB = BA</strong>.
          </>
        ),
        draw: (s, set) => (
          <Svg label="Reto: producto que conmuta" group>
            <CompareProducts a={SHEAR} b={diagonal(s.a, s.d)} challenge />
            <DiagonalControl x={32} name="a" value={s.a} onChange={(a) => set((q) => ({ ...q, a }))} />
            <DiagonalControl x={268} name="d" value={s.d} onChange={(d) => set((q) => ({ ...q, d }))} />
          </Svg>
        ),
      }}
    />
  );
}

/* ── n2b-06 · Potencias de una matriz ── */
function PowerProduct({ beat }: { beat: number }) {
  const [[row, col], select] = useState<[number, number]>([1, 1]);
  const a: M2 = [[1, 2], [3, 4]];
  const right = beat === 2 ? mul2(a, a) : a;
  const result = mul2(a, right);
  const props = { y: 110, rows: 2, cols: 2 };
  if (!beat) return (
    <Svg label="Matriz A">
      <T x={240} y={90} bold>A</T>
      <Mat {...props} x={192} cell={m2cell(a)} />
    </Svg>
  );
  return (
    <Svg label={beat === 1 ? "Producto de A por A" : "Producto de A por A al cuadrado"} group>
      <T x={240} y={38} size={17} bold>Pulsa una casilla del resultado para ver la cuenta</T>
      <T x={80} y={90} bold>A</T>
      <T x={240} y={90} bold>{beat === 1 ? "A" : "A²"}</T>
      <T x={400} y={90} bold>{beat === 1 ? "A²" : "A³"}</T>
      <Mat {...props} x={32} cell={m2cell(a)} lit={(i) => i === row} cellColor={(i, j) => i === row ? pairColors[j - 1] : undefined} />
      <T x={160} y={154} bold>·</T>
      <Mat {...props} x={192} cell={m2cell(right)} lit={(_, j) => j === col} cellColor={(i, j) => j === col ? pairColors[i - 1] : undefined} />
      <T x={320} y={154} bold>=</T>
      <Mat {...props} x={352} cell={m2cell(result)} lit={(i, j) => i === row && j === col}
        onTap={(i, j) => select([i, j])} name={(i, j) => `Resultado, fila ${i}, columna ${j}`} />
      <DotProduct row={row} col={col} left={a} right={right} result={result[row - 1]![col - 1]!} />
    </Svg>
  );
}

export function DotProduct({ row, col, left, right, result, ink = C.point }: {
  row: number; col: number; left: number[][]; right: number[][]; result: number; ink?: string;
}) {
  return (
    <g aria-live="polite">
      <T x={240} y={231} color={C.muted}>Fila {row} × columna {col}</T>
      <T x={240} y={268} size={20} bold>
        {left[row - 1]!.map((a, k) => (
          <tspan key={k}>{k > 0 && " + "}<tspan fill={pairColors[k]}>{a} · {right[k]![col - 1]}</tspan></tspan>
        ))}
        {" = "}<tspan fill={ink}>{result}</tspan>
      </T>
    </g>
  );
}

type S06 = { n: string; checked: boolean };
const FLAG: [number, number][] = [
  [0, 0],
  [0, 3],
  [2, 3],
  [2, 2],
  [0, 2],
];
export const Flag = ({ plot, m, color, dashed = false }: { plot: Plot; m: M2; color: string; dashed?: boolean }) => (
  <polyline
    points={FLAG.map(([x, y]) => `${plot.x(m[0][0] * x + m[0][1] * y)},${plot.y(m[1][0] * x + m[1][1] * y)}`).join(" ")}
    fill="none"
    stroke={color}
    strokeWidth={3}
    strokeDasharray={dashed ? "6 5" : undefined}
    pointerEvents="none"
  />
);
function rotationExponent(value: string) {
  const n = Number(value);
  return /^\d+$/.test(value) && Number.isSafeInteger(n) && n > 0 ? n : null;
}

function rotationMatrixTex(n: number) {
  const [[a, b], [c, d]] = pow2(ROT, n % 4);
  return `=\\begin{pmatrix}${a}&${b}\\\\${c}&${d}\\end{pmatrix}`;
}

function RotationPlane({ label, n, color }: { label: string; n: number | null; color: string }) {
  return (
    <CartesianPlane label={label} xMin={-4} xMax={4} yMin={-4} yMax={4} equalScale>
      {(plot) => (
        <>
          <Flag plot={plot} m={pow2(ROT, 0)} color={C.muted} dashed />
          {n !== null && <Flag plot={plot} m={pow2(ROT, n % 4)} color={color} />}
        </>
      )}
    </CartesianPlane>
  );
}

export function M06Potencias() {
  return (
    <FnLesson<S06>
      id="n2b-06"
      level={LEVEL}
      title="Potencias de una matriz"
      initial={{ n: "1", checked: false }}
      validate={(raw) => {
        const { n, checked } = (raw as { n?: unknown; checked?: unknown } | null) ?? {};
        const draft = typeof n === "number" ? String(n) : n;
        return { n: typeof draft === "string" ? draft : "1", checked: checked === true };
      }}
      check={(s) => {
        const n = rotationExponent(s.n);
        if (n === null) return { ok: false, message: "Escribe un exponente entero positivo." };
        const { ok, message } = checkPotencia(n);
        return { ok, message: <MathRenderer text={message} /> };
      }}
      theory={[
        {
          eyebrow: "Método general",
          title: "Calcular potencias con productos de matrices",
          say: "Para una matriz cuadrada, A² es A por A. Para obtener A³, multiplica A por la matriz A² que acabas de calcular. En cada paso se usa el producto habitual, fila por columna.",
          doubt: ["¿Cómo calculo A⁴?", "Multiplica A por A³. En general, si ya tienes Aⁿ, obtienes Aⁿ⁺¹ con el producto A · Aⁿ."],
          text: [
            <p key="0">Si A es cuadrada, <strong>Aⁿ</strong> es el producto de n copias de A. Vamos a calcular el cuadrado y el cubo de la matriz del dibujo.</p>,
            <div key="1">
              <Formula tex={"A^2=A\\cdot A"} />
              <p>Para hallar la casilla superior izquierda, cruza la primera fila del primer factor con la primera columna del segundo. Multiplica los números por parejas y suma. Repite con las demás filas y columnas.</p>
            </div>,
            <div key="2">
              <Formula tex={"A^3=A\\cdot A^2"} />
              <p>Usa A² como segundo factor y vuelve a multiplicar fila por columna. Para hallar A⁴, sigue con A · A³. Puedes continuar así con cualquier matriz cuadrada.</p>
            </div>,
          ],
          draw: (beat) => <PowerProduct key={beat} beat={beat} />,
        },
        {
          eyebrow: "Una propiedad especial",
          title: "Una matriz con potencias que se repiten",
          say: "Esta matriz es un caso especial porque su cuarta potencia es la identidad. A partir de ahí, al multiplicar otra vez por A, volvemos a A y se repiten los mismos productos.",
          doubt: ["¿Cómo se comprueba con matrices?", "Al multiplicar A por A sale −I. Su cuadrado es I, así que A⁴ = (A²)² = I."],
          text: [
            <div key="0">
              <p>Esta matriz A es un <strong>caso especial</strong> porque A⁴ da la matriz identidad I. Para ver por qué, fíjate en la bandera. Cada vez que aplicamos A, gira 90° en sentido antihorario. El trazo gris marca su posición inicial.</p>
              <Formula tex={"A=\\begin{pmatrix}0&-1\\\\1&0\\end{pmatrix}"} />
            </div>,
            <p key="1">Al multiplicar A por A obtenemos A² = −I. En el dibujo, eso equivale a dos giros de 90°, es decir, media vuelta.</p>,
            <div key="2">
              <p>Al aplicar A cuatro veces, damos una vuelta completa y la bandera vuelve al inicio. Por eso A⁴ = I. La siguiente potencia es A⁵ = A · I = A, así que volvemos a empezar la misma secuencia.</p>
              <Note tone="blue">La repetición depende de la matriz. Por ejemplo, si B = 2I, sus potencias son 2I, 4I, 8I… y siguen creciendo.</Note>
            </div>,
          ],
          draw: (beat) => <RotationPlane label="Bandera transformada por potencias de un giro" n={[1, 2, 4][beat]!} color={BLUE} />,
        },
        {
          eyebrow: "Aplicar el ciclo",
          title: "Calcular A⁵⁰ para el giro de 90°",
          say: "Para esta matriz, A⁴ es la identidad. Como 50 es 4 por 12 más 2, podemos agrupar 12 vueltas completas y quedarnos con A².",
          doubt: ["¿Y A⁹⁷?", "97 = 4 · 24 + 1, así que queda un solo cuarto de vuelta y A⁹⁷ = A."],
          text: [
            <p key="0">Con la misma matriz del giro, queremos hallar <strong>A⁵⁰</strong>. Podemos agrupar las copias de A de cuatro en cuatro porque sabemos que A⁴ = I.</p>,
            <div key="1">
              <p>Al dividir 50 entre 4 quedan 12 grupos completos y sobran 2 copias de A.</p>
              <Formula tex={"A^{50}=(A^4)^{12}\\cdot A^2"} />
            </div>,
            <p key="2">Cada grupo aporta la identidad. Solo quedan dos cuartos de vuelta, es decir, 180°. Por eso A⁵⁰ = A² = −I.</p>,
          ],
          draw: () => <RotationPlane label="Giro de 180 grados" n={2} color={RED} />,
        },
      ]}
      reto={{
        eyebrow: "Explora las potencias",
        title: "volver al principio",
        say: "Escribe un exponente positivo para ver cómo cambian la matriz y la bandera. Busca el menor exponente que devuelve la bandera al inicio.",
        hint: "Cada copia de A añade un giro de 90°.",
        lead: <>Prueba exponentes y busca el <strong>menor entero positivo</strong> que devuelve la bandera a su posición inicial.</>,
        controls: (s, set) => {
          const n = rotationExponent(s.n);
          const invalid = s.n !== "" && n === null;
          return (
            <div data-notebook-interactive="true">
              <div className="nb-editable-power">
                <MathRenderer text="$A$" />
                <sup>
                  <input
                    aria-label="Exponente n"
                    aria-invalid={invalid || undefined}
                    inputMode="numeric"
                    size={Math.max(1, Math.min(s.n.length, 16))}
                    value={s.n}
                    onChange={(event) => {
                      const value = event.target.value;
                      set(() => ({ n: value, checked: false }));
                    }}
                  />
                </sup>
                <span aria-live="polite">
                  <MathRenderer text={n === null ? "$=\\cdots$" : `$${rotationMatrixTex(n)}$`} />
                </span>
              </div>
              {n === null && <p>Escribe un entero positivo.</p>}
            </div>
          );
        },
        draw: (s, _set, ink) => <RotationPlane label="Reto: potencias de un giro" n={rotationExponent(s.n)} color={ink} />,
      }}
    />
  );
}


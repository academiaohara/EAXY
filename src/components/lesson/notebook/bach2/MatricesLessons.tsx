"use client";

import { DraggablePoint, Formula, Note, type Plot } from "../primitives";
import { C } from "../kit";
import { Tap, toggle } from "../eso4a/probabilidad-dibujo";
import { FnLesson, Graph } from "../bach1/FuncionesLessons";
import { BLUE, RED, Svg, T, clamp, isStr, pick } from "../bach1/ProbabilidadLessons";
import { A03, B03, C03, ROT, checkConmuta, checkEscalar, checkIndices, checkPotencia, checkTriangular, es, mul2, pow2, type M2 } from "./mat2b";

export const LEVEL = "2.º de Bachillerato";
const SUB = "₀₁₂₃₄₅";

/** Matriz dibujada con paréntesis. `cell(i, j)` usa índices desde 1. */
export function Mat({ x, y, rows, cols, cell, cw = 48, ch = 38, lit, color = C.point, onTap, name }: { x: number; y: number; rows: number; cols: number; cell: (i: number, j: number) => string; cw?: number; ch?: number; lit?: (i: number, j: number) => boolean; color?: string; onTap?: (i: number, j: number) => void; name?: (i: number, j: number) => string }) {
  const H = rows * ch;
  const W = cols * cw;
  return (
    <g>
      <g pointerEvents="none">
        <path d={`M${x + 8},${y - 4} Q${x - 8},${y + H / 2} ${x + 8},${y + H + 4}`} fill="none" stroke={C.ink} strokeWidth={2} />
        <path d={`M${x + W - 8},${y - 4} Q${x + W + 8},${y + H / 2} ${x + W - 8},${y + H + 4}`} fill="none" stroke={C.ink} strokeWidth={2} />
      </g>
      {Array.from({ length: rows }, (_, r) =>
        Array.from({ length: cols }, (_, c) => {
          const i = r + 1,
            j = c + 1;
          const on = lit?.(i, j) ?? false;
          const box = (
            <g>
              <rect x={x + c * cw + 4} y={y + r * ch + 3} width={cw - 8} height={ch - 6} rx={7} fill={on ? `${color}33` : onTap ? "#fffef7" : "transparent"} stroke={on ? color : onTap ? "#c9d3e0" : "none"} strokeWidth={on ? 2.2 : 1} />
              <T x={x + c * cw + cw / 2} y={y + r * ch + ch / 2 + 5} size={15} bold={on} color={on ? color : C.ink}>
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
          eyebrow: "Explicar · tabla",
          title: "Ordenar datos en una tabla",
          say: "Una matriz de orden m × n son números dispuestos en m filas y n columnas. Se nombra con mayúscula y sus elementos con minúscula y dos subíndices.",
          doubt: ["¿Qué orden tiene la de los juguetes?", "2 × 3: dos semanas (filas) y tres tipos (columnas)."],
          text: [<p key="0">Juguetes recogidos: 2 semanas, 3 tipos.</p>, <Formula key="1" tex="A = \begin{pmatrix} 35 & 24 & 33 \\ 28 & 18 & 37 \end{pmatrix}" />, <p key="2">Dimensión 2 × 3: 6 elementos.</p>],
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
          eyebrow: "Explicar · elementos",
          title: "El elemento aᵢⱼ",
          say: "aᵢⱼ es el elemento de la fila i y la columna j. Siempre va primero la fila.",
          doubt: ["¿Y si me lío?", "«Fila antes que columna», como en las coordenadas de una tabla: primero bajas, luego vas a la derecha."],
          text: [<p key="0">a₁₃ = 33: fila 1, columna 3.</p>, <p key="1">a₂₁ = 28: fila 2, columna 1.</p>, <Formula key="2" tex="A = (a_{ij})_{m \times n}" />],
          draw: (beat) => (
            <Svg label="Elementos de la matriz">
              <Mat x={164} y={84} rows={2} cols={3} cw={64} ch={44} cell={(i, j) => `${toys[i - 1]![j - 1]}`} lit={(i, j) => (beat === 0 ? i === 1 && j === 3 : i === 2 && j === 1)} />
              <T x={260} y={210} bold color={C.point}>{beat === 0 ? "a₁₃ = 33" : "a₂₁ = 28"}</T>
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · igualdad",
          title: "Cuándo dos matrices son iguales",
          say: "A = B si tienen la misma dimensión y coinciden elemento a elemento. Cada igualdad de matrices son tantas ecuaciones como elementos.",
          doubt: ["¿Y si tienen distinta dimensión?", "Nunca son iguales, aunque se parezcan."],
          text: [<Formula key="0" tex="\begin{pmatrix} a & -1 \\ 1 & y \end{pmatrix} = \begin{pmatrix} 3 & b \\ x & 5 \end{pmatrix}" />, <p key="1">a = 3, b = −1, x = 1, y = 5.</p>, <Note key="2" tone="blue">Una ecuación por posición.</Note>],
          draw: (beat) => (
            <Svg label="Dos matrices iguales">
              <Mat x={60} y={110} rows={2} cols={2} cell={(i, j) => [["a", "−1"], ["1", "y"]][i - 1]![j - 1]!} lit={(i, j) => beat >= 1 && (i + j) % 2 === 0} />
              <T x={190} y={154} size={22} bold>=</T>
              <Mat x={230} y={110} rows={2} cols={2} cell={(i, j) => [["3", "b"], ["x", "5"]][i - 1]![j - 1]!} lit={(i, j) => beat >= 1 && (i + j) % 2 === 0} />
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
            Toca las casillas de <strong>a₁₃</strong>, <strong>a₂₁</strong> y <strong>a₃₂</strong>.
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
          eyebrow: "Explicar · forma",
          title: "Fila, columna, cuadrada",
          say: "Una matriz fila tiene una sola fila; una columna, una sola columna. Es cuadrada si tiene tantas filas como columnas.",
          doubt: ["¿Qué es la diagonal principal?", "En una cuadrada, los aᵢᵢ: de arriba a la izquierda a abajo a la derecha."],
          text: [<p key="0">Fila: 1 × n. Columna: m × 1.</p>, <p key="1">Cuadrada de orden n: n × n.</p>, <p key="2">Diagonal principal: i = j. Secundaria: i + j = n + 1.</p>],
          draw: (beat) => (
            <Svg label="Matriz cuadrada y sus diagonales">
              <Mat x={160} y={70} rows={3} cols={3} cw={54} ch={50} cell={(i, j) => `${(i * 3 + j) % 7}`} lit={(i, j) => (beat === 1 ? i === j : beat >= 2 ? i + j === 4 : false)} color={beat >= 2 ? C.secant : C.point} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · ceros",
          title: "Triangular, diagonal, escalar, identidad",
          say: "Triangular superior: ceros debajo de la diagonal. Diagonal: ceros fuera de ella. Escalar: diagonal con todos iguales. Identidad: escalar con unos.",
          doubt: ["¿Cada tipo contiene al siguiente?", "Sí: la identidad es escalar, la escalar es diagonal y la diagonal es triangular."],
          text: [<Formula key="0" tex="\begin{pmatrix} 1 & 2 & 3 \\ 0 & 4 & -1 \\ 0 & 0 & 2 \end{pmatrix}" />, <Formula key="1" tex="\begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix}" />, <Formula key="2" tex="I = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}" />],
          draw: (beat) => (
            <Svg label="Tipos de matrices cuadradas">
              <Mat x={150} y={70} rows={3} cols={3} cw={54} ch={50} cell={(i, j) => (beat === 0 ? (i > j ? "0" : `${i + j}`) : beat === 1 ? (i === j ? "2" : "0") : i === j ? "1" : "0")} lit={(i, j) => (beat === 0 ? i > j : i !== j)} color={RED} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · contar",
          title: "¿Cuántos ceros?",
          say: "Debajo de la diagonal de una cuadrada de orden n hay 1 + 2 + … + (n − 1) posiciones.",
          doubt: ["¿Y en orden 4?", "1 + 2 + 3 = 6 ceros; quedan 16 − 6 = 10 elementos."],
          text: [<p key="0">Orden 3: 1 + 2 = 3.</p>, <p key="1">Orden 4: 1 + 2 + 3 = 6.</p>, <Formula key="2" tex="\tfrac{n(n-1)}{2}" />],
          draw: () => (
            <Svg label="Posiciones debajo de la diagonal">
              <Mat x={150} y={60} rows={4} cols={4} cw={48} ch={48} cell={(i, j) => (i > j ? "0" : "·")} lit={(i, j) => i > j} color={RED} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "una triangular superior",
        say: "Toca las casillas que tienen que valer 0 para que la matriz de orden 4 sea triangular superior.",
        hint: "Superior: los ceros quedan por debajo de la diagonal principal.",
        lead: (
          <>
            Toca las casillas que deben ser <strong>0</strong> para que la matriz sea <strong>triangular superior</strong>.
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
          eyebrow: "Explicar · suma",
          title: "Suma elemento a elemento",
          say: "Dos matrices de la misma dimensión se suman sumando los elementos que ocupan la misma posición.",
          doubt: ["¿Qué propiedades tiene?", "Las de la suma de números: asociativa, conmutativa, neutro O y opuesta −A."],
          text: [<Formula key="0" tex="c_{ij} = a_{ij} + b_{ij}" />, <p key="1">Solo si tienen la misma dimensión.</p>, <Formula key="2" tex="A + (-A) = O" />],
          draw: (beat) => (
            <Svg label="Suma de dos matrices">
              <Mat x={20} y={110} rows={2} cols={2} cell={m2cell(A03)} lit={(i, j) => beat >= 1 && i === 1 && j === 1} />
              <T x={132} y={154} size={20} bold>+</T>
              <Mat x={160} y={110} rows={2} cols={2} cell={m2cell(B03)} lit={(i, j) => beat >= 1 && i === 1 && j === 1} />
              <T x={272} y={154} size={20} bold>=</T>
              {beat >= 2 && <Mat x={300} y={110} rows={2} cols={2} cell={m2cell(add(A03, B03))} lit={(i, j) => i === 1 && j === 1} color={C.tangent} />}
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · escalar",
          title: "Producto por un número",
          say: "Un número k multiplica a todos los elementos de la matriz.",
          doubt: ["¿Qué propiedades cumple?", "k(A + B) = kA + kB, (k + l)A = kA + lA, k(lA) = (kl)A y 1 · A = A."],
          text: [<Formula key="0" tex="kA = (k\,a_{ij})" />, <Formula key="1" tex="3\begin{pmatrix} 1 & 2 \\ -1 & 0 \end{pmatrix} = \begin{pmatrix} 3 & 6 \\ -3 & 0 \end{pmatrix}" />, <Note key="2" tone="blue">Todos, no solo una fila.</Note>],
          draw: (beat) => (
            <Svg label="Producto por un número">
              <T x={70} y={154} size={22} bold color={C.point}>3 ·</T>
              <Mat x={100} y={110} rows={2} cols={2} cell={m2cell(A03)} />
              <T x={222} y={154} size={20} bold>=</T>
              {beat >= 1 && <Mat x={250} y={110} rows={2} cols={2} cell={m2cell(scale(3, A03))} lit={() => true} color={C.point} />}
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · combinar",
          title: "Combinaciones lineales",
          say: "Con suma y producto por números se forman expresiones como 2A + B − 5C: se calcula posición a posición.",
          doubt: ["¿Por qué posición a posición?", "Cada posición es independiente: en cada una se hace la misma cuenta con números."],
          text: [<Formula key="0" tex="2A + B - 5C" />, <p key="1">Elemento (1, 1): 2a₁₁ + b₁₁ − 5c₁₁.</p>, <Note key="2" tone="green">Una cuenta por casilla.</Note>],
          draw: () => (
            <Svg label="Combinación lineal">
              <Mat x={60} y={110} rows={2} cols={2} cell={m2cell(scale(2, A03))} />
              <T x={172} y={154} size={20} bold>+</T>
              <Mat x={200} y={110} rows={2} cols={2} cell={m2cell(B03)} />
              <T x={312} y={154} size={20} bold>= …</T>
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "el número que falta",
        say: "Mueve k hasta que kA + B sea la matriz C de la derecha.",
        hint: "Mira el elemento (1, 2): k · 2 + 0 = −4.",
        lead: (
          <>
            Arrastra <strong>k</strong> hasta que <strong>kA + B = C</strong>. Las casillas que ya coinciden se ponen verdes.
          </>
        ),
        draw: (s, set, ink) => {
          const R = add(scale(s.k, A03), B03);
          return (
            <Svg label="Reto: producto por un número" group>
              <g pointerEvents="none">
                <T x={60} y={60} size={13} color={C.muted}>A</T>
                <T x={180} y={60} size={13} color={C.muted}>B</T>
                <T x={400} y={60} size={13} color={C.muted}>C</T>
              </g>
              <Mat x={20} y={70} rows={2} cols={2} cw={40} ch={34} cell={m2cell(A03)} />
              <Mat x={140} y={70} rows={2} cols={2} cw={40} ch={34} cell={m2cell(B03)} />
              <Mat x={360} y={70} rows={2} cols={2} cw={40} ch={34} cell={m2cell(C03)} />
              <T x={150} y={190} size={16} bold color={ink}>{`${es(s.k)}·A + B =`}</T>
              <Mat x={220} y={160} rows={2} cols={2} cw={52} ch={40} cell={m2cell(R)} lit={() => true} color={ink} />
              <g pointerEvents="none">
                {[0, 1].map((i) => [0, 1].map((j) => (R[i]![j] === C03[i]![j] ? <circle key={`${i}${j}`} cx={220 + j * 52 + 26} cy={160 + i * 40 + 20} r={18} fill="none" stroke={C.tangent} strokeWidth={2.4} /> : null)))}
              </g>
              <Slider y={280} min={-4} max={4} value={s.k} label="Número k" color={ink} text={`k = ${es(s.k)}`} onChange={(k) => set((q) => ({ ...q, k }))} />
            </Svg>
          );
        },
      }}
    />
  );
}

/* ── n2b-05 · Propiedades del producto ── */
type S05 = { a: number; d: number; checked: boolean };
export const SHEAR: M2 = [
  [1, 1],
  [0, 1],
];
export function M05Propiedades() {
  return (
    <FnLesson<S05>
      id="n2b-05"
      level={LEVEL}
      title="Propiedades del producto: no conmuta"
      initial={{ a: 2, d: 1, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<S05>;
        return { a: clamp(r.a, 2, -3, 3), d: clamp(r.d, 1, -3, 3), checked: r.checked === true };
      }}
      check={(s) => checkConmuta(s.a, s.d)}
      theory={[
        {
          eyebrow: "Explicar · propiedades",
          title: "Lo que sí cumple y lo que no",
          say: "El producto de matrices es asociativo y distributivo y tiene neutro I. Pero en general AB ≠ BA.",
          doubt: ["¿Y AB = O?", "No obliga a que A o B sean nulas: el producto de matrices tiene divisores de cero."],
          text: [<Formula key="0" tex="A(BC) = (AB)C \qquad AI = IA = A" />, <Formula key="1" tex="AB \neq BA" />, <Formula key="2" tex="(A + B)^2 = A^2 + AB + BA + B^2" />],
          draw: (beat) => (
            <Svg label="Dos productos distintos">
              <T x={90} y={80} bold>AB</T>
              <Mat x={40} y={100} rows={2} cols={2} cell={m2cell(mul2(SHEAR, [[2, 0], [0, 1]]))} />
              <T x={330} y={80} bold>BA</T>
              {beat >= 1 && <Mat x={280} y={100} rows={2} cols={2} cell={m2cell(mul2([[2, 0], [0, 1]], SHEAR))} lit={(i, j) => i === 1 && j === 2} color={RED} />}
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · dimensiones",
          title: "AB y BA pueden ni parecerse",
          say: "Si A es 3 × 2 y B es 2 × 3, AB es 3 × 3 y BA es 2 × 2: ni siquiera tienen la misma dimensión.",
          doubt: ["¿Cuándo se pueden multiplicar?", "Si las columnas de la primera coinciden con las filas de la segunda."],
          text: [<p key="0">A: 3 × 2. B: 2 × 3.</p>, <p key="1">AB: 3 × 3.</p>, <p key="2">BA: 2 × 2.</p>],
          draw: (beat) => (
            <Svg label="Productos de distinta dimensión">
              <Mat x={40} y={60} rows={3} cols={3} cw={44} ch={40} cell={(i, j) => `${[[4, -6, -1], [8, 13, 13], [0, 20, 12]][i - 1]![j - 1]}`} />
              {beat >= 1 && <Mat x={300} y={80} rows={2} cols={2} cw={44} ch={40} cell={(i, j) => `${[[2, 1], [10, 27]][i - 1]![j - 1]}`} color={RED} lit={() => true} />}
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · conmutar",
          title: "Matrices que sí conmutan",
          say: "Hay parejas que conmutan: por ejemplo, cualquier matriz con la identidad, o con un múltiplo de ella, kI.",
          doubt: ["¿Por qué kI?", "Multiplicar por kI es multiplicar por el número k, y eso conmuta con todo."],
          text: [<Formula key="0" tex="A\,(kI) = (kI)\,A = kA" />, <p key="1">Dos matrices diagonales también conmutan.</p>, <Note key="2" tone="green">Si conmutan, vuelven los productos notables.</Note>],
          draw: () => (
            <Svg label="Matriz escalar">
              <Mat x={180} y={100} rows={2} cols={2} cell={(i, j) => (i === j ? "k" : "0")} lit={(i, j) => i === j} color={C.tangent} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "hacer que conmuten",
        say: "A es fija. B es diagonal: mueve sus dos elementos hasta que AB = BA.",
        hint: "Compara la casilla (1, 2) de AB y de BA.",
        lead: (
          <>
            A = (1 1; 0 1) y B = (a 0; 0 d). Arrastra <strong>a</strong> y <strong>d</strong> hasta que <strong>AB = BA</strong>.
          </>
        ),
        draw: (s, set, ink) => {
          const B: M2 = [
            [s.a, 0],
            [0, s.d],
          ];
          const AB = mul2(SHEAR, B);
          const BA = mul2(B, SHEAR);
          const diff = (i: number, j: number) => AB[i - 1]![j - 1] !== BA[i - 1]![j - 1];
          return (
            <Svg label="Reto: producto que conmuta" group>
              <g pointerEvents="none">
                <T x={60} y={46} size={13} color={C.muted}>A</T>
                <T x={200} y={46} size={13} color={C.muted}>B</T>
              </g>
              <Mat x={20} y={56} rows={2} cols={2} cw={40} ch={34} cell={m2cell(SHEAR)} />
              <Mat x={160} y={56} rows={2} cols={2} cw={40} ch={34} cell={m2cell(B)} lit={(i, j) => i === j} color={ink} />
              <T x={90} y={170} bold>AB</T>
              <Mat x={40} y={180} rows={2} cols={2} cw={46} ch={36} cell={m2cell(AB)} lit={diff} color={RED} />
              <T x={350} y={170} bold>BA</T>
              <Mat x={300} y={180} rows={2} cols={2} cw={46} ch={36} cell={m2cell(BA)} lit={diff} color={RED} />
              <Slider x0={290} w={150} y={64} min={-3} max={3} value={s.a} label="Elemento a" color={ink} text={`a = ${es(s.a)}`} onChange={(a) => set((q) => ({ ...q, a }))} />
              <Slider x0={290} w={150} y={110} min={-3} max={3} value={s.d} label="Elemento d" color={ink} text={`d = ${es(s.d)}`} onChange={(d) => set((q) => ({ ...q, d }))} />
            </Svg>
          );
        },
      }}
    />
  );
}

/* ── n2b-06 · Potencias de una matriz ── */
type S06 = { n: number; checked: boolean };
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
export function M06Potencias() {
  return (
    <FnLesson<S06>
      id="n2b-06"
      level={LEVEL}
      title="Potencias de una matriz"
      initial={{ n: 1, checked: false }}
      validate={(raw) => ({ n: clamp((raw as Partial<S06>)?.n, 1, 1, 8), checked: (raw as Partial<S06>)?.checked === true })}
      check={(s) => checkPotencia(s.n)}
      theory={[
        {
          eyebrow: "Explicar · patrón",
          title: "Calcular Aⁿ: buscar el patrón",
          say: "Aⁿ es A multiplicada por sí misma n veces. Para n grande se calculan A², A³… hasta ver un patrón.",
          doubt: ["¿Y si se repite?", "Si Aᵏ = I, las potencias se repiten de k en k."],
          text: [<p key="0">A² = A · A.</p>, <p key="1">A³ = A² · A.</p>, <Note key="2" tone="blue">Se busca una regularidad.</Note>],
          draw: (beat) => (
            <Graph label="Bandera transformada por potencias de un giro" x0={-4} x1={4} y0={-4} y1={4}>
              {(plot) => (
                <>
                  <Flag plot={plot} m={[[1, 0], [0, 1]]} color={C.muted} dashed />
                  <Flag plot={plot} m={pow2(ROT, beat + 1)} color={BLUE} />
                </>
              )}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · fórmulas",
          title: "Tres fórmulas útiles",
          say: "Hay potencias con forma conocida: la cizalla suma n en una casilla, la matriz de unos se multiplica por 2 y las diagonales elevan cada elemento.",
          doubt: ["¿Cómo se demuestran?", "Calculando las primeras y comprobando que el patrón se mantiene (inducción)."],
          text: [<Formula key="0" tex="\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}^{n} = \begin{pmatrix} 1 & n \\ 0 & 1 \end{pmatrix}" />, <Formula key="1" tex="\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}^{n} = 2^{n-1}\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}" />, <Formula key="2" tex="\mathrm{diag}(d_1, d_2)^n = \mathrm{diag}(d_1^n, d_2^n)" />],
          draw: (beat) => (
            <Graph label="Cizalla aplicada varias veces" x0={-2} x1={8} y0={-1} y1={5}>
              {(plot) => (
                <>
                  <Flag plot={plot} m={[[1, 0], [0, 1]]} color={C.muted} dashed />
                  <Flag plot={plot} m={pow2(SHEAR, beat + 1)} color={C.secant} />
                </>
              )}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · ciclos",
          title: "Potencias que se repiten",
          say: "Si A⁴ = I, para calcular A⁵⁰ se divide 50 entre 4: A⁵⁰ = (A⁴)¹² · A² = A².",
          doubt: ["¿Y A⁹⁷?", "97 = 4 · 24 + 1: A⁹⁷ = A."],
          text: [<Formula key="0" tex="A^{50} = (A^4)^{12} A^2" />, <p key="1">= A² = −I.</p>, <p key="2">Solo importa el resto de dividir entre 4.</p>],
          draw: () => (
            <Graph label="Giro de 180 grados" x0={-4} x1={4} y0={-4} y1={4}>
              {(plot) => (
                <>
                  <Flag plot={plot} m={[[1, 0], [0, 1]]} color={C.muted} dashed />
                  <Flag plot={plot} m={pow2(ROT, 2)} color={RED} />
                </>
              )}
            </Graph>
          ),
        },
      ]}
      reto={{
        title: "volver al principio",
        say: "A = (0 −1; 1 0) gira el plano. Mueve el exponente n hasta el menor n > 0 con Aⁿ = I: la bandera vuelve a su sitio.",
        hint: "Cada potencia gira 90° más.",
        lead: (
          <>
            A = (0 −1; 1 0). Arrastra <strong>n</strong> hasta el menor n con <strong>Aⁿ = I</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Graph label="Reto: potencias de un giro" x0={-4} x1={4} y0={-4.5} y1={4}>
            {(plot) => {
              const u = plot.x(1) - plot.x(0);
              const P = pow2(ROT, s.n);
              return (
                <>
                  <Flag plot={plot} m={[[1, 0], [0, 1]]} color={C.muted} dashed />
                  <Flag plot={plot} m={P} color={ink} />
                  <text x={plot.left + 8} y={plot.top + 20} fontSize={14} fontWeight={700} fill={ink} pointerEvents="none">
                    {`n = ${s.n}: (${es(P[0][0])} ${es(P[0][1])}; ${es(P[1][0])} ${es(P[1][1])})`}
                  </text>
                  <line x1={plot.x(-3.5)} x2={plot.x(3.5)} y1={plot.y(-4)} y2={plot.y(-4)} stroke={C.muted} strokeWidth={4} strokeLinecap="round" pointerEvents="none" />
                  <DraggablePoint x={plot.x(-3.5) + (s.n - 1) * u} y={plot.y(-4)} label="Exponente n" color={ink} step={u} onMove={(mx) => set((q) => ({ ...q, n: clamp(1 + Math.round((mx - plot.x(-3.5)) / u), q.n, 1, 8) }))} />
                </>
              );
            }}
          </Graph>
        ),
      }}
    />
  );
}


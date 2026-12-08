"use client";

import type { ReactNode } from "react";
import { DraggablePoint, Formula, Note } from "../primitives";
import { C } from "../kit";
import { Tap } from "../eso4a/probabilidad-dibujo";
import { FnLesson } from "../bach1/FuncionesLessons";
import { BLUE, RED, Svg, T, clamp } from "../bach1/ProbabilidadLessons";
import { LEVEL, Mat, Slider } from "./MatricesLessons";
import { U13, checkAdjunto, checkCizalla, checkDet5, checkEscalarDet, checkFactor, checkLinea, det2, es, type V2 } from "./det2b";

/* ── Plano con la misma escala en los dos ejes ── */
export type Pl = { P: number; ox: number; oy: number };
export const sx = (p: Pl, x: number) => p.ox + x * p.P;
export const sy = (p: Pl, y: number) => p.oy - y * p.P;
export function Plane({ p, children, label, group = false }: { p: Pl; children: ReactNode; label: string; group?: boolean }) {
  const xs = Array.from({ length: Math.floor(220 / p.P) * 2 + 1 }, (_, i) => i - Math.floor(220 / p.P));
  const ys = Array.from({ length: Math.floor(150 / p.P) * 2 + 1 }, (_, i) => i - Math.floor(150 / p.P));
  return (
    <Svg label={label} group={group}>
      <g pointerEvents="none">
        {xs.map((x) => (
          <line key={`x${x}`} x1={sx(p, x)} x2={sx(p, x)} y1={10} y2={310} stroke={x === 0 ? C.muted : "#e3e9f2"} strokeWidth={x === 0 ? 1.6 : 1} />
        ))}
        {ys.map((y) => (
          <line key={`y${y}`} x1={10} x2={470} y1={sy(p, y)} y2={sy(p, y)} stroke={y === 0 ? C.muted : "#e3e9f2"} strokeWidth={y === 0 ? 1.6 : 1} />
        ))}
      </g>
      {children}
    </Svg>
  );
}
export function Arrow({ p, v, color, from = [0, 0] }: { p: Pl; v: V2; color: string; from?: V2 }) {
  const x1 = sx(p, from[0]),
    y1 = sy(p, from[1]),
    x2 = sx(p, from[0] + v[0]),
    y2 = sy(p, from[1] + v[1]);
  const a = Math.atan2(y2 - y1, x2 - x1);
  if (v[0] === 0 && v[1] === 0) return null;
  return (
    <g pointerEvents="none">
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={3} />
      <path d={`M${x2},${y2} l${-11 * Math.cos(a - 0.4)},${-11 * Math.sin(a - 0.4)} M${x2},${y2} l${-11 * Math.cos(a + 0.4)},${-11 * Math.sin(a + 0.4)}`} stroke={color} strokeWidth={3} />
    </g>
  );
}
/** Paralelogramo de las columnas u y v: verde si el determinante es positivo, rojo si es negativo. */
function Para({ p, u, v, ink = C.point, label = true }: { p: Pl; u: V2; v: V2; ink?: string; label?: boolean }) {
  const d = det2(u, v);
  const fill = d > 0 ? C.tangent : d < 0 ? RED : C.muted;
  const pts: V2[] = [
    [0, 0],
    u,
    [u[0] + v[0], u[1] + v[1]],
    v,
  ];
  return (
    <g>
      <polygon points={pts.map(([x, y]) => `${sx(p, x)},${sy(p, y)}`).join(" ")} fill={`${fill}33`} stroke={fill} strokeWidth={1.4} pointerEvents="none" />
      <Arrow p={p} v={u} color={BLUE} />
      <Arrow p={p} v={v} color={ink} />
      {label && (
        <T x={sx(p, (u[0] + v[0]) / 2)} y={sy(p, (u[1] + v[1]) / 2) + 5} size={14} bold color={fill}>
          {es(d)}
        </T>
      )}
    </g>
  );
}

/* ── n2b-13 · Determinantes de orden 2 y 3 ── */
type S13 = { v: V2; checked: boolean };
const P13: Pl = { P: 34, ox: 220, oy: 175 };
export function Dt13Concepto() {
  return (
    <FnLesson<S13>
      id="n2b-13"
      level={LEVEL}
      title="Determinantes de orden 2 y 3: regla de Sarrus"
      initial={{ v: [1, 2], checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<S13>;
        return { v: [clamp(r.v?.[0], 1, -5, 6), clamp(r.v?.[1], 2, -4, 4)], checked: r.checked === true };
      }}
      check={(s) => checkDet5(s.v)}
      theory={[
        {
          eyebrow: "Explicar · orden 2",
          title: "Un número asociado a una matriz cuadrada",
          say: "El determinante de orden 2 es el producto de la diagonal principal menos el de la secundaria. Con las columnas como flechas, mide el área del paralelogramo que forman, con signo.",
          doubt: ["¿Por qué con signo?", "Si la segunda columna queda girando en sentido horario desde la primera, el área cuenta en negativo."],
          text: [<Formula key="0" tex="\begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc" />, <Formula key="1" tex="\begin{vmatrix} 2 & 1 \\ 1 & 3 \end{vmatrix} = 6 - 1 = 5" />, <Note key="2" tone="blue">Área del paralelogramo de las columnas.</Note>],
          draw: (beat) => (
            <Plane p={P13} label="Paralelogramo de las columnas">
              <Para p={P13} u={[2, 1]} v={[1, 3]} label={beat >= 2} />
            </Plane>
          ),
        },
        {
          eyebrow: "Explicar · cero",
          title: "¿Cuándo vale cero?",
          say: "Si las columnas son proporcionales, el paralelogramo se aplasta y el determinante es 0.",
          doubt: ["¿Ejemplo?", "|2 4; 3 6| = 12 − 12 = 0: la segunda columna es el doble de la primera."],
          text: [<Formula key="0" tex="\begin{vmatrix} 2 & k \\ 3 & 6 \end{vmatrix} = 12 - 3k" />, <p key="1">Se anula con k = 4.</p>, <p key="2">Columnas (2, 3) y (4, 6): proporcionales.</p>],
          draw: (beat) => (
            <Plane p={P13} label="Columnas proporcionales">
              <Para p={P13} u={[2, 3]} v={beat >= 2 ? [-2, -3] : [beat >= 1 ? 1 : 0, 2]} />
            </Plane>
          ),
        },
        {
          eyebrow: "Explicar · Sarrus",
          title: "Orden 3: la regla de Sarrus",
          say: "En orden 3 se suman los productos de la diagonal principal y sus dos paralelas, y se restan los de la secundaria y sus paralelas.",
          doubt: ["¿Vale para orden 4?", "No: Sarrus solo sirve para orden 3. Para más, se desarrolla por adjuntos."],
          text: [<p key="0">Tres productos con signo +.</p>, <p key="1">Tres productos con signo −.</p>, <Formula key="2" tex="\begin{vmatrix} 1 & 2 & 3 \\ 4 & 3 & -1 \\ 3 & 4 & 5 \end{vmatrix} = -6" />],
          draw: (beat) => (
            <Svg label="Regla de Sarrus">
              <Mat x={150} y={80} rows={3} cols={3} cw={60} ch={50} cell={(i, j) => es([[1, 2, 3], [4, 3, -1], [3, 4, 5]][i - 1]![j - 1]!)} lit={(i, j) => (beat === 0 ? i === j : beat === 1 ? (j - i + 3) % 3 === 1 : i + j === 4)} color={beat >= 2 ? RED : C.tangent} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "un determinante que valga 5",
        say: "La primera columna es u = (2, 1). Arrastra la punta de la segunda columna hasta que el determinante valga 5.",
        hint: "|A| = 2·v₂ − 1·v₁. El área tiene que ser 5 y el giro, antihorario.",
        lead: (
          <>
            u = (2, 1) fija. Arrastra la punta de <strong>v</strong> hasta que <strong>|A| = 5</strong>. El color indica el signo.
          </>
        ),
        draw: (s, set, ink) => (
          <Plane p={P13} label="Reto: determinante de orden 2" group>
            <Para p={P13} u={U13} v={s.v} ink={ink} />
            <T x={400} y={30} bold color={ink}>{`A = (2 ${es(s.v[0])}; 1 ${es(s.v[1])})`}</T>
            <DraggablePoint x={sx(P13, s.v[0])} y={sy(P13, s.v[1])} label="Punta de la segunda columna" color={ink} step={P13.P} onMove={(mx, my) => set((q) => ({ ...q, v: [clamp(Math.round((mx - P13.ox) / P13.P), q.v[0], -5, 6), clamp(Math.round((P13.oy - my) / P13.P), q.v[1], -4, 4)] }))} />
          </Plane>
        ),
      }}
    />
  );
}

/* ── n2b-14 · Propiedades (I) ── */
type S14 = { k: number; checked: boolean };
const P14: Pl = { P: 26, ox: 240, oy: 150 };
export function Dt14Propiedades1() {
  return (
    <FnLesson<S14>
      id="n2b-14"
      level={LEVEL}
      title="Propiedades (I): traspuesta, factor común y suma de líneas"
      initial={{ k: 1, checked: false }}
      validate={(raw) => ({ k: clamp((raw as Partial<S14>)?.k, 1, -4, 4), checked: (raw as Partial<S14>)?.checked === true })}
      check={(s) => checkFactor(s.k)}
      theory={[
        {
          eyebrow: "Explicar · traspuesta",
          title: "|A| = |Aᵗ|",
          say: "El determinante no cambia al trasponer. Por eso todo lo que se dice de filas vale también para columnas.",
          doubt: ["¿Qué es una línea?", "Una fila o una columna: las propiedades valen para las dos."],
          text: [<Formula key="0" tex="|A| = |A^t|" />, <p key="1">Filas y columnas son intercambiables.</p>, <Note key="2" tone="blue">Las propiedades hablan de «líneas».</Note>],
          draw: () => (
            <Svg label="Una matriz y su traspuesta">
              <Mat x={60} y={110} rows={2} cols={2} cell={(i, j) => `${[[2, 1], [5, 4]][i - 1]![j - 1]}`} />
              <Mat x={300} y={110} rows={2} cols={2} cell={(i, j) => `${[[2, 5], [1, 4]][i - 1]![j - 1]}`} lit={() => true} />
              <T x={240} y={240} bold color={C.point}>Los dos valen 3</T>
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · factor común",
          title: "Multiplicar una línea",
          say: "Si una línea se multiplica por k, el determinante queda multiplicado por k. Al revés: un factor común de una línea se puede sacar fuera.",
          doubt: ["¿Y si multiplico toda la matriz?", "Cada línea saca su k: |kA| = kⁿ|A|."],
          text: [<p key="0">Una línea por k → determinante por k.</p>, <Formula key="1" tex="\begin{vmatrix} 2 & 4 & 6 \\ 1 & 3 & 2 \\ 5 & 1 & 6 \end{vmatrix} = 2\cdot(-18)" />, <Note key="2" tone="green">El paralelogramo se estira en una dirección.</Note>],
          draw: (beat) => (
            <Plane p={P14} label="Estirar una columna">
              <Para p={P14} u={[beat >= 1 ? 4 : 2, 0]} v={[1, 2]} />
            </Plane>
          ),
        },
        {
          eyebrow: "Explicar · suma",
          title: "Una línea que es una suma",
          say: "Si una línea es suma de dos, el determinante se reparte en dos determinantes con las demás líneas iguales.",
          doubt: ["¿Entonces |A + B| = |A| + |B|?", "No: eso partiría todas las líneas a la vez. Solo se puede partir una."],
          text: [<Formula key="0" tex="|u, v + w| = |u, v| + |u, w|" />, <p key="1">Una sola línea se descompone.</p>, <Note key="2" tone="red">|A + B| ≠ |A| + |B|.</Note>],
          draw: () => (
            <Plane p={P14} label="Suma de áreas">
              <Para p={P14} u={[3, 0]} v={[0, 2]} />
              <Para p={P14} u={[3, 0]} v={[1, 3]} ink={C.secant} label={false} />
            </Plane>
          ),
        },
      ]}
      reto={{
        title: "multiplicar una columna",
        say: "El determinante de A vale 4. Multiplica la primera columna por k hasta que el determinante valga −12.",
        hint: "Una columna por k: el determinante queda multiplicado por k.",
        lead: (
          <>
            |A| = 4. Arrastra <strong>k</strong> (multiplica la primera columna) hasta que el determinante valga <strong>−12</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Plane p={P14} label="Reto: factor de una columna" group>
            <Para p={P14} u={[2 * s.k, 0]} v={[1, 2]} ink={ink} />
            <T x={360} y={30} bold color={ink}>{`|A| = 4 · ${es(s.k)} = ${es(4 * s.k)}`}</T>
            <Slider x0={160} w={260} y={292} min={-4} max={4} value={s.k} label="Factor k" color={ink} text={`k = ${es(s.k)}`} onChange={(k) => set((q) => ({ ...q, k }))} />
          </Plane>
        ),
      }}
    />
  );
}

/* ── n2b-15 · Propiedades (II) ── */
type S15 = { k: number; checked: boolean };
const P15: Pl = { P: 24, ox: 240, oy: 160 };
export function Dt15Propiedades2() {
  const u: V2 = [1, 2];
  const v: V2 = [3, 1];
  return (
    <FnLesson<S15>
      id="n2b-15"
      level={LEVEL}
      title="Propiedades (II): permutar, líneas iguales y combinaciones"
      initial={{ k: 0, checked: false }}
      validate={(raw) => ({ k: clamp((raw as Partial<S15>)?.k, 0, -4, 2), checked: (raw as Partial<S15>)?.checked === true })}
      check={(s) => checkCizalla(s.k)}
      theory={[
        {
          eyebrow: "Explicar · permutar",
          title: "Permutar dos líneas",
          say: "Si se intercambian dos líneas paralelas, el determinante cambia de signo: el paralelogramo es el mismo, pero recorrido al revés.",
          doubt: ["¿Y si dos líneas son iguales?", "Al permutarlas no cambia nada, pero debería cambiar de signo: solo puede valer 0."],
          text: [<p key="0">|u, v| = −|v, u|.</p>, <p key="1">Dos líneas iguales: determinante 0.</p>, <Note key="2" tone="red">Mismo área, signo contrario.</Note>],
          draw: (beat) => (
            <Plane p={P15} label="Permutar las columnas">
              {beat >= 1 ? <Para p={P15} u={v} v={u} /> : <Para p={P15} u={u} v={v} />}
            </Plane>
          ),
        },
        {
          eyebrow: "Explicar · dependientes",
          title: "Líneas dependientes",
          say: "Si una línea es combinación de las demás (proporcional, o suma de otras), el determinante es 0.",
          doubt: ["¿Cómo se ve?", "El paralelogramo (o el paralelepípedo) queda aplastado."],
          text: [<p key="0">C₂ = 2C₁ → 0.</p>, <Formula key="1" tex="\begin{vmatrix} 4 & 3 & 7 \\ 3 & 1 & 4 \\ -2 & 7 & 5 \end{vmatrix} = 0" />, <p key="2">C₃ = C₁ + C₂.</p>],
          draw: () => (
            <Plane p={P15} label="Columnas proporcionales">
              <Para p={P15} u={[1, 2]} v={[2, 4]} />
            </Plane>
          ),
        },
        {
          eyebrow: "Explicar · hacer ceros",
          title: "Sumar un múltiplo de otra línea",
          say: "Si a una línea se le suma un múltiplo de otra, el determinante no cambia: el paralelogramo se inclina pero conserva base y altura.",
          doubt: ["¿Para qué sirve?", "Para hacer ceros sin cambiar el valor: es la herramienta de trabajo."],
          text: [<Formula key="0" tex="|u, v + k u| = |u, v|" />, <p key="1">Misma base, misma altura.</p>, <Note key="2" tone="green">Se usa para hacer ceros.</Note>],
          draw: (beat) => (
            <Plane p={P15} label="Cizalla de un paralelogramo">
              <Para p={P15} u={u} v={[v[0] - beat, v[1] - 2 * beat]} />
            </Plane>
          ),
        },
      ]}
      reto={{
        title: "hacer un cero sin cambiar el determinante",
        say: "Suma a la segunda columna k veces la primera hasta que su primera coordenada sea 0. Fíjate en el determinante.",
        hint: "Primera coordenada de v + k·u: 3 + k · 1.",
        lead: (
          <>
            u = (1, 2), v = (3, 1). Arrastra <strong>k</strong> en <strong>v → v + k·u</strong> hasta que la primera coordenada de v sea <strong>0</strong>.
          </>
        ),
        draw: (s, set, ink) => {
          const w: V2 = [v[0] + s.k * u[0], v[1] + s.k * u[1]];
          return (
            <Plane p={P15} label="Reto: sumar un múltiplo de otra columna" group>
              <Para p={P15} u={u} v={w} ink={ink} />
              <T x={370} y={30} bold color={ink}>{`v = (${es(w[0])}, ${es(w[1])}) · |A| = ${es(det2(u, w))}`}</T>
              <Slider x0={170} w={240} y={296} min={-4} max={2} value={s.k} label="Múltiplo k" color={ink} text={`k = ${es(s.k)}`} onChange={(k) => set((q) => ({ ...q, k }))} />
            </Plane>
          );
        },
      }}
    />
  );
}

/* ── n2b-16 · Producto, kA e inversa ── */
type S16 = { k: number; checked: boolean };
const P16: Pl = { P: 21, ox: 240, oy: 165 };
export function Dt16Producto() {
  const u: V2 = [1, 0];
  const v: V2 = [1, 2];
  return (
    <FnLesson<S16>
      id="n2b-16"
      level={LEVEL}
      title="Determinante de un producto, de kA y de la inversa"
      initial={{ k: 1, checked: false }}
      validate={(raw) => ({ k: clamp((raw as Partial<S16>)?.k, 1, -3, 3), checked: (raw as Partial<S16>)?.checked === true })}
      check={(s) => checkEscalarDet(s.k)}
      theory={[
        {
          eyebrow: "Explicar · producto",
          title: "El determinante respeta el producto",
          say: "|A · B| = |A| · |B|: aplicar dos transformaciones multiplica las áreas.",
          doubt: ["¿Y la suma?", "No: en general |A + B| ≠ |A| + |B|."],
          text: [<Formula key="0" tex="|A\cdot B| = |A|\cdot|B|" />, <p key="1">|A| = −3, |B| = 4 → |AB| = −12.</p>, <Note key="2" tone="red">|A + B| ≠ |A| + |B|.</Note>],
          draw: () => (
            <Plane p={P16} label="Área de un producto">
              <Para p={P16} u={u} v={v} />
            </Plane>
          ),
        },
        {
          eyebrow: "Explicar · kA",
          title: "|kA| = kⁿ |A|",
          say: "Multiplicar la matriz por k multiplica cada una de sus n líneas por k: el determinante sale multiplicado por kⁿ.",
          doubt: ["¿Por qué no k?", "Porque k multiplica todas las líneas, no solo una."],
          text: [<Formula key="0" tex="|kA| = k^n |A|" />, <p key="1">Orden 3: |2AB| = 2³ · (−12) = −96.</p>, <Note key="2" tone="blue">En el plano, el doble de lado da el cuádruple de área.</Note>],
          draw: (beat) => (
            <Plane p={P16} label="Escalar la matriz">
              <Para p={P16} u={[(beat + 1) * u[0], 0]} v={[(beat + 1) * v[0], (beat + 1) * v[1]]} />
            </Plane>
          ),
        },
        {
          eyebrow: "Explicar · inversa",
          title: "Determinante de la inversa",
          say: "Como A · A⁻¹ = I y |I| = 1, |A| · |A⁻¹| = 1. Una matriz solo puede tener inversa si |A| ≠ 0.",
          doubt: ["¿Y si |A| = 0?", "A aplasta el plano: no se puede deshacer. No hay inversa."],
          text: [<Formula key="0" tex="|A^{-1}| = \dfrac{1}{|A|}" />, <p key="1">|A| = 2 → |A⁻¹| = ½.</p>, <Note key="2" tone="green">Inversa ⇔ |A| ≠ 0.</Note>],
          draw: () => (
            <Plane p={P16} label="Inversa y área">
              <Para p={P16} u={[1, 0]} v={[-0.5, 0.5]} />
            </Plane>
          ),
        },
      ]}
      reto={{
        title: "|kA| = 18",
        say: "A tiene |A| = 2 y es de orden 2. Mueve k hasta que |kA| valga 18.",
        hint: "En orden 2, |kA| = k² · |A|.",
        lead: (
          <>
            |A| = 2, orden 2. Arrastra <strong>k</strong> hasta que <strong>|kA| = 18</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Plane p={P16} label="Reto: determinante de kA" group>
            <Para p={P16} u={[s.k * u[0], s.k * u[1]]} v={[s.k * v[0], s.k * v[1]]} ink={ink} />
            <T x={380} y={30} bold color={ink}>{`|${es(s.k)}A| = ${es(s.k * s.k * 2)}`}</T>
            <Slider x0={180} w={220} y={296} min={-3} max={3} value={s.k} label="Número k" color={ink} text={`k = ${es(s.k)}`} onChange={(k) => set((q) => ({ ...q, k }))} />
          </Plane>
        ),
      }}
    />
  );
}

/* ── Matriz 3 × 3 con cabeceras de fila y columna pulsables ── */
const B17 = [
  [1, 2, 3],
  [-1, 5, 1],
  [3, 6, -2],
];
const MX = 140,
  MY = 70,
  CW = 64,
  CH = 52;
function Heads({ rowOn, colOn, onRow, onCol, color }: { rowOn: (i: number) => boolean; colOn: (j: number) => boolean; onRow: (i: number) => void; onCol: (j: number) => void; color: string }) {
  return (
    <g>
      {[1, 2, 3].map((i) => (
        <Tap key={`f${i}`} label={`Fila ${i}`} pressed={rowOn(i)} onTap={() => onRow(i)}>
          <rect x={MX - 62} y={MY + (i - 1) * CH + 10} width={48} height={32} rx={8} fill={rowOn(i) ? `${color}33` : "#fff"} stroke={color} strokeWidth={1.6} />
          <T x={MX - 38} y={MY + (i - 1) * CH + 31} size={13} bold color={color}>{`F${i}`}</T>
        </Tap>
      ))}
      {[1, 2, 3].map((j) => (
        <Tap key={`c${j}`} label={`Columna ${j}`} pressed={colOn(j)} onTap={() => onCol(j)}>
          <rect x={MX + (j - 1) * CW + 8} y={MY - 46} width={48} height={32} rx={8} fill={colOn(j) ? `${color}33` : "#fff"} stroke={color} strokeWidth={1.6} />
          <T x={MX + (j - 1) * CW + 32} y={MY - 25} size={13} bold color={color}>{`C${j}`}</T>
        </Tap>
      ))}
    </g>
  );
}
const Strike = ({ row, col }: { row: number; col: number }) => (
  <g pointerEvents="none">
    {row > 0 && <line x1={MX - 6} x2={MX + 3 * CW + 6} y1={MY + (row - 0.5) * CH} y2={MY + (row - 0.5) * CH} stroke={RED} strokeWidth={3} />}
    {col > 0 && <line x1={MX + (col - 0.5) * CW} x2={MX + (col - 0.5) * CW} y1={MY - 6} y2={MY + 3 * CH + 6} stroke={RED} strokeWidth={3} />}
  </g>
);

/* ── n2b-17 · Menor complementario y adjunto ── */
type S17 = { row: number; col: number; sign: number; checked: boolean };
export function Dt17Adjuntos() {
  return (
    <FnLesson<S17>
      id="n2b-17"
      level={LEVEL}
      title="Menor complementario y adjunto"
      initial={{ row: 0, col: 0, sign: 1, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<S17>;
        return { row: clamp(r.row, 0, 0, 3), col: clamp(r.col, 0, 0, 3), sign: r.sign === -1 ? -1 : 1, checked: r.checked === true };
      }}
      check={(s) => checkAdjunto(s.row, s.col, s.sign)}
      theory={[
        {
          eyebrow: "Explicar · menor",
          title: "Tachar una fila y una columna",
          say: "El menor complementario αᵢⱼ es el determinante que queda al tachar la fila i y la columna j.",
          doubt: ["¿De qué orden es?", "Uno menos que la matriz: en una 3 × 3, de orden 2."],
          text: [<p key="0">α₂₂: se tachan la fila 2 y la columna 2.</p>, <Formula key="1" tex="\alpha_{22} = \begin{vmatrix} 1 & 3 \\ 3 & -2 \end{vmatrix} = -11" />, <Note key="2" tone="blue">Queda un determinante de orden 2.</Note>],
          draw: (beat) => (
            <Svg label="Menor complementario">
              <Mat x={MX} y={MY} rows={3} cols={3} cw={CW} ch={CH} cell={(i, j) => es(B17[i - 1]![j - 1]!)} lit={(i, j) => beat >= 1 && i !== 2 && j !== 2} />
              <Strike row={beat >= 1 ? 2 : 0} col={beat >= 1 ? 2 : 0} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · adjunto",
          title: "El adjunto: menor con signo",
          say: "El adjunto Aᵢⱼ = (−1)ⁱ⁺ʲ αᵢⱼ. El signo sigue un tablero de ajedrez que empieza con + arriba a la izquierda.",
          doubt: ["¿Cómo recuerdo el signo?", "Tablero: + − + / − + − / + − +."],
          text: [<Formula key="0" tex="A_{ij} = (-1)^{i+j}\,\alpha_{ij}" />, <p key="1">A₃₂ = −α₃₂.</p>, <p key="2">A₂₁ = −α₂₁ = 22.</p>],
          draw: () => (
            <Svg label="Tablero de signos">
              <Mat x={MX} y={MY} rows={3} cols={3} cw={CW} ch={CH} cell={(i, j) => ((i + j) % 2 === 0 ? "+" : "−")} lit={(i, j) => (i + j) % 2 === 1} color={RED} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · cálculo",
          title: "Calcular un adjunto",
          say: "Se tacha, se calcula el menor de orden 2 y se le pone el signo del tablero.",
          doubt: ["¿Y si me equivoco de signo?", "Comprueba la paridad de i + j: par, +; impar, −."],
          text: [<Formula key="0" tex="\alpha_{21} = \begin{vmatrix} 2 & 3 \\ 6 & -2 \end{vmatrix} = -22" />, <p key="1">2 + 1 = 3, impar: signo −.</p>, <Formula key="2" tex="A_{21} = 22" />],
          draw: () => (
            <Svg label="Adjunto A21">
              <Mat x={MX} y={MY} rows={3} cols={3} cw={CW} ch={CH} cell={(i, j) => es(B17[i - 1]![j - 1]!)} lit={(i, j) => i !== 2 && j !== 1} />
              <Strike row={2} col={1} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "el adjunto A₂₁",
        say: "Tacha la fila y la columna que dan el adjunto A₂₁ y elige su signo en el tablero.",
        hint: "Adjunto de la fila 2 y la columna 1; signo (−1)²⁺¹.",
        lead: (
          <>
            Toca la <strong>fila</strong> y la <strong>columna</strong> que se tachan para <strong>A₂₁</strong> y elige el <strong>signo</strong>.
          </>
        ),
        draw: (s, set, ink) => {
          const minor = s.row && s.col ? B17.filter((_, i) => i !== s.row - 1).map((r) => r.filter((_, j) => j !== s.col - 1)) : null;
          return (
            <Svg label="Reto: adjunto" group>
              <Heads rowOn={(i) => s.row === i} colOn={(j) => s.col === j} onRow={(i) => set((q) => ({ ...q, row: i }))} onCol={(j) => set((q) => ({ ...q, col: j }))} color={ink} />
              <Mat x={MX} y={MY} rows={3} cols={3} cw={CW} ch={CH} cell={(i, j) => es(B17[i - 1]![j - 1]!)} lit={(i, j) => !!minor && i !== s.row && j !== s.col} color={ink} />
              <Strike row={s.row} col={s.col} />
              <Tap label={`Signo: ${s.sign > 0 ? "más" : "menos"}`} pressed={s.sign < 0} onTap={() => set((q) => ({ ...q, sign: -q.sign }))}>
                <rect x={370} y={100} width={56} height={56} rx={12} fill="#fff" stroke={ink} strokeWidth={2} />
                <T x={398} y={140} size={32} bold color={ink}>{s.sign > 0 ? "+" : "−"}</T>
              </Tap>
              {minor && (
                <T x={240} y={262} size={15} bold color={ink}>
                  {`A${"₀₁₂₃"[s.row]}${"₀₁₂₃"[s.col]} = ${s.sign > 0 ? "+" : "−"}(${es(minor[0]![0]! * minor[1]![1]! - minor[0]![1]! * minor[1]![0]!)}) = ${es(s.sign * (minor[0]![0]! * minor[1]![1]! - minor[0]![1]! * minor[1]![0]!))}`}
                </T>
              )}
            </Svg>
          );
        },
      }}
    />
  );
}

/* ── n2b-18 · Desarrollo por adjuntos ── */
type S18 = { line: string; checked: boolean };
const M18 = [
  [3, 0, 5],
  [2, 7, 0],
  [4, 0, 1],
];
export function Dt18Desarrollo() {
  const term = (line: string) => {
    if (!line) return "";
    const isRow = line[0] === "f";
    const k = +line[1]!;
    const parts = [1, 2, 3]
      .map((t) => {
        const [i, j] = isRow ? [k, t] : [t, k];
        const a = M18[i - 1]![j - 1]!;
        return a === 0 ? null : `${es(a)}·A${"₀₁₂₃"[i]}${"₀₁₂₃"[j]}`;
      })
      .filter(Boolean);
    return `|A| = ${parts.join(" + ")}`;
  };
  return (
    <FnLesson<S18>
      id="n2b-18"
      level={LEVEL}
      title="Desarrollo por los adjuntos de una línea"
      initial={{ line: "", checked: false }}
      validate={(raw) => {
        const v = (raw as Partial<S18>)?.line;
        return { line: typeof v === "string" && /^[fc][1-3]$/.test(v) ? v : "", checked: (raw as Partial<S18>)?.checked === true };
      }}
      check={(s) => checkLinea(s.line)}
      theory={[
        {
          eyebrow: "Explicar · desarrollo",
          title: "Sumar elemento por adjunto",
          say: "El determinante es la suma de los elementos de una línea multiplicados por sus adjuntos. Reduce el orden en uno.",
          doubt: ["¿Cualquier línea vale?", "Sí: todas dan el mismo resultado. Conviene la que tiene más ceros."],
          text: [<Formula key="0" tex="|A| = a_{i1}A_{i1} + a_{i2}A_{i2} + a_{i3}A_{i3}" />, <p key="1">Cada cero ahorra un adjunto.</p>, <Note key="2" tone="green">Elige la línea con más ceros.</Note>],
          draw: (beat) => (
            <Svg label="Desarrollo por una fila">
              <Mat x={MX} y={MY} rows={3} cols={3} cw={CW} ch={CH} cell={(i, j) => es(M18[i - 1]![j - 1]!)} lit={(i) => beat >= 1 && i === 1} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · ceros",
          title: "La línea con más ceros",
          say: "Desarrollando por la segunda columna de (1 0 2; 3 0 1; 2 4 5) solo sobrevive un término.",
          doubt: ["¿Y el signo?", "a₃₂ está en la posición (3, 2): 3 + 2 = 5, impar, signo −."],
          text: [<Formula key="0" tex="\begin{vmatrix} 1 & 0 & 2 \\ 3 & 0 & 1 \\ 2 & 4 & 5 \end{vmatrix} = 4\cdot A_{32}" />, <Formula key="1" tex="= -4 \cdot (1 - 6)" />, <Formula key="2" tex="= 20" />],
          draw: () => (
            <Svg label="Columna con dos ceros">
              <Mat x={MX} y={MY} rows={3} cols={3} cw={CW} ch={CH} cell={(i, j) => es([[1, 0, 2], [3, 0, 1], [2, 4, 5]][i - 1]![j - 1]!)} lit={(_, j) => j === 2} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · hacer ceros",
          title: "Crear ceros y desarrollar",
          say: "Si ninguna línea tiene ceros, se crean sumando a una fila un múltiplo de otra (no cambia el determinante) y luego se desarrolla.",
          doubt: ["¿Qué línea elijo para hacer ceros?", "La que tenga un 1 o números sencillos: se usa como pivote."],
          text: [<p key="0">F₂ − 2F₁, F₃ − 3F₁.</p>, <p key="1">Primera columna: (1, 0, 0).</p>, <p key="2">Se desarrolla por ella: un solo adjunto.</p>],
          draw: () => (
            <Svg label="Primera columna con ceros">
              <Mat x={MX} y={MY} rows={3} cols={3} cw={CW} ch={CH} cell={(i, j) => (j === 1 ? (i === 1 ? "1" : "0") : "★")} lit={(_, j) => j === 1} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "elegir la línea",
        say: "Toca la fila o la columna por la que conviene desarrollar este determinante.",
        hint: "Busca la línea con más ceros.",
        lead: (
          <>
            Toca la <strong>fila</strong> o la <strong>columna</strong> más cómoda para desarrollar por adjuntos.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: desarrollo por adjuntos" group>
            <Heads rowOn={(i) => s.line === `f${i}`} colOn={(j) => s.line === `c${j}`} onRow={(i) => set((q) => ({ ...q, line: `f${i}` }))} onCol={(j) => set((q) => ({ ...q, line: `c${j}` }))} color={ink} />
            <Mat x={MX} y={MY} rows={3} cols={3} cw={CW} ch={CH} cell={(i, j) => es(M18[i - 1]![j - 1]!)} lit={(i, j) => s.line === `f${i}` || s.line === `c${j}`} color={ink} />
            <T x={240} y={262} size={15} bold color={ink}>{term(s.line) || "Toca una línea"}</T>
          </Svg>
        ),
      }}
    />
  );
}

"use client";

import { DraggablePoint, Formula, Note } from "../primitives";
import { C } from "../kit";
import { Tap } from "../eso4a/probabilidad-dibujo";
import { FnLesson, Graph } from "../bach1/FuncionesLessons";
import { BLUE, RED, Svg, T, clamp } from "../bach1/ProbabilidadLessons";
import { LEVEL, Mat, Slider } from "./MatricesLessons";
import { Aug } from "./MatricesLessons2";
import { checkBilletes, checkCafe, checkCramer, checkHomogeneo, checkParam1, checkParam2, conds35, conds36, es } from "./mat2b";

/** Tres barras arrastrables en pasos de `unit`, con su valor real encima. */
function Bars3({ values, unit, max, labels, names, color, onChange }: { values: number[]; unit: number; max: number; labels: string[]; names: string[]; color: string; onChange: (i: number, v: number) => void }) {
  const base = 250;
  const u = 180 / max;
  return (
    <g>
      <g pointerEvents="none">
        <line x1={40} x2={300} y1={base} y2={base} stroke={C.muted} strokeWidth={1.6} />
        {values.map((v, i) => (
          <g key={i}>
            <rect x={60 + i * 84} y={base - v * u} width={56} height={v * u} fill={`${color}44`} stroke={color} strokeWidth={2} />
            <T x={88 + i * 84} y={base - v * u - 8} size={13} bold color={color}>
              {es(v * unit)}
            </T>
            <T x={88 + i * 84} y={base + 18} size={12} bold>
              {labels[i]}
            </T>
          </g>
        ))}
      </g>
      {values.map((v, i) => (
        <DraggablePoint key={i} x={88 + i * 84} y={base - v * u} label={names[i]!} color={color} step={u} onMove={(_, my) => onChange(i, clamp(Math.round((base - my) / u), v, 0, max))} />
      ))}
    </g>
  );
}
const rel = (a: number, b: number) => (a === b ? "=" : "≠");
/** Lista de condiciones con ✓ o ✗. */
const Conds = ({ items, ok }: { items: string[]; ok: boolean[] }) => (
  <g pointerEvents="none">
    {items.map((t, i) => (
      <g key={t}>
        <T x={318} y={80 + i * 46} anchor="start" size={13} bold color={ok[i] ? C.tangent : RED}>
          {ok[i] ? "✓" : "✗"}
        </T>
        <T x={336} y={80 + i * 46} anchor="start" size={12}>
          {t}
        </T>
      </g>
    ))}
  </g>
);

/* ── n2b-31 · Regla de Cramer ── */
type S31 = { col: number; checked: boolean };
export function Sx31Cramer() {
  const A = [
    [2, 3],
    [1, -1],
  ];
  const B = [7, 1];
  return (
    <FnLesson<S31>
      id="n2b-31"
      level={LEVEL}
      title="Regla de Cramer"
      initial={{ col: 0, checked: false }}
      validate={(raw) => ({ col: clamp((raw as Partial<S31>)?.col, 0, 0, 2), checked: (raw as Partial<S31>)?.checked === true })}
      check={(s) => checkCramer(s.col)}
      theory={[
        {
          eyebrow: "Explicar · Cramer",
          title: "Cada incógnita es un cociente de determinantes",
          say: "Si el sistema es cuadrado y |A| ≠ 0, cada incógnita es |Aᵢ| / |A|, donde Aᵢ es A con la columna i sustituida por B.",
          doubt: ["¿Y si |A| = 0?", "No se puede aplicar: hay que discutir el sistema con Rouché."],
          text: [<Formula key="0" tex="x_i = \dfrac{|A_i|}{|A|}" />, <p key="1">2x + 3y = 7, x − y = 1.</p>, <Formula key="2" tex="|A| = -5" />],
          draw: (beat) => (
            <Svg label="Matriz de coeficientes y columna B">
              <Mat x={80} y={110} rows={2} cols={2} cell={(i, j) => es(A[i - 1]![j - 1]!)} lit={() => beat >= 2} />
              <Mat x={260} y={110} rows={2} cols={1} cell={(i) => es(B[i - 1]!)} lit={() => beat >= 1} color={C.secant} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · sustituir",
          title: "Sustituir una columna",
          say: "Para x se cambia la primera columna por B; para y, la segunda.",
          doubt: ["¿Por qué funciona?", "Es la misma cuenta que despejar con la inversa, escrita con determinantes."],
          text: [<Formula key="0" tex="x = \dfrac{\begin{vmatrix} 7 & 3 \\ 1 & -1 \end{vmatrix}}{-5} = 2" />, <Formula key="1" tex="y = \dfrac{\begin{vmatrix} 2 & 7 \\ 1 & 1 \end{vmatrix}}{-5} = 1" />, <Note key="2" tone="blue">El denominador es siempre |A|.</Note>],
          draw: (beat) => (
            <Svg label="Matriz con la primera columna sustituida">
              <Mat x={160} y={110} rows={2} cols={2} cell={(i, j) => es(j === (beat >= 1 ? 2 : 1) ? B[i - 1]! : A[i - 1]![j - 1]!)} lit={(_, j) => j === (beat >= 1 ? 2 : 1)} color={C.secant} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · 3 × 3",
          title: "Un sistema 3 × 3",
          say: "Se calculan cuatro determinantes: |A|, |Aₓ|, |A_y| y |A_z|. Si |A| = 0, Cramer no sirve.",
          doubt: ["¿Es más rápido que Gauss?", "En orden 3 suele ser parecido; en orden 2, Cramer es muy cómodo."],
          text: [<p key="0">|A| ≠ 0: S.C.D.</p>, <p key="1">x = |Aₓ|/|A|, y = |A_y|/|A|, z = |A_z|/|A|.</p>, <Note key="2" tone="red">Con |A| = 0 no se aplica.</Note>],
          draw: () => (
            <Svg label="Cuatro determinantes">
              <T x={240} y={150} size={20} bold>|A|, |Aₓ|, |A_y|, |A_z|</T>
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "el numerador de y",
        say: "Para calcular y con Cramer, toca la columna de A que se sustituye por B.",
        hint: "La columna de los coeficientes de y.",
        lead: (
          <>
            2x + 3y = 7, x − y = 1. Toca la <strong>columna de A</strong> que se sustituye por B para calcular <strong>y</strong>.
          </>
        ),
        draw: (s, set, ink) => {
          const M = A.map((r, i) => r.map((v, j) => (s.col === j + 1 ? B[i]! : v)));
          const dA = -5;
          const dM = M[0]![0]! * M[1]![1]! - M[0]![1]! * M[1]![0]!;
          return (
            <Svg label="Reto: regla de Cramer" group>
              {[1, 2].map((j) => (
                <Tap key={j} label={`Columna ${j}`} pressed={s.col === j} onTap={() => set((q) => ({ ...q, col: j }))}>
                  <rect x={140 + (j - 1) * 64} y={34} width={52} height={30} rx={8} fill={s.col === j ? `${ink}33` : "#fff"} stroke={ink} strokeWidth={1.6} />
                  <T x={166 + (j - 1) * 64} y={54} size={13} bold color={ink}>{`C${j}`}</T>
                </Tap>
              ))}
              <Mat x={134} y={80} rows={2} cols={2} cw={64} ch={46} cell={(i, j) => es(M[i - 1]![j - 1]!)} lit={(_, j) => s.col === j} color={C.secant} />
              <T x={332} y={72} size={13} color={C.muted}>B</T>
              <Mat x={310} y={80} rows={2} cols={1} cw={44} ch={46} cell={(i) => es(B[i - 1]!)} color={C.secant} />
              <T x={240} y={230} size={15} bold color={ink}>{s.col ? `|A${s.col === 1 ? "ₓ" : "_y"}| / |A| = ${es(dM)} / ${es(dA)} = ${es(dM / dA)}` : "Toca una columna"}</T>
            </Svg>
          );
        },
      }}
    />
  );
}

/* ── n2b-32 · Discutir un sistema con un parámetro ── */
type SA = { a: number; checked: boolean };
export function Sx32Parametro1() {
  return (
    <FnLesson<SA>
      id="n2b-32"
      level={LEVEL}
      title="Discutir un sistema con un parámetro"
      initial={{ a: 2, checked: false }}
      validate={(raw) => ({ a: clamp((raw as Partial<SA>)?.a, 2, -2, 5), checked: (raw as Partial<SA>)?.checked === true })}
      check={(s) => checkParam1(s.a)}
      theory={[
        {
          eyebrow: "Explicar · método",
          title: "Un método ordenado",
          say: "Se calcula |A| en función del parámetro y se buscan sus raíces. Fuera de ellas, el sistema es compatible determinado; cada raíz se estudia aparte con Rouché.",
          doubt: ["¿Por qué solo las raíces?", "Porque con |A| ≠ 0 los dos rangos son máximos e iguales."],
          text: [<p key="0">1. |A| en función de a.</p>, <p key="1">2. Raíces de |A| = 0.</p>, <p key="2">3. Cada raíz, con Rouché.</p>],
          draw: () => <Graph label="Determinante en función de a" x0={-2} x1={5} y0={-6} y1={4} fns={[{ f: (a) => -a * (a - 3) }]} />,
        },
        {
          eyebrow: "Explicar · ejemplo",
          title: "|A| = −a(a − 3)",
          say: "Para x + y + z = 1, 2x + 3y + az = 3, x + ay + 3z = 3 el determinante se anula en a = 0 y en a = 3.",
          doubt: ["¿Y con a = 2?", "|A| = 2 ≠ 0: compatible determinado."],
          text: [<Formula key="0" tex="|A| = -a^2 + 3a = -a(a - 3)" />, <p key="1">a ≠ 0 y a ≠ 3: S.C.D.</p>, <p key="2">a = 0 y a = 3: aparte.</p>],
          draw: (beat) => (
            <Graph label="Raíces del determinante" x0={-2} x1={5} y0={-6} y1={4} fns={[{ f: (a) => -a * (a - 3) }]}>
              {(plot) => beat >= 2 && [0, 3].map((a) => <circle key={a} cx={plot.x(a)} cy={plot.y(0)} r={6} fill={RED} pointerEvents="none" />)}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · casos",
          title: "Los casos especiales",
          say: "Con a = 0, rg(A) = 2 y rg(A*) = 3: incompatible. Con a = 3, rg(A) = rg(A*) = 2: compatible indeterminado.",
          doubt: ["¿Cómo se calculan esos rangos?", "Sustituyendo a y buscando menores no nulos, o escalonando."],
          text: [<p key="0">a = 0: S.I.</p>, <p key="1">a = 3: S.C.I.</p>, <p key="2">Solución con a = 3: x = 0, y = 1 − λ, z = λ.</p>],
          draw: () => (
            <Svg label="Matriz ampliada con a igual a 3">
              <Aug x={120} y={90} m={[[1, 1, 1, 1], [2, 3, 3, 3], [1, 3, 3, 3]]} bar={3} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "el valor que lo hace incompatible",
        say: "Mueve a hasta el valor para el que el sistema es incompatible.",
        hint: "|A| = 0 en a = 0 y a = 3. En uno de ellos rg(A*) sube a 3.",
        lead: (
          <>
            x + y + z = 1, 2x + 3y + az = 3, x + ay + 3z = 3. Arrastra <strong>a</strong> hasta que el sistema sea <strong>incompatible</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: sistema con un parámetro" group>
            <Aug x={120} y={20} m={[[1, 1, 1, 1], [2, 3, s.a, 3], [1, s.a, 3, 3]]} bar={3} color={ink} />
            <T x={240} y={160} size={15} bold color={ink}>{`|A| = −a(a − 3) = ${es(-s.a * (s.a - 3))}`}</T>
            <Slider x0={140} w={260} y={230} min={-2} max={5} value={s.a} label="Parámetro a" color={ink} text={`a = ${es(s.a)}`} onChange={(a) => set((q) => ({ ...q, a }))} />
          </Svg>
        ),
      }}
    />
  );
}

/* ── n2b-33 · Discusión completa ── */
export function Sx33Parametro2() {
  return (
    <FnLesson<SA>
      id="n2b-33"
      level={LEVEL}
      title="Discusión completa y resolución según el parámetro"
      initial={{ a: 0, checked: false }}
      validate={(raw) => ({ a: clamp((raw as Partial<SA>)?.a, 0, -3, 3), checked: (raw as Partial<SA>)?.checked === true })}
      check={(s) => checkParam2(s.a)}
      theory={[
        {
          eyebrow: "Explicar · diagonal",
          title: "Un parámetro en la diagonal",
          say: "Para ax + y + z = 1, x + ay + z = a, x + y + az = a², el determinante es (a − 1)²(a + 2).",
          doubt: ["¿Cómo se factoriza?", "Sumando todas las columnas a la primera aparece el factor a + 2."],
          text: [<Formula key="0" tex="|A| = (a - 1)^2 (a + 2)" />, <p key="1">a ≠ 1 y a ≠ −2: S.C.D.</p>, <p key="2">Quedan a = 1 y a = −2.</p>],
          draw: () => <Graph label="Determinante en función de a" x0={-3} x1={2.5} y0={-6} y1={8} fns={[{ f: (a) => (a - 1) ** 2 * (a + 2) }]} />,
        },
        {
          eyebrow: "Explicar · casos",
          title: "Los dos valores especiales",
          say: "Con a = 1 las tres ecuaciones son la misma: rango 1, dos parámetros. Con a = −2, sumando las tres sale 0 = 3: incompatible.",
          doubt: ["¿Cómo se ve con a = −2?", "La suma de las tres filas de A es (0, 0, 0), pero la de B es 1 − 2 + 4 = 3."],
          text: [<p key="0">a = 1: x + y + z = 1, tres veces.</p>, <p key="1">a = −2: 0 = 3.</p>, <Note key="2" tone="blue">Un plano entero de soluciones con a = 1.</Note>],
          draw: (beat) => (
            <Svg label="Ampliada en los casos especiales">
              <Aug x={120} y={90} m={beat >= 1 ? [[-2, 1, 1, 1], [1, -2, 1, -2], [1, 1, -2, 4]] : [[1, 1, 1, 1], [1, 1, 1, 1], [1, 1, 1, 1]]} bar={3} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · resolver",
          title: "Resolver para un valor concreto",
          say: "Si se pide resolver para un a con |A| ≠ 0, se sustituye y se usa Cramer o Gauss.",
          doubt: ["¿Y si piden la solución general?", "Se resuelve con a como letra: las incógnitas quedan en función de a."],
          text: [<p key="0">a = 2: |A| = 4.</p>, <p key="1">Cramer con a = 2.</p>, <Note key="2" tone="green">Siempre comprobar en las ecuaciones.</Note>],
          draw: () => (
            <Svg label="Ampliada con a igual a 2">
              <Aug x={120} y={90} m={[[2, 1, 1, 1], [1, 2, 1, 2], [1, 1, 2, 4]]} bar={3} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "una solución con dos parámetros",
        say: "Mueve a hasta el valor para el que la solución depende de dos parámetros.",
        hint: "Dos parámetros: n − rg(A) = 2, así que rg(A) = 1.",
        lead: (
          <>
            ax + y + z = 1, x + ay + z = a, x + y + az = a². Arrastra <strong>a</strong> hasta que la solución tenga <strong>dos parámetros</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: discusión completa" group>
            <Aug x={120} y={20} m={[[s.a, 1, 1, 1], [1, s.a, 1, s.a], [1, 1, s.a, s.a * s.a]]} bar={3} color={ink} />
            <T x={240} y={160} size={15} bold color={ink}>{`|A| = (a − 1)²(a + 2) = ${es((s.a - 1) ** 2 * (s.a + 2))}`}</T>
            <Slider x0={140} w={260} y={230} min={-3} max={3} value={s.a} label="Parámetro a" color={ink} text={`a = ${es(s.a)}`} onChange={(a) => set((q) => ({ ...q, a }))} />
          </Svg>
        ),
      }}
    />
  );
}

/* ── n2b-34 · Sistemas homogéneos ── */
type S34 = { k: number; checked: boolean };
export function Sx34Homogeneos() {
  return (
    <FnLesson<S34>
      id="n2b-34"
      level={LEVEL}
      title="Sistemas homogéneos"
      initial={{ k: -2, checked: false }}
      validate={(raw) => ({ k: clamp((raw as Partial<S34>)?.k, -2, -4, 4), checked: (raw as Partial<S34>)?.checked === true })}
      check={(s) => checkHomogeneo(s.k)}
      theory={[
        {
          eyebrow: "Explicar · trivial",
          title: "Siempre tienen solución",
          say: "En un sistema homogéneo todos los términos independientes son 0, así que (0, 0, …, 0) siempre es solución. La pregunta es si hay más.",
          doubt: ["¿Cuándo hay más?", "Con matriz cuadrada, si y solo si |A| = 0."],
          text: [<Formula key="0" tex="A\,X = O" />, <p key="1">Solución trivial: todo 0.</p>, <p key="2">No trivial ⇔ |A| = 0.</p>],
          draw: () => (
            <Graph label="Rectas por el origen" x0={-4} x1={4} y0={-3} y1={3} fns={[{ f: (x) => -x / 2 }, { f: (x) => x, color: C.secant }]}>
              {(plot) => <circle cx={plot.x(0)} cy={plot.y(0)} r={7} fill={C.point} pointerEvents="none" />}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · no trivial",
          title: "Buscar las soluciones no triviales",
          say: "Si |A| = 0, sobra al menos una ecuación. Se elige una incógnita como parámetro y se despejan las demás.",
          doubt: ["¿Qué forma tienen?", "Rectas o planos que pasan por el origen."],
          text: [<p key="0">x − y = 0, y − z = 0, x − z = 0.</p>, <p key="1">|A| = 0, rg = 2.</p>, <p key="2">(λ, λ, λ): una recta por el origen.</p>],
          draw: () => (
            <Graph label="Rectas coincidentes" x0={-4} x1={4} y0={-3} y1={3} fns={[{ f: (x) => x }, { f: (x) => x, color: C.secant, dashed: true }]} />
          ),
        },
        {
          eyebrow: "Explicar · |A| ≠ 0",
          title: "Si el determinante no es cero",
          say: "Con |A| ≠ 0 el rango es máximo: solo la solución trivial.",
          doubt: ["¿Un ejemplo?", "Un homogéneo 3 × 3 con |A| = −10: solo (0, 0, 0)."],
          text: [<p key="0">|A| = −10 ≠ 0.</p>, <p key="1">rg(A) = 3 = n.</p>, <p key="2">Solo (0, 0, 0).</p>],
          draw: () => (
            <Graph label="Rectas que solo se cortan en el origen" x0={-4} x1={4} y0={-3} y1={3} fns={[{ f: (x) => 2 * x }, { f: (x) => -x, color: C.secant }]} />
          ),
        },
      ]}
      reto={{
        title: "soluciones no triviales",
        say: "Sistema homogéneo x + 2y = 0, kx + 4y = 0. Mueve k hasta que tenga soluciones distintas de (0, 0).",
        hint: "Hacen falta |A| = 0: las dos rectas tienen que coincidir.",
        lead: (
          <>
            <strong>x + 2y = 0</strong> y <strong>kx + 4y = 0</strong>. Arrastra <strong>k</strong> hasta que haya soluciones <strong>no triviales</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Graph label="Reto: sistema homogéneo" x0={-4} x1={4} y0={-3} y1={3.5} fns={[{ f: (x) => -x / 2, color: BLUE }, { f: (x) => (-s.k * x) / 4, color: ink, dashed: true }]}>
            {(plot) => {
              const u = (plot.x(1) - plot.x(0)) * 0.8;
              const x0 = plot.x(-3.2);
              return (
                <>
                  <text x={plot.right - 6} y={plot.top + 20} textAnchor="end" fontSize={14} fontWeight={700} fill={ink} pointerEvents="none">{`k = ${es(s.k)} · |A| = ${es(4 - 2 * s.k)}`}</text>
                  <line x1={x0} x2={x0 + 8 * u} y1={plot.y(-2.6)} y2={plot.y(-2.6)} stroke={C.muted} strokeWidth={4} strokeLinecap="round" pointerEvents="none" />
                  <DraggablePoint x={x0 + (s.k + 4) * u} y={plot.y(-2.6)} label="Coeficiente k" color={ink} step={u} onMove={(mx) => set((q) => ({ ...q, k: clamp(Math.round((mx - x0) / u) - 4, q.k, -4, 4) }))} />
                </>
              );
            }}
          </Graph>
        ),
      }}
    />
  );
}

/* ── n2b-35 · Problemas (I): billetes ── */
type S3v = { v: number[]; checked: boolean };
export function Sx35Billetes() {
  return (
    <FnLesson<S3v>
      id="n2b-35"
      level={LEVEL}
      title="Problemas con sistemas (I): billetes, cifras y edades"
      initial={{ v: [2, 2, 2], checked: false }}
      validate={(raw) => ({ v: Array.from({ length: 3 }, (_, i) => clamp((raw as Partial<S3v>)?.v?.[i], 2, 0, 6)), checked: (raw as Partial<S3v>)?.checked === true })}
      check={(s) => checkBilletes(s.v[0]! * 25, s.v[1]! * 25, s.v[2]! * 25)}
      theory={[
        {
          eyebrow: "Explicar · plantear",
          title: "Del enunciado al sistema",
          say: "Se eligen las incógnitas, se traduce cada dato a una ecuación y se resuelve. Al final se comprueba que la solución tiene sentido.",
          doubt: ["¿Cuántas ecuaciones hacen falta?", "Tantas independientes como incógnitas, para que la solución sea única."],
          text: [<p key="0">x, y, z: billetes de 50, 20 y 10 €.</p>, <Formula key="1" tex="\begin{cases} x + y + z = 225 \\ 50x + 20y + 10z = 7000 \\ x + z = 2y \end{cases}" />, <p key="2">x = 100, y = 75, z = 50.</p>],
          draw: () => (
            <Svg label="Billetes de tres tipos">
              {["50 €", "20 €", "10 €"].map((t, i) => (
                <g key={t} pointerEvents="none">
                  <rect x={70 + i * 120} y={120} width={100} height={52} rx={6} fill={`${[C.secant, BLUE, C.tangent][i]}33`} stroke={[C.secant, BLUE, C.tangent][i]} strokeWidth={2} />
                  <T x={120 + i * 120} y={152} bold color={[C.secant, BLUE, C.tangent][i]}>{t}</T>
                </g>
              ))}
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · cifras",
          title: "Las cifras de un número",
          say: "Con cifras c, d, u, el número vale 100c + 10d + u. Al invertirlo vale 100u + 10d + c.",
          doubt: ["¿Qué restricción tienen?", "Son enteros entre 0 y 9, y la primera no puede ser 0."],
          text: [<Formula key="0" tex="c + d + u = 18,\ u = c + d" />, <Formula key="1" tex="99(u - c) = 594" />, <p key="2">c = 3, d = 6, u = 9: el número 369.</p>],
          draw: () => (
            <Svg label="Cifras de un número">
              {["3", "6", "9"].map((t, i) => (
                <g key={t} pointerEvents="none">
                  <rect x={150 + i * 64} y={110} width={56} height={70} rx={8} fill="#fffef7" stroke={C.ink} strokeWidth={1.6} />
                  <T x={178 + i * 64} y={156} size={30} bold>{t}</T>
                </g>
              ))}
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · edades",
          title: "Problemas de edades",
          say: "Dentro de n años todos tienen n años más; hace n años, n menos. Las relaciones se plantean en cada momento.",
          doubt: ["¿Qué se suele olvidar?", "Que la diferencia de edad entre dos personas no cambia nunca."],
          text: [<p key="0">Hoy: x, y.</p>, <p key="1">Dentro de 5 años: x + 5, y + 5.</p>, <Note key="2" tone="blue">La diferencia x − y se mantiene.</Note>],
          draw: () => (
            <Svg label="Edades en el tiempo">
              <line x1={60} x2={420} y1={160} y2={160} stroke={C.muted} strokeWidth={2} pointerEvents="none" />
              {["hace 5", "hoy", "dentro de 5"].map((t, i) => (
                <T key={t} x={100 + i * 140} y={190} size={13}>{t}</T>
              ))}
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "el cajero automático",
        say: "Se depositan 225 billetes de 50, 20 y 10 € por un total de 7 000 €. Los de 50 y 10 juntos son el doble que los de 20. Ajusta las barras, de 25 en 25 billetes.",
        hint: "x + z = 2y y x + y + z = 225 dan 3y = 225.",
        lead: (
          <>
            225 billetes, <strong>7 000 €</strong>, y los de 50 y 10 son el <strong>doble</strong> que los de 20. Arrastra las barras hasta cumplir las tres condiciones.
          </>
        ),
        draw: (s, set, ink) => {
          const [x, y, z] = s.v.map((v) => v * 25) as [number, number, number];
          return (
            <Svg label="Reto: billetes del cajero" group>
              <Bars3 values={s.v} unit={25} max={6} labels={["de 50 €", "de 20 €", "de 10 €"]} names={["Billetes de 50", "Billetes de 20", "Billetes de 10"]} color={ink} onChange={(i, v) => set((q) => ({ ...q, v: q.v.map((w, k) => (k === i ? v : w)) }))} />
              <Conds items={[`Total ${x + y + z} ${rel(x + y + z, 225)} 225`, `${es(50 * x + 20 * y + 10 * z)} € ${rel(50 * x + 20 * y + 10 * z, 7000)} 7 000 €`, `${x + z} ${rel(x + z, 2 * y)} 2 · ${y}`]} ok={conds35(x, y, z)} />
            </Svg>
          );
        },
      }}
    />
  );
}

/* ── n2b-36 · Problemas (II): mezclas ── */
export function Sx36Mezclas() {
  return (
    <FnLesson<S3v>
      id="n2b-36"
      level={LEVEL}
      title="Problemas con sistemas (II): mezclas e inversiones"
      initial={{ v: [3, 3, 2], checked: false }}
      validate={(raw) => ({ v: Array.from({ length: 3 }, (_, i) => clamp((raw as Partial<S3v>)?.v?.[i], 2, 0, 8)), checked: (raw as Partial<S3v>)?.checked === true })}
      check={(s) => checkCafe(s.v[0]! * 10, s.v[1]! * 10, s.v[2]! * 10)}
      theory={[
        {
          eyebrow: "Explicar · mezclas",
          title: "Mezclas: el café",
          say: "En una mezcla se suman cantidades y se suman costes: peso total, coste total y la condición extra.",
          doubt: ["¿Cómo sale el coste total?", "Precio por kilo por kilos de cada uno, y se suma."],
          text: [<Formula key="0" tex="x + y + z = 80" />, <Formula key="1" tex="6x + 8y + 10z = 560" />, <Formula key="2" tex="x = 2y + z" />],
          draw: () => (
            <Svg label="Tres cafés">
              {["6 €/kg", "8 €/kg", "10 €/kg"].map((t, i) => (
                <g key={t} pointerEvents="none">
                  <path d={`M${90 + i * 120},110 l20,90 l40,0 l20,-90 Z`} fill={`${C.secant}${["33", "55", "88"][i]}`} stroke={C.secant} strokeWidth={2} />
                  <T x={130 + i * 120} y={230} bold color={C.secant}>{t}</T>
                </g>
              ))}
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · inversiones",
          title: "Inversiones",
          say: "72 000 € en tres empresas con distintos beneficios: el total invertido, la relación entre inversiones y los beneficios dan tres ecuaciones.",
          doubt: ["¿Y los porcentajes?", "10 % de A es 0,10 · A: se escriben como decimales."],
          text: [<Formula key="0" tex="A + B + C = 72\,000" />, <Formula key="1" tex="B = 3(A + C)" />, <Formula key="2" tex="0{,}10A + 0{,}08B + 0{,}05C = 5\,520" />],
          draw: () => (
            <Svg label="Tres inversiones">
              {["A", "B", "C"].map((t, i) => (
                <g key={t} pointerEvents="none">
                  <rect x={90 + i * 120} y={100 + (i === 1 ? -40 : 40)} width={70} height={i === 1 ? 160 : 80} fill={`${BLUE}33`} stroke={BLUE} strokeWidth={2} />
                  <T x={125 + i * 120} y={280} bold color={BLUE}>{t}</T>
                </g>
              ))}
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · traducir",
          title: "Traducir una frase",
          say: "«Del primero, el doble del segundo más el tercero» es x = 2y + z. Conviene ordenarla: x − 2y − z = 0.",
          doubt: ["¿Por qué ordenar?", "Para escribir la matriz ampliada sin equivocarse de columna."],
          text: [<p key="0">x = 2y + z.</p>, <Formula key="1" tex="x - 2y - z = 0" />, <Note key="2" tone="blue">Incógnitas a la izquierda, número a la derecha.</Note>],
          draw: () => (
            <Svg label="Matriz ampliada del café">
              <Aug x={120} y={90} m={[[1, 1, 1, 80], [6, 8, 10, 560], [1, -2, -1, 0]]} bar={3} cw={52} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "la mezcla de café",
        say: "Ajusta los kilos de cada café, de 10 en 10, para hacer 80 kg a 7 €/kg con el primero igual al doble del segundo más el tercero.",
        hint: "Sustituye x = 2y + z en las otras dos: 3y + 2z = 80 y 5y + 4z = 140.",
        lead: (
          <>
            80 kg a <strong>7 €/kg</strong>; del primero, el <strong>doble del segundo más el tercero</strong>. Arrastra las barras hasta cumplirlo todo.
          </>
        ),
        draw: (s, set, ink) => {
          const [x, y, z] = s.v.map((v) => v * 10) as [number, number, number];
          return (
            <Svg label="Reto: mezcla de café" group>
              <Bars3 values={s.v} unit={10} max={8} labels={["6 €/kg", "8 €/kg", "10 €/kg"]} names={["Kilos del café de 6 €", "Kilos del café de 8 €", "Kilos del café de 10 €"]} color={ink} onChange={(i, v) => set((q) => ({ ...q, v: q.v.map((w, k) => (k === i ? v : w)) }))} />
              <Conds items={[`${x + y + z} kg ${rel(x + y + z, 80)} 80 kg`, `${es(6 * x + 8 * y + 10 * z)} € ${rel(6 * x + 8 * y + 10 * z, 560)} 560 €`, `${x} ${rel(x, 2 * y + z)} 2 · ${y} + ${z}`]} ok={conds36(x, y, z)} />
            </Svg>
          );
        },
      }}
    />
  );
}

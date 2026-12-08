"use client";

import { Formula, Note } from "../primitives";
import { C } from "../kit";
import { Tap } from "../eso4a/probabilidad-dibujo";
import { FnLesson, Graph } from "../bach1/FuncionesLessons";
import { HHandle, VLine } from "../bach1/LimitesLessons";
import { RED, Svg, T, clamp } from "../bach1/ProbabilidadLessons";
import { LEVEL, Mat, Slider } from "./MatricesLessons";
import { Aug, Btn, OpsPanel } from "./MatricesLessons2";
import { runOps } from "./mat2b";
import { B23, OPS19, OPS22, START19, checkAdjunta, checkInversaDet, checkRangoMenor, checkRangoParam, checkSingular, checkTriangula, det3, es, minor23, run22, swaps19 } from "./det2b";

/* ── n2b-19 · Triangulares y orden superior ── */
type S19 = { ids: string[]; checked: boolean };
const pickIds = (raw: unknown, ok: (x: string) => boolean) => (Array.isArray(raw) ? raw.filter((x): x is string => typeof x === "string" && ok(x)).slice(0, 10) : []);
export function Dt19Triangular() {
  return (
    <FnLesson<S19>
      id="n2b-19"
      level={LEVEL}
      title="Determinantes triangulares y de orden superior"
      initial={{ ids: [], checked: false }}
      validate={(raw) => ({ ids: pickIds((raw as Partial<S19>)?.ids, (x) => OPS19.some((o) => o.id === x)), checked: (raw as Partial<S19>)?.checked === true })}
      check={(s) => checkTriangula(s.ids)}
      theory={[
        {
          eyebrow: "Explicar · triangular",
          title: "Producto de la diagonal",
          say: "El determinante de una matriz triangular (o diagonal) es el producto de los elementos de su diagonal principal.",
          doubt: ["¿Por qué?", "Desarrollando por la primera columna solo sobrevive un término, una y otra vez."],
          text: [<Formula key="0" tex="\begin{vmatrix} 1 & 2 & 3 \\ 0 & 4 & 5 \\ 0 & 0 & 6 \end{vmatrix} = 1\cdot 4\cdot 6 = 24" />, <p key="1">|I| = 1.</p>, <p key="2">Vale para cualquier orden.</p>],
          draw: (beat) => (
            <Svg label="Matriz triangular">
              <Mat x={150} y={70} rows={3} cols={3} cw={60} ch={52} cell={(i, j) => (i > j ? "0" : `${[[1, 2, 3], [0, 4, 5], [0, 0, 6]][i - 1]![j - 1]}`)} lit={(i, j) => (beat === 0 ? i > j : i === j)} color={beat === 0 ? C.muted : C.tangent} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · orden 4",
          title: "Orden 4 y superior",
          say: "Sarrus solo vale en orden 3. En orden mayor se hace la matriz triangular con operaciones por filas, o se desarrolla por adjuntos.",
          doubt: ["¿Qué operaciones no cambian el valor?", "Sumar a una fila un múltiplo de otra. Intercambiar cambia el signo; multiplicar una fila por k lo multiplica por k."],
          text: [<Formula key="0" tex="\begin{vmatrix} 1 & 2 & 3 & 4 \\ 0 & -1 & -2 & -3 \\ 0 & 0 & 2 & 3 \\ 0 & 0 & 0 & -2 \end{vmatrix} = 4" />, <p key="1">Con una incógnita: 8a = 24 → a = 3.</p>, <Note key="2" tone="blue">Gauss también sirve para determinantes.</Note>],
          draw: () => (
            <Svg label="Triangular de orden 4">
              <Mat x={140} y={60} rows={4} cols={4} cw={52} ch={48} cell={(i, j) => (i > j ? "0" : `${[[1, 2, 3, 4], [0, -1, -2, -3], [0, 0, 2, 3], [0, 0, 0, -2]][i - 1]![j - 1]}`.replace("-", "−"))} lit={(i, j) => i === j} color={C.tangent} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · cuidado",
          title: "Lo que cambia y lo que no",
          say: "Al triangular con operaciones hay que llevar la cuenta: los intercambios cambian el signo y los factores que se sacan multiplican.",
          doubt: ["¿Y si un pivote sale 0?", "Se intercambia con una fila de debajo; si toda la columna es 0, el determinante es 0."],
          text: [<p key="0">Fᵢ + k·Fⱼ: no cambia.</p>, <p key="1">Fᵢ ↔ Fⱼ: cambia el signo.</p>, <p key="2">k·Fᵢ: multiplica por k.</p>],
          draw: (beat) => (
            <Svg label="Efecto de cada operación">
              {["no cambia", "cambia el signo", "se multiplica por k"].map((t, i) => (
                <g key={t} opacity={beat >= i ? 1 : 0.15} pointerEvents="none">
                  <rect x={100} y={70 + i * 66} width={280} height={48} rx={10} fill="#fffef7" stroke={[C.tangent, RED, C.secant][i]} strokeWidth={2} />
                  <T x={240} y={100 + i * 66} bold color={[C.tangent, RED, C.secant][i]}>{t}</T>
                </g>
              ))}
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "triangular para calcular",
        say: "Aplica operaciones por filas hasta dejar la matriz triangular. Entonces su determinante es el producto de la diagonal.",
        hint: "Ceros en la primera columna con F₁; luego, debajo del segundo pivote.",
        lead: (
          <>
            Haz <strong>triangular</strong> la matriz con operaciones por filas. Arriba verás el producto de la diagonal.
          </>
        ),
        draw: (s, set, ink) => {
          const m = runOps(START19, OPS19, s.ids);
          const sign = swaps19(s.ids) % 2 ? "−" : "";
          return (
            <Svg label="Reto: determinante por triangulación" group>
              <Aug x={150} y={14} m={m} ch={34} color={ink} />
              <T x={240} y={136} size={12} color={C.muted}>{`Producto de la diagonal: ${sign}${es(m[0]![0]!)} · ${es(m[1]![1]!)} · ${es(m[2]![2]!)}`}</T>
              <OpsPanel ops={OPS19} ids={s.ids} y={150} color={ink} set={(ids) => set((q) => ({ ...q, ids }))} />
            </Svg>
          );
        },
      }}
    />
  );
}

/* ── n2b-20 · Determinantes con parámetros ── */
type S20 = { xs: number[]; checked: boolean };
export function Dt20Parametros() {
  const D = (a: number) => (a - 1) ** 2 * (a + 2);
  return (
    <FnLesson<S20>
      id="n2b-20"
      level={LEVEL}
      title="Determinantes con parámetros y ecuaciones"
      initial={{ xs: [-4, 3], checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<S20>;
        return { xs: [clamp(r.xs?.[0], -4, -4, 3), clamp(r.xs?.[1], 3, -4, 3)], checked: r.checked === true };
      }}
      check={(s) => checkSingular(s.xs)}
      theory={[
        {
          eyebrow: "Explicar · polinomio",
          title: "El determinante como polinomio",
          say: "Si la matriz depende de un parámetro, su determinante es un polinomio en él. Interesa sobre todo cuándo vale 0: ahí la matriz es singular.",
          doubt: ["¿Desarrollo siempre?", "Antes conviene hacer ceros con propiedades: el polinomio sale ya factorizado."],
          text: [<Formula key="0" tex="\begin{vmatrix} a & a & a \\ a + b & a & a \\ a & a + c & a \end{vmatrix} = abc" />, <p key="1">F₂ − F₁, F₃ − F₁ y desarrollar.</p>, <Note key="2" tone="blue">Mejor factorizado que desarrollado.</Note>],
          draw: () => <Graph label="Determinante en función de a" x0={-4} x1={3} y0={-6} y1={10} fns={[{ f: D }]} />,
        },
        {
          eyebrow: "Explicar · singular",
          title: "¿Cuándo no hay inversa?",
          say: "La matriz es singular exactamente cuando el determinante se anula: hay que resolver |A| = 0.",
          doubt: ["¿Y si la matriz es triangular?", "Su determinante es el producto de la diagonal: se anula si se anula algún elemento de la diagonal."],
          text: [<Formula key="0" tex="\begin{vmatrix} a & 1 & 1 \\ 0 & a & 1 \\ 0 & 0 & a - 2 \end{vmatrix} = a^2(a - 2)" />, <p key="1">Se anula en a = 0 y a = 2.</p>, <p key="2">Solo ahí no hay inversa.</p>],
          draw: (beat) => (
            <Graph label="a cuadrado por a menos 2" x0={-2} x1={3} y0={-4} y1={4} fns={[{ f: (a) => a * a * (a - 2) }]}>
              {(plot) => beat >= 1 && [0, 2].map((a) => <circle key={a} cx={plot.x(a)} cy={plot.y(0)} r={6} fill={RED} pointerEvents="none" />)}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · ecuaciones",
          title: "Ecuaciones con determinantes",
          say: "Una igualdad entre determinantes es una ecuación en la incógnita. Se desarrolla y se resuelve.",
          doubt: ["¿Qué grado tendrá?", "Como mucho el orden de la matriz, si la incógnita aparece una vez por fila."],
          text: [<Formula key="0" tex="\begin{vmatrix} x & 2 \\ 3 & x \end{vmatrix} = 10" />, <p key="1">x² − 6 = 10.</p>, <p key="2">x = ±4.</p>],
          draw: () => (
            <Graph label="x cuadrado menos 6 frente a 10" x0={-6} x1={6} y0={-8} y1={14} fns={[{ f: (x) => x * x - 6 }, { f: () => 10, color: C.secant }]} />
          ),
        },
      ]}
      reto={{
        title: "los valores singulares",
        say: "La curva es |A| = (a − 1)²(a + 2) para A = (a 1 1; 1 a 1; 1 1 a). Lleva los dos marcadores a los valores de a en que A no tiene inversa.",
        hint: "Donde la curva corta o toca el eje horizontal.",
        lead: (
          <>
            Curva: <strong>|A| en función de a</strong>. Lleva los dos <strong>marcadores</strong> a los valores con <strong>|A| = 0</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Graph label="Reto: matriz singular según un parámetro" x0={-4.5} x1={3.5} y0={-8} y1={12} fns={[{ f: D }]}>
            {(plot) => (
              <>
                {s.xs.map((a, i) => (
                  <g key={i}>
                    <VLine plot={plot} x={a} color={ink} />
                    <HHandle plot={plot} x={a} y={-7} label={`Marcador ${i + 1}`} color={ink} lo={-4} hi={3} onChange={(v) => set((q) => ({ ...q, xs: q.xs.map((w, k) => (k === i ? v : w)) }))} />
                  </g>
                ))}
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

/* ── n2b-21 · La matriz adjunta ── */
type S21 = { pick: number; place: Record<string, number>; signs: Record<string, number>; checked: boolean };
const A21 = [
  [1, 2],
  [3, 4],
];
export function Dt21Adjunta() {
  return (
    <FnLesson<S21>
      id="n2b-21"
      level={LEVEL}
      title="La matriz adjunta"
      initial={{ pick: -1, place: {}, signs: {}, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<S21>;
        const place: Record<string, number> = {};
        const signs: Record<string, number> = {};
        if (r.place && typeof r.place === "object") for (const [k, v] of Object.entries(r.place)) if (/^[12][12]$/.test(k) && Number.isInteger(v) && v >= 0 && v < 4) place[k] = v;
        if (r.signs && typeof r.signs === "object") for (const [k, v] of Object.entries(r.signs)) if (/^[12][12]$/.test(k) && (v === 1 || v === -1)) signs[k] = v;
        return { pick: clamp(r.pick, -1, -1, 3), place, signs, checked: r.checked === true };
      }}
      check={(s) => checkAdjunta(s.place, s.signs)}
      theory={[
        {
          eyebrow: "Explicar · adjunta",
          title: "La matriz de los adjuntos",
          say: "La adjunta Adj(A) se forma poniendo en cada posición el adjunto del elemento que ocupa esa posición en A.",
          doubt: ["¿En orden 2 cómo queda?", "Adj(a b; c d) = (d −c; −b a)."],
          text: [<Formula key="0" tex="A = \begin{pmatrix} 2 & 5 \\ 1 & 4 \end{pmatrix}" />, <Formula key="1" tex="\mathrm{Adj}(A) = \begin{pmatrix} 4 & -1 \\ -5 & 2 \end{pmatrix}" />, <Note key="2" tone="blue">Cada casilla: tachar y poner signo.</Note>],
          draw: (beat) => (
            <Svg label="Adjunta de una matriz 2 por 2">
              <Mat x={60} y={110} rows={2} cols={2} cell={(i, j) => `${[[2, 5], [1, 4]][i - 1]![j - 1]}`} lit={(i, j) => beat >= 1 && i === 2 && j === 2} />
              {beat >= 1 && <Mat x={290} y={110} rows={2} cols={2} cell={(i, j) => ["4", "−1", "−5", "2"][2 * (i - 1) + j - 1]!} lit={(i, j) => i === 1 && j === 1} color={C.tangent} />}
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · propiedad",
          title: "A · Adj(A)ᵗ = |A| · I",
          say: "Al multiplicar A por la traspuesta de su adjunta, en la diagonal sale |A| (desarrollo por adjuntos) y fuera de ella 0.",
          doubt: ["¿Por qué 0 fuera?", "Es una fila por los adjuntos de otra fila: el determinante de una matriz con dos filas iguales."],
          text: [<Formula key="0" tex="A\,[\mathrm{Adj}(A)]^t = |A|\, I" />, <p key="1">Con A = (2 5; 1 4): (3 0; 0 3).</p>, <Note key="2" tone="green">De aquí sale la fórmula de la inversa.</Note>],
          draw: () => (
            <Svg label="Producto por la adjunta traspuesta">
              <Mat x={180} y={110} rows={2} cols={2} cell={(i, j) => (i === j ? "3" : "0")} lit={(i, j) => i === j} color={C.tangent} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · 3 × 3",
          title: "Un adjunto de una 3 × 3",
          say: "En orden 3, cada adjunto es un determinante de orden 2 con su signo: hay nueve.",
          doubt: ["¿No es mucho trabajo?", "Sí: por eso en orden 3 conviene a menudo Gauss-Jordan."],
          text: [<Formula key="0" tex="C = \begin{pmatrix} 2 & -1 & 0 \\ -1 & 0 & 2 \\ 1 & 1 & 1 \end{pmatrix}" />, <Formula key="1" tex="A_{22} = +\begin{vmatrix} 2 & 0 \\ 1 & 1 \end{vmatrix} = 2" />, <p key="2">Nueve adjuntos en total.</p>],
          draw: () => (
            <Svg label="Matriz de orden 3">
              <Mat x={150} y={70} rows={3} cols={3} cw={60} ch={52} cell={(i, j) => es([[2, -1, 0], [-1, 0, 2], [1, 1, 1]][i - 1]![j - 1]!)} lit={(i, j) => i !== 2 && j !== 2} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "la adjunta de (1 2; 3 4)",
        say: "Toca un número de A y después la casilla de la adjunta donde va su menor. Toca el signo de cada casilla para ajustarlo.",
        hint: "Para la casilla (1, 1) se tachan la fila 1 y la columna 1: queda el 4.",
        lead: (
          <>
            Toca un número de <strong>A</strong> y luego su casilla en <strong>Adj(A)</strong>. Ajusta los <strong>signos</strong> con los botones ±.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: matriz adjunta" group>
            <T x={100} y={84} size={13} color={C.muted}>A</T>
            <Mat x={50} y={96} rows={2} cols={2} cw={56} ch={52} cell={(i, j) => `${A21[i - 1]![j - 1]}`} lit={(i, j) => s.pick === 2 * (i - 1) + (j - 1)} color={C.secant} onTap={(i, j) => set((q) => ({ ...q, pick: 2 * (i - 1) + (j - 1) }))} name={(i, j) => `Elemento de A en fila ${i}, columna ${j}`} />
            <T x={330} y={64} size={13} color={C.muted}>Adj(A)</T>
            <Mat
              x={270}
              y={80}
              rows={2}
              cols={2}
              cw={70}
              ch={76}
              cell={(i, j) => {
                const k = s.place[`${i}${j}`];
                if (k === undefined) return "?";
                const v = (s.signs[`${i}${j}`] ?? 1) * A21[Math.floor(k / 2)]![k % 2]!;
                return es(v);
              }}
              lit={(i, j) => s.place[`${i}${j}`] !== undefined}
              color={ink}
              onTap={(i, j) => set((q) => (q.pick < 0 ? q : { ...q, pick: -1, place: { ...q.place, [`${i}${j}`]: q.pick } }))}
              name={(i, j) => `Casilla de la adjunta en fila ${i}, columna ${j}`}
            />
            {[1, 2].map((i) =>
              [1, 2].map((j) => (
                <Btn key={`${i}${j}`} x={270 + (j - 1) * 70 + 14} y={80 + i * 76 - 26} w={42} label={`Signo de la casilla ${i}, ${j}`} text={(s.signs[`${i}${j}`] ?? 1) > 0 ? "+" : "−"} color={ink} onTap={() => set((q) => ({ ...q, signs: { ...q.signs, [`${i}${j}`]: -(q.signs[`${i}${j}`] ?? 1) } }))} />
              )),
            )}
          </Svg>
        ),
      }}
    />
  );
}

/* ── n2b-22 · Inversa por determinantes ── */
type S22 = { ids: string[]; checked: boolean };
const LABELS22: Record<string, string> = { diag: "a ↔ d", anti: "b, c → −b, −c", tras: "b ↔ c", negd: "a, d → −a, −d" };
export function Dt22Inversa() {
  return (
    <FnLesson<S22>
      id="n2b-22"
      level={LEVEL}
      title="Inversa por determinantes"
      initial={{ ids: [], checked: false }}
      validate={(raw) => ({ ids: pickIds((raw as Partial<S22>)?.ids, (x) => x in OPS22), checked: (raw as Partial<S22>)?.checked === true })}
      check={(s) => checkInversaDet(s.ids)}
      theory={[
        {
          eyebrow: "Explicar · fórmula",
          title: "La fórmula de la inversa",
          say: "De A · Adj(A)ᵗ = |A| · I sale la inversa: se divide la traspuesta de la adjunta entre el determinante.",
          doubt: ["¿Y si |A| = 0?", "Entonces no existe la inversa: no se puede dividir entre 0."],
          text: [<Formula key="0" tex="A^{-1} = \dfrac{1}{|A|}\,[\mathrm{Adj}(A)]^t" />, <p key="1">1. |A| ≠ 0. 2. Adjunta. 3. Traspuesta. 4. Dividir.</p>, <Note key="2" tone="red">Solo si |A| ≠ 0.</Note>],
          draw: () => (
            <Svg label="Fórmula de la inversa">
              <T x={240} y={150} size={22} bold>A⁻¹ = Adj(A)ᵗ / |A|</T>
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · orden 2",
          title: "En orden 2, de memoria",
          say: "En orden 2 la receta es corta: se intercambian a y d, se cambia el signo de b y c, y se divide entre ad − bc.",
          doubt: ["¿Y en orden 3?", "Hay que calcular los nueve adjuntos; por ejemplo, |B| = −77 para la B de la lección 5."],
          text: [<Formula key="0" tex="\begin{pmatrix} a & b \\ c & d \end{pmatrix}^{-1} = \dfrac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}" />, <Formula key="1" tex="\begin{pmatrix} 1 & 1 \\ 2 & 1 \end{pmatrix}^{-1} = \begin{pmatrix} -1 & 1 \\ 2 & -1 \end{pmatrix}" />, <p key="2">Comprobación: A · A⁻¹ = I.</p>],
          draw: (beat) => (
            <Svg label="Inversa de orden 2">
              <Mat x={60} y={110} rows={2} cols={2} cell={(i, j) => ["a", "b", "c", "d"][2 * (i - 1) + j - 1]!} lit={(i, j) => (beat === 0 ? i === j : i !== j)} />
              {beat >= 1 && <Mat x={290} y={110} rows={2} cols={2} cell={(i, j) => ["d", "−b", "−c", "a"][2 * (i - 1) + j - 1]!} lit={() => true} color={C.tangent} />}
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · comprobar",
          title: "Comprobar siempre",
          say: "Multiplicar A por la inversa obtenida tiene que dar la identidad. Es la mejor forma de detectar un signo equivocado.",
          doubt: ["¿Basta con una casilla?", "Mejor las cuatro: un error de signo puede no notarse en la diagonal."],
          text: [<p key="0">A · A⁻¹ = I.</p>, <p key="1">Si no sale, revisa signos y traspuesta.</p>, <Note key="2" tone="green">Un minuto que ahorra errores.</Note>],
          draw: () => (
            <Svg label="Identidad">
              <Mat x={180} y={110} rows={2} cols={2} cell={(i, j) => (i === j ? "1" : "0")} lit={(i, j) => i === j} color={C.tangent} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "la inversa de (3 1; 5 2)",
        say: "|A| = 1. Aplica los cambios de la receta de orden 2 a la matriz de trabajo hasta obtener A⁻¹.",
        hint: "Intercambia a y d; cambia de signo b y c.",
        lead: (
          <>
            A = (3 1; 5 2), <strong>|A| = 1</strong>. Toca los cambios necesarios para convertir A en <strong>A⁻¹</strong>.
          </>
        ),
        draw: (s, set, ink) => {
          const m = run22(s.ids);
          return (
            <Svg label="Reto: inversa por determinantes" group>
              <Mat x={170} y={30} rows={2} cols={2} cw={60} ch={46} cell={(i, j) => es(m[2 * (i - 1) + j - 1]!)} lit={() => true} color={ink} />
              <T x={240} y={146} size={12} color={C.muted}>{s.ids.length ? s.ids.map((id) => LABELS22[id]).join("  ·  ") : "Sin cambios todavía"}</T>
              {Object.keys(OPS22).map((id, k) => (
                <Btn key={id} x={40 + (k % 2) * 210} y={164 + Math.floor(k / 2) * 40} w={190} label={`Aplicar ${LABELS22[id]}`} text={LABELS22[id]!} color={ink} onTap={() => set((q) => ({ ...q, ids: q.ids.length < 10 ? [...q.ids, id] : q.ids }))} />
              ))}
              <Btn x={140} y={250} w={90} label="Deshacer" text="↶" color={C.muted} onTap={() => set((q) => ({ ...q, ids: q.ids.slice(0, -1) }))} />
              <Btn x={250} y={250} w={90} label="Empezar de nuevo" text="⟲" color={C.muted} onTap={() => set((q) => ({ ...q, ids: [] }))} />
            </Svg>
          );
        },
      }}
    />
  );
}

/* ── n2b-23 · Rango por menores ── */
type S23 = { rows: number[]; checked: boolean };
export function Dt23RangoMenores() {
  return (
    <FnLesson<S23>
      id="n2b-23"
      level={LEVEL}
      title="Rango por menores"
      initial={{ rows: [], checked: false }}
      validate={(raw) => {
        const r = (raw as Partial<S23>)?.rows;
        return { rows: Array.isArray(r) ? [...new Set(r.filter((x): x is number => Number.isInteger(x) && x >= 1 && x <= 4))].slice(0, 3) : [], checked: (raw as Partial<S23>)?.checked === true };
      }}
      check={(s) => checkRangoMenor(s.rows)}
      theory={[
        {
          eyebrow: "Explicar · menores",
          title: "Menores y rango",
          say: "Un menor de orden k es el determinante de k filas y k columnas. El rango es el orden del mayor menor distinto de cero.",
          doubt: ["¿Y si todos los de un orden son 0?", "Entonces también lo son los de orden mayor."],
          text: [<Formula key="0" tex="\operatorname{rg}(A) = \max\{k : \text{hay un menor de orden } k \ne 0\}" />, <p key="1">4 × 2: como mucho rango 2.</p>, <Formula key="2" tex="\begin{vmatrix} 1 & 3 \\ 0 & -2 \end{vmatrix} = -2 \ne 0" />],
          draw: (beat) => (
            <Svg label="Un menor de orden 2">
              <Mat x={180} y={50} rows={4} cols={2} cw={56} ch={48} cell={(i, j) => es([[1, 3], [0, -2], [5, -1], [-2, 3]][i - 1]![j - 1]!)} lit={(i) => beat >= 1 && i <= 2} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · orlar",
          title: "Menores orlados",
          say: "Se parte de un menor no nulo de orden k y se le añade una fila y una columna: si algún orlado es no nulo, el rango es al menos k + 1.",
          doubt: ["¿Cuántos hay que probar?", "Solo los que contienen al menor anterior: muchos menos que todos."],
          text: [<Formula key="0" tex="\begin{vmatrix} 1 & 2 \\ 2 & 1 \end{vmatrix} = -3 \ne 0" />, <Formula key="1" tex="\begin{vmatrix} 1 & 2 & -3 \\ 2 & 1 & 0 \\ -2 & -1 & 3 \end{vmatrix} = -9" />, <p key="2">rg(B) = 3.</p>],
          draw: (beat) => (
            <Svg label="Menor orlado">
              <Mat x={160} y={50} rows={4} cols={3} cw={56} ch={48} cell={(i, j) => es(B23[i - 1]![j - 1]!)} lit={(i, j) => (beat === 0 ? i <= 2 && j <= 2 : i <= 3)} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · cota",
          title: "El rango nunca supera",
          say: "En una matriz m × n el rango no puede pasar del menor de m y n.",
          doubt: ["¿Por qué?", "No hay menores de orden mayor que el número de filas o de columnas."],
          text: [<Formula key="0" tex="\operatorname{rg}(A) \le \min(m, n)" />, <p key="1">4 × 3: como mucho 3.</p>, <Note key="2" tone="blue">Si se alcanza el máximo, no hay que seguir.</Note>],
          draw: () => (
            <Svg label="Matriz 4 por 3">
              <Mat x={160} y={50} rows={4} cols={3} cw={56} ch={48} cell={(i, j) => es(B23[i - 1]![j - 1]!)} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "un menor de orden 3",
        say: "Elige tres filas de B para formar un menor de orden 3 distinto de cero. Así sabrás el rango.",
        hint: "Con las tres columnas y tres filas cualesquiera; si sale 0, prueba otras.",
        lead: (
          <>
            Toca <strong>tres filas</strong> de B: forman un menor de orden 3 con las tres columnas. Busca uno <strong>distinto de 0</strong>.
          </>
        ),
        draw: (s, set, ink) => {
          const d = s.rows.length === 3 ? minor23(s.rows) : null;
          return (
            <Svg label="Reto: rango por menores" group>
              {[1, 2, 3, 4].map((i) => (
                <Tap key={i} label={`Fila ${i}`} pressed={s.rows.includes(i)} onTap={() => set((q) => ({ ...q, rows: q.rows.includes(i) ? q.rows.filter((r) => r !== i) : q.rows.length < 3 ? [...q.rows, i] : q.rows }))}>
                  <rect x={90} y={40 + (i - 1) * 52 + 10} width={48} height={32} rx={8} fill={s.rows.includes(i) ? `${ink}33` : "#fff"} stroke={ink} strokeWidth={1.6} />
                  <T x={114} y={40 + (i - 1) * 52 + 31} size={13} bold color={ink}>{`F${i}`}</T>
                </Tap>
              ))}
              <Mat x={160} y={40} rows={4} cols={3} cw={60} ch={52} cell={(i, j) => es(B23[i - 1]![j - 1]!)} lit={(i) => s.rows.includes(i)} color={ink} />
              <T x={240} y={274} size={15} bold color={ink}>{d === null ? `Filas elegidas: ${s.rows.length} de 3` : `Menor = ${es(d)}`}</T>
            </Svg>
          );
        },
      }}
    />
  );
}

/* ── n2b-24 · Rango según un parámetro ── */
type S24 = { a: number; checked: boolean };
export function Dt24RangoParam() {
  const M = (a: number) => [
    [a, 1, 1],
    [1, a, 1],
    [1, 1, a],
  ];
  return (
    <FnLesson<S24>
      id="n2b-24"
      level={LEVEL}
      title="Rango según un parámetro"
      initial={{ a: 0, checked: false }}
      validate={(raw) => ({ a: clamp((raw as Partial<S24>)?.a, 0, -4, 4), checked: (raw as Partial<S24>)?.checked === true })}
      check={(s) => checkRangoParam(s.a)}
      theory={[
        {
          eyebrow: "Explicar · método",
          title: "Un caso general y casos especiales",
          say: "Se calcula el determinante de mayor orden posible en función del parámetro. Donde no se anula, el rango es máximo; los valores que lo anulan se estudian aparte.",
          doubt: ["¿Por qué aparte?", "Con |A| = 0 el rango baja, pero no se sabe cuánto: hay que mirar menores más pequeños."],
          text: [<Formula key="0" tex="|A| = (a - 1)^2 (a + 2)" />, <p key="1">a ≠ 1 y a ≠ −2: rango 3.</p>, <Note key="2" tone="blue">Los valores especiales, uno a uno.</Note>],
          draw: () => <Graph label="Determinante en función de a" x0={-4} x1={3} y0={-6} y1={10} fns={[{ f: (a) => (a - 1) ** 2 * (a + 2) }]} />,
        },
        {
          eyebrow: "Explicar · a = 1",
          title: "Primer valor especial",
          say: "Con a = 1 las tres filas son (1, 1, 1): todos los menores de orden 2 son 0 y el rango es 1.",
          doubt: ["¿Seguro que no es 2?", "Cualquier menor de orden 2 tiene dos filas iguales: vale 0."],
          text: [<Formula key="0" tex="\begin{pmatrix} 1 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 1 & 1 \end{pmatrix}" />, <p key="1">Menores de orden 2: todos 0.</p>, <p key="2">rg = 1.</p>],
          draw: () => (
            <Svg label="Matriz con a igual a 1">
              <Mat x={150} y={70} rows={3} cols={3} cw={60} ch={52} cell={() => "1"} lit={() => true} color={RED} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · a = −2",
          title: "Segundo valor especial",
          say: "Con a = −2, |A| = 0, pero el menor |−2 1; 1 −2| = 3 no es 0: el rango es 2.",
          doubt: ["¿Por qué baja?", "Las tres filas suman (0, 0, 0): una es combinación de las otras."],
          text: [<Formula key="0" tex="\begin{vmatrix} -2 & 1 \\ 1 & -2 \end{vmatrix} = 3 \ne 0" />, <p key="1">|A| = 0.</p>, <p key="2">rg = 2.</p>],
          draw: () => (
            <Svg label="Matriz con a igual a menos 2">
              <Mat x={150} y={70} rows={3} cols={3} cw={60} ch={52} cell={(i, j) => es(M(-2)[i - 1]![j - 1]!)} lit={(i, j) => i <= 2 && j <= 2} color={C.tangent} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "rango exactamente 2",
        say: "Mueve a hasta el valor para el que A tiene rango exactamente 2.",
        hint: "|A| tiene que ser 0, pero algún menor de orden 2 no.",
        lead: (
          <>
            A = (a 1 1; 1 a 1; 1 1 a). Arrastra <strong>a</strong> hasta que el <strong>rango sea 2</strong>.
          </>
        ),
        draw: (s, set, ink) => {
          const m = M(s.a);
          return (
            <Svg label="Reto: rango según un parámetro" group>
              <Mat x={150} y={30} rows={3} cols={3} cw={60} ch={48} cell={(i, j) => es(m[i - 1]![j - 1]!)} lit={(i, j) => i === j} color={ink} />
              <T x={240} y={210} size={15} bold color={ink}>{`|A| = ${es(det3(m))} · menor |a 1; 1 a| = ${es(s.a * s.a - 1)}`}</T>
              <Slider x0={150} w={240} y={260} min={-4} max={4} value={s.a} label="Parámetro a" color={ink} text={`a = ${es(s.a)}`} onChange={(a) => set((q) => ({ ...q, a }))} />
            </Svg>
          );
        },
      }}
    />
  );
}


"use client";

import { Formula, Note } from "../primitives";
import { C } from "../kit";
import { Tap, toggle } from "../eso4a/probabilidad-dibujo";
import { FnLesson, Graph } from "../bach1/FuncionesLessons";
import { BLUE, RED, Svg, T, clamp, isStr, pick } from "../bach1/ProbabilidadLessons";
import { Flag, LEVEL, Mat, m2cell } from "./MatricesLessons";
import { A07, A08, EDGES12, OPS09, OPS11, START09, START11, checkAdyacencia, checkDespeje, checkGaussJordan, checkInversa, checkRango, checkTraspuesta, es, mul2, runOps, type M2, type RowOp, type Rows } from "./mat2b";

const I2: M2 = [
  [1, 0],
  [0, 1],
];

/** Botón dibujado. */
export function Btn({ x, y, w, label, text, onTap, color = C.point, active = false }: { x: number; y: number; w: number; label: string; text: string; onTap: () => void; color?: string; active?: boolean }) {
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
          eyebrow: "Explicar · traspuesta",
          title: "Cambiar filas por columnas",
          say: "La traspuesta Aᵗ se obtiene escribiendo las filas de A como columnas. Si A es m × n, Aᵗ es n × m.",
          doubt: ["¿Qué pasa con (AB)ᵗ?", "Se invierte el orden: (AB)ᵗ = Bᵗ Aᵗ."],
          text: [<Formula key="0" tex="(A^t)_{ij} = a_{ji}" />, <Formula key="1" tex="(A + B)^t = A^t + B^t" />, <Formula key="2" tex="(AB)^t = B^t A^t" />],
          draw: (beat) => (
            <Svg label="Una matriz y su traspuesta">
              <Mat x={40} y={110} rows={2} cols={3} cell={(i, j) => es(A07[i - 1]![j - 1]!)} lit={(i) => beat >= 1 && i === 1} />
              {beat >= 1 && <Mat x={300} y={70} rows={3} cols={2} cell={(i, j) => es(A07[j - 1]![i - 1]!)} lit={(_, j) => j === 1} />}
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · simétrica",
          title: "Simétricas y antisimétricas",
          say: "A es simétrica si Aᵗ = A: es un espejo respecto de la diagonal. Es antisimétrica si Aᵗ = −A: la diagonal es nula.",
          doubt: ["¿Puede no ser cuadrada?", "No: para que Aᵗ y A sean iguales tienen que tener la misma dimensión."],
          text: [<Formula key="0" tex="A^t = A" />, <Formula key="1" tex="A^t = -A" />, <Note key="2" tone="blue">Toda cuadrada es suma de una simétrica y una antisimétrica.</Note>],
          draw: (beat) => (
            <Svg label="Matriz simétrica">
              <Mat x={160} y={70} rows={3} cols={3} cw={54} ch={50} cell={(i, j) => (beat >= 2 ? (i === j ? "0" : i < j ? `${i + j}` : `−${i + j}`) : i === j ? `${i}` : `${i + j}`)} lit={(i, j) => (beat === 1 ? i !== j : beat >= 2 ? i === j : false)} color={beat >= 2 ? RED : C.point} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · producto",
          title: "La traspuesta de un producto",
          say: "Con A de 2 × 3 y D de 3 × 1, AD es 2 × 1 y su traspuesta es 1 × 2 = DᵗAᵗ. En el otro orden ni siquiera se puede multiplicar.",
          doubt: ["¿Por qué se invierte?", "Para que las dimensiones encajen: Dᵗ es 1 × 3 y Aᵗ es 3 × 2."],
          text: [<Formula key="0" tex="AD = \begin{pmatrix} 7 \\ -1 \end{pmatrix}" />, <Formula key="1" tex="(AD)^t = \begin{pmatrix} 7 & -1 \end{pmatrix} = D^tA^t" />, <p key="2">AᵗDᵗ: 3 × 2 por 1 × 3, imposible.</p>],
          draw: () => (
            <Svg label="Traspuesta de un producto">
              <Mat x={60} y={120} rows={2} cols={1} cell={(i) => ["7", "−1"][i - 1]!} />
              <T x={150} y={164} size={20} bold>→</T>
              <Mat x={200} y={140} rows={1} cols={2} cell={(_, j) => ["7", "−1"][j - 1]!} lit={() => true} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "construir la traspuesta",
        say: "Toca un elemento de A y después la casilla de Aᵗ donde va. Repite hasta llenar Aᵗ.",
        hint: "El elemento de la fila i y columna j de A va a la fila j y columna i de Aᵗ.",
        lead: (
          <>
            Toca un número de <strong>A</strong> y luego su casilla en <strong>Aᵗ</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: matriz traspuesta" group>
            <T x={110} y={62} size={13} color={C.muted}>A (2 × 3)</T>
            <Mat x={30} y={80} rows={2} cols={3} cw={54} ch={46} cell={(i, j) => es(A07[i - 1]![j - 1]!)} lit={(i, j) => s.pick === 3 * (i - 1) + (j - 1)} color={C.secant} onTap={(i, j) => set((q) => ({ ...q, pick: 3 * (i - 1) + (j - 1) }))} name={(i, j) => `Elemento de A en fila ${i}, columna ${j}`} />
            <T x={360} y={42} size={13} color={C.muted}>Aᵗ (3 × 2)</T>
            <Mat
              x={300}
              y={56}
              rows={3}
              cols={2}
              cw={60}
              ch={56}
              cell={(i, j) => {
                const k = s.place[`${i}${j}`];
                return k === undefined ? "?" : es(A07[Math.floor(k / 3)]![k % 3]!);
              }}
              lit={(i, j) => s.place[`${i}${j}`] !== undefined}
              color={ink}
              onTap={(i, j) => set((q) => (q.pick < 0 ? q : { ...q, pick: -1, place: { ...q.place, [`${i}${j}`]: q.pick } }))}
              name={(i, j) => `Casilla de la traspuesta en fila ${i}, columna ${j}`}
            />
            <T x={110} y={210} size={12} color={C.muted}>{s.pick >= 0 ? `Elegido: ${es(A07[Math.floor(s.pick / 3)]![s.pick % 3]!)}` : "Toca un número de A"}</T>
          </Svg>
        ),
      }}
    />
  );
}

/* ── n2b-08 · La matriz inversa ── */
type S08 = { b: number[]; checked: boolean };
export function M08Inversa() {
  const sing: M2 = [
    [1, 2],
    [0.5, 1],
  ];
  return (
    <FnLesson<S08>
      id="n2b-08"
      level={LEVEL}
      title="La matriz inversa"
      initial={{ b: [1, 0, 0, 1], checked: false }}
      validate={(raw) => ({ b: Array.from({ length: 4 }, (_, i) => clamp((raw as Partial<S08>)?.b?.[i], i % 3 === 0 ? 1 : 0, -3, 3)), checked: (raw as Partial<S08>)?.checked === true })}
      check={(s) => checkInversa(s.b)}
      theory={[
        {
          eyebrow: "Explicar · inversa",
          title: "Regular y singular",
          say: "A es regular si existe A⁻¹ con A·A⁻¹ = A⁻¹·A = I. Geométricamente, A⁻¹ deshace lo que hace A. Si no existe, A es singular.",
          doubt: ["¿Toda matriz no nula tiene inversa?", "No: si A aplasta el plano en una recta, no se puede deshacer."],
          text: [<Formula key="0" tex="A\,A^{-1} = A^{-1}A = I" />, <Formula key="1" tex="(AB)^{-1} = B^{-1}A^{-1}" />, <Note key="2" tone="blue">Solo las cuadradas pueden tenerla.</Note>],
          draw: (beat) => (
            <Graph label="Una matriz y su inversa sobre una bandera" x0={-4} x1={6} y0={-3} y1={5}>
              {(plot) => (
                <>
                  <Flag plot={plot} m={I2} color={C.muted} dashed />
                  {beat >= 1 && <Flag plot={plot} m={A08} color={C.secant} />}
                  {beat >= 2 && <Flag plot={plot} m={mul2([[1, -1], [-1, 2]], A08)} color={C.tangent} />}
                </>
              )}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · sistema",
          title: "Calcularla con un sistema",
          say: "Se escribe A⁻¹ = (a b; c d) y se impone A·A⁻¹ = I: salen dos sistemas de dos ecuaciones.",
          doubt: ["¿Hay un método más rápido?", "Gauss-Jordan, en la lección siguiente."],
          text: [<Formula key="0" tex="\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}\begin{pmatrix} a & b \\ c & d \end{pmatrix} = I" />, <p key="1">a + 2c = 1, 3a + 4c = 0 …</p>, <Formula key="2" tex="A^{-1} = \begin{pmatrix} -2 & 1 \\ \tfrac32 & -\tfrac12 \end{pmatrix}" />],
          draw: () => (
            <Svg label="Sistemas para la inversa">
              <Mat x={60} y={110} rows={2} cols={2} cell={(i, j) => `${[[1, 2], [3, 4]][i - 1]![j - 1]}`} />
              <Mat x={200} y={110} rows={2} cols={2} cell={(i, j) => ["a", "b", "c", "d"][2 * (i - 1) + j - 1]!} lit={(_, j) => j === 1} />
              <T x={330} y={154} size={20} bold>= I</T>
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · singular",
          title: "Una matriz singular",
          say: "Si las filas son proporcionales, A aplasta el plano en una recta: el sistema para la inversa es incompatible.",
          doubt: ["¿Cómo se detecta?", "Al resolver sale una contradicción, como 3 = 0."],
          text: [<Formula key="0" tex="\begin{pmatrix} 1 & 2 \\ 3 & 6 \end{pmatrix}" />, <p key="1">a + 2c = 1 y 3a + 6c = 0.</p>, <p key="2">3 = 0: no tiene inversa.</p>],
          draw: () => (
            <Graph label="Una matriz singular aplasta la bandera" x0={-2} x1={8} y0={-2} y1={6}>
              {(plot) => (
                <>
                  <Flag plot={plot} m={I2} color={C.muted} dashed />
                  <Flag plot={plot} m={sing} color={RED} />
                </>
              )}
            </Graph>
          ),
        },
      ]}
      reto={{
        title: "deshacer A",
        say: "A = (2 1; 1 1) mueve la bandera. Ajusta los cuatro elementos de B hasta que B·A deje la bandera en su sitio: B será A⁻¹.",
        hint: "Mira qué hace cada columna. La solución tiene números entre −1 y 2.",
        lead: (
          <>
            Gris: la bandera. Naranja: A·bandera. Ajusta <strong>B</strong> hasta que <strong>B·A·bandera</strong> (color) vuelva al gris.
          </>
        ),
        draw: (s, set, ink) => {
          const B: M2 = [
            [s.b[0]!, s.b[1]!],
            [s.b[2]!, s.b[3]!],
          ];
          return (
            <Graph label="Reto: matriz inversa" x0={-5} x1={6} y0={-4} y1={6}>
              {(plot) => (
                <>
                  <Flag plot={plot} m={I2} color={C.muted} dashed />
                  <Flag plot={plot} m={A08} color={C.secant} />
                  <Flag plot={plot} m={mul2(B, A08)} color={ink} />
                  <g>
                    <T x={plot.left + 74} y={plot.top + 16} size={12} bold color={ink}>B</T>
                    {s.b.map((v, k) => {
                      const x = plot.left + 20 + (k % 2) * 56;
                      const y = plot.top + 34 + Math.floor(k / 2) * 96;
                      const bump = (d: number) => () => set((q) => ({ ...q, b: q.b.map((w, t) => (t === k ? Math.max(-3, Math.min(3, w + d)) : w)) }));
                      const pos = `fila ${Math.floor(k / 2) + 1}, columna ${(k % 2) + 1}`;
                      return (
                        <g key={k}>
                          <rect x={x} y={y + 12} width={44} height={26} rx={6} fill="#fff" stroke={ink} pointerEvents="none" />
                          <T x={x + 22} y={y + 31} size={14} bold color={ink}>{es(v)}</T>
                          <Btn x={x} y={y - 18} w={44} label={`Subir B ${pos}`} text="▲" color={ink} onTap={bump(1)} />
                          <Btn x={x} y={y + 40} w={44} label={`Bajar B ${pos}`} text="▼" color={ink} onTap={bump(-1)} />
                        </g>
                      );
                    })}
                  </g>
                </>
              )}
            </Graph>
          );
        },
      }}
    />
  );
}

/* ── n2b-09 · Inversa por Gauss-Jordan ── */
type S09 = { ids: string[]; checked: boolean };
export function M09GaussJordan() {
  return (
    <FnLesson<S09>
      id="n2b-09"
      level={LEVEL}
      title="Inversa por Gauss-Jordan"
      initial={{ ids: [], checked: false }}
      validate={(raw) => ({ ids: (Array.isArray((raw as Partial<S09>)?.ids) ? ((raw as Partial<S09>).ids as unknown[]) : []).filter((x): x is string => typeof x === "string" && OPS09.some((o) => o.id === x)).slice(0, 10), checked: (raw as Partial<S09>)?.checked === true })}
      check={(s) => checkGaussJordan(s.ids)}
      theory={[
        {
          eyebrow: "Explicar · método",
          title: "Convertir A en la identidad",
          say: "Se escribe [A | I] y se hacen operaciones por filas hasta que a la izquierda quede I. Lo que queda a la derecha es A⁻¹.",
          doubt: ["¿Qué operaciones valen?", "Intercambiar filas, multiplicar una fila por un número no nulo y sumarle a una fila un múltiplo de otra."],
          text: [<Formula key="0" tex="[A \mid I] \longrightarrow [I \mid A^{-1}]" />, <p key="1">Primero ceros debajo de la diagonal.</p>, <p key="2">Luego ceros encima y pivotes a 1.</p>],
          draw: (beat) => (
            <Svg label="Matriz ampliada">
              <Aug x={120} y={110} m={runOps([[1, 2, 1, 0], [3, 4, 0, 1]], [], [])} bar={2} />
              {beat >= 1 && <T x={240} y={220} bold color={C.point}>F₂ → F₂ − 3F₁</T>}
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · ejemplo",
          title: "Paso a paso",
          say: "Con A = (1 2; 3 4): F₂ − 3F₁ hace un cero; luego se normaliza y se hace cero arriba.",
          doubt: ["¿Y si un pivote es 0?", "Se intercambia con una fila de debajo que no lo tenga."],
          text: [<Formula key="0" tex="\left(\begin{array}{cc|cc} 1 & 2 & 1 & 0 \\ 0 & -2 & -3 & 1 \end{array}\right)" />, <p key="1">F₁ + F₂, F₂ · (−½).</p>, <Formula key="2" tex="A^{-1} = \begin{pmatrix} -2 & 1 \\ \tfrac32 & -\tfrac12 \end{pmatrix}" />],
          draw: () => (
            <Svg label="Primer paso de Gauss-Jordan">
              <Aug x={120} y={110} m={[[1, 2, 1, 0], [0, -2, -3, 1]]} bar={2} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · 3 × 3",
          title: "El mismo método con una 3 × 3",
          say: "Primero ceros bajo el primer pivote, luego bajo el segundo; después se normalizan los pivotes y se hacen ceros hacia arriba.",
          doubt: ["¿Cómo sé que no tiene inversa?", "Si aparece una fila de ceros a la izquierda, A es singular."],
          text: [<p key="0">F₂ + F₁, F₃ + 4F₁.</p>, <p key="1">F₃ − 5F₂: tercer pivote −16.</p>, <Note key="2" tone="green">Si un pivote sale 0, no hay inversa.</Note>],
          draw: () => (
            <Svg label="Matriz 3 × 3 ampliada">
              <Aug x={60} y={90} m={[[-1, 1, 2, 1, 0, 0], [1, 0, 3, 0, 1, 0], [4, 1, 1, 0, 0, 1]]} bar={3} cw={40} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "la inversa de (1 2; 1 3)",
        say: "Aplica operaciones por filas hasta que a la izquierda quede la identidad.",
        hint: "Primero un cero en la posición (2, 1); después en la (1, 2).",
        lead: (
          <>
            [A | I] con A = (1 2; 1 3). Toca operaciones hasta que a la izquierda quede <strong>I</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: inversa por Gauss-Jordan" group>
            <Aug x={130} y={30} m={runOps(START09, OPS09, s.ids)} bar={2} color={ink} />
            <T x={240} y={128} size={12} color={C.muted}>{s.ids.length ? s.ids.map((id) => OPS09.find((o) => o.id === id)!.label).join("  ·  ") : "Sin operaciones todavía"}</T>
            <OpsPanel ops={OPS09} ids={s.ids} y={150} color={ink} set={(ids) => set((q) => ({ ...q, ids }))} />
          </Svg>
        ),
      }}
    />
  );
}

/* ── n2b-10 · Ecuaciones matriciales ── */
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
          eyebrow: "Explicar · despejar",
          title: "Multiplicar por la inversa",
          say: "No se divide entre matrices: se multiplica por la inversa, y por el mismo lado en que está A junto a la incógnita.",
          doubt: ["¿Por qué importa el lado?", "Porque A⁻¹B y BA⁻¹ son, en general, distintas."],
          text: [<Formula key="0" tex="AX = B \Rightarrow X = A^{-1}B" />, <Formula key="1" tex="XA = B \Rightarrow X = BA^{-1}" />, <Note key="2" tone="red">A⁻¹B ≠ BA⁻¹.</Note>],
          draw: (beat) => (
            <Svg label="Dos ecuaciones matriciales">
              <T x={240} y={110} size={22} bold>A · X = B</T>
              {beat >= 1 && <T x={240} y={170} size={22} bold color={C.tangent}>X = A⁻¹ · B</T>}
              {beat >= 2 && <T x={240} y={230} size={18} bold color={RED}>A⁻¹ · B ≠ B · A⁻¹</T>}
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · ejemplo",
          title: "Un ejemplo completo",
          say: "Se calcula A⁻¹ por Gauss-Jordan y después se multiplica en el orden correcto.",
          doubt: ["¿Cómo compruebo?", "Sustituyendo: A · X tiene que dar B."],
          text: [<p key="0">A = (2 −1; 1 1), B = (4 2; 0 −2).</p>, <Formula key="1" tex="A^{-1} = \tfrac13\begin{pmatrix} 1 & 1 \\ -1 & 2 \end{pmatrix}" />, <Formula key="2" tex="X = \begin{pmatrix} \tfrac43 & 0 \\ -\tfrac43 & -2 \end{pmatrix}" />],
          draw: () => (
            <Svg label="Solución de la ecuación">
              <T x={240} y={150} size={20} bold>X = A⁻¹ · B</T>
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · agrupar",
          title: "Sacar factor común",
          say: "En ecuaciones como AX + X = B se saca X factor común: (A + I)X = B. Sin la I no tendría sentido A + 1.",
          doubt: ["¿Por qué I y no 1?", "Porque no se puede sumar un número a una matriz."],
          text: [<Formula key="0" tex="AX + X = B" />, <Formula key="1" tex="(A + I)X = B" />, <Formula key="2" tex="X = (A + I)^{-1}B" />],
          draw: () => (
            <Svg label="Sacar factor común">
              <T x={240} y={130} size={20} bold>AX + X = B</T>
              <T x={240} y={180} size={20} bold color={C.tangent}>(A + I) X = B</T>
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "despejar X en X·A = B",
        say: "Elige por qué lado multiplicar los dos miembros por A⁻¹ para despejar X.",
        hint: "A está a la derecha de X.",
        lead: (
          <>
            Ecuación <strong>X · A = B</strong>. Toca por qué lado multiplicar <strong>los dos miembros</strong> por A⁻¹.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: ecuación matricial" group>
            <T x={240} y={50} size={20} bold>X · A = B</T>
            <Btn x={60} y={70} w={170} label="Multiplicar por A⁻¹ por la izquierda" text="A⁻¹ · (…) izquierda" color={ink} active={s.side === "izquierda"} onTap={() => set((q) => ({ ...q, side: "izquierda" }))} />
            <Btn x={250} y={70} w={170} label="Multiplicar por A⁻¹ por la derecha" text="(…) · A⁻¹ derecha" color={ink} active={s.side === "derecha"} onTap={() => set((q) => ({ ...q, side: "derecha" }))} />
            {s.side === "izquierda" && <T x={240} y={140} size={18} bold color={RED}>A⁻¹ · X · A = A⁻¹ · B</T>}
            {s.side === "derecha" && (
              <>
                <T x={240} y={140} size={18} bold color={C.tangent}>X · A · A⁻¹ = B · A⁻¹ → X = B · A⁻¹</T>
                <Mat x={60} y={170} rows={2} cols={2} cell={m2cell(B)} />
                <T x={172} y={214} size={18} bold>·</T>
                <Mat x={190} y={170} rows={2} cols={2} cell={m2cell(Ainv)} />
                <T x={302} y={214} size={18} bold>=</T>
                <Mat x={330} y={170} rows={2} cols={2} cell={m2cell(mul2(B, Ainv))} lit={() => true} color={C.tangent} />
              </>
            )}
            {s.side === "" && <Mat x={190} y={170} rows={2} cols={2} cell={m2cell(A)} />}
          </Svg>
        ),
      }}
    />
  );
}

/* ── n2b-11 · Rango de una matriz ── */
type S11 = { ids: string[]; checked: boolean };
export function M11Rango() {
  return (
    <FnLesson<S11>
      id="n2b-11"
      level={LEVEL}
      title="Rango de una matriz"
      initial={{ ids: [], checked: false }}
      validate={(raw) => ({ ids: (Array.isArray((raw as Partial<S11>)?.ids) ? ((raw as Partial<S11>).ids as unknown[]) : []).filter((x): x is string => typeof x === "string" && OPS11.some((o) => o.id === x)).slice(0, 10), checked: (raw as Partial<S11>)?.checked === true })}
      check={(s) => checkRango(s.ids)}
      theory={[
        {
          eyebrow: "Explicar · rango",
          title: "Cuántas filas aportan información",
          say: "El rango es el número de filas linealmente independientes: las que no se obtienen a partir de las demás.",
          doubt: ["¿Y por columnas?", "Sale lo mismo: el rango por filas y por columnas coinciden."],
          text: [<Formula key="0" tex="\begin{pmatrix} 0 & 1 & -3 \\ -1 & 0 & -4 \\ -1 & 1 & -7 \end{pmatrix}" />, <p key="1">F₃ = F₁ + F₂.</p>, <p key="2">rg(A) = 2.</p>],
          draw: (beat) => (
            <Svg label="Una fila que depende de las otras">
              <Mat x={130} y={80} rows={3} cols={3} cw={60} ch={48} cell={(i, j) => es([[0, 1, -3], [-1, 0, -4], [-1, 1, -7]][i - 1]![j - 1]!)} lit={(i) => beat >= 1 && i === 3} color={RED} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · escalonar",
          title: "Calcular el rango escalonando",
          say: "Con operaciones por filas se hacen ceros hasta obtener una matriz escalonada. El rango es el número de filas no nulas.",
          doubt: ["¿Las operaciones cambian el rango?", "No: las operaciones elementales lo conservan."],
          text: [<p key="0">Ceros debajo de cada pivote.</p>, <p key="1">Las filas nulas, abajo.</p>, <Formula key="2" tex="\operatorname{rg}(A) \le \min(m, n)" />],
          draw: () => (
            <Svg label="Matriz escalonada">
              <Mat x={130} y={80} rows={3} cols={3} cw={60} ch={48} cell={(i, j) => (j < i ? "0" : i === 3 ? "0" : "★")} lit={(i) => i === 3} color={RED} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · proporcionales",
          title: "Filas proporcionales",
          say: "Si todas las filas son múltiplos de una, el rango es 1.",
          doubt: ["¿Y una fila de ceros?", "Nunca aporta: no cuenta para el rango."],
          text: [<Formula key="0" tex="\begin{pmatrix} 1 & 1 & 1 \\ 2 & 2 & 2 \\ 3 & 3 & 3 \end{pmatrix}" />, <p key="1">Todas son múltiplos de (1, 1, 1).</p>, <p key="2">Rango 1.</p>],
          draw: () => (
            <Svg label="Filas proporcionales">
              <Mat x={130} y={80} rows={3} cols={3} cw={60} ch={48} cell={(i) => `${i}`} lit={(i) => i > 1} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "escalonar y contar",
        say: "Aplica operaciones por filas hasta que la matriz quede escalonada. El rango será el número de filas no nulas.",
        hint: "Haz ceros en la primera columna con F₁; después mira qué pasa con F₂ y F₃.",
        lead: (
          <>
            Escalona <strong>A</strong> con operaciones por filas. Al terminar, el número de filas no nulas es el <strong>rango</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: rango por escalonamiento" group>
            <Aug x={150} y={14} m={runOps(START11, OPS11, s.ids)} ch={34} color={ink} />
            <T x={240} y={136} size={12} color={C.muted}>{s.ids.length ? s.ids.map((id) => OPS11.find((o) => o.id === id)!.label).join("  ·  ") : "Sin operaciones todavía"}</T>
            <OpsPanel ops={OPS11} ids={s.ids} y={150} color={ink} set={(ids) => set((q) => ({ ...q, ids }))} />
          </Svg>
        ),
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
const Graph4 = ({ edges, color = C.ink }: { edges: string[]; color?: string }) => (
  <g>
    {edges.map((e) => (
      <Arrow key={e} a={+e[0]!} b={+e[1]!} color={color} bend={edges.includes(`${e[1]}${e[0]}`) ? 14 : 0} />
    ))}
    {NODES.map(([x, y], i) => (
      <g key={i} pointerEvents="none">
        <circle cx={x} cy={y} r={20} fill="#fffef7" stroke={BLUE} strokeWidth={2.4} />
        <T x={x} y={y + 6} size={16} bold color={BLUE}>{i + 1}</T>
      </g>
    ))}
  </g>
);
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
          eyebrow: "Explicar · adyacencia",
          title: "De un grafo a una matriz",
          say: "Un grafo son nodos unidos por aristas. La matriz de adyacencia tiene un 1 en (i, j) si hay arista de i a j y un 0 si no.",
          doubt: ["¿Y si el grafo no es dirigido?", "Cada arista va en los dos sentidos: la matriz es simétrica."],
          text: [<Formula key="0" tex="a_{ij} = 1 \iff i \to j" />, <p key="1">Fila: salida. Columna: llegada.</p>, <Note key="2" tone="blue">Un 1 en la diagonal es un bucle.</Note>],
          draw: (beat) => (
            <Svg label="Grafo dirigido">
              <Graph4 edges={beat >= 1 ? ["12", "23", "31"] : ["12"]} />
              {beat >= 2 && <Mat x={300} y={100} rows={3} cols={3} cw={36} ch={34} cell={(i, j) => (["12", "23", "31"].includes(`${i}${j}`) ? "1" : "0")} lit={(i, j) => ["12", "23", "31"].includes(`${i}${j}`)} />}
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · caminos",
          title: "Las potencias cuentan caminos",
          say: "El elemento (i, j) de Aⁿ es el número de caminos de longitud n de i a j.",
          doubt: ["¿Por qué?", "En el producto fila por columna, aᵢₖ · aₖⱼ vale 1 solo si se puede ir de i a k y de k a j."],
          text: [<Formula key="0" tex="(A^2)_{ij} = \sum_k a_{ik}\,a_{kj}" />, <p key="1">Triángulo A–B–C no dirigido.</p>, <p key="2">De A a A en 2 pasos: A–B–A y A–C–A.</p>],
          draw: () => (
            <Svg label="Caminos de longitud dos">
              <Graph4 edges={["12", "21", "13", "31", "23", "32"]} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · aplicación",
          title: "Vuelos con trasbordo",
          say: "Si A recoge los vuelos directos entre ciudades, A² cuenta las rutas con un trasbordo.",
          doubt: ["¿Y A + A²?", "Rutas con como mucho un trasbordo."],
          text: [<p key="0">A: vuelos directos.</p>, <p key="1">A²: con una escala.</p>, <p key="2">A + A²: como mucho una escala.</p>],
          draw: () => (
            <Svg label="Grafo de vuelos">
              <Graph4 edges={["12", "21", "23", "34", "41"]} color={C.secant} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "la matriz de adyacencia",
        say: "Toca las casillas de la matriz que valen 1 para que sea la matriz de adyacencia del grafo dirigido.",
        hint: "Por cada flecha i → j, un 1 en la fila i y la columna j.",
        lead: (
          <>
            Toca las casillas que valen <strong>1</strong> en la <strong>matriz de adyacencia</strong> del grafo.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: matriz de adyacencia" group>
            <Graph4 edges={EDGES12} />
            <Mat x={280} y={70} rows={4} cols={4} cw={44} ch={44} cell={(i, j) => (s.ones.includes(`${i}${j}`) ? "1" : "0")} lit={(i, j) => s.ones.includes(`${i}${j}`)} color={ink} onTap={(i, j) => set((q) => ({ ...q, ones: toggle(q.ones, `${i}${j}`) }))} name={(i, j) => `De ${i} a ${j}`} />
          </Svg>
        ),
      }}
    />
  );
}

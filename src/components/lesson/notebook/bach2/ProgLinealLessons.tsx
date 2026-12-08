"use client";

import { Formula, Note, type Plot } from "../primitives";
import { C } from "../kit";
import { Tap } from "../eso4a/probabilidad-dibujo";
import { FnLesson, Graph } from "../bach1/FuncionesLessons";
import { GridHandle2 } from "../bach1/FuncionesLessons2";
import { ci } from "../bach1/LimitesLessons";
import { BLUE, T } from "../bach1/ProbabilidadLessons";
import { LEVEL, Slider } from "./MatricesLessons";
import { type Half, type P2, V150, Z, checkNivel, checkOptimo, checkRestriccion, checkSemiplano, checkSistemaIneq, checkVertices, es, region } from "./pl2b";

const isBool = (v: unknown) => v === true;
const r2 = (v: number) => Math.round(v * 100) / 100;
const pt = (v: unknown, fb: P2, box: [number, number, number, number]): P2 => {
  const a = Array.isArray(v) ? v : [];
  return [ci(a[0], fb[0], box[0], box[1]), ci(a[1], fb[1], box[2], box[3])];
};
const VIEW = { x0: -1, x1: 8, y0: -1, y1: 9 };
export const R150: Half[] = [
  [1, 1, 6],
  [2, 1, 8],
  [-1, 0, 0],
  [0, -1, 0],
];

/** Polígono relleno (región). */
export function Poly({ plot, pts, color = C.secant }: { plot: Plot; pts: P2[]; color?: string }) {
  if (pts.length < 3) return null;
  return <polygon points={pts.map(([x, y]) => `${r2(plot.x(x))},${r2(plot.y(y))}`).join(" ")} fill={`${color}2e`} stroke="none" pointerEvents="none" />;
}
/** Recta a·x + b·y = c en la ventana. */
export function Line2({ plot, a, b, c, color = C.ink, dashed = false, width = 2.4 }: { plot: Plot; a: number; b: number; c: number; color?: string; dashed?: boolean; width?: number }) {
  if (a === 0 && b === 0) return null;
  const [p, q]: [P2, P2] = b !== 0 ? [[VIEW.x0, (c - a * VIEW.x0) / b], [VIEW.x1, (c - a * VIEW.x1) / b]] : [[c / a, VIEW.y0], [c / a, VIEW.y1]];
  return <line x1={r2(plot.x(p[0]))} y1={r2(plot.y(p[1]))} x2={r2(plot.x(q[0]))} y2={r2(plot.y(q[1]))} stroke={color} strokeWidth={width} strokeDasharray={dashed ? "6 4" : undefined} pointerEvents="none" />;
}
/** Botón de dos posiciones dibujado en el plano. */
export function Toggle({ x, y, label, on, text, ink, onTap }: { x: number; y: number; label: string; on: boolean; text: string; ink: string; onTap: () => void }) {
  return (
    <Tap label={label} pressed={on} onTap={onTap}>
      <rect x={x} y={y} width={150} height={26} rx={8} fill="#fff" stroke={ink} strokeWidth={1.6} />
      <T x={x + 75} y={y + 17} size={12} bold color={ink}>
        {text}
      </T>
    </Tap>
  );
}
export const G = ({ label, children }: { label: string; children?: (plot: Plot) => React.ReactNode }) => (
  <Graph label={label} x0={VIEW.x0} x1={VIEW.x1} y0={VIEW.y0} y1={VIEW.y1}>
    {children}
  </Graph>
);

/* ── n2b-148 · Inecuaciones con dos incógnitas ── */
type S148 = { a: P2; b: P2; below: boolean; checked: boolean };
const BOX148: [number, number, number, number] = [0, 7, 0, 8];
export function Pl148Semiplano() {
  return (
    <FnLesson<S148>
      id="n2b-148"
      level={LEVEL}
      title="Inecuaciones lineales con dos incógnitas"
      initial={{ a: [0, 4], b: [6, 1], below: false, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<S148>;
        return { a: pt(r.a, [0, 4], BOX148), b: pt(r.b, [6, 1], BOX148), below: isBool(r.below), checked: isBool(r.checked) };
      }}
      check={(s) => checkSemiplano(s.a, s.b, s.below)}
      theory={[
        {
          eyebrow: "Explicar · semiplano",
          title: "Una recta que divide el plano",
          say: "La recta ax + by = c divide el plano en dos semiplanos. Las soluciones de ax + by ≤ c forman uno de ellos.",
          doubt: ["¿Cuál de los dos?", "Se prueba un punto que no esté en la recta, por ejemplo el origen."],
          text: [<p key="0">1. Dibujar la recta.</p>, <p key="1">2. Probar un punto.</p>, <p key="2">3. Sombrear su lado (o el otro).</p>],
          draw: () => (
            <G label="Semiplano 2x + y ≤ 8">
              {(plot) => (
                <>
                  <Poly plot={plot} pts={region([[2, 1, 8]])} />
                  <Line2 plot={plot} a={2} b={1} c={8} />
                </>
              )}
            </G>
          ),
        },
        {
          eyebrow: "Explicar · probar",
          title: "Probar un punto",
          say: "Se sustituye un punto en la inecuación: si la cumple, su lado es la solución; si no, el otro.",
          doubt: ["¿(3, 3) en 2x + y ≤ 8?", "2 · 3 + 3 = 9 > 8: no es solución."],
          text: [<p key="0">(0, 0): 0 ≤ 8, sí.</p>, <p key="1">(3, 3): 9 ≤ 8, no.</p>, <Note key="2" tone="blue">El origen ayuda.</Note>],
          draw: () => (
            <G label="Dos puntos de prueba">
              {(plot) => (
                <>
                  <Poly plot={plot} pts={region([[2, 1, 8]])} />
                  <Line2 plot={plot} a={2} b={1} c={8} />
                  <circle cx={plot.x(0)} cy={plot.y(0)} r={6} fill={C.tangent} pointerEvents="none" />
                  <circle cx={plot.x(3)} cy={plot.y(3)} r={6} fill={C.point} pointerEvents="none" />
                </>
              )}
            </G>
          ),
        },
        {
          eyebrow: "Explicar · borde",
          title: "Estricta o amplia",
          say: "Con ≤ o ≥ la recta forma parte de la solución (línea continua); con < o > no (línea discontinua).",
          doubt: ["¿x − y > 2?", "Recta x − y = 2 discontinua y el lado que no contiene al origen."],
          text: [<p key="0">≤, ≥: continua.</p>, <p key="1">&lt;, &gt;: discontinua.</p>, <Note key="2" tone="green">El borde, según el signo.</Note>],
          draw: () => (
            <G label="x − y > 2">
              {(plot) => (
                <>
                  <Poly plot={plot} pts={region([[-1, 1, -2]])} />
                  <Line2 plot={plot} a={1} b={-1} c={2} dashed />
                </>
              )}
            </G>
          ),
        },
      ]}
      reto={{
        title: "dibujar 2x + y ≤ 8",
        say: "Coloca los dos puntos sobre la recta frontera 2x + y = 8 y elige qué lado se sombrea.",
        hint: "Cortes con los ejes: x = 0 e y = 0.",
        lead: (
          <>
            Dibuja <strong>2x + y ≤ 8</strong>: coloca la recta con dos puntos y elige el <strong>lado</strong>.
          </>
        ),
        draw: (s, set, ink) => {
          const [ax, ay] = s.a;
          const [bx, by] = s.b;
          const a = ay - by;
          const b = bx - ax;
          const c = a * ax + b * ay;
          // El origen cumple a·0 + b·0 ≤ c si c ≥ 0: ese es «su» lado.
          const origin: Half = c >= 0 ? [a, b, c] : [-a, -b, -c];
          const shown: Half = s.below ? origin : [-origin[0], -origin[1], -origin[2]];
          return (
            <G label="Reto: semiplano">
              {(plot) => (
                <>
                  {(a !== 0 || b !== 0) && <Poly plot={plot} pts={region([shown])} color={ink} />}
                  <Line2 plot={plot} a={a} b={b} c={c} color={ink} />
                  <Toggle x={300} y={18} label="Cambiar el lado sombreado" on={s.below} text={s.below ? "lado del origen" : "lado opuesto"} ink={ink} onTap={() => set((q) => ({ ...q, below: !q.below }))} />
                  <GridHandle2 plot={plot} p={s.a} label="Primer punto de la recta" color={ink} box={BOX148} onChange={(p) => set((q) => ({ ...q, a: p }))} />
                  <GridHandle2 plot={plot} p={s.b} label="Segundo punto de la recta" color={ink} box={BOX148} onChange={(p) => set((q) => ({ ...q, b: p }))} />
                </>
              )}
            </G>
          );
        },
      }}
    />
  );
}

/* ── n2b-149 · Sistemas de inecuaciones ── */
type S149 = { s1: boolean; s2: boolean; p: P2; checked: boolean };
export function Pl149Sistemas() {
  return (
    <FnLesson<S149>
      id="n2b-149"
      level={LEVEL}
      title="Sistemas de inecuaciones lineales"
      initial={{ s1: false, s2: true, p: [1, 6], checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<S149>;
        return { s1: isBool(r.s1), s2: isBool(r.s2), p: pt(r.p, [1, 6], [0, 7, 0, 8]), checked: isBool(r.checked) };
      }}
      check={(s) => checkSistemaIneq(s.s1, s.s2, s.p)}
      theory={[
        {
          eyebrow: "Explicar · intersección",
          title: "Intersectar semiplanos",
          say: "Las soluciones de un sistema de inecuaciones son los puntos que cumplen todas a la vez: la intersección de los semiplanos.",
          doubt: ["¿Cómo se dibuja?", "Se sombrea cada semiplano y se queda la parte común."],
          text: [<Formula key="0" tex="\begin{cases} x + y \le 4 \\ x - y \ge 1 \end{cases}" />, <p key="1">Parte común de los dos.</p>, <p key="2">Esquina: (2,5; 1,5).</p>],
          draw: () => (
            <G label="Sistema de dos inecuaciones">
              {(plot) => (
                <>
                  <Poly plot={plot} pts={region([[1, 1, 4], [-1, 1, -1]])} />
                  <Line2 plot={plot} a={1} b={1} c={4} />
                  <Line2 plot={plot} a={1} b={-1} c={1} color={BLUE} />
                </>
              )}
            </G>
          ),
        },
        {
          eyebrow: "Explicar · esquina",
          title: "Puntos de corte",
          say: "Las esquinas de la región son cortes de las rectas frontera: se resuelve el sistema de las dos ecuaciones.",
          doubt: ["¿x + y = 4, x − y = 1?", "Sumando: 2x = 5, x = 2,5 e y = 1,5."],
          text: [<p key="0">Sumar las ecuaciones.</p>, <p key="1">x = 2,5.</p>, <p key="2">y = 1,5.</p>],
          draw: () => (
            <G label="Esquina de la región">
              {(plot) => (
                <>
                  <Poly plot={plot} pts={region([[1, 1, 4], [-1, 1, -1]])} />
                  <circle cx={plot.x(2.5)} cy={plot.y(1.5)} r={6} fill={C.point} pointerEvents="none" />
                </>
              )}
            </G>
          ),
        },
        {
          eyebrow: "Explicar · vacía",
          title: "Región vacía",
          say: "Si los semiplanos no tienen puntos en común, el sistema no tiene solución.",
          doubt: ["¿x + y ≤ 2 y x + y ≥ 5?", "Son bandas paralelas sin parte común: no hay solución."],
          text: [<p key="0">x + y ≤ 2.</p>, <p key="1">x + y ≥ 5.</p>, <Note key="2" tone="red">Sin solución.</Note>],
          draw: () => (
            <G label="Semiplanos sin parte común">
              {(plot) => (
                <>
                  <Poly plot={plot} pts={region([[1, 1, 2]])} />
                  <Poly plot={plot} pts={region([[-1, -1, -5]])} color={BLUE} />
                </>
              )}
            </G>
          ),
        },
      ]}
      reto={{
        title: "la región de x + y ≤ 5 y x − y ≥ 1",
        say: "Elige el lado de cada inecuación (se sombrea su parte común) y lleva el punto a la esquina de la región.",
        hint: "Prueba el origen en cada inecuación.",
        lead: (
          <>
            <strong>x + y ≤ 5</strong> y <strong>x − y ≥ 1</strong>. Elige los lados y lleva el punto a la <strong>esquina</strong>.
          </>
        ),
        draw: (s, set, ink) => {
          const h1: Half = s.s1 ? [1, 1, 5] : [-1, -1, -5];
          const h2: Half = s.s2 ? [-1, 1, -1] : [1, -1, 1];
          return (
            <G label="Reto: sistema de inecuaciones">
              {(plot) => (
                <>
                  <Poly plot={plot} pts={region([h1, h2])} color={ink} />
                  <Line2 plot={plot} a={1} b={1} c={5} />
                  <Line2 plot={plot} a={1} b={-1} c={1} color={BLUE} />
                  <Toggle x={20} y={14} label="Lado de x + y ≤ 5" on={s.s1} text={s.s1 ? "x + y ≤ 5: origen" : "x + y ≤ 5: opuesto"} ink={C.ink} onTap={() => set((q) => ({ ...q, s1: !q.s1 }))} />
                  <Toggle x={300} y={14} label="Lado de x − y ≥ 1" on={s.s2} text={s.s2 ? "x − y ≥ 1: sin origen" : "x − y ≥ 1: con origen"} ink={BLUE} onTap={() => set((q) => ({ ...q, s2: !q.s2 }))} />
                  <GridHandle2 plot={plot} p={s.p} label="Esquina de la región" color={ink} box={[0, 7, 0, 8]} onChange={(p) => set((q) => ({ ...q, p }))} />
                </>
              )}
            </G>
          );
        },
      }}
    />
  );
}

/* ── n2b-150 · Región factible y vértices ── */
type S150 = { ps: P2[]; checked: boolean };
const INIT150: P2[] = [
  [1, 1],
  [3, 2],
  [5, 5],
  [1, 4],
];
export function Pl150Vertices() {
  return (
    <FnLesson<S150>
      id="n2b-150"
      level={LEVEL}
      title="Región factible y vértices"
      initial={{ ps: INIT150, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<S150>;
        const a = Array.isArray(r.ps) ? r.ps : [];
        return { ps: INIT150.map((d, i) => pt(a[i], d, [0, 7, 0, 8])), checked: isBool(r.checked) };
      }}
      check={(s) => checkVertices(s.ps)}
      theory={[
        {
          eyebrow: "Explicar · factible",
          title: "La región de soluciones posibles",
          say: "La región factible es el conjunto de puntos que cumplen todas las restricciones. Suele ser un polígono convexo.",
          doubt: ["¿Por qué x, y ≥ 0?", "Suelen ser cantidades: no pueden ser negativas."],
          text: [<Formula key="0" tex="\begin{cases} x + y \le 6 \\ 2x + y \le 8 \\ x,\ y \ge 0 \end{cases}" />, <p key="1">Un cuadrilátero.</p>, <Note key="2" tone="blue">Convexa.</Note>],
          draw: () => (
            <G label="Región factible">
              {(plot) => (
                <>
                  <Poly plot={plot} pts={region(R150)} />
                  <Line2 plot={plot} a={1} b={1} c={6} />
                  <Line2 plot={plot} a={2} b={1} c={8} color={BLUE} />
                </>
              )}
            </G>
          ),
        },
        {
          eyebrow: "Explicar · vértices",
          title: "Los vértices",
          say: "Los vértices son los cortes de dos rectas frontera que cumplen las demás restricciones.",
          doubt: ["¿(2, 4)?", "x + y = 6 y 2x + y = 8: restando, x = 2 e y = 4."],
          text: [<p key="0">(0, 0), (4, 0).</p>, <p key="1">(2, 4), (0, 6).</p>, <Note key="2" tone="green">Cortes que cumplen todo.</Note>],
          draw: () => (
            <G label="Vértices de la región">
              {(plot) => (
                <>
                  <Poly plot={plot} pts={region(R150)} />
                  {V150.map(([x, y]) => (
                    <circle key={`${x}-${y}`} cx={plot.x(x)} cy={plot.y(y)} r={6} fill={C.point} pointerEvents="none" />
                  ))}
                </>
              )}
            </G>
          ),
        },
        {
          eyebrow: "Explicar · descartar",
          title: "Cortes que no valen",
          say: "No todo corte de dos rectas es vértice: (0, 8) está en 2x + y = 8 y en x = 0, pero no cumple x + y ≤ 6.",
          doubt: ["¿Y (6, 0)?", "Tampoco: 2 · 6 = 12 > 8."],
          text: [<p key="0">(0, 8): 8 ≤ 6, no.</p>, <p key="1">(6, 0): 12 ≤ 8, no.</p>, <Note key="2" tone="red">Descartados.</Note>],
          draw: () => (
            <G label="Cortes descartados">
              {(plot) => (
                <>
                  <Poly plot={plot} pts={region(R150)} />
                  <circle cx={plot.x(0)} cy={plot.y(8)} r={6} fill="#fff" stroke={C.point} strokeWidth={2} pointerEvents="none" />
                  <circle cx={plot.x(6)} cy={plot.y(0)} r={6} fill="#fff" stroke={C.point} strokeWidth={2} pointerEvents="none" />
                </>
              )}
            </G>
          ),
        },
      ]}
      reto={{
        title: "los cuatro vértices",
        say: "Restricciones: x + y ≤ 6, 2x + y ≤ 8, x ≥ 0, y ≥ 0. Lleva los cuatro puntos a los vértices de la región factible.",
        hint: "Uno de ellos sale de resolver x + y = 6 y 2x + y = 8.",
        lead: (
          <>
            x + y ≤ 6, 2x + y ≤ 8, x, y ≥ 0. Coloca los <strong>4 vértices</strong> de la región factible.
          </>
        ),
        draw: (s, set, ink) => (
          <G label="Reto: vértices de la región">
            {(plot) => (
              <>
                <Line2 plot={plot} a={1} b={1} c={6} />
                <Line2 plot={plot} a={2} b={1} c={8} color={BLUE} />
                <polygon points={s.ps.map(([x, y]) => `${r2(plot.x(x))},${r2(plot.y(y))}`).join(" ")} fill={`${ink}22`} stroke={ink} strokeWidth={1.6} strokeDasharray="5 4" pointerEvents="none" />
                {s.ps.map((p, i) => (
                  <GridHandle2 key={i} plot={plot} p={p} label={`Vértice ${i + 1}`} color={ink} box={[0, 7, 0, 8]} onChange={(np) => set((q) => ({ ...q, ps: q.ps.map((o, j) => (j === i ? np : o)) }))} />
                ))}
              </>
            )}
          </G>
        ),
      }}
    />
  );
}

/* ── n2b-151 · Planteamiento ── */
type S151 = { a: number; b: number; c: number; checked: boolean };
export function Pl151Modelo() {
  return (
    <FnLesson<S151>
      id="n2b-151"
      level={LEVEL}
      title="Programación lineal: modelizar un problema"
      initial={{ a: 1, b: 1, c: 6, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<S151>;
        return { a: ci(r.a, 1, 1, 4), b: ci(r.b, 1, 1, 4), c: ci(r.c, 6, 4, 12), checked: isBool(r.checked) };
      }}
      check={(s) => checkRestriccion(s.a, s.b, s.c)}
      theory={[
        {
          eyebrow: "Explicar · qué es",
          title: "Qué es la programación lineal",
          say: "Buscar el máximo o el mínimo de una función lineal Z = ax + by (función objetivo) sujeta a restricciones lineales.",
          doubt: ["¿Para qué?", "Producción, dietas, transporte: repartir recursos limitados."],
          text: [<p key="0">Variables: x, y.</p>, <p key="1">Función objetivo: Z = ax + by.</p>, <p key="2">Restricciones: inecuaciones.</p>],
          draw: () => (
            <G label="Región del problema">
              {(plot) => <Poly plot={plot} pts={region(R150)} />}
            </G>
          ),
        },
        {
          eyebrow: "Explicar · ejemplo",
          title: "Mesas y sillas",
          say: "Un taller hace x mesas (30 € cada una) e y sillas (20 €). Hay 6 h de montaje (1 h cada pieza) y 8 h de carpintería (2 h por mesa, 1 h por silla).",
          doubt: ["¿Beneficio de 2 mesas y 3 sillas?", "30 · 2 + 20 · 3 = 120 €."],
          text: [<Formula key="0" tex="Z = 30x + 20y\ \ (\max)" />, <Formula key="1" tex="x + y \le 6,\ \ 2x + y \le 8" />, <p key="2">x, y ≥ 0.</p>],
          draw: () => (
            <G label="Restricciones de mesas y sillas">
              {(plot) => (
                <>
                  <Poly plot={plot} pts={region(R150)} />
                  <Line2 plot={plot} a={1} b={1} c={6} />
                  <Line2 plot={plot} a={2} b={1} c={8} color={BLUE} />
                </>
              )}
            </G>
          ),
        },
        {
          eyebrow: "Explicar · elementos",
          title: "Elementos del modelo",
          say: "Cada frase del enunciado se traduce: lo que se decide (variables), lo que se quiere optimizar (función objetivo) y los límites (restricciones).",
          doubt: ["¿Y «al menos 1 silla»?", "Restricción y ≥ 1."],
          text: [<p key="0">Decidir: variables.</p>, <p key="1">Optimizar: Z.</p>, <p key="2">Límites: restricciones.</p>],
          draw: () => (
            <G label="Un plan de producción">
              {(plot) => (
                <>
                  <Poly plot={plot} pts={region(R150)} />
                  <circle cx={plot.x(2)} cy={plot.y(3)} r={6} fill={C.point} pointerEvents="none" />
                </>
              )}
            </G>
          ),
        },
      ]}
      reto={{
        title: "la restricción de carpintería",
        say: "Cada mesa (x) necesita 2 h de carpintería y cada silla (y), 1 h; hay 8 h. Ajusta a, b y c en ax + by ≤ c hasta escribir esa restricción.",
        hint: "Horas usadas: 2 por cada mesa más 1 por cada silla.",
        lead: (
          <>
            2 h por mesa, 1 h por silla, 8 h en total. Ajusta <strong>ax + by ≤ c</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <G label="Reto: plantear una restricción">
            {(plot) => (
              <>
                <Poly plot={plot} pts={region([[s.a, s.b, s.c], [-1, 0, 0], [0, -1, 0]])} color={ink} />
                <Line2 plot={plot} a={s.a} b={s.b} c={s.c} color={ink} />
                <T x={plot.x(5.2)} y={plot.y(8.3)} size={14} bold color={ink}>{`${s.a === 1 ? "" : es(s.a)}x + ${s.b === 1 ? "" : es(s.b)}y ≤ ${es(s.c)}`}</T>
                <Slider x0={plot.x(4.6)} w={plot.x(7.6) - plot.x(4.6)} y={plot.y(7.2)} min={1} max={4} value={s.a} label="Coeficiente a" color={ink} text={`a = ${es(s.a)}`} onChange={(a) => set((q) => ({ ...q, a }))} />
                <Slider x0={plot.x(4.6)} w={plot.x(7.6) - plot.x(4.6)} y={plot.y(6.2)} min={1} max={4} value={s.b} label="Coeficiente b" color={ink} text={`b = ${es(s.b)}`} onChange={(b) => set((q) => ({ ...q, b }))} />
                <Slider x0={plot.x(4.6)} w={plot.x(7.6) - plot.x(4.6)} y={plot.y(5.2)} min={4} max={12} value={s.c} label="Horas c" color={ink} text={`c = ${es(s.c)}`} onChange={(c) => set((q) => ({ ...q, c }))} />
              </>
            )}
          </G>
        ),
      }}
    />
  );
}

/* ── n2b-152 · Teorema fundamental ── */
type S152 = { p: P2; checked: boolean };
export function Pl152Teorema() {
  return (
    <FnLesson<S152>
      id="n2b-152"
      level={LEVEL}
      title="Teorema fundamental y método algebraico"
      initial={{ p: [1, 1], checked: false }}
      validate={(raw) => ({ p: pt((raw as Partial<S152>)?.p, [1, 1], [0, 7, 0, 8]), checked: isBool((raw as Partial<S152>)?.checked) })}
      check={(s) => checkOptimo(s.p)}
      theory={[
        {
          eyebrow: "Explicar · teorema",
          title: "El óptimo está en un vértice",
          say: "Si la región factible es un polígono acotado, el máximo y el mínimo de Z = ax + by se alcanzan en vértices (o en todo un lado entre dos vértices).",
          doubt: ["¿Por qué en un vértice?", "Z crece en una dirección fija: lo más lejos posible en esa dirección es una esquina."],
          text: [<p key="0">Región acotada.</p>, <p key="1">Óptimo en un vértice.</p>, <Note key="2" tone="blue">O en todo un lado.</Note>],
          draw: () => (
            <G label="Vértices de la región">
              {(plot) => (
                <>
                  <Poly plot={plot} pts={region(R150)} />
                  {V150.map(([x, y]) => (
                    <circle key={`${x}-${y}`} cx={plot.x(x)} cy={plot.y(y)} r={6} fill={C.point} pointerEvents="none" />
                  ))}
                </>
              )}
            </G>
          ),
        },
        {
          eyebrow: "Explicar · algebraico",
          title: "Método algebraico",
          say: "Se calculan los vértices, se evalúa Z en cada uno y se elige el mayor (o el menor).",
          doubt: ["¿Con Z = 30x + 20y?", "0, 120, 140 y 120: máximo 140 en (2, 4)."],
          text: [<p key="0">Z(0, 0) = 0, Z(4, 0) = 120.</p>, <p key="1">Z(2, 4) = 140, Z(0, 6) = 120.</p>, <Note key="2" tone="green">Máximo: 140 en (2, 4).</Note>],
          draw: () => (
            <G label="Valores de Z en los vértices">
              {(plot) => (
                <>
                  <Poly plot={plot} pts={region(R150)} />
                  {V150.map(([x, y]) => (
                    <T key={`${x}-${y}`} x={plot.x(x) + 22} y={plot.y(y) - 8} size={12} bold color={C.point}>
                      {es(Z([x, y]))}
                    </T>
                  ))}
                </>
              )}
            </G>
          ),
        },
        {
          eyebrow: "Explicar · mínimo",
          title: "Máximo y mínimo",
          say: "El mismo método da el mínimo: el menor de los valores en los vértices. Aquí, Z = 0 en (0, 0).",
          doubt: ["¿Y si dos vértices empatan?", "Todo el lado entre ellos es solución: infinitas soluciones."],
          text: [<p key="0">Mínimo: 0 en (0, 0).</p>, <p key="1">Empate: todo un lado.</p>, <Note key="2" tone="blue">Infinitas soluciones.</Note>],
          draw: () => (
            <G label="Mínimo en el origen">
              {(plot) => (
                <>
                  <Poly plot={plot} pts={region(R150)} />
                  <circle cx={plot.x(0)} cy={plot.y(0)} r={7} fill={C.point} pointerEvents="none" />
                </>
              )}
            </G>
          ),
        },
      ]}
      reto={{
        title: "el plan más rentable",
        say: "Mesas y sillas: Z = 30x + 20y en la región sombreada. Mueve el plan de producción hasta el de máximo beneficio.",
        hint: "Compara Z en los vértices.",
        lead: (
          <>
            Z = 30x + 20y. Lleva el plan (x, y) al de <strong>máximo beneficio</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <G label="Reto: teorema fundamental">
            {(plot) => (
              <>
                <Poly plot={plot} pts={region(R150)} />
                <T x={plot.x(s.p[0]) + 30} y={plot.y(s.p[1]) - 12} size={13} bold color={ink}>{`Z = ${es(Z(s.p))}`}</T>
                <GridHandle2 plot={plot} p={s.p} label="Plan de producción" color={ink} box={[0, 7, 0, 8]} onChange={(p) => set((q) => ({ ...q, p }))} />
              </>
            )}
          </G>
        ),
      }}
    />
  );
}

/* ── n2b-153 · Rectas de nivel ── */
type SK = { k: number; checked: boolean };
export function Pl153Nivel() {
  return (
    <FnLesson<SK>
      id="n2b-153"
      level={LEVEL}
      title="Método gráfico: rectas de nivel"
      initial={{ k: 4, checked: false }}
      validate={(raw) => ({ k: ci((raw as Partial<SK>)?.k, 4, 0, 20), checked: isBool((raw as Partial<SK>)?.checked) })}
      check={(s) => checkNivel(10 * s.k)}
      theory={[
        {
          eyebrow: "Explicar · nivel",
          title: "Una familia de rectas paralelas",
          say: "Las rectas 30x + 20y = k son las rectas de nivel de Z: en cada una Z vale k. Todas son paralelas, con pendiente −30/20 = −1,5.",
          doubt: ["¿Hacia dónde crece Z?", "Hacia arriba a la derecha: al alejarse del origen."],
          text: [<Formula key="0" tex="30x + 20y = k" />, <p key="1">Pendiente −1,5.</p>, <Note key="2" tone="blue">Paralelas.</Note>],
          draw: () => (
            <G label="Rectas de nivel">
              {(plot) => (
                <>
                  <Poly plot={plot} pts={region(R150)} />
                  {[60, 120, 180].map((k) => (
                    <Line2 key={k} plot={plot} a={30} b={20} c={k} color={C.muted} dashed />
                  ))}
                </>
              )}
            </G>
          ),
        },
        {
          eyebrow: "Explicar · desplazar",
          title: "Desplazar hasta el último contacto",
          say: "Se desplaza la recta de nivel en el sentido en que crece Z. El último punto de la región que toca es el máximo.",
          doubt: ["¿Y el mínimo?", "El primer punto que toca al entrar en la región."],
          text: [<p key="0">Z = 120: pasa por (4, 0) y (0, 6).</p>, <p key="1">Z = 140: solo toca (2, 4).</p>, <Note key="2" tone="green">Último contacto: máximo.</Note>],
          draw: () => (
            <G label="Último contacto">
              {(plot) => (
                <>
                  <Poly plot={plot} pts={region(R150)} />
                  <Line2 plot={plot} a={30} b={20} c={140} color={C.point} />
                </>
              )}
            </G>
          ),
        },
        {
          eyebrow: "Explicar · paralela a un lado",
          title: "Si la recta es paralela a un lado",
          say: "Si las rectas de nivel son paralelas a un lado de la región, el último contacto es todo ese lado: infinitas soluciones.",
          doubt: ["¿Ejemplo?", "Z = 2x + y con el lado 2x + y = 8."],
          text: [<p key="0">Misma pendiente que un lado.</p>, <p key="1">Contacto: todo el lado.</p>, <Note key="2" tone="blue">Infinitas soluciones.</Note>],
          draw: () => (
            <G label="Recta de nivel paralela a un lado">
              {(plot) => (
                <>
                  <Poly plot={plot} pts={region(R150)} />
                  <Line2 plot={plot} a={2} b={1} c={8} color={C.point} />
                </>
              )}
            </G>
          ),
        },
      ]}
      reto={{
        title: "el último contacto",
        say: "Z = 30x + 20y. Desliza la recta de nivel hasta la última posición en la que todavía toca la región factible.",
        hint: "Pasa por un vértice.",
        lead: (
          <>
            Z = 30x + 20y. Desliza la <strong>recta de nivel</strong> hasta su <strong>último contacto</strong> con la región.
          </>
        ),
        draw: (s, set, ink) => (
          <G label="Reto: rectas de nivel">
            {(plot) => (
              <>
                <Poly plot={plot} pts={region(R150)} />
                <Line2 plot={plot} a={30} b={20} c={10 * s.k} color={ink} width={3} />
                <Slider x0={plot.x(4)} w={plot.x(7.6) - plot.x(4)} y={plot.y(8.2)} min={0} max={20} value={s.k} label="Valor de Z" color={ink} text={`Z = ${es(10 * s.k)}`} onChange={(k) => set((q) => ({ ...q, k }))} />
              </>
            )}
          </G>
        ),
      }}
    />
  );
}

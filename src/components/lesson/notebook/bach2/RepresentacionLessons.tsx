"use client";

import { Formula, Note } from "../primitives";
import { C } from "../kit";
import { FnLesson, Graph, safe } from "../bach1/FuncionesLessons";
import { GridHandle2, VHandle } from "../bach1/FuncionesLessons2";
import { HHandle, HLine, Hole, VLine, ci } from "../bach1/LimitesLessons";
import { T } from "../bach1/ProbabilidadLessons";
import { LEVEL } from "./MatricesLessons";
import { KEY90, NAMES90, checkCortes, checkEsquema, checkExtremos, checkImpar, checkInflexiones, checkOblicua2 } from "./rep2b";

type P2 = [number, number];
const isBool = (v: unknown) => v === true;
const Dot = ({ x, y, color }: { x: number; y: number; color: string }) => <circle cx={x} cy={y} r={5} fill={color} pointerEvents="none" />;
const pt = (v: unknown, fb: P2, box: [number, number, number, number]): P2 => {
  const a = Array.isArray(v) ? v : [];
  return [ci(a[0], fb[0], box[0], box[1]), ci(a[1], fb[1], box[2], box[3])];
};
const MARK = [C.point, C.secant, C.tangent];

/* ── n2b-85 · Dominio, cortes y signo ── */
type SX = { xs: number[]; checked: boolean };
const f85 = (x: number) => x ** 3 - x;
export function Rf85Cortes() {
  const init = [-3, 2, 3];
  return (
    <FnLesson<SX>
      id="n2b-85"
      level={LEVEL}
      title="Dominio, puntos de corte y signo"
      initial={{ xs: init, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<SX>;
        const a = Array.isArray(r.xs) ? r.xs : [];
        return { xs: init.map((d, i) => ci(a[i], d, -3, 3)), checked: isBool(r.checked) };
      }}
      check={(s) => checkCortes(s.xs)}
      theory={[
        {
          eyebrow: "Explicar · dominio",
          title: "Dónde existe la función",
          say: "Se excluyen los valores que anulan un denominador, los que dejan negativo el radicando de una raíz par y los que no dejan positivo el argumento de un logaritmo.",
          doubt: ["¿ln(x² − 1)?", "x² − 1 > 0: x < −1 o x > 1."],
          text: [<p key="0">Denominador ≠ 0.</p>, <p key="1">Raíz par: radicando ≥ 0.</p>, <p key="2">Logaritmo: argumento &gt; 0.</p>],
          draw: () => (
            <Graph label="ln(x² − 1)" y0={-4} y1={4} fns={[{ f: safe((x) => Math.log(x * x - 1)) }]}>
              {(plot) => (
                <>
                  <VLine plot={plot} x={-1} color={C.muted} />
                  <VLine plot={plot} x={1} color={C.muted} />
                </>
              )}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · cortes",
          title: "Puntos de corte",
          say: "Con el eje Y: (0, f(0)), si 0 está en el dominio. Con el eje X: las soluciones de f(x) = 0.",
          doubt: ["¿(x − 1)/(x + 2)?", "Eje Y: (0, −1/2). Eje X: (1, 0)."],
          text: [<p key="0">Eje Y: x = 0.</p>, <p key="1">Eje X: f(x) = 0.</p>, <Formula key="2" tex="\dfrac{x - 1}{x + 2}:\ (0, -\tfrac12),\ (1, 0)" />],
          draw: () => (
            <Graph label="(x − 1)/(x + 2)" y0={-5} y1={5} fns={[{ f: safe((x) => (x - 1) / (x + 2)) }]}>
              {(plot) => (
                <>
                  <Dot x={plot.x(0)} y={plot.y(-0.5)} color={C.secant} />
                  <Dot x={plot.x(1)} y={plot.y(0)} color={C.point} />
                </>
              )}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · signo",
          title: "El signo por intervalos",
          say: "Los ceros y las discontinuidades parten la recta en intervalos; en cada uno, f tiene signo constante. Basta probar un valor de cada uno.",
          doubt: ["¿Por qué constante?", "Una función continua no cambia de signo sin pasar por 0 (Bolzano)."],
          text: [<p key="0">Ceros y discontinuidades.</p>, <p key="1">Un valor de prueba por intervalo.</p>, <Note key="2" tone="blue">Signo constante en cada uno.</Note>],
          draw: () => (
            <Graph label="Signo de x³ − x" x0={-2} x1={2} y0={-2} y1={2} fns={[{ f: f85 }]}>
              {(plot) => (
                <>
                  <rect x={plot.x(-1)} width={plot.x(0) - plot.x(-1)} y={plot.top} height={plot.bottom - plot.top} fill={`${C.tangent}1c`} pointerEvents="none" />
                  <rect x={plot.x(1)} width={plot.right - plot.x(1)} y={plot.top} height={plot.bottom - plot.top} fill={`${C.tangent}1c`} pointerEvents="none" />
                </>
              )}
            </Graph>
          ),
        },
      ]}
      reto={{
        title: "los cortes con el eje X",
        say: "f(x) = x³ − x. Coloca las tres marcas en los puntos de corte con el eje X. Cuando estén bien, aparecerá la gráfica.",
        hint: "Saca factor común: x(x² − 1).",
        lead: (
          <>
            f(x) = x³ − x. Lleva las tres marcas a los <strong>cortes con el eje X</strong>.
          </>
        ),
        draw: (s, set, ink, solved) => (
          <Graph label="Reto: puntos de corte" x0={-3.5} x1={3.5} y0={-4} y1={4} fns={solved ? [{ f: safe(f85) }] : []}>
            {(plot) =>
              s.xs.map((x, i) => (
                <HHandle key={i} plot={plot} x={x} y={0} label={`Corte ${i + 1}`} color={MARK[i] ?? ink} lo={-3} hi={3} onChange={(v) => set((q) => ({ ...q, xs: q.xs.map((o, j) => (j === i ? v : o)) }))} />
              ))
            }
          </Graph>
        ),
      }}
    />
  );
}

/* ── n2b-86 · Simetrías y periodicidad ── */
type SP = { p: P2; checked: boolean };
const f86 = (x: number) => (x ** 3 - 5 * x) / 6;
export function Rf86Simetrias() {
  return (
    <FnLesson<SP>
      id="n2b-86"
      level={LEVEL}
      title="Simetrías y periodicidad"
      initial={{ p: [-1, 3], checked: false }}
      validate={(raw) => ({ p: pt((raw as Partial<SP>)?.p, [-1, 3], [-4, 0, -4, 4]), checked: isBool((raw as Partial<SP>)?.checked) })}
      check={(s) => checkImpar(s.p)}
      theory={[
        {
          eyebrow: "Explicar · par",
          title: "Funciones pares",
          say: "f es par si f(−x) = f(x): su gráfica es simétrica respecto del eje Y.",
          doubt: ["¿Ejemplos?", "x², cos x, |x|, x⁴ − 2x²."],
          text: [<Formula key="0" tex="f(-x) = f(x)" />, <p key="1">Simetría respecto del eje Y.</p>, <p key="2">x², cos x.</p>],
          draw: () => <Graph label="x² − 2" y0={-3} y1={6} fns={[{ f: (x) => x * x - 2 }]} />,
        },
        {
          eyebrow: "Explicar · impar",
          title: "Funciones impares",
          say: "f es impar si f(−x) = −f(x): su gráfica es simétrica respecto del origen. Si es par o impar, basta estudiarla para x ≥ 0.",
          doubt: ["¿x² + x?", "Ni par ni impar: f(−x) = x² − x."],
          text: [<Formula key="0" tex="f(-x) = -f(x)" />, <p key="1">Simetría respecto del origen.</p>, <p key="2">x³, sen x, x/(x² + 1).</p>],
          draw: () => <Graph label="x/(x² + 1)" x0={-6} x1={6} y0={-1} y1={1} fns={[{ f: (x) => x / (x * x + 1) }]} />,
        },
        {
          eyebrow: "Explicar · periodo",
          title: "Periodicidad",
          say: "f es periódica de periodo T si f(x + T) = f(x) para todo x: basta estudiarla en un intervalo de longitud T.",
          doubt: ["¿sen x?", "Periodo 2π."],
          text: [<Formula key="0" tex="f(x + T) = f(x)" />, <p key="1">sen x, cos x: T = 2π.</p>, <p key="2">tg x: T = π.</p>],
          draw: () => <Graph label="sen x" x0={-7} x1={7} y0={-2} y1={2} fns={[{ f: Math.sin }]} />,
        },
      ]}
      reto={{
        title: "completar por simetría",
        say: "f es impar y ya está dibujada para x ≥ 0, con A(3, 2). Lleva A′ al punto simétrico; entonces aparecerá la otra mitad.",
        hint: "Impar: f(−x) = −f(x).",
        lead: (
          <>
            f es <strong>impar</strong>. Lleva <strong>A′</strong> al simétrico de A(3, 2) para completar la gráfica.
          </>
        ),
        draw: (s, set, ink, solved) => (
          <Graph label="Reto: simetría impar" y0={-4} y1={4} fns={[{ f: (x) => (x >= 0 ? f86(x) : NaN) }, ...(solved ? [{ f: (x: number) => (x < 0 ? f86(x) : NaN), color: ink }] : [])]}>
            {(plot) => (
              <>
                <Dot x={plot.x(3)} y={plot.y(2)} color={C.curve} />
                <T x={plot.x(3) + 12} y={plot.y(2) - 8} size={13} bold color={C.curve}>
                  A
                </T>
                <GridHandle2 plot={plot} p={s.p} label="Punto A′" color={ink} box={[-4, 0, -4, 4]} onChange={(p) => set((q) => ({ ...q, p }))} />
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

/* ── n2b-87 · Asíntotas ── */
type SY = { y1: number; y2: number; checked: boolean };
const f87 = (x: number) => (x * x + x + 1) / (x - 1);
export function Rf87Asintotas() {
  return (
    <FnLesson<SY>
      id="n2b-87"
      level={LEVEL}
      title="Asíntotas y ramas infinitas"
      initial={{ y1: 0, y2: 0, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<SY>;
        return { y1: ci(r.y1, 0, -8, 10), y2: ci(r.y2, 0, -8, 10), checked: isBool(r.checked) };
      }}
      check={(s) => checkOblicua2(s.y1, s.y2)}
      theory={[
        {
          eyebrow: "Explicar · tres clases",
          title: "Verticales, horizontales y oblicuas",
          say: "Verticales: donde algún lateral es ±∞. Horizontales: lím x→±∞ f(x) = k finito. Oblicuas y = mx + n: m = lím f(x)/x y n = lím (f(x) − mx).",
          doubt: ["¿Puede haber horizontal y oblicua a la vez?", "En el mismo lado, no."],
          text: [<p key="0">x = a: lateral ±∞.</p>, <p key="1">y = k: límite en ±∞.</p>, <Formula key="2" tex="m = \lim \dfrac{f(x)}{x},\ \ n = \lim\,(f(x) - mx)" />],
          draw: () => (
            <Graph label="(2x + 1)/(x − 1)" y0={-6} y1={8} fns={[{ f: safe((x) => (2 * x + 1) / (x - 1)) }]}>
              {(plot) => (
                <>
                  <VLine plot={plot} x={1} color={C.secant} />
                  <HLine plot={plot} y={2} color={C.secant} />
                </>
              )}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · racionales",
          title: "En funciones racionales",
          say: "Horizontal si grado P ≤ grado Q. Oblicua si grado P = grado Q + 1: sale dividiendo. Si no, rama parabólica.",
          doubt: ["¿(x² + x + 1)/(x − 1)?", "Dividiendo: x + 2 + 3/(x − 1). Oblicua y = x + 2."],
          text: [<p key="0">gr P ≤ gr Q: horizontal.</p>, <p key="1">gr P = gr Q + 1: oblicua.</p>, <p key="2">gr P &gt; gr Q + 1: rama parabólica.</p>],
          draw: () => <Graph label="x³/(x² + 1)" y0={-5} y1={5} fns={[{ f: safe((x) => x ** 3 / (x * x + 1)) }, { f: (x) => x, color: C.secant, dashed: true }]} />,
        },
        {
          eyebrow: "Explicar · hueco",
          title: "¿Asíntota o hueco?",
          say: "Si x = a anula numerador y denominador, puede ser un hueco y no una asíntota: hay que calcular el límite.",
          doubt: ["¿(x² − 1)/(x − 1) en 1?", "Límite 2: hueco, no asíntota."],
          text: [<p key="0">Anula los dos: calcular el límite.</p>, <p key="1">Finito: hueco.</p>, <p key="2">±∞: asíntota.</p>],
          draw: () => (
            <Graph label="Hueco en x = 1" y0={-3} y1={6} fns={[{ f: (x) => (Math.abs(x - 1) < 0.03 ? NaN : x + 1) }]}>
              {(plot) => <Hole plot={plot} x={1} y={2} />}
            </Graph>
          ),
        },
      ]}
      reto={{
        title: "la asíntota oblicua",
        say: "f(x) = (x² + x + 1)/(x − 1). Mueve los dos extremos de la recta hasta que sea su asíntota oblicua.",
        hint: "Divide x² + x + 1 entre x − 1.",
        lead: (
          <>
            f(x) = (x² + x + 1)/(x − 1). Mueve los extremos de la recta hasta que sea la <strong>asíntota oblicua</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Graph label="Reto: asíntota oblicua" y0={-8} y1={10} fns={[{ f: safe(f87) }]}>
            {(plot) => (
              <>
                <VLine plot={plot} x={1} color={C.muted} />
                <line x1={plot.x(-4)} y1={plot.y(s.y1)} x2={plot.x(4)} y2={plot.y(s.y2)} stroke={ink} strokeWidth={2.4} strokeDasharray="7 4" pointerEvents="none" />
                <VHandle plot={plot} x={-4} y={s.y1} label="Extremo izquierdo" color={ink} lo={-8} hi={10} onChange={(y1) => set((q) => ({ ...q, y1 }))} />
                <VHandle plot={plot} x={4} y={s.y2} label="Extremo derecho" color={ink} lo={-8} hi={10} onChange={(y2) => set((q) => ({ ...q, y2 }))} />
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

/* ── n2b-88 · Monotonía y extremos ── */
type SM = { max: number; min: number; checked: boolean };
const d88 = (x: number) => 6 * x * x - 18 * x + 12;
export function Rf88Extremos() {
  return (
    <FnLesson<SM>
      id="n2b-88"
      level={LEVEL}
      title="Monotonía y extremos relativos"
      initial={{ max: -2, min: 4, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<SM>;
        return { max: ci(r.max, -2, -2, 4), min: ci(r.min, 4, -2, 4), checked: isBool(r.checked) };
      }}
      check={(s) => checkExtremos(s.max, s.min)}
      theory={[
        {
          eyebrow: "Explicar · signo de f′",
          title: "Crece o decrece",
          say: "Donde f′ > 0, f crece; donde f′ < 0, decrece. Los puntos críticos (f′ = 0) separan los intervalos.",
          doubt: ["¿2x³ − 9x² + 12x + 1?", "f′ = 6(x − 1)(x − 2): crece, decrece entre 1 y 2, crece."],
          text: [<p key="0">f′ &gt; 0: crece.</p>, <p key="1">f′ &lt; 0: decrece.</p>, <Formula key="2" tex="f'(x) = 6(x - 1)(x - 2)" />],
          draw: () => <Graph label="f′ = 6x² − 18x + 12" x0={-1} x1={4} y0={-3} y1={12} fns={[{ f: d88, color: C.secant }]} />,
        },
        {
          eyebrow: "Explicar · extremos",
          title: "Máximos y mínimos relativos",
          say: "Si f′ pasa de + a −, hay un máximo relativo; de − a +, un mínimo. Si no cambia de signo, no hay extremo.",
          doubt: ["¿Valores?", "f(1) = 6 (máximo) y f(2) = 5 (mínimo)."],
          text: [<p key="0">+ → −: máximo.</p>, <p key="1">− → +: mínimo.</p>, <p key="2">Máx (1, 6), mín (2, 5).</p>],
          draw: () => (
            <Graph label="f = 2x³ − 9x² + 12x + 1" x0={-0.5} x1={3.5} y0={0} y1={10} fns={[{ f: (x) => 2 * x ** 3 - 9 * x * x + 12 * x + 1 }]}>
              {(plot) => (
                <>
                  <Dot x={plot.x(1)} y={plot.y(6)} color={C.point} />
                  <Dot x={plot.x(2)} y={plot.y(5)} color={C.tangent} />
                </>
              )}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · sin extremo",
          title: "Punto crítico sin extremo",
          say: "f′(a) = 0 no basta: x³ tiene f′(0) = 0 y no tiene extremo, porque f′ = 3x² no cambia de signo.",
          doubt: ["¿Qué es entonces?", "Un punto de inflexión con tangente horizontal."],
          text: [<p key="0">x³: f′(0) = 0.</p>, <p key="1">f′ ≥ 0 a los dos lados.</p>, <Note key="2" tone="red">Sin extremo.</Note>],
          draw: () => <Graph label="x³" x0={-2} x1={2} y0={-3} y1={3} fns={[{ f: (x) => x ** 3 }]} />,
        },
      ]}
      reto={{
        title: "extremos a partir de f′",
        say: "El dibujo es la gráfica de f′(x) = 6x² − 18x + 12, no la de f. Lleva cada marca a la abscisa del máximo y del mínimo relativo de f.",
        hint: "Mira dónde f′ cambia de signo, y en qué sentido.",
        lead: (
          <>
            Se ve <strong>f′</strong>, no f. Lleva las marcas a los <strong>extremos relativos</strong> de f.
          </>
        ),
        draw: (s, set) => (
          <Graph label="Reto: extremos desde f′" x0={-2.5} x1={4.5} y0={-4} y1={12} fns={[{ f: safe(d88), color: C.secant }]}>
            {(plot) => (
              <>
                <T x={plot.x(3.4)} y={plot.y(10.5)} size={14} bold color={C.secant}>
                  f′
                </T>
                <T x={plot.x(s.max)} y={plot.y(0) - 16} size={12} bold color={C.point}>
                  máx
                </T>
                <T x={plot.x(s.min)} y={plot.y(0) + 26} size={12} bold color={C.tangent}>
                  mín
                </T>
                <HHandle plot={plot} x={s.max} y={0} label="Marca del máximo" color={C.point} lo={-2} hi={4} onChange={(max) => set((q) => ({ ...q, max }))} />
                <HHandle plot={plot} x={s.min} y={0} label="Marca del mínimo" color={C.tangent} lo={-2} hi={4} onChange={(min) => set((q) => ({ ...q, min }))} />
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

/* ── n2b-89 · Curvatura e inflexión ── */
const f89 = (x: number) => x ** 4 - 6 * x * x;
export function Rf89Curvatura() {
  const init = [-2, 2];
  return (
    <FnLesson<SX>
      id="n2b-89"
      level={LEVEL}
      title="Curvatura y puntos de inflexión"
      initial={{ xs: init, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<SX>;
        const a = Array.isArray(r.xs) ? r.xs : [];
        return { xs: init.map((d, i) => ci(a[i], d, -2, 2)), checked: isBool(r.checked) };
      }}
      check={(s) => checkInflexiones(s.xs)}
      theory={[
        {
          eyebrow: "Explicar · signo de f″",
          title: "Cóncava o convexa",
          say: "Donde f″ > 0, f es convexa (∪); donde f″ < 0, cóncava (∩).",
          doubt: ["¿Cómo recordarlo?", "f″ > 0: la pendiente aumenta, la curva se abre hacia arriba."],
          text: [<p key="0">f″ &gt; 0: convexa ∪.</p>, <p key="1">f″ &lt; 0: cóncava ∩.</p>, <Note key="2" tone="blue">Cambia en las inflexiones.</Note>],
          draw: () => <Graph label="Convexa y cóncava" x0={-2} x1={2} y0={-3} y1={3} fns={[{ f: (x) => x ** 3 - x }]} />,
        },
        {
          eyebrow: "Explicar · inflexión",
          title: "Puntos de inflexión",
          say: "Un punto de inflexión es donde cambia la curvatura: f″ se anula y cambia de signo.",
          doubt: ["¿2x³ − 9x² + 12x + 1?", "f″ = 12x − 18 = 0 en x = 3/2: inflexión en (3/2; 5,5)."],
          text: [<Formula key="0" tex="f''(x) = 12x - 18" />, <p key="1">x = 3/2 = 1,5.</p>, <p key="2">f(1,5) = 5,5.</p>],
          draw: () => (
            <Graph label="Inflexión en 1,5" x0={-0.5} x1={3.5} y0={0} y1={10} fns={[{ f: (x) => 2 * x ** 3 - 9 * x * x + 12 * x + 1 }]}>
              {(plot) => <Dot x={plot.x(1.5)} y={plot.y(5.5)} color={C.secant} />}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · cuántas",
          title: "Contar inflexiones",
          say: "x⁴ − 6x² tiene f″ = 12x² − 12, que se anula en ±1 y cambia de signo en los dos: dos inflexiones.",
          doubt: ["¿Y x⁴?", "f″ = 12x² se anula en 0 pero no cambia de signo: no hay inflexión."],
          text: [<Formula key="0" tex="f'' = 12(x^2 - 1)" />, <p key="1">Ceros: x = ±1.</p>, <p key="2">Dos inflexiones.</p>],
          draw: () => <Graph label="x⁴" x0={-2} x1={2} y0={-1} y1={4} fns={[{ f: (x) => x ** 4 }]} />,
        },
      ]}
      reto={{
        title: "las inflexiones",
        say: "f(x) = x⁴ − 6x². Desliza los dos puntos por la curva hasta los puntos de inflexión.",
        hint: "f″ = 12x² − 12.",
        lead: (
          <>
            f(x) = x⁴ − 6x². Desliza los dos puntos por la curva hasta los <strong>puntos de inflexión</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Graph label="Reto: puntos de inflexión" x0={-3.5} x1={3.5} y0={-11} y1={12} fns={[{ f: safe(f89) }]}>
            {(plot) =>
              s.xs.map((x, i) => (
                <HHandle key={i} plot={plot} x={x} y={f89(x)} label={`Punto ${i + 1}`} color={MARK[i] ?? ink} lo={-2} hi={2} onChange={(v) => set((q) => ({ ...q, xs: q.xs.map((o, j) => (j === i ? v : o)) }))} />
              ))
            }
          </Graph>
        ),
      }}
    />
  );
}

/* ── n2b-90 · Esquema de estudio ── */
type SK = { ps: P2[]; checked: boolean };
const f90 = (x: number) => x ** 3 - 3 * x * x + 2;
const INIT90: P2[] = [
  [-2, -3],
  [3, 3],
  [-1, 3],
];
export function Rf90Esquema() {
  return (
    <FnLesson<SK>
      id="n2b-90"
      level={LEVEL}
      title="Esquema para representar una función"
      initial={{ ps: INIT90, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<SK>;
        const a = Array.isArray(r.ps) ? r.ps : [];
        return { ps: INIT90.map((d, i) => pt(a[i], d, [-2, 4, -4, 4])), checked: isBool(r.checked) };
      }}
      check={(s) => checkEsquema(s.ps)}
      theory={[
        {
          eyebrow: "Explicar · pasos",
          title: "Seis pasos ordenados",
          say: "1) Dominio. 2) Simetrías y periodo. 3) Cortes y signo. 4) Asíntotas. 5) Monotonía y extremos (f′). 6) Curvatura e inflexiones (f″). Al final, se dibuja.",
          doubt: ["¿Por qué el dominio primero?", "Dice dónde buscar asíntotas verticales y dónde tiene sentido todo lo demás."],
          text: [<p key="0">1–3: dominio, simetría, cortes y signo.</p>, <p key="1">4: asíntotas.</p>, <p key="2">5–6: f′ y f″.</p>],
          draw: () => <Graph label="x³ − 3x² + 2" x0={-2} x1={4} y0={-4} y1={4} fns={[{ f: f90 }]} />,
        },
        {
          eyebrow: "Explicar · ejemplo",
          title: "Un estudio completo",
          say: "f(x) = x³ − 3x² + 2: dominio ℝ, sin simetría, sin asíntotas. f′ = 3x(x − 2), f″ = 6x − 6.",
          doubt: ["¿Puntos clave?", "Máximo (0, 2), mínimo (2, −2), inflexión (1, 0)."],
          text: [<Formula key="0" tex="f'(x) = 3x(x - 2)" />, <Formula key="1" tex="f''(x) = 6x - 6" />, <p key="2">Máx (0, 2), mín (2, −2), inflexión (1, 0).</p>],
          draw: () => (
            <Graph label="Puntos clave" x0={-2} x1={4} y0={-4} y1={4} fns={[{ f: f90 }]}>
              {(plot) => KEY90.map((p, i) => <Dot key={i} x={plot.x(p[0])} y={plot.y(p[1])} color={MARK[i]!} />)}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · simetría",
          title: "Aprovechar la simetría",
          say: "Si la función es par o impar, se estudia para x ≥ 0 y el resto se completa por simetría.",
          doubt: ["¿x⁴ − 2x²?", "Par, con mínimos en ±1: f(−1) = f(1) = −1."],
          text: [<p key="0">x⁴ − 2x²: par.</p>, <p key="1">Mínimos en x = ±1.</p>, <p key="2">f(±1) = −1.</p>],
          draw: () => <Graph label="x⁴ − 2x²" x0={-2} x1={2} y0={-2} y1={3} fns={[{ f: (x) => x ** 4 - 2 * x * x }]} />,
        },
      ]}
      reto={{
        title: "los puntos clave",
        say: "f(x) = x³ − 3x² + 2. Coloca el máximo relativo, la inflexión y el mínimo relativo. Cuando estén bien, aparecerá la gráfica.",
        hint: "f′ = 3x² − 6x y f″ = 6x − 6.",
        lead: (
          <>
            f(x) = x³ − 3x² + 2. Coloca <strong>máximo</strong>, <strong>inflexión</strong> y <strong>mínimo</strong>.
          </>
        ),
        draw: (s, set, ink, solved) => (
          <Graph label="Reto: esquema de estudio" x0={-2.5} x1={4.5} y0={-4} y1={4} fns={solved ? [{ f: f90 }] : []}>
            {(plot) =>
              s.ps.map((p, i) => (
                <g key={i}>
                  <T x={plot.x(p[0]) + 14} y={plot.y(p[1]) - 10} size={12} bold color={MARK[i] ?? ink}>
                    {NAMES90[i]}
                  </T>
                  <GridHandle2 plot={plot} p={p} label={NAMES90[i]!} color={MARK[i] ?? ink} box={[-2, 4, -4, 4]} onChange={(np) => set((q) => ({ ...q, ps: q.ps.map((o, j) => (j === i ? np : o)) }))} />
                </g>
              ))
            }
          </Graph>
        ),
      }}
    />
  );
}

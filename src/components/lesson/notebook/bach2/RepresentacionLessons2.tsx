"use client";

import { Formula, Note, type Plot } from "../primitives";
import { C } from "../kit";
import { FnLesson, Graph, safe } from "../bach1/FuncionesLessons";
import { GridHandle2 } from "../bach1/FuncionesLessons2";
import { HHandle, HLine, VLine, ci } from "../bach1/LimitesLessons";
import { T } from "../bach1/ProbabilidadLessons";
import { LEVEL, Slider } from "./MatricesLessons";
import { checkAbsoluto, checkDesdeDerivada, checkExpMax, checkRacional, checkRamas, checkSeno, es } from "./rep2b";

type P2 = [number, number];
const isBool = (v: unknown) => v === true;
const Dot = ({ x, y, color }: { x: number; y: number; color: string }) => <circle cx={x} cy={y} r={5} fill={color} pointerEvents="none" />;
const pt = (v: unknown, fb: P2, box: [number, number, number, number]): P2 => {
  const a = Array.isArray(v) ? v : [];
  return [ci(a[0], fb[0], box[0], box[1]), ci(a[1], fb[1], box[2], box[3])];
};
/** Flecha vertical (hacia abajo si down) que marca hacia dónde va una rama. */
function Branch({ plot, x, y, down, color }: { plot: Plot; x: number; y: number; down: boolean; color: string }) {
  const px = plot.x(x);
  const py = plot.y(y);
  const d = down ? 1 : -1;
  return (
    <g pointerEvents="none" stroke={color} strokeWidth={3} fill="none">
      <line x1={px} y1={py - 20 * d} x2={px} y2={py + 14 * d} />
      <path d={`M${px - 7},${py + 6 * d} L${px},${py + 15 * d} L${px + 7},${py + 6 * d}`} />
    </g>
  );
}

/* ── n2b-91 · Funciones polinómicas ── */
type SNA = { n: number; a: number; checked: boolean };
export function Rf91Polinomicas() {
  return (
    <FnLesson<SNA>
      id="n2b-91"
      level={LEVEL}
      title="Funciones polinómicas"
      initial={{ n: 3, a: 1, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<SNA>;
        return { n: ci(r.n, 3, 1, 4), a: ci(r.a, 1, -2, 2), checked: isBool(r.checked) };
      }}
      check={(s) => checkRamas(s.n, s.a)}
      theory={[
        {
          eyebrow: "Explicar · estudio",
          title: "Estudio de un polinomio",
          say: "Un polinomio tiene dominio ℝ y no tiene asíntotas. Los extremos salen de f′ = 0 y las inflexiones de f″ = 0.",
          doubt: ["¿x⁴ − 2x³?", "f′ = 2x²(2x − 3): mínimo en 3/2; en 0, f′ no cambia de signo."],
          text: [<Formula key="0" tex="f'(x) = 2x^2(2x - 3)" />, <p key="1">Mínimo en x = 3/2 = 1,5.</p>, <p key="2">f(1,5) = −27/16 ≈ −1,69.</p>],
          draw: () => (
            <Graph label="x⁴ − 2x³" x0={-1.5} x1={2.5} y0={-3} y1={4} fns={[{ f: (x) => x ** 4 - 2 * x ** 3 }]}>
              {(plot) => <Dot x={plot.x(1.5)} y={plot.y(-27 / 16)} color={C.tangent} />}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · cortes",
          title: "Factorizar para los cortes",
          say: "Los cortes con el eje X son las raíces del polinomio: conviene factorizar.",
          doubt: ["¿x⁴ − 2x²?", "x²(x² − 2): x = 0 y x = ±√2 ≈ ±1,41."],
          text: [<Formula key="0" tex="x^4 - 2x^2 = x^2(x^2 - 2)" />, <p key="1">x = 0 (doble).</p>, <p key="2">x = ±√2 ≈ ±1,41.</p>],
          draw: () => <Graph label="x⁴ − 2x²" x0={-2.5} x1={2.5} y0={-2} y1={4} fns={[{ f: (x) => x ** 4 - 2 * x * x }]} />,
        },
        {
          eyebrow: "Explicar · ramas",
          title: "Comportamiento en ±∞",
          say: "En ±∞ manda el término de mayor grado: con grado par, las dos ramas van en el mismo sentido; con grado impar, en sentidos opuestos. El signo del coeficiente decide hacia dónde.",
          doubt: ["¿Grado par y coeficiente positivo?", "Las dos ramas suben a +∞."],
          text: [<p key="0">Par, a &gt; 0: ↑ ↑.</p>, <p key="1">Par, a &lt; 0: ↓ ↓.</p>, <p key="2">Impar: una sube y otra baja.</p>],
          draw: () => <Graph label="Ramas" x0={-3} x1={3} y0={-6} y1={6} fns={[{ f: safe((x) => x ** 4 - 3 * x * x) }, { f: safe((x) => x ** 3 - 2 * x), color: C.secant }]} />,
        },
      ]}
      reto={{
        title: "las dos ramas hacia abajo",
        say: "f(x) = a·xⁿ + x. Elige el grado n y el coeficiente a para que las dos ramas vayan hacia −∞, como marcan las flechas.",
        hint: "Mira el término de mayor grado.",
        lead: (
          <>
            f(x) = <strong>a</strong>·x<sup>n</sup> + x. Ajusta n y a para que <strong>las dos ramas bajen</strong> a −∞.
          </>
        ),
        draw: (s, set, ink) => (
          <Graph label="Reto: ramas de un polinomio" x0={-3} x1={3} y0={-8} y1={8} fns={[{ f: safe((x) => s.a * x ** s.n + x), color: ink }]}>
            {(plot) => (
              <>
                <Branch plot={plot} x={-2.7} y={-5.5} down color={C.muted} />
                <Branch plot={plot} x={2.7} y={-5.5} down color={C.muted} />
                <Slider x0={plot.x(-2.1)} w={plot.x(-0.4) - plot.x(-2.1)} y={plot.y(7)} min={1} max={4} value={s.n} label="Grado n" color={ink} text={`n = ${es(s.n)}`} onChange={(n) => set((q) => ({ ...q, n }))} />
                <Slider x0={plot.x(-2.1)} w={plot.x(-0.4) - plot.x(-2.1)} y={plot.y(5.4)} min={-2} max={2} value={s.a} label="Coeficiente a" color={ink} text={`a = ${es(s.a)}`} onChange={(a) => set((q) => ({ ...q, a }))} />
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

/* ── n2b-92 · Funciones racionales ── */
type SMM = { max: P2; min: P2; checked: boolean };
const BOX92: [number, number, number, number] = [-4, 4, -5, 5];
export function Rf92Racionales() {
  return (
    <FnLesson<SMM>
      id="n2b-92"
      level={LEVEL}
      title="Funciones racionales"
      initial={{ max: [-3, 3], min: [3, -3], checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<SMM>;
        return { max: pt(r.max, [-3, 3], BOX92), min: pt(r.min, [3, -3], BOX92), checked: isBool(r.checked) };
      }}
      check={(s) => checkRacional(s.max, s.min)}
      theory={[
        {
          eyebrow: "Explicar · estudio",
          title: "Asíntotas y extremos",
          say: "En P/Q: dominio sin las raíces de Q; asíntotas verticales en las raíces de Q que no anulan P; horizontal u oblicua según los grados; extremos con f′ = 0.",
          doubt: ["¿x/(x² + 1)?", "Sin verticales; horizontal y = 0; máximo (1, 1/2) y mínimo (−1, −1/2)."],
          text: [<Formula key="0" tex="f'(x) = \dfrac{1 - x^2}{(x^2 + 1)^2}" />, <p key="1">Máximo (1; 0,5).</p>, <p key="2">Mínimo (−1; −0,5).</p>],
          draw: () => (
            <Graph label="x/(x² + 1)" x0={-6} x1={6} y0={-1} y1={1} fns={[{ f: (x) => x / (x * x + 1) }]}>
              {(plot) => (
                <>
                  <Dot x={plot.x(1)} y={plot.y(0.5)} color={C.point} />
                  <Dot x={plot.x(-1)} y={plot.y(-0.5)} color={C.tangent} />
                </>
              )}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · contar",
          title: "Contar asíntotas",
          say: "x²/(x² − 4): verticales en x = ±2 y horizontal y = 1. Además es par.",
          doubt: ["¿Por qué par?", "f(−x) = x²/(x² − 4) = f(x)."],
          text: [<p key="0">Verticales: x = ±2.</p>, <p key="1">Horizontal: y = 1.</p>, <Note key="2" tone="blue">Tres asíntotas.</Note>],
          draw: () => (
            <Graph label="x²/(x² − 4)" y0={-4} y1={5} fns={[{ f: safe((x) => (x * x) / (x * x - 4)) }]}>
              {(plot) => (
                <>
                  <VLine plot={plot} x={-2} color={C.secant} />
                  <VLine plot={plot} x={2} color={C.secant} />
                  <HLine plot={plot} y={1} color={C.secant} />
                </>
              )}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · oblicua",
          title: "Con asíntota oblicua",
          say: "x + 1/x tiene la vertical x = 0 y la oblicua y = x. Es impar.",
          doubt: ["¿Extremos?", "f′ = 1 − 1/x² = 0 en x = ±1."],
          text: [<Formula key="0" tex="f(x) = x + \dfrac1x" />, <p key="1">Vertical x = 0, oblicua y = x.</p>, <p key="2">f′ = 0 en x = ±1.</p>],
          draw: () => (
            <Graph label="Asíntotas de x + 1/x" y0={-5} y1={5} fns={[{ f: (x) => x, color: C.secant, dashed: true }]}>
              {(plot) => <VLine plot={plot} x={0} color={C.secant} />}
            </Graph>
          ),
        },
      ]}
      reto={{
        title: "los extremos de x + 1/x",
        say: "f(x) = x + 1/x. Con sus asíntotas como guía, coloca el máximo y el mínimo relativos. Cuando estén bien, aparecerá la gráfica.",
        hint: "f′ = 1 − 1/x².",
        lead: (
          <>
            f(x) = x + 1/x. Coloca el <strong>máximo</strong> y el <strong>mínimo</strong> relativos.
          </>
        ),
        draw: (s, set, _ink, solved) => (
          <Graph label="Reto: extremos de una racional" y0={-5} y1={5} fns={[{ f: (x) => x, color: C.muted, dashed: true }, ...(solved ? [{ f: safe((x: number) => x + 1 / x) }] : [])]}>
            {(plot) => (
              <>
                <VLine plot={plot} x={0} color={C.muted} />
                <T x={plot.x(s.max[0]) + 14} y={plot.y(s.max[1]) - 10} size={12} bold color={C.point}>
                  máx
                </T>
                <T x={plot.x(s.min[0]) + 14} y={plot.y(s.min[1]) - 10} size={12} bold color={C.tangent}>
                  mín
                </T>
                <GridHandle2 plot={plot} p={s.max} label="Máximo relativo" color={C.point} box={BOX92} onChange={(max) => set((q) => ({ ...q, max }))} />
                <GridHandle2 plot={plot} p={s.min} label="Mínimo relativo" color={C.tangent} box={BOX92} onChange={(min) => set((q) => ({ ...q, min }))} />
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

/* ── n2b-93 · Radicales, valor absoluto y trozos ── */
type SP = { p: P2; checked: boolean };
export function Rf93Absoluto() {
  return (
    <FnLesson<SP>
      id="n2b-93"
      level={LEVEL}
      title="Radicales, valores absolutos y funciones a trozos"
      initial={{ p: [2, -2], checked: false }}
      validate={(raw) => ({ p: pt((raw as Partial<SP>)?.p, [2, -2], [-4, 4, -5, 6]), checked: isBool((raw as Partial<SP>)?.checked) })}
      check={(s) => checkAbsoluto(s.p)}
      theory={[
        {
          eyebrow: "Explicar · valor absoluto",
          title: "Quitar el valor absoluto",
          say: "|g(x)| es g(x) donde g ≥ 0 y −g(x) donde g < 0: la parte de la gráfica que queda bajo el eje se refleja hacia arriba.",
          doubt: ["¿Y en los empalmes?", "Suele haber picos: continua pero no derivable."],
          text: [<Formula key="0" tex="|g(x)| = \begin{cases} g(x) & g(x) \ge 0 \\ -g(x) & g(x) < 0 \end{cases}" />, <p key="1">Se estudia por tramos.</p>, <Note key="2" tone="blue">Picos en los empalmes.</Note>],
          draw: () => <Graph label="|x|" y0={-1} y1={5} fns={[{ f: Math.abs }]} />,
        },
        {
          eyebrow: "Explicar · radicales",
          title: "Radicales",
          say: "En una raíz par, el dominio sale de radicando ≥ 0. √(4 − x²) está definida en [−2, 2]: es media circunferencia.",
          doubt: ["¿Por qué circunferencia?", "y = √(4 − x²) ⇒ x² + y² = 4, con y ≥ 0."],
          text: [<p key="0">4 − x² ≥ 0.</p>, <p key="1">Dominio [−2, 2].</p>, <Note key="2" tone="green">Media circunferencia.</Note>],
          draw: () => <Graph label="√(4 − x²)" x0={-3} x1={3} y0={-1} y1={3} fns={[{ f: safe((x) => Math.sqrt(4 - x * x)) }]} />,
        },
        {
          eyebrow: "Explicar · a trozos",
          title: "Funciones a trozos",
          say: "Cada trozo se dibuja en su intervalo. En los empalmes se mira la continuidad (laterales) y la derivabilidad (derivadas laterales).",
          doubt: ["¿x² si x ≤ 1 y 2 − x si x > 1?", "Continua en 1 (los dos valen 1); derivadas laterales 2 y −1: no derivable."],
          text: [<p key="0">x² si x ≤ 1.</p>, <p key="1">2 − x si x &gt; 1.</p>, <p key="2">f(3) = −1.</p>],
          draw: () => <Graph label="Trozos" x0={-2} x1={4} y0={-2} y1={4} fns={[{ f: (x) => (x <= 1 ? x * x : NaN) }, { f: (x) => (x > 1 ? 2 - x : NaN), color: C.secant }]} />,
        },
      ]}
      reto={{
        title: "el valor absoluto de una parábola",
        say: "La línea discontinua es x² − 4. Coloca el punto de |x² − 4| en x = 0, el vértice de la parte reflejada. Cuando esté bien, aparecerá |x² − 4|.",
        hint: "El valor absoluto convierte −4 en 4.",
        lead: (
          <>
            Se ve x² − 4 (discontinua). Coloca el punto de <strong>|x² − 4|</strong> en <strong>x = 0</strong>.
          </>
        ),
        draw: (s, set, ink, solved) => (
          <Graph label="Reto: valor absoluto" y0={-5} y1={6} fns={[{ f: safe((x) => x * x - 4), color: C.muted, dashed: true }, ...(solved ? [{ f: safe((x: number) => Math.abs(x * x - 4)), color: ink }] : [])]}>
            {(plot) => <GridHandle2 plot={plot} p={s.p} label="Punto de |x² − 4|" color={ink} box={[-4, 4, -5, 6]} onChange={(p) => set((q) => ({ ...q, p }))} />}
          </Graph>
        ),
      }}
    />
  );
}

/* ── n2b-94 · Exponenciales y logarítmicas ── */
type SX = { x: number; checked: boolean };
const f94 = (x: number) => x * x * Math.exp(-x);
const d94 = (x: number) => (2 * x - x * x) * Math.exp(-x);
export function Rf94Exponencial() {
  return (
    <FnLesson<SX>
      id="n2b-94"
      level={LEVEL}
      title="Funciones exponenciales y logarítmicas"
      initial={{ x: 5, checked: false }}
      validate={(raw) => ({ x: ci((raw as Partial<SX>)?.x, 5, -1, 7), checked: isBool((raw as Partial<SX>)?.checked) })}
      check={(s) => checkExpMax(s.x)}
      theory={[
        {
          eyebrow: "Explicar · exponenciales",
          title: "Combinar potencias con eˣ",
          say: "eˣ > 0 siempre, y la exponencial gana a cualquier potencia: lím x→+∞ xᵏ·e^(−x) = 0.",
          doubt: ["¿x²·e^(−x)?", "Positiva, tiende a 0 en +∞: asíntota y = 0 por la derecha."],
          text: [<Formula key="0" tex="\lim_{x\to+\infty} x^2 e^{-x} = 0" />, <p key="1">e^(−x) &gt; 0.</p>, <Note key="2" tone="blue">Asíntota y = 0 en +∞.</Note>],
          draw: () => (
            <Graph label="x²·e^(−x)" x0={-1} x1={8} y0={-0.1} y1={0.8} fns={[{ f: f94 }]}>
              {(plot) => <HLine plot={plot} y={0} color={C.secant} />}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · derivada",
          title: "La derivada con eˣ",
          say: "Derivando el producto: f′ = (2x − x²)e^(−x) = x(2 − x)e^(−x). Como e^(−x) > 0, el signo lo dan x y 2 − x.",
          doubt: ["¿Extremos?", "Mínimo en 0 y máximo en 2, con f(2) = 4/e² ≈ 0,54."],
          text: [<Formula key="0" tex="f'(x) = x(2 - x)e^{-x}" />, <p key="1">Mínimo (0, 0).</p>, <p key="2">Máximo (2; 4/e² ≈ 0,54).</p>],
          draw: () => <Graph label="f′ = x(2 − x)e^(−x)" x0={-1} x1={8} y0={-1} y1={0.6} fns={[{ f: d94, color: C.secant }]} />,
        },
        {
          eyebrow: "Explicar · logaritmos",
          title: "Con logaritmos",
          say: "Con ln x el dominio es x > 0, y ln x crece más despacio que cualquier potencia. ln x / x tiene un máximo en x = e.",
          doubt: ["¿Valor del máximo?", "f(e) = 1/e ≈ 0,37."],
          text: [<Formula key="0" tex="f(x) = \dfrac{\ln x}{x},\ \ f'(x) = \dfrac{1 - \ln x}{x^2}" />, <p key="1">f′ = 0 en x = e.</p>, <p key="2">f(e) = 1/e ≈ 0,37.</p>],
          draw: () => (
            <Graph label="ln x / x" x0={0} x1={10} y0={-1} y1={0.6} fns={[{ f: safe((x) => Math.log(x) / x) }]}>
              {(plot) => <Dot x={plot.x(Math.E)} y={plot.y(1 / Math.E)} color={C.point} />}
            </Graph>
          ),
        },
      ]}
      reto={{
        title: "la tangente horizontal",
        say: "f(x) = x²·e^(−x). Desliza el punto por la curva: se dibuja su tangente. Déjalo en el máximo relativo.",
        hint: "En un extremo la tangente es horizontal. Hay dos puntos así: ¿cuál es el máximo?",
        lead: (
          <>
            f(x) = x²·e<sup>−x</sup>. Desliza el punto hasta el <strong>máximo relativo</strong>.
          </>
        ),
        draw: (s, set, ink) => {
          const y0 = f94(s.x);
          const m = d94(s.x);
          return (
            <Graph label="Reto: máximo con tangente" x0={-1.5} x1={8} y0={-0.3} y1={0.8} fns={[{ f: safe(f94) }]}>
              {(plot) => (
                <>
                  <line x1={plot.x(s.x - 1.5)} y1={plot.y(y0 - 1.5 * m)} x2={plot.x(s.x + 1.5)} y2={plot.y(y0 + 1.5 * m)} stroke={ink} strokeWidth={2.4} strokeDasharray="7 4" pointerEvents="none" />
                  <HHandle plot={plot} x={s.x} y={y0} label="Punto de la curva" color={ink} lo={-1} hi={7} onChange={(x) => set((q) => ({ ...q, x }))} />
                </>
              )}
            </Graph>
          );
        },
      }}
    />
  );
}

/* ── n2b-95 · Funciones trigonométricas ── */
type SAB = { a: number; b: number; checked: boolean };
export function Rf95Trigonometricas() {
  return (
    <FnLesson<SAB>
      id="n2b-95"
      level={LEVEL}
      title="Funciones trigonométricas"
      initial={{ a: 1, b: 1, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<SAB>;
        return { a: ci(r.a, 1, 1, 3), b: ci(r.b, 1, 1, 3), checked: isBool(r.checked) };
      }}
      check={(s) => checkSeno(s.a, s.b)}
      theory={[
        {
          eyebrow: "Explicar · periodo",
          title: "Basta un periodo",
          say: "Una función trigonométrica se estudia en un periodo y se repite. Los extremos salen de f′ = 0 dentro de ese periodo.",
          doubt: ["¿sen x + cos x?", "Periodo 2π."],
          text: [<p key="0">sen x, cos x: T = 2π.</p>, <p key="1">sen(bx): T = 2π/b.</p>, <Note key="2" tone="blue">Un periodo y repetir.</Note>],
          draw: () => <Graph label="sen x + cos x" x0={0} x1={7} y0={-2} y1={2} fns={[{ f: (x) => Math.sin(x) + Math.cos(x) }]} />,
        },
        {
          eyebrow: "Explicar · extremos",
          title: "Un máximo",
          say: "f′ = cos x − sen x = 0 en x = π/4: f(π/4) = √2/2 + √2/2 = √2 ≈ 1,41.",
          doubt: ["¿Y el mínimo?", "En 5π/4: −√2."],
          text: [<Formula key="0" tex="f'(x) = \cos x - \operatorname{sen} x" />, <p key="1">x = π/4.</p>, <p key="2">Máximo √2 ≈ 1,41.</p>],
          draw: () => (
            <Graph label="Máximo en π/4" x0={0} x1={7} y0={-2} y1={2} fns={[{ f: (x) => Math.sin(x) + Math.cos(x) }]}>
              {(plot) => <Dot x={plot.x(Math.PI / 4)} y={plot.y(Math.SQRT2)} color={C.point} />}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · amplitud",
          title: "Amplitud y periodo",
          say: "A·sen(bx) oscila entre −A y A (amplitud |A|) con periodo 2π/b.",
          doubt: ["¿3 sen x?", "Amplitud 3, periodo 2π."],
          text: [<Formula key="0" tex="A\operatorname{sen}(bx)" />, <p key="1">Amplitud |A|.</p>, <p key="2">Periodo 2π/b.</p>],
          draw: () => <Graph label="3 sen x" x0={0} x1={7} y0={-4} y1={4} fns={[{ f: (x) => 3 * Math.sin(x) }]} />,
        },
      ]}
      reto={{
        title: "ajustar la onda",
        say: "La curva discontinua es una función A·sen(bx). Ajusta A y b hasta que tu curva coincida con ella.",
        hint: "Mira hasta qué altura llega y cuántas veces se repite en 2π.",
        lead: (
          <>
            Ajusta <strong>A</strong> y <strong>b</strong> en A·sen(bx) hasta que coincida con la curva discontinua.
          </>
        ),
        draw: (s, set, ink) => (
          <Graph label="Reto: amplitud y periodo" x0={0} x1={7} y0={-4} y1={5} fns={[{ f: (x) => 2 * Math.sin(2 * x), color: C.muted, dashed: true }, { f: (x) => s.a * Math.sin(s.b * x), color: ink }]}>
            {(plot) => (
              <>
                <Slider x0={plot.x(0.9)} w={plot.x(3) - plot.x(0.9)} y={plot.y(4.4)} min={1} max={3} value={s.a} label="Amplitud A" color={ink} text={`A = ${es(s.a)}`} onChange={(a) => set((q) => ({ ...q, a }))} />
                <Slider x0={plot.x(4.6)} w={plot.x(6.8) - plot.x(4.6)} y={plot.y(4.4)} min={1} max={3} value={s.b} label="Frecuencia b" color={ink} text={`b = ${es(s.b)}`} onChange={(b) => set((q) => ({ ...q, b }))} />
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

/* ── n2b-96 · Interpretar gráficas ── */
type S3 = { max: number; inf: number; min: number; checked: boolean };
const d96 = (x: number) => x * x - 2 * x - 3;
export function Rf96Interpretar() {
  return (
    <FnLesson<S3>
      id="n2b-96"
      level={LEVEL}
      title="Interpretar la gráfica de una función y de sus derivadas"
      initial={{ max: -3, inf: 4, min: 5, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<S3>;
        return { max: ci(r.max, -3, -3, 5), inf: ci(r.inf, 4, -3, 5), min: ci(r.min, 5, -3, 5), checked: isBool(r.checked) };
      }}
      check={(s) => checkDesdeDerivada(s.max, s.inf, s.min)}
      theory={[
        {
          eyebrow: "Explicar · f′",
          title: "Qué dice f′",
          say: "Donde la gráfica de f′ está por encima del eje, f crece; por debajo, decrece. Donde f′ corta al eje cambiando de signo, f tiene un extremo.",
          doubt: ["¿Y si f′ toca el eje sin cruzarlo?", "f no tiene extremo ahí."],
          text: [<p key="0">f′ &gt; 0: f crece.</p>, <p key="1">f′ &lt; 0: f decrece.</p>, <p key="2">f′ cruza el eje: extremo de f.</p>],
          draw: () => <Graph label="f′ = x² − 2x − 3" x0={-3} x1={5} y0={-5} y1={8} fns={[{ f: d96, color: C.secant }]} />,
        },
        {
          eyebrow: "Explicar · f″",
          title: "Qué dice la forma de f′",
          say: "Donde f′ crece, f″ > 0 y f es convexa; donde f′ decrece, f es cóncava. Los extremos de f′ son las inflexiones de f.",
          doubt: ["¿f′(a) = 0 y f″(a) = −4?", "Máximo relativo en a."],
          text: [<p key="0">f′ crece: f convexa.</p>, <p key="1">f′ decrece: f cóncava.</p>, <p key="2">Extremo de f′: inflexión de f.</p>],
          draw: () => (
            <Graph label="Vértice de f′" x0={-3} x1={5} y0={-5} y1={8} fns={[{ f: d96, color: C.secant }]}>
              {(plot) => <Dot x={plot.x(1)} y={plot.y(-4)} color={C.point} />}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · criterio",
          title: "Criterio de la segunda derivada",
          say: "Si f′(a) = 0: con f″(a) < 0 hay un máximo; con f″(a) > 0, un mínimo. Si f″(a) = 0 y f‴(a) ≠ 0, hay inflexión.",
          doubt: ["¿Y si f″(a) = 0?", "Hay que mirar más derivadas o el cambio de signo de f′."],
          text: [<p key="0">f″(a) &lt; 0: máximo.</p>, <p key="1">f″(a) &gt; 0: mínimo.</p>, <p key="2">f″ = 0, f‴ ≠ 0: inflexión.</p>],
          draw: () => <Graph label="f = x³/3 − x² − 3x" x0={-3} x1={5} y0={-10} y1={4} fns={[{ f: (x) => x ** 3 / 3 - x * x - 3 * x }]} />,
        },
      ]}
      reto={{
        title: "leer f en la gráfica de f′",
        say: "El dibujo es f′(x) = x² − 2x − 3. Lleva cada marca a su abscisa: máximo, inflexión y mínimo de f.",
        hint: "Extremos de f: cortes de f′ con el eje. Inflexión: el vértice de f′.",
        lead: (
          <>
            Se ve <strong>f′</strong>. Coloca el <strong>máximo</strong>, la <strong>inflexión</strong> y el <strong>mínimo</strong> de f.
          </>
        ),
        draw: (s, set) => (
          <Graph label="Reto: interpretar f′" x0={-3.5} x1={5.5} y0={-5} y1={10} fns={[{ f: safe(d96), color: C.secant }]}>
            {(plot) => (
              <>
                <T x={plot.x(4.6)} y={plot.y(8.6)} size={14} bold color={C.secant}>
                  f′
                </T>
                {(
                  [
                    ["max", "máx", C.point, -18],
                    ["inf", "infl", C.tangent, 30],
                    ["min", "mín", C.curve, -18],
                  ] as const
                ).map(([k, txt, col, dy]) => (
                  <g key={k}>
                    <T x={plot.x(s[k])} y={plot.y(0) + dy} size={12} bold color={col}>
                      {txt}
                    </T>
                    <HHandle plot={plot} x={s[k]} y={0} label={`Marca ${txt}`} color={col} lo={-3} hi={5} onChange={(v) => set((q) => ({ ...q, [k]: v }))} />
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

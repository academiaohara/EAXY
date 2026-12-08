"use client";

import { Formula, Note, type Plot } from "../primitives";
import { C } from "../kit";
import { FnLesson, Graph, safe } from "../bach1/FuncionesLessons";
import { HHandle, ci } from "../bach1/LimitesLessons";
import { T } from "../bach1/ProbabilidadLessons";
import { LEVEL, Slider } from "./MatricesLessons";
import { checkAreaCurvas, checkBarrow, checkEspacio, checkFracciones, checkPartes, checkRiemann, checkVolumen, es, riemannDer } from "./int2b";

const isBool = (v: unknown) => v === true;
const r2 = (v: number) => Math.round(v * 100) / 100;
/** Región entre f y g (por defecto el eje X) para x en [a, b]. */
function Area({ plot, f, g = () => 0, a, b, color = C.secant }: { plot: Plot; f: (x: number) => number; g?: (x: number) => number; a: number; b: number; color?: string }) {
  if (b <= a) return null;
  const n = 60;
  const xs = Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
  const top = xs.map((x) => `${r2(plot.x(x))},${r2(plot.y(f(x)))}`);
  const bot = [...xs].reverse().map((x) => `${r2(plot.x(x))},${r2(plot.y(g(x)))}`);
  return <polygon points={[...top, ...bot].join(" ")} fill={`${color}33`} stroke="none" pointerEvents="none" />;
}
/** Leyenda de dos curvas: objetivo (discontinua) y la del alumno. */
function Legend({ x, y, ink, f, d }: { x: number; y: number; ink: string; f: string; d: string }) {
  return (
    <g pointerEvents="none">
      <line x1={x} y1={y} x2={x + 22} y2={y} stroke={C.muted} strokeWidth={2.4} strokeDasharray="6 4" />
      <T x={x + 30} y={y + 4} size={12} bold color={C.muted} anchor="start">
        {f}
      </T>
      <line x1={x} y1={y + 18} x2={x + 22} y2={y + 18} stroke={ink} strokeWidth={2.4} />
      <T x={x + 30} y={y + 22} size={12} bold color={ink} anchor="start">
        {d}
      </T>
    </g>
  );
}

/* ── n2b-103 · Integración por partes ── */
type SA = { a: number; checked: boolean };
export function In103Partes() {
  return (
    <FnLesson<SA>
      id="n2b-103"
      level={LEVEL}
      title="Integración por partes"
      initial={{ a: 2, checked: false }}
      validate={(raw) => ({ a: ci((raw as Partial<SA>)?.a, 2, -3, 3), checked: isBool((raw as Partial<SA>)?.checked) })}
      check={(s) => checkPartes(s.a)}
      theory={[
        {
          eyebrow: "Explicar · fórmula",
          title: "Derivar uno, integrar el otro",
          say: "Sale de la derivada de un producto: (uv)′ = u′v + uv′. Integrando y despejando queda la fórmula de partes.",
          doubt: ["¿Cómo se recuerda?", "«Un día vi una vaca vestida de uniforme»: ∫ u dv = uv − ∫ v du."],
          text: [<Formula key="0" tex="\int u\,dv = u\,v - \int v\,du" />, <p key="1">u: lo que se simplifica al derivar.</p>, <p key="2">dv: lo que se integra fácil.</p>],
          draw: () => <Graph label="x·eˣ" x0={-4} x1={2} y0={-1} y1={6} fns={[{ f: safe((x) => x * Math.exp(x)) }]} />,
        },
        {
          eyebrow: "Explicar · ejemplo",
          title: "∫ x·eˣ dx",
          say: "u = x (al derivar queda 1) y dv = eˣ dx (v = eˣ). Entonces x·eˣ − ∫ eˣ dx.",
          doubt: ["¿Y si elijo al revés?", "u = eˣ, dv = x dx: la nueva integral tiene x², es peor."],
          text: [<p key="0">u = x, du = dx.</p>, <p key="1">dv = eˣ dx, v = eˣ.</p>, <Formula key="2" tex="= x e^x - e^x + C" />],
          draw: () => <Graph label="(x − 1)eˣ" x0={-4} x1={2} y0={-2} y1={6} fns={[{ f: safe((x) => (x - 1) * Math.exp(x)) }]} />,
        },
        {
          eyebrow: "Explicar · orden",
          title: "Qué elegir como u",
          say: "Orden práctico para u: logaritmos, inversas, polinomios, exponenciales, trigonométricas. ∫ ln x dx se hace con u = ln x y dv = dx.",
          doubt: ["¿∫ x cos x dx?", "u = x, dv = cos x dx: x sen x + cos x + C."],
          text: [<Formula key="0" tex="\int \ln x\,dx = x\ln x - x + C" />, <Formula key="1" tex="\int x\cos x\,dx = x\operatorname{sen} x + \cos x + C" />, <Note key="2" tone="blue">u se simplifica al derivar.</Note>],
          draw: () => <Graph label="x ln x − x" x0={0} x1={5} y0={-2} y1={4} fns={[{ f: safe((x) => x * Math.log(x) - x) }]} />,
        },
      ]}
      reto={{
        title: "∫ x·eˣ dx",
        say: "La curva discontinua es f(x) = x·eˣ. Ajusta a en F(x) = (x + a)·eˣ hasta que F′ coincida con f.",
        hint: "(x + a)′·eˣ + (x + a)·eˣ = (x + a + 1)eˣ.",
        lead: (
          <>
            F(x) = (x + <strong>a</strong>)·e<sup>x</sup>. Ajusta a hasta que <strong>F′</strong> coincida con f(x) = x·e<sup>x</sup>.
          </>
        ),
        draw: (s, set, ink) => (
          <Graph label="Reto: integración por partes" x0={-4} x1={2} y0={-3} y1={8} fns={[{ f: safe((x) => x * Math.exp(x)), color: C.muted, dashed: true }, { f: safe((x) => (x + s.a + 1) * Math.exp(x)), color: ink }]}>
            {(plot) => (
              <>
                <Legend x={plot.x(-3.8)} y={plot.y(6.8)} ink={ink} f="f(x) = x·eˣ" d="F′(x)" />
                <Slider x0={plot.x(-3.2)} w={plot.x(-1) - plot.x(-3.2)} y={plot.y(4)} min={-3} max={3} value={s.a} label="Constante a" color={ink} text={`a = ${es(s.a)}`} onChange={(a) => set((q) => ({ ...q, a }))} />
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

/* ── n2b-104 · Integrales racionales ── */
type SAB = { a: number; b: number; checked: boolean };
const f104 = (x: number) => (3 * x + 5) / ((x - 1) * (x + 3));
export function In104Racionales() {
  return (
    <FnLesson<SAB>
      id="n2b-104"
      level={LEVEL}
      title="Integrales de funciones racionales"
      initial={{ a: -1, b: 2, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<SAB>;
        return { a: ci(r.a, -1, -3, 3), b: ci(r.b, 2, -3, 3), checked: isBool(r.checked) };
      }}
      check={(s) => checkFracciones(s.a, s.b)}
      theory={[
        {
          eyebrow: "Explicar · fracciones simples",
          title: "Descomponer",
          say: "Si el denominador tiene raíces reales simples, la fracción se escribe como suma de fracciones A/(x − a); cada una se integra como un logaritmo.",
          doubt: ["¿Cómo se hallan A y B?", "Se quitan denominadores y se dan a x los valores de las raíces."],
          text: [<Formula key="0" tex="\dfrac{3x + 5}{(x - 1)(x + 3)} = \dfrac{A}{x - 1} + \dfrac{B}{x + 3}" />, <p key="1">x = 1: 8 = 4A.</p>, <p key="2">x = −3: −4 = −4B.</p>],
          draw: () => <Graph label="(3x + 5)/((x − 1)(x + 3))" y0={-6} y1={6} fns={[{ f: safe(f104) }]} />,
        },
        {
          eyebrow: "Explicar · integrar",
          title: "Cada trozo, un logaritmo",
          say: "Con A = 2 y B = 1, la integral es 2 ln|x − 1| + ln|x + 3| + C.",
          doubt: ["¿Y si hay raíces dobles?", "Aparecen términos A/(x − a)², que dan potencias."],
          text: [<Formula key="0" tex="\int \dfrac{2}{x - 1} + \dfrac{1}{x + 3}\,dx" />, <Formula key="1" tex="= 2\ln|x - 1| + \ln|x + 3| + C" />, <Note key="2" tone="green">Logaritmos.</Note>],
          draw: () => <Graph label="Primitiva" y0={-6} y1={6} fns={[{ f: safe((x) => 2 * Math.log(Math.abs(x - 1)) + Math.log(Math.abs(x + 3))) }]} />,
        },
        {
          eyebrow: "Explicar · dividir",
          title: "Cuando hay que dividir",
          say: "Si el grado del numerador es mayor o igual que el del denominador, primero se divide. Y 1/(1 + x²) no se descompone: es arctg x.",
          doubt: ["¿x²/(x − 1)?", "Dividiendo: x + 1 + 1/(x − 1)."],
          text: [<p key="0">gr P ≥ gr Q: dividir.</p>, <Formula key="1" tex="\dfrac{x^2}{x - 1} = x + 1 + \dfrac{1}{x - 1}" />, <Note key="2" tone="blue">1/(1 + x²): arctg x.</Note>],
          draw: () => <Graph label="x²/(x − 1)" y0={-6} y1={8} fns={[{ f: safe((x) => (x * x) / (x - 1)) }]} />,
        },
      ]}
      reto={{
        title: "fracciones simples",
        say: "La curva discontinua es (3x + 5)/((x − 1)(x + 3)). Ajusta A y B en A/(x − 1) + B/(x + 3) hasta que tu curva coincida con ella.",
        hint: "Quita denominadores y prueba x = 1 y x = −3.",
        lead: (
          <>
            Ajusta <strong>A</strong> y <strong>B</strong> en A/(x − 1) + B/(x + 3) hasta que coincida con la curva discontinua.
          </>
        ),
        draw: (s, set, ink) => (
          <Graph label="Reto: fracciones simples" y0={-6} y1={6} fns={[{ f: safe(f104), color: C.muted, dashed: true }, { f: safe((x) => s.a / (x - 1) + s.b / (x + 3)), color: ink }]}>
            {(plot) => (
              <>
                <Slider x0={plot.x(2)} w={plot.x(4.6) - plot.x(2)} y={plot.y(-3.4)} min={-3} max={3} value={s.a} label="Numerador A" color={ink} text={`A = ${es(s.a)}`} onChange={(a) => set((q) => ({ ...q, a }))} />
                <Slider x0={plot.x(2)} w={plot.x(4.6) - plot.x(2)} y={plot.y(-5)} min={-3} max={3} value={s.b} label="Numerador B" color={ink} text={`B = ${es(s.b)}`} onChange={(b) => set((q) => ({ ...q, b }))} />
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

/* ── n2b-105 · Área bajo una curva y sumas de Riemann ── */
type SN = { n: number; checked: boolean };
function Rects({ plot, f, a, b, n, side, color }: { plot: Plot; f: (x: number) => number; a: number; b: number; n: number; side: "left" | "right"; color: string }) {
  const dx = (b - a) / n;
  return (
    <g pointerEvents="none">
      {Array.from({ length: n }, (_, i) => {
        const x0 = a + i * dx;
        const h = f(side === "left" ? x0 : x0 + dx);
        return <rect key={i} x={r2(plot.x(x0))} width={r2(plot.x(x0 + dx) - plot.x(x0))} y={r2(plot.y(h))} height={r2(plot.y(0) - plot.y(h))} fill={`${color}2b`} stroke={color} strokeWidth={1.2} />;
      })}
    </g>
  );
}
export function In105Riemann() {
  return (
    <FnLesson<SN>
      id="n2b-105"
      level={LEVEL}
      title="Área bajo una curva y sumas de Riemann"
      initial={{ n: 2, checked: false }}
      validate={(raw) => ({ n: ci((raw as Partial<SN>)?.n, 2, 1, 12), checked: isBool((raw as Partial<SN>)?.checked) })}
      check={(s) => checkRiemann(s.n)}
      theory={[
        {
          eyebrow: "Explicar · rectángulos",
          title: "Aproximar con rectángulos",
          say: "Se divide [a, b] en n trozos de base Δx = (b − a)/n y se levantan rectángulos. Su suma aproxima el área.",
          doubt: ["¿Qué altura?", "La de f en un punto del trozo: extremo izquierdo, derecho o punto medio."],
          text: [<Formula key="0" tex="\Delta x = \dfrac{b - a}{n}" />, <Formula key="1" tex="S_n = \sum f(x_i)\,\Delta x" />, <Note key="2" tone="blue">Más rectángulos, mejor.</Note>],
          draw: (beat) => (
            <Graph label="Rectángulos bajo x²" x0={-0.2} x1={2.2} y0={-0.3} y1={4.5} fns={[{ f: (x) => x * x }]}>
              {(plot) => <Rects plot={plot} f={(x) => x * x} a={0} b={2} n={[4, 8, 16][beat]!} side="right" color={C.secant} />}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · inferior y superior",
          title: "Por defecto y por exceso",
          say: "Si f crece, los rectángulos por la izquierda quedan por debajo (suma inferior s) y por la derecha por encima (suma superior S).",
          doubt: ["¿Con f = x en [0, 2] y n = 4?", "s = 0,5 · (0 + 0,5 + 1 + 1,5) = 1,5; S = 0,5 · (0,5 + 1 + 1,5 + 2) = 2,5."],
          text: [<p key="0">s ≤ área ≤ S.</p>, <p key="1">s = 1,5 y S = 2,5.</p>, <p key="2">Área exacta: 2.</p>],
          draw: () => (
            <Graph label="Sumas inferior y superior" x0={-0.2} x1={2.2} y0={-0.3} y1={2.5} fns={[{ f: (x) => x }]}>
              {(plot) => (
                <>
                  <Rects plot={plot} f={(x) => x} a={0} b={2} n={4} side="right" color={C.secant} />
                  <Rects plot={plot} f={(x) => x} a={0} b={2} n={4} side="left" color={C.tangent} />
                </>
              )}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · límite",
          title: "La integral definida",
          say: "Cuando n → ∞, s y S se acercan al mismo valor: la integral definida de f entre a y b.",
          doubt: ["¿Siempre existe?", "Para funciones continuas en [a, b], sí."],
          text: [<Formula key="0" tex="\int_a^b f(x)\,dx = \lim_{n\to\infty} S_n" />, <p key="1">s y S coinciden en el límite.</p>, <Note key="2" tone="green">Área exacta.</Note>],
          draw: () => (
            <Graph label="Área bajo x" x0={-0.2} x1={2.2} y0={-0.3} y1={2.5} fns={[{ f: (x) => x }]}>
              {(plot) => <Area plot={plot} f={(x) => x} a={0} b={2} />}
            </Graph>
          ),
        },
      ]}
      reto={{
        title: "cuántos rectángulos",
        say: "f(x) = x en [0, 2], con rectángulos por la derecha. El área exacta es 2. Ajusta n hasta el menor número de rectángulos con un error de, como mucho, 0,25.",
        hint: "Por la derecha la suma es 2 + 2/n.",
        lead: (
          <>
            f(x) = x en [0, 2], rectángulos por la derecha. Busca el <strong>menor n</strong> con error ≤ <strong>0,25</strong> (área exacta 2).
          </>
        ),
        draw: (s, set, ink) => {
          const S = riemannDer(s.n);
          return (
            <Graph label="Reto: sumas de Riemann" x0={-0.2} x1={2.6} y0={-0.3} y1={2.8} fns={[{ f: (x) => (x <= 2 ? x : NaN) }]}>
              {(plot) => (
                <>
                  <Rects plot={plot} f={(x) => x} a={0} b={2} n={s.n} side="right" color={ink} />
                  <T x={plot.x(2.05)} y={plot.y(2.45)} size={13} bold color={ink}>{`S ${Number.isInteger(S * 1000) ? "=" : "≈"} ${es(r2(S))}`}</T>
                  <Slider x0={plot.x(0.45)} w={plot.x(1.5) - plot.x(0.45)} y={plot.y(2.45)} min={1} max={12} value={s.n} label="Rectángulos n" color={ink} text={`n = ${es(s.n)}`} onChange={(n) => set((q) => ({ ...q, n }))} />
                </>
              )}
            </Graph>
          );
        },
      }}
    />
  );
}

/* ── n2b-106 · Regla de Barrow ── */
type SB = { b: number; checked: boolean };
const f106 = (x: number) => 3 * x * x + 1;
export function In106Barrow() {
  return (
    <FnLesson<SB>
      id="n2b-106"
      level={LEVEL}
      title="Regla de Barrow"
      initial={{ b: 3, checked: false }}
      validate={(raw) => ({ b: ci((raw as Partial<SB>)?.b, 3, 1, 4), checked: isBool((raw as Partial<SB>)?.checked) })}
      check={(s) => checkBarrow(s.b)}
      theory={[
        {
          eyebrow: "Explicar · Barrow",
          title: "Calcular con una primitiva",
          say: "Si F es una primitiva de f en [a, b], la integral definida es F(b) − F(a). Ya no hacen falta rectángulos.",
          doubt: ["¿Y la constante C?", "Se cancela al restar: da igual cuál se use."],
          text: [<Formula key="0" tex="\int_a^b f(x)\,dx = F(b) - F(a)" />, <p key="1">∫₀² (3x² + 1) dx:</p>, <p key="2">[x³ + x]₀² = 10.</p>],
          draw: () => (
            <Graph label="Área bajo 3x² + 1" x0={-0.5} x1={3} y0={-1} y1={14} fns={[{ f: f106 }]}>
              {(plot) => <Area plot={plot} f={f106} a={0} b={2} />}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · signo",
          title: "Integral con signo",
          say: "Donde f es negativa, la integral resta. Por eso la integral no siempre es un área.",
          doubt: ["¿∫₀² (x² − 4) dx?", "8/3 − 8 = −16/3 ≈ −5,33: negativa."],
          text: [<Formula key="0" tex="\int_0^2 (x^2 - 4)\,dx = -\tfrac{16}{3}" />, <p key="1">≈ −5,33.</p>, <Note key="2" tone="red">Bajo el eje: resta.</Note>],
          draw: () => (
            <Graph label="x² − 4 bajo el eje" x0={-1} x1={3.5} y0={-5} y1={4} fns={[{ f: (x) => x * x - 4 }]}>
              {(plot) => <Area plot={plot} f={(x) => x * x - 4} a={0} b={2} color={C.point} />}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · área",
          title: "Área geométrica",
          say: "Para el área se separa en tramos según el signo de f y se suman los valores absolutos de las integrales.",
          doubt: ["¿x² − 4 en [0, 3]?", "|∫₀² | + ∫₂³ = 16/3 + 7/3 = 23/3 ≈ 7,67."],
          text: [<p key="0">Cortes de f con el eje.</p>, <p key="1">Integrar en cada tramo.</p>, <p key="2">Sumar valores absolutos.</p>],
          draw: () => (
            <Graph label="Área por tramos" x0={-1} x1={3.5} y0={-5} y1={6} fns={[{ f: (x) => x * x - 4 }]}>
              {(plot) => (
                <>
                  <Area plot={plot} f={(x) => x * x - 4} a={0} b={2} color={C.point} />
                  <Area plot={plot} f={(x) => x * x - 4} a={2} b={3} color={C.tangent} />
                </>
              )}
            </Graph>
          ),
        },
      ]}
      reto={{
        title: "el límite superior",
        say: "f(x) = 3x² + 1. Desliza el límite superior b hasta que ∫₀ᵇ f(x) dx valga 10.",
        hint: "Una primitiva es x³ + x.",
        lead: (
          <>
            f(x) = 3x² + 1. Mueve <strong>b</strong> hasta que la integral entre 0 y b valga <strong>10</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Graph label="Reto: regla de Barrow" x0={-0.5} x1={4.5} y0={-2} y1={52} fns={[{ f: (x) => (x < 4.2 ? f106(x) : NaN) }]}>
            {(plot) => (
              <>
                <Area plot={plot} f={f106} a={0} b={s.b} color={ink} />
                <HHandle plot={plot} x={s.b} y={0} label="Límite superior b" color={ink} lo={1} hi={4} onChange={(b) => set((q) => ({ ...q, b }))} />
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

/* ── n2b-107 · Áreas y volúmenes ── */
function Solid({ plot, b, color }: { plot: Plot; b: number; color: string }) {
  const xs = [0.5, 1, 2, 3, 4, 5, 6].filter((x) => x <= b);
  return (
    <g pointerEvents="none">
      <Area plot={plot} f={(x) => Math.sqrt(x)} g={(x) => -Math.sqrt(x)} a={0} b={b} color={color} />
      {xs.map((x) => (
        <ellipse key={x} cx={r2(plot.x(x))} cy={plot.y(0)} rx={7} ry={r2(plot.y(0) - plot.y(Math.sqrt(x)))} fill="none" stroke={color} strokeWidth={1.2} />
      ))}
    </g>
  );
}
export function In107Volumenes() {
  return (
    <FnLesson<SB>
      id="n2b-107"
      level={LEVEL}
      title="Áreas entre curvas y volúmenes de revolución"
      initial={{ b: 2, checked: false }}
      validate={(raw) => ({ b: ci((raw as Partial<SB>)?.b, 2, 1, 6), checked: isBool((raw as Partial<SB>)?.checked) })}
      check={(s) => checkVolumen(s.b)}
      theory={[
        {
          eyebrow: "Explicar · entre curvas",
          title: "Área entre dos curvas",
          say: "Si f ≥ g en [a, b], el área entre ellas es la integral de f − g: la de arriba menos la de abajo.",
          doubt: ["¿Y los límites?", "Los puntos de corte: se igualan las dos funciones."],
          text: [<Formula key="0" tex="A = \int_a^b (f - g)\,dx" />, <p key="1">y = x e y = x²: cortes en 0 y 1.</p>, <p key="2">A = 1/2 − 1/3 = 1/6.</p>],
          draw: () => (
            <Graph label="Entre x y x²" x0={-0.5} x1={1.5} y0={-0.3} y1={1.5} fns={[{ f: (x) => x, color: C.secant }, { f: (x) => x * x }]}>
              {(plot) => <Area plot={plot} f={(x) => x} g={(x) => x * x} a={0} b={1} />}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · volumen",
          title: "Sólidos de revolución",
          say: "Al girar y = f(x) en [a, b] alrededor del eje X se obtiene un sólido. Cada corte es un círculo de radio f(x).",
          doubt: ["¿Por qué π f²?", "Es el área de cada círculo; se suman (integran) a lo largo de x."],
          text: [<Formula key="0" tex="V = \pi\int_a^b f(x)^2\,dx" />, <p key="1">Discos de radio f(x).</p>, <Note key="2" tone="blue">Área del círculo: π r².</Note>],
          draw: () => (
            <Graph label="Giro de √x" x0={-0.5} x1={5} y0={-3} y1={3} fns={[{ f: safe(Math.sqrt) }, { f: safe((x) => -Math.sqrt(x)), dashed: true }]}>
              {(plot) => <Solid plot={plot} b={4} color={C.secant} />}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · ejemplo",
          title: "Un cono",
          say: "Girando y = x en [0, h] sale un cono de radio h y altura h: V = π h³/3, la fórmula de siempre.",
          doubt: ["¿Coincide con πr²h/3?", "Sí, con r = h."],
          text: [<Formula key="0" tex="V = \pi\int_0^h x^2\,dx = \dfrac{\pi h^3}{3}" />, <p key="1">Cono de radio y altura h.</p>, <Note key="2" tone="green">Fórmula conocida.</Note>],
          draw: () => (
            <Graph label="Cono" x0={-0.5} x1={3.5} y0={-3.5} y1={3.5} fns={[{ f: (x) => (x >= 0 && x <= 3 ? x : NaN) }, { f: (x) => (x >= 0 && x <= 3 ? -x : NaN), dashed: true }]}>
              {(plot) => <Area plot={plot} f={(x) => x} g={(x) => -x} a={0} b={3} />}
            </Graph>
          ),
        },
      ]}
      reto={{
        title: "un volumen de 8π",
        say: "Se gira y = √x en [0, b] alrededor del eje X. Desliza b hasta que el volumen del sólido sea 8π.",
        hint: "f(x)² = x.",
        lead: (
          <>
            Gira y = √x en [0, <strong>b</strong>]. Mueve b hasta que el volumen sea <strong>8π</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Graph label="Reto: volumen de revolución" x0={-0.5} x1={6.5} y0={-3} y1={3} fns={[{ f: safe(Math.sqrt) }, { f: safe((x) => -Math.sqrt(x)), dashed: true }]}>
            {(plot) => (
              <>
                <Solid plot={plot} b={s.b} color={ink} />
                <HHandle plot={plot} x={s.b} y={0} label="Límite b" color={ink} lo={1} hi={6} onChange={(b) => set((q) => ({ ...q, b }))} />
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

/* ── n2b-108 · Área entre dos curvas (CCSS II) ── */
type SM = { m: number; checked: boolean };
export function In108AreaCurvas() {
  return (
    <FnLesson<SM>
      id="n2b-108"
      level={LEVEL}
      title="Área entre dos curvas"
      initial={{ m: 1, checked: false }}
      validate={(raw) => ({ m: ci((raw as Partial<SM>)?.m, 1, 1, 4), checked: isBool((raw as Partial<SM>)?.checked) })}
      check={(s) => checkAreaCurvas(s.m)}
      theory={[
        {
          eyebrow: "Explicar · área",
          title: "La de arriba menos la de abajo",
          say: "Si f ≥ g en [a, b], el área entre las dos curvas es la integral de f − g.",
          doubt: ["¿Y si se cruzan?", "Se separa en tramos y se suman los valores absolutos."],
          text: [<Formula key="0" tex="A = \int_a^b (f - g)\,dx" />, <p key="1">f arriba, g abajo.</p>, <Note key="2" tone="blue">Siempre positiva.</Note>],
          draw: () => (
            <Graph label="Entre x y x²" x0={-0.5} x1={1.5} y0={-0.3} y1={1.5} fns={[{ f: (x) => x, color: C.secant }, { f: (x) => x * x }]}>
              {(plot) => <Area plot={plot} f={(x) => x} g={(x) => x * x} a={0} b={1} />}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · cortes",
          title: "Primero los cortes",
          say: "Los límites de integración son los puntos de corte: se igualan las dos funciones.",
          doubt: ["¿x² = x?", "x(x − 1) = 0: x = 0 y x = 1."],
          text: [<p key="0">x² = x.</p>, <p key="1">x = 0 y x = 1.</p>, <p key="2">A = 1/2 − 1/3 = 1/6.</p>],
          draw: () => <Graph label="Cortes de x y x²" x0={-0.5} x1={1.5} y0={-0.3} y1={1.5} fns={[{ f: (x) => x, color: C.secant }, { f: (x) => x * x }]} />,
        },
        {
          eyebrow: "Explicar · parámetro",
          title: "Con un parámetro",
          say: "y = x² e y = mx se cortan en 0 y m. El área es ∫₀ᵐ (mx − x²) dx = m³/6.",
          doubt: ["¿Con m = 2?", "8/6 = 4/3 ≈ 1,33."],
          text: [<Formula key="0" tex="\int_0^m (mx - x^2)\,dx = \dfrac{m^3}{6}" />, <p key="1">m = 2: 4/3 ≈ 1,33.</p>, <Note key="2" tone="green">Crece con m³.</Note>],
          draw: () => (
            <Graph label="Entre 2x y x²" x0={-0.5} x1={2.5} y0={-0.3} y1={5} fns={[{ f: (x) => 2 * x, color: C.secant }, { f: (x) => x * x }]}>
              {(plot) => <Area plot={plot} f={(x) => 2 * x} g={(x) => x * x} a={0} b={2} />}
            </Graph>
          ),
        },
      ]}
      reto={{
        title: "un área de 4,5",
        say: "Gira la recta y = mx cambiando su pendiente hasta que el área que encierra con y = x² valga 4,5.",
        hint: "Área = m³/6.",
        lead: (
          <>
            Cambia la pendiente <strong>m</strong> de y = mx hasta que el área con y = x² sea <strong>4,5</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Graph label="Reto: área entre curvas" x0={-0.5} x1={4.5} y0={-0.5} y1={17} fns={[{ f: (x) => x * x }, { f: (x) => s.m * x, color: ink }]}>
            {(plot) => (
              <>
                <Area plot={plot} f={(x) => s.m * x} g={(x) => x * x} a={0} b={s.m} color={ink} />
                <Slider x0={plot.x(0.9)} w={plot.x(2.5) - plot.x(0.9)} y={plot.y(15)} min={1} max={4} value={s.m} label="Pendiente m" color={ink} text={`m = ${es(s.m)}`} onChange={(m) => set((q) => ({ ...q, m }))} />
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

/* ── n2b-109 · Problemas de integrales (CCSS II) ── */
type ST = { t: number; checked: boolean };
export function In109Problemas() {
  return (
    <FnLesson<ST>
      id="n2b-109"
      level={LEVEL}
      title="Problemas de integrales"
      initial={{ t: 2, checked: false }}
      validate={(raw) => ({ t: ci((raw as Partial<ST>)?.t, 2, 1, 5), checked: isBool((raw as Partial<ST>)?.checked) })}
      check={(s) => checkEspacio(s.t)}
      theory={[
        {
          eyebrow: "Explicar · contexto",
          title: "De la tasa al total",
          say: "Cuando una magnitud se conoce por su tasa de variación, la integral recupera la magnitud total. Una condición inicial fija la constante.",
          doubt: ["¿Ingreso marginal 120 − 4x?", "I(x) = 120x − 2x² (sin ventas, ingreso 0): I(10) = 1000."],
          text: [<p key="0">Marginal → total.</p>, <p key="1">Velocidad → espacio.</p>, <Note key="2" tone="blue">Integrar.</Note>],
          draw: () => <Graph label="Ingreso 120x − 2x²" x0={0} x1={60} y0={-100} y1={2000} fns={[{ f: (x) => 120 * x - 2 * x * x }]} />,
        },
        {
          eyebrow: "Explicar · espacio",
          title: "Espacio recorrido",
          say: "El espacio recorrido entre t = a y t = b es el área bajo la gráfica de la velocidad.",
          doubt: ["¿v(t) = 3t² entre 0 y 4?", "[t³]₀⁴ = 64 m."],
          text: [<Formula key="0" tex="e = \int_a^b v(t)\,dt" />, <p key="1">v = 3t²: e = t³.</p>, <p key="2">Entre 0 y 4: 64 m.</p>],
          draw: () => (
            <Graph label="Velocidad 3t²" x0={-0.3} x1={4.5} y0={-2} y1={50} fns={[{ f: (x) => 3 * x * x }]} xLabel="t">
              {(plot) => <Area plot={plot} f={(x) => 3 * x * x} a={0} b={4} />}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · área",
          title: "Área bajo una parábola",
          say: "y = 9 − x² corta al eje en ±3. El área encerrada es ∫₋₃³ (9 − x²) dx = 36.",
          doubt: ["¿Por qué no hay que separar?", "Entre −3 y 3 la parábola está por encima del eje."],
          text: [<Formula key="0" tex="\int_{-3}^{3}(9 - x^2)\,dx = 36" />, <p key="1">Siempre por encima del eje.</p>, <Note key="2" tone="green">Área = integral.</Note>],
          draw: () => (
            <Graph label="9 − x²" x0={-4} x1={4} y0={-2} y1={10} fns={[{ f: (x) => 9 - x * x }]}>
              {(plot) => <Area plot={plot} f={(x) => 9 - x * x} a={-3} b={3} />}
            </Graph>
          ),
        },
      ]}
      reto={{
        title: "64 metros",
        say: "Un móvil va a v(t) = 3t² m/s. Desliza el instante final T hasta que haya recorrido 64 m desde t = 0.",
        hint: "Una primitiva de 3t² es t³.",
        lead: (
          <>
            v(t) = 3t² m/s. Mueve <strong>T</strong> hasta que el espacio recorrido desde 0 sea <strong>64 m</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Graph label="Reto: espacio recorrido" x0={-0.3} x1={5.5} y0={-4} y1={80} fns={[{ f: (x) => 3 * x * x }]} xLabel="t" yLabel="v">
            {(plot) => (
              <>
                <Area plot={plot} f={(x) => 3 * x * x} a={0} b={s.t} color={ink} />
                <HHandle plot={plot} x={s.t} y={0} label="Instante final T" color={ink} lo={1} hi={5} onChange={(t) => set((q) => ({ ...q, t }))} />
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

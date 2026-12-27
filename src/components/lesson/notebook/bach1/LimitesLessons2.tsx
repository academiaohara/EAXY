"use client";

import { Formula, Note, type Plot } from "../primitives";
import { C } from "../kit";
import { Tap } from "../eso4a/probabilidad-dibujo";
import { FnLesson, Graph, safe } from "./FuncionesLessons";
import { VHandle } from "./FuncionesLessons2";
import { HHandle, HLine, Hole, VLine, ci } from "./LimitesLessons";
import { checkCeroCero, checkContinua, checkEvitable, checkGrados, checkRestaInfinitos, checkUnoInfinito } from "./limites";

import { hsub } from "../svg-sub";
const Dot = ({ plot, x, y, color = C.curve }: { plot: Plot; x: number; y: number; color?: string }) => <circle cx={plot.x(x)} cy={plot.y(y)} r={5} fill={color} pointerEvents="none" />;

/** Botón dibujado en la esquina superior izquierda de la gráfica. */
function Chip({ plot, i, label, text, onTap, width = 110 }: { plot: Plot; i: number; label: string; text: string; onTap: () => void; width?: number }) {
  const x = plot.left + 6 + i * (width + 8);
  return (
    <Tap label={label} pressed={false} onTap={onTap}>
      <rect x={x} y={plot.top + 4} width={width} height={32} rx={9} fill="#fff" stroke={C.point} strokeWidth={2} />
      <text x={x + width / 2} y={plot.top + 26} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.point}>
        {text}
      </text>
    </Tap>
  );
}

/* ── n1b-85 · Indeterminaciones ∞ − ∞ y 0 · ∞ ── */
type S85 = { m: number; checked: boolean };
export function L85RestaInfinitos() {
  return (
    <FnLesson<S85>
      id="n1b-85"
      title="Indeterminaciones ∞ − ∞ y 0; ∞"
      initial={{ m: 0, checked: false }}
      validate={(raw) => ({ m: ci((raw as Partial<S85>)?.m, 0, -5, 7), checked: (raw as Partial<S85>)?.checked === true })}
      check={(s) => checkRestaInfinitos(s.m)}
      theory={[
        {
          eyebrow: "Explicar; ∞ − ∞",
          title: "Operar antes de calcular",
          say: "Si cada fracción tiende a infinito, su resta no se sabe a priori: se reduce a común denominador y se simplifica.",
          doubt: ["¿Por qué no da 0?", "Porque los dos infinitos pueden crecer a ritmos distintos."],
          text: [<Formula key="0" tex="\lim_{x\to1}\left(\dfrac{1}{x-1} - \dfrac{2}{x^2-1}\right)" />, <Formula key="1" tex="= \dfrac{x - 1}{(x-1)(x+1)} = \dfrac{1}{x+1}" />, <Formula key="2" tex="\longrightarrow \dfrac{1}{2}" />],
          draw: (beat) => (
            <Graph label="Resta de dos fracciones que explotan" y0={-4} y1={4} fns={beat >= 1 ? [{ f: safe((x) => (Math.abs(x - 1) < 0.03 ? NaN : 1 / (x + 1))) }] : [{ f: safe((x) => 1 / (x - 1)), color: C.muted }, { f: safe((x) => 2 / (x * x - 1)), color: C.secant }]}>
              {(plot) => beat >= 2 && <Hole plot={plot} x={1} y={0.5} />}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar; laterales",
          title: "Cuando la resta da infinito",
          say: "Si al operar queda un número entre 0, el límite es infinito y hay que mirar el signo a cada lado.",
          doubt: ["¿Y si los laterales no coinciden?", "Entonces el límite no existe."],
          text: [<Formula key="0" tex="\dfrac{1}{x^2-4} - \dfrac{1}{x-2} = \dfrac{-(x+1)}{x^2-4}" />, <p key="1">En x = 2 sale −3/0.</p>, <p key="2">Izquierda +∞, derecha −∞: no hay límite.</p>],
          draw: () => (
            <Graph label="−(x + 1)/(x² − 4) cerca de 2" fns={[{ f: safe((x) => -(x + 1) / (x * x - 4)) }]}>
              {(plot) => <VLine plot={plot} x={2} color={C.secant} />}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar; 0; ∞",
          title: "Pasar a una sola fracción",
          say: "Un producto 0 · ∞ se escribe como cociente y se simplifica, casi siempre factorizando.",
          doubt: ["¿Cuánto vale 0 · ∞?", "Depende: puede dar 0, un número o ∞."],
          text: [<Formula key="0" tex="(x-2)\cdot\dfrac{1}{x^2-x-2}" />, <Formula key="1" tex="= \dfrac{x-2}{(x+1)(x-2)} = \dfrac{1}{x+1}" />, <Formula key="2" tex="\lim_{x\to2} = \dfrac{1}{3}" />],
          draw: (beat) => (
            <Graph label="1/(x + 1) con un hueco en 2" y0={-3} y1={3} fns={[{ f: safe((x) => (Math.abs(x - 2) < 0.03 ? NaN : 1 / (x + 1))) }]}>
              {(plot) => beat >= 2 && <Hole plot={plot} x={2} y={1 / 3} />}
            </Graph>
          ),
        },
      ]}
      reto={{
        title: "el límite de una resta ∞ − ∞",
        say: "Las dos fracciones explotan en x = 1. Opera la resta y lleva la línea a su límite. La gráfica de la resta aparecerá al acertar.",
        hint: "Mismo denominador: (x² − 1)/(x − 1). Factoriza x² − 1.",
        lead: (
          <>
            <strong>x²/(x − 1)</strong> (gris) y <strong>1/(x − 1)</strong> (naranja) tienden a ∞ en x = 1. Lleva la <strong>línea</strong> al límite de su <strong>resta</strong>.
          </>
        ),
        draw: (s, set, ink, solved) => (
          <Graph
            label="Reto: resta de infinitos"
            y0={-6}
            y1={8}
            fns={[{ f: safe((x) => (x * x) / (x - 1)), color: C.muted }, { f: safe((x) => 1 / (x - 1)), color: C.secant }, ...(solved ? [{ f: (x: number) => (Math.abs(x - 1) < 0.03 ? NaN : x + 1), color: C.tangent }] : [])]}
          >
            {(plot) => (
              <>
                {solved && <Hole plot={plot} x={1} y={2} color={C.tangent} />}
                <HLine plot={plot} y={s.m} color={ink} />
                <VHandle plot={plot} x={-4} y={s.m} label="Línea del límite" color={ink} lo={-5} hi={7} onChange={(m) => set((st) => ({ ...st, m }))} />
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

/* ── n1b-86 · Indeterminación 0/0 ── */
type S86 = { a: number; l: number; checked: boolean };
export function L86CeroCero() {
  return (
    <FnLesson<S86>
      id="n1b-86"
      title="Indeterminación 0/0: factorizar y conjugado"
      initial={{ a: 0, l: 0, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<S86>;
        return { a: ci(r.a, 0, -4, 4), l: ci(r.l, 0, -6, 6), checked: r.checked === true };
      }}
      check={(s) => checkCeroCero(s.a, s.l)}
      theory={[
        {
          eyebrow: "Explicar; por qué",
          title: "Un factor común escondido",
          say: "Si x = a anula numerador y denominador, los dos tienen el factor (x − a). Al quitarlo, la gráfica solo tiene un hueco.",
          doubt: ["¿0/0 vale 0?", "No: es una indeterminación; su valor depende de cada caso."],
          text: [<Formula key="0" tex="\lim_{x\to1}\dfrac{x^2+2x-3}{x^2+x-2}" />, <p key="1">Al sustituir: 0/0.</p>, <Note key="2" tone="blue">x = 1 es raíz de los dos polinomios.</Note>],
          draw: (beat) => (
            <Graph label="Numerador y denominador" y0={-5} y1={5} fns={[{ f: (x) => x * x + 2 * x - 3, color: C.muted }, ...(beat >= 1 ? [{ f: (x: number) => x * x + x - 2, color: C.secant }] : [])]}>
              {(plot) => beat >= 2 && <VLine plot={plot} x={1} color={C.point} />}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar; factorizar",
          title: "Factorizar, simplificar, sustituir",
          say: "Se factorizan los dos polinomios, se simplifica (x − a) y se vuelve a sustituir.",
          doubt: ["¿Cómo factorizo?", "Con Ruffini, la fórmula de 2.º grado o identidades notables."],
          text: [<Formula key="0" tex="\dfrac{(x-1)(x+3)}{(x-1)(x+2)}" />, <Formula key="1" tex="= \dfrac{x+3}{x+2}" />, <Formula key="2" tex="\longrightarrow \dfrac{4}{3}" />],
          draw: (beat) => (
            <Graph label="(x + 3)/(x + 2) con un hueco en 1" fns={[{ f: safe((x) => (Math.abs(x - 1) < 0.03 ? NaN : (x + 3) / (x + 2))) }]}>
              {(plot) => beat >= 2 && <Hole plot={plot} x={1} y={4 / 3} />}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar; conjugado",
          title: "Con raíces: el conjugado",
          say: "Si la raíz provoca el 0/0, se multiplica arriba y abajo por el conjugado: √A − s pasa a A − s².",
          doubt: ["¿Qué es el conjugado?", "El mismo binomio con el signo cambiado: √A + s."],
          text: [<Formula key="0" tex="\dfrac{\sqrt{x+5}-2}{x+1}\cdot\dfrac{\sqrt{x+5}+2}{\sqrt{x+5}+2}" />, <Formula key="1" tex="= \dfrac{1}{\sqrt{x+5}+2}" />, <Formula key="2" tex="\lim_{x\to-1} = \dfrac{1}{4}" />],
          draw: (beat) => (
            <Graph label="(√(x + 5) − 2)/(x + 1)" y0={-1} y1={1} fns={[{ f: (x) => (x < -5 || Math.abs(x + 1) < 0.04 ? NaN : (Math.sqrt(x + 5) - 2) / (x + 1)) }]}>
              {(plot) => beat >= 2 && <Hole plot={plot} x={-1} y={0.25} />}
            </Graph>
          ),
        },
      ]}
      reto={{
        title: "el hueco de (x² + x − 6)/(x − 2)",
        say: "Ves el numerador y el denominador por separado. Coloca el hueco del cociente: primero en qué x sale 0/0 y luego a qué altura.",
        hint: "Los dos se anulan en el mismo x. Luego factoriza x² + x − 6.",
        lead: (
          <>
            Gris: <strong>x² + x − 6</strong>. Naranja: <strong>x − 2</strong>. Mueve las dos rectas para colocar el <strong>hueco</strong> de su cociente. La gráfica aparecerá al acertar.
          </>
        ),
        draw: (s, set, ink, solved) => (
          <Graph
            label="Reto: hueco de un 0/0"
            y0={-7}
            y1={7}
            fns={solved ? [{ f: (x) => (Math.abs(x - 2) < 0.03 ? NaN : x + 3), color: C.tangent }] : [{ f: (x) => x * x + x - 6, color: C.muted }, { f: (x) => x - 2, color: C.secant }]}
          >
            {(plot) => (
              <>
                <VLine plot={plot} x={s.a} color={ink} />
                <HLine plot={plot} y={s.l} color={ink} />
                <Hole plot={plot} x={s.a} y={s.l} color={ink} />
                <HHandle plot={plot} x={s.a} y={-6.3} label="Posición del hueco" color={ink} lo={-4} hi={4} onChange={(a) => set((q) => ({ ...q, a }))} />
                <VHandle plot={plot} x={4.4} y={s.l} label="Altura del hueco" color={ink} lo={-6} hi={6} onChange={(l) => set((q) => ({ ...q, l }))} />
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

/* ── n1b-87 · Indeterminación ∞/∞ ── */
type S87 = { n: number; a: number; checked: boolean };
export function L87Grados() {
  return (
    <FnLesson<S87>
      id="n1b-87"
      title="Indeterminación ∞/∞ y comparación de grados"
      initial={{ n: 3, a: 1, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<S87>;
        return { n: ci(r.n, 3, 1, 3), a: ci(r.a, 1, 1, 4), checked: r.checked === true };
      }}
      check={(s) => checkGrados(s.n, s.a)}
      theory={[
        {
          eyebrow: "Explicar; grados",
          title: "Manda el término de mayor grado",
          say: "Cuando x es muy grande, en un polinomio solo cuenta el término de mayor grado. Un cociente se compara por grados.",
          doubt: ["¿Y los demás términos?", "Se quedan pequeños a su lado: no cambian el límite."],
          text: [<p key="0">gr P &gt; gr Q → ±∞</p>, <p key="1">gr P = gr Q → cociente de coeficientes principales</p>, <p key="2">gr P &lt; gr Q → 0</p>],
          draw: (beat) => <Graph label="Tres cocientes en el infinito" x0={-10} x1={10} y0={-2} y1={10} fns={[{ f: safe([(x: number) => (3 * x ** 3 - 2 * x + 3) / (x * x + 1), (x: number) => (8 * x * x - 2 * x + 4) / (x * x + 5), (x: number) => (8 * (x * x + 7)) / (4 * x ** 3 - 2 * x + 1)][Math.min(beat, 2)]!) }]} />,
        },
        {
          eyebrow: "Explicar; −∞",
          title: "El signo en −∞",
          say: "En −∞ se hace igual, pero el signo cambia cuando la diferencia de grados es impar.",
          doubt: ["¿Por qué?", "Porque una potencia impar de un número negativo es negativa."],
          text: [<Formula key="0" tex="\dfrac{x^3+1}{x^2+1} \approx x" />, <p key="1">x → +∞: +∞</p>, <p key="2">x → −∞: −∞</p>],
          draw: () => <Graph label="(x³ + 1)/(x² + 1)" x0={-10} x1={10} y0={-10} y1={10} fns={[{ f: safe((x) => (x ** 3 + 1) / (x * x + 1)) }]} />,
        },
        {
          eyebrow: "Explicar; raíces",
          title: "∞ − ∞ con raíces",
          say: "Con √A − B se multiplica y divide por el conjugado; queda un cociente que se resuelve comparando grados.",
          doubt: ["¿Grado de √(x² + x)?", "Se comporta como x: grado 1."],
          text: [<Formula key="0" tex="\sqrt{x^2+x} - x = \dfrac{x}{\sqrt{x^2+x}+x}" />, <Formula key="1" tex="\approx \dfrac{x}{2x}" />, <Formula key="2" tex="\longrightarrow \dfrac{1}{2}" />],
          draw: (beat) => (
            <Graph label="√(x² + x) − x" x0={0} x1={20} y0={-1} y1={1} fns={[{ f: (x) => (x >= 0 ? Math.sqrt(x * x + x) - x : NaN) }]}>
              {(plot) => beat >= 2 && <HLine plot={plot} y={0.5} color={C.secant} />}
            </Graph>
          ),
        },
      ]}
      reto={{
        title: "un cociente que tienda a 3",
        say: "La curva es (a·xⁿ + 1)/(x² + 1). Cambia el grado y el coeficiente del numerador hasta que la curva se pegue a y = 3 en el infinito.",
        hint: "Para un límite finito y distinto de 0, los grados tienen que ser iguales.",
        lead: (
          <>
            y = (<strong>a</strong>·x<sup>n</sup> + 1)/(x² + 1). Toca el <strong>grado</strong> y el <strong>coeficiente</strong> hasta que lím x→∞ sea <strong>3</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Graph label="Reto: comparar grados" x0={-10} x1={10} y0={-2} y1={6} fns={[{ f: safe((x) => (s.a * x ** s.n + 1) / (x * x + 1)), color: ink }]}>
            {(plot) => (
              <>
                <HLine plot={plot} y={3} color={C.secant} />
                <Chip plot={plot} i={0} label={`Grado del numerador: ${s.n}`} text={`n = ${s.n}`} onTap={() => set((q) => ({ ...q, n: (q.n % 3) + 1 }))} />
                <Chip plot={plot} i={1} label={`Coeficiente principal: ${s.a}`} text={`a = ${s.a}`} onTap={() => set((q) => ({ ...q, a: (q.a % 4) + 1 }))} />
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

/* ── n1b-88 · Indeterminación 1^∞ ── */
type S88 = { m: number; checked: boolean };
export function L88UnoInfinito() {
  const f = (x: number) => (x > 0 ? ((x + 1) / (x + 3)) ** x : NaN);
  return (
    <FnLesson<S88>
      id="n1b-88"
      title="Indeterminación 1^∞ y el número e"
      initial={{ m: 0, checked: false }}
      validate={(raw) => ({ m: ci((raw as Partial<S88>)?.m, 0, -4, 0), checked: (raw as Partial<S88>)?.checked === true })}
      check={(s) => checkUnoInfinito(s.m)}
      theory={[
        {
          eyebrow: "Explicar; e",
          title: "El número e como límite",
          say: "En (1 + 1/n)ⁿ la base tiende a 1 y el exponente a ∞. No vale 1: se acerca a e ≈ 2,718.",
          doubt: ["¿De dónde sale?", "Del interés compuesto: un 100 % anual pagado en n plazos multiplica el capital por (1 + 1/n)ⁿ."],
          text: [<p key="0">n = 2 → 2,25 · n = 12 → 2,61</p>, <p key="1">n = 365 → 2,71</p>, <Formula key="2" tex="e = \lim_{n\to\infty}\left(1 + \tfrac{1}{n}\right)^n" />],
          draw: (beat) => (
            <Graph label="(1 + 1/x)ˣ" x0={0} x1={20} y0={0} y1={3} fns={[{ f: (x) => (x > 0 ? (1 + 1 / x) ** x : NaN) }]}>
              {(plot) => beat >= 2 && <HLine plot={plot} y={Math.E} color={C.secant} />}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar; fórmula",
          title: "La fórmula del tipo e",
          say: "Si f → 1 y g → ∞, el límite de f elevado a g es e elevado al límite de g · (f − 1).",
          doubt: ["¿Y si la base no tiende a 1?", "Entonces no es 1^∞: (2/3)^∞ = 0 y (3/2)^∞ = ∞."],
          text: [<Formula key="0" tex="\lim f^{\,g} = e^{\,\lim g\,(f-1)}" />, <Formula key="1" tex="\lim\left(1 + \tfrac{2}{x}\right)^x" />, <Formula key="2" tex="= e^{\lim x\cdot\frac{2}{x}} = e^2" />],
          draw: (beat) => (
            <Graph label="(1 + 2/x)ˣ" x0={0} x1={20} y0={0} y1={8} fns={[{ f: (x) => (x > 0 ? (1 + 2 / x) ** x : NaN) }]}>
              {(plot) => beat >= 2 && <HLine plot={plot} y={Math.E ** 2} color={C.secant} />}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar; ejemplo",
          title: "Un ejemplo completo",
          say: "Se calcula f − 1, se multiplica por el exponente y se halla el límite de ese producto.",
          doubt: ["¿Puede salir negativo?", "Sí, si la base es menor que 1: el límite queda entre 0 y 1."],
          text: [<Formula key="0" tex="\left(\dfrac{2x+1}{2x-2}\right)^{2x+1}" />, <Formula key="1" tex="f - 1 = \dfrac{3}{2x-2}" />, <Formula key="2" tex="(2x+1)\cdot\dfrac{3}{2x-2} \to 3 \;\Rightarrow\; e^3" />],
          draw: () => <Graph label="Base que tiende a 1" x0={0} x1={20} y0={0} y1={2} fns={[{ f: (x) => (x > 1 ? (2 * x + 1) / (2 * x - 2) : NaN) }]}>{(plot) => <HLine plot={plot} y={1} color={C.secant} />}</Graph>,
        },
      ]}
      reto={{
        title: "el límite de ((x + 1)/(x + 3))ˣ",
        say: "La curva es ((x + 1)/(x + 3))ˣ. Sube o baja el exponente de e hasta que la línea e elevado a m sea su límite.",
        hint: "f − 1 = (x + 1)/(x + 3) − 1. Multiplícalo por x.",
        lead: (
          <>
            La curva es <strong>((x + 1)/(x + 3))ˣ</strong>. Cambia el exponente <strong>m</strong> de la línea <strong>y = eᵐ</strong> hasta que sea el límite cuando x → ∞.
          </>
        ),
        draw: (s, set, ink) => (
          <Graph label="Reto: límite 1 elevado a infinito" x0={0} x1={20} y0={0} y1={1.2} fns={[{ f }]}>
            {(plot) => (
              <>
                <HLine plot={plot} y={Math.E ** s.m} color={ink} />
                <text x={plot.right - 6} y={plot.y(Math.E ** s.m) - 8} textAnchor="end" fontSize={14} fontWeight={700} fill={ink} pointerEvents="none">
                  {hsub(s.m === 0 ? "y = e⁰ = 1" : `y = e⁻${"⁰¹²³⁴"[-s.m]}`)}
                </text>
                <Chip plot={plot} i={0} width={80} label="Bajar el exponente" text="m − 1" onTap={() => set((q) => ({ ...q, m: Math.max(-4, q.m - 1) }))} />
                <Chip plot={plot} i={1} width={80} label="Subir el exponente" text="m + 1" onTap={() => set((q) => ({ ...q, m: Math.min(0, q.m + 1) }))} />
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

/* ── n1b-89 · Continuidad en un punto ── */
type S89 = { v: number; p: number; checked: boolean };
export function L89Continuidad() {
  return (
    <FnLesson<S89>
      id="n1b-89"
      title="Continuidad de una función en un punto"
      initial={{ v: 4, p: -1, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<S89>;
        return { v: ci(r.v, 4, -1, 6), p: ci(r.p, -1, -2, 7), checked: r.checked === true };
      }}
      check={(s) => checkContinua(s.v, s.p)}
      theory={[
        {
          eyebrow: "Explicar; definición",
          title: "Tres condiciones",
          say: "f es continua en a si existe f(a), existe el límite en a y los dos coinciden. Se dibuja sin levantar el lápiz.",
          doubt: ["¿Basta con que exista el límite?", "No: además f(a) tiene que valer lo mismo."],
          text: [<p key="0">1) Existe f(a).</p>, <p key="1">2) Existe y es finito lím x→a f(x).</p>, <Formula key="2" tex="3)\ \lim_{x\to a} f(x) = f(a)" />],
          draw: (beat) => (
            <Graph label="Las tres condiciones en x = 2" y0={-1} y1={9} fns={[{ f: (x) => (x < 2 ? x ** 3 : 3 * x + 2) }]}>
              {(plot) => (
                <>
                  {beat >= 0 && <Dot plot={plot} x={2} y={8} />}
                  {beat >= 1 && <VLine plot={plot} x={2} color={C.muted} />}
                  {beat >= 2 && <HLine plot={plot} y={8} color={C.secant} />}
                </>
              )}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar; conocidas",
          title: "Funciones continuas conocidas",
          say: "Polinomios, racionales, raíces, exponenciales, logaritmos y trigonométricas son continuas en todo su dominio.",
          doubt: ["¿Y 1/x?", "Es continua en su dominio; en x = 0 no está definida."],
          text: [<p key="0">Suma, resta y producto de continuas: continuas.</p>, <p key="1">Cociente: continuo donde el denominador ≠ 0.</p>, <Formula key="2" tex="\dfrac{x-1}{x^2-4}:\ \mathbb{R} - \{-2, 2\}" />],
          draw: () => (
            <Graph label="(x − 1)/(x² − 4)" fns={[{ f: safe((x) => (x - 1) / (x * x - 4)) }]}>
              {(plot) => [-2, 2].map((v) => <VLine key={v} plot={plot} x={v} color={C.secant} />)}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar; parámetro",
          title: "Elegir k para que sea continua",
          say: "Se iguala el límite por un lado con el del otro (y con f(a)) y se despeja el parámetro.",
          doubt: ["¿Dónde miro?", "Solo en el punto donde cambia la fórmula."],
          text: [<p key="0">x² si x &lt; 3; x + k si x ≥ 3.</p>, <Formula key="1" tex="9 = 3 + k" />, <Formula key="2" tex="k = 6" />],
          draw: (beat) => <Graph label="Trozos que encajan en x = 3" x0={-1} x1={6} y0={-1} y1={12} fns={[{ f: (x) => (x < 3 ? x * x : NaN) }, { f: (x) => (x >= 3 ? x + (beat >= 2 ? 6 : 2) : NaN), color: C.secant }]} />,
        },
      ]}
      reto={{
        title: "continua en x = 2",
        say: "La izquierda es x²/2. Mueve el trozo derecho y el punto f(2) hasta que la función sea continua en x = 2.",
        hint: "x²/2 se acerca a 2 cuando x → 2. Las tres condiciones tienen que cumplirse.",
        lead: (
          <>
            f(x) = x²/2 si x &lt; 2, <strong>f(2)</strong> es el punto y el <strong>trozo derecho</strong> es una recta. Muévelos hasta que f sea <strong>continua en x = 2</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Graph label="Reto: continuidad en un punto" y0={-2} y1={7} fns={[{ f: (x) => (x < 2 ? (x * x) / 2 : NaN) }, { f: (x) => (x > 2 ? x - 2 + s.v : NaN), color: ink }]}>
            {(plot) => (
              <>
                <Hole plot={plot} x={2} y={2} />
                <Hole plot={plot} x={2} y={s.v} color={ink} />
                <VHandle plot={plot} x={3} y={s.v + 1} label="Trozo derecho" color={ink} lo={0} hi={7} onChange={(y) => set((q) => ({ ...q, v: y - 1 }))} />
                <VHandle plot={plot} x={2} y={s.p} label="Valor f(2)" color={C.point} lo={-2} hi={7} onChange={(p) => set((q) => ({ ...q, p }))} />
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

/* ── n1b-90 · Tipos de discontinuidad ── */
type S90 = { p: number; q: number; checked: boolean };
export function L90Discontinuidad() {
  const f = (x: number) => (x < 2 ? (Math.abs(x + 2) < 0.03 ? NaN : x + 3) : x - 3);
  return (
    <FnLesson<S90>
      id="n1b-90"
      title="Tipos de discontinuidad"
      initial={{ p: 4, q: -1, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<S90>;
        return { p: ci(r.p, 4, -4, 6), q: ci(r.q, -1, -4, 6), checked: r.checked === true };
      }}
      check={(s) => checkEvitable(s.p)}
      theory={[
        {
          eyebrow: "Explicar; evitable",
          title: "Discontinuidad evitable",
          say: "Los dos laterales coinciden en un número, pero f(a) no existe o vale otra cosa. Se arregla redefiniendo un punto.",
          doubt: ["¿Por qué «evitable»?", "Porque basta con poner f(a) = límite."],
          text: [<Formula key="0" tex="\dfrac{x^2-1}{x-1}" />, <p key="1">Laterales: 2 y 2. f(1) no existe.</p>, <Note key="2" tone="green">Con f(1) = 2 pasa a ser continua.</Note>],
          draw: (beat) => (
            <Graph label="Hueco en x = 1" y0={-3} y1={6} fns={[{ f: (x) => (Math.abs(x - 1) < 0.03 ? NaN : x + 1) }]}>
              {(plot) => (beat >= 2 ? <Dot plot={plot} x={1} y={2} color={C.tangent} /> : <Hole plot={plot} x={1} y={2} />)}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar; saltos",
          title: "Salto finito y salto infinito",
          say: "Si los laterales son números distintos, hay un salto finito. Si alguno es ±∞, el salto es infinito. Ninguno se arregla con un punto.",
          doubt: ["¿Cuánto mide el salto?", "La diferencia entre los dos laterales."],
          text: [<p key="0">x³ si x &lt; 1; x + 2 si x ≥ 1.</p>, <p key="1">Laterales 1 y 3: salto finito de 2.</p>, <p key="2">1/(x − 3) en x = 3: salto infinito.</p>],
          draw: (beat) =>
            beat >= 2 ? (
              <Graph label="1/(x − 3)" fns={[{ f: safe((x) => 1 / (x - 3)) }]}>{(plot) => <VLine plot={plot} x={3} color={C.secant} />}</Graph>
            ) : (
              <Graph label="Salto finito en x = 1" y0={-3} y1={6} fns={[{ f: (x) => (x < 1 ? x ** 3 : NaN) }, { f: (x) => (x >= 1 ? x + 2 : NaN), color: C.secant }]}>
                {(plot) => beat >= 1 && <line x1={plot.x(1)} x2={plot.x(1)} y1={plot.y(1)} y2={plot.y(3)} stroke={C.point} strokeWidth={3} pointerEvents="none" />}
              </Graph>
            ),
        },
        {
          eyebrow: "Explicar; 2.ª especie",
          title: "Cuando no existe algún lateral",
          say: "Si un lateral no existe, porque la función oscila sin acercarse a nada, la discontinuidad es de segunda especie.",
          doubt: ["¿Un ejemplo?", "sen(1/x) en x = 0: da infinitas vueltas entre −1 y 1."],
          text: [<p key="0">sen(1/x) cerca de 0.</p>, <p key="1">No se acerca a ningún número.</p>, <Note key="2" tone="blue">Estudiar la continuidad: dominio, puntos dudosos, laterales, clasificar.</Note>],
          draw: () => <Graph label="sen(1/x)" x0={-1} x1={1} y0={-1.5} y1={1.5} fns={[{ f: (x) => (Math.abs(x) < 0.004 ? NaN : Math.sin(1 / x)) }]} />,
        },
      ]}
      reto={{
        title: "reparar lo que se pueda",
        say: "La función falla en x = −2 y en x = 2. Mueve los puntos f(−2) y f(2) para hacerla continua donde se pueda.",
        hint: "Mira los laterales en cada punto: ¿coinciden?",
        lead: (
          <>
            Mueve los puntos <strong>f(−2)</strong> y <strong>f(2)</strong> para que la función sea <strong>continua donde se pueda</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Graph label="Reto: tipos de discontinuidad" y0={-5} y1={7} fns={[{ f: (x) => (x < 2 ? f(x) : NaN) }, { f: (x) => (x > 2 ? f(x) : NaN) }]}>
            {(plot) => (
              <>
                <Hole plot={plot} x={-2} y={1} />
                <Hole plot={plot} x={2} y={5} />
                <Hole plot={plot} x={2} y={-1} />
                <VHandle plot={plot} x={-2} y={s.p} label="Valor f(−2)" color={ink} lo={-4} hi={6} onChange={(p) => set((q) => ({ ...q, p }))} />
                <VHandle plot={plot} x={2} y={s.q} label="Valor f(2)" color={C.point} lo={-4} hi={6} onChange={(v) => set((q) => ({ ...q, q: v }))} />
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

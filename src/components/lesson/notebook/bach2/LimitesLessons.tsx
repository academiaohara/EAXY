"use client";

import { Formula, Note } from "../primitives";
import { C } from "../kit";
import { FnLesson, Graph, safe } from "../bach1/FuncionesLessons";
import { GridHandle2, VHandle } from "../bach1/FuncionesLessons2";
import { HLine, Hole, VLine, ci } from "../bach1/LimitesLessons";
import { T } from "../bach1/ProbabilidadLessons";
import { LEVEL, Slider } from "./MatricesLessons";
import { checkAsintotaH, checkConjugado, checkDelta, checkHueco2, checkInfinitoDosLados, checkProducto, es } from "./lim2b";

const isBool = (v: unknown) => v === true;

/* ── n2b-73 · Definición de límite ── */
type SN = { n: number; checked: boolean };
export function Lm73Definicion() {
  return (
    <FnLesson<SN>
      id="n2b-73"
      level={LEVEL}
      title="Idea y definición de límite"
      initial={{ n: 9, checked: false }}
      validate={(raw) => ({ n: ci((raw as Partial<SN>)?.n, 9, 1, 10), checked: isBool((raw as Partial<SN>)?.checked) })}
      check={(s) => checkDelta(s.n)}
      theory={[
        {
          eyebrow: "Explicar · idea",
          title: "Acercarse sin llegar",
          say: "lím x→a f(x) = L significa que, al acercarse x a a, los valores f(x) se acercan a L tanto como se quiera. Importa lo que pasa cerca de a, no en a.",
          doubt: ["¿Y si f(a) no existe?", "Puede haber límite igual: el límite no mira el valor en a."],
          text: [<Formula key="0" tex="\lim_{x \to 2} (x^2 - 3) = 1" />, <p key="1">x = 1,99 → 0,9601.</p>, <p key="2">x = 2,01 → 1,0401.</p>],
          draw: (beat) => (
            <Graph label="x² − 3 cerca de 2" x0={-1} x1={4} y0={-4} y1={6} fns={[{ f: (x) => x * x - 3 }]}>
              {(plot) => (
                <>
                  {beat >= 1 && <VLine plot={plot} x={2} color={C.muted} />}
                  {beat >= 2 && <HLine plot={plot} y={1} color={C.secant} />}
                </>
              )}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · ε y δ",
          title: "La definición precisa",
          say: "Para cada distancia ε a L, por pequeña que sea, existe una distancia δ a a tal que, si x está a menos de δ de a (sin ser a), f(x) está a menos de ε de L.",
          doubt: ["¿Quién elige primero?", "Primero ε (la banda horizontal); después se busca δ (la franja vertical)."],
          text: [<Formula key="0" tex="0 < |x - a| < \delta \ \Rightarrow\ |f(x) - L| < \varepsilon" />, <p key="1">ε: banda alrededor de L.</p>, <p key="2">δ: franja alrededor de a.</p>],
          draw: (beat) => (
            <Graph label="Banda ε y franja δ" x0={-1} x1={3} y0={0} y1={6} fns={[{ f: (x) => 2 * x + 1 }]}>
              {(plot) => (
                <>
                  <rect x={plot.left} width={plot.right - plot.left} y={plot.y(4)} height={plot.y(2) - plot.y(4)} fill={`${C.secant}22`} pointerEvents="none" />
                  {beat >= 1 && <rect x={plot.x(0.5)} width={plot.x(1.5) - plot.x(0.5)} y={plot.top} height={plot.bottom - plot.top} fill={`${C.tangent}22`} pointerEvents="none" />}
                </>
              )}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · laterales",
          title: "Límites laterales",
          say: "Acercándose solo por la izquierda (x → a⁻) o solo por la derecha (x → a⁺) se obtienen los límites laterales. El límite existe si y solo si coinciden.",
          doubt: ["¿|x|/x en 0?", "Por la izquierda vale −1 y por la derecha 1: no existe el límite."],
          text: [<Formula key="0" tex="\lim_{x\to a} f = L \iff \lim_{x\to a^-} f = \lim_{x\to a^+} f = L" />, <p key="1">|x|/x: −1 y 1.</p>, <Note key="2" tone="red">No existe.</Note>],
          draw: () => (
            <Graph label="Función signo" y0={-3} y1={3} fns={[{ f: (x) => (x < -0.02 ? -1 : NaN) }, { f: (x) => (x > 0.02 ? 1 : NaN), color: C.secant }]}>
              {(plot) => (
                <>
                  <Hole plot={plot} x={0} y={-1} />
                  <Hole plot={plot} x={0} y={1} color={C.secant} />
                </>
              )}
            </Graph>
          ),
        },
      ]}
      reto={{
        title: "el mayor δ",
        say: "f(x) = 2x + 1, a = 1, L = 3 y ε = 1 (la banda). Ajusta δ hasta la franja más ancha en la que toda la gráfica quede dentro de la banda.",
        hint: "|2x + 1 − 3| = 2|x − 1| tiene que ser menor que 1.",
        lead: (
          <>
            f(x) = 2x + 1 cerca de x = 1, con <strong>ε = 1</strong>. Ajusta <strong>δ</strong> hasta la franja más ancha que cabe en la banda.
          </>
        ),
        draw: (s, set, ink) => {
          const d = s.n / 10;
          const inside = 2 * d <= 1;
          return (
            <Graph label="Reto: buscar δ" x0={-1} x1={3} y0={0} y1={6} fns={[{ f: (x) => 2 * x + 1 }]}>
              {(plot) => (
                <>
                  <rect x={plot.left} width={plot.right - plot.left} y={plot.y(4)} height={plot.y(2) - plot.y(4)} fill={`${C.secant}22`} pointerEvents="none" />
                  <rect x={plot.x(1 - d)} width={plot.x(1 + d) - plot.x(1 - d)} y={plot.top} height={plot.bottom - plot.top} fill={`${ink}1f`} pointerEvents="none" />
                  <line x1={plot.x(1 - d)} y1={plot.y(3 - 2 * d)} x2={plot.x(1 + d)} y2={plot.y(3 + 2 * d)} stroke={inside ? C.tangent : C.point} strokeWidth={5} pointerEvents="none" />
                  <Slider x0={plot.x(1.7)} w={plot.x(2.9) - plot.x(1.7)} y={plot.y(0.9)} min={1} max={10} value={s.n} label="Anchura δ" color={ink} text={`δ = ${es(d)}`} onChange={(n) => set((q) => ({ ...q, n }))} />
                </>
              )}
            </Graph>
          );
        },
      }}
    />
  );
}

/* ── n2b-74 · Operaciones con límites ── */
type SY = { y: number; checked: boolean };
export function Lm74Operaciones() {
  return (
    <FnLesson<SY>
      id="n2b-74"
      level={LEVEL}
      title="Operaciones con límites y límites sencillos"
      initial={{ y: 0, checked: false }}
      validate={(raw) => ({ y: ci((raw as Partial<SY>)?.y, 0, -1, 9), checked: isBool((raw as Partial<SY>)?.checked) })}
      check={(s) => checkProducto(s.y)}
      theory={[
        {
          eyebrow: "Explicar · reglas",
          title: "Límite de una operación",
          say: "Si lím f = A y lím g = B, finitos, el límite de la suma, la resta, el producto y el cociente (con B ≠ 0) es la misma operación con A y B.",
          doubt: ["¿Y las potencias?", "lím fⁿ = Aⁿ, y lím √f = √A si tiene sentido."],
          text: [<p key="0">lím (f ± g) = A ± B.</p>, <p key="1">lím (f · g) = A · B.</p>, <p key="2">lím (f/g) = A/B, si B ≠ 0.</p>],
          draw: () => (
            <Graph label="Dos funciones" x0={-2} x1={4} y0={-1} y1={9} fns={[{ f: (x) => x + 1 }, { f: (x) => 2 * x + 1, color: C.secant }]}>
              {(plot) => <VLine plot={plot} x={1} color={C.muted} />}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · sustituir",
          title: "Funciones continuas: sustituir",
          say: "En las funciones elementales, en un punto de su dominio, el límite es el valor de la función: basta sustituir.",
          doubt: ["¿(x² − 2x)/(x − 1) en 3?", "(9 − 6)/2 = 3/2 = 1,5."],
          text: [<Formula key="0" tex="\lim_{x\to 3}\dfrac{x^2 - 2x}{x - 1} = \dfrac32" />, <Formula key="1" tex="\lim_{x\to 2}\sqrt{x + 7} = 3" />, <Note key="2" tone="green">Sustituir.</Note>],
          draw: () => (
            <Graph label="Raíz de x + 7" x0={-8} x1={4} y0={-1} y1={5} fns={[{ f: safe((x) => Math.sqrt(x + 7)) }]}>
              {(plot) => <Hole plot={plot} x={2} y={3} color={C.secant} />}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · c/0",
          title: "Dividir entre cero",
          say: "Si lím f = 3 y lím g = 0, el cociente f/g no tiene límite finito: se hace tan grande como se quiera (∞, con el signo que toque).",
          doubt: ["¿Es indeterminado?", "No: c/0 con c ≠ 0 da ∞. Indeterminado es 0/0."],
          text: [<Formula key="0" tex="\dfrac{3}{0} \to \pm\infty" />, <p key="1">Mira el signo a cada lado.</p>, <Note key="2" tone="blue">0/0 sí es indeterminación.</Note>],
          draw: () => <Graph label="3 entre x" y0={-6} y1={6} fns={[{ f: safe((x) => 3 / x) }]} />,
        },
      ]}
      reto={{
        title: "el límite del producto",
        say: "Las dos rectas son f(x) = x + 1 y g(x) = 2x + 1. Sube o baja el punto sobre x = 1 hasta la altura de lím x→1 (f · g).",
        hint: "Mira a qué valor se acerca cada recta en x = 1.",
        lead: (
          <>
            Con f y g dibujadas, coloca el punto a la altura de <strong>lím x→1 (f · g)</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Graph label="Reto: límite de un producto" x0={-2} x1={4} y0={-1} y1={9} fns={[{ f: (x) => x + 1 }, { f: (x) => 2 * x + 1, color: C.secant }]}>
            {(plot) => (
              <>
                <VLine plot={plot} x={1} color={C.muted} />
                <T x={plot.x(-1.6)} y={plot.y(7.5)} size={13} bold color={C.curve}>
                  f
                </T>
                <T x={plot.x(-1.6)} y={plot.y(6.5)} size={13} bold color={C.secant}>
                  g
                </T>
                <VHandle plot={plot} x={1} y={s.y} label="Límite del producto" color={ink} lo={-1} hi={9} onChange={(y) => set((q) => ({ ...q, y }))} />
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

/* ── n2b-75 · Límites infinitos en un punto ── */
type SCN = { c: number; n: number; checked: boolean };
export function Lm75Infinitos() {
  return (
    <FnLesson<SCN>
      id="n2b-75"
      level={LEVEL}
      title="Límites infinitos en un punto y asíntotas verticales"
      initial={{ c: -2, n: 1, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<SCN>;
        return { c: ci(r.c, -2, -3, 3), n: ci(r.n, 1, 1, 2), checked: isBool(r.checked) };
      }}
      check={(s) => checkInfinitoDosLados(s.c, s.n)}
      theory={[
        {
          eyebrow: "Explicar · infinito",
          title: "Cuando la función crece sin cota",
          say: "lím x→a f(x) = +∞ si f(x) supera cualquier número al acercarse x a a. Pasa típicamente con c/0, c ≠ 0.",
          doubt: ["¿Qué signo tiene?", "El de c entre el signo del denominador a cada lado."],
          text: [<Formula key="0" tex="\lim_{x\to 2^-}\dfrac{1}{x - 2} = -\infty" />, <Formula key="1" tex="\lim_{x\to 2^+}\dfrac{1}{x - 2} = +\infty" />, <Note key="2" tone="blue">Signo distinto a cada lado.</Note>],
          draw: () => (
            <Graph label="1 entre x − 2" x0={-2} x1={6} y0={-6} y1={6} fns={[{ f: safe((x) => 1 / (x - 2)) }]}>
              {(plot) => <VLine plot={plot} x={2} color={C.secant} />}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · asíntota",
          title: "Asíntota vertical",
          say: "Si algún límite lateral en a es ±∞, la recta x = a es una asíntota vertical. Se buscan donde se anula el denominador y no el numerador.",
          doubt: ["¿(x + 1)/(x − 4)?", "x = 4 anula el denominador y no el numerador: asíntota x = 4."],
          text: [<Formula key="0" tex="f(x) = \dfrac{x + 1}{x - 4}" />, <p key="1">Denominador 0 en x = 4.</p>, <p key="2">Asíntota: x = 4.</p>],
          draw: () => (
            <Graph label="(x + 1)/(x − 4)" x0={-2} x1={10} y0={-6} y1={8} fns={[{ f: safe((x) => (x + 1) / (x - 4)) }]}>
              {(plot) => <VLine plot={plot} x={4} color={C.secant} />}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · potencia par",
          title: "Potencia par en el denominador",
          say: "Con (x − a)² abajo, el denominador es positivo a los dos lados: los dos laterales tienen el mismo signo.",
          doubt: ["¿1/(x − 3)²?", "+∞ por los dos lados."],
          text: [<Formula key="0" tex="\lim_{x\to 3}\dfrac{1}{(x - 3)^2} = +\infty" />, <p key="1">Mismo signo a los dos lados.</p>, <Note key="2" tone="green">Exponente par.</Note>],
          draw: () => (
            <Graph label="1 entre (x − 3)²" x0={-1} x1={7} y0={-2} y1={8} fns={[{ f: safe((x) => 1 / (x - 3) ** 2) }]}>
              {(plot) => <VLine plot={plot} x={3} color={C.secant} />}
            </Graph>
          ),
        },
      ]}
      reto={{
        title: "+∞ por los dos lados",
        say: "f(x) = c/(x − 3)ⁿ. Ajusta c y el exponente n hasta que f → +∞ tanto por la izquierda como por la derecha de x = 3.",
        hint: "Piensa en el signo del denominador a cada lado y en el signo de c.",
        lead: (
          <>
            f(x) = <strong>c</strong>/(x − 3)<sup>n</sup>. Ajusta c y n hasta que f → <strong>+∞</strong> por los dos lados de x = 3.
          </>
        ),
        draw: (s, set, ink) => (
          <Graph label="Reto: asíntota vertical" x0={-1} x1={7} y0={-6} y1={6} fns={[{ f: safe((x) => s.c / (x - 3) ** s.n), color: ink }]}>
            {(plot) => (
              <>
                <VLine plot={plot} x={3} color={C.muted} />
                <Slider x0={plot.x(4.4)} w={plot.x(6.8) - plot.x(4.4)} y={plot.y(5.2)} min={-3} max={3} value={s.c} label="Numerador c" color={ink} text={`c = ${es(s.c)}`} onChange={(c) => set((q) => ({ ...q, c }))} />
                <Slider x0={plot.x(4.4)} w={plot.x(6.8) - plot.x(4.4)} y={plot.y(4)} min={1} max={2} value={s.n} label="Exponente n" color={ink} text={`n = ${es(s.n)}`} onChange={(n) => set((q) => ({ ...q, n }))} />
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

/* ── n2b-76 · Límites en el infinito ── */
type SPA = { p: number; a: number; checked: boolean };
export function Lm76Infinito() {
  return (
    <FnLesson<SPA>
      id="n2b-76"
      level={LEVEL}
      title="Límites en el infinito y asíntotas horizontales"
      initial={{ p: 1, a: 2, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<SPA>;
        return { p: ci(r.p, 1, 1, 3), a: ci(r.a, 2, -3, 3), checked: isBool(r.checked) };
      }}
      check={(s) => checkAsintotaH(s.p, s.a)}
      theory={[
        {
          eyebrow: "Explicar · grados",
          title: "Comparar grados",
          say: "En un cociente de polinomios, cuando x → ±∞ manda el término de mayor grado de arriba y de abajo.",
          doubt: ["¿Por qué?", "Los demás términos son despreciables frente al de mayor grado."],
          text: [<p key="0">p &lt; q: límite 0.</p>, <p key="1">p = q: cociente de coeficientes principales.</p>, <p key="2">p &gt; q: ±∞.</p>],
          draw: (beat) => (
            <Graph label="Comparar grados" x0={-10} x1={10} y0={-5} y1={5} fns={[{ f: safe((x) => [(x + 1) / (x * x + 1), (5 * x * x * x - 2) / (2 * x * x * x + 1), (x * x * x) / (x * x + 1)][beat]!) }]} />
          ),
        },
        {
          eyebrow: "Explicar · ejemplos",
          title: "Tres casos",
          say: "(5x³ − 2)/(2x³ + 1) → 5/2. (x² + 1)/x³ → 0. x³/(x² + 1) → +∞ cuando x → +∞.",
          doubt: ["¿Y en −∞?", "Mismo razonamiento, cuidando el signo de las potencias impares."],
          text: [<Formula key="0" tex="\dfrac{5x^3 - 2}{2x^3 + 1} \to \dfrac52" />, <Formula key="1" tex="\dfrac{x^2 + 1}{x^3} \to 0" />, <Formula key="2" tex="\dfrac{x^3}{x^2 + 1} \to +\infty" />],
          draw: () => (
            <Graph label="Asíntota horizontal 5/2" x0={-10} x1={10} y0={-3} y1={6} fns={[{ f: safe((x) => (5 * x ** 3 - 2) / (2 * x ** 3 + 1)) }]}>
              {(plot) => <HLine plot={plot} y={2.5} color={C.secant} />}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · asíntota",
          title: "Asíntotas horizontales",
          say: "Si lím x→±∞ f(x) = L finito, la recta y = L es asíntota horizontal: la gráfica se pega a ella en los extremos.",
          doubt: ["¿Puede cortarla?", "Sí, en la parte central; lo que importa es lo que pasa lejos."],
          text: [<Formula key="0" tex="\lim_{x\to\pm\infty} f(x) = L" />, <p key="1">Asíntota: y = L.</p>, <Note key="2" tone="blue">Se mira en los extremos.</Note>],
          draw: () => (
            <Graph label="Asíntota y = 1" x0={-10} x1={10} y0={-3} y1={4} fns={[{ f: safe((x) => (x ** 3 + 1) / (x ** 3 - 1)) }]}>
              {(plot) => <HLine plot={plot} y={1} color={C.secant} />}
            </Graph>
          ),
        },
      ]}
      reto={{
        title: "asíntota y = −2",
        say: "f(x) = (a·xᵖ + 1)/(x² + 1). Ajusta el grado p y el coeficiente a hasta que y = −2 sea asíntota horizontal.",
        hint: "Para un límite finito y no nulo, los grados tienen que coincidir.",
        lead: (
          <>
            f(x) = (<strong>a</strong>·x<sup>p</sup> + 1)/(x² + 1). Ajusta p y a hasta que la línea <strong>y = −2</strong> sea asíntota horizontal.
          </>
        ),
        draw: (s, set, ink) => (
          <Graph label="Reto: asíntota horizontal" x0={-10} x1={10} y0={-5} y1={5} fns={[{ f: safe((x) => (s.a * x ** s.p + 1) / (x * x + 1)), color: ink }]}>
            {(plot) => (
              <>
                <HLine plot={plot} y={-2} color={C.muted} />
                <Slider x0={110} w={110} y={26} min={1} max={3} value={s.p} label="Grado p" color={ink} text={`p = ${es(s.p)}`} onChange={(p) => set((q) => ({ ...q, p }))} />
                <Slider x0={110} w={110} y={60} min={-3} max={3} value={s.a} label="Coeficiente a" color={ink} text={`a = ${es(s.a)}`} onChange={(a) => set((q) => ({ ...q, a }))} />
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

/* ── n2b-77 · Indeterminación 0/0 ── */
type SP = { x: number; y: number; checked: boolean };
export function Lm77CeroCero() {
  return (
    <FnLesson<SP>
      id="n2b-77"
      level={LEVEL}
      title="Indeterminación 0/0"
      initial={{ x: -2, y: 0, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<SP>;
        return { x: ci(r.x, -2, -4, 4), y: ci(r.y, 0, -3, 6), checked: isBool(r.checked) };
      }}
      check={(s) => checkHueco2(s.x, s.y)}
      theory={[
        {
          eyebrow: "Explicar · factorizar",
          title: "Simplificar el factor que se anula",
          say: "Si al sustituir queda 0/0, numerador y denominador tienen el factor (x − a). Se factoriza, se simplifica y se vuelve a sustituir.",
          doubt: ["¿Por qué se puede simplificar?", "Porque en el límite x ≠ a: el factor no es 0."],
          text: [<Formula key="0" tex="\lim_{x\to 3}\dfrac{x^2 - 9}{x - 3}" />, <Formula key="1" tex="= \lim_{x\to 3}(x + 3)" />, <p key="2">= 6.</p>],
          draw: () => (
            <Graph label="Hueco en x = 3" x0={-2} x1={6} y0={-1} y1={9} fns={[{ f: (x) => (Math.abs(x - 3) < 0.03 ? NaN : x + 3) }]}>
              {(plot) => <Hole plot={plot} x={3} y={6} />}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · trinomio",
          title: "Con dos trinomios",
          say: "(x² − 3x + 2)/(x² − 1) en x = 1: los dos se anulan. Se factorizan con sus raíces.",
          doubt: ["¿Factorizaciones?", "(x − 1)(x − 2) arriba y (x − 1)(x + 1) abajo."],
          text: [<Formula key="0" tex="\dfrac{(x - 1)(x - 2)}{(x - 1)(x + 1)}" />, <Formula key="1" tex="\to \dfrac{-1}{2}" />, <p key="2">= −0,5.</p>],
          draw: () => (
            <Graph label="Hueco en x = 1" x0={-0.5} x1={5} y0={-2} y1={2} fns={[{ f: safe((x) => (Math.abs(x - 1) < 0.03 ? NaN : (x - 2) / (x + 1))) }]}>
              {(plot) => <Hole plot={plot} x={1} y={-0.5} />}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · conjugado",
          title: "Con raíces: el conjugado",
          say: "Si hay una raíz, se multiplica arriba y abajo por el conjugado y se usa (a − b)(a + b) = a² − b².",
          doubt: ["¿(√(x + 1) − 2)/(x − 3)?", "Queda 1/(√(x + 1) + 2) → 1/4."],
          text: [<Formula key="0" tex="\dfrac{\sqrt{x + 1} - 2}{x - 3}\cdot\dfrac{\sqrt{x + 1} + 2}{\sqrt{x + 1} + 2}" />, <Formula key="1" tex="= \dfrac{1}{\sqrt{x + 1} + 2}" />, <p key="2">→ 1/4 = 0,25.</p>],
          draw: () => (
            <Graph label="Hueco en x = 3" x0={-1} x1={8} y0={-0.2} y1={0.8} fns={[{ f: safe((x) => (Math.abs(x - 3) < 0.03 ? NaN : 1 / (Math.sqrt(x + 1) + 2))) }]}>
              {(plot) => <Hole plot={plot} x={3} y={0.25} />}
            </Graph>
          ),
        },
      ]}
      reto={{
        title: "dónde está el hueco",
        say: "f(x) = (x² − x − 2)/(x − 2). Su gráfica es una recta con un único punto vacío. Lleva el hueco al punto donde f no existe, a la altura de su límite.",
        hint: "¿Dónde se anula el denominador? Luego factoriza el numerador.",
        lead: (
          <>
            f(x) = (x² − x − 2)/(x − 2). Lleva el <strong>hueco</strong> al punto donde f no existe, a la altura del <strong>límite</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Graph label="Reto: indeterminación 0/0" y0={-3} y1={6} fns={[{ f: (x) => x + 1 }]}>
            {(plot) => (
              <>
                <Hole plot={plot} x={s.x} y={s.y} color={ink} />
                <GridHandle2 plot={plot} p={[s.x, s.y]} label="Hueco" color={ink} box={[-4, 4, -3, 6]} onChange={([x, y]) => set((q) => ({ ...q, x, y }))} />
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

/* ── n2b-78 · Indeterminaciones ∞/∞ y ∞ − ∞ ── */
type SB = { b: number; checked: boolean };
export function Lm78InfInf() {
  return (
    <FnLesson<SB>
      id="n2b-78"
      level={LEVEL}
      title="Indeterminaciones ∞/∞ y ∞ − ∞"
      initial={{ b: -2, checked: false }}
      validate={(raw) => ({ b: ci((raw as Partial<SB>)?.b, -2, -4, 6), checked: isBool((raw as Partial<SB>)?.checked) })}
      check={(s) => checkConjugado(s.b)}
      theory={[
        {
          eyebrow: "Explicar · ∞/∞",
          title: "Dividir por la mayor potencia",
          say: "Con ∞/∞ se divide arriba y abajo entre la mayor potencia de x: los términos 1/xᵏ tienden a 0.",
          doubt: ["¿Con una raíz?", "√(4x² + 1)/x = √(4 + 1/x²) → 2, para x → +∞."],
          text: [<Formula key="0" tex="\dfrac{\sqrt{4x^2 + 1}}{x} = \sqrt{4 + \dfrac{1}{x^2}}" />, <p key="1">→ √4 = 2.</p>, <Note key="2" tone="blue">Los 1/x² se van a 0.</Note>],
          draw: () => (
            <Graph label="√(4x² + 1)/x" x0={0} x1={10} y0={-1} y1={5} fns={[{ f: safe((x) => Math.sqrt(4 * x * x + 1) / x) }]}>
              {(plot) => <HLine plot={plot} y={2} color={C.secant} />}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · ∞ − ∞",
          title: "Con raíces: el conjugado",
          say: "√(x² + x) − x da ∞ − ∞. Se multiplica y divide por el conjugado √(x² + x) + x.",
          doubt: ["¿Qué queda?", "x / (√(x² + x) + x) → 1/2."],
          text: [<Formula key="0" tex="\sqrt{x^2 + x} - x = \dfrac{x}{\sqrt{x^2 + x} + x}" />, <p key="1">Dividiendo entre x: 1/(√(1 + 1/x) + 1).</p>, <p key="2">→ 1/2 = 0,5.</p>],
          draw: () => (
            <Graph label="√(x² + x) − x" x0={0} x1={10} y0={-1} y1={2} fns={[{ f: safe((x) => Math.sqrt(x * x + x) - x) }]}>
              {(plot) => <HLine plot={plot} y={0.5} color={C.secant} />}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · fracciones",
          title: "Restar fracciones",
          say: "Si ∞ − ∞ viene de dos fracciones, se restan con denominador común y suele quedar un 0/0.",
          doubt: ["¿1/(x − 1) − 2/(x² − 1) en 1?", "Queda (x − 1)/(x² − 1) = 1/(x + 1) → 1/2."],
          text: [<Formula key="0" tex="\dfrac{1}{x - 1} - \dfrac{2}{x^2 - 1} = \dfrac{x - 1}{x^2 - 1}" />, <Formula key="1" tex="= \dfrac{1}{x + 1}" />, <p key="2">→ 1/2.</p>],
          draw: () => (
            <Graph label="1/(x + 1) con hueco en 1" x0={-0.5} x1={5} y0={-0.2} y1={1.2} fns={[{ f: safe((x) => (Math.abs(x - 1) < 0.03 ? NaN : 1 / (x + 1))) }]}>
              {(plot) => <Hole plot={plot} x={1} y={0.5} />}
            </Graph>
          ),
        },
      ]}
      reto={{
        title: "que tienda a 2",
        say: "f(x) = √(x² + bx) − x, para x → +∞. Ajusta b hasta que la curva tienda a la línea y = 2.",
        hint: "Con el conjugado: bx/(√(x² + bx) + x).",
        lead: (
          <>
            f(x) = √(x² + <strong>b</strong>x) − x. Ajusta <strong>b</strong> hasta que la curva tienda a <strong>y = 2</strong> cuando x → +∞.
          </>
        ),
        draw: (s, set, ink) => (
          <Graph label="Reto: indeterminación ∞ − ∞" x0={0} x1={10} y0={-3} y1={5} fns={[{ f: safe((x) => Math.sqrt(x * x + s.b * x) - x), color: ink }]}>
            {(plot) => (
              <>
                <HLine plot={plot} y={2} color={C.muted} />
                <Slider x0={plot.x(4.5)} w={plot.x(9.5) - plot.x(4.5)} y={plot.y(4.3)} min={-4} max={6} value={s.b} label="Coeficiente b" color={ink} text={`b = ${es(s.b)}`} onChange={(b) => set((q) => ({ ...q, b }))} />
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

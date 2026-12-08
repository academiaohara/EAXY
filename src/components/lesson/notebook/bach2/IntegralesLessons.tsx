"use client";

import { Formula, Note } from "../primitives";
import { C } from "../kit";
import { FnLesson, Graph, safe } from "../bach1/FuncionesLessons";
import { VHandle } from "../bach1/FuncionesLessons2";
import { ci } from "../bach1/LimitesLessons";
import { T } from "../bach1/ProbabilidadLessons";
import { LEVEL, Slider } from "./MatricesLessons";
import { K102, K102_TXT, checkCadena, checkCambio, checkCondicion, checkLogaritmo, checkPrimitiva, checkTrig, es, mono } from "./int2b";

const isBool = (v: unknown) => v === true;
const Dot = ({ x, y, color }: { x: number; y: number; color: string }) => <circle cx={x} cy={y} r={5} fill={color} pointerEvents="none" />;
/** Leyenda de dos curvas: f (objetivo, discontinua) y F′ (la del alumno). */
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

/* ── n2b-97 · Primitiva e integral indefinida ── */
type SAN = { a: number; n: number; checked: boolean };
export function In97Primitiva() {
  return (
    <FnLesson<SAN>
      id="n2b-97"
      level={LEVEL}
      title="Primitiva e integral indefinida"
      initial={{ a: 1, n: 1, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<SAN>;
        return { a: ci(r.a, 1, 1, 4), n: ci(r.n, 1, 1, 4), checked: isBool(r.checked) };
      }}
      check={(s) => checkPrimitiva(s.a, s.n)}
      theory={[
        {
          eyebrow: "Explicar · primitiva",
          title: "La derivada al revés",
          say: "Una primitiva de f es una función F con F′ = f. Integrar es deshacer la derivada.",
          doubt: ["¿Una primitiva de 2x?", "x², porque (x²)′ = 2x."],
          text: [<Formula key="0" tex="F'(x) = f(x)" />, <p key="1">f(x) = 2x.</p>, <p key="2">F(x) = x².</p>],
          draw: () => <Graph label="2x y x²" x0={-3} x1={3} y0={-4} y1={6} fns={[{ f: (x) => 2 * x, color: C.secant }, { f: (x) => x * x }]} />,
        },
        {
          eyebrow: "Explicar · familia",
          title: "Infinitas primitivas",
          say: "Si F es primitiva de f, también lo es F + C para cualquier constante C: la derivada de una constante es 0. Son la misma curva trasladada en vertical.",
          doubt: ["¿Cuál es la buena?", "Todas: hace falta un dato más para elegir una."],
          text: [<Formula key="0" tex="\int f(x)\,dx = F(x) + C" />, <p key="1">Integral indefinida: todas las primitivas.</p>, <Note key="2" tone="blue">Curvas paralelas en vertical.</Note>],
          draw: () => <Graph label="Familia x² + C" x0={-3} x1={3} y0={-4} y1={6} fns={[-2, 0, 2].map((c) => ({ f: (x: number) => x * x + c }))} />,
        },
        {
          eyebrow: "Explicar · comprobar",
          title: "Comprobar una primitiva",
          say: "Para saber si F es primitiva de f basta con derivar F y ver si sale f. El dx indica la variable de integración.",
          doubt: ["¿x³/3 es primitiva de x²?", "(x³/3)′ = 3x²/3 = x². Sí."],
          text: [<Formula key="0" tex="\left(\tfrac{x^3}{3}\right)' = x^2" />, <p key="1">Sí es primitiva.</p>, <Note key="2" tone="green">Derivar para comprobar.</Note>],
          draw: () => <Graph label="x² y x³/3" x0={-3} x1={3} y0={-4} y1={6} fns={[{ f: (x) => x * x, color: C.secant }, { f: (x) => x ** 3 / 3 }]} />,
        },
      ]}
      reto={{
        title: "una primitiva de 6x²",
        say: "La curva discontinua es f(x) = 6x². Ajusta a y n en F(x) = a·xⁿ: se dibuja F′. Cuando F′ coincida con f, F será una primitiva.",
        hint: "Derivando a·xⁿ sale a·n·xⁿ⁻¹.",
        lead: (
          <>
            F(x) = <strong>a</strong>·x<sup>n</sup>. Ajusta a y n hasta que <strong>F′</strong> coincida con f(x) = 6x².
          </>
        ),
        draw: (s, set, ink) => (
          <Graph label="Reto: primitiva" x0={-2.5} x1={2.5} y0={-6} y1={11} fns={[{ f: safe((x) => 6 * x * x), color: C.muted, dashed: true }, { f: safe((x) => s.a * s.n * x ** (s.n - 1)), color: ink }]}>
            {(plot) => (
              <>
                <Legend x={plot.x(-2.3)} y={plot.y(-2.6)} ink={ink} f="f(x) = 6x²" d={`F′(x) = ${mono(s.a * s.n, s.n - 1)}`} />
                <Slider x0={plot.x(0.7)} w={plot.x(2.3) - plot.x(0.7)} y={plot.y(-2.5)} min={1} max={4} value={s.a} label="Coeficiente a" color={ink} text={`a = ${es(s.a)}`} onChange={(a) => set((q) => ({ ...q, a }))} />
                <Slider x0={plot.x(0.7)} w={plot.x(2.3) - plot.x(0.7)} y={plot.y(-4.4)} min={1} max={4} value={s.n} label="Exponente n" color={ink} text={`n = ${es(s.n)}`} onChange={(n) => set((q) => ({ ...q, n }))} />
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

/* ── n2b-98 · Propiedades y condición inicial ── */
type SC = { c: number; checked: boolean };
export function In98Condicion() {
  return (
    <FnLesson<SC>
      id="n2b-98"
      level={LEVEL}
      title="Propiedades y condición inicial"
      initial={{ c: 3, checked: false }}
      validate={(raw) => ({ c: ci((raw as Partial<SC>)?.c, 3, -4, 5), checked: isBool((raw as Partial<SC>)?.checked) })}
      check={(s) => checkCondicion(s.c)}
      theory={[
        {
          eyebrow: "Explicar · linealidad",
          title: "Linealidad de la integral",
          say: "La integral de una suma es la suma de integrales, y las constantes salen fuera.",
          doubt: ["¿Y un producto?", "No: la integral de un producto no es el producto de integrales."],
          text: [<Formula key="0" tex="\int (f \pm g) = \int f \pm \int g" />, <Formula key="1" tex="\int k\,f = k\int f" />, <Note key="2" tone="red">Producto: no.</Note>],
          draw: () => <Graph label="Suma de funciones" x0={-3} x1={3} y0={-4} y1={8} fns={[{ f: (x) => x * x, color: C.secant }, { f: (x) => 2 * x, color: C.tangent }, { f: (x) => x * x + 2 * x }]} />,
        },
        {
          eyebrow: "Explicar · condición",
          title: "Fijar la constante",
          say: "Con una condición inicial F(x₀) = y₀ se elige, de todas las primitivas, la que pasa por un punto.",
          doubt: ["¿Coste marginal?", "Se integra y el coste fijo F(0) da la constante."],
          text: [<p key="0">F(x) = x² + C.</p>, <p key="1">F(0) = 1 ⇒ C = 1.</p>, <Note key="2" tone="blue">Un dato, una primitiva.</Note>],
          draw: () => (
            <Graph label="Primitiva por (0, 1)" x0={-3} x1={3} y0={-4} y1={8} fns={[{ f: (x) => x * x + 1 }]}>
              {(plot) => <Dot x={plot.x(0)} y={plot.y(1)} color={C.point} />}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · ejemplo",
          title: "Un ejemplo",
          say: "f(x) = 5x⁴ + 2x. F(x) = x⁵ + x² + C, y con F(0) = 0, C = 0. Entonces F(1) = 2.",
          doubt: ["¿Por qué una condición basta?", "Solo falta una constante: una ecuación la fija."],
          text: [<Formula key="0" tex="F(x) = x^5 + x^2 + C" />, <p key="1">F(0) = 0 ⇒ C = 0.</p>, <p key="2">F(1) = 2.</p>],
          draw: () => <Graph label="x⁵ + x²" x0={-1.5} x1={1.5} y0={-2} y1={4} fns={[{ f: (x) => x ** 5 + x * x }]} />,
        },
      ]}
      reto={{
        title: "la primitiva que pasa por P",
        say: "Las primitivas de f(x) = 2x son x² + C. Sube o baja la curva (cambia C) hasta que pase por P(2, 3).",
        hint: "F(2) = 4 + C.",
        lead: (
          <>
            Primitivas de 2x: x² + <strong>C</strong>. Mueve la curva hasta que pase por <strong>P(2, 3)</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Graph label="Reto: condición inicial" x0={-3.5} x1={3.5} y0={-5} y1={10} fns={[-2, 2].map((d) => ({ f: safe((x: number) => x * x + s.c + d), color: C.muted, dashed: true })).concat([{ f: safe((x: number) => x * x + s.c), color: ink, dashed: false }])}>
            {(plot) => (
              <>
                <Dot x={plot.x(2)} y={plot.y(3)} color={C.point} />
                <T x={plot.x(2) + 14} y={plot.y(3) - 8} size={13} bold color={C.point}>
                  P
                </T>
                <VHandle plot={plot} x={0} y={s.c} label="Constante C" color={ink} lo={-4} hi={5} onChange={(c) => set((q) => ({ ...q, c }))} />
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

/* ── n2b-99 · Inmediatas: potencias y 1/x ── */
export function In99Potencias() {
  return (
    <FnLesson<SC>
      id="n2b-99"
      level={LEVEL}
      title="Integrales inmediatas: constantes, potencias y 1/x"
      initial={{ c: -2, checked: false }}
      validate={(raw) => ({ c: ci((raw as Partial<SC>)?.c, -2, -4, 4), checked: isBool((raw as Partial<SC>)?.checked) })}
      check={(s) => checkLogaritmo(s.c)}
      theory={[
        {
          eyebrow: "Explicar · potencia",
          title: "La regla de la potencia",
          say: "Se suma 1 al exponente y se divide entre el nuevo exponente. Raíces y denominadores se escriben antes como potencias.",
          doubt: ["¿∫ √x dx?", "x^(1/2) → x^(3/2)/(3/2) = (2/3)x^(3/2)."],
          text: [<Formula key="0" tex="\int x^n\,dx = \dfrac{x^{n+1}}{n + 1} + C,\ n \ne -1" />, <p key="1">∫ x⁷ dx = x⁸/8 + C.</p>, <p key="2">∫ x⁻² dx = −1/x + C.</p>],
          draw: () => <Graph label="x² y x³/3" x0={-3} x1={3} y0={-4} y1={6} fns={[{ f: (x) => x * x, color: C.secant }, { f: (x) => x ** 3 / 3 }]} />,
        },
        {
          eyebrow: "Explicar · 1/x",
          title: "El caso n = −1",
          say: "Con n = −1 la regla daría una división entre 0. La primitiva de 1/x es el logaritmo.",
          doubt: ["¿Por qué no x⁰/0?", "No existe: el caso n = −1 es aparte."],
          text: [<Formula key="0" tex="\int \dfrac{1}{x}\,dx = \ln|x| + C" />, <p key="1">No vale la regla de la potencia.</p>, <Note key="2" tone="blue">Sale un logaritmo.</Note>],
          draw: () => <Graph label="1/x" y0={-5} y1={5} fns={[{ f: safe((x) => 1 / x), color: C.secant }]} />,
        },
        {
          eyebrow: "Explicar · valor absoluto",
          title: "¿Por qué |x|?",
          say: "(ln x)′ = 1/x solo vale para x > 0. Para x < 0, (ln(−x))′ = 1/x también. Con ln|x| la primitiva sirve en todo el dominio.",
          doubt: ["¿Dos ramas?", "Sí: una a cada lado del 0, y cada una puede llevar su constante."],
          text: [<p key="0">x &gt; 0: ln x.</p>, <p key="1">x &lt; 0: ln(−x).</p>, <Formula key="2" tex="\ln|x|" />],
          draw: () => <Graph label="ln|x|" y0={-4} y1={3} fns={[{ f: safe((x) => Math.log(Math.abs(x))) }]} />,
        },
      ]}
      reto={{
        title: "la rama izquierda",
        say: "Las primitivas de 1/x son ln|x| + C. Sube o baja la curva hasta que pase por Q(−1, 2), en la rama izquierda.",
        hint: "ln|−1| = ln 1 = 0.",
        lead: (
          <>
            Primitivas de 1/x: ln|x| + <strong>C</strong>. Mueve la curva hasta que pase por <strong>Q(−1, 2)</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Graph label="Reto: primitiva de 1/x" y0={-5} y1={6} fns={[{ f: safe((x) => Math.log(Math.abs(x)) + s.c), color: ink }]}>
            {(plot) => (
              <>
                <Dot x={plot.x(-1)} y={plot.y(2)} color={C.point} />
                <T x={plot.x(-1) - 14} y={plot.y(2) - 10} size={13} bold color={C.point}>
                  Q
                </T>
                <VHandle plot={plot} x={1} y={s.c} label="Constante C" color={ink} lo={-4} hi={4} onChange={(c) => set((q) => ({ ...q, c }))} />
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

/* ── n2b-100 · Exponenciales, trigonométricas e inversas ── */
type SAB = { a: number; b: number; checked: boolean };
export function In100Trig() {
  return (
    <FnLesson<SAB>
      id="n2b-100"
      level={LEVEL}
      title="Exponenciales, trigonométricas e inversas"
      initial={{ a: 1, b: 1, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<SAB>;
        return { a: ci(r.a, 1, -3, 3), b: ci(r.b, 1, -3, 3), checked: isBool(r.checked) };
      }}
      check={(s) => checkTrig(s.a, s.b)}
      theory={[
        {
          eyebrow: "Explicar · tabla",
          title: "Tabla de inmediatas",
          say: "Todas salen de invertir una derivada conocida: es la tabla de derivadas leída al revés.",
          doubt: ["¿∫ aˣ dx?", "aˣ / ln a + C."],
          text: [<Formula key="0" tex="\int e^x\,dx = e^x + C" />, <Formula key="1" tex="\int \cos x\,dx = \operatorname{sen} x + C" />, <Formula key="2" tex="\int \operatorname{sen} x\,dx = -\cos x + C" />],
          draw: () => <Graph label="cos x y sen x" x0={-1} x1={7} y0={-2} y1={2} fns={[{ f: Math.cos, color: C.secant }, { f: Math.sin }]} />,
        },
        {
          eyebrow: "Explicar · más",
          title: "Tangente y arcotangente",
          say: "1/cos² x = 1 + tg² x es la derivada de tg x; 1/(1 + x²) es la de arctg x.",
          doubt: ["¿Y 1/√(1 − x²)?", "Es la derivada de arcsen x."],
          text: [<Formula key="0" tex="\int \dfrac{dx}{\cos^2 x} = \operatorname{tg} x + C" />, <Formula key="1" tex="\int \dfrac{dx}{1 + x^2} = \operatorname{arctg} x + C" />, <Note key="2" tone="blue">Derivadas al revés.</Note>],
          draw: () => <Graph label="1/(1 + x²) y arctg x" y0={-2} y1={2} fns={[{ f: (x) => 1 / (1 + x * x), color: C.secant }, { f: Math.atan }]} />,
        },
        {
          eyebrow: "Explicar · combinar",
          title: "Combinaciones",
          say: "Con la linealidad, cada término se integra por separado.",
          doubt: ["¿∫ (3eˣ − 2 sen x) dx?", "3eˣ + 2 cos x + C."],
          text: [<Formula key="0" tex="\int (3e^x - 2\operatorname{sen} x)\,dx" />, <Formula key="1" tex="= 3e^x + 2\cos x + C" />, <Note key="2" tone="green">Término a término.</Note>],
          draw: () => <Graph label="3eˣ + 2 cos x" x0={-4} x1={2} y0={-3} y1={10} fns={[{ f: safe((x) => 3 * Math.exp(x) + 2 * Math.cos(x)) }]} />,
        },
      ]}
      reto={{
        title: "primitiva trigonométrica",
        say: "La curva discontinua es f(x) = 2 cos x + sen x. Ajusta A y B en F(x) = A·sen x + B·cos x hasta que F′ coincida con f.",
        hint: "(sen x)′ = cos x y (cos x)′ = −sen x.",
        lead: (
          <>
            F(x) = <strong>A</strong>·sen x + <strong>B</strong>·cos x. Ajusta A y B hasta que <strong>F′</strong> coincida con f = 2 cos x + sen x.
          </>
        ),
        draw: (s, set, ink) => (
          <Graph label="Reto: primitiva trigonométrica" x0={0} x1={7} y0={-5} y1={5} fns={[{ f: (x) => 2 * Math.cos(x) + Math.sin(x), color: C.muted, dashed: true }, { f: (x) => s.a * Math.cos(x) - s.b * Math.sin(x), color: ink }]}>
            {(plot) => (
              <>
                <Legend x={plot.x(0.3)} y={plot.y(-3.6)} ink={ink} f="f(x)" d="F′(x)" />
                <Slider x0={plot.x(1.3)} w={plot.x(3.2) - plot.x(1.3)} y={plot.y(4.3)} min={-3} max={3} value={s.a} label="Coeficiente A" color={ink} text={`A = ${es(s.a)}`} onChange={(a) => set((q) => ({ ...q, a }))} />
                <Slider x0={plot.x(4.6)} w={plot.x(6.7) - plot.x(4.6)} y={plot.y(4.3)} min={-3} max={3} value={s.b} label="Coeficiente B" color={ink} text={`B = ${es(s.b)}`} onChange={(b) => set((q) => ({ ...q, b }))} />
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

/* ── n2b-101 · Casi inmediatas (cadena) ── */
type SD = { d: number; checked: boolean };
export function In101Cadena() {
  return (
    <FnLesson<SD>
      id="n2b-101"
      level={LEVEL}
      title="Integrales casi inmediatas"
      initial={{ d: 1, checked: false }}
      validate={(raw) => ({ d: ci((raw as Partial<SD>)?.d, 1, 1, 5), checked: isBool((raw as Partial<SD>)?.checked) })}
      check={(s) => checkCadena(s.d)}
      theory={[
        {
          eyebrow: "Explicar · cadena",
          title: "La regla de la cadena al revés",
          say: "Si en el integrando aparece una función y su derivada, la integral es inmediata.",
          doubt: ["¿∫ 4x(x² + 1)³ dx?", "u = x² + 1 y u′ = 2x: (x² + 1)⁴/2 + C."],
          text: [<Formula key="0" tex="\int u^n u'\,dx = \dfrac{u^{n+1}}{n + 1} + C" />, <Formula key="1" tex="\int \dfrac{u'}{u}\,dx = \ln|u| + C" />, <Formula key="2" tex="\int u'\,e^u\,dx = e^u + C" />],
          draw: () => <Graph label="(x² + 1)⁴/2" x0={-1.5} x1={1.5} y0={-1} y1={10} fns={[{ f: safe((x) => (x * x + 1) ** 4 / 2) }]} />,
        },
        {
          eyebrow: "Explicar · completar",
          title: "Completar la derivada",
          say: "Se puede multiplicar y dividir por un número para completar la derivada, nunca por algo que dependa de x.",
          doubt: ["¿∫ 6x²/(x³ + 1) dx?", "u′ = 3x²: 2 · ∫ 3x²/(x³ + 1) dx = 2 ln|x³ + 1| + C."],
          text: [<p key="0">6x² = 2 · 3x².</p>, <Formula key="1" tex="= 2\ln|x^3 + 1| + C" />, <Note key="2" tone="red">Solo números.</Note>],
          draw: () => <Graph label="2 ln|x³ + 1|" x0={-0.9} x1={3} y0={-4} y1={6} fns={[{ f: safe((x) => 2 * Math.log(Math.abs(x ** 3 + 1))) }]} />,
        },
        {
          eyebrow: "Explicar · lineal",
          title: "Argumento lineal",
          say: "Con ax + b dentro, se integra como si fuera x y se divide entre a.",
          doubt: ["¿∫ e^(5x) dx?", "e^(5x)/5 + C."],
          text: [<Formula key="0" tex="\int \cos(3x)\,dx = \dfrac{\operatorname{sen}(3x)}{3} + C" />, <p key="1">Se divide entre 3.</p>, <Note key="2" tone="green">La derivada de 3x es 3.</Note>],
          draw: () => <Graph label="sen(3x)/3" x0={0} x1={7} y0={-1.5} y1={1.5} fns={[{ f: (x) => Math.sin(3 * x) / 3 }]} />,
        },
      ]}
      reto={{
        title: "dividir entre lo justo",
        say: "La curva discontinua es f(x) = cos(3x). Ajusta d en F(x) = sen(3x)/d hasta que F′ coincida con f.",
        hint: "(sen 3x)′ = 3 cos 3x.",
        lead: (
          <>
            F(x) = sen(3x)/<strong>d</strong>. Ajusta d hasta que <strong>F′</strong> coincida con f(x) = cos(3x).
          </>
        ),
        draw: (s, set, ink) => (
          <Graph label="Reto: integral casi inmediata" x0={0} x1={4} y0={-3.5} y1={4} fns={[{ f: (x) => Math.cos(3 * x), color: C.muted, dashed: true }, { f: (x) => (3 * Math.cos(3 * x)) / s.d, color: ink }]}>
            {(plot) => (
              <>
                <Legend x={plot.x(0.2)} y={plot.y(-2.4)} ink={ink} f="f(x) = cos 3x" d="F′(x)" />
                <Slider x0={plot.x(1.6)} w={plot.x(3.7) - plot.x(1.6)} y={plot.y(3.5)} min={1} max={5} value={s.d} label="Divisor d" color={ink} text={`d = ${es(s.d)}`} onChange={(d) => set((q) => ({ ...q, d }))} />
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

/* ── n2b-102 · Cambio de variable ── */
type SI = { i: number; checked: boolean };
export function In102Cambio() {
  return (
    <FnLesson<SI>
      id="n2b-102"
      level={LEVEL}
      title="Integración por cambio de variable"
      initial={{ i: 4, checked: false }}
      validate={(raw) => ({ i: ci((raw as Partial<SI>)?.i, 4, 0, 5), checked: isBool((raw as Partial<SI>)?.checked) })}
      check={(s) => checkCambio(s.i)}
      theory={[
        {
          eyebrow: "Explicar · sustituir",
          title: "Sustituir para simplificar",
          say: "Se llama u a una parte del integrando, se calcula du y se reescribe todo en u. Al final se deshace el cambio.",
          doubt: ["¿Qué parte elijo?", "Una cuya derivada aparezca (casi) en el resto."],
          text: [<p key="0">1. u = g(x), du = g′(x) dx.</p>, <p key="1">2. Integrar en u.</p>, <p key="2">3. Volver a x.</p>],
          draw: () => <Graph label="x e^(x²)" x0={-1.5} x1={1.5} y0={-5} y1={5} fns={[{ f: safe((x) => x * Math.exp(x * x)) }]} />,
        },
        {
          eyebrow: "Explicar · ejemplo",
          title: "Un ejemplo completo",
          say: "∫ x√(x + 1) dx con u = x + 1: x = u − 1 y dx = du. Queda ∫ (u − 1)√u du.",
          doubt: ["¿Resultado?", "(2/5)(x + 1)^(5/2) − (2/3)(x + 1)^(3/2) + C."],
          text: [<p key="0">u = x + 1, du = dx.</p>, <Formula key="1" tex="\int (u^{3/2} - u^{1/2})\,du" />, <Formula key="2" tex="= \tfrac25 u^{5/2} - \tfrac23 u^{3/2} + C" />],
          draw: () => <Graph label="Primitiva de x√(x + 1)" x0={-1} x1={3} y0={-1} y1={8} fns={[{ f: safe((x) => 0.4 * (x + 1) ** 2.5 - (2 / 3) * (x + 1) ** 1.5) }]} />,
        },
        {
          eyebrow: "Explicar · diferencial",
          title: "La diferencial",
          say: "Si u = 3x² + 1, du = 6x dx. Si en el integrando hay x dx, se sustituye por du/6.",
          doubt: ["¿∫ e^√x / √x dx?", "u = √x, du = dx/(2√x): 2e^√x + C."],
          text: [<p key="0">u = 3x² + 1.</p>, <p key="1">du = 6x dx.</p>, <p key="2">x dx = du/6.</p>],
          draw: () => <Graph label="2e^√x" x0={0} x1={4} y0={0} y1={16} fns={[{ f: safe((x) => 2 * Math.exp(Math.sqrt(x))) }]} />,
        },
      ]}
      reto={{
        title: "el factor del cambio",
        say: "La curva discontinua es f(x) = x·e^(x²). Ajusta k en F(x) = k·e^(x²) hasta que F′ coincida con f.",
        hint: "Con u = x², du = 2x dx.",
        lead: (
          <>
            F(x) = <strong>k</strong>·e<sup>x²</sup>. Ajusta k hasta que <strong>F′</strong> coincida con f(x) = x·e<sup>x²</sup>.
          </>
        ),
        draw: (s, set, ink) => (
          <Graph label="Reto: cambio de variable" x0={-1.6} x1={1.6} y0={-10} y1={10} fns={[{ f: safe((x) => x * Math.exp(x * x)), color: C.muted, dashed: true }, { f: safe((x) => 2 * K102[s.i]! * x * Math.exp(x * x)), color: ink }]}>
            {(plot) => (
              <>
                <Legend x={plot.x(0.25)} y={plot.y(-5.5)} ink={ink} f="f(x) = x·e^(x²)" d="F′(x)" />
                <Slider x0={plot.x(-1.1)} w={plot.x(-0.2) - plot.x(-1.1)} y={plot.y(8.5)} min={0} max={5} value={s.i} label="Factor k" color={ink} text={`k = ${K102_TXT[s.i]}`} onChange={(i) => set((q) => ({ ...q, i }))} />
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

"use client";

import { Formula, Note } from "../primitives";
import { C } from "../kit";
import { Tap } from "../eso4a/probabilidad-dibujo";
import { FnLesson, Graph, safe } from "../bach1/FuncionesLessons";
import { VHandle } from "../bach1/FuncionesLessons2";
import { HHandle, HLine, Hole, VLine, ci } from "../bach1/LimitesLessons";
import { T } from "../bach1/ProbabilidadLessons";
import { LEVEL, Slider } from "./MatricesLessons";
import { GROWTH, checkBolzano, checkDefinir, checkOrden, checkParametroK, checkSalto, checkUnoInf, es, f83 } from "./lim2b";

const isBool = (v: unknown) => v === true;
const Dot = ({ x, y, color }: { x: number; y: number; color: string }) => <circle cx={x} cy={y} r={5} fill={color} pointerEvents="none" />;

/* ── n2b-79 · Indeterminación 1^∞ ── */
type SA = { a: number; checked: boolean };
export function Lm79UnoInf() {
  return (
    <FnLesson<SA>
      id="n2b-79"
      level={LEVEL}
      title="Indeterminación 1^∞ y el número e"
      initial={{ a: -1, checked: false }}
      validate={(raw) => ({ a: ci((raw as Partial<SA>)?.a, -1, -2, 3), checked: isBool((raw as Partial<SA>)?.checked) })}
      check={(s) => checkUnoInf(s.a)}
      theory={[
        {
          eyebrow: "Explicar · el número e",
          title: "El número e como límite",
          say: "(1 + 1/n)ⁿ es de la forma 1^∞, pero no tiende a 1: tiende al número e ≈ 2,71828.",
          doubt: ["¿Por qué no da 1?", "La base se acerca a 1, pero el exponente crece a la vez: ninguno de los dos gana."],
          text: [<Formula key="0" tex="e = \lim_{n\to\infty}\left(1 + \dfrac1n\right)^n" />, <p key="1">≈ 2,71828.</p>, <Note key="2" tone="blue">1^∞ es indeterminado.</Note>],
          draw: () => (
            <Graph label="(1 + 1/x)ˣ" x0={0} x1={20} y0={0} y1={4} fns={[{ f: safe((x) => (1 + 1 / x) ** x) }]}>
              {(plot) => <HLine plot={plot} y={Math.E} color={C.secant} />}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · fórmula",
          title: "El caso general",
          say: "Si f → 1 y g → ∞, el límite de fᵍ es e elevado al límite de g · (f − 1).",
          doubt: ["¿(1 + 3/x)^(2x)?", "g · (f − 1) = 2x · 3/x = 6: e⁶."],
          text: [<Formula key="0" tex="\lim f^{\,g} = e^{\lim g\,(f - 1)}" />, <p key="1">(1 + 3/x)^(2x):</p>, <p key="2">2x · 3/x = 6 → e⁶.</p>],
          draw: () => (
            <Graph label="(1 + 1/x)^(2x)" x0={0} x1={20} y0={0} y1={9} fns={[{ f: safe((x) => (1 + 1 / x) ** (2 * x)) }]}>
              {(plot) => <HLine plot={plot} y={Math.E ** 2} color={C.secant} />}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · cociente",
          title: "Con un cociente",
          say: "((x + 1)/(x − 1))ˣ: la base tiende a 1. Se calcula x · ((x + 1)/(x − 1) − 1) = 2x/(x − 1) → 2.",
          doubt: ["¿Y con x²?", "((x² + 1)/(x² − 1))^(x²): x² · 2/(x² − 1) → 2, también e²."],
          text: [<Formula key="0" tex="x\left(\dfrac{x + 1}{x - 1} - 1\right) = \dfrac{2x}{x - 1}" />, <p key="1">→ 2.</p>, <p key="2">El límite es e².</p>],
          draw: () => (
            <Graph label="((x + 1)/(x − 1))ˣ" x0={1} x1={20} y0={0} y1={12} fns={[{ f: safe((x) => ((x + 1) / (x - 1)) ** x) }]}>
              {(plot) => <HLine plot={plot} y={Math.E ** 2} color={C.secant} />}
            </Graph>
          ),
        },
      ]}
      reto={{
        title: "que tienda a e²",
        say: "f(x) = (1 + a/x)^(2x). Ajusta a hasta que la curva tienda a la línea y = e² cuando x → +∞.",
        hint: "El exponente límite es 2x · (a/x).",
        lead: (
          <>
            f(x) = (1 + <strong>a</strong>/x)<sup>2x</sup>. Ajusta <strong>a</strong> hasta que la curva tienda a <strong>e²</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Graph label="Reto: indeterminación 1^∞" x0={0} x1={20} y0={0} y1={12} fns={[{ f: safe((x) => (1 + s.a / x) ** (2 * x)), color: ink }]}>
            {(plot) => (
              <>
                <HLine plot={plot} y={Math.E ** 2} color={C.muted} />
                <T x={plot.x(19)} y={plot.y(Math.E ** 2) - 8} size={13} bold color={C.muted}>
                  e²
                </T>
                <Slider x0={plot.x(9)} w={plot.x(18.5) - plot.x(9)} y={plot.y(11)} min={-2} max={3} value={s.a} label="Coeficiente a" color={ink} text={`a = ${es(s.a)}`} onChange={(a) => set((q) => ({ ...q, a }))} />
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

/* ── n2b-80 · Otras indeterminaciones y órdenes de infinito ── */
type SO = { picks: number[]; checked: boolean };
const GCOL = [C.tangent, C.secant, C.point];
/** Como `safe`, pero deja valores hasta 80 (el reto llega a y = 60). */
const big = (f: (x: number) => number) => (x: number) => {
  const v = f(x);
  return Number.isFinite(v) && Math.abs(v) < 80 ? v : NaN;
};
const GF = [(x: number) => Math.log(x), (x: number) => x ** 3, (x: number) => 2 ** x];
export function Lm80Otras() {
  return (
    <FnLesson<SO>
      id="n2b-80"
      level={LEVEL}
      title="Otras indeterminaciones: 0 · ∞ y potencias"
      initial={{ picks: [], checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<SO>;
        const picks = Array.isArray(r.picks) ? r.picks.filter((v): v is number => Number.isInteger(v) && v >= 0 && v <= 2) : [];
        return { picks: [...new Set(picks)].slice(0, 3), checked: isBool(r.checked) };
      }}
      check={(s) => checkOrden(s.picks)}
      theory={[
        {
          eyebrow: "Explicar · 0 · ∞",
          title: "Convertir en cociente",
          say: "Un producto 0 · ∞ se transforma en un cociente 0/0 o ∞/∞, o se multiplica por el conjugado.",
          doubt: ["¿x(√(x² + 1) − x)?", "Con el conjugado queda x/(√(x² + 1) + x) → 1/2."],
          text: [<Formula key="0" tex="x\left(\sqrt{x^2 + 1} - x\right) = \dfrac{x}{\sqrt{x^2 + 1} + x}" />, <p key="1">→ 1/2.</p>, <Note key="2" tone="blue">0 · ∞ pasa a ∞/∞.</Note>],
          draw: () => (
            <Graph label="x(√(x² + 1) − x)" x0={0} x1={10} y0={-0.2} y1={1} fns={[{ f: safe((x) => x * (Math.sqrt(x * x + 1) - x)) }]}>
              {(plot) => <HLine plot={plot} y={0.5} color={C.secant} />}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · potencias",
          title: "0⁰ e ∞⁰: logaritmos",
          say: "Las potencias indeterminadas se resuelven escribiendo fᵍ = e^(g · ln f) y calculando el límite del exponente.",
          doubt: ["¿x^(1/x)?", "e^(ln x / x) y ln x / x → 0: el límite es e⁰ = 1."],
          text: [<Formula key="0" tex="f^{\,g} = e^{\,g\ln f}" />, <p key="1">x^(1/x) = e^(ln x / x).</p>, <p key="2">→ e⁰ = 1.</p>],
          draw: () => (
            <Graph label="x^(1/x)" x0={0} x1={20} y0={0} y1={2} fns={[{ f: safe((x) => x ** (1 / x)) }]}>
              {(plot) => <HLine plot={plot} y={1} color={C.secant} />}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · órdenes",
          title: "Órdenes de infinito",
          say: "Cuando x → +∞: los logaritmos crecen más despacio que cualquier potencia, y las potencias más despacio que cualquier exponencial de base mayor que 1.",
          doubt: ["¿ln x / x?", "Tiende a 0: x gana."],
          text: [<p key="0">ln x ≪ xᵏ ≪ aˣ (a &gt; 1).</p>, <Formula key="1" tex="\lim_{x\to\infty}\dfrac{\ln x}{x} = 0" />, <Note key="2" tone="green">Gana el de la derecha.</Note>],
          draw: () => (
            <Graph label="ln x frente a x" x0={0} x1={20} y0={-1} y1={10} fns={[{ f: safe((x) => Math.log(x)) }, { f: (x) => x, color: C.secant }]} />
          ),
        },
      ]}
      reto={{
        title: "ordenar por crecimiento",
        say: "Toca las tres funciones de la que crece más despacio a la que crece más deprisa cuando x → +∞. Ojo: el dibujo solo enseña hasta x = 12.",
        hint: "Logaritmos, potencias y exponenciales.",
        lead: (
          <>
            Toca <strong>ln x</strong>, <strong>x³</strong> y <strong>2ˣ</strong> en orden: de la que crece <strong>más despacio</strong> a la que crece <strong>más deprisa</strong> en +∞.
          </>
        ),
        draw: (s, set, ink) => (
          <Graph label="Reto: órdenes de infinito" x0={0} x1={12} y0={0} y1={60} fns={GF.map((f, i) => ({ f: big(f), color: GCOL[i] }))}>
            {(plot) => (
              <>
                {GROWTH.map((g, i) => {
                  const k = s.picks.indexOf(i);
                  const x = plot.x(6.6);
                  const y = plot.y(42 - i * 9);
                  return (
                    <Tap key={g} label={`Elegir ${g}`} pressed={k >= 0} onTap={() => set((q) => (q.picks.includes(i) ? q : { ...q, picks: [...q.picks, i] }))}>
                      <rect x={x} y={y - 14} width={118} height={28} rx={8} fill={k >= 0 ? `${GCOL[i]}33` : "#fff"} stroke={GCOL[i]} strokeWidth={2} />
                      <T x={x + 40} y={y + 5} size={14} bold color={GCOL[i]}>
                        {g}
                      </T>
                      <T x={x + 96} y={y + 5} size={14} bold color={ink}>
                        {k >= 0 ? `${k + 1}.º` : ""}
                      </T>
                    </Tap>
                  );
                })}
                <Tap label="Borrar el orden" pressed={false} onTap={() => set((q) => ({ ...q, picks: [] }))}>
                  <rect x={plot.x(6.6)} y={plot.y(15) - 14} width={118} height={28} rx={8} fill="#fff" stroke={C.muted} strokeWidth={1.5} />
                  <T x={plot.x(6.6) + 59} y={plot.y(15) + 5} size={13} color={C.muted}>
                    Borrar
                  </T>
                </Tap>
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

/* ── n2b-81 · Continuidad en un punto ── */
type SV = { v: number; checked: boolean };
export function Lm81Continuidad() {
  return (
    <FnLesson<SV>
      id="n2b-81"
      level={LEVEL}
      title="Continuidad en un punto y en un intervalo"
      initial={{ v: 1, checked: false }}
      validate={(raw) => ({ v: ci((raw as Partial<SV>)?.v, 1, -1, 8), checked: isBool((raw as Partial<SV>)?.checked) })}
      check={(s) => checkDefinir(s.v)}
      theory={[
        {
          eyebrow: "Explicar · condiciones",
          title: "Tres condiciones",
          say: "f es continua en a si existe f(a), existe el límite en a y los dos coinciden.",
          doubt: ["¿Y si solo coincide por un lado?", "Es continua por ese lado: continuidad lateral."],
          text: [<p key="0">1. Existe f(a).</p>, <p key="1">2. Existe lím x→a f(x).</p>, <p key="2">3. Son iguales.</p>],
          draw: () => (
            <Graph label="Trozos que empalman" x0={-1} x1={4} y0={-1} y1={8} fns={[{ f: (x) => (x < 2 ? x * x : NaN) }, { f: (x) => (x >= 2 ? 3 * x - 2 : NaN), color: C.secant }]}>
              {(plot) => <circle cx={plot.x(2)} cy={plot.y(4)} r={5} fill={C.secant} pointerEvents="none" />}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · intervalo",
          title: "Continua en un intervalo",
          say: "Es continua en (a, b) si lo es en todos sus puntos; en [a, b], además, por la derecha en a y por la izquierda en b.",
          doubt: ["¿1/x?", "Continua en todo su dominio, ℝ − {0}, pero no en 0."],
          text: [<p key="0">Polinomios, eˣ, sen, cos: en ℝ.</p>, <p key="1">Racionales: en su dominio.</p>, <p key="2">ln x: en (0, +∞).</p>],
          draw: () => <Graph label="1/x" y0={-5} y1={5} fns={[{ f: safe((x) => 1 / x) }]} />,
        },
        {
          eyebrow: "Explicar · definir",
          title: "Rellenar un hueco",
          say: "Si el límite existe y f(a) no, se puede definir f(a) igual al límite para que sea continua.",
          doubt: ["¿(x² − 1)/(x − 1)?", "El límite en 1 es 2: con f(1) = 2 queda continua."],
          text: [<Formula key="0" tex="\lim_{x\to 1}\dfrac{x^2 - 1}{x - 1} = 2" />, <p key="1">Se define f(1) = 2.</p>, <Note key="2" tone="green">Continua.</Note>],
          draw: () => (
            <Graph label="Hueco rellenado" x0={-2} x1={4} y0={-1} y1={5} fns={[{ f: (x) => x + 1 }]}>
              {(plot) => <circle cx={plot.x(1)} cy={plot.y(2)} r={5} fill={C.secant} pointerEvents="none" />}
            </Graph>
          ),
        },
      ]}
      reto={{
        title: "definir f(2)",
        say: "f(x) = (x² + x − 6)/(x − 2) si x ≠ 2. Mueve el punto f(2) hasta el valor que hace f continua en x = 2.",
        hint: "Factoriza el numerador: (x − 2)(x + 3).",
        lead: (
          <>
            f(x) = (x² + x − 6)/(x − 2) si x ≠ 2. Coloca <strong>f(2)</strong> para que f sea <strong>continua</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Graph label="Reto: continuidad en un punto" x0={-3} x1={5} y0={-1} y1={8} fns={[{ f: (x) => (Math.abs(x - 2) < 0.03 ? NaN : x + 3) }]}>
            {(plot) => (
              <>
                <Hole plot={plot} x={2} y={5} />
                <VHandle plot={plot} x={2} y={s.v} label="Valor de f(2)" color={ink} lo={-1} hi={8} onChange={(v) => set((q) => ({ ...q, v }))} />
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

/* ── n2b-82 · Discontinuidades ── */
export function Lm82Discontinuidades() {
  return (
    <FnLesson<SV>
      id="n2b-82"
      level={LEVEL}
      title="Tipos de discontinuidad"
      initial={{ v: 1, checked: false }}
      validate={(raw) => ({ v: ci((raw as Partial<SV>)?.v, 1, -2, 6), checked: isBool((raw as Partial<SV>)?.checked) })}
      check={(s) => checkSalto(s.v)}
      theory={[
        {
          eyebrow: "Explicar · evitable",
          title: "Evitable",
          say: "El límite existe pero no coincide con f(a), o f(a) no existe. Se arregla redefiniendo un solo punto.",
          doubt: ["¿(x² − 1)/(x − 1) en 1?", "Evitable: el límite es 2 y f(1) no existe."],
          text: [<p key="0">Existe el límite.</p>, <p key="1">f(a) falta o es otro valor.</p>, <Note key="2" tone="green">Un solo punto.</Note>],
          draw: () => (
            <Graph label="Discontinuidad evitable" x0={-2} x1={4} y0={-1} y1={5} fns={[{ f: (x) => (Math.abs(x - 1) < 0.03 ? NaN : x + 1) }]}>
              {(plot) => <Hole plot={plot} x={1} y={2} />}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · salto",
          title: "Salto finito y salto infinito",
          say: "Salto finito: los laterales existen y son distintos. Salto infinito: algún lateral es ±∞ (hay asíntota vertical).",
          doubt: ["¿Cómo se mide el salto?", "Lateral derecho menos lateral izquierdo."],
          text: [<p key="0">Salto finito: laterales distintos.</p>, <p key="1">Salto infinito: un lateral ±∞.</p>, <Note key="2" tone="blue">No se arreglan con un punto.</Note>],
          draw: (beat) =>
            beat === 0 ? (
              <Graph label="Salto finito" x0={-1} x1={3} y0={-1} y1={5} fns={[{ f: (x) => (x < 1 ? x ** 3 : NaN) }, { f: (x) => (x >= 1 ? x + 2 : NaN), color: C.secant }]}>
                {(plot) => <Hole plot={plot} x={1} y={1} />}
              </Graph>
            ) : (
              <Graph label="Salto infinito" x0={-1} x1={5} y0={-1} y1={8} fns={[{ f: safe((x) => 1 / (x - 2) ** 2) }]}>
                {(plot) => <VLine plot={plot} x={2} color={C.secant} />}
              </Graph>
            ),
        },
        {
          eyebrow: "Explicar · esencial",
          title: "Esencial",
          say: "Algún lateral no existe: la función oscila sin acercarse a nada, como sen(1/x) cerca de 0.",
          doubt: ["¿Es lo mismo que salto infinito?", "No: en el salto infinito el lateral es ±∞; aquí no existe."],
          text: [<p key="0">sen(1/x) en x = 0.</p>, <p key="1">Oscila entre −1 y 1.</p>, <Note key="2" tone="red">No hay límite lateral.</Note>],
          draw: () => <Graph label="sen(1/x)" x0={-1} x1={1} y0={-1.5} y1={1.5} fns={[{ f: safe((x) => Math.sin(1 / x)) }]} />,
        },
      ]}
      reto={{
        title: "un salto de 2",
        say: "f(x) = x³ si x < 1 y x + c si x ≥ 1. Sube o baja el trozo derecho hasta que en x = 1 haya un salto finito de 2 hacia arriba.",
        hint: "Por la izquierda, x³ se acerca a 1.",
        lead: (
          <>
            f(x) = x³ si x &lt; 1 y <strong>x + c</strong> si x ≥ 1. Mueve el <strong>trozo derecho</strong> hasta que el salto en x = 1 mida <strong>2</strong> hacia arriba.
          </>
        ),
        draw: (s, set, ink) => (
          <Graph label="Reto: salto finito" x0={-1} x1={4} y0={-2} y1={7} fns={[{ f: (x) => (x < 1 ? x ** 3 : NaN) }, { f: (x) => (x >= 1 ? x + (s.v - 1) : NaN), color: ink }]}>
            {(plot) => (
              <>
                <Hole plot={plot} x={1} y={1} />
                <VHandle plot={plot} x={1} y={s.v} label="Inicio del trozo derecho" color={ink} lo={-2} hi={6} onChange={(v) => set((q) => ({ ...q, v }))} />
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

/* ── n2b-83 · Teoremas de las funciones continuas ── */
type SN = { n: number; checked: boolean };
export function Lm83Bolzano() {
  return (
    <FnLesson<SN>
      id="n2b-83"
      level={LEVEL}
      title="Teoremas de Bolzano, Darboux y Weierstrass"
      initial={{ n: -2, checked: false }}
      validate={(raw) => ({ n: ci((raw as Partial<SN>)?.n, -2, -2, 1), checked: isBool((raw as Partial<SN>)?.checked) })}
      check={(s) => checkBolzano(s.n)}
      theory={[
        {
          eyebrow: "Explicar · Bolzano",
          title: "Cambio de signo",
          say: "Si f es continua en [a, b] y f(a) y f(b) tienen signos distintos, existe c en (a, b) con f(c) = 0.",
          doubt: ["¿Para qué sirve?", "Para demostrar que una ecuación tiene solución y localizarla."],
          text: [<Formula key="0" tex="f(a)\cdot f(b) < 0 \ \Rightarrow\ \exists\, c \in (a, b):\ f(c) = 0" />, <p key="1">f continua en [a, b].</p>, <Note key="2" tone="blue">Asegura al menos una raíz.</Note>],
          draw: () => (
            <Graph label="Bolzano" x0={-2} x1={3} y0={-14} y1={12} fns={[{ f: f83 }]}>
              {(plot) => (
                <>
                  <Dot x={plot.x(1)} y={plot.y(-1)} color={C.point} />
                  <Dot x={plot.x(2)} y={plot.y(7)} color={C.tangent} />
                </>
              )}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · bisección",
          title: "Localizar la raíz",
          say: "Partiendo el intervalo por la mitad y quedándose con la mitad donde hay cambio de signo, la raíz queda cada vez más acotada.",
          doubt: ["¿f(1,5)?", "3,375 + 1,5 − 3 = 1,875 > 0: la raíz está en (1; 1,5)."],
          text: [<p key="0">f(1) = −1, f(2) = 7.</p>, <p key="1">f(1,5) ≈ 1,88 &gt; 0.</p>, <p key="2">Raíz en (1; 1,5).</p>],
          draw: () => (
            <Graph label="Bisección" x0={0} x1={2.5} y0={-4} y1={8} fns={[{ f: f83 }]}>
              {(plot) => (
                <>
                  <VLine plot={plot} x={1} color={C.muted} />
                  <VLine plot={plot} x={1.5} color={C.secant} />
                  <VLine plot={plot} x={2} color={C.muted} />
                </>
              )}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · Darboux y Weierstrass",
          title: "Valores intermedios y extremos",
          say: "Darboux: una función continua en [a, b] toma todos los valores entre f(a) y f(b). Weierstrass: alcanza un máximo y un mínimo absolutos en [a, b].",
          doubt: ["¿Por qué cerrado?", "1/x en [−1, 1] cambia de signo y no tiene raíz: no es continua en 0."],
          text: [<p key="0">Darboux: todos los valores intermedios.</p>, <p key="1">Weierstrass: máximo y mínimo.</p>, <Note key="2" tone="red">Hace falta continuidad en [a, b].</Note>],
          draw: () => <Graph label="1/x en [−1, 1]" x0={-1.5} x1={1.5} y0={-6} y1={6} fns={[{ f: safe((x) => 1 / x) }]} />,
        },
      ]}
      reto={{
        title: "encerrar la raíz",
        say: "f(x) = x³ + x − 3. Mueve la ventana [n, n + 1] por el eje hasta encerrar una raíz: f tiene que cambiar de signo en sus extremos.",
        hint: "Mira el color de los dos puntos de la curva en los bordes de la ventana.",
        lead: (
          <>
            f(x) = x³ + x − 3. Mueve la ventana <strong>[n, n + 1]</strong> hasta que f cambie de signo en sus extremos.
          </>
        ),
        draw: (s, set, ink) => (
          <Graph label="Reto: teorema de Bolzano" x0={-3} x1={3} y0={-14} y1={12} fns={[{ f: f83 }]}>
            {(plot) => (
              <>
                <rect x={plot.x(s.n)} width={plot.x(s.n + 1) - plot.x(s.n)} y={plot.top} height={plot.bottom - plot.top} fill={`${ink}1f`} pointerEvents="none" />
                {[s.n, s.n + 1].map((x) => (
                  <Dot key={x} x={plot.x(x)} y={plot.y(f83(x))} color={f83(x) < 0 ? C.point : C.tangent} />
                ))}
                <HHandle plot={plot} x={s.n} y={-12} label="Ventana n" color={ink} lo={-2} hi={1} onChange={(n) => set((q) => ({ ...q, n }))} />
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

/* ── n2b-84 · Problemas de límites y continuidad ── */
export function Lm84Problemas() {
  return (
    <FnLesson<SV>
      id="n2b-84"
      level={LEVEL}
      title="Problemas de límites y continuidad"
      initial={{ v: 5, checked: false }}
      validate={(raw) => ({ v: ci((raw as Partial<SV>)?.v, 5, -2, 6), checked: isBool((raw as Partial<SV>)?.checked) })}
      check={(s) => checkParametroK(s.v)}
      theory={[
        {
          eyebrow: "Explicar · parámetros",
          title: "Parámetros que dan continuidad",
          say: "Para que una función a trozos sea continua en el empalme se igualan los dos laterales (y el valor): sale una ecuación para el parámetro.",
          doubt: ["¿Y si hay dos parámetros?", "Hacen falta dos condiciones: por ejemplo, dos empalmes."],
          text: [<p key="0">Lateral izquierdo = lateral derecho.</p>, <p key="1">= f(a).</p>, <Note key="2" tone="blue">Una ecuación por empalme.</Note>],
          draw: () => <Graph label="Trozos que empalman" x0={-2} x1={4} y0={-2} y1={8} fns={[{ f: (x) => (x < 1 ? x * x + 1 : NaN) }, { f: (x) => (x >= 1 ? 3 * x - 1 : NaN), color: C.secant }]} />,
        },
        {
          eyebrow: "Explicar · límite notable",
          title: "sen x / x",
          say: "Cerca de 0, sen x ≈ x: lím x→0 sen x / x = 1. De ahí, sen(3x)/x = 3 · sen(3x)/(3x) → 3.",
          doubt: ["¿Por qué sen x ≈ x?", "En radianes, el arco y el seno casi coinciden para ángulos pequeños."],
          text: [<Formula key="0" tex="\lim_{x\to 0}\dfrac{\operatorname{sen} x}{x} = 1" />, <Formula key="1" tex="\lim_{x\to 0}\dfrac{\operatorname{sen} 3x}{x} = 3" />, <Note key="2" tone="green">Límite notable.</Note>],
          draw: () => (
            <Graph label="sen(3x)/x" x0={-4} x1={4} y0={-1} y1={4} fns={[{ f: (x) => (Math.abs(x) < 0.02 ? NaN : Math.sin(3 * x) / x) }]}>
              {(plot) => <Hole plot={plot} x={0} y={3} />}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · técnica",
          title: "Elegir la técnica",
          say: "Primero se sustituye. Si sale una indeterminación, se elige la herramienta: factorizar (0/0 con polinomios), conjugado (raíces), mayor potencia (∞/∞) o el número e (1^∞).",
          doubt: ["¿(x² − 5x + 6)/(x − 2)?", "0/0 con polinomios: factorizar. (x − 2)(x − 3)/(x − 2) → −1."],
          text: [<p key="0">0/0: factorizar o conjugado.</p>, <p key="1">∞/∞: mayor potencia.</p>, <p key="2">1^∞: número e.</p>],
          draw: () => (
            <Graph label="(x − 3) con hueco en 2" x0={-1} x1={5} y0={-4} y1={3} fns={[{ f: (x) => (Math.abs(x - 2) < 0.03 ? NaN : x - 3) }]}>
              {(plot) => <Hole plot={plot} x={2} y={-1} />}
            </Graph>
          ),
        },
      ]}
      reto={{
        title: "el valor de k",
        say: "f(x) = x² + k si x < 1 y 3x − 1 si x ≥ 1. Sube o baja el trozo izquierdo (cambia k) hasta que f sea continua en x = 1.",
        hint: "El trozo derecho empieza en 3 · 1 − 1.",
        lead: (
          <>
            f(x) = x² + <strong>k</strong> si x &lt; 1 y 3x − 1 si x ≥ 1. Mueve el <strong>trozo izquierdo</strong> hasta que f sea continua en x = 1.
          </>
        ),
        draw: (s, set, ink) => (
          <Graph label="Reto: parámetro de continuidad" x0={-2} x1={4} y0={-2} y1={9} fns={[{ f: (x) => (x < 1 ? x * x + (s.v - 1) : NaN), color: ink }, { f: (x) => (x >= 1 ? 3 * x - 1 : NaN) }]}>
            {(plot) => (
              <>
                <circle cx={plot.x(1)} cy={plot.y(2)} r={5} fill={C.curve} pointerEvents="none" />
                <T x={plot.x(-1.6)} y={plot.y(8.2)} size={13} bold color={ink}>{`k = ${es(s.v - 1)}`}</T>
                <VHandle plot={plot} x={1} y={s.v} label="Final del trozo izquierdo" color={ink} lo={-2} hi={6} onChange={(v) => set((q) => ({ ...q, v }))} />
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

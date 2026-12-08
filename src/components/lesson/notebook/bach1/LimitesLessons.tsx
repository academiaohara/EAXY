"use client";

import { DraggablePoint, Formula, Note, type Plot } from "../primitives";
import { C } from "../kit";
import { num } from "../derivadas-1bach/shared";
import { Tap } from "../eso4a/probabilidad-dibujo";
import { FnLesson, Graph, safe, unitX } from "./FuncionesLessons";
import { VHandle } from "./FuncionesLessons2";
import { checkHueco, checkInfinito, checkLateral, checkLaterales, checkOblicua, checkPropiedades, checkTresAsintotas } from "./limites";

export const ci = (v: unknown, fb: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, Math.round(num(v, fb, lo, hi))));
export const HLine = ({ plot, y, color, dashed = true }: { plot: Plot; y: number; color: string; dashed?: boolean }) => (
  <line x1={plot.left} x2={plot.right} y1={plot.y(y)} y2={plot.y(y)} stroke={color} strokeWidth={2} strokeDasharray={dashed ? "6 4" : undefined} pointerEvents="none" />
);
export const VLine = ({ plot, x, color, dashed = true }: { plot: Plot; x: number; color: string; dashed?: boolean }) => (
  <line x1={plot.x(x)} x2={plot.x(x)} y1={plot.top} y2={plot.bottom} stroke={color} strokeWidth={2} strokeDasharray={dashed ? "6 4" : undefined} pointerEvents="none" />
);
export const Hole = ({ plot, x, y, color = C.curve }: { plot: Plot; x: number; y: number; color?: string }) => <circle cx={plot.x(x)} cy={plot.y(y)} r={5} fill="#fff" stroke={color} strokeWidth={2.4} pointerEvents="none" />;

/** Punto que solo se mueve en horizontal (valores enteros) a la altura `y`. */
export function HHandle({ plot, x, y, label, color, lo, hi, onChange }: { plot: Plot; x: number; y: number; label: string; color: string; lo: number; hi: number; onChange: (x: number) => void }) {
  return <DraggablePoint x={plot.x(x)} y={plot.y(y)} label={label} color={color} step={unitX(plot)} onMove={(mx) => onChange(Math.max(lo, Math.min(hi, Math.round(plot.unx(mx)))))} />;
}

/* ── n1b-78 · Idea de límite ── */
type S78 = { m: number; checked: boolean };
export function L78Idea() {
  return (
    <FnLesson<S78>
      id="n1b-78"
      title="Idea de límite de una función"
      initial={{ m: 0, checked: false }}
      validate={(raw) => ({ m: ci((raw as Partial<S78>)?.m, 0, -2, 7), checked: (raw as Partial<S78>)?.checked === true })}
      check={(s) => checkHueco(s.m)}
      theory={[
        {
          eyebrow: "Explicar · idea",
          title: "Acercarse sin llegar",
          say: "lím x→a f(x) = L significa que f(x) se acerca a L tanto como se quiera cuando x se acerca a a, sin importar qué pase justo en a.",
          doubt: ["¿Tiene que existir f(a)?", "No: el límite habla de lo que pasa cerca de a, no en a."],
          text: [<p key="0">f(x) = x² − 3 cuando x → 2.</p>, <p key="1">x = 1,9 → 0,61; x = 2,1 → 1,41.</p>, <Formula key="2" tex="\lim_{x \to 2} (x^2 - 3) = 1" />],
          draw: (beat) => (
            <Graph label="x² − 3 cerca de 2" y0={-4} y1={6} fns={[{ f: (x) => x * x - 3 }]}>
              {(plot) => beat >= 2 && <HLine plot={plot} y={1} color={C.secant} />}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · tabla",
          title: "Estimar un límite con una tabla",
          say: "Se dan valores de x cada vez más cerca de a, por los dos lados, y se mira a qué se acercan las imágenes.",
          doubt: ["¿Cuántos valores hacen falta?", "Los suficientes para ver la tendencia: 1,9; 1,99; 1,999…"],
          text: [<p key="0">1,9 → 0,61 · 1,99 → 0,9601</p>, <p key="1">2,01 → 1,0401 · 2,1 → 1,41</p>, <Note key="2" tone="blue">Por los dos lados se acercan a 1.</Note>],
          draw: () => <Graph label="Valores cerca de 2" y0={-4} y1={6} fns={[{ f: (x) => x * x - 3 }]} />,
        },
        {
          eyebrow: "Explicar · hueco",
          title: "Un límite donde f no existe",
          say: "Una función puede no estar definida en a y tener límite allí: la gráfica tiene un hueco.",
          doubt: ["¿Cómo se ve?", "Un círculo vacío en la gráfica."],
          text: [<Formula key="0" tex="f(x) = \dfrac{x^2 - 1}{x - 1}" />, <p key="1">No existe f(1), pero para x ≠ 1 vale x + 1.</p>, <Formula key="2" tex="\lim_{x \to 1} f(x) = 2" />],
          draw: () => (
            <Graph label="Función con un hueco" y0={-3} y1={6} fns={[{ f: (x) => (Math.abs(x - 1) < 0.03 ? NaN : x + 1) }]}>
              {(plot) => <Hole plot={plot} x={1} y={2} />}
            </Graph>
          ),
        },
      ]}
      reto={{
        title: "el límite en el hueco",
        say: "La curva es (x² − 4)/(x − 2), con un hueco en x = 2. Sube o baja la línea hasta la altura a la que se acerca.",
        hint: "Factoriza: x² − 4 = (x − 2)(x + 2).",
        lead: (
          <>
            y = (x² − 4)/(x − 2) no existe en x = 2. Mueve la <strong>línea</strong> hasta el valor del <strong>límite</strong> cuando x → 2.
          </>
        ),
        draw: (s, set, ink) => (
          <Graph label="Reto: límite en un hueco" y0={-2} y1={7} fns={[{ f: (x) => (Math.abs(x - 2) < 0.03 ? NaN : x + 2) }]}>
            {(plot) => (
              <>
                <Hole plot={plot} x={2} y={4} />
                <HLine plot={plot} y={s.m} color={ink} />
                <VHandle plot={plot} x={-4} y={s.m} label="Línea del límite" color={ink} lo={-2} hi={7} onChange={(m) => set((st) => ({ ...st, m }))} />
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

/* ── n1b-79 · Límites laterales ── */
type S79 = { v: number; checked: boolean };
export function L79Laterales() {
  return (
    <FnLesson<S79>
      id="n1b-79"
      title="Límites laterales y existencia del límite"
      initial={{ v: 5, checked: false }}
      validate={(raw) => ({ v: ci((raw as Partial<S79>)?.v, 5, -2, 6), checked: (raw as Partial<S79>)?.checked === true })}
      check={(s) => checkLateral(s.v - 3)}
      theory={[
        {
          eyebrow: "Explicar · laterales",
          title: "Por la izquierda y por la derecha",
          say: "El límite por la izquierda usa valores x < a; por la derecha, x > a. Se escriben x → a⁻ y x → a⁺.",
          doubt: ["¿Cuándo importan?", "Sobre todo en funciones a trozos y cerca de asíntotas."],
          text: [<p key="0">f(x) = x + 2 si x &lt; 1; 3x − 1 si x ≥ 1.</p>, <Formula key="1" tex="\lim_{x \to 1^-} f = 3 \qquad \lim_{x \to 1^+} f = 2" />, <Note key="2" tone="blue">Dan valores distintos.</Note>],
          draw: () => (
            <Graph label="Función a trozos con salto" y0={-2} y1={6} fns={[{ f: (x) => (x < 1 ? x + 2 : NaN) }, { f: (x) => (x >= 1 ? 3 * x - 1 : NaN), color: C.secant }]}>
              {(plot) => <Hole plot={plot} x={1} y={3} />}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · existencia",
          title: "Existencia del límite",
          say: "El límite en a existe si y solo si existen los dos laterales y son iguales.",
          doubt: ["¿Y si f(a) es otro valor?", "No importa: el límite no depende de f(a)."],
          text: [<p key="0">En el ejemplo, 3 ≠ 2.</p>, <p key="1">No existe lím x→1 f(x).</p>, <Note key="2" tone="green">Hay un salto en la gráfica.</Note>],
          draw: () => (
            <Graph label="Salto en x = 1" y0={-2} y1={6} fns={[{ f: (x) => (x < 1 ? x + 2 : NaN) }, { f: (x) => (x >= 1 ? 3 * x - 1 : NaN), color: C.secant }]}>
              {(plot) => <VLine plot={plot} x={1} color={C.muted} />}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · ajustar",
          title: "Que los laterales coincidan",
          say: "Si un trozo tiene un parámetro, se elige para que los dos laterales sean iguales.",
          doubt: ["¿Es lo mismo que continua?", "Casi: para ser continua además f(a) tiene que valer ese límite."],
          text: [<p key="0">x² si x &lt; 2; x + k si x ≥ 2.</p>, <Formula key="1" tex="4 = 2 + k" />, <Formula key="2" tex="k = 2" />],
          draw: () => <Graph label="Trozos que encajan" y0={-1} y1={7} fns={[{ f: (x) => (x < 2 ? x * x : NaN) }, { f: (x) => (x >= 2 ? x + 2 : NaN), color: C.secant }]} />,
        },
      ]}
      reto={{
        title: "que exista el límite en x = 1",
        say: "La izquierda es x + 2. Sube o baja el trozo derecho, 3x + c, hasta que exista el límite en x = 1.",
        hint: "Por la izquierda, x + 2 se acerca a 3.",
        lead: (
          <>
            f(x) = x + 2 si x &lt; 1 y <strong>3x + c</strong> si x ≥ 1. Sube o baja el <strong>trozo derecho</strong> hasta que exista el límite en x = 1.
          </>
        ),
        draw: (s, set, ink) => (
          <Graph label="Reto: límites laterales" y0={-2} y1={8} fns={[{ f: (x) => (x < 1 ? x + 2 : NaN) }, { f: (x) => (x >= 1 ? 3 * x + (s.v - 3) : NaN), color: ink }]}>
            {(plot) => (
              <>
                <Hole plot={plot} x={1} y={3} />
                <VHandle plot={plot} x={1} y={s.v} label="Inicio del trozo derecho" color={ink} lo={-2} hi={6} onChange={(v) => set((st) => ({ ...st, v }))} />
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

/* ── n1b-80 · Límites infinitos ── */
type S80 = { a: number; n: number; s: number; checked: boolean };
export function L80Infinitos() {
  return (
    <FnLesson<S80>
      id="n1b-80"
      title="Límites infinitos y límites en el infinito"
      initial={{ a: 0, n: 1, s: -1, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<S80>;
        return { a: ci(r.a, 0, -4, 4), n: r.n === 2 ? 2 : 1, s: r.s === 1 ? 1 : -1, checked: r.checked === true };
      }}
      check={(st) => checkInfinito(st.a, st.n, st.s)}
      theory={[
        {
          eyebrow: "Explicar · cuatro tipos",
          title: "Cuatro tipos de límite",
          say: "x puede tender a un número o a ±∞, y el límite puede ser un número o ±∞: cuatro combinaciones.",
          doubt: ["¿∞ es un número?", "No: «tiende a ∞» significa que crece sin límite."],
          text: [<Formula key="0" tex="\lim_{x \to 0} \tfrac{1}{x^2} = +\infty" />, <Formula key="1" tex="\lim_{x \to +\infty} \tfrac{1}{x} = 0" />, <Formula key="2" tex="\lim_{x \to -\infty} x^3 = -\infty" />],
          draw: (beat) => <Graph label="Tipos de límite" fns={[{ f: safe([(x: number) => 1 / (x * x), (x: number) => 1 / x, (x: number) => (x * x * x) / 8][Math.min(beat, 2)]!) }]} />,
        },
        {
          eyebrow: "Explicar · infinito",
          title: "Límite infinito en un punto",
          say: "Si f crece sin límite al acercarse a a, lím x→a f = +∞: hay una asíntota vertical en x = a.",
          doubt: ["¿Cómo sé el signo?", "Por el signo de la fracción a cada lado: se prueba un valor."],
          text: [<p key="0">1/(x − 1): −∞ por la izquierda, +∞ por la derecha.</p>, <p key="1">1/(x − 1)²: +∞ por los dos lados.</p>, <Note key="2" tone="blue">Un cuadrado abajo hace positivo los dos lados.</Note>],
          draw: (beat) => <Graph label="Asíntota vertical en x = 1" fns={[{ f: safe(beat >= 1 ? (x: number) => 1 / (x - 1) ** 2 : (x: number) => 1 / (x - 1)) }]} />,
        },
        {
          eyebrow: "Explicar · en el infinito",
          title: "Límite en el infinito",
          say: "Si f se acerca a L cuando x crece, lím x→∞ f = L: asíntota horizontal y = L.",
          doubt: ["¿Puede cortar la asíntota?", "La horizontal, sí: lo que importa es lo que pasa muy lejos."],
          text: [<Formula key="0" tex="\lim_{x \to \infty} \left(2 + \tfrac{1}{x}\right) = 2" />, <p key="1">Asíntota horizontal y = 2.</p>, <Note key="2" tone="green">Los polinomios no tienen: tienden a ±∞.</Note>],
          draw: () => <Graph label="2 + 1/x" fns={[{ f: safe((x) => 2 + 1 / x) }]} />,
        },
      ]}
      reto={{
        title: "+∞ por los dos lados de x = 2",
        say: "La gráfica es s/(x − a)ⁿ. Mueve la asíntota y toca el exponente y el signo hasta que el límite en x = 2 sea +∞ por los dos lados.",
        hint: "Para que el signo no cambie al cruzar, el exponente tiene que ser par.",
        lead: (
          <>
            y = s/(x − a)ⁿ. Mueve la <strong>asíntota</strong> y toca el <strong>exponente</strong> y el <strong>signo</strong> hasta que lím x→2 sea <strong>+∞ por los dos lados</strong>.
          </>
        ),
        draw: (st, set, ink) => (
          <Graph label="Reto: límite infinito" fns={[{ f: safe((x) => st.s / (x - st.a) ** st.n), color: ink }]}>
            {(plot) => (
              <>
                <VLine plot={plot} x={st.a} color={C.secant} />
                <HHandle plot={plot} x={st.a} y={-4.4} label="Posición de la asíntota" color={C.secant} lo={-4} hi={4} onChange={(a) => set((q) => ({ ...q, a }))} />
                {[
                  [`Exponente: ${st.n}`, `n = ${st.n}`, () => set((q) => ({ ...q, n: q.n === 1 ? 2 : 1 }))],
                  [`Signo: ${st.s > 0 ? "+" : "−"}`, `s = ${st.s > 0 ? "+1" : "−1"}`, () => set((q) => ({ ...q, s: -q.s }))],
                ].map(([label, text, onTap], i) => (
                  <Tap key={i} label={label as string} pressed={false} onTap={onTap as () => void}>
                    <rect x={plot.left + 6 + i * 92} y={plot.top + 4} width={84} height={32} rx={9} fill="#fff" stroke={C.point} strokeWidth={2} />
                    <text x={plot.left + 48 + i * 92} y={plot.top + 26} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.point}>
                      {text as string}
                    </text>
                  </Tap>
                ))}
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

/* ── n1b-81 · Asíntotas verticales y horizontales ── */
type S81 = { v: number[]; h: number; checked: boolean };
export function L81Asintotas() {
  return (
    <FnLesson<S81>
      id="n1b-81"
      title="Asíntotas verticales y horizontales"
      initial={{ v: [-3, 3], h: -2, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<S81>;
        return { v: [ci(r.v?.[0], -3, -4, 4), ci(r.v?.[1], 3, -4, 4)], h: ci(r.h, -2, -4, 4), checked: r.checked === true };
      }}
      check={(s) => checkTresAsintotas(s.v, s.h)}
      theory={[
        {
          eyebrow: "Explicar · idea",
          title: "Rectas a las que se pega la gráfica",
          say: "Una asíntota es una recta a la que la gráfica se acerca cada vez más, sin llegar a ella en el infinito.",
          doubt: ["¿Cuántas puede tener?", "Varias verticales, y como mucho una horizontal por cada lado."],
          text: [<p key="0">y = 1/x + 1.</p>, <p key="1">Vertical: x = 0.</p>, <p key="2">Horizontal: y = 1.</p>],
          draw: (beat) => (
            <Graph label="Asíntotas de 1/x + 1" fns={[{ f: safe((x) => 1 / x + 1) }]}>
              {(plot) => (
                <>
                  {beat >= 1 && <VLine plot={plot} x={0} color={C.secant} />}
                  {beat >= 2 && <HLine plot={plot} y={1} color={C.secant} />}
                </>
              )}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · verticales",
          title: "Asíntota vertical x = a",
          say: "Hay asíntota vertical en x = a si algún lateral de f en a es ±∞. En las racionales, donde se anula el denominador (y no el numerador).",
          doubt: ["¿Y si también se anula el numerador?", "Puede ser un hueco: hay que simplificar."],
          text: [<Formula key="0" tex="f(x) = \dfrac{x + 1}{x - 2}" />, <p key="1">x − 2 = 0 en x = 2; el numerador vale 3.</p>, <p key="2">Asíntota vertical x = 2.</p>],
          draw: () => <Graph label="(x + 1)/(x − 2)" fns={[{ f: safe((x) => (x + 1) / (x - 2)) }]} />,
        },
        {
          eyebrow: "Explicar · horizontales",
          title: "Asíntota horizontal y = K",
          say: "Hay asíntota horizontal y = K si lím x→±∞ f = K. En las racionales, depende de los grados.",
          doubt: ["¿Y si el grado de arriba es mayor?", "No hay horizontal: puede haber oblicua."],
          text: [<p key="0">Mismo grado: cociente de coeficientes principales.</p>, <p key="1">Grado menor arriba: y = 0.</p>, <p key="2">(x + 1)/(x − 2) → y = 1.</p>],
          draw: () => (
            <Graph label="Asíntota horizontal y = 1" fns={[{ f: safe((x) => (x + 1) / (x - 2)) }]}>
              {(plot) => <HLine plot={plot} y={1} color={C.secant} />}
            </Graph>
          ),
        },
      ]}
      reto={{
        title: "las asíntotas de x²/(x² − 1)",
        say: "Coloca las dos asíntotas verticales y la horizontal de y = x²/(x² − 1). La gráfica aparecerá al acertar.",
        hint: "x² − 1 = (x − 1)(x + 1). Mismo grado arriba y abajo.",
        lead: (
          <>
            Arrastra las dos rectas <strong>verticales</strong> y la <strong>horizontal</strong> a las asíntotas de <strong>y = x²/(x² − 1)</strong>.
          </>
        ),
        draw: (s, set, ink, solved) => (
          <Graph label="Reto: tres asíntotas" fns={solved ? [{ f: safe((x) => (x * x) / (x * x - 1)), color: C.tangent }] : []}>
            {(plot) => (
              <>
                {s.v.map((x, i) => (
                  <VLine key={i} plot={plot} x={x} color={ink} />
                ))}
                <HLine plot={plot} y={s.h} color={ink} />
                {s.v.map((x, i) => (
                  <HHandle key={i} plot={plot} x={x} y={-4.4} label={`Asíntota vertical ${i + 1}`} color={ink} lo={-4} hi={4} onChange={(a) => set((q) => ({ ...q, v: q.v.map((w, k) => (k === i ? a : w)) }))} />
                ))}
                <VHandle plot={plot} x={4.4} y={s.h} label="Asíntota horizontal" color={ink} lo={-4} hi={4} onChange={(h) => set((q) => ({ ...q, h }))} />
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

/* ── n1b-82 · Asíntotas oblicuas ── */
type S82 = { n0: number; n2: number; checked: boolean };
export function L82Oblicuas() {
  const f = safe((x) => (2 * x * x + x) / (x + 1));
  return (
    <FnLesson<S82>
      id="n1b-82"
      title="Asíntotas oblicuas y ramas parabólicas"
      initial={{ n0: 0, n2: 0, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<S82>;
        return { n0: ci(r.n0, 0, -8, 8), n2: ci(r.n2, 0, -8, 8), checked: r.checked === true };
      }}
      check={(s) => checkOblicua(s.n0, s.n2)}
      theory={[
        {
          eyebrow: "Explicar · oblicua",
          title: "Asíntota oblicua y = mx + n",
          say: "Si el grado del numerador es uno más que el del denominador, la gráfica se acerca a una recta inclinada.",
          doubt: ["¿Y si es dos más?", "Entonces no hay asíntota: es una rama parabólica."],
          text: [<p key="0">f(x) = (x² + 2x − 8)/(x − 1).</p>, <Formula key="1" tex="= x + 3 - \dfrac{5}{x - 1}" />, <p key="2">Asíntota oblicua y = x + 3.</p>],
          draw: (beat) => <Graph label="Asíntota oblicua" y0={-8} y1={8} fns={[{ f: safe((x) => (x * x + 2 * x - 8) / (x - 1)) }, ...(beat >= 2 ? [{ f: (x: number) => x + 3, color: C.secant, dashed: true }] : [])]} />,
        },
        {
          eyebrow: "Explicar · cálculo",
          title: "Pendiente y ordenada",
          say: "m = lím f(x)/x y n = lím (f(x) − mx), con x → ∞. También sale haciendo la división.",
          doubt: ["¿Qué método uso?", "Para racionales, la división es lo más rápido."],
          text: [<Formula key="0" tex="m = \lim_{x\to\infty} \dfrac{f(x)}{x}" />, <Formula key="1" tex="n = \lim_{x\to\infty} \left(f(x) - mx\right)" />, <Note key="2" tone="blue">En el ejemplo: m = 1 y n = 3.</Note>],
          draw: () => <Graph label="Oblicua y = x + 3" y0={-8} y1={8} fns={[{ f: safe((x) => (x * x + 2 * x - 8) / (x - 1)) }, { f: (x) => x + 3, color: C.secant, dashed: true }]} />,
        },
        {
          eyebrow: "Explicar · ramas",
          title: "Ramas parabólicas",
          say: "Si f crece más deprisa que cualquier recta, no hay asíntota: la rama es parabólica, como la de x².",
          doubt: ["¿Cómo se reconoce?", "m = lím f(x)/x da ±∞."],
          text: [<p key="0">f(x) = x³/(x − 1).</p>, <p key="1">Grado 3 arriba y 1 abajo.</p>, <Note key="2" tone="green">Rama parabólica: no hay oblicua.</Note>],
          draw: () => <Graph label="Rama parabólica" y0={-8} y1={8} fns={[{ f: safe((x) => (x * x * x) / (x - 1)) }]} />,
        },
      ]}
      reto={{
        title: "la oblicua de (2x² + x)/(x + 1)",
        say: "Arrastra los dos puntos de la recta hasta que sea la asíntota oblicua de la curva.",
        hint: "Divide: 2x² + x = (x + 1)(2x − 1) + 1.",
        lead: (
          <>
            Arrastra los dos puntos de la recta hasta que sea la <strong>asíntota oblicua</strong> de y = (2x² + x)/(x + 1).
          </>
        ),
        draw: (s, set, ink) => (
          <Graph label="Reto: asíntota oblicua" y0={-8} y1={8} fns={[{ f }, { f: (x) => s.n0 + ((s.n2 - s.n0) / 2) * x, color: ink, dashed: true }]}>
            {(plot) => (
              <>
                <VHandle plot={plot} x={0} y={s.n0} label="Recta en x = 0" color={ink} lo={-8} hi={8} onChange={(n0) => set((q) => ({ ...q, n0 }))} />
                <VHandle plot={plot} x={2} y={s.n2} label="Recta en x = 2" color={ink} lo={-8} hi={8} onChange={(n2) => set((q) => ({ ...q, n2 }))} />
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

/* ── n1b-83 · Propiedades y operaciones con ∞ ── */
type S83 = { sum: number; prod: number; checked: boolean };
export function L83Propiedades() {
  return (
    <FnLesson<S83>
      id="n1b-83"
      title="Propiedades de los límites y operaciones con ∞"
      initial={{ sum: 0, prod: 0, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<S83>;
        return { sum: ci(r.sum, 0, -5, 5), prod: ci(r.prod, 0, -5, 5), checked: r.checked === true };
      }}
      check={(s) => checkPropiedades(s.sum, s.prod)}
      theory={[
        {
          eyebrow: "Explicar · propiedades",
          title: "Los límites respetan las operaciones",
          say: "Si existen lím f y lím g, el límite de la suma, el producto y el cociente (con denominador ≠ 0) es la operación de los límites.",
          doubt: ["¿Y las potencias?", "También: lím fⁿ = (lím f)ⁿ."],
          text: [<Formula key="0" tex="\lim (f \pm g) = \lim f \pm \lim g" />, <Formula key="1" tex="\lim (f \cdot g) = \lim f \cdot \lim g" />, <Formula key="2" tex="\lim_{x\to2} (3x^2 - x) = 12 - 2 = 10" />],
          draw: () => <Graph label="3x² − x" y0={-2} y1={12} fns={[{ f: (x) => 3 * x * x - x }]} />,
        },
        {
          eyebrow: "Explicar · ∞",
          title: "Operar con ∞ y con 0",
          say: "Algunas operaciones con ∞ tienen un resultado fijo: ∞ + ∞ = ∞, k · ∞ = ∞ (k > 0), k/∞ = 0, k/0 = ∞.",
          doubt: ["¿Y k/0?", "Es ∞ con el signo que digan los laterales."],
          text: [<p key="0">∞ + 5 = ∞</p>, <p key="1">3/∞ = 0</p>, <p key="2">(−2) · ∞ = −∞</p>],
          draw: () => <Graph label="Gráfica de 3/x" fns={[{ f: safe((x) => 3 / x) }]} />,
        },
        {
          eyebrow: "Explicar · indeterminaciones",
          title: "¿Determinado o indeterminado?",
          say: "Hay siete formas indeterminadas: ∞ − ∞, 0 · ∞, 0/0, ∞/∞, 1^∞, 0⁰ y ∞⁰. En ellas, el resultado depende de cada caso.",
          doubt: ["¿Qué se hace con una?", "Transformar la expresión: factorizar, dividir, multiplicar por el conjugado…"],
          text: [<p key="0">x − x → ∞ − ∞ y vale 0.</p>, <p key="1">2x − x → ∞ − ∞ y vale ∞.</p>, <Note key="2" tone="blue">Mismo aspecto, distinto resultado: indeterminado.</Note>],
          draw: (beat) => <Graph label="Dos formas ∞ − ∞" fns={[{ f: beat >= 1 ? (x: number) => x : () => 0 }]} />,
        },
      ]}
      reto={{
        title: "suma y producto de límites",
        say: "f se acerca a 3 y g a −1 cuando x → 2. Mueve las dos líneas hasta lím (f + g) y lím (f · g).",
        hint: "Suma y multiplica los límites.",
        lead: (
          <>
            Cuando x → 2, <strong>f</strong> (azul) → 3 y <strong>g</strong> (naranja) → −1. Mueve las líneas a <strong>lím (f + g)</strong> (izquierda) y <strong>lím (f · g)</strong> (derecha).
          </>
        ),
        draw: (s, set, ink) => (
          <Graph label="Reto: propiedades de los límites" fns={[{ f: (x) => x + 1 }, { f: (x) => 1 - x, color: C.secant }]}>
            {(plot) => (
              <>
                <VLine plot={plot} x={2} color={C.muted} />
                <line x1={plot.left} x2={plot.x(0)} y1={plot.y(s.sum)} y2={plot.y(s.sum)} stroke={ink} strokeWidth={2.4} pointerEvents="none" />
                <line x1={plot.x(2.6)} x2={plot.right} y1={plot.y(s.prod)} y2={plot.y(s.prod)} stroke={C.point} strokeWidth={2.4} pointerEvents="none" />
                <text x={plot.left + 4} y={plot.y(s.sum) - 6} fontSize={12} fontWeight={700} fill={ink} pointerEvents="none">
                  f + g
                </text>
                <text x={plot.right - 4} y={plot.y(s.prod) - 6} textAnchor="end" fontSize={12} fontWeight={700} fill={C.point} pointerEvents="none">
                  f · g
                </text>
                <VHandle plot={plot} x={-2.5} y={s.sum} label="Límite de f + g" color={ink} lo={-5} hi={5} onChange={(sum) => set((q) => ({ ...q, sum }))} />
                <VHandle plot={plot} x={4} y={s.prod} label="Límite de f · g" color={C.point} lo={-5} hi={5} onChange={(prod) => set((q) => ({ ...q, prod }))} />
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

/* ── n1b-84 · Cálculo: sustitución y laterales ── */
type S84 = { leftUp: boolean; rightUp: boolean; checked: boolean };
export function L84Sustitucion() {
  return (
    <FnLesson<S84>
      id="n1b-84"
      title="Cálculo de límites: sustitución y laterales"
      initial={{ leftUp: true, rightUp: false, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<S84>;
        return { leftUp: r.leftUp !== false, rightUp: r.rightUp === true, checked: r.checked === true };
      }}
      check={(s) => checkLaterales(s.leftUp, s.rightUp)}
      theory={[
        {
          eyebrow: "Explicar · sustituir",
          title: "Primer paso: sustituir",
          say: "Si la función es continua en a (polinomios, racionales donde no se anula el denominador…), el límite es f(a).",
          doubt: ["¿Y si sale k/0?", "Es un límite infinito: hay que mirar los laterales."],
          text: [<Formula key="0" tex="\lim_{x\to4} \dfrac{x^2 - 5x + 3}{x - 3}" />, <Formula key="1" tex="= \dfrac{16 - 20 + 3}{1} = -1" />, <Note key="2" tone="blue">Si sale un número, ya está.</Note>],
          draw: () => <Graph label="(x² − 5x + 3)/(x − 3)" y0={-8} y1={8} fns={[{ f: safe((x) => (x * x - 5 * x + 3) / (x - 3)) }]} />,
        },
        {
          eyebrow: "Explicar · k/0",
          title: "Cuando sale k/0",
          say: "Si al sustituir sale k/0 con k ≠ 0, el límite es infinito. El signo de cada lateral se averigua con x = a ± h.",
          doubt: ["¿Qué es h?", "Un número pequeño y positivo: a − h está a la izquierda y a + h a la derecha."],
          text: [<p key="0">lím x→1 de 2/(x − 1): sale 2/0.</p>, <p key="1">Izquierda: 2/(−h) → −∞.</p>, <p key="2">Derecha: 2/h → +∞.</p>],
          draw: () => <Graph label="2/(x − 1)" fns={[{ f: safe((x) => 2 / (x - 1)) }]} />,
        },
        {
          eyebrow: "Explicar · signos",
          title: "Tabla de signos de los laterales",
          say: "Se estudia el signo del numerador y del denominador a cada lado: el cociente da el signo del infinito.",
          doubt: ["¿Y con un cuadrado abajo?", "No cambia de signo: los dos laterales coinciden."],
          text: [<p key="0">(x − 5)/(x − 2) en x = 2: numerador −3.</p>, <p key="1">Izquierda: −3/(−) = +∞.</p>, <p key="2">Derecha: −3/(+) = −∞.</p>],
          draw: () => <Graph label="(x − 5)/(x − 2)" y0={-8} y1={8} fns={[{ f: safe((x) => (x - 5) / (x - 2)) }]} />,
        },
      ]}
      reto={{
        title: "los laterales de (x + 1)/(x − 3)",
        say: "Sin ver la gráfica, toca cada flecha para indicar si (x + 1)/(x − 3) sube a +∞ o baja a −∞ a cada lado de x = 3.",
        hint: "El numerador vale 4. Mira el signo del denominador a cada lado.",
        lead: (
          <>
            Toca cada flecha para indicar si <strong>(x + 1)/(x − 3)</strong> va a <strong>+∞ o −∞</strong> a cada lado de x = 3. La gráfica aparecerá al acertar.
          </>
        ),
        draw: (s, set, ink, solved) => (
          <Graph label="Reto: límites laterales infinitos" fns={solved ? [{ f: safe((x) => (x + 1) / (x - 3)), color: C.tangent }] : []}>
            {(plot) => (
              <>
                <VLine plot={plot} x={3} color={C.secant} />
                {(
                  [
                    ["izquierda", s.leftUp, 2.2, () => set((q) => ({ ...q, leftUp: !q.leftUp }))],
                    ["derecha", s.rightUp, 3.8, () => set((q) => ({ ...q, rightUp: !q.rightUp }))],
                  ] as const
                ).map(([side, up, x, onTap]) => (
                  <Tap key={side} label={`Lado ${side}: ${up ? "+∞" : "−∞"}`} pressed={up} onTap={onTap}>
                    <rect x={plot.x(x) - 20} y={plot.y(1.6)} width={40} height={plot.y(-1.6) - plot.y(1.6)} rx={10} fill="#fff" stroke={ink} strokeWidth={2} />
                    <text x={plot.x(x)} y={plot.y(0) + 12} textAnchor="middle" fontSize={34} fontWeight={700} fill={ink}>
                      {up ? "↑" : "↓"}
                    </text>
                  </Tap>
                ))}
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

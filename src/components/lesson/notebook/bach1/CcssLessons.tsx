"use client";

import { DraggablePoint, Formula, Note, type Plot } from "../primitives";
import { C } from "../kit";
import { FnLesson, Graph, safe, unitX } from "./FuncionesLessons";
import { VHandle } from "./FuncionesLessons2";
import { HHandle, HLine, Hole, VLine, ci } from "./LimitesLessons";
import { PTS128, checkCortes, checkCuadratica, checkEscalera, checkExponencial, checkInterpola, checkRacional, checkRadical, es, r2 } from "./ccss1b";

const Dots = ({ plot, pts, color = C.curve, r = 5 }: { plot: Plot; pts: [number, number][]; color?: string; r?: number }) => (
  <g pointerEvents="none">
    {pts.map(([x, y], i) => (
      <circle key={i} cx={plot.x(x)} cy={plot.y(y)} r={r} fill={color} />
    ))}
  </g>
);
const Label = ({ plot, x, y, text, color = C.ink, anchor = "start" }: { plot: Plot; x: number; y: number; text: string; color?: string; anchor?: "start" | "end" | "middle" }) => (
  <text x={plot.x(x)} y={plot.y(y)} textAnchor={anchor} fontSize={13} fontWeight={700} fill={color} pointerEvents="none">
    {text}
  </text>
);
const circleUp = (r: number) => safe((x) => (Math.abs(x) <= r ? Math.sqrt(r * r - x * x) : NaN));
const circleDown = (r: number) => safe((x) => (Math.abs(x) <= r ? -Math.sqrt(r * r - x * x) : NaN));

/* ── n1b-122 · Ecuaciones racionales ── */
type S122 = { x: number; checked: boolean };
export function Q122Racionales() {
  return (
    <FnLesson<S122>
      id="n1b-122"
      title="Ecuaciones racionales"
      initial={{ x: 2, checked: false }}
      validate={(raw) => ({ x: ci((raw as Partial<S122>)?.x, 2, -5, 5), checked: (raw as Partial<S122>)?.checked === true })}
      check={(s) => checkRacional(s.x)}
      theory={[
        {
          eyebrow: "Explicar · método",
          title: "Quitar denominadores con el m.c.m.",
          say: "La incógnita está en algún denominador. Se multiplican los dos miembros por el m.c.m. de los denominadores y queda una ecuación sin fracciones.",
          doubt: ["¿Qué valores no pueden ser solución?", "Los que anulan algún denominador."],
          text: [<Formula key="0" tex="\dfrac{1}{x - 3} + \dfrac{2}{x + 3} = \dfrac{4}{x^2 - 9}" />, <p key="1">m.c.m. = (x − 3)(x + 3).</p>, <Formula key="2" tex="(x + 3) + 2(x - 3) = 4 \Rightarrow x = \tfrac{7}{3}" />],
          draw: (beat) => (
            <Graph label="Los dos miembros de la ecuación" y0={-4} y1={4} fns={[{ f: safe((x) => 1 / (x - 3) + 2 / (x + 3)) }, ...(beat >= 1 ? [{ f: safe((x: number) => 4 / (x * x - 9)), color: C.secant }] : [])]}>
              {(plot) => beat >= 2 && <VLine plot={plot} x={7 / 3} color={C.point} />}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · comprobar",
          title: "Una solución que sobra",
          say: "Al quitar denominadores pueden aparecer soluciones que anulan un denominador. Hay que comprobarlas en la ecuación original.",
          doubt: ["¿Por qué aparecen?", "Porque al multiplicar por algo que vale 0 se pierde la información de que ese valor estaba prohibido."],
          text: [<Formula key="0" tex="\dfrac{x^2}{x - 3} = \dfrac{9}{x - 3}" />, <p key="1">x² = 9: x = 3 o x = −3.</p>, <p key="2">x = 3 anula el denominador: solo vale x = −3.</p>],
          draw: (beat) => (
            <Graph label="Solo se cortan en x = −3" y0={-8} y1={8} fns={[{ f: safe((x) => (x * x) / (x - 3)) }, { f: safe((x) => 9 / (x - 3)), color: C.secant }]}>
              {(plot) => (
                <>
                  {beat >= 1 && <VLine plot={plot} x={3} color={C.muted} />}
                  {beat >= 2 && <circle cx={plot.x(-3)} cy={plot.y(-1.5)} r={7} fill={C.point} pointerEvents="none" />}
                </>
              )}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · sin solución",
          title: "Cuando no hay solución",
          say: "Si al operar sale una igualdad imposible, como 1 = 0, ningún valor cumple la ecuación: las dos gráficas no se cortan.",
          doubt: ["¿Y si sale 0 = 0?", "Entonces la cumplen todos los valores permitidos."],
          text: [<Formula key="0" tex="\dfrac{x}{x + 1} + \dfrac{1}{x} = 1" />, <p key="1">Se llega a x² + x + 1 = x² + x.</p>, <p key="2">1 = 0: sin solución.</p>],
          draw: () => (
            <Graph label="Las gráficas no se cortan" y0={-3} y1={5} fns={[{ f: safe((x) => x / (x + 1) + 1 / x) }, { f: () => 1, color: C.secant }]} />
          ),
        },
      ]}
      reto={{
        title: "donde se cortan los dos miembros",
        say: "Las curvas son los dos miembros de 5/(x − 1) = 3/(x + 1). Mueve la recta vertical hasta la solución.",
        hint: "Multiplica en cruz: 5(x + 1) = 3(x − 1).",
        lead: (
          <>
            Azul: <strong>5/(x − 1)</strong>. Naranja: <strong>3/(x + 1)</strong>. Arrastra la recta vertical hasta la <strong>solución</strong> de la ecuación.
          </>
        ),
        draw: (s, set, ink) => (
          <Graph label="Reto: ecuación racional" y0={-5} y1={5} x0={-6} x1={5} fns={[{ f: safe((x) => 5 / (x - 1)) }, { f: safe((x) => 3 / (x + 1)), color: C.secant }]}>
            {(plot) => (
              <>
                <VLine plot={plot} x={s.x} color={ink} />
                <HHandle plot={plot} x={s.x} y={-4.4} label="Recta vertical" color={ink} lo={-5} hi={5} onChange={(x) => set((q) => ({ ...q, x }))} />
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

/* ── n1b-123 · Ecuaciones radicales ── */
type S123 = { x: number; checked: boolean };
export function Q123Radicales() {
  return (
    <FnLesson<S123>
      id="n1b-123"
      title="Ecuaciones radicales"
      initial={{ x: 0, checked: false }}
      validate={(raw) => ({ x: ci((raw as Partial<S123>)?.x, 0, -5, 5), checked: (raw as Partial<S123>)?.checked === true })}
      check={(s) => checkRadical(s.x)}
      theory={[
        {
          eyebrow: "Explicar · método",
          title: "Aislar el radical y elevar al cuadrado",
          say: "Se deja la raíz sola en un miembro y se elevan los dos al cuadrado. Al final se comprueba cada solución.",
          doubt: ["¿Y si hay dos raíces?", "Se aísla una, se eleva, y si queda otra se repite."],
          text: [<Formula key="0" tex="\sqrt{2x + 1} + 1 = x" />, <Formula key="1" tex="2x + 1 = (x - 1)^2" />, <p key="2">x = 0 o x = 4; solo vale x = 4.</p>],
          draw: (beat) => (
            <Graph label="Raíz más uno frente a la recta" y0={-2} y1={6} x0={-1} x1={7} fns={[{ f: (x) => (x >= -0.5 ? Math.sqrt(2 * x + 1) + 1 : NaN) }, { f: (x) => x, color: C.secant }]}>
              {(plot) => beat >= 2 && <circle cx={plot.x(4)} cy={plot.y(4)} r={7} fill={C.point} pointerEvents="none" />}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · soluciones falsas",
          title: "Por qué hay que comprobar",
          say: "Al elevar al cuadrado, √A = B y −√A = B dan la misma ecuación. Las soluciones de la segunda se cuelan: son falsas.",
          doubt: ["¿Cómo se ve en la gráfica?", "La solución falsa es un corte con la rama negativa, −√A, que no forma parte de la ecuación."],
          text: [<Formula key="0" tex="\sqrt{x + 6} = x" />, <p key="1">x + 6 = x²: x = 3 o x = −2.</p>, <p key="2">√4 = 2 ≠ −2: x = −2 es falsa.</p>],
          draw: (beat) => (
            <Graph label="Rama positiva y negativa de la raíz" y0={-4} y1={4} x0={-6} x1={5} fns={[{ f: (x) => (x >= -6 ? Math.sqrt(x + 6) : NaN) }, { f: (x) => x, color: C.secant }, ...(beat >= 1 ? [{ f: (x: number) => (x >= -6 ? -Math.sqrt(x + 6) : NaN), color: C.muted, dashed: true }] : [])]}>
              {(plot) => beat >= 2 && <circle cx={plot.x(-2)} cy={plot.y(-2)} r={7} fill="none" stroke={C.derivative} strokeWidth={2.6} pointerEvents="none" />}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · dos radicales",
          title: "Elevar dos veces",
          say: "Con dos raíces, tras el primer cuadrado sigue quedando una: se aísla y se eleva otra vez. Cuidado con el doble producto.",
          doubt: ["¿Qué doble producto?", "(a + √b)² = a² + 2a√b + b: no se puede olvidar el término del medio."],
          text: [<Formula key="0" tex="\sqrt{x + 4} - \sqrt{x - 1} = 1" />, <Formula key="1" tex="4 = 2\sqrt{x - 1}" />, <p key="2">x = 5. Comprobación: 3 − 2 = 1.</p>],
          draw: () => <Graph label="Diferencia de dos raíces" y0={-1} y1={3} x0={0} x1={10} fns={[{ f: (x) => (x >= 1 ? Math.sqrt(x + 4) - Math.sqrt(x - 1) : NaN) }, { f: () => 1, color: C.secant }]} />,
        },
      ]}
      reto={{
        title: "la solución de √(x + 6) = x",
        say: "Mueve la recta vertical hasta la solución válida de √(x + 6) = x.",
        hint: "Al elevar al cuadrado salen dos candidatas. Comprueba cuál cumple la ecuación original.",
        lead: (
          <>
            Azul: <strong>√(x + 6)</strong>. Naranja: <strong>y = x</strong>. Arrastra la recta vertical hasta la <strong>solución válida</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Graph label="Reto: ecuación radical" y0={-4} y1={5} x0={-6} x1={5} fns={[{ f: (x) => (x >= -6 ? Math.sqrt(x + 6) : NaN) }, { f: (x) => x, color: C.secant }]}>
            {(plot) => (
              <>
                <VLine plot={plot} x={s.x} color={ink} />
                <HHandle plot={plot} x={s.x} y={-3.5} label="Recta vertical" color={ink} lo={-5} hi={5} onChange={(x) => set((q) => ({ ...q, x }))} />
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

/* ── n1b-124 · Ecuaciones exponenciales y logarítmicas ── */
type S124 = { x: number; checked: boolean };
export function Q124Exponenciales() {
  return (
    <FnLesson<S124>
      id="n1b-124"
      title="Ecuaciones exponenciales y logarítmicas"
      initial={{ x: 0, checked: false }}
      validate={(raw) => ({ x: ci((raw as Partial<S124>)?.x, 0, -3, 4), checked: (raw as Partial<S124>)?.checked === true })}
      check={(s) => checkExponencial(s.x)}
      theory={[
        {
          eyebrow: "Explicar · igualar bases",
          title: "Ecuaciones exponenciales",
          say: "La incógnita está en un exponente. Si los dos miembros se escriben como potencias de la misma base, se igualan los exponentes.",
          doubt: ["¿Y si no se puede?", "Se toman logaritmos: x = log b / log a."],
          text: [<Formula key="0" tex="3^{x + 1} = 81" />, <Formula key="1" tex="81 = 3^4" />, <p key="2">x + 1 = 4: x = 3.</p>],
          draw: (beat) => (
            <Graph label="3 elevado a x + 1 frente a 81" y0={0} y1={100} x0={-1} x1={4} fns={[{ f: (x) => 3 ** (x + 1) }, { f: () => 81, color: C.secant }]}>
              {(plot) => beat >= 2 && <VLine plot={plot} x={3} color={C.point} />}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · cambio de variable",
          title: "Varias potencias de la misma base",
          say: "Si aparecen 2ˣ⁺² y 2ˣ, se escribe 2ˣ⁺² = 4 · 2ˣ y se cambia t = 2ˣ: queda una ecuación algebraica.",
          doubt: ["¿Y si sale t negativo?", "Se descarta: 2ˣ es siempre positivo."],
          text: [<Formula key="0" tex="4^x - 3\cdot 2^x - 4 = 0" />, <p key="1">t = 2ˣ: t² − 3t − 4 = 0, t = 4 o t = −1.</p>, <p key="2">2ˣ = 4: x = 2 (t = −1 no vale).</p>],
          draw: () => <Graph label="Cuatro elevado a x menos tres por dos elevado a x menos cuatro" y0={-6} y1={10} x0={-3} x1={4} fns={[{ f: (x) => 4 ** x - 3 * 2 ** x - 4 }]} />,
        },
        {
          eyebrow: "Explicar · logaritmos",
          title: "Ecuaciones logarítmicas",
          say: "Con las propiedades se llega a log A = log B y entonces A = B. Al final se comprueba que los argumentos son positivos.",
          doubt: ["¿Por qué positivos?", "El logaritmo solo existe para números mayores que 0."],
          text: [<Formula key="0" tex="\log x + \log(x - 3) = 1" />, <p key="1">x(x − 3) = 10: x = 5 o x = −2.</p>, <p key="2">Con −2 los argumentos son negativos: vale x = 5.</p>],
          draw: () => <Graph label="Suma de logaritmos frente a 1" y0={-2} y1={2} x0={2} x1={9} fns={[{ f: (x) => (x > 3 ? Math.log10(x) + Math.log10(x - 3) : NaN) }, { f: () => 1, color: C.secant }]} />,
        },
      ]}
      reto={{
        title: "2ˣ⁺² + 2ˣ = 20",
        say: "La curva es el primer miembro y la recta horizontal, el 20. Mueve la recta vertical hasta la solución.",
        hint: "2ˣ⁺² = 4 · 2ˣ. Cambia t = 2ˣ.",
        lead: (
          <>
            Azul: <strong>2ˣ⁺² + 2ˣ</strong>. Naranja: <strong>y = 20</strong>. Arrastra la recta vertical hasta la <strong>solución</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Graph label="Reto: ecuación exponencial" y0={0} y1={40} x0={-3} x1={4} fns={[{ f: (x) => 5 * 2 ** x }, { f: () => 20, color: C.secant }]}>
            {(plot) => (
              <>
                <VLine plot={plot} x={s.x} color={ink} />
                <HHandle plot={plot} x={s.x} y={3} label="Recta vertical" color={ink} lo={-3} hi={4} onChange={(x) => set((q) => ({ ...q, x }))} />
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

/* ── n1b-125 · Sistemas no lineales y comprobación gráfica ── */
type S125 = { xs: number[]; checked: boolean };
export function Q125Sistemas() {
  return (
    <FnLesson<S125>
      id="n1b-125"
      title="Sistemas no lineales y comprobación gráfica"
      initial={{ xs: [-3, 3], checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<S125>;
        return { xs: [ci(r.xs?.[0], -3, -3, 3), ci(r.xs?.[1], 3, -3, 3)], checked: r.checked === true };
      }}
      check={(s) => checkCortes(s.xs)}
      theory={[
        {
          eyebrow: "Explicar · sustitución",
          title: "Sustitución en un sistema no lineal",
          say: "Si una ecuación no es de primer grado, el sistema es no lineal. Se despeja una incógnita en la ecuación más sencilla y se sustituye.",
          doubt: ["¿Cuántas soluciones puede tener?", "Varias: cada punto de corte de las dos gráficas."],
          text: [<Formula key="0" tex="\begin{cases} x^2 + y^2 = 25 \\ x + y = 7 \end{cases}" />, <p key="1">y = 7 − x: x² − 7x + 12 = 0.</p>, <p key="2">(3, 4) y (4, 3).</p>],
          draw: (beat) => (
            <Graph label="Circunferencia y recta" y0={-6} y1={8} x0={-6} x1={8} fns={[{ f: circleUp(5) }, { f: circleDown(5) }, ...(beat >= 1 ? [{ f: (x: number) => 7 - x, color: C.secant }] : [])]}>
              {(plot) => beat >= 2 && <Dots plot={plot} pts={[[3, 4], [4, 3]]} color={C.point} r={7} />}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · número de soluciones",
          title: "Dos, una o ninguna",
          say: "Una recta y una circunferencia pueden cortarse en dos puntos, ser tangentes (uno) o no tocarse (ninguno).",
          doubt: ["¿Cómo se nota al resolver?", "La ecuación de segundo grado tiene dos raíces, una doble o ninguna real."],
          text: [<p key="0">y = 3: dos puntos.</p>, <p key="1">y = 5: un punto, (0, 5).</p>, <p key="2">y = 6: ninguno (x² = −11).</p>],
          draw: (beat) => (
            <Graph label="Rectas horizontales y circunferencia" y0={-6} y1={7} x0={-7} x1={7} fns={[{ f: circleUp(5) }, { f: circleDown(5) }, { f: () => [3, 5, 6][Math.min(beat, 2)]!, color: C.secant }]} />
          ),
        },
        {
          eyebrow: "Explicar · hipérbola",
          title: "Con una hipérbola",
          say: "xy = 6 es una hipérbola. Con x + y = 5, al sustituir queda x² − 5x + 6 = 0.",
          doubt: ["¿Por qué dos soluciones simétricas?", "El sistema no cambia al intercambiar x e y."],
          text: [<Formula key="0" tex="\begin{cases} xy = 6 \\ x + y = 5 \end{cases}" />, <p key="1">x(5 − x) = 6.</p>, <p key="2">(2, 3) y (3, 2).</p>],
          draw: (beat) => (
            <Graph label="Hipérbola y recta" y0={-1} y1={7} x0={-1} x1={7} fns={[{ f: safe((x) => 6 / x) }, { f: (x) => 5 - x, color: C.secant }]}>
              {(plot) => beat >= 2 && <Dots plot={plot} pts={[[2, 3], [3, 2]]} color={C.point} r={7} />}
            </Graph>
          ),
        },
      ]}
      reto={{
        title: "las soluciones de y = x², y = x + 2",
        say: "Desliza los dos puntos por la recta hasta los dos cortes con la parábola: son las soluciones del sistema.",
        hint: "x² = x + 2.",
        lead: (
          <>
            Desliza los dos <strong>puntos</strong> por la recta <strong>y = x + 2</strong> hasta los <strong>cortes con y = x²</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Graph label="Reto: sistema no lineal" y0={-1} y1={7} x0={-3} x1={3} fns={[{ f: (x) => x * x }, { f: (x) => x + 2, color: C.secant }]}>
            {(plot) =>
              s.xs.map((x, i) => (
                <DraggablePoint key={i} x={plot.x(x)} y={plot.y(x + 2)} label={`Punto ${i + 1}`} color={ink} step={unitX(plot)} onMove={(mx) => set((q) => ({ ...q, xs: q.xs.map((w, k) => (k === i ? Math.max(-3, Math.min(3, Math.round(plot.unx(mx)))) : w)) }))} />
              ))
            }
          </Graph>
        ),
      }}
    />
  );
}

/* ── n1b-126 · Función parte entera ── */
type S126 = { h: number[]; checked: boolean };
const Step = ({ plot, k, h, color }: { plot: Plot; k: number; h: number; color: string }) => (
  <g pointerEvents="none">
    <line x1={plot.x(k)} x2={plot.x(k + 1)} y1={plot.y(h)} y2={plot.y(h)} stroke={color} strokeWidth={3} />
    <circle cx={plot.x(k)} cy={plot.y(h)} r={5} fill={color} />
    <circle cx={plot.x(k + 1)} cy={plot.y(h)} r={5} fill="#fff" stroke={color} strokeWidth={2.2} />
  </g>
);
export function Q126ParteEntera() {
  return (
    <FnLesson<S126>
      id="n1b-126"
      title="Función parte entera"
      initial={{ h: [0, 0, 0, 0, 0], checked: false }}
      validate={(raw) => ({ h: Array.from({ length: 5 }, (_, i) => ci((raw as Partial<S126>)?.h?.[i], 0, -3, 3)), checked: (raw as Partial<S126>)?.checked === true })}
      check={(s) => checkEscalera(s.h)}
      theory={[
        {
          eyebrow: "Explicar · definición",
          title: "Parte entera de un número",
          say: "La parte entera de x, [x], es el mayor entero que no supera a x.",
          doubt: ["¿[−2,7] es −2?", "No: −2 es mayor que −2,7. El mayor entero que no lo supera es −3."],
          text: [<p key="0">[2] = 2; [2,3] = 2.</p>, <p key="1">[0,3] = 0.</p>, <p key="2">[−0,3] = −1; [−2,7] = −3.</p>],
          draw: (beat) => (
            <Graph label="Números y su parte entera" y0={-1} y1={1} x0={-4} x1={4}>
              {(plot) => (
                <g pointerEvents="none">
                  {[
                    [2.3, 2],
                    [0.3, 0],
                    [-2.7, -3],
                  ]
                    .slice(0, beat + 1)
                    .map(([v, k]) => (
                      <g key={v}>
                        <circle cx={plot.x(v!)} cy={plot.y(0)} r={6} fill={C.curve} />
                        <path d={`M${plot.x(v!)},${plot.y(0) - 10} Q${(plot.x(v!) + plot.x(k!)) / 2},${plot.y(0.7)} ${plot.x(k!)},${plot.y(0) - 10}`} fill="none" stroke={C.point} strokeWidth={2} />
                        <circle cx={plot.x(k!)} cy={plot.y(0)} r={6} fill={C.point} />
                      </g>
                    ))}
                </g>
              )}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · escalera",
          title: "Una función escalonada",
          say: "En cada intervalo [k, k + 1) la función vale k. La gráfica es una escalera con el extremo izquierdo cerrado y el derecho abierto.",
          doubt: ["¿Es continua?", "En cada entero da un salto: no es continua en ningún entero."],
          text: [<p key="0">[k, k + 1): vale k.</p>, <p key="1">● cerrado a la izquierda.</p>, <p key="2">○ abierto a la derecha.</p>],
          draw: () => (
            <Graph label="Gráfica de la parte entera" y0={-4} y1={4} x0={-4} x1={4}>
              {(plot) => [-4, -3, -2, -1, 0, 1, 2, 3].map((k) => <Step key={k} plot={plot} k={k} h={k} color={C.curve} />)}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · tarifas",
          title: "Por hora o fracción",
          say: "Una tarifa «por hora o fracción» redondea hacia arriba: es el techo, ⌈x⌉. Si x no es entero, ⌈x⌉ = [x] + 1.",
          doubt: ["¿Y 3 horas justas?", "Se pagan 3: si x es entero, ⌈x⌉ = x."],
          text: [<p key="0">1,50 € por hora o fracción.</p>, <p key="1">3 h 10 min → 4 horas.</p>, <Formula key="2" tex="4\cdot 1{,}50 = 6\ €" />],
          draw: () => (
            <Graph label="Precio del aparcamiento" y0={0} y1={8} x0={0} x1={5} xLabel="horas" yLabel="€">
              {(plot) =>
                [0, 1, 2, 3, 4].map((k) => (
                  <g key={k} pointerEvents="none">
                    <line x1={plot.x(k)} x2={plot.x(k + 1)} y1={plot.y(1.5 * (k + 1))} y2={plot.y(1.5 * (k + 1))} stroke={C.secant} strokeWidth={3} />
                    <circle cx={plot.x(k)} cy={plot.y(1.5 * (k + 1))} r={5} fill="#fff" stroke={C.secant} strokeWidth={2} />
                    <circle cx={plot.x(k + 1)} cy={plot.y(1.5 * (k + 1))} r={5} fill={C.secant} />
                  </g>
                ))
              }
            </Graph>
          ),
        },
      ]}
      reto={{
        title: "la escalera de [x]",
        say: "Sube o baja cada escalón hasta dibujar la gráfica de y = [x] entre −2 y 3.",
        hint: "En [−2, −1) todos los x tienen parte entera −2.",
        lead: (
          <>
            Arrastra cada <strong>escalón</strong> hasta su altura para dibujar <strong>y = [x]</strong> en [−2, 3).
          </>
        ),
        draw: (s, set, ink) => (
          <Graph label="Reto: escalera de la parte entera" y0={-4} y1={4} x0={-3} x1={4}>
            {(plot) =>
              s.h.map((h, i) => (
                <g key={i}>
                  <Step plot={plot} k={i - 2} h={h} color={ink} />
                  <VHandle plot={plot} x={i - 1.5} y={h} label={`Escalón [${i - 2}, ${i - 1})`} color={ink} lo={-3} hi={3} onChange={(v) => set((q) => ({ ...q, h: q.h.map((w, k) => (k === i ? v : w)) }))} />
                </g>
              ))
            }
          </Graph>
        ),
      }}
    />
  );
}

/* ── n1b-127 · Interpolación y extrapolación ── */
type S127 = { y0: number; y6: number; checked: boolean };
export function Q127Interpolacion() {
  return (
    <FnLesson<S127>
      id="n1b-127"
      title="Interpolación y extrapolación"
      initial={{ y0: 6, y6: 6, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<S127>;
        return { y0: ci(r.y0, 6, 0, 10), y6: ci(r.y6, 6, 0, 10), checked: r.checked === true };
      }}
      check={(s) => checkInterpola(s.y0, s.y6)}
      theory={[
        {
          eyebrow: "Explicar · lineal",
          title: "Unir dos puntos con una recta",
          say: "Con dos datos se traza la recta que los une y se usa para estimar otros valores. Interpolar es estimar dentro del intervalo; extrapolar, fuera.",
          doubt: ["¿Cuál es más fiable?", "Interpolar: fuera de los datos nadie garantiza que la tendencia siga."],
          text: [<p key="0">6 mg → 63 %; 7 mg → 66,5 %.</p>, <Formula key="1" tex="y = 3{,}5x + 42" />, <p key="2">7,3 mg → 67,55 %: extrapolación.</p>],
          draw: (beat) => (
            <Graph label="Curaciones según la dosis" y0={60} y1={70} x0={5} x1={8} xLabel="mg" yLabel="%" fns={beat >= 1 ? [{ f: (x) => 3.5 * x + 42, color: C.secant }] : []}>
              {(plot) => (
                <>
                  <Dots plot={plot} pts={[[6, 63], [7, 66.5]]} r={6} />
                  {beat >= 2 && <circle cx={plot.x(7.3)} cy={plot.y(67.55)} r={7} fill="none" stroke={C.point} strokeWidth={2.4} pointerEvents="none" />}
                </>
              )}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · cuadrática",
          title: "Una parábola por tres puntos",
          say: "Con tres datos se puede ajustar una parábola y = ax² + bx + c: se resuelve un sistema de tres ecuaciones.",
          doubt: ["¿Por qué una parábola?", "Si los datos se curvan, una recta se queda corta."],
          text: [<p key="0">(6, 63), (7, 66,5), (8, 69,1).</p>, <Formula key="1" tex="y = -0{,}45x^2 + 9{,}35x + 23{,}1" />, <p key="2">6,4 mg → 64,51 %.</p>],
          draw: (beat) => (
            <Graph label="Parábola por tres puntos" y0={60} y1={72} x0={5} x1={9} xLabel="mg" yLabel="%" fns={beat >= 1 ? [{ f: (x) => -0.45 * x * x + 9.35 * x + 23.1 }] : []}>
              {(plot) => <Dots plot={plot} pts={[[6, 63], [7, 66.5], [8, 69.1]]} r={6} color={C.secant} />}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · diferencias",
          title: "Diferencias sucesivas",
          say: "Con x en progresión aritmética se restan valores consecutivos de y. Si las diferencias de orden n son constantes, los datos son de un polinomio de grado n.",
          doubt: ["¿Y si las primeras ya son iguales?", "Entonces es una recta."],
          text: [<p key="0">y = 3, 8, 15, 24, 35.</p>, <p key="1">Primeras: 5, 7, 9, 11. Segundas: 2, 2, 2.</p>, <Formula key="2" tex="y = x^2 + 2x" />],
          draw: (beat) => (
            <Graph label="Datos de grado dos" y0={0} y1={40} x0={0} x1={6} fns={beat >= 2 ? [{ f: (x) => x * x + 2 * x, color: C.secant }] : []}>
              {(plot) => <Dots plot={plot} pts={[1, 2, 3, 4, 5].map((x) => [x, x * x + 2 * x])} r={6} />}
            </Graph>
          ),
        },
      ]}
      reto={{
        title: "la recta de interpolación",
        say: "Mueve los extremos de la recta hasta que pase por los dos datos. Al acertar verás una interpolación y una extrapolación.",
        hint: "Entre (2, 4) y (4, 6), la recta sube 1 por cada 1 que avanza.",
        lead: (
          <>
            Datos: <strong>(2, 4)</strong> y <strong>(4, 6)</strong>. Arrastra los extremos de la recta hasta que pase por los dos.
          </>
        ),
        draw: (s, set, ink, solved) => (
          <Graph label="Reto: interpolación lineal" y0={0} y1={10} x0={0} x1={8} fns={[{ f: (x) => s.y0 + ((s.y6 - s.y0) / 6) * x, color: ink }]}>
            {(plot) => (
              <>
                <Dots plot={plot} pts={[[2, 4], [4, 6]]} r={6} />
                {solved && (
                  <>
                    <circle cx={plot.x(3)} cy={plot.y(5)} r={7} fill="none" stroke={C.tangent} strokeWidth={2.4} pointerEvents="none" />
                    <Label plot={plot} x={3.2} y={4.4} text="interpola: 5" color={C.tangent} />
                    <circle cx={plot.x(7)} cy={plot.y(9)} r={7} fill="none" stroke={C.derivative} strokeWidth={2.4} pointerEvents="none" />
                    <Label plot={plot} x={6.8} y={9.4} text="extrapola: 9" color={C.derivative} anchor="end" />
                  </>
                )}
                <VHandle plot={plot} x={0} y={s.y0} label="Recta en x = 0" color={ink} lo={0} hi={10} onChange={(y0) => set((q) => ({ ...q, y0 }))} />
                <VHandle plot={plot} x={6} y={s.y6} label="Recta en x = 6" color={ink} lo={0} hi={10} onChange={(y6) => set((q) => ({ ...q, y6 }))} />
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

/* ── n1b-128 · Regresión cuadrática y coeficiente de determinación ── */
type S128 = { h: number; k: number; checked: boolean };
export function Q128Cuadratica() {
  const lineFit = (() => {
    const n = PTS128.length;
    const mx = PTS128.reduce((a, [x]) => a + x, 0) / n;
    const my = PTS128.reduce((a, [, y]) => a + y, 0) / n;
    const b = PTS128.reduce((a, [x, y]) => a + (x - mx) * (y - my), 0) / PTS128.reduce((a, [x]) => a + (x - mx) ** 2, 0);
    return (x: number) => my + b * (x - mx);
  })();
  return (
    <FnLesson<S128>
      id="n1b-128"
      title="Regresión cuadrática y coeficiente de determinación"
      initial={{ h: 1, k: 4, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<S128>;
        return { h: ci(r.h, 1, 0, 6), k: ci(r.k, 4, 0, 8), checked: r.checked === true };
      }}
      check={(s) => checkCuadratica(s.h, s.k)}
      theory={[
        {
          eyebrow: "Explicar · R²",
          title: "Coeficiente de determinación",
          say: "R² es la parte de la variabilidad de Y que explica el modelo. Para la recta de regresión, R² = r².",
          doubt: ["¿r = 0,75 es mucho?", "R² = 0,5625: la recta solo explica un 56 % de la variabilidad."],
          text: [<Formula key="0" tex="R^2 = r^2 \qquad 0 \le R^2 \le 1" />, <p key="1">R² = 1: ajuste perfecto.</p>, <p key="2">r = −0,8 → R² = 0,64: explica un 64 %.</p>],
          draw: (beat) => (
            <Graph label="Nube con su recta" y0={0} y1={8} x0={0} x1={8} fns={beat >= 1 ? [{ f: (x) => 1 + 0.8 * x, color: C.secant }] : []}>
              {(plot) => <Dots plot={plot} pts={[[1, 2.4], [2, 2.1], [3, 4.1], [4, 3.6], [5, 5.6], [6, 5], [7, 6.9]]} />}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · predicción",
          title: "Predecir con la recta",
          say: "Con R² cerca de 1, la recta explica casi todo y las predicciones dentro del rango de datos son fiables.",
          doubt: ["¿Y fuera del rango?", "Sigue siendo una extrapolación: menos fiable aunque R² sea alto."],
          text: [<Formula key="0" tex="y = 0{,}026 + 0{,}576\,x" />, <p key="1">r = 0,99, R² ≈ 0,98.</p>, <p key="2">Renta 7,56 → gasto ≈ 4,38 millones.</p>],
          draw: () => (
            <Graph label="Gasto según la renta" y0={0} y1={6} x0={0} x1={9} fns={[{ f: (x) => 0.026 + 0.576 * x, color: C.secant }]}>
              {(plot) => <Dots plot={plot} pts={[[2, 1.2], [3, 1.8], [4.5, 2.6], [5.5, 3.2], [7, 4.1], [8, 4.6]]} />}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · parábola",
          title: "Cuando la nube se curva",
          say: "Si los puntos bajan y luego suben, una recta no sirve. La regresión cuadrática ajusta una parábola por mínimos cuadrados.",
          doubt: ["¿Entonces la parábola es siempre mejor?", "Ajusta igual o mejor a los datos, pero fuera de ellos puede disparatar."],
          text: [<p key="0">Recta: R² ≈ {es(r2(lineFit), 2)}.</p>, <p key="1">Parábola: R² ≈ {es(r2((x) => (x - 3) ** 2 + 1), 2)}.</p>, <Note key="2" tone="red">Más curva no es más verdad.</Note>],
          draw: (beat) => (
            <Graph label="Recta y parábola sobre una nube curva" y0={0} y1={11} x0={-0.5} x1={6.5} fns={[{ f: lineFit, color: C.muted }, ...(beat >= 1 ? [{ f: (x: number) => (x - 3) ** 2 + 1, color: C.secant }] : [])]}>
              {(plot) => <Dots plot={plot} pts={PTS128} />}
            </Graph>
          ),
        },
      ]}
      reto={{
        title: "ajustar una parábola",
        say: "La parábola es y = (x − h)² + k. Mueve el vértice hasta que se ajuste a la nube. Mira cómo sube R².",
        hint: "El vértice va donde la nube deja de bajar y empieza a subir, a la altura de los puntos más bajos.",
        lead: (
          <>
            Arrastra el <strong>vértice</strong> de y = (x − h)² + k hasta ajustar la nube. R² se calcula en directo.
          </>
        ),
        draw: (s, set, ink) => (
          <Graph label="Reto: regresión cuadrática" y0={0} y1={11} x0={-0.5} x1={6.5} fns={[{ f: (x) => (x - s.h) ** 2 + s.k, color: ink }]}>
            {(plot) => (
              <>
                <Dots plot={plot} pts={PTS128} />
                <HLine plot={plot} y={s.k} color={`${ink}55`} />
                <Hole plot={plot} x={s.h} y={s.k} color={ink} />
                <Label plot={plot} x={6.3} y={10.4} text={`R² ≈ ${es(r2((x) => (x - s.h) ** 2 + s.k), 3)}`} color={ink} anchor="end" />
                <HHandle plot={plot} x={s.h} y={0.4} label="Eje del vértice" color={ink} lo={0} hi={6} onChange={(h) => set((q) => ({ ...q, h }))} />
                <VHandle plot={plot} x={s.h} y={s.k} label="Altura del vértice" color={ink} lo={0} hi={8} onChange={(k) => set((q) => ({ ...q, k }))} />
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

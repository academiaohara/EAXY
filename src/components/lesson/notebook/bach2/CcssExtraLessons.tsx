"use client";

import { Formula, Note } from "../primitives";
import { C } from "../kit";
import { FnLesson, Graph, safe } from "../bach1/FuncionesLessons";
import { GridHandle2 } from "../bach1/FuncionesLessons2";
import { ci } from "../bach1/LimitesLessons";
import { BLUE, T } from "../bach1/ProbabilidadLessons";
import { LEVEL, Slider } from "./MatricesLessons";
import { G, Line2 } from "./ProgLinealLessons";
import { checkEquivalente, checkExpTrig, checkRecta2x2, es } from "./ccss2b";

type P2 = [number, number];
const isBool = (v: unknown) => v === true;
const pt = (v: unknown, fb: P2, box: [number, number, number, number]): P2 => {
  const a = Array.isArray(v) ? v : [];
  return [ci(a[0], fb[0], box[0], box[1]), ci(a[1], fb[1], box[2], box[3])];
};
const Dot = ({ x, y, color }: { x: number; y: number; color: string }) => <circle cx={x} cy={y} r={6} fill={color} pointerEvents="none" />;

/* ── n2b-160 · Repaso: sistemas de dos ecuaciones ── */
type S160 = { a: P2; b: P2; checked: boolean };
const BOX160: [number, number, number, number] = [0, 7, 0, 8];
export function Cc160Sistemas() {
  return (
    <FnLesson<S160>
      id="n2b-160"
      level={LEVEL}
      title="Repaso: sistemas de dos ecuaciones"
      initial={{ a: [1, 4], b: [5, 1], checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<S160>;
        return { a: pt(r.a, [1, 4], BOX160), b: pt(r.b, [5, 1], BOX160), checked: isBool(r.checked) };
      }}
      check={(s) => checkRecta2x2(s.a, s.b)}
      theory={[
        {
          eyebrow: "Explicar · rectas",
          title: "Resolver y mirar",
          say: "Una ecuación ax + by = c es una recta. Resolver un sistema de dos ecuaciones es buscar los puntos que están en las dos rectas a la vez.",
          doubt: ["¿x + y = 5 y x − y = 1?", "Sumando, 2x = 6: x = 3 e y = 2. Las rectas se cortan en (3, 2)."],
          text: [<Formula key="0" tex="\begin{cases} x + y = 5 \\ x - y = 1 \end{cases}" />, <p key="1">2x = 6, x = 3.</p>, <p key="2">y = 2.</p>],
          draw: () => (
            <G label="Dos rectas que se cortan">
              {(plot) => (
                <>
                  <Line2 plot={plot} a={1} b={1} c={5} />
                  <Line2 plot={plot} a={1} b={-1} c={1} color={BLUE} />
                  <Dot x={plot.x(3)} y={plot.y(2)} color={C.point} />
                </>
              )}
            </G>
          ),
        },
        {
          eyebrow: "Explicar · casos",
          title: "Tres posibilidades",
          say: "Si las rectas se cortan, hay una solución (compatible determinado). Si coinciden, infinitas (indeterminado). Si son paralelas, ninguna (incompatible).",
          doubt: ["¿x + y = 3 y 2x + 2y = 6?", "Es la misma recta: infinitas soluciones."],
          text: [<p key="0">Se cortan: una solución.</p>, <p key="1">Coinciden: infinitas.</p>, <p key="2">Paralelas: ninguna.</p>],
          draw: (beat) => (
            <G label="Casos de dos rectas">
              {(plot) => (
                <>
                  <Line2 plot={plot} a={1} b={1} c={4} />
                  {beat === 0 && <Line2 plot={plot} a={1} b={-1} c={0} color={BLUE} />}
                  {beat === 1 && <Line2 plot={plot} a={2} b={2} c={8} color={BLUE} dashed />}
                  {beat >= 2 && <Line2 plot={plot} a={1} b={1} c={7} color={BLUE} />}
                </>
              )}
            </G>
          ),
        },
        {
          eyebrow: "Explicar · métodos",
          title: "Sustitución, igualación y reducción",
          say: "Los tres métodos llegan a la misma solución. Reducción (sumar o restar las ecuaciones) es la idea que se generaliza en el método de Gauss.",
          doubt: ["¿2x + y = 7 y x − y = 2?", "Sumando: 3x = 9, x = 3 e y = 1."],
          text: [<p key="0">Reducción: 3x = 9.</p>, <p key="1">x = 3.</p>, <p key="2">y = 1.</p>],
          draw: () => (
            <G label="Solución (3, 1)">
              {(plot) => (
                <>
                  <Line2 plot={plot} a={2} b={1} c={7} />
                  <Line2 plot={plot} a={1} b={-1} c={2} color={BLUE} />
                  <Dot x={plot.x(3)} y={plot.y(1)} color={C.point} />
                </>
              )}
            </G>
          ),
        },
      ]}
      reto={{
        title: "dibujar la segunda recta",
        say: "La recta 2x + y = 7 ya está dibujada. Coloca dos puntos que cumplan x − y = 2 para trazar la segunda: la solución del sistema aparecerá en el corte.",
        hint: "Prueba con x = 2 y con x = 5.",
        lead: (
          <>
            Con 2x + y = 7 dibujada, traza <strong>x − y = 2</strong> con dos puntos.
          </>
        ),
        draw: (s, set, ink, solved) => {
          const [ax, ay] = s.a;
          const [bx, by] = s.b;
          return (
            <G label="Reto: sistema de dos ecuaciones">
              {(plot) => (
                <>
                  <Line2 plot={plot} a={2} b={1} c={7} />
                  <Line2 plot={plot} a={ay - by} b={bx - ax} c={(ay - by) * ax + (bx - ax) * ay} color={ink} />
                  {solved && <Dot x={plot.x(3)} y={plot.y(1)} color={C.point} />}
                  {solved && (
                    <T x={plot.x(3) + 30} y={plot.y(1) - 10} size={13} bold color={C.point}>
                      (3, 1)
                    </T>
                  )}
                  <GridHandle2 plot={plot} p={s.a} label="Primer punto" color={ink} box={BOX160} onChange={(p) => set((q) => ({ ...q, a: p }))} />
                  <GridHandle2 plot={plot} p={s.b} label="Segundo punto" color={ink} box={BOX160} onChange={(p) => set((q) => ({ ...q, b: p }))} />
                </>
              )}
            </G>
          );
        },
      }}
    />
  );
}

/* ── n2b-161 · Sistemas equivalentes ── */
type SK = { k: number; checked: boolean };
export function Cc161Equivalentes() {
  return (
    <FnLesson<SK>
      id="n2b-161"
      level={LEVEL}
      title="Sistemas equivalentes"
      initial={{ k: -2, checked: false }}
      validate={(raw) => ({ k: ci((raw as Partial<SK>)?.k, -2, -3, 3), checked: isBool((raw as Partial<SK>)?.checked) })}
      check={(s) => checkEquivalente(s.k)}
      theory={[
        {
          eyebrow: "Explicar · equivalentes",
          title: "Mismas soluciones, otra forma",
          say: "Dos sistemas son equivalentes si tienen exactamente las mismas soluciones. Se obtiene uno equivalente multiplicando una ecuación por un número distinto de 0 o sumándole otra multiplicada por un número.",
          doubt: ["¿Y multiplicar por 0?", "La ecuación se vuelve 0 = 0 y se pierde información: no vale."],
          text: [<p key="0">Eᵢ → k·Eᵢ (k ≠ 0).</p>, <p key="1">Eᵢ → Eᵢ + k·Eⱼ.</p>, <Note key="2" tone="red">Nunca multiplicar por 0.</Note>],
          draw: () => (
            <G label="Sistema original">
              {(plot) => (
                <>
                  <Line2 plot={plot} a={2} b={1} c={7} />
                  <Line2 plot={plot} a={1} b={-1} c={2} color={BLUE} />
                  <Dot x={plot.x(3)} y={plot.y(1)} color={C.point} />
                </>
              )}
            </G>
          ),
        },
        {
          eyebrow: "Explicar · ejemplo",
          title: "Un sistema y su equivalente",
          say: "En 2x + y = 7, x − y = 2, cambiar E₂ por E₁ + E₂ da 3x = 9: un sistema equivalente en el que se despeja x de inmediato.",
          doubt: ["¿Por qué tiene la misma solución?", "Todo punto que cumple E₁ y E₂ cumple también su suma."],
          text: [<Formula key="0" tex="\begin{cases} 2x + y = 7 \\ 3x = 9 \end{cases}" />, <p key="1">x = 3, y = 1.</p>, <Note key="2" tone="blue">Misma solución.</Note>],
          draw: () => (
            <G label="Sistema equivalente">
              {(plot) => (
                <>
                  <Line2 plot={plot} a={2} b={1} c={7} />
                  <Line2 plot={plot} a={3} b={0} c={9} color={C.secant} />
                  <Dot x={plot.x(3)} y={plot.y(1)} color={C.point} />
                </>
              )}
            </G>
          ),
        },
        {
          eyebrow: "Explicar · Gauss",
          title: "El principio de Gauss",
          say: "El método de Gauss transforma el sistema en otros equivalentes cada vez más sencillos, hasta poder resolverlo de abajo hacia arriba.",
          doubt: ["¿Qué se ve en el dibujo?", "Todas las rectas nuevas pasan por la misma solución: giran alrededor de ella."],
          text: [<p key="0">Cada paso: equivalente.</p>, <p key="1">Eliminar incógnitas.</p>, <Note key="2" tone="green">Resolver de abajo arriba.</Note>],
          draw: () => (
            <G label="Rectas por la solución">
              {(plot) => (
                <>
                  {[-2, -1, 0, 1, 2].map((k) => (
                    <Line2 key={k} plot={plot} a={1 + 2 * k} b={-1 + k} c={2 + 7 * k} color={C.muted} dashed />
                  ))}
                  <Dot x={plot.x(3)} y={plot.y(1)} color={C.point} />
                </>
              )}
            </G>
          ),
        },
      ]}
      reto={{
        title: "eliminar la y",
        say: "Sistema 2x + y = 7, x − y = 2. Cambia E₂ por E₂ + k·E₁: la recta naranja gira alrededor de la solución. Ajusta k hasta que desaparezca la y.",
        hint: "Los coeficientes de y son 1 y −1.",
        lead: (
          <>
            E₂ → E₂ + <strong>k</strong>·E₁. Ajusta k hasta que en la nueva ecuación <strong>no quede y</strong>.
          </>
        ),
        draw: (s, set, ink) => {
          const a = 1 + 2 * s.k;
          const b = -1 + s.k;
          const c = 2 + 7 * s.k;
          return (
            <G label="Reto: sistemas equivalentes">
              {(plot) => (
                <>
                  <Line2 plot={plot} a={2} b={1} c={7} />
                  <Line2 plot={plot} a={1} b={-1} c={2} color={BLUE} dashed />
                  <Line2 plot={plot} a={a} b={b} c={c} color={ink} width={3} />
                  <Dot x={plot.x(3)} y={plot.y(1)} color={C.point} />
                  <T x={plot.x(5.4)} y={plot.y(8.3)} size={14} bold color={ink}>{b === 0 ? `${es(a)}x = ${es(c)}` : `${es(a)}x ${b < 0 ? "−" : "+"} ${Math.abs(b) === 1 ? "" : es(Math.abs(b))}y = ${es(c)}`}</T>
                  <Slider x0={plot.x(4.6)} w={plot.x(7.6) - plot.x(4.6)} y={plot.y(7.3)} min={-3} max={3} value={s.k} label="Multiplicador k" color={ink} text={`k = ${es(s.k)}`} onChange={(k) => set((q) => ({ ...q, k }))} />
                </>
              )}
            </G>
          );
        },
      }}
    />
  );
}

/* ── n2b-162 · Integrales exponenciales y trigonométricas (CCSS II) ── */
type SAB = { a: number; b: number; checked: boolean };
const f162 = (x: number) => 3 * Math.exp(x) - 2 * Math.sin(x);
export function Cc162ExpTrig() {
  return (
    <FnLesson<SAB>
      id="n2b-162"
      level={LEVEL}
      title="Exponenciales y trigonométricas"
      initial={{ a: 1, b: -1, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<SAB>;
        return { a: ci(r.a, 1, -3, 4), b: ci(r.b, -1, -3, 3), checked: isBool(r.checked) };
      }}
      check={(s) => checkExpTrig(s.a, s.b)}
      theory={[
        {
          eyebrow: "Explicar · tabla",
          title: "Tabla de integrales inmediatas",
          say: "Todas salen de invertir una derivada conocida: es la tabla de derivadas leída al revés.",
          doubt: ["¿∫ aˣ dx?", "aˣ / ln a + C."],
          text: [<Formula key="0" tex="\int e^x\,dx = e^x + C" />, <Formula key="1" tex="\int \cos x\,dx = \operatorname{sen} x + C" />, <Formula key="2" tex="\int \operatorname{sen} x\,dx = -\cos x + C" />],
          draw: () => <Graph label="eˣ" x0={-3} x1={2} y0={-1} y1={7} fns={[{ f: Math.exp }]} />,
        },
        {
          eyebrow: "Explicar · tangente",
          title: "La tangente",
          say: "1/cos² x = 1 + tg² x es la derivada de tg x, así que su integral es tg x + C.",
          doubt: ["¿∫ (1 + tg² x) dx?", "tg x + C: es la misma función."],
          text: [<Formula key="0" tex="\int \dfrac{dx}{\cos^2 x} = \operatorname{tg} x + C" />, <p key="1">1/cos² x = 1 + tg² x.</p>, <Note key="2" tone="blue">Derivada al revés.</Note>],
          draw: () => <Graph label="tg x" x0={-1.5} x1={1.5} y0={-5} y1={5} fns={[{ f: safe(Math.tan) }]} />,
        },
        {
          eyebrow: "Explicar · combinar",
          title: "Combinaciones",
          say: "Con la linealidad se integra término a término: ∫ (3eˣ − 2 sen x) dx = 3eˣ + 2 cos x + C.",
          doubt: ["¿∫ 3 cos x dx?", "3 sen x + C."],
          text: [<Formula key="0" tex="\int (3e^x - 2\operatorname{sen} x)\,dx" />, <Formula key="1" tex="= 3e^x + 2\cos x + C" />, <Note key="2" tone="green">Término a término.</Note>],
          draw: () => <Graph label="3eˣ + 2 cos x" x0={-3} x1={2} y0={-3} y1={12} fns={[{ f: safe((x) => 3 * Math.exp(x) + 2 * Math.cos(x)) }]} />,
        },
      ]}
      reto={{
        title: "primitiva de 3eˣ − 2 sen x",
        say: "La curva discontinua es f(x) = 3eˣ − 2 sen x. Ajusta A y B en F(x) = A·eˣ + B·cos x hasta que F′ coincida con f.",
        hint: "(eˣ)′ = eˣ y (cos x)′ = −sen x.",
        lead: (
          <>
            F(x) = <strong>A</strong>·e<sup>x</sup> + <strong>B</strong>·cos x. Ajusta A y B hasta que <strong>F′</strong> coincida con 3e<sup>x</sup> − 2 sen x.
          </>
        ),
        draw: (s, set, ink) => (
          <Graph label="Reto: exponenciales y trigonométricas" x0={-4} x1={2} y0={-6} y1={14} fns={[{ f: safe(f162), color: C.muted, dashed: true }, { f: safe((x) => s.a * Math.exp(x) - s.b * Math.sin(x)), color: ink }]}>
            {(plot) => (
              <>
                <Slider x0={plot.x(-3.2)} w={plot.x(-1.4) - plot.x(-3.2)} y={plot.y(12)} min={-3} max={4} value={s.a} label="Coeficiente A" color={ink} text={`A = ${es(s.a)}`} onChange={(a) => set((q) => ({ ...q, a }))} />
                <Slider x0={plot.x(-3.2)} w={plot.x(-1.4) - plot.x(-3.2)} y={plot.y(9.5)} min={-3} max={3} value={s.b} label="Coeficiente B" color={ink} text={`B = ${es(s.b)}`} onChange={(b) => set((q) => ({ ...q, b }))} />
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

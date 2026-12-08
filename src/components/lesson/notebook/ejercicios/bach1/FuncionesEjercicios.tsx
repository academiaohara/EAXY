"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Curve, Dot, Ejes } from "../ejes";

/** 1.º Bachillerato · 06 Funciones: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Dominio con raíz y cociente",
    level: "basico",
    lesson: 1,
    statement: String.raw`Halla el dominio de $$f(x) = \frac{\sqrt{x - 1}}{x - 3}$$`,
    steps: [
      { tex: String.raw`x - 1 \geq 0 \to x \geq 1`, say: "Exigimos radicando no negativo en la raíz cuadrada." },
      { tex: String.raw`x - 3 \neq 0 \to x \neq 3`, say: "Quitamos los puntos que anulan el denominador." },
      { tex: String.raw`\text{Dom} f = [1,\ 3) \cup (3,\ +\infty)`, say: "Juntamos las dos condiciones." },
    ],
    answer: "[1, 3) ∪ (3, +∞)",
    answerTex: String.raw`[1,\ 3) \cup (3,\ +\infty)`,
  },
  {
    title: "Composición de funciones",
    level: "basico",
    statement: String.raw`Con $f(x) = x^2$ y $g(x) = x + 1$, calcula $f \circ g$ y $g \circ f$.`,
    steps: [
      { tex: String.raw`(f \circ g)(x) = f(x + 1) = (x + 1)^2`, say: "Aplicamos primero g y luego f." },
      { tex: String.raw`(g \circ f)(x) = g(x^2) = x^2 + 1`, say: "Aplicamos al revés: primero f y luego g." },
      { say: "Comparamos: salen distintas, así que la composición no es conmutativa." },
    ],
    answer: "(x + 1)² y x² + 1",
    answerTex: String.raw`f \circ g = (x + 1)^2 \qquad g \circ f = x^2 + 1`,
  },
  {
    title: "Función inversa",
    level: "medio",
    statement: "Halla la inversa de $f(x) = 2x - 3$.",
    steps: [
      { tex: String.raw`y = 2x - 3 \to x = \frac{y + 3}{2}`, say: "Despejamos x." },
      { tex: String.raw`f^{-1}(x) = \frac{x + 3}{2}`, say: "Cambiamos los nombres de las variables." },
      { say: "Dibujamos las dos: sus gráficas son simétricas respecto de la recta y = x.", fig: { from: 0 } },
    ],
    answer: "f⁻¹(x) = (x + 3)/2",
    answerTex: String.raw`f^{-1}(x) = \frac{x + 3}{2}`,
  },
  {
    title: "Función logarítmica",
    level: "medio",
    lesson: 6,
    statement: String.raw`Representa $y = \log_2 x$ a partir de una tabla de valores.`,
    steps: [
      { tex: String.raw`x = \tfrac{1}{2},\ 1,\ 2,\ 4,\ 8 \ \to\ y = -1,\ 0,\ 1,\ 2,\ 3`, say: "Damos valores que sean potencias de 2: el logaritmo es el exponente." },
      { say: "Dibujamos la gráfica: solo existe para x positivo y se acerca al eje vertical sin tocarlo.", fig: { from: 0 } },
      { say: "La comparamos con y = 2 elevado a x: es su inversa, su reflejo respecto de y = x." },
    ],
    answer: "Curva creciente que pasa por (1, 0), con asíntota x = 0",
  },
  {
    title: "Valor absoluto a trozos",
    level: "reto",
    statement: "Escribe $f(x) = |x - 2|$ a trozos y represéntala.",
    steps: [
      { tex: String.raw`x - 2 \geq 0 \to |x - 2| = x - 2`, say: "Dejamos igual lo de dentro cuando es positivo." },
      { tex: String.raw`x - 2 < 0 \to |x - 2| = 2 - x`, say: "Cambiamos el signo de lo de dentro cuando es negativo." },
      { say: "Dibujamos la gráfica: una V con el vértice en (2, 0).", fig: { from: 0 } },
    ],
    answer: "2 − x si x < 2; x − 2 si x ≥ 2",
    answerTex: String.raw`f(x) = \begin{cases} 2 - x & x < 2 \\ x - 2 & x \geq 2 \end{cases}`,
  },
  {
    title: "Trasladar una exponencial",
    level: "reto",
    lesson: 6,
    statement: "¿Cómo se obtiene $y = 2^{x - 1} + 3$ a partir de $y = 2^x$? ¿Cuál es su asíntota?",
    steps: [
      { tex: String.raw`2^{\,x - 1}`, say: "Restamos 1 a la x: la gráfica se desplaza 1 unidad a la derecha." },
      { tex: String.raw`+\,3`, say: "Sumamos 3 fuera: la gráfica sube 3 unidades." },
      { tex: String.raw`y = 3`, say: "Subimos también la asíntota horizontal: pasa de y = 0 a y = 3.", fig: { from: 0 } },
    ],
    answer: "1 a la derecha y 3 arriba; asíntota y = 3",
  },
];

function Inversa({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={-5} x1={5} y0={-4} y1={3} label="f y su inversa, simétricas respecto de y = x">
      {(a) => (
        <>
          <Curve a={a} f={(x) => x} from={-5} to={5} color={C.muted} dashed />
          <Curve a={a} f={(x) => 2 * x - 3} from={-1} to={3.25} color={C.curve} />
          <Curve a={a} f={(x) => (x + 3) / 2} from={-5} to={4} k={k} color={C.secant} />
          <Show at={3} beat={beat}>
            <Dot a={a} x={3} y={3} color={C.derivative} />
          </Show>
        </>
      )}
    </Ejes>
  );
}

function Logaritmo({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={-1} x1={9} y0={-3} y1={4} label="y = log en base 2 de x">
      {(a) => (
        <>
          <Curve a={a} f={(x) => Math.log2(x)} from={0.2} to={9} k={k} color={C.curve} />
          {[0.5, 1, 2, 4, 8].map((x) => (
            <Dot key={x} a={a} x={x} y={Math.log2(x)} color={C.curve} />
          ))}
        </>
      )}
    </Ejes>
  );
}

function ValorAbsoluto({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1400);
  return (
    <Ejes x0={-2} x1={6} y0={-1} y1={5} label="y = |x − 2|">
      {(a) => (
        <>
          <Curve a={a} f={(x) => 2 - x} from={-2} to={2} k={k} color={C.secant} />
          <Curve a={a} f={(x) => x - 2} from={2} to={6} k={k} color={C.curve} />
          <Dot a={a} x={2} y={0} color={C.derivative} label="(2, 0)" />
        </>
      )}
    </Ejes>
  );
}

function Exponencial({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1800);
  const dx = 1 * k,
    dy = 3 * k;
  return (
    <Ejes x0={-4} x1={4} y0={-1} y1={10} label="Traslación de y = 2 elevado a x">
      {(a) => (
        <>
          <Curve a={a} f={(x) => 2 ** x} from={-4} to={3.3} color={C.muted} dashed />
          <Curve a={a} f={(x) => 2 ** (x - dx) + dy} from={-4} to={4} color={C.curve} />
          <line x1={a.X(-4)} x2={a.X(4)} y1={a.Y(dy)} y2={a.Y(dy)} stroke={C.derivative} strokeDasharray="6 4" />
          <Show at={3} beat={beat}>
            <text x={a.X(-3.8)} y={a.Y(3) - 8} fontSize={14} fill={C.derivative}>
              y = 3
            </text>
          </Show>
        </>
      )}
    </Ejes>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [null, null, Inversa, Logaritmo, ValorAbsoluto, Exponencial];

export default function FuncionesEjercicios() {
  return <ExerciseNotebook id="e1b-funciones" title="Funciones" level="1.º de Bachillerato" exercises={EXERCISES} figures={FIGURES} />;
}

export { EXERCISES as FUNCIONES1B_EJERCICIOS };

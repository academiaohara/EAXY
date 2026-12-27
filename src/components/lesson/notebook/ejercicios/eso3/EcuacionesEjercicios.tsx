"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Curve, Dot, Ejes } from "../ejes";

import { hsub } from "../../svg-sub";
/** 3.º ESO · 05 Ecuaciones: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Primer grado con paréntesis",
    level: "basico",
    lesson: 2,
    statement: "Resuelve: $$3(x - 2) - 2(x + 1) = 4$$",
    steps: [
      { tex: String.raw`3x - 6 - 2x - 2 = 4`, say: "Quitamos los paréntesis: el −2 multiplica a los dos términos y cambia sus signos." },
      { tex: String.raw`x - 8 = 4`, say: "Reducimos." },
      { tex: String.raw`x = 12`, say: "Pasamos el 8 sumando." },
      { tex: String.raw`3 \cdot 10 - 2 \cdot 13 = 30 - 26 = 4`, say: "Comprobamos: sale 4." },
    ],
    answer: "x = 12",
    answerTex: String.raw`x = 12`,
  },
  {
    title: "Incompleta: sin término en x",
    level: "basico",
    lesson: 5,
    statement: "Resuelve: $$x^2 - 49 = 0$$",
    steps: [
      { tex: String.raw`x^2 = 49`, say: "Despejamos x²." },
      { tex: String.raw`x = \pm\sqrt{49} = \pm 7`, say: "Hacemos la raíz con sus dos signos: 7 y −7.", fig: { from: 0 } },
    ],
    answer: "x = 7 y x = −7",
    answerTex: String.raw`x_1 = 7 \qquad x_2 = -7`,
  },
  {
    title: "Bolígrafo, cuaderno y carpeta",
    level: "basico",
    lesson: 6,
    statement: "He pagado 16,90 € por un bolígrafo, un cuaderno y una carpeta. La carpeta cuesta 5 veces lo que el cuaderno, y el cuaderno, el doble que el bolígrafo. ¿Cuánto cuesta cada cosa?",
    steps: [
      { tex: String.raw`\text{bolígrafo: } x \quad \text{cuaderno: } 2x \quad \text{carpeta: } 5 \cdot 2x = 10x`, say: "Llamamos x a lo más barato, el bolígrafo, y escribimos los otros precios con x." },
      { tex: String.raw`x + 2x + 10x = 16{,}90`, say: "La suma de los tres es lo que hemos pagado." },
      { tex: String.raw`13x = 16{,}90 \;\Rightarrow\; x = 1{,}30`, say: "Juntamos las x y dividimos entre 13." },
      { tex: String.raw`2 \cdot 1{,}30 = 2{,}60 \qquad 10 \cdot 1{,}30 = 13`, say: "Calculamos el cuaderno y la carpeta." },
    ],
    answer: "Bolígrafo 1,30 €; cuaderno 2,60 €; carpeta 13 €",
  },
  {
    title: "El cuadrado menos el triple",
    level: "basico",
    lesson: 4,
    statement: "Si al cuadrado de un número le restamos su triple, obtenemos 40. ¿Qué número es?",
    steps: [
      { tex: String.raw`x^2 - 3x = 40`, say: "Traducimos el enunciado a una ecuación." },
      { tex: String.raw`x^2 - 3x - 40 = 0`, say: "Pasamos todo a un lado: es de segundo grado completa." },
      { tex: String.raw`x = \frac{3 \pm \sqrt{9 + 160}}{2} = \frac{3 \pm 13}{2}`, say: "Aplicamos la fórmula: el discriminante es 169, cuya raíz es 13." },
      { tex: String.raw`x_1 = 8 \qquad x_2 = -5`, say: "Sacamos las dos soluciones: las dos valen." },
    ],
    answer: "El número es 8 o −5",
    answerTex: String.raw`x = 8 \ \text{o}\ x = -5`,
  },
  {
    title: "Incompleta: sin término independiente",
    level: "medio",
    lesson: 5,
    statement: "Resuelve: $$x^2 - 5x = 0$$",
    steps: [
      { tex: String.raw`x\,(x - 5) = 0`, say: "Sacamos factor común x.", note: { q: "¿Por qué no dividimos entre x?", a: "Porque x puede valer 0, y al dividir perderíamos esa solución." } },
      { say: "Usamos que un producto vale cero si alguno de los factores es cero." },
      { tex: String.raw`x = 0 \qquad x - 5 = 0 \to x = 5`, say: "Igualamos cada factor a cero." },
    ],
    answer: "x = 0 y x = 5",
    answerTex: String.raw`x_1 = 0 \qquad x_2 = 5`,
  },
  {
    title: "La fórmula general",
    level: "medio",
    lesson: 4,
    statement: "Resuelve: $$x^2 - 5x + 6 = 0$$",
    steps: [
      { tex: String.raw`a = 1 \quad b = -5 \quad c = 6`, say: "Identificamos los coeficientes, con su signo." },
      { tex: String.raw`\Delta = b^2 - 4ac = 25 - 24 = 1`, say: "Calculamos el discriminante: es positivo, así que hay dos soluciones." },
      { tex: String.raw`x = \frac{5 \pm 1}{2}`, say: "Aplicamos la fórmula: menos b, más o menos la raíz del discriminante, entre 2a." },
      { tex: String.raw`x_1 = \frac{6}{2} = 3 \qquad x_2 = \frac{4}{2} = 2`, say: "Separamos las dos soluciones.", note: "En la gráfica, la parábola corta al eje en 2 y en 3.", fig: { from: 0 } },
    ],
    answer: "x = 3 y x = 2",
    answerTex: String.raw`x_1 = 3 \qquad x_2 = 2`,
  },
  {
    title: "Igualar la edad del padre",
    level: "medio",
    lesson: 6,
    statement: "Un padre tiene 40 años y sus dos hijos, 8 y 10. ¿Cuántos años tienen que pasar para que la suma de las edades de los hijos iguale la del padre?",
    steps: [
      { tex: String.raw`\text{dentro de } x \text{ años: } 8 + x,\quad 10 + x,\quad 40 + x`, say: "Sumamos x años a cada uno: todos cumplen los mismos." },
      { tex: String.raw`(8 + x) + (10 + x) = 40 + x`, say: "Igualamos la suma de los hijos a la edad del padre." },
      { tex: String.raw`18 + 2x = 40 + x \;\Rightarrow\; x = 22`, say: "Pasamos las x a un lado y los números al otro." },
    ],
    answer: "Dentro de 22 años",
  },
  {
    title: "Dos consecutivos y sus cuadrados",
    level: "medio",
    lesson: 6,
    statement: "Halla dos números enteros consecutivos cuyos cuadrados sumen 181.",
    steps: [
      { tex: String.raw`x^2 + (x + 1)^2 = 181`, say: "Llamamos x al menor y x + 1 al siguiente." },
      { tex: String.raw`x^2 + x^2 + 2x + 1 = 181 \;\Rightarrow\; 2x^2 + 2x - 180 = 0`, say: "Desarrollamos el cuadrado de la suma y pasamos todo a un lado." },
      { tex: String.raw`x^2 + x - 90 = 0 \;\Rightarrow\; x = \frac{-1 \pm \sqrt{1 + 360}}{2} = \frac{-1 \pm 19}{2}`, say: "Dividimos entre 2 para simplificar y aplicamos la fórmula." },
      { tex: String.raw`x = 9 \;\text{ o }\; x = -10`, say: "Cada solución da una pareja: 9 y 10, o −10 y −9." },
    ],
    answer: "9 y 10, o bien −10 y −9",
  },
  {
    title: "Rectángulo de 408 cm²",
    level: "medio",
    lesson: 6,
    statement: "Un rectángulo tiene 408 cm² de superficie y uno de sus lados mide 7 cm más que el otro. ¿Cuánto miden sus lados?",
    steps: [
      { tex: String.raw`x\,(x + 7) = 408`, say: "Llamamos x al lado corto: el largo es x + 7, y su producto es el área." },
      { tex: String.raw`x^2 + 7x - 408 = 0`, say: "Quitamos el paréntesis y pasamos todo a un lado." },
      { tex: String.raw`x = \frac{-7 \pm \sqrt{49 + 1\,632}}{2} = \frac{-7 \pm 41}{2}`, say: "Aplicamos la fórmula: el discriminante es 1 681, cuya raíz es 41." },
      { tex: String.raw`x = 17 \qquad 17 + 7 = 24`, say: "Nos quedamos con la solución positiva: un lado no puede ser negativo." },
    ],
    answer: "Los lados miden 17 cm y 24 cm",
  },
  {
    title: "Cuando no hay solución",
    level: "reto",
    lesson: 4,
    statement: "Resuelve: $$x^2 + 2x + 5 = 0$$",
    steps: [
      { tex: String.raw`\Delta = 2^2 - 4 \cdot 1 \cdot 5 = 4 - 20 = -16`, say: "Calculamos el discriminante." },
      { say: "Vemos que es negativo: ningún número real tiene por cuadrado −16." },
      { say: "Concluimos que no hay solución: la parábola queda entera por encima del eje.", fig: { from: 0 } },
    ],
    answer: "No tiene solución real",
  },
  {
    title: "El rectángulo de 60 m²",
    level: "reto",
    lesson: 6,
    statement: <p>Un rectángulo tiene 60 m² de área y su largo mide 4 m más que el ancho. ¿Cuáles son sus dimensiones?</p>,
    steps: [
      { tex: String.raw`x\,(x + 4) = 60`, say: "Llamamos x al ancho y x + 4 al largo, y planteamos el área." },
      { tex: String.raw`x^2 + 4x - 60 = 0`, say: "Pasamos la ecuación a la forma general." },
      { tex: String.raw`\Delta = 16 + 240 = 256 \qquad x = \frac{-4 \pm 16}{2}`, say: "Aplicamos la fórmula: la raíz de 256 es 16." },
      { tex: String.raw`x_1 = 6 \qquad x_2 = -10`, say: "Descartamos la negativa, porque un ancho no puede ser negativo.", fig: { from: 0 } },
    ],
    answer: "Mide 6 m de ancho y 10 m de largo",
  },
  {
    title: "Los lados del triángulo rectángulo",
    level: "reto",
    lesson: 6,
    statement: "En un triángulo rectángulo, un cateto mide 1 cm menos que la hipotenusa y 7 cm más que el otro cateto. ¿Cuánto mide cada lado?",
    steps: [
      { tex: String.raw`\text{cateto corto: } x \quad \text{cateto largo: } x + 7 \quad \text{hipotenusa: } x + 8`, say: "Escribimos los tres lados con una sola letra: la hipotenusa mide 1 más que el cateto largo." },
      { tex: String.raw`x^2 + (x + 7)^2 = (x + 8)^2`, say: "Aplicamos Pitágoras." },
      { tex: String.raw`x^2 + x^2 + 14x + 49 = x^2 + 16x + 64 \;\Rightarrow\; x^2 - 2x - 15 = 0`, say: "Desarrollamos los cuadrados y lo pasamos todo a un lado." },
      { tex: String.raw`x = \frac{2 \pm \sqrt{4 + 60}}{2} = \frac{2 \pm 8}{2} \;\Rightarrow\; x = 5`, say: "Resolvemos y nos quedamos con la solución positiva." },
    ],
    answer: "Catetos de 5 cm y 12 cm; hipotenusa de 13 cm",
  },
  {
    title: "La mezcla de azúcar y miel",
    level: "reto",
    lesson: 6,
    statement: "Un repostero mezcla 10 kg de azúcar de 1,20 €/kg con miel de 4,50 €/kg. La mezcla sale a 2,10 €/kg. ¿Cuántos kilos de miel ha puesto?",
    steps: [
      { tex: String.raw`10 \cdot 1{,}20 = 12 \qquad x \cdot 4{,}50 = 4{,}5x`, say: "Calculamos lo que cuesta cada ingrediente; x son los kilos de miel." },
      { tex: String.raw`(10 + x) \cdot 2{,}10`, say: "La mezcla pesa 10 + x kilos a 2,10 € cada uno." },
      { tex: String.raw`12 + 4{,}5x = 21 + 2{,}1x`, say: "Igualamos: lo que cuestan los ingredientes es lo que cuesta la mezcla." },
      { tex: String.raw`2{,}4x = 9 \;\Rightarrow\; x = 3{,}75`, say: "Juntamos las x y despejamos." },
    ],
    answer: "3,75 kg de miel",
  },
];

/** Cuadrado de 49 casillas: lado 7. */
function Cuadrado({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1400);
  const u = 28,
    x0 = 142,
    y0 = 24;
  return (
    <svg className="nb-graph" viewBox="0 0 480 250" role="img" aria-label="Cuadrado de 49 casillas">
      {Array.from({ length: 49 }, (_, i) => (
        <rect key={i} x={x0 + (i % 7) * u} y={y0 + Math.floor(i / 7) * u} width={u} height={u} fill={`${C.curve}33`} stroke={C.curve} strokeWidth={0.8} />
      ))}
      <g opacity={k}>
        <text x={x0 + 3.5 * u} y={y0 + 7 * u + 22} textAnchor="middle" fontSize={18} fill={C.derivative}>
          7
        </text>
        <text x={x0 + 7 * u + 12} y={y0 + 3.5 * u + 6} fontSize={18} fill={C.derivative}>
          7
        </text>
      </g>
    </svg>
  );
}

function Parabola({ beat }: { beat: number }) {
  const k = useTween(beat >= 4 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={-1} x1={6} y0={-1} y1={6} label="Parábola y = x² − 5x + 6">
      {(a) => (
        <>
          <Curve a={a} f={(x) => x * x - 5 * x + 6} from={0} to={5} k={k} />
          <Show at={4} beat={beat}>
            <Dot a={a} x={2} y={0} color={C.derivative} label="2" />
            <Dot a={a} x={3} y={0} color={C.derivative} label="3" />
          </Show>
        </>
      )}
    </Ejes>
  );
}

function SinCorte({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={-5} x1={3} y0={-1} y1={10} label="Parábola y = x² + 2x + 5">
      {(a) => (
        <>
          <Curve a={a} f={(x) => x * x + 2 * x + 5} from={-3.4} to={1.4} k={k} />
          <Show at={3} beat={beat}>
            <Dot a={a} x={-1} y={4} color={C.secant} label="(−1, 4)" />
          </Show>
        </>
      )}
    </Ejes>
  );
}

/** Rectángulo de 6 × 10. */
function Rectangulo({ beat }: { beat: number }) {
  const k = useTween(beat >= 4 ? 1 : 0, beat, 1400);
  const u = 30,
    x0 = 90,
    y0 = 30;
  return (
    <svg className="nb-graph" viewBox="0 0 480 270" role="img" aria-label="Rectángulo de 6 por 10">
      <rect x={x0} y={y0} width={10 * u} height={6 * u} fill={`${C.tangent}33`} stroke={C.tangent} strokeWidth={2.4} />
      <text x={x0 + 5 * u} y={y0 + 3 * u + 8} textAnchor="middle" fontSize={22} fill={C.tangent}>
        {hsub("60 m²")}
      </text>
      <text x={x0 + 5 * u} y={y0 + 6 * u + 26} textAnchor="middle" fontSize={18} fill={C.ink}>
        {k > 0.5 ? "10" : "x + 4"}
      </text>
      <text x={x0 - 12} y={y0 + 3 * u + 6} textAnchor="end" fontSize={18} fill={C.ink}>
        {k > 0.5 ? "6" : "x"}
      </text>
    </svg>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [
  null,
  Cuadrado,
  null,
  null,
  null,
  Parabola,
  null,
  null,
  null,
  SinCorte,
  Rectangulo,
  null,
  null,
];

export default function EcuacionesEjercicios() {
  return <ExerciseNotebook id="e3e-ecuaciones" title="Ecuaciones" level="3.º de ESO" exercises={EXERCISES} figures={FIGURES} />;
}

export { EXERCISES as ECUACIONES3_EJERCICIOS };

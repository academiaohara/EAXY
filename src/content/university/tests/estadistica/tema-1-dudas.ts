import type { DoubtSection } from "@/lib/tutor/doubts";
import { duda, type TestDoubts } from "../maquinas-electricas/duda";

const r = String.raw;
const en = (at: number, id: string, question: string, pasos: [string, string][], result: string): DoubtSection => ({
  at, doubts: [duda(id, question, pasos.map(([say, tex]) => (tex ? { say, tex } : { say })), result)],
});

export const DUDAS_TEMA_1: TestDoubts = {
  "est1-caja-media": [en(1, "est1-caja-media-d", "¿Y si la caja es simétrica?", [["Con simetría podemos sospechar que está cerca de la mediana.", r`\bar x \approx Me`], ["Pero no la podemos leer en el dibujo.", ""]], "La media no se dibuja.")],
  "est1-imposible": [en(1, "est1-imposible-d", "¿Puede S superar a la varianza?", [["Probamos con una desviación menor que uno.", r`S = 0{,}5`], ["Elevamos al cuadrado y sale menor.", r`S^2 = 0{,}25`]], "Sí, si S está entre 0 y 1.")],
  "est1-absolutas": [en(1, "est1-absolutas-d", "¿Y la media?", [["La calculamos con los valores y las relativas.", r`\bar x = \sum x_i f_i`], ["Nos ahorramos saber cuántos datos hay.", ""]], "No necesita conocer n.")],
  "est1-varianza-k": [en(1, "est1-varianza-k-d", "¿Y si sumo 3 a todos?", [["Movemos los datos y la media a la vez.", r`(x_i + 3) - (\bar x + 3) = x_i - \bar x`], ["Vemos que la dispersión es la misma que antes.", ""]], "La varianza no cambia.")],
  "est1-sin-orden": [en(1, "est1-sin-orden-d", "¿Y si ordeno los colores por el alfabeto?", [["Inventaríamos un orden que no dice nada de los coches.", ""], ["Por eso nos quedamos solo con absolutas y relativas.", ""]], "El resultado no se podría interpretar.")],
  "est1-de-relativa": [en(1, "est1-de-relativa-d", "¿Y si la relativa viene en porcentaje?", [["La pasamos antes a tanto por uno.", r`25\% = 0{,}25`], ["Comprobamos que sale un número entero.", ""]], "Después se multiplica por n.")],
  "est1-suma-acumuladas": [en(1, "est1-suma-acumuladas-d", "¿Cuándo suman justo 1?", [["Lo vemos si la variable toma un único valor.", r`F_1 = 1`], ["Vemos que así suman una sola unidad.", ""]], "Solo en ese caso extremo.")],
  "est1-puesto": [en(1, "est1-puesto-d", "¿Y el tiempo de llegada?", [["Lo medimos con un reloj y puede tomar cualquier valor.", r`t = 82{,}35 \text{ s}`], ["Por eso distinguimos el puesto del tiempo.", ""]], "El tiempo sí es cuantitativa continua.")],
  "est1-no-cualitativa": [en(1, "est1-no-cualitativa-d", "¿Barras e histograma no son iguales?", [["Los distinguimos porque en las barras hay huecos.", ""], ["Con categorías dejamos separadas las barras.", ""]], "El histograma va con barras pegadas.")],
  "est1-sectores": [en(1, "est1-sectores-d", "¿Qué gráfico usaría?", [["Agrupamos en intervalos y dibujamos un histograma.", ""], ["Así vemos cuántos días hay en cada tramo.", ""]], "También sirve el diagrama de caja.")],
  "est1-maximo": [en(1, "est1-maximo-d", "¿La moda nunca cambia?", [["Podría cambiar si el máximo era la moda.", ""], ["Si la moda es otro valor, la dejamos igual.", ""]], "Por eso no cambia seguro.")],
  "est1-sobre-q1": [en(1, "est1-sobre-q1-d", "¿Y por encima de q3?", [["Restamos igual con el percentil 75.", r`100\% - 75\% = 25\%`], ["Obtenemos la cuarta parte de los datos.", ""]], "La cuarta parte.")],
  "est1-percentil": [en(1, "est1-percentil-d", "¿Es un buen tiempo?", [["Comparamos: solo un 20 por ciento tardó más.", r`100 - 80 = 20`], ["Vemos que la mayoría tardó menos.", ""]], "Es de los lentos.")],
  "est1-ventaja-cv": [en(1, "est1-ventaja-cv-d", "¿Y si la media es cero?", [["No podemos dividir entre cero.", r`\bar x = 0`], ["Comparamos entonces con la desviación y sus unidades.", ""]], "Entonces el CV no sirve.")],
  "est1-sin-bigote": [en(1, "est1-sin-bigote-d", "¿Puede haber un punto debajo?", [["Sí podemos tener datos más allá de la valla.", r`x < q_1 - 1{,}5 \cdot RIC`], ["Los marcamos con puntos fuera de la caja.", ""]], "Se dibujan sueltos.")],
  "est1-mitades": [en(1, "est1-mitades-d", "¿Cuándo coincide con la media?", [["Lo vemos en muestras simétricas.", r`\bar x = Me`], ["Si hay atípicos, veremos que se separan.", ""]], "Con asimetría se separan.")],
};

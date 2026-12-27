import type { DoubtSection } from "@/lib/tutor/doubts";
import { duda, type TestDoubts } from "../maquinas-electricas/duda";

const r = String.raw;
const en = (id: string, question: string, pasos: [string, string][], result: string): DoubtSection => ({
  at: 2, doubts: [duda(id, question, pasos.map(([say, tex]) => ({ say, tex })), result)],
});

export const DUDAS_TEMA_2: TestDoubts = {
  "est2-contrario": [en("est2-d-contrario", "¿Por qué no «todas»?", [["Si hay una sola defectuosa, la frase original es cierta.", r`1 \ge 1`], ["Con cero tenemos el único caso en que falla.", r`n = 0`]], "El contrario de «al menos una» es «ninguna».")],
  "est2-union": [en("est2-d-union", "¿Cuándo vale la suma sin restar?", [["Si no hay trozo común, restamos cero.", r`P(A \cap B) = 0`], ["Nos queda la suma.", r`P(A \cup B) = P(A) + P(B)`]], "Solo con sucesos incompatibles.")],
  "est2-ninguno": [en("est2-d-ninguno", "¿Puedo multiplicar 0,5 por 0,6?", [["Comprobamos si son independientes.", r`0{,}5 \cdot 0{,}4 = 0{,}2`], ["Como coincide, multiplicamos los contrarios.", r`0{,}5 \cdot 0{,}6 = 0{,}3`]], "Aquí sí, porque son independientes; en general hay que comprobarlo.")],
  "est2-rock": [en("est2-d-rock", "¿Cómo sería la intersección?", [["Diríamos el porcentaje sobre todas las personas.", r`P(A \cap B)`], ["Lo sacamos multiplicando por la proporción de hombres.", r`P(B) \cdot 0{,}5`]], "«Tal porcentaje de la población es hombre y prefiere el rock».")],
  "est2-complemento": [en("est2-d-complemento", "¿Y si cambio lo que va detrás de la barra?", [["Comparamos dos grupos distintos.", r`P(A \mid B); \; P(A \mid \overline{B})`], ["Sumamos, por ejemplo, dos grupos en los que A es muy frecuente.", r`0{,}8 + 0{,}7 = 1{,}5`]], "No tienen por qué sumar 1: cada una es de un universo.")],
  "est2-calculo": [en("est2-d-calculo", "¿Por qué no se multiplica?", [["Multiplicando obtenemos otra cosa, menor que la intersección.", r`0{,}4 \cdot 0{,}1 = 0{,}04`], ["Al dividir miramos qué parte de B es también A.", r`0{,}1 / 0{,}4`]], "La condicionada es una proporción dentro de B.")],
  "est2-indep-cond": [en("est2-d-indep", "¿Y la intersección cero?", [["Si fueran incompatibles, al saber B quitaríamos toda opción a A.", r`P(A \mid B) = 0`], ["Comparamos con lo que valía antes de saber nada.", r`P(A \mid B) = 0 \ne P(A)`]], "Eso es dependencia, no independencia.")],
  "est2-union-indep": [en("est2-d-uind", "¿Se puede por el contrario?", [["Multiplicamos las probabilidades de que no ocurran.", r`0{,}6 \cdot 0{,}7 = 0{,}42`], ["Restamos a uno.", r`1 - 0{,}42 = 0{,}58`]], "Sale igual.")],
  "est2-union-cotas": [en("est2-d-cotas", "¿Cuándo sale 0,4?", [["Ponemos B entero dentro de A.", r`P(A \cap B) = 0{,}3`], ["Restamos ese trozo.", r`0{,}4 + 0{,}3 - 0{,}3 = 0{,}4`]], "Cuando el suceso menor está contenido en el mayor.")],
  "est2-contrarios": [en("est2-d-contrarios", "¿Para qué me sirve?", [["Calculamos «ninguno» con un producto.", r`P(\overline{A} \cap \overline{B}) = P(\overline{A}) P(\overline{B})`], ["Restamos a uno y tenemos «al menos uno».", r`P(A \cup B) = 1 - P(\overline{A}) P(\overline{B})`]], "Es la base de «al menos uno» en fiabilidad.")],
  "est2-tres": [en("est2-d-tres", "¿Hay un ejemplo?", [["Lanzamos dos monedas: cara en la primera, cara en la segunda y resultados iguales.", r`P = \dfrac{1}{2}`], ["Los tres a la vez no nos dan el producto.", r`\dfrac{1}{4} \ne \dfrac{1}{8}`]], "Son independientes de dos en dos, pero no los tres.")],
  "est2-total": [en("est2-d-total", "¿Por qué no sumar las condicionadas?", [["Cada condicionada la medimos en un grupo de tamaño distinto.", r`P(B \mid A); \; P(B \mid \overline{A})`], ["Si las sumamos sin pesos, podemos pasarnos de uno.", r`0{,}9 + 0{,}6 = 1{,}5`]], "Hay que ponderarlas por el tamaño de cada grupo.")],
  "est2-bayes": [en("est2-d-bayes", "¿De dónde saco P(B)?", [["Sumamos los dos caminos que llegan a B.", r`P(A) P(B \mid A) + P(\overline{A}) P(B \mid \overline{A})`], ["Lo ponemos debajo del camino de A.", r`P(A \mid B) = \dfrac{P(A) P(B \mid A)}{P(B)}`]], "Bayes usa la probabilidad total en el denominador.")],
  "est2-votos": [en("est2-d-votos", "¿Cómo sale 0,75?", [["Llamamos n a los votantes del país 2; el 1 tiene el triple.", r`\dfrac{3n}{3n + n} = 0{,}75`], ["El país 2 se queda con el resto.", r`1 - 0{,}75 = 0{,}25`]], "El triple significa tres de cada cuatro.")],
};

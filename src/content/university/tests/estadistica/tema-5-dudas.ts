import type { DoubtSection } from "@/lib/tutor/doubts";
import { duda, type TestDoubts } from "../maquinas-electricas/duda";

const r = String.raw;
type Paso = [string, string?];
const una = (id: string, question: string, pasos: Paso[], result: string): DoubtSection[] => [
  { at: 1, doubts: [duda(id, question, pasos.map(([say, tex]) => ({ say, ...(tex ? { tex } : {}) })), result)] },
];

export const DUDAS_TEMA_5: TestDoubts = {
  "est5-alfa": una("est5-al", "¿Es lo mismo que el p-valor?", [["El nivel lo elegimos antes."], ["El p-valor lo calculamos con la muestra."]], "No: se comparan entre sí."),
  "est5-elegir-h": una("est5-eh", "¿Por qué no uso la media muestral?", [["La media de la muestra ya la conocemos."], ["Contrastamos la de la población.", r`\mu`]], "Las hipótesis hablan de parámetros."),
  "est5-pvalor": una("est5-pv", "¿Y con α = 0,01?", [["Comparamos otra vez.", r`0{,}02 \ge 0{,}01`], ["Ahora no queda por debajo del nivel."]], "Con 0,01 no se rechazaría."),
  "est5-contrario": una("est5-co", "¿Por qué no se rechaza también?", [["Miramos de qué lado está la muestra."], ["Si está por encima de 0,2, no va contra una nula de mayor o igual."]], "Una muestra no puede ir contra los dos lados."),
  "est5-shapiro": una("est5-sh", "¿No conviene que p sea pequeño?", [["En este test queremos conservar la nula."], ["La nula es la normalidad."]], "Aquí un p pequeño estropea la normalidad."),
  "est5-wilcoxon-una": una("est5-wi", "¿Cuándo es la de dos muestras?", [["La usamos al comparar dos grupos entre sí."], ["Aquí solo tenemos uno."]], "Una muestra frente a un número."),
  "est5-estadistico": una("est5-es", "¿Por qué no divido entre 10?", [["Con 25 datos, la raíz vale 5."], ["Entre S mediríamos datos sueltos, no medias.", r`\dfrac{S}{\sqrt{n}}`]], "La media varía menos que los datos."),
  "est5-cola": una("est5-cl", "¿Y si la alternativa fuera «distinto»?", [["Las dos colas juntas siguen sumando el nivel."], ["Repartimos el nivel en dos colas.", r`\dfrac{\alpha}{2} = 0{,}025`]], "Entonces habría dos regiones."),
  "est5-proporcion": una("est5-pr", "¿Importa que sean 50?", [["Lo comparamos con el mínimo de 30 datos."], ["Nos sirve para saber que la muestra es grande.", r`n = 50 \ge 30`]], "Permite usar la normal."),
  "est5-dos-prop": una("est5-dp", "¿Por qué no es una proporción?", [["Tenemos dos porcentajes, uno de cada ciudad."], ["No comparamos con un número fijo, sino con otra ciudad."]], "Dos poblaciones, dos proporciones."),
  "est5-levene": una("est5-le", "¿Para qué sirve entonces Shapiro?", [["Con su resultado elegimos entre la F y Levene."], ["Lo usamos antes, para saber si hay normalidad."]], "Shapiro no compara varianzas."),
  "est5-paises": una("est5-pa", "¿Y si las varianzas fueran distintas?", [["Lo sabríamos con el test F."], ["Cambiaríamos a la versión de Welch."]], "Seguiría siendo una t de muestras independientes."),
  "est5-acero": una("est5-ac", "¿Dónde pongo el igual?", [["Escribimos primero la alternativa y luego su contrario."], ["Lo dejamos siempre en la nula.", r`H_0 : \mu_1 \ge \mu_2`]], "Nunca en la alternativa."),
  "est5-antes": una("est5-an", "¿Y si la diferencia no fuera normal?", [["Miramos la normalidad de la diferencia."], ["Pasaríamos a Wilcoxon para datos relacionados."]], "La pareja se mantiene; cambia el contraste."),
};

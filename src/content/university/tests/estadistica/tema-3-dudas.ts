import type { DoubtSection } from "@/lib/tutor/doubts";
import { duda, type TestDoubts } from "../maquinas-electricas/duda";

/** Estadística; Tema 3: dudas de las preguntas de test. */
const r = String.raw;
const en = (at: number, id: string, question: string, pasos: [string, string][], result: string): DoubtSection => ({
  at,
  doubts: [duda(id, question, pasos.map(([say, tex]) => ({ say, tex })), result)],
});

export const DUDAS_TEMA_3: TestDoubts = {
  "est3-esperanza": [en(2, "est3-t-esperanza", "¿Cómo puede ser 12 € si no hay ningún premio de 12?", [["Imaginamos 100 participaciones y sumamos los premios.", r`10 \cdot 100 + 20 \cdot 10 = 1200`], ["Repartimos ese dinero entre las 100.", r`1200 / 100 = 12`]], "Es lo que toca de media, no un premio concreto.")],
  "est3-imposible": [en(1, "est3-t-imposible", "¿Y si los valores son todos negativos?", [["Probamos con los valores −3 y −1, igual de probables: la media es −2.", r`\mu = -2`], ["Elevamos las distancias al cuadrado y sale positivo.", r`\sigma^2 = \dfrac{(-1)^2 + 1^2}{2} = 1`]], "La varianza sigue siendo positiva: mide distancias.")],
  "est3-puntos": [en(2, "est3-t-puntos", "¿Entonces ningún valor puede salir?", [["Tomamos un tramo muy pequeño alrededor del valor.", r`P(a - 0{,}01 \le X \le a + 0{,}01) > 0`], ["Al estrecharlo del todo, el área se nos va a 0.", r`P(X = a) = 0`]], "Sí sale alguno, pero acertar uno exacto entre infinitos tiene probabilidad 0.")],
  "est3-constante": [en(1, "est3-t-constante", "¿Se puede hacer sin integrar?", [["Vemos un trapecio de base 1 y alturas 0,5 y k + 0,5.", r`\dfrac{0{,}5 + (k + 0{,}5)}{2} \cdot 1`], ["Lo igualamos a 1.", r`\dfrac{k + 1}{2} = 1`]], "Sí: el área de un trapecio da la misma ecuación.")],
  "est3-menor-igual": [en(2, "est3-t-menor", "¿Qué pasaría en un dado?", [["Calculamos las dos con k = 5.", r`P(X \ge 5) = \dfrac{2}{6}; \quad P(X > 5) = \dfrac{1}{6}`], ["Vemos que se diferencian en la probabilidad del 5.", r`P(X = 5) = \dfrac{1}{6}`]], "No coinciden: en una discreta importa el signo igual.")],
  "est3-acumulada": [en(2, "est3-t-acumulada", "¿Cuánto vale F justo en el salto?", [["Incluimos el propio valor, porque F lleva menor o igual.", r`F(1) = P(X \le 1)`], ["Tomamos por eso el escalón de arriba.", r`F(1) = 0{,}75`]], "Vale lo de arriba: F es continua por la derecha.")],
  "est3-monedas": [en(1, "est3-t-monedas", "¿Y si lanzo hasta que salga la primera cara?", [["Entonces no fijamos cuántas veces lanzamos.", r`n = \text{?}`], ["En la binomial necesitamos ese número desde el principio.", r`X \le n`]], "Ya no sería binomial: el número de pruebas no estaría fijado.")],
  "est3-al-menos": [en(1, "est3-t-al-menos", "¿Por qué no vale multiplicar 3 por 0,2?", [["Sumaríamos varias veces los casos con dos o tres defectuosas.", r`3 \cdot 0{,}2 = 0{,}6`], ["Probamos con 6 piezas y vemos el disparate.", r`6 \cdot 0{,}2 = 1{,}2 > 1`]], "Esa cuenta da el número medio de defectuosas, no una probabilidad.")],
  "est3-tipificar": [en(2, "est3-t-tipificar", "¿Por qué no se divide entre 9?", [["El 9 es la varianza, y z la medimos en desviaciones.", r`\sigma^2 = 9`], ["Hacemos la raíz antes de dividir.", r`\sigma = \sqrt{9} = 3`]], "Se divide entre la desviación típica.")],
  "est3-simetria": [en(2, "est3-t-simetria", "¿Cuánto sale con números?", [["Tomamos el valor de la tabla.", r`P(Z \le 2) \approx 0{,}9772`], ["Lo restamos a 1.", r`1 - 0{,}9772 = 0{,}0228`]], "Un 2,28 %: poca probabilidad, como toca en una cola.")],
  "est3-lineal": [en(2, "est3-t-lineal", "¿Sale igual con la varianza?", [["Elevamos al cuadrado el número que multiplica.", r`\sigma_Y^2 = (-2)^2 \cdot 2^2 = 16`], ["Hacemos la raíz.", r`\sigma_Y = \sqrt{16} = 4`]], "Sí, y el signo desaparece al elevar al cuadrado.")],
  "est3-tcl": [en(1, "est3-t-tcl", "¿Y con solo 10 sumandos?", [["No llegamos a los 30 que se piden.", r`10 < 30`], ["Solo nos valdría si cada variable ya fuera normal.", r`N(\mu;\, \sigma) \Rightarrow N(10\mu;\, \sigma\sqrt{10})`]], "En general no se puede usar, salvo que las variables ya sean normales.")],
  "est3-entre": [en(1, "est3-t-entre", "¿Qué pasa si uso 4 como parámetro?", [["Los exponentes nos salen enormes.", r`e^{-4 \cdot 3} = e^{-12} \approx 0{,}000006`], ["La media sería entonces de un cuarto, y no 4.", r`\mu = \dfrac{1}{4}`], ["Por eso usamos la inversa.", r`\lambda = 0{,}25`]], "Sale casi 0: una pista de que falta invertir la media.")],
  "est3-memoria": [en(1, "est3-t-memoria", "¿Por qué no se usa 20 minutos?", [["Ya sabemos que han pasado 10, así que dividimos entre esa probabilidad.", r`\dfrac{P(T > 20)}{P(T > 10)} = \dfrac{e^{-2}}{e^{-1}}`], ["Restamos los exponentes.", r`e^{-2 + 1} = e^{-1}`]], "La condición quita los 10 primeros minutos.")],
  "est3-proceso": [en(2, "est3-t-proceso", "¿Cómo paso de una media a la otra?", [["Suponemos 4 averías al día de media.", r`\lambda = 4`], ["Repartimos el día entre ellas.", r`\mu = \dfrac{1}{4}\ \text{de día} = 6\ \text{h}`]], "El tiempo medio es la inversa del número medio de averías.")],
  "est3-forma": [en(2, "est3-t-forma", "¿Cómo va a fallar menos una pieza vieja?", [["Pensamos en un lote con algunas piezas mal hechas: fallan enseguida.", r`k < 1`], ["Las que nos quedan después son las buenas.", r`h(t)\ \text{baja}`]], "No mejora la pieza: se van quedando las que salieron bien.")],
};

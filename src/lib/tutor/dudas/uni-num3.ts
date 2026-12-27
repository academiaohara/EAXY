import { dudasExtra } from "@/components/lesson/notebook/uni-extra/ejercicios";
import { EJ_NUM } from "@/components/lesson/notebook/uni-extra/ej-num";
import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

const COURSE = "Ingeniería; Métodos Numéricos";
const r = String.raw;
/** [pregunta, [frase, cuenta?][], conclusión] */
type D = [string, [string, string?][], string];
const ejercicio = (index: number, slug: string, dudas: D[]): ExerciseDoubts => ({
  id: `unum3-${slug}`, setId: "num3-ejercicios", index, course: COURSE,
  sections: dudas.map(([question, pasos, result], k) => {
    const steps = pasos.map(([say, tex]): DoubtStep => ({ say, ...(tex ? { tex } : {}) }));
    const doubt: Doubt = { id: `unum3-${slug}-${k + 1}`, question, steps, result: { say: result } };
    return { at: k + 1, doubts: [doubt] };
  }),
});

export const DUDAS_UNI_NUM3: ExerciseDoubts[] = [
  ejercicio(0, "lu", [
    ["¿Por qué no miramos el menor de orden 3?", [["El último pivote ya no lo usamos para dividir."]], "Para que exista la LU solo pedimos los menores hasta n − 1."],
    ["¿De dónde sale el 7 de la fila 2?", [["Restamos 2 veces la fila 1.", r`-1 - 2 \cdot (-4) = 7`]], "Es el segundo pivote."],
    ["¿Por qué ahora dividimos entre 7 y no entre 1?", [["En la columna 2 tomamos como pivote el número de la diagonal ya transformada.", r`m_{32} = \dfrac{12}{7}`]], "Cada columna usa su propio pivote."],
    ["¿Cómo sabemos que está bien?", [["Multiplicamos la fila 3 de L por la columna 3 de U.", r`4 \cdot 2 + \dfrac{12}{7} \cdot (-7) + 12 = 8`]], "Sale a₃₃, como debe."],
  ]),
  ejercicio(1, "palu", [
    ["¿Por qué el multiplicador de la fila 3 es cero?", [["La fila 3 ya tiene un cero bajo el pivote, así que no le restamos nada."]], "Apuntamos un 0 en L."],
    ["¿Por qué cambiamos las filas?", [["Comparamos los dos candidatos de la columna 2.", r`3 > \dfrac{16}{7} \approx 2{,}29`]], "Con pivote parcial siempre tomamos el mayor en valor absoluto."],
    ["¿Cómo sale −26/7?", [["Ponemos todo en séptimos.", r`\dfrac{16}{21} \cdot 6 = \dfrac{32}{7}`], ["Restamos.", r`\dfrac{6}{7} - \dfrac{32}{7} = -\dfrac{26}{7}`]], "Lo dejamos en fracción, sin redondear."],
    ["¿Por qué en L aparece 1/7 en la fila 3?", [["Cuando cambiamos las filas 2 y 3, movemos también sus multiplicadores."]], "El 1/7 era de la fila que ahora es la tercera."],
  ]),
  ejercicio(2, "sinlu", [
    ["¿Por qué no existe ninguna?", [["Si existiera, el menor de orden 2 sería el producto de dos pivotes, y sabemos que ese producto es cero."], ["Con un pivote nulo en U tendríamos determinante cero.", r`\det A = -8 \ne 0`]], "Es una contradicción: no hay LU."],
    ["¿Por qué el multiplicador es negativo?", [["Dividimos el número que borramos entre el pivote.", r`\dfrac{-8}{16} = -\dfrac{1}{2}`]], "Restar un múltiplo negativo es sumar."],
    ["¿Por qué hay un segundo cambio?", [["Tras la columna 1 tenemos un cero en la diagonal.", r`(0, 0, 1/2)`], ["Subimos la fila que tiene el −1."]], "Con pivote parcial siempre podemos seguir."],
    ["¿Qué es la matriz D?", [["Ponemos en ella la diagonal de U.", r`LU = (LD)(D^{-1}U)`]], "El producto no cambia; solo repartimos de otra forma."],
    ["¿Cómo sale −1/8?", [["Dividimos la fila 1 entre su pivote.", r`\dfrac{-2}{16} = -\dfrac{1}{8}`]], "Así queda un 1 en la diagonal."],
  ]),
  ejercicio(3, "escalado", [
    ["¿Por qué no elegimos la fila 1, que empieza igual que la 2?", [["Comparamos cada 2 con el tamaño de su fila.", r`\dfrac{2}{6} < \dfrac{2}{4}`]], "Pesa más el 2 de la fila con números pequeños."],
    ["¿Por qué recalculamos las escalas?", [["Las filas han cambiado y la columna 1 ya no cuenta: miramos desde la columna 2."]], "En cada columna calculamos escalas nuevas."],
    ["¿Qué significa la barra del último vector?", [["Separamos con ella los coeficientes del término independiente.", r`-5t = 0`]], "De ahí sacamos t = 0."],
    ["¿Cómo comprobamos la solución?", [["Sustituimos en la primera ecuación original.", r`0 - 12 + 12 + 0 = 0`]], "Se cumple."],
  ]),
  ejercicio(4, "resolver", [
    ["¿Por qué cambiamos el orden de b?", [["Hemos cambiado las ecuaciones 2 y 3, y movemos sus términos con ellas."]], "Si no lo hacemos, resolvemos otro sistema."],
    ["¿De dónde sale el signo más?", [["Pasamos al otro lado los coeficientes de L.", r`-\dfrac{1}{2} y_1 + \dfrac{1}{2} y_2 + y_3 = -4`]], "Al despejar cambiamos los signos."],
    ["¿Por qué empezamos por x₃?", [["La última fila de U solo nos deja una incógnita.", r`-2 x_3 = 2`]], "Desde ahí subimos."],
  ]),
  ejercicio(5, "choa", [
    ["¿Por qué exigimos que sea simétrica?", [["El producto que buscamos siempre nos da una matriz simétrica.", r`(L L^{T})^{T} = L L^{T}`]], "Si A no lo fuera, no podríamos escribirla así."],
    ["¿Cómo se despeja esa desigualdad?", [["Pasamos el cuadrado al otro lado.", r`a^2 < 1`]], "Nos queda a entre −1 y 1."],
    ["¿Cómo encontramos el factor (a − 1)²?", [["Probamos a = 1 y vemos que el polinomio se anula.", r`2 - 3 + 1 = 0`], ["Dividimos por Ruffini dos veces."]], "Queda el factor 2a + 1."],
    ["¿Por qué quitamos a = 1?", [["Ahí tenemos un menor igual a cero, y pedimos que sea positivo.", r`(1 - 1)^2 (2 + 1) = 0`]], "Además, con a = 1 ya falla el segundo menor."],
    ["¿Por qué l₁₁ es 1?", [["Tomamos la raíz del primer elemento.", r`\sqrt{1} = 1`]], "Debajo dividimos entre 1 y queda 0,5."],
    ["¿Qué restamos dentro de la raíz?", [["Restamos el cuadrado de lo que ya tenemos en la fila 2.", r`1 - 0{,}25 = 0{,}75`]], "Por eso no sale 1."],
    ["¿De dónde sale 0,0833?", [["Elevamos al cuadrado el elemento anterior.", r`0{,}2887^2 \approx 0{,}0833`]], "Restamos los dos cuadrados de la fila 3."],
  ]),
  ejercicio(6, "cond", [
    ["¿Cómo sale 1 − a − c?", [["Desarrollamos por la primera fila.", r`(1 - c) - a (1 - 0)`]], "Hay inversa si no vale cero."],
    ["¿Qué pasa con el caso a = 1, c = 0?", [["Sumamos a y c y nos da 1.", r`a + c = 1`]], "Es singular: no tiene número de condición."],
    ["¿Por qué sumamos columnas?", [["Usamos la norma 1, que mira columnas.", r`1 + 1 + 1 = 3`]], "En las dos matrices la mayor columna suma 3."],
    ["¿Cómo sale el residuo?", [["Multiplicamos A por la aproximación y lo restamos de b.", r`1 - 0{,}989898 = 0{,}010102`]], "Las tres componentes nos salen iguales."],
    ["¿No bastaba con el determinante positivo?", [["Aquí ni siquiera lo tenemos positivo.", r`\det A = -1`]], "Nos basta un menor no positivo para descartarlo."],
  ]),
  ejercicio(7, "residuo", [
    ["¿Cómo sale 0,09 en la primera fila?", [["Multiplicamos la fila 1 por la aproximación.", r`7 \cdot 0{,}26 - 5 \cdot 0{,}31 + 0{,}64 = 0{,}91`]], "Le restamos eso a 1."],
    ["¿Qué hacemos con el 1/624?", [["Lo multiplicamos también por la suma de la fila.", r`\dfrac{432}{624} = \dfrac{9}{13}`]], "Si lo olvidamos, cond sale 624 veces mayor."],
    ["¿Por qué dividimos entre 3?", [["Comparamos el residuo con b, cuya mayor componente es 3."]], "Así tenemos el residuo relativo."],
    ["¿Qué nos dice el intervalo?", [["Sabemos que el error relativo no pasa del 27 %."]], "No nos da el error exacto, solo entre qué valores está."],
  ]),
  ejercicio(8, "perturbacion", [
    ["¿Qué fila es la mayor de la inversa?", [["Sumamos la tercera sin signos.", r`6 + 8 + 15 = 29`]], "Y la dividimos entre 7."],
    ["¿Hace falta redondear aquí?", [["Guardamos cuatro decimales para no perder precisión al dividir."]], "Redondeamos solo al final."],
    ["¿Por qué la cota nos garantiza algo?", [["Si hacemos pequeña la cota, el error, que es menor, también lo es."]], "Por eso exigimos la tolerancia al lado derecho."],
    ["¿Por qué no 6,59?", [["Calculamos el tope.", r`\approx 6{,}583 \cdot 10^{-5}`]], "Lo redondeamos hacia abajo para seguir dentro."],
  ]),
  ejercicio(9, "jacobi", [
    ["¿Por qué x no depende de nadie?", [["La primera ecuación solo nos deja x."]], "Sale 2 en todas las iteraciones."],
    ["¿Por qué hay ceros en la diagonal de B?", [["Cada incógnita la despejamos en función de las otras."]], "Ninguna aparece en su propio despeje."],
    ["¿Qué norma usamos?", [["Sumamos cada fila sin signos y tomamos la mayor."]], "Con una sola norma menor que 1 nos basta."],
    ["¿En la iteración 2 uso la y nueva para z?", [["En Jacobi usamos la y de la iteración anterior.", r`z = \dfrac{5 - 2}{2}`]], "Usar la nueva sería Gauss-Seidel."],
  ]),
  ejercicio(10, "seidel", [
    ["¿Hay que despejar en ese orden?", [["Despejamos de la ecuación i la incógnita i."]], "Cambiar el orden daría otro método."],
    ["¿Por qué +t?", [["Pasamos −t al otro lado.", r`8z = 1 - x - 5y + t`]], "Cambia de signo."],
    ["¿Qué t usamos para calcular z?", [["Todavía usamos la vieja, que vale 0."]], "La t nueva la calculamos después."],
  ]),
  ejercicio(11, "spd", [
    ["¿Por qué no usamos la diagonal dominante?", [["Comprobamos que las filas 1 y 2 sí la cumplen.", r`2 > 1{,}5; \quad 3 > 1{,}5 + 1 = 2{,}5`], ["Vemos que falla la fila 3: su diagonal no supera al resto, lo iguala.", r`1 = 1`]], "Buscamos otro criterio."],
    ["¿Qué significa tridiagonal?", [["Solo tenemos números en la diagonal y en sus dos vecinas."]], "En ese caso los dos radios van ligados."],
    ["¿De dónde sale −1/3?", [["Despejamos la segunda ecuación y dividimos entre 3.", r`y = \dfrac{0 + 1{,}5 x - z}{3}`]], "El coeficiente de z es −1/3."],
    ["¿Por qué no hay que multiplicar nada?", [["Multiplicamos B por un vector de ceros.", r`B_J \cdot 0 = 0`]], "Solo nos queda c."],
  ]),
  ejercicio(12, "alfa", [
    ["¿Por qué el signo en la fila 1?", [["Dividimos entre −2.", r`x = -\dfrac{b_1 + \alpha y}{2}`]], "La diagonal negativa se arrastra al despeje."],
    ["¿Por qué la norma es |α|?", [["Sumamos la fila 2 sin signos.", r`\dfrac{|\alpha|}{2} + \dfrac{|\alpha|}{2}`]], "Es la mayor de las tres."],
    ["¿Cómo desarrollamos el determinante?", [["Nos quedan el producto de la diagonal y dos términos cruzados.", r`-\lambda^3 + \lambda \dfrac{\alpha^2}{4} + \lambda \dfrac{\alpha^2}{4}`]], "Sacamos λ factor común."],
    ["¿Qué raíces tiene?", [["Igualamos cada factor a cero.", r`\lambda = 0; \; \lambda = \pm \dfrac{\alpha}{\sqrt{2}}`]], "Nos quedamos con la de mayor valor absoluto."],
    ["¿No contradice al apartado a?", [["La condición de antes nos daba un intervalo más pequeño.", r`(-1, 1)`]], "Suficiente no es necesaria."],
  ]),
  ...dudasExtra(EJ_NUM, "num3-ejercicios", 13, "Ingeniería; Métodos Numéricos"),
];

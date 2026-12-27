import { dudasExtra } from "@/components/lesson/notebook/uni-extra/ejercicios";
import { EJ_EST } from "@/components/lesson/notebook/uni-extra/ej-est";
import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

const COURSE = "Ingeniería; Estadística";
const r = String.raw;
/** [pregunta, [frase, cuenta?][], conclusión] */
type D = [string, [string, string?][], string];
const ejercicio = (index: number, slug: string, dudas: D[]): ExerciseDoubts => ({
  id: `uest5-${slug}`, setId: "est5-ejercicios", index, course: COURSE,
  sections: dudas.map(([question, pasos, result], k) => {
    const steps = pasos.map(([say, tex]): DoubtStep => ({ say, ...(tex ? { tex } : {}) }));
    const doubt: Doubt = { id: `uest5-${slug}-${k + 1}`, question, steps, result: { say: result } };
    return { at: k + 1, doubts: [doubt] };
  }),
});

export const DUDAS_UNI_EST5: ExerciseDoubts[] = [
  ejercicio(0, "aficiones", [
    ["¿Por qué no son datos relacionados?", [["Miramos quién aporta cada dato: personas de países distintos."], ["No podemos unir ningún aficionado de A con uno concreto de B."]], "Sin parejas, las muestras son independientes."],
    ["¿Para qué quiero la F?", [["La F nos dice si las dos varianzas se pueden considerar iguales.", r`H_0 : \sigma_A^2 = \sigma_B^2`]], "Con varianzas iguales va la t común y, si no, la de Welch."],
    ["¿Por qué el igual está en la nula?", [["Escribimos en la alternativa lo que queremos demostrar.", r`\mu_A < \mu_B`], ["Dejamos en la nula todo lo demás, con el igual.", r`\mu_A \ge \mu_B`]], "La nula siempre lleva el igual."],
  ]),
  ejercicio(1, "normalidad", [
    ["¿Puedo poner la no normalidad en la nula?", [["No elegimos: el test de Shapiro-Wilk ya está construido con la normalidad en la nula."]], "En este test H0 es siempre «es normal»."],
    ["¿Con qué comparo, con W o con p?", [["Comparamos solo el p-value con α.", r`0{,}443 \ge 0{,}05`]], "W no hace falta para decidir."],
    ["¿Significa que seguro que es normal?", [["No rechazar solo nos dice que los datos son compatibles con una normal."]], "No lo demuestra: permite suponerlo."],
  ]),
  ejercicio(2, "regiones", [
    ["¿Y los 50 municipios no bastan para usar t en A?", [["Seguimos el criterio del curso: con asimetría y atípicos usamos Wilcoxon."]], "La forma de la muestra A desaconseja la t."],
    ["¿Cómo sé que la salida 1 es de B?", [["Nos fijamos en el nombre de la prueba: es una t."], ["La t es la que hemos asignado a B."]], "La salida que dice One Sample t-test va con B."],
    ["¿Por qué un p tan pequeño?", [["Medimos la distancia a 4 en errores típicos y sale muy grande.", r`\dfrac{3 - 4}{0{,}92 / \sqrt{50}} \approx -7{,}69`]], "Una media de 3 sería rarísima si fuera al menos 4."],
    ["¿Por qué escribo Me y no μ?", [["Con Wilcoxon contrastamos la mediana, no la media."]], "La prueba sin normalidad habla de la mediana."],
    ["¿La media 3,86 no es ya menor que 4?", [["En la muestra sí, pero nos preguntan por la población."], ["La diferencia es pequeña comparada con la dispersión que vemos.", r`S = 3{,}41`]], "Puede deberse al azar de la muestra."],
    ["¿Aquí es de una o de dos colas?", [["Nos preguntan si son distintos, sin decir en qué sentido."]], "Es de dos colas."],
  ]),
  ejercicio(3, "temporada", [
    ["¿Por qué el 435 va en las dos hipótesis?", [["Comparamos el gasto medio con ese valor fijo."]], "Es el valor de referencia del contraste."],
    ["¿De dónde sale el 10?", [["Dividimos la desviación entre la raíz del tamaño.", r`\dfrac{110}{\sqrt{121}} = \dfrac{110}{11} = 10`]], "Es el error típico de la media."],
    ["¿Por qué no uso 1,9799?", [["Ese valor nos deja 0,025 en cada cola."], ["Aquí queremos toda el área 0,05 a la izquierda."]], "Con una cola se usa 1,6577."],
    ["¿Qué significa estar por debajo de −1,6577?", [["Vemos que el estadístico cae en la zona rara si la nula fuera cierta."]], "Es tan bajo que rechazamos la nula."],
  ]),
  ejercicio(4, "platos", [
    ["¿Por qué no pongo 219 en la hipótesis?", [["Las hipótesis hablan de la población, y 219 es lo que medimos en la muestra."]], "En la hipótesis va el valor de referencia, 208."],
    ["¿Cómo sale la suma?", [["Sumamos los cinco pesos.", r`224{,}37 + 235{,}46 + 221{,}12 + 198{,}47 + 216{,}45 = 1095{,}87`]], "Después dividimos entre 5."],
    ["¿Por qué entre 4 y no entre 5?", [["Usamos la desviación muestral, que divide entre n − 1."]], "Es la S que acompaña a la t."],
    ["¿Qué es el denominador?", [["Calculamos el error típico de la media.", r`\dfrac{13{,}5286}{\sqrt{5}} \approx 6{,}0502`]], "Mide cuánto varía la media de cinco platos."],
    ["¿Por qué t con 4 y no con 5?", [["Los grados de libertad que usamos son n − 1.", r`5 - 1 = 4`]], "El dato de t con 5 está para despistar."],
  ]),
  ejercicio(5, "calorias", [
    ["¿Por qué no es una media?", [["Nos preguntan qué parte de la gente cumple una condición."]], "Es un porcentaje: una proporción."],
    ["¿Puede ser H1 con menor?", [["Ponemos en la alternativa lo que pregunta el enunciado: que es mayor."]], "No: la pregunta es «mayor que 0,8»."],
    ["¿Y con α = 0,01?", [["Volvemos a comparar.", r`0{,}032 \ge 0{,}01`]], "Con ese nivel no se rechazaría."],
  ]),
  ejercicio(6, "cadena", [
    ["¿Se escribe 75 o 0,75?", [["Trabajamos en tanto por uno.", r`75\,\% = 0{,}75`]], "En las fórmulas va 0,75."],
    ["¿Ya se ve la respuesta aquí?", [["Vemos que la muestra queda por debajo de lo que se afirma.", r`0{,}71 < 0{,}75`]], "Sí se intuye, pero hay que contrastarlo."],
    ["¿Por qué sale negativo?", [["Restamos a la proporción muestral una mayor.", r`0{,}71 - 0{,}75 = -0{,}04`]], "La muestra está por debajo de 0,75."],
    ["¿Por qué 1,4758 y no 1,8119?", [["Dejamos 0,07 en una sola cola.", r`P(Z < 1{,}4758) = 0{,}93`]], "1,8119 sería para dos colas."],
    ["¿Entonces son menos del 75 %?", [["No lo hemos contrastado: solo nos preguntaban si eran más."]], "Solo decimos que no hay evidencia de que sean más."],
  ]),
  ejercicio(7, "regularidad", [
    ["¿Basta con que falle uno?", [["La F necesita que las dos sean normales, y aquí tenemos una que no."]], "Sí, con uno basta."],
    ["¿Por qué Levene?", [["Comparamos varianzas sin pedir normalidad."]], "Es la alternativa a la F."],
    ["¿Por qué se escribe σ y no S?", [["Contrastamos las varianzas de la población; las S ya las conocemos."]], "Las hipótesis usan σ."],
    ["¿Quiere decir que son iguales?", [["Solo decimos que no tenemos pruebas de que difieran."]], "No se demuestra la igualdad."],
    ["¿Por qué pueden diferir las S?", [["Con seis vueltas la desviación cambia mucho de una muestra a otra, y lo vemos como azar."]], "La muestra no es la población."],
  ]),
  ejercicio(8, "circuitos", [
    ["¿Por qué restamos?", [["Unimos cada vuelta de A con la misma de B.", r`304 - 278 = 26`]], "Con parejas, el problema pasa a ser de una sola variable."],
    ["¿No es 0,07526 mayor que 0,05?", [["Sí, pero aquí comparamos con el nivel pedido.", r`0{,}07526 < 0{,}1`]], "Con α = 0,1 se rechaza la normalidad."],
    ["¿Por qué se contrasta que sea 0?", [["Si los dos circuitos fueran iguales, esperaríamos diferencias centradas en cero."]], "Cero significa que no hay diferencia."],
    ["¿Se ve en los datos?", [["Vemos que todas las diferencias son positivas y grandes."]], "Sí, y el contraste lo confirma."],
  ]),
  ejercicio(9, "ciudades", [
    ["¿Qué miro primero?", [["Comprobamos la normalidad de cada ciudad por separado."]], "Las dos superan 0,05."],
    ["¿Qué número es 2.2e-16?", [["Lo leemos como una potencia de diez.", r`2{,}2 \cdot 10^{-16}`]], "Es prácticamente cero."],
    ["¿Y si las varianzas fueran iguales?", [["Usaríamos la t común de muestras independientes."]], "Solo cambia la versión de la t."],
    ["¿Puede ser dos colas?", [["Nos preguntan si es menor, no si es distinto."]], "Es de una cola."],
    ["¿Con α = 0,15 cambiaría?", [["Compararíamos otra vez.", r`0{,}138 < 0{,}15`]], "Sí, pero el nivel pedido es 0,05."],
  ]),
  ejercicio(10, "maquinas", [
    ["¿Con 250 y 250 no son parejas?", [["Tener el mismo número no nos une ningún producto con otro."]], "Son independientes."],
    ["¿Quiere decir que son iguales?", [["Decimos solo que no vemos una diferencia clara."]], "No rechazar no prueba la igualdad."],
    ["¿Por qué medianas?", [["Sin normalidad usamos Wilcoxon, que nos habla de la mediana."]], "Cambia el parámetro contrastado."],
    ["¿Por qué cambian las hipótesis?", [["Ahora preguntan por un sentido concreto y lo ponemos en la alternativa.", r`\mu_1 > \mu_2`]], "La pregunta es de una cola."],
    ["¿Cómo puede salir 0,234 antes y 0,003 ahora?", [["Medimos otras dos máquinas, con otros datos. Con los datos de a), al pasar a una sola cola obtendríamos, como poco, la mitad.", r`0{,}234 / 2 = 0{,}117`]], "Cambia el p-valor porque cambian los datos."],
  ]),
  ejercicio(11, "corrosion", [
    ["¿Por qué con 0,01?", [["Usamos el nivel que fija el enunciado.", r`\alpha = 0{,}01`]], "Todas las comparaciones son con 0,01."],
    ["¿Basta que uno no sea normal?", [["Para usar la t necesitamos los dos."]], "Sí, vamos a Wilcoxon."],
    ["¿Cuál de los dos procesos es mejor?", [["El contraste que hemos hecho solo nos dice que difieren."]], "Habría que plantear una alternativa de un lado."],
    ["¿Por qué ahora sí se puede usar t?", [["Comparamos los dos p-valores con 0,01.", r`0{,}091 \ge 0{,}01; \quad 0{,}329 \ge 0{,}01`]], "Las dos se pueden suponer normales."],
  ]),
  ...dudasExtra(EJ_EST, "est5-ejercicios", 12, "Ingeniería; Estadística"),
];

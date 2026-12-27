import { dudasExtra } from "@/components/lesson/notebook/uni-extra/ejercicios";
import { EJ_EST } from "@/components/lesson/notebook/uni-extra/ej-est";
import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

/** Estadística; Tema 3 (variables aleatorias y distribuciones): una duda por paso de cada ejercicio resuelto. */
const COURSE = "Ingeniería; Estadística";
const r = String.raw;
/** [pregunta, [frase, cuenta?][], conclusión] */
type D = [string, [string, string?][], string];

const ejercicio = (index: number, slug: string, dudas: D[]): ExerciseDoubts => ({
  id: `uest3-${slug}`,
  setId: "est3-ejercicios",
  index,
  course: COURSE,
  sections: dudas.map(([question, pasos, result], k) => {
    const steps = pasos.map(([say, tex]): DoubtStep => ({ say, ...(tex ? { tex } : {}) }));
    const doubt: Doubt = { id: `uest3-${slug}-${k + 1}`, question, steps, result: { say: result } };
    return { at: k + 1, doubts: [doubt] };
  }),
});

export const DUDAS_UNI_EST3: ExerciseDoubts[] = [
  ejercicio(0, "ingreso", [
    ["¿Por qué la variable es el dinero y no la instalación?", [["Preguntan por el ingreso, así que miramos cuánto deja cada usuario."], ["La instalación solo nos dice qué precio toca."]], "La variable toma los valores 6, 4, 2 y 1, no los nombres de los deportes."],
    ["¿No bastaría con hacer la media de los cuatro precios?", [["Así daríamos el mismo peso a los cuatro.", r`\dfrac{6 + 4 + 2 + 1}{4} = 3{,}25`], ["Pero hay cuatro veces más gente en pádel que en gimnasio, y eso lo tenemos que contar."]], "No. Cada precio pesa según la gente que lo paga."],
    ["¿Qué elevo al cuadrado, el precio o la probabilidad?", [["Elevamos solo el precio y dejamos igual la probabilidad.", r`6^2 \cdot 0{,}2 = 7{,}2`]], "Solo el precio. El 0,2 sigue diciendo cuánta gente lo paga."],
    ["¿Por qué se resta la media al cuadrado?", [["Queremos lo que se apartan los precios de la media, no los precios en sí."], ["Al restar quitamos la parte que se debe a la media.", r`3{,}5^2 = 12{,}25`]], "Es la forma corta de promediar las distancias a la media al cuadrado."],
    ["¿Por qué no se queda en 2,65?", [["La varianza está en euros al cuadrado y no la podemos comparar con la media."], ["Al hacer la raíz volvemos a euros."]], "Piden la desviación típica, que es la raíz de la varianza."],
  ]),
  ejercicio(1, "escalera", [
    ["¿Cómo sé que antes de 0 no hay nada?", [["Miramos la gráfica a la izquierda del 0: la función vale 0."], ["Todo lo que sube en el 0 se lo asignamos a ese valor."]], "El salto en 0 es entero de ese valor."],
    ["¿Por qué no vale 0,75 como probabilidad de 1?", [["El 0,75 acumula los valores 0 y 1, así que quitamos el primero.", r`0{,}75 - 0{,}4 = 0{,}35`]], "0,75 es la probabilidad de 1 o menos, no la de 1."],
    ["¿Y el valor 2, que está entre 1 y 3?", [["En 2 la línea es plana, así que no sumamos nada.", r`F(2) - F(1) = 0`]], "Su probabilidad es 0: la variable no toma ese valor."],
    ["¿Para qué escribo el sumando del 0?", [["Al multiplicar por 0, no cambiamos la suma."], ["Lo ponemos para no olvidar ningún valor de la tabla."]], "Puedes quitarlo: la media sale igual."],
    ["¿Qué pasa si elevo las probabilidades?", [["Tendríamos otra cosa, que no sirve para la varianza."], ["Solo elevamos los valores.", r`3^2 \cdot 0{,}25 = 2{,}25`]], "Es el fallo más común: la probabilidad no se toca."],
    ["¿Cómo compruebo que 1,39 tiene sentido?", [["Hacemos la raíz para volver a las unidades de X.", r`\sqrt{1{,}39} \approx 1{,}18`], ["Comparamos con los valores, que van de 0 a 3."]], "Una desviación de 1,18 es razonable con valores de 0 a 3."],
  ]),
  ejercicio(2, "teoria", [
    ["Si todos tienen probabilidad 0, ¿no suman 0?", [["No los podemos sumar uno a uno, porque hay infinitos."], ["Los agrupamos en tramos, y ahí sí hay área."]], "La probabilidad aparece en los tramos, no en los puntos."],
    ["¿Es la altura de la curva una probabilidad?", [["No: para tener probabilidad necesitamos altura y anchura."], ["En un tramo muy estrecho, multiplicamos las dos.", r`P \approx f(x) \cdot \Delta x`]], "La altura solo compara: donde es más alta, los valores salen más."],
    ["¿Puedo decir que la densidad es menor que 1?", [["No siempre. Probamos con un tramo corto de anchura 0,5.", r`0{,}5 \cdot 2 = 1`], ["Vemos una densidad de altura 2 que es válida."]], "No. Lo que no pasa de 1 es el área."],
  ]),
  ejercicio(3, "servidor", [
    ["¿Por qué se integra solo de 0 a 1?", [["Fuera de ese tramo la densidad vale 0 y no sumamos nada."]], "Una proporción siempre está entre 0 y 1."],
    ["¿Por qué aparece una x multiplicando?", [["En la media multiplicamos cada valor por su densidad."], ["Es lo mismo que hacemos con la tabla en una discreta."]], "Esa x es el valor de la variable, no un error."],
    ["¿De dónde sale c = 2?", [["Juntamos los términos con c a un lado.", r`\dfrac{c}{3} - \dfrac{c}{4} = \dfrac{c}{12}`], ["Pasamos el 1/2 al otro lado.", r`\dfrac{c}{12} = \dfrac{2}{3} - \dfrac{1}{2} = \dfrac{1}{6}`]], "Al multiplicar por 12 queda 2."],
    ["¿Hace falta comprobar el signo?", [["Con otros datos podríamos obtener una recta que baja de 0."], ["Miramos los extremos: en 0 vale 0 y en 1 vale 2."]], "Sí: sin esa comprobación no sabes si es una densidad."],
    ["¿Por qué 0,5 y no otro número?", [["Si llamamos x a la parte resuelta, la fallida es el resto.", r`1 - x > x \Rightarrow x < 0{,}5`]], "Las fallidas ganan cuando las resueltas no llegan a la mitad."],
  ]),
  ejercicio(4, "padel", [
    ["¿Cómo sé que es binomial?", [["Repetimos cinco veces la misma pregunta: ¿juega al pádel?"], ["Contamos los que responden que sí, con probabilidad fija."]], "Dos resultados, misma probabilidad e independencia: binomial."],
    ["¿«Como mucho uno» incluye el uno?", [["Leemos la frase con el valor: con uno se cumple."], ["Con dos nos pasamos."]], "Sí: vale 0 y vale 1."],
    ["¿Por qué el combinatorio vale 1?", [["Contamos los órdenes en los que nadie juega.", r`\binom{5}{0} = \dfrac{5!}{0! \cdot 5!} = 1`]], "Solo hay una forma: que ninguno de los cinco juegue."],
    ["¿Por qué se multiplica por 5?", [["No sabemos quién juega: puede ser el primero, el segundo o cualquiera de los cinco."], ["Sumamos cinco casos iguales."]], "Sin el 5 calcularías que juega uno concreto."],
    ["¿No sería mejor restar a 1?", [["Restando tendríamos que calcular cuatro casos: 2, 3, 4 y 5."], ["Aquí solo sumamos dos."]], "El complementario conviene cuando deja menos sumandos."],
  ]),
  ejercicio(5, "reventones", [
    ["¿Por qué n es 80 y no 20?", [["La probabilidad que nos dan es de cada neumático."], ["Por eso contamos neumáticos: cuatro por coche."]], "Las pruebas son los neumáticos."],
    ["¿Puedo usar la normal con n tan grande?", [["Comprobamos cuántos reventones se esperan.", r`np = 80 \cdot 0{,}0254 \approx 2{,}03`], ["Para aproximar por la normal pedimos que ese número pase de 5."]], "No. La normal daría un resultado falso, cercano a 0,51."],
    ["¿De dónde sale 0,9746?", [["Calculamos la probabilidad de que un neumático aguante.", r`1 - 0{,}0254 = 0{,}9746`]], "Es la de no reventar, y se repite 80 veces."],
    ["¿Por qué el exponente es 79?", [["De los 80, apartamos el que revienta."], ["Los demás aguantan, y multiplicamos 79 veces.", r`80 - 1 = 79`]], "Uno falla y 79 no: los exponentes suman 80."],
    ["¿No es mucha probabilidad para algo tan raro?", [["En un neumático es raro, pero miramos 80 a la vez."], ["Esperamos unos dos reventones de media."]], "Con dos de media, que haya 2 o más es lo normal."],
  ]),
  ejercicio(6, "asistente", [
    ["¿Qué significa que z valga 2?", [["Medimos la distancia a la media en desviaciones.", r`11 - 10 = 1 = 2 \cdot 0{,}5`]], "11 s está dos desviaciones por encima de la media."],
    ["¿Por qué no es 0,977?", [["Con 0,977 tendríamos los que esperan menos de 11 s."], ["Nos piden los que esperan más, que son muy pocos."]], "Es la otra cola: se resta a 1."],
    ["¿No necesito ningún dato para esto?", [["Tipificamos y sale 0.", r`z = \dfrac{10 - 10}{0{,}5} = 0`], ["Partimos la campana justo por el centro."]], "No: por simetría, a cada lado de la media queda la mitad."],
  ]),
  ejercicio(7, "piezas", [
    ["¿Por qué no son simétricos alrededor de 20?", [["Los límites los ponemos alrededor de 20,015, que es el centro de lo que se acepta."], ["Las piezas que fabricamos salen alrededor de 20."]], "El centro de lo que se pide y la media de lo que se fabrica no coinciden."],
    ["¿Por qué resto 20 y no 20,015?", [["Para tipificar usamos la media de la variable."], ["Lo que medimos es el diámetro, y su media es 20."]], "20,015 solo sirve para hallar los límites."],
    ["¿Cómo se pasa de −1 a 1?", [["Por simetría, dejamos la misma área a la izquierda de −1 que a la derecha de 1.", r`P(Z < -1) = P(Z > 1)`]], "Y la derecha de 1 es 1 menos el dato."],
    ["¿Qué hago con el 4?", [["Más allá de 4 desviaciones no queda casi nada, así que tomamos 1.", r`P(Z < 4) \approx 1`]], "Por arriba no se rechaza casi ninguna pieza: el área que falta está a la izquierda."],
  ]),
  ejercicio(8, "apagon", [
    ["¿El 0,5 % de qué?", [["Leemos el enunciado: se compara con lo producido, 743 MWh."], ["Escribimos el 0,5 % como 0,005."]], "De 743: son 3,715 MWh."],
    ["¿Por qué sale lo mismo que en MWh?", [["Dividimos entre la desviación, que aquí vale 1.", r`\dfrac{3{,}715}{1} = 3{,}715`]], "Casualidad del enunciado: con otra desviación cambiaría."],
    ["¿Ya está, con 0,0001?", [["Hasta aquí solo contamos el consumo demasiado alto."], ["También tenemos apagón si se consume demasiado poco."]], "No: falta la cola de la izquierda."],
    ["¿Puedo multiplicar siempre por 2?", [["Lo hacemos porque los dos límites están a la misma distancia de la media."], ["Si no lo estuvieran, calcularíamos cada cola por separado."]], "Solo con límites simétricos."],
  ]),
  ejercicio(9, "lineal", [
    ["¿Puede una media ser negativa?", [["Buscamos la media entre los valores que toma Y."], ["Con X cerca de 5 obtenemos valores negativos.", r`7 - 3 \cdot 5 = -8`]], "Sí. Lo que no puede ser negativo es la desviación."],
    ["¿Por qué desaparece el 7?", [["Al sumar 7 movemos todos los valores lo mismo."], ["No los separamos ni los juntamos."]], "Una suma fija no cambia la dispersión."],
    ["¿No sería −6?", [["Una desviación mide distancias, así que tomamos la raíz positiva."], ["Es lo mismo que usamos con el valor absoluto.", r`\sqrt{(-3)^2} \cdot 2 = 3 \cdot 2 = 6`]], "No: siempre es positiva o cero."],
    ["¿Cómo sé que Y también es normal?", [["Al multiplicar y sumar solo estiramos, giramos y movemos la campana."]], "Su forma no cambia: sigue siendo una normal."],
  ]),
  ejercicio(10, "total", [
    ["El ingreso por persona no es normal. ¿Puedo usar la normal?", [["Una persona sola, no. Pero sumamos 64."], ["Con 30 o más sumandos independientes nos vale el teorema central del límite."]], "Sí: lo que es casi normal es el total."],
    ["¿Por qué se multiplica por 64?", [["Esperamos 3,5 € de cada persona y sumamos las 64."]], "La media del total es la suma de las medias."],
    ["¿Por qué la desviación no se multiplica por 64?", [["Lo que sumamos son las varianzas.", r`\sigma_S^2 = 64 \cdot \sigma^2`], ["Al hacer la raíz nos queda el 8.", r`\sqrt{64} = 8`]], "Los ingresos altos y bajos se compensan en parte."],
    ["¿Está mal que z sea negativo?", [["Comparamos 210 con la media, 224: queda por debajo."], ["Por eso obtenemos signo menos."]], "Está bien: el signo dice a qué lado de la media cae."],
    ["¿Por qué aquí no se resta a 1?", [["Nos piden a la derecha de un valor negativo."], ["Por simetría, la cambiamos por la izquierda del positivo, que es el dato."]], "Además encaja: más de la mitad de los días se pasa de 210 €."],
  ]),
  ejercicio(11, "entre", [
    ["¿Por qué no pongo 20 en el exponente?", [["El 20 es la media, y en la fórmula necesitamos su inversa."], ["Con 20 tendríamos veinte preguntas por minuto."]], "El parámetro es el número de preguntas por minuto: 0,05."],
    ["¿Dónde han ido los unos?", [["Restamos las dos acumuladas completas.", r`(1 - e^{-0{,}5}) - (1 - e^{-0{,}25})`], ["Los dos unos los cancelamos."]], "Se van al restar, y las exponenciales cambian de orden."],
    ["¿Cómo sé si 0,1723 es razonable?", [["La media es 20, y miramos solo un tramo de 5 minutos."], ["Comparamos con el total, que es 1."]], "Es un tramo corto: una probabilidad pequeña encaja."],
  ]),
  ejercicio(12, "tres", [
    ["¿Puedo escribir 10/22 sin hallar el parámetro?", [["El parámetro es la inversa de la media, así que hacemos lo mismo.", r`\dfrac{1}{22} \cdot 10 = \dfrac{10}{22}`]], "Sí, y además evitas redondear."],
    ["¿Por qué va antes el 30?", [["A la derecha de 30 tenemos más área que a la derecha de 60."], ["Restamos la menor de la mayor."]], "Así sale positivo."],
    ["¿Por qué no se usa 1 menos la exponencial?", [["Superar un tiempo es la cola derecha, y ahí usamos la exponencial sola."]], "Con el 1 delante sería no superarlo."],
    ["¿El logaritmo de 0,1 no es negativo?", [["Sí, y lo compensamos con el signo menos del exponente.", r`\ln 0{,}1 \approx -2{,}3026`]], "Por eso el tiempo sale positivo."],
  ]),
  ejercicio(13, "garantia", [
    ["¿No pasa de la media la mitad de las piezas?", [["En la exponencial tenemos unas pocas piezas que duran muchísimo y suben la media."], ["Comprobamos cuántas pasan de 7 años.", r`e^{-7/7} \approx 0{,}3679`]], "No: solo el 37 % supera la media, y el 13,5 % llega al doble."],
    ["¿Por qué aquí sí va el 1 delante?", [["Devolvemos el dinero si falla antes de acabar la garantía."], ["Para «antes de un tiempo» usamos la acumulada."]], "Se pide la cola izquierda, no la derecha."],
    ["¿De dónde sale 0,7?", [["Pasamos la exponencial a un lado y el 0,3 al otro.", r`1 - 0{,}3 = 0{,}7`]], "Es la parte que no falla durante la garantía."],
    ["¿Y si ofrecen 3 años?", [["Probamos con ese valor.", r`1 - e^{-3/7} \approx 0{,}3486`], ["Nos pasamos del 30 %."]], "No se puede: el máximo son unos 2,5 años."],
  ]),
  ejercicio(14, "ruido", [
    ["¿Cómo reconozco que es exponencial?", [["Comparamos con la densidad de la exponencial: un número por e elevado a menos ese número por x."], ["Es la misma forma y solo cambiamos el nombre del parámetro."]], "La letra k hace el papel de parámetro."],
    ["¿No hay que hallar k con el área?", [["Si integramos, el área da 1 con cualquier k positiva."], ["Por eso necesitamos otro dato: la media."]], "El área no distingue; la media sí."],
    ["¿Uso 0,038 o 1/26,3?", [["Mejor dividimos 60 entre 26,3 en la calculadora."], ["Con 0,038 arrastramos el redondeo.", r`e^{-0{,}038 \cdot 60} \approx 0{,}1023`]], "Con la fracción pierdes menos decimales."],
  ]),
  ejercicio(15, "preguntas", [
    ["¿Esta es la misma lambda de antes?", [["En la exponencial contamos por minuto: 0,05."], ["Multiplicamos por los 40 minutos.", r`0{,}05 \cdot 40 = 2`]], "Es el mismo ritmo, contado en otro intervalo."],
    ["¿Por qué ya no es exponencial?", [["Ahora no medimos un tiempo: contamos preguntas."], ["Con tiempos exponenciales, usamos Poisson para el recuento."]], "Tiempo, exponencial; número, Poisson."],
    ["¿Dónde está el factorial?", [["Lo calculamos con 0 y con 1.", r`0! = 1; \quad 1! = 1`]], "Está, pero en estos dos casos vale 1."],
    ["¿De dónde sale el 3?", [["Sumamos las dos probabilidades.", r`e^{-2} + 2 e^{-2} = 3 e^{-2}`]], "De sacar factor común la exponencial."],
  ]),
  ejercicio(16, "oscilaciones", [
    ["¿Más de la mitad pasa antes de la media?", [["Sí. En la exponencial tenemos muchas esperas cortas y pocas muy largas."], ["Las largas nos suben la media."]], "Por eso 4 minutos ya acumulan un 55 %."],
    ["¿Cómo sé que ahora toca Poisson?", [["Miramos qué se cuenta: un número de oscilaciones, no un tiempo."]], "«3 o más» es un recuento en un intervalo: Poisson."],
    ["¿De dónde sale el 2 que divide?", [["En el tercer caso dividimos entre el factorial de 2.", r`P(N = 2) = \dfrac{8^2}{2!}\, e^{-8}`], ["Sacamos fuera la exponencial, que se repite."]], "Es 2 factorial, que vale 2."],
    ["¿Se resta también el 3?", [["En «3 o más» incluimos el 3."], ["Restamos solo 0, 1 y 2.", r`1 + 8 + 32 = 41`]], "El 3 se queda dentro de lo que piden."],
  ]),
  ejercicio(17, "neumatico", [
    ["¿Puedo elevar 35 y luego dividir?", [["Si elevamos solo el 35, cambiamos la cuenta."], ["Primero dividimos.", r`35 / 200 = 0{,}175`]], "No: la potencia afecta a todo el cociente."],
    ["¿Por qué sale casi igual que el exponente?", [["Con exponentes muy pequeños tenemos una aproximación conocida.", r`1 - e^{-u} \approx u`]], "Es una buena forma de comprobar el resultado."],
    ["¿Tengo que derivar para hallar la tasa?", [["Dividimos la densidad entre la fiabilidad, y la exponencial se cancela.", r`h(t) = \dfrac{f(t)}{R(t)}`], ["En el examen podemos escribir la fórmula ya reducida."]], "No hace falta: basta sustituir forma y escala."],
    ["¿Y si la forma fuera 1?", [["Tendríamos exponente 0 y la tasa no dependería de t.", r`\left(\dfrac{t}{200}\right)^0 = 1`]], "Entonces no cambiarían con el uso. Aquí 2,1 es mayor que 1."],
  ]),
  ...dudasExtra(EJ_EST, "est3-ejercicios", 18, "Ingeniería; Estadística"),
];

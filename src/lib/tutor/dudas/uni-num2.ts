import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

/** Dudas de los ejercicios de Métodos Numéricos; Tema 2 (ecuaciones no lineales): una por paso. */
const COURSE = "Ingeniería; Métodos Numéricos";
const r = String.raw;
/** [pregunta, [frase, cuenta?][], conclusión] */
type D = [string, [string, string?][], string];
const ejercicio = (index: number, slug: string, dudas: D[]): ExerciseDoubts => ({
  id: `unum2-${slug}`, setId: "num2-ejercicios", index, course: COURSE,
  sections: dudas.map(([question, pasos, result], k) => {
    const steps = pasos.map(([say, tex]): DoubtStep => ({ say, ...(tex ? { tex } : {}) }));
    const doubt: Doubt = { id: `unum2-${slug}-${k + 1}`, question, steps, result: { say: result } };
    return { at: k + 1, doubts: [doubt] };
  }),
});

export const DUDAS_UNI_NUM2: ExerciseDoubts[] = [
  ejercicio(0, "cortes", [
    ["¿Por qué se restan las dos funciones?", [["En un corte las dos alturas son iguales, así que igualamos y pasamos a un lado.", r`e^x = 3x \Leftrightarrow e^x - 3x = 0`]], "Contar cortes es contar raíces de la diferencia."],
    ["¿Por qué un cero de la derivada permite dos raíces?", [["Si hubiera tres raíces, por Rolle tendríamos dos ceros de la derivada.", r`f'(x) = 0 \Rightarrow x = \ln 3`]], "Con un solo cero de la derivada caben dos raíces, no tres."],
    ["¿Y si pruebo otros puntos distintos?", [["Podemos usar cualquiera, siempre que veamos los dos cambios de signo.", r`f(\ln 3) = 3 - 3 \ln 3 \approx -0{,}2958`]], "Los enteros son cómodos y dan intervalos de longitud 1."],
    ["¿Por qué no basta con el dibujo?", [["Un dibujo no demuestra que no haya otro corte más lejos: por eso usamos la derivada."]], "Se demuestra con Bolzano y con la derivada; el dibujo solo ayuda."],
  ]),
  ejercicio(1, "asintota", [
    ["¿Por qué separo los dos tramos?", [["Los teoremas piden continuidad, y en 1 dividimos entre cero.", r`x - 1 = 0 \Rightarrow x = 1`]], "En cada tramo sí se pueden aplicar."],
    ["¿Cómo sé que la derivada es negativa sin dar valores?", [["Miramos cada sumando: un cuadrado y una exponencial son positivos, y los dos llevan un menos delante.", r`(x - 1)^2 > 0; \quad e^{2x} > 0`]], "La suma de dos números negativos es negativa."],
    ["¿De dónde sale el 1/2?", [["Sustituimos −1 en el cociente.", r`\dfrac{-1}{-1 - 1} = \dfrac{1}{2}`]], "Al restarle 0,1353 sigue siendo positivo."],
    ["¿Puedo usar Bolzano si f no existe en 1?", [["Elegimos un punto un poco a la derecha de 1, donde f ya es positiva.", r`f(1{,}1) = 11 - e^{2{,}2} \approx 1{,}975 > 0`]], "Bolzano se aplica entre ese punto y 2."],
    ["¿No podría haber algún cero más?", [["En cada tramo tenemos uno como mucho, porque f siempre baja."]], "Dos tramos con uno cada uno: son dos."],
  ]),
  ejercicio(2, "predecir", [
    ["¿Por qué pasa el 1 a la izquierda?", [["Bolzano busca puntos donde la función vale cero, así que dejamos cero a la derecha.", r`x^3 - x = 1 \Leftrightarrow x^3 - x - 1 = 0`]], "Las soluciones de la ecuación son las raíces de f."],
    ["¿Con esto ya sé que es única?", [["No: solo sabemos que hay al menos una. Podría haber tres."]], "Falta estudiar la derivada."],
    ["¿Por qué se pone x = 1 en la derivada?", [["Buscamos el valor más pequeño, y 3x² crece en [1, 2].", r`3 \cdot 1^2 - 1 = 2`]], "Si el menor valor es positivo, todos lo son."],
    ["¿Necesito conocer la solución para acotar el error?", [["No: usamos solo la longitud del intervalo.", r`b - a = 2 - 1 = 1`]], "La cota de bisección no depende de f."],
    ["¿No bastaría con 16?", [["Comprobamos la cota con 16 iteraciones.", r`\dfrac{1}{2^{16}} \approx 0{,}0000153 > 0{,}00001`]], "Con 16 no se asegura; con 17, sí."],
  ]),
  ejercicio(3, "doble", [
    ["¿Cómo se ve un cero simple en la gráfica?", [["Vemos que la curva pasa de un lado al otro del eje."]], "Hay cambio de signo, y bisección lo detecta."],
    ["¿Por qué la segunda derivada no puede ser cero?", [["Si también lo fuera, tendríamos un cero triple o de orden mayor."]], "Esa condición dice que es exactamente doble."],
    ["¿Cómo se me ocurre ese ejemplo?", [["Multiplicamos un factor simple por uno al cuadrado y colocamos el intervalo con centro en el doble.", r`\dfrac{-1 + 3}{2} = 1`]], "El cuadrado da el cero doble; el centro del intervalo, el fallo."],
    ["¿De dónde sale f′(x) = (x − 1)(3x − 1)?", [["Derivamos el producto y sacamos factor común.", r`(x - 1)^2 + 2x(x - 1) = (x - 1)(3x - 1)`]], "En 0 vale 1 y en 1 vale 0."],
    ["¿Entonces bisección se ha equivocado?", [["No: encontramos un cero de f, pero no el que buscábamos."]], "Bisección da un cero, sin elegir cuál."],
  ]),
  ejercicio(4, "mixta", [
    ["¿Cómo sale esa raíz de e?", [["Sustituimos −1 y el exponente queda positivo.", r`\dfrac{-1}{2} \cdot e^{1/2} + \dfrac{1}{2} = \dfrac{1 - \sqrt{e}}{2}`]], "Como la raíz de e es mayor que 1, el resultado es negativo."],
    ["¿Cómo se deriva ese producto?", [["Aplicamos la regla del producto y sacamos factor común la exponencial.", r`\dfrac{1}{2} e^{-x/2} - \dfrac{x}{4} e^{-x/2} = \dfrac{1}{2} e^{-x/2} \left( 1 - \dfrac{x}{2} \right)`]], "Entre −1 y 1, el paréntesis va de 1,5 a 0,5: es positivo."],
    ["¿Por qué el intervalo mide 2?", [["Restamos los extremos con su signo.", r`1 - (-1) = 2`]], "Olvidar el signo de −1 daría una longitud 0."],
    ["¿Cómo calculo ese logaritmo?", [["Cambiamos de base con logaritmos neperianos.", r`\dfrac{\ln (2 \cdot 10^6)}{\ln 2} \approx \dfrac{14{,}5087}{0{,}6931} \approx 20{,}93`]], "El primer entero mayor es 21."],
    ["¿Por qué f y f′ valen lo mismo en 0?", [["Sustituimos x = 0 en las dos.", r`f(0) = \dfrac{1}{2}; \quad f'(0) = \dfrac{1}{2} \cdot 1 \cdot 1 = \dfrac{1}{2}`]], "Es casualidad de esta función: el cociente vale 1."],
    ["¿Por qué acaba sumando?", [["Tenemos un menos de la fórmula y otro de f(x₁).", r`-1 + \dfrac{0{,}324361}{1{,}236541} \approx -1 + 0{,}2623`]], "Desde −1, la tangente lleva hacia la derecha."],
  ]),
  ejercicio(5, "completo", [
    ["¿Y si tengo la calculadora en grados?", [["Obtenemos un seno muy pequeño y el resultado no vale.", r`\operatorname{sen} 1^\circ \approx 0{,}0175; \quad \operatorname{sen} 1 \approx 0{,}8415`]], "En métodos numéricos se trabaja siempre en radianes."],
    ["¿Por qué se sustituye el coseno por 1?", [["Buscamos el menor valor de la derivada, y eso ocurre cuando restamos lo máximo.", r`\cos x \le 1 \Rightarrow 1 - 0{,}2 \cos x \ge 0{,}8`]], "Si el menor valor es positivo, f siempre sube."],
    ["¿Podría despejar la x del seno?", [["Podemos, pero la pendiente de esa otra g es grande.", r`x = \arcsin(5x - 2{,}5)`]], "Con la x que está sola queda el factor 0,2, que ayuda a converger."],
    ["¿Por qué basta con mirar 0 y 1?", [["En [0, 1] el coseno es positivo, así que tenemos una g que siempre sube."]], "El mínimo está en 0 y el máximo, en 1."],
    ["¿L tiene que ser justo el máximo?", [["Nos sirve cualquier cota menor que 1; el máximo es la más ajustada.", r`0{,}2 \cos 0 = 0{,}2`]], "Aquí L = 0,2, y por eso converge tan deprisa."],
    ["¿En cada paso uso el valor redondeado?", [["Guardamos el resultado completo en la calculadora y escribimos seis decimales."]], "Así el redondeo no se acumula."],
    ["¿Por qué doy la tercera y no la segunda?", [["El salto pequeño lo medimos al llegar a la tercera, que es la más cercana a la raíz."]], "Siempre se da la última calculada."],
  ]),
  ejercicio(6, "parabola", [
    ["¿Puedo resolver la ecuación de segundo grado?", [["Podemos, y sirve para comprobar.", r`x = \dfrac{5 - \sqrt{5}}{2} \approx 1{,}3820`]], "La otra raíz es 3,6180 y queda fuera del intervalo."],
    ["¿Por qué se sustituye x = 2?", [["La recta 2x − 5 crece, así que tomamos el extremo derecho para el valor mayor.", r`2 \cdot 2 - 5 = -1`]], "Si el valor mayor es negativo, todos lo son."],
    ["¿Cómo compruebo que he despejado bien?", [["Multiplicamos por 5 y volvemos a la ecuación.", r`5x = x^2 + 5 \Leftrightarrow x^2 - 5x + 5 = 0`]], "Las dos ecuaciones tienen las mismas soluciones."],
    ["¿Qué pasaría si g(2) fuera 2,3?", [["Tendríamos valores fuera de [1, 2] y el teorema no se podría aplicar."]], "Habría que buscar otra g u otro intervalo."],
    ["Si L = 0,8, ¿converge despacio?", [["En cada paso nos queda, como mucho, el 80 % del error anterior.", r`0{,}8^{10} \approx 0{,}107`]], "Converge, pero 10 pasos solo aseguran dividir el error entre 9."],
  ]),
  ejercicio(7, "exponencial", [
    ["¿De dónde sale el 18?", [["Dividimos entre 9 los dos lados.", r`\dfrac{1}{2} e^{2x} \cdot \dfrac{1}{9} = \dfrac{e^{2x}}{18}`]], "2 por 9 son 18."],
    ["¿Por qué en 1/2 sale e y no e²?", [["Sustituimos en el exponente.", r`2 \cdot \dfrac{1}{2} = 1 \Rightarrow e^1 = e`]], "Es el despiste más común en este ejercicio."],
    ["¿Y si uso L = e²/9?", [["Es mayor que la necesaria, y obtenemos muchas más iteraciones.", r`\dfrac{e^2}{9} \approx 0{,}821`]], "Ese valor es g′(1), y 1 está fuera del intervalo."],
    ["¿Puedo usar otra semilla?", [["Cambiaría el salto inicial, pero el enunciado nos da la semilla 0.", r`g(0) = \dfrac{e^0}{18} = \dfrac{1}{18}`]], "El primer salto depende de la semilla."],
    ["¿Por qué no pongo la distancia a c?", [["No conocemos c; por eso acotamos esa distancia con el primer salto.", r`|x_0 - c| \le \dfrac{|x_1 - x_0|}{1 - L}`]], "Todo lo que hay en la cota se puede calcular."],
    ["¿Con 5 iteraciones no llega?", [["Calculamos la cota con 5 y con 6.", r`n = 5: \; 0{,}00020; \quad n = 6: \; 0{,}00006`]], "Con 5 la cota pasa de 0,0001; con 6, no."],
  ]),
  ejercicio(8, "encontrar", [
    ["¿Y si despejo la x del cuadrado?", [["Obtenemos una g que no sirve en todo el intervalo.", r`x = \sqrt{3x + 1}; \quad x = -1 \Rightarrow \sqrt{-2}`]], "En −1 ni siquiera existe."],
    ["¿Por qué aquí no basta con los extremos?", [["g′ cambia de signo en 0, así que añadimos ese punto.", r`g(0) = -\dfrac{1}{3}`]], "Mirando solo los extremos, el mínimo se perdería."],
    ["¿Por qué hay un valor absoluto en la x?", [["En la mitad izquierda la derivada es negativa, y acotamos su tamaño.", r`|g'(-1)| = |g'(1)| = \dfrac{2}{3}`]], "El máximo se alcanza en los dos extremos."],
    ["¿Dónde han ido el 1/3 y el otro 1/3?", [["Dividimos el salto entre 1 − L, y los dos valen lo mismo.", r`\dfrac{1/3}{1/3} = 1`]], "Se cancelan y queda solo la potencia."],
    ["¿Por qué sale mayor que y no menor que?", [["Dividimos entre un logaritmo negativo, y eso cambia el sentido.", r`\ln \dfrac{2}{3} \approx -0{,}4055`]], "Cuanto mayor es n, menor es la cota."],
  ]),
  ejercicio(9, "deducir", [
    ["¿De dónde sale esa recta?", [["Usamos la recta que pasa por un punto con una pendiente dada.", r`y - y_0 = m(x - x_0); \quad m = f'(x_0)`]], "La pendiente de la tangente es la derivada en ese punto."],
    ["¿Por qué se pone y = 0?", [["En el eje horizontal, la altura vale cero, y ahí colocamos x₁."]], "x₁ es la raíz de la tangente, no la de f."],
    ["¿Cómo se deriva x entre x − 1?", [["Aplicamos la regla del cociente.", r`\dfrac{(x - 1) - x}{(x - 1)^2} = -\dfrac{1}{(x - 1)^2}`]], "En x = 0 vale −1."],
    ["¿Tiene sentido que salga negativo?", [["Sí: sabemos que hay un cero entre −1 y 0.", r`f(-1) > 0; \quad f(0) < 0`]], "La tangente apunta hacia ese cero."],
  ]),
  ejercicio(10, "mayor", [
    ["¿Por qué con 1,5 llega al mayor corte?", [["Está a la derecha del mínimo, que tenemos en ln 3, y cerca del segundo corte.", r`1{,}5 > \ln 3 \approx 1{,}0986`]], "Desde ese lado Newton va hacia la raíz de la derecha."],
    ["¿Hacen falta f(x₂) y f′(x₂)?", [["No, porque paramos en x₂. Solo harían falta para calcular x₃."]], "Por eso esas dos casillas quedan vacías."],
    ["¿Es lo mismo este criterio que un error menor que 0,001?", [["No: comparamos dos iteradas seguidas, no una iterada con la raíz."]], "Es un criterio práctico; en Newton suele quedarse del lado seguro."],
    ["¿Qué frase escribo para explicarlo?", [["Decimos que cambiamos la curva por su tangente y buscamos dónde corta la tangente al eje."]], "Cada iterada es la raíz de una recta, no de f."],
  ]),
  ejercicio(11, "cubica", [
    ["¿Por qué se usa esa f?", [["Buscamos un número cuyo cubo sea 2.", r`x^3 = 2 \Leftrightarrow x^3 - 2 = 0`]], "Su única raíz real es la raíz cúbica de 2."],
    ["¿Por qué se suma un tercio?", [["Restamos una fracción negativa, y eso es sumar.", r`1 - \dfrac{-1}{3} = 1 + \dfrac{1}{3}`]], "La semilla queda por debajo de la raíz y la tangente salta por encima."],
    ["¿Cómo sale 5/72?", [["Dividimos las dos fracciones.", r`\dfrac{10}{27} \cdot \dfrac{3}{16} = \dfrac{30}{432} = \dfrac{5}{72}`]], "Si usas decimales, guarda al menos seis."],
    ["¿Por qué g′(c) vale 0?", [["En el numerador tenemos f(c), y c es una raíz.", r`f(c) = 0 \Rightarrow g'(c) = 0`]], "Solo hace falta que el denominador no sea cero."],
    ["¿Siempre es de orden 2?", [["Lo tenemos si la raíz es simple y la segunda derivada no se anula en ella.", r`f''(c) = 6c \ne 0`]], "Si se anulara, el orden sería mayor que 2."],
  ]),
  ejercicio(12, "precision", [
    ["¿Puedo aplicar Newton a la resta sin quitar el denominador?", [["Podemos, pero obtendríamos otra función y otra x₁."]], "La forma de polinomio es más fácil de derivar y acotar."],
    ["¿Cómo sale f(1/2) = 1/4?", [["Sustituimos en el polinomio.", r`2 \cdot \dfrac{1}{8} + 2 \cdot \dfrac{1}{2} - 1 = \dfrac{1}{4}`]], "Y la derivada en 1/2 vale 3,5."],
    ["¿Por qué se prueba con 0,42?", [["Buscamos un número redondo, algo menor que x₁, donde f ya sea negativa.", r`f(0{,}42) \approx -0{,}0118`]], "Cuanto más cerca, mejor queda la cota."],
    ["¿Por qué uno es máximo y el otro mínimo?", [["Queremos la cota más desfavorable: numerador grande y denominador pequeño."]], "Así la desigualdad vale para cualquier punto del intervalo."],
    ["¿Se me puede olvidar el 2 de abajo?", [["Obtendríamos el doble, 0,00012.", r`\dfrac{5{,}1429}{3{,}0584} \cdot 0{,}0086^2 \approx 0{,}00012`]], "Aquí la conclusión no cambia, pero la cota estaría mal."],
  ]),
  ejercicio(13, "trozos", [
    ["¿Cómo aparece el cuadrado de x + 1?", [["Sumamos las dos fracciones con el mismo denominador.", r`-1 - \dfrac{2x}{x^2 + 1} = -\dfrac{x^2 + 2x + 1}{x^2 + 1}`]], "El numerador es un cuadrado perfecto."],
    ["¿Por qué miro los dos lados de 0?", [["En 0 cambiamos de fórmula, así que calculamos las dos pendientes.", r`\dfrac{-1}{5}; \quad -\dfrac{1}{5 \cdot 1}`]], "Como g es continua y coinciden, es derivable."],
    ["¿Por qué no vale x = −1 en el primer trozo?", [["Resolvemos la ecuación y descartamos lo que cae fuera de x > 0.", r`3x^2 + 2x - 1 = 0 \Rightarrow x = \dfrac{1}{3}; \quad x = -1`]], "El −1 sí sale, pero del segundo trozo."],
    ["¿Es g(−1) un máximo o un mínimo?", [["Ninguno: la derivada es negativa a los dos lados, así que tenemos una bajada con un punto llano."]], "Hay que calcularlo, pero no gana a los otros."],
    ["¿Esto basta para la convergencia global?", [["No: faltaría ver que la pendiente es menor que 1, y en x = 1 obtenemos 4/5.", r`g'(1) = \dfrac{3 + 2 - 1}{5} = \dfrac{4}{5}`]], "Aquí también se cumple, aunque no lo piden."],
    ["¿Hay más puntos fijos?", [["Para x > 0 resolvemos g(x) = x y sale otro.", r`x^2 + x - 6 = 0 \Rightarrow x = 2; \quad g'(2) = 3`]], "Queda fuera de [−2, 1] y desde él las iteradas se alejan."],
    ["¿Qué significa aquí orden 1?", [["Cerca de 0, en cada paso multiplicamos el error por 1/5, más o menos."]], "Se gana algo más de medio decimal por iteración."],
  ]),
  ejercicio(14, "regula", [
    ["¿Hay que comprobar los signos?", [["Sí: sin cambio de signo no sabemos si la raíz está dentro.", r`f(0) \cdot f(3) = -8 < 0`]], "Es la condición para usar regula falsi y bisección."],
    ["¿Cómo sale 2 con tantos signos?", [["Hacemos primero el numerador y el denominador.", r`\dfrac{-4 \cdot 3}{6} = -2 \Rightarrow 0 - (-2) = 2`]], "El corte está más cerca de 3, donde f es más pequeña en tamaño."],
    ["¿Qué raíz estoy buscando?", [["Resolvemos la ecuación para comprobar.", r`x^2 = 6 \Rightarrow x = \sqrt{6} \approx 2{,}4495`]], "Está entre 2 y 3, como dice el cambio de signo."],
    ["¿Por qué no hago lo mismo con regula falsi?", [["En regula falsi el intervalo no se reduce a la mitad, así que no tenemos esa cota."]], "Solo en bisección se conoce n antes de empezar."],
  ]),
  ejercicio(15, "secante", [
    ["¿Hace falta calcular f(2)?", [["Nos sirve para confirmar que hay cambio de signo.", r`\dfrac{1}{2} e^4 - 18 \approx 9{,}2991`]], "Después solo se usan los puntos medios."],
    ["¿Con qué extremo me quedo?", [["Comparamos signos: en 1,5 es negativa y en 1,75, positiva."]], "La raíz está entre los dos."],
    ["¿Qué es la segunda iterada?", [["Contamos los puntos medios: 1,75 es el primero y 1,625, el segundo."]], "Los extremos del intervalo no cuentan como iteradas."],
    ["Las dos semillas quedan a la izquierda de la raíz. ¿Vale?", [["Sí: en la secante no necesitamos que encierren la raíz.", r`f(1{,}5) < 0; \quad f(1{,}625) < 0`]], "La recta se prolonga hasta el eje. En regula falsi no valdría."],
  ]),
  ejercicio(16, "newton2", [
    ["¿Cómo paso todo a un lado?", [["Restamos el término independiente en cada ecuación.", String.raw`x^2 + y - 3 = 0`]], "Así la raíz hace F = 0."],
    ["¿Por qué hay un 1?", [["Derivamos la primera ecuación respecto de y.", String.raw`\partial_y (x^2 + y - 3) = 1`]], "La otra variable se trata como constante."],
    ["¿Por qué 1 y 3 en positivo?", [["Cambiamos el signo de F.", String.raw`J \Delta = -F`]], "El signo es el error más común."],
    ["¿Está ya en la raíz?", [["Comparamos con la solución exacta, que es (1; 2)."]], "No: hacen falta más pasos."],
  ]),
  ejercicio(17, "fijo2", [
    ["¿Por qué miro las esquinas?", [["Vemos que G aumenta al aumentar x o y."]], "El mínimo está en (0; 0) y el máximo en (1,5; 1,5)."],
    ["¿Qué es cada fila?", [["Derivamos una componente de G respecto de x y de y."]], "La primera fila es la de G₁."],
    ["¿De dónde sale 0,775?", [["Sustituimos x = y = 1,5 en la segunda fila.", String.raw`\dfrac{3{,}25 + 4{,}5}{10}`]], "Es menor que 1."],
    ["¿Qué semilla uso?", [["Partimos de la que da el enunciado."]], "Cualquiera de D valdría."],
    ["¿Uso ya el x nuevo para y?", [["Calculamos las dos con los valores del paso anterior."]], "Así es el punto fijo simultáneo."],
  ]),
];

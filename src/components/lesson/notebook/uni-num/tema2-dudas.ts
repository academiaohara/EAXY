import type { NotebookDoubt } from "../tutor";

type Pages = readonly (readonly NotebookDoubt[])[];
const d = (id: string, label: string, message: string, detail: string): NotebookDoubt => ({ id, label, message, detail: [detail] });

export const B01_DOUBTS: Pages = [
  [
    d("signo", "¿Y si f(a) y f(b) tienen el mismo signo?", "Bolzano no dice nada: puede haber dos raíces, cuatro o ninguna.", "Prueba con otros puntos dentro del intervalo hasta encontrar un cambio de signo."),
    d("continua", "¿Tengo que escribir que f es continua?", "Sí. Es una hipótesis del teorema y sin ella la conclusión puede ser falsa.", "Basta una frase: «f es continua por ser suma de funciones continuas»."),
  ],
  [d("rolle", "¿De dónde sale «una raíz más que ceros de f′»?", "Del teorema de Rolle: entre dos raíces de f, la derivada se anula.", "Si f′ tiene un solo cero, no caben tres raíces, porque harían falta dos ceros de f′.")],
  [d("donde", "¿En qué puntos pruebo el signo?", "En los ceros de f′, en enteros cercanos y hacia los infinitos.", "Entre dos ceros seguidos de f′ la función solo sube o solo baja: ahí cabe una raíz como mucho.")],
  [d("orden", "¿Hacen falta las dos partes?", "Sí. Bolzano da «al menos una» y la derivada da «como mucho una».", "«Exactamente una» sale de juntar las dos frases.")],
];
export const B02_DOUBTS: Pages = [
  [d("mitad", "¿Cómo sé con qué mitad me quedo?", "Con la que tiene signos opuestos en sus extremos.", "Compara el signo de f en el punto medio con el de f en a: si son distintos, la raíz está a la izquierda.")],
  [d("primera", "¿El primer punto medio es la iteración 0 o la 1?", "Aquí es la 1, y su error es como mucho la mitad del intervalo inicial.", "Si en clase lo llaman x₀, la potencia pasa a ser n + 1. Escribe siempre cuál usas.")],
  [d("doble", "¿Bisección encuentra una raíz doble?", "Solo por casualidad, si un punto medio cae justo en ella.", "En un cero doble f no cambia de signo, así que ningún intervalo la deja encerrada.")],
  [d("entero", "Si me sale n > 16,6, ¿son 16 o 17?", "Son 17: el primer entero que cumple la desigualdad.", "Se redondea siempre hacia arriba, aunque el decimal sea pequeño.")],
  [d("pista", "¿En qué me fijo?", "En el signo de f en los extremos de cada mitad.", "Verde es positivo y rojo es negativo: la mitad buena tiene un punto de cada color.")],
];
export const B03_DOUBTS: Pages = [
  [d("unica", "¿Hay una sola forma de despejar x?", "No. Cada forma de despejar da una g distinta con los mismos puntos fijos.", "Unas convergen y otras no. En la lección siguiente se ve cómo elegir.")],
  [d("telarana", "¿Por qué hay que ir a la recta y = x?", "Porque el resultado g(x) pasa a ser la siguiente x.", "En la recta y = x la altura y la abscisa son iguales: ahí se convierte una en la otra.")],
  [d("salto", "Si el salto es menor que 0,01, ¿el error también?", "No siempre. El salto solo mide cuánto ha cambiado el resultado.", "Si la convergencia es lenta, el error puede ser mayor que el salto.")],
  [d("decimales", "¿Cuántos decimales guardo?", "Bastantes más de los que pide la tolerancia.", "Usa el resultado completo de la calculadora y redondea solo al escribir.")],
];
export const B04_DOUBTS: Pages = [
  [d("caja", "¿Qué pasa si g se sale del intervalo?", "Una iterada puede caer fuera, donde la cota de g′ ya no vale.", "Por eso se comprueba primero que g lleva [a, b] dentro de [a, b].")],
  [d("uno", "¿Basta con que la pendiente sea menor que 1 en cada punto?", "Hace falta una cota L menor que 1 para todo el intervalo.", "Si el máximo de |g′| en [a, b] es menor que 1, ese máximo sirve como L.")],
  [d("extremos", "¿Basta con calcular g en los extremos?", "Solo si g sube siempre o baja siempre.", "Si g′ se anula dentro del intervalo, calcula también g en ese punto.")],
  [d("frase", "¿Qué escribo como conclusión?", "Que g tiene un único punto fijo en [a, b] y que la iteración converge desde cualquier semilla.", "Es lo que dice el teorema cuando se cumplen las dos condiciones.")],
  [d("pista", "¿Cómo distingo la buena?", "Mueve la semilla: con la buena, la telaraña se cierra desde todas.", "Mira también si la curva se queda dentro del cuadrado.")],
];
export const B05_DOUBTS: Pages = [
  [d("ele", "¿Por qué el error se multiplica por L?", "Por el teorema del valor medio.", "La distancia entre g(x) y g(c) es la de x a c por una pendiente de g, que no pasa de L.")],
  [d("denominador", "¿De dónde sale el 1 − L?", "De cambiar el error inicial, que no se conoce, por el primer salto, que sí.", "El error inicial es como mucho el primer salto dividido entre 1 − L.")],
  [d("ele-grande", "¿Puedo usar una L mayor que el máximo de |g′|?", "Sí, si es menor que 1, pero saldrán más iteraciones de las necesarias.", "Cuanto más ajustada es L, mejor es la cota.")],
  [d("desigualdad", "¿Por qué cambia el sentido de la desigualdad?", "Porque el logaritmo de L es negativo, al ser L menor que 1.", "Al dividir entre un número negativo, «menor que» pasa a «mayor que».")],
];
export const B06_DOUBTS: Pages = [
  [d("semilla", "¿Qué semilla elijo si no me la dan?", "Un punto cercano a la raíz.", "Sirve un extremo del intervalo en que f cambia de signo, si ahí f′ no es casi cero.")],
  [d("formula", "¿Tengo que aprenderme la fórmula?", "Sí, pero puedes rehacerla con la tangente: se escribe la recta y se iguala a cero.", "En algún examen piden justo esa deducción.")],
  [d("falla", "¿Newton converge siempre?", "No. Puede quedarse dando vueltas o irse lejos.", "Cerca de una raíz simple sí converge: por eso importa la semilla.")],
  [d("parar", "¿El error relativo se divide entre xₙ o entre la anterior?", "Depende del enunciado: lee la fórmula que da.", "Cerca de la raíz las dos opciones dan casi lo mismo.")],
  [d("pista", "¿Cuándo no hay siguiente punto?", "Cuando la tangente no llega a cortar al eje.", "Arrastra el punto y mira la inclinación de la recta ocre.")],
];
export const B07_DOUBTS: Pages = [
  [d("local", "¿En qué se diferencia de la convergencia global?", "La local solo asegura que converge si se empieza bastante cerca de c.", "La global vale para cualquier semilla de un intervalo que tú das.")],
  [d("orden", "¿Qué se gana con orden 2?", "Cerca de la raíz, los decimales correctos casi se doblan en cada paso.", "Con orden 1 se gana una cantidad parecida de decimales en cada paso.")],
  [d("doble", "¿Newton es siempre de orden 2?", "No. Si la raíz es doble, baja a orden 1.", "La cuenta divide entre f′(c), que en una raíz doble vale cero.")],
  [d("cero", "¿Y si |g′(c)| = 1?", "El criterio no decide: puede converger o no.", "Hay que estudiar ese caso aparte.")],
];
export const B08_DOUBTS: Pages = [
  [d("derivada", "¿Por qué no usar siempre Newton?", "Porque Newton pide la derivada, y a veces no se conoce o cuesta calcularla.", "La secante la sustituye por la pendiente entre los dos últimos puntos.")],
  [d("signo", "¿Cómo elijo el intervalo siguiente?", "Igual que en bisección: el trozo donde f cambia de signo.", "Lo único que cambia es el punto nuevo, que sale de la cuerda.")],
  [d("cual", "¿Cómo no las confundo?", "La secante usa siempre los dos últimos puntos; regula falsi, los dos que encierran la raíz.", "La primera iteración coincide si se empieza con los mismos puntos.")],
  [d("orden-puntos", "¿Importa qué punto llamo x₀?", "El resultado de esa iteración es el mismo, porque la recta es la misma.", "Sí cambia el siguiente paso, porque se descarta el más antiguo.")],
];
export const B09_DOUBTS: Pages = [
  [d("vector", "¿Qué es u?", "El vector con las dos incógnitas, (x, y).", "F devuelve un valor por cada ecuación.")],
  [d("jacobiana", "¿Qué es la jacobiana?", "La tabla de derivadas parciales, una fila por ecuación.", "Hace el papel de f′ en Newton.")],
  [d("despeje", "¿Vale cualquier despeje?", "No: unos convergen y otros se escapan.", "Se comprueba con la norma de la jacobiana de G.")],
  [d("inversa", "¿Tengo que invertir J?", "No: se resuelve J Δ = −F.", "Con dos ecuaciones basta una reducción.")],
  [d("pista", "Dame una pista", "Cada recta discontinua es una ecuación lineal.", "El punto buscado cumple las dos: es su corte.")],
];

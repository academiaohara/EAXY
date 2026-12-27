import type { NotebookDoubt } from "../tutor";

/** Dudas frecuentes del tutor para las 8 lecciones del Tema 2 de Fundamentos de Informática, una lista por hoja. */

type Pages = readonly (readonly NotebookDoubt[])[];
const d = (id: string, label: string, message: string, detail: string): NotebookDoubt => ({ id, label, message, detail: [detail] });

export const B01_DOUBTS: Pages = [
  [
    d("un-igual", "¿a = 7 significa que son iguales?", "No: guarda el 7 en la variable a. Para preguntar si son iguales se escriben dos signos, ==.", "Por eso a = a + 1 tiene sentido: calcula a + 1 y guarda el resultado otra vez en a."),
    d("saber-tipo", "¿Cómo puedo comprobar el tipo?", "Con type: type(7.0) contesta float.", "En el examen no hay ordenador, así que hay que deducirlo de los datos y del operador."),
  ],
  [
    d("resto-menor", "¿Puede el resto ser mayor que el divisor?", "No. Si sobran 5 o más, cabe otro grupo.", "Por eso n % 5 solo puede dar 0, 1, 2, 3 o 4."),
    d("entera-float", "¿// da siempre int?", "Solo si los dos números son int. Con un float, 7.0 // 2 da 3.0.", "Quita los decimales del resultado, pero mantiene el tipo float."),
  ],
  [d("potencia-derecha", "¿Por qué 2 ** 3 ** 2 no es 64?", "Porque la potencia se agrupa por la derecha: primero 3 ** 2 = 9, y después 2 ** 9 = 512.", "Es lo mismo que se hace con un exponente que lleva a su vez exponente.")],
  [d("empezar-izquierda", "¿Y si hago antes 2 * 1.5?", "Sale otra cosa: 7 // 3.0 = 2.0. Con operadores del mismo nivel se va siempre de izquierda a derecha.", "Si hay duda, se ponen paréntesis alrededor de lo que se calcula primero.")],
  [d("reto-exacta", "¿Por qué 6 / 2 no es int?", "Porque el tipo lo decide el operador, no si la división es exacta. La barra / siempre da float.", "Para obtener un int se usa 6 // 2.")],
];

export const B02_DOUBTS: Pages = [
  [d("comillas", "¿Da igual usar comillas simples o dobles?", "Sí, siempre que se abra y se cierre con la misma.", "'dos' y \"dos\" son la misma cadena.")],
  [
    d("int-redondea", "¿int(3.9) no debería dar 4?", "No: int corta los decimales. Para redondear está round, y round(3.9) sí da 4.", "Con negativos también corta: int(-3.9) es -3."),
    d("int-de-texto-decimal", "¿Cómo convierto \"2.5\" en entero?", "En dos pasos: int(float(\"2.5\")) da 2.", "Primero se lee como float, que sí admite el punto, y después se cortan los decimales."),
  ],
  [
    d("float-entero", "¿Por qué \"xx\" * 2.0 falla si 2.0 es 2?", "Porque lo que cuenta es el tipo, no el valor. Repetir pide un int.", "Con int(2.0) sí funcionaría."),
    d("mayusculas", "¿Las mayúsculas van antes que las minúsculas?", "Sí: \"Z\" < \"a\" es True.", "Se comparan los códigos de los caracteres, y los de las mayúsculas son menores."),
  ],
  [d("orden-d", "¿No se multiplica antes 5 * d?", "No: // y * tienen la misma prioridad, así que se empieza por la izquierda.", "11 // 5 se calcula primero y da 2.")],
  [d("reto-error", "¿Qué pongo cuando da error?", "En el reto, «error». En el examen, además, la causa: qué tipos no se pueden combinar.", "Decir solo «está mal» no da la puntuación completa.")],
];

export const B03_DOUBTS: Pages = [
  [d("else-condicion", "¿Se puede escribir una condición detrás de else?", "No: else recoge todo lo que no ha cumplido lo anterior.", "Si hace falta otra condición, se usa elif.")],
  [d("por-que-tres", "¿Por qué con dos if sale 3?", "Porque el primero deja x en 1, y entonces la segunda condición, x >= 1, ya se cumple.", "Con elif ni siquiera se llega a mirar.")],
  [d("otro-orden", "¿Podría empezar por x > 1?", "Sí. Entonces quedaría if x > 1, elif x >= 0 y else para los negativos.", "Lo importante es ir de un extremo al otro, sin saltarse un tramo.")],
  [d("siglos", "¿Por qué 2000 sí fue bisiesto?", "Porque es múltiplo de 400, y con el or basta esa parte.", "2000 % 400 es 0, así que la condición completa es verdadera.")],
  [d("reto-orden", "¿Qué pasa si pongo el 5 el primero?", "Que un 9 también cumple nota >= 5 y se queda en la primera rama: nadie llega a las demás.", "Con «mayor o igual», los límites van de mayor a menor.")],
];

export const B04_DOUBTS: Pages = [
  [d("mira-siempre", "¿Mira la condición en mitad del bloque?", "No: solo al llegar a la línea del while. El bloque se termina entero.", "Aunque i pase a 4 dentro del bloque, las líneas que quedan se ejecutan.")],
  [
    d("orden-lineas", "¿Importa el orden de las líneas?", "Mucho. Si primero se resta 2 a x, s sumaría 4, 2 y 0 en lugar de 6, 4 y 2.", "Por eso la tabla se hace línea a línea."),
    d("columna-vacia", "¿Relleno todas las columnas del examen?", "Solo las de las vueltas que se dan. Suele haber alguna de más a propósito.", "Dejarla en blanco demuestra que se ha comprobado la condición."),
  ],
  [d("parar", "¿Cómo se para un bucle infinito?", "En el ordenador, con Ctrl + C. En el examen, indicando que no termina y por qué.", "La causa casi siempre es que la variable de la condición no cambia.")],
  [d("cifras", "¿Por qué n % 10 da la última cifra?", "Porque al hacer grupos de 10 sobran justo las unidades.", "Y n // 10 cuenta las decenas completas, es decir, el número sin su última cifra.")],
  [d("reto-igual", "¿Con a = 4 y b = 4 se entra?", "No: 4 > 4 es falso. Haría falta >= para dar otra vuelta.", "Por eso la vuelta 4 se queda sin rellenar.")],
];

export const B05_DOUBTS: Pages = [
  [d("fin-fuera", "¿Por qué no entra el fin?", "Porque así range(n) da justo n vueltas: de 0 a n − 1.", "También encaja con las posiciones de una lista, que empiezan en 0.")],
  [d("hasta-uno", "¿Por qué range(5, 0, -1) no llega al 0?", "Por la misma regla: el fin no entra. Para llegar al 0 se pone de fin -1.", "range(5, -1, -1) recorre 5 4 3 2 1 0.")],
  [d("suma-cero", "¿Y si pongo suma = 0 dentro del bucle?", "Se borra en cada vuelta y al final solo queda el último número.", "Todo lo que se acumula se prepara antes del bucle.")],
  [d("contar-vueltas", "¿Hay una fórmula para las vueltas?", "Sí: la distancia entre fin e inicio dividida entre el paso, redondeada hacia arriba.", "Aquí (11 − (−10)) : 5 = 4,2, que son 5 vueltas.")],
  [d("reto-dos", "¿Por qué el fin no es 2?", "Porque entonces se pararía en el 4. El fin tiene que ser menor que 2.", "Con 0 y con 1 salen los mismos valores.")],
];

export const B06_DOUBTS: Pages = [
  [d("paso-ultimo", "¿Puede ir el paso antes del print?", "Escribiría 2, 4, 6, 8 y 10, que no es lo mismo. Va al final del cuerpo.", "El for cambia i cuando la vuelta ya ha terminado.")],
  [d("distinto", "¿Puedo poner while i != 0?", "Con este paso funciona, pero es arriesgado: si i se salta el 0, no termina.", "Con > se para también cuando se pasa.")],
  [d("borrar", "¿Qué pasa si dejo j = j + 1 dentro del for?", "No rompe el bucle, porque el for vuelve a dar a j su valor, pero sobra y puede cambiar lo que venga después.", "Al convertir hay que borrar esa línea y la asignación inicial.")],
  [d("doce", "¿Y si pongo while j <= 10?", "También vale: con paso 5 salen los mismos valores.", "La forma segura es usar siempre el fin del range y la relación sin igual.")],
  [d("reto-menor", "¿Por qué no vale <=?", "Porque i llega exactamente a 12 y lo escribiría, y en el range el 12 no entra.", "Por eso la traducción correcta es siempre sin el igual.")],
];

export const B07_DOUBTS: Pages = [
  [d("quien-rapido", "¿Cuál de los dos cambia más deprisa?", "El de dentro. j da todas sus vueltas por cada una de i.", "Es como un reloj: el minutero da una vuelta entera por cada hora.")],
  [d("sangria-print", "¿Y si print() está sangrado un nivel más?", "Saltaría de línea después de cada número y saldría todo en columna.", "Y sin sangría, habría un solo salto, al final de todo.")],
  [d("triangulo", "¿Cómo distingo i <= j de i >= j?", "Prueba con una esquina: arriba a la derecha i = 0 y j = 2, así que se cumple i <= j.", "Con i >= j queda el triángulo de abajo a la izquierda.")],
  [d("ahorrar", "¿Tengo que hacer las nueve casillas?", "Conviene, pero por filas se va rápido: i no cambia en toda la fila.", "Si dos filas tienen el mismo resto de i, son iguales.")],
  [d("reto-suma", "¿Qué tienen en común esas casillas?", "Apunta sus posiciones: (0; 3), (1; 2), (2; 1) y (3; 0).", "Cuando una sube y la otra baja lo mismo, lo que no cambia es la suma.")],
];

export const B08_DOUBTS: Pages = [
  [d("olvidar-float", "¿Qué pasa si olvido el float?", "Que precio es texto y precio * 1.04 da error.", "Con un entero sería peor: \"5\" * 2 no falla, pero da \"55\".")],
  [d("maximo-cero", "¿Puedo empezar el máximo en 0?", "Solo si seguro que hay algún número positivo. Con todos negativos daría 0, que no está entre los datos.", "Empezar con el primer dato vale siempre.")],
  [d("dos-lecturas", "¿Por qué se lee en dos sitios?", "La primera lectura permite comprobar la condición la primera vez; la de dentro trae el dato siguiente.", "Así el centinela nunca llega a sumarse.")],
  [d("dividir-cero", "¿Hace falta el if del final?", "Sí, si el primer dato puede ser ya un 0: la cuenta sería 0 entre 0 y daría error.", "Es un detalle que se suele valorar.")],
  [d("reto-sangria", "¿Cómo sé cuántos niveles lleva una línea?", "Uno por cada while, for o if que la contiene.", "Para cada línea, pregunta: ¿se hace en todas las vueltas?, ¿solo a veces?, ¿una vez al final?")],
];

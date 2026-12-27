import type { NotebookDoubt } from "../tutor";

/** Dudas frecuentes del tutor para las 6 lecciones del Tema 1 de Fundamentos de Informática, una lista por hoja. */

type Pages = readonly (readonly NotebookDoubt[])[];
const d = (id: string, label: string, message: string, detail: string): NotebookDoubt => ({ id, label, message, detail: [detail] });

export const A01_DOUBTS: Pages = [
  [
    d("peso-uno", "¿Por qué el último bit vale 1 y no 2?", "Porque la posición de la derecha es la 0 y cualquier número elevado a 0 es 1.", "En decimal pasa igual: las unidades son 10⁰ = 1, las decenas 10¹ y las centenas 10²."),
    d("subindice", "¿Qué significa el 2 pequeño del final?", "Es la base en la que está escrito el número.", "Sin él, 101 podría ser ciento uno o el 5 en binario."),
  ],
  [
    d("restos-arriba", "¿Por qué se leen los restos al revés?", "Porque el primer resto dice si el número es par o impar, y eso lo decide el último bit.", "El último resto que sale corresponde al peso más alto, que se escribe el primero."),
    d("cuando-parar", "¿Cuándo dejo de dividir?", "Cuando el cociente es 0. La división 1 : 2 también se hace: da cociente 0 y resto 1.", "Ese último 1 es siempre el primer bit; si se olvida, el número sale a la mitad o menos."),
  ],
  [d("menos-uno", "¿Por qué el mayor es 255 si hay 256 combinaciones?", "Porque se empieza a contar en 0: del 0 al 255 hay 256 números.", "Con todos los bits a 1 la suma es 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 = 255.")],
  [d("ceros-izquierda", "¿Cambia el número al añadir ceros a la izquierda?", "No: suman 0. Solo sirven para completar los bits que pide el enunciado.", "En cambio, un 0 añadido a la derecha multiplica el número por 2.")],
  [d("reto-orden", "¿Hay una forma rápida de elegir los bits?", "Empieza por el mayor peso que quepa, réstalo y repite con lo que queda.", "Cada número tiene una sola forma de escribirse, así que por este camino siempre se llega.")],
];

export const A02_DOUBTS: Pages = [
  [
    d("por-que-hexa", "¿Para qué sirve si el ordenador usa binario?", "Para escribir binario en corto: ocho bits se quedan en dos cifras.", "Por eso aparece en colores (FF8800), direcciones de memoria o direcciones de red."),
    d("letras", "¿Por qué letras y no el número 10?", "Porque cada posición solo admite una cifra. Escribir 10 serían dos posiciones: 1 y 0.", "De hecho, 10 en hexadecimal vale 16."),
  ],
  [d("por-derecha", "¿Qué pasa si agrupo desde la izquierda?", "Que los grupos cambian de peso y sale otro número.", "Los ceros que completan el primer grupo solo se pueden añadir a la izquierda, porque ahí no cambian el valor.")],
  [
    d("resto-10", "¿Y si el resto es 10 o más?", "Se escribe la letra: 10 es A, 11 es B, hasta 15, que es F.", "Un resto nunca puede ser 16: si sale, la división está mal hecha."),
    d("por-binario", "¿Puedo pasar primero a binario?", "Sí, es igual de válido: decimal a binario y luego grupos de cuatro.", "Con números grandes salen menos divisiones entre 16, y por tanto menos ocasiones de fallar."),
  ],
  [d("ultima-division", "¿Hay que hacer la división con 7, que es menor que 16?", "Sí: da cociente 0 y resto 7, y ese resto es la primera cifra.", "Con la base 2 pasaba lo mismo con el último 1.")],
  [d("reto-grupo", "¿Cómo saco los bits de la B?", "B vale 11, y 11 = 8 + 2 + 1. Se encienden esos tres pesos.", "Los pesos empiezan de nuevo en cada grupo: 8, 4, 2 y 1.")],
];

export const A03_DOUBTS: Pages = [
  [
    d("un-negativo-mas", "¿Por qué hay un negativo más que positivos?", "Porque el 0 empieza por 0 y ocupa un sitio de los positivos.", "Con 8 bits: 128 negativos, el 0 y 127 positivos; en total, 256."),
    d("signo-solo", "¿El primer bit es solo un signo?", "No: resta 128. Cambiar solo ese bit no cambia el signo del número.", "00000101 es 5, pero 10000101 es −128 + 5 = −123."),
  ],
  [
    d("invertir-ceros", "¿Y si invierto antes de completar los 8 bits?", "Sale mal: faltarían los unos de la izquierda.", "Los ceros que se añaden al positivo se convierten en unos, y esos unos son los que hacen el número negativo."),
    d("atajo", "¿Hay un atajo?", "Sí: de derecha a izquierda, copia hasta el primer 1 incluido e invierte el resto.", "Con 00110010 se copia «10» y se invierte lo demás: 11001110."),
  ],
  [d("descartar", "¿Por qué se puede tirar el acarreo?", "Porque solo se guardan 8 bits; el noveno no tiene sitio.", "Si se suman dos positivos y sale un negativo, o al revés, el resultado no cabe: eso se llama desbordamiento.")],
  [d("resta-256", "¿Se puede calcular de otra forma?", "Sí: 256 − 33 = 223, y 223 en binario es 11011111.", "Es la definición de complemento a 2; por eso invertir y sumar 1 funciona.")],
  [d("reto-pesos", "¿Cómo llego a −20 sumando pesos?", "De −128 a −20 hay 108, y 108 = 64 + 32 + 8 + 4.", "Se encienden −128, 64, 32, 8 y 4.")],
];

export const A04_DOUBTS: Pages = [
  [
    d("or-ambas", "¿or no significa «una o la otra»?", "En lógica incluye el caso de las dos a la vez.", "Para «una u otra, pero no ambas» hay que escribirlo aparte: es el ejemplo de la hoja 3."),
    d("python-true", "¿En Python se escribe V o True?", "Se escribe True y False, con mayúscula inicial.", "En las tablas a mano se usa V y F porque es más rápido."),
  ],
  [d("mismo-nivel", "¿Y si hay dos and seguidos?", "Da igual por cuál se empiece: el resultado es el mismo.", "Los paréntesis solo hacen falta cuando se mezclan and y or.")],
  [
    d("cuantas-filas", "¿Cómo no me dejo ninguna fila?", "La primera columna va mitad V y mitad F; la segunda, cambia el doble de rápido, y así hasta la última, que alterna.", "Con tres proposiciones: 4 V y 4 F; después 2 y 2; después de una en una."),
    d("una-fila", "¿Y si solo falla una fila?", "No son equivalentes. Basta esa fila como contraejemplo.", "En el examen se responde señalando la fila en la que difieren."),
  ],
  [d("dentro-fuera", "¿En qué orden calculo las columnas?", "Primero los not, después lo que está entre paréntesis y al final la conectiva principal.", "Una columna por operación evita hacer dos cosas de cabeza a la vez.")],
  [d("reto-columnas", "¿Puedo rellenar directamente la última?", "Puedes, pero las dos anteriores te la dan hecha: es V donde las dos son V.", "Es la forma de trabajar que menos falla con tablas de ocho filas.")],
];

export const A05_DOUBTS: Pages = [
  [
    d("por-que-cambia", "¿Por qué el and pasa a or?", "Porque para que falle «las dos cosas» basta con que falle una.", "No estar entre −2 y 3 es estar por debajo o por encima; las dos a la vez es imposible."),
    d("not-reparte", "¿No puedo repartir el not sin cambiar el and?", "No: es el error clásico. «not p and not q» exige que fallen las dos.", "Con x = 5 falla solo una de las dos partes, y aun así 5 no está en el intervalo."),
  ],
  [d("el-igual", "¿Por qué lo contrario de < lleva el igual?", "Porque el caso x igual tiene que quedar en uno de los dos lados.", "Si x vale 8, «x < 8» es falsa, así que su negación tiene que ser verdadera: x >= 8.")],
  [d("distributiva-doble", "¿La distributiva vale en los dos sentidos?", "Sí: and sobre or y también or sobre and.", "Con números solo vale el producto sobre la suma; en lógica valen las dos.")],
  [d("parentesis-morgan", "¿Hace falta el paréntesis del final?", "Sí: sin él, el and se evaluaría antes que el or y cambiaría el significado.", "Al negar, los paréntesis se quedan donde estaban.")],
  [d("reto-recta", "¿Cómo sé si voy bien?", "Compara las dos rectas: cada número tiene que estar relleno en una y solo en una.", "Fíjate sobre todo en el 3 y en el 8, que son los que cambian con el igual.")],
];

export const A06_DOUBTS: Pages = [
  [
    d("encadenar", "¿Puedo escribir a <= x <= b?", "En Python sí, y significa lo mismo que las dos comparaciones con and.", "Para aplicar De Morgan conviene la forma larga, porque se ve el and que hay que cambiar."),
    d("entre-iguales", "¿«Entre» incluye los extremos?", "Si el enunciado no lo aclara, se admiten las dos versiones, pero hay que ser coherente al negar.", "Si pones <=, la negación lleva >; si pones <, lleva >=."),
  ],
  [d("cero-par", "¿El 0 es par?", "Sí: al dividirlo entre 2, el resto es 0.", "También es múltiplo de cualquier número.")],
  [d("producto", "¿No basta con x*y > 0?", "Casi: falla si alguno es 0, porque el producto es 0.", "Con x*y >= 0 se aceptan todos los casos con un 0. Lo importante es decir qué se hace con él.")],
  [d("comparar-restos", "¿Se puede escribir más corto?", "Sí: x % 2 != y % 2. Uno es par y el otro no si sus restos son distintos.", "La versión por casos es más larga, pero sale siempre y es la que después se sabe negar.")],
  [d("reto-casos", "¿Qué cuadrantes son?", "Los de signos distintos: x negativo con y positivo, y x positivo con y negativo.", "Cada paréntesis enciende un cuadrante, y el or los junta.")],
];

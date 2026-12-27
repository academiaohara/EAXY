import type { NotebookDoubt } from "../tutor";

/** Dudas frecuentes del tutor para las 8 lecciones del Tema 3 de Fundamentos de Informática, una lista por hoja. */

type Pages = readonly (readonly NotebookDoubt[])[];
const d = (id: string, label: string, message: string, detail: string): NotebookDoubt => ({ id, label, message, detail: [detail] });

export const C01_DOUBTS: Pages = [
  [
    d("orden-def", "¿La función va antes que el programa?", "Sí: Python lee de arriba abajo, y tiene que conocerla antes de la llamada.", "Por eso en el examen se escriben primero todas las funciones y al final el programa."),
    d("sin-llamar", "¿Qué pasa si no la llamo?", "Nada: queda guardada, pero sus líneas no se ejecutan.", "Es como una receta: hasta que no se cocina, no hay plato."),
  ],
  [
    d("mismo-nombre", "¿El dato tiene que llamarse igual que el parámetro?", "No. Puedes llamar a media(a, b, c): lo que cuenta es el orden.", "Dentro de la función, esos valores se llaman n1, n2 y n3."),
    d("faltan-datos", "¿Y si paso solo dos números?", "Da error: la función espera tres.", "Tiene que haber tantos datos como parámetros."),
  ],
  [
    d("que-es-none", "¿Qué es None?", "Es la forma que tiene Python de decir «ningún valor». Es lo que da una función que acaba sin return.", "Con None no se puede hacer ninguna cuenta: None + 1 da error."),
    d("dos-return", "¿Puede haber dos return?", "Sí, uno en cada rama de un if, por ejemplo. Se ejecuta solo el primero al que se llega.", "Después de un return, la función termina y lo que hay debajo no se hace."),
  ],
  [d("por-que-104", "¿Por qué se multiplica por 1.04?", "Porque es el precio entero, 1, más el 4 %, que es 0.04.", "También vale precio + precio * 4 / 100.")],
  [d("parentesis-media", "¿Tan importante es el paréntesis?", "Sí: sin él, solo se divide n3. Con 4, 9 y 2 saldría 13.67 en vez de 5.", "La división va antes que la suma.")],
];

export const C02_DOUBTS: Pages = [
  [
    d("mezclar-tipos", "¿Puede tener números y textos a la vez?", "Sí: [\"a\", 1.7, 2] es una lista correcta.", "Cada elemento conserva su tipo, y eso decide qué se puede hacer con él."),
    d("ultimo", "¿Por qué el último es len(lis) - 1?", "Porque se empieza a contar en 0. Con cuatro elementos, las posiciones son 0, 1, 2 y 3.", "Pedir lis[len(lis)] da error."),
  ],
  [d("append-dos", "¿Puedo añadir dos a la vez?", "Con append, no: hay que llamarlo dos veces.", "lis.append(4, 5) da error, y lis.append([4, 5]) mete una lista dentro de la otra.")],
  [d("count-in", "¿Uso in o count?", "Si solo quieres saber si está, in. Si necesitas cuántas veces, count.", "lis.count(3) da 0 cuando no está, sin error.")],
  [d("corchetes-cadena", "¿b[0][1] tiene sentido?", "Sí: b[0] es la cadena \"no\", y su posición 1 es la letra \"o\".", "Se resuelve de izquierda a derecha.")],
  [d("menos-uno", "¿El -1 cambia después de append?", "Sí: lis[-1] es siempre el último que hay en ese momento.", "Tras añadir el 5, el último es ese 5, en la posición 3.")],
];

export const C03_DOUBTS: Pages = [
  [d("cual-usar", "¿Cuál uso en el examen?", "Si solo lees, for x in lis es más corto. Si cambias la lista o necesitas la posición, for i in range(len(lis)).", "Con la segunda forma se puede hacer todo; ante la duda, úsala.")],
  [
    d("x-cambia", "¿Puedo cambiar la lista escribiendo x = 0?", "No: x es una copia del valor. La lista se queda igual.", "Para cambiarla hace falta la posición: lis[i] = 0."),
    d("c-fuera", "¿Por qué c = 0 no va dentro del for?", "Porque volvería a 0 en cada vuelta y al final valdría 0 o 1.", "Se prepara una sola vez, antes del bucle."),
  ],
  [d("empezar-cero", "¿Por qué no empiezo con m = 0?", "Porque si todos son negativos, el 0 ganaría sin estar en la lista.", "Empezando por lis[0] funciona siempre.")],
  [d("a-i", "¿Se suma i o a[i]?", "a[i], el valor. La i solo dice en qué casilla se mira.", "Sumar i daría 0 + 2 + 4 = 6.")],
  [d("fin-len", "¿Por qué el fin es len(lis), si lis[4] no existe?", "Porque el fin de range no entra: la última i es len(lis) - 1.", "Las posiciones encajan justas, sin sumar ni restar nada.")],
];

export const C04_DOUBTS: Pages = [
  [d("a-n", "¿Y si las dos se llaman a?", "Sigue siendo igual: la de la función y la del programa son variables distintas.", "Que tengan el mismo nombre no las une.")],
  [
    d("hay-return", "¿Hace falta return lis?", "No para que se vea el cambio. Solo si el enunciado pide que la función devuelva algo.", "Si pide devolver el número de cambios, se devuelve ese número, no la lista."),
    d("copia", "¿Cómo hago una copia de verdad?", "Con c = lis[:] o recorriendo la lista y añadiendo a una vacía.", "Con c = lis solo se le pone otro nombre a la misma lista."),
  ],
  [d("cadena-tres", "¿Puede ser al revés, guardando lis[j]?", "Sí: aux = lis[j], lis[j] = lis[i], lis[i] = aux.", "Lo importante es guardar primero la casilla que se va a pisar.")],
  [d("k-igual", "¿Por qué k sigue en 1?", "Porque la función recibió una copia del valor 1. Lo que cambió fue su n.", "El 2 vuelve al programa por el return, y se guarda en r.")],
  [d("orden-aux", "¿Puede ir aux en segundo lugar?", "No: entonces lis[i] ya se habría pisado y aux guardaría el valor equivocado.", "Guardar siempre es lo primero.")],
];

export const C05_DOUBTS: Pages = [
  [d("espacio-letra", "¿El espacio ocupa posición?", "Sí, y los signos también. \"a b\" tiene 3 caracteres.", "Por eso, para contar letras hay que saltarse los espacios.")],
  [
    d("vacia-espacio", "¿\"\" y \" \" son lo mismo?", "No: la primera no tiene nada y la segunda tiene un espacio.", "len(\"\") es 0 y len(\" \") es 1."),
    d("in-vocales", "¿Por qué no escribo c == \"a\" or \"e\"?", "Porque cada lado del or tiene que ser una comparación completa. Es más corto c in \"aeiou\".", "La forma larga es c == \"a\" or c == \"e\" or…"),
  ],
  [d("replace-prohibido", "¿Puedo usar replace en el examen?", "Si el enunciado no lo prohíbe, sí. Para las vocales harían falta cinco, uno por vocal.", "Con el bucle se ve mejor que dominas el tema.")],
  [d("cadena-larga", "¿Y si car tiene dos letras?", "Nunca coincidiría, porque c es siempre una sola letra.", "Para buscar palabras, primero se corta la frase con split.")],
  [d("por-que-delante", "¿Por qué se invierte al poner la letra delante?", "Porque la última que llega queda la primera: l, al, ral…", "Con la letra detrás se conserva el orden.")],
];

export const C06_DOUBTS: Pages = [
  [d("una-columna", "¿Cómo saco una columna entera?", "No hay un atajo: se recorre con i y se lee m[i][2], con la columna fija.", "Solo las filas son listas ya hechas.")],
  [d("len-mi", "¿Por qué len(m[i]) y no len(m)?", "Porque len(m) cuenta filas, y j recorre columnas.", "En una matriz cuadrada coinciden, pero en las demás falla.")],
  [d("fila-m", "¿Qué diferencia hay entre fila y m[i]?", "Ninguna: es la misma lista, escrita de dos formas.", "Con for fila in m no hace falta la i.")],
  [d("print-solo", "¿Qué hace print() vacío?", "Salta de línea.", "Como los números se han escrito con end=\" \", sin él seguirían todos en la misma línea.")],
  [d("no-diagonal", "¿Es la diagonal?", "Está justo encima: la diagonal sería m[i][i], y aquí la columna es una más.", "Con i = 0 se lee la columna 1.")],
];

export const C07_DOUBTS: Pages = [
  [
    d("barra-n", "¿Tengo que quitar el \\n?", "Si conviertes en número, no. Si la línea es texto y la vas a comparar o a escribir, sí: lin.strip().", "strip quita los espacios y saltos del principio y del final."),
    d("no-existe", "¿Y si el fichero no existe?", "Al leer da error. Al escribir con \"w\" o \"a\" se crea.", "En el examen se supone que existe, salvo que digan otra cosa."),
  ],
  [d("espacios-comas", "¿Cómo sé qué separador poner?", "Lo dice el enunciado o se ve en el ejemplo. Con espacios o tabuladores vale split() sin nada.", "Si pones un separador que no está, sale una lista con un solo trozo.")],
  [d("dos-datos", "¿Cómo escribo dos datos en una línea?", "Uniéndolos: f.write(nombre + \" \" + str(precio) + \"\\n\").", "Si pide un tabulador entre ellos, se usa \"\\t\".")],
  [d("return-close", "¿Puedo poner el return antes del close?", "No: el return termina la función y el close no llegaría a ejecutarse.", "Primero cerrar y después devolver.")],
  [d("por-que-uno", "¿Por qué se empieza en 1?", "Porque p[0] es el nombre, \"Ana\", y no se puede sumar.", "Las notas están en las posiciones 1, 2 y 3.")],
];

export const C08_DOUBTS: Pages = [
  [d("cuantas-funciones", "¿Y si el enunciado no pide funciones?", "Se puede hacer todo en el programa, pero sale más largo y es más fácil equivocarse.", "Si las pide, hay que usarlas: volver a escribir su código dentro del programa resta puntos.")],
  [
    d("append-p", "¿Por qué se añade p y no p[i]?", "Porque se quiere una fila por línea. Añadiendo p[i] saldría una sola lista larga.", "El append va fuera del for de i y dentro del for de lin."),
    d("filas-dentro", "¿Puede ir filas = [] dentro del for?", "No: se vaciaría en cada línea y solo quedaría la última.", "Lo que se acumula se prepara antes del bucle."),
  ],
  [d("mismo-nombre-m", "¿La función puede tener también una variable m?", "Sí: las variables de dentro no se mezclan con las del programa.", "Aun así, usar nombres distintos ayuda a no liarse.")],
  [d("lista-vacia", "¿Y si la lista está vacía?", "len(lis) es 0 y la división da error.", "Si puede pasar, se comprueba antes con if len(lis) > 0.")],
  [d("por-que-fila", "¿Por qué media(fila) y no media(filas)?", "Porque media suma números, y filas contiene listas.", "En cada vuelta, fila son las notas de un alumno.")],
];

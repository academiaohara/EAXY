import { codigo, py } from "@/components/lesson/notebook/uni-inf/tema2";
import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

/**
 * illi university; Fundamentos de Informática: dudas de alumno de cada ejercicio del cuaderno `inf2-ejercicios` (Tema 2,
 * Python I; `ejercicios/uni-inf/PythonEjercicios.tsx`). Una duda por paso, en orden: la primera va al paso 1. Cómo se
 * escriben: `docs/tutor-dudas.md`.
 */

const r = String.raw;
const COURSE = "Ingeniería; Fundamentos de Informática";
const da = (expr: string, valor: string) => `${py(expr)} \\to ${py(valor)}`;

/** [pregunta, pasos de la explicación (frase y cuenta), conclusión] */
type D = [string, [string, string?][], string];

const ejercicio = (index: number, slug: string, dudas: D[]): ExerciseDoubts => ({
  id: `uinf2-${slug}`,
  setId: "inf2-ejercicios",
  index,
  course: COURSE,
  sections: dudas.map(([question, pasos, result], k) => {
    const doubt: Doubt = {
      id: `uinf2-${slug}-${k + 1}`,
      question,
      steps: pasos.map(([say, tex]): DoubtStep => ({ say, ...(tex ? { tex } : {}) })),
      result: { say: result },
    };
    return { at: k + 1, doubts: [doubt] };
  }),
});

export const DUDAS_UNI_INF2: ExerciseDoubts[] = [
  ejercicio(0, "cuatro-tipos", [
    ["¿Por qué 2.0 y no 2?", [["Miramos el operador, no el resultado.", da("10 / 5", "2.0")], ["Si queremos un int, usamos la división entera.", da("10 // 5", "2")]], "En el examen, poner 2 cuenta como fallo de tipo."],
    ["¿No se hace antes la suma 5 + 1?", [["Recordamos que % va al nivel del producto, antes que la suma.", da("17 % 5", "2")], ["Para sumar antes pondríamos paréntesis.", da("17 % (5 + 1)", "5")]], "Sin paréntesis, primero el resto."],
    ["¿Por qué 8 // 3 no es 2.67?", [["Contamos solo los grupos completos de 3 que caben en 8.", r`8 = 3 \cdot 2 + 2`]], "El cociente entero es 2."],
    ["¿Se puede comparar un int con un float?", [["Comparamos sus valores, sin mirar el tipo.", da("2 == 2.0", "True")]], "Entre números siempre se puede comparar."],
  ]),
  ejercicio(1, "xx-yy", [
    ["¿Cómo dividimos 2 entre 8 a mano?", [["Simplificamos la fracción.", r`\tfrac{2}{8} = \tfrac{1}{4} = 0{,}25`], ["Escribimos el resultado con punto, como en Python.", py("0.25")]], "En Python el separador decimal es el punto."],
    ["¿Por qué no hacemos 8 + 2.0 primero?", [["Dividimos antes, porque / tiene prioridad sobre +.", da("2.0 / 2", "1.0")]], "Queda 8 + 1.0."],
    ["¿Se repite también la e?", [["Hacemos el producto antes que la suma, y solo lleva la d.", da('"xx" * 2', '"xxxx"')], ["Para repetir las dos pondríamos paréntesis.", da('("xx" + "yy") * 2', '"xxyyxxyy"')]], "El * 2 solo afecta a d."],
    ["¿Cómo se arreglaría?", [["Si queremos sumar números, convertimos la cadena.", da('2 + int("1010")', "1012")], ["Si queremos unir textos, convertimos el número.", da('str(2) + "1010"', '"21010"')]], "Python no elige por nosotros: por eso da error."],
    ["¿Se eleva antes de dividir?", [["Hacemos siempre la potencia antes que * y /.", da("8 ** 2", "64")]], "Después, 64 / 2 da 32.0."],
  ]),
  ejercicio(2, "chunda", [
    ["¿Da igual si dividimos antes?", [["Aquí obtenemos lo mismo.", r`5 \cdot (3 : 2) = 7{,}5`], ["Con // o con % ya no podemos cambiar el orden."]], "Mejor ir siempre de izquierda a derecha."],
    ["¿Por qué falla si 3.0 es un número entero?", [["Miramos el tipo: es float, porque sale de una división.", da("6.0 / 2", "3.0")], ["Lo arreglamos con una conversión.", da('"chun" * int(3.0)', '"chunchunchun"')]], "Repetir exige un int."],
    ["¿Importa que «chun» sea más larga?", [["Comparamos letra a letra, desde la primera.", da('"c" < "d"', "True")], ["Solo pasamos a la siguiente si son iguales."]], "Con la primera letra ya se decide."],
    ["¿Para qué está el int(y)?", [["Convertimos y, que es 3.0, en un entero.", da("int(3.0)", "3")]], "Sin él daría el mismo error que la expresión 2."],
    ["¿Cuánto es 5 % 2?", [["Hacemos grupos de 2 y vemos lo que sobra.", r`5 = 2 \cdot 2 + 1`]], "El resto es 1; más 2, 3."],
  ]),
  ejercicio(3, "potencias", [
    ["¿Se divide entre b + c?", [["Dividimos solo entre b, porque no hay paréntesis alrededor de b + c.", da("8 / 5", "1.6")]], "Después se suma 3.0."],
    ["¿Y si c fuera 3 en vez de 3.0?", [["Entonces sumaríamos dos int.", da("3 + 3", "6")], ["Con un int sí podríamos repetir.", da('6 * "a"', '"aaaaaa"')]], "El punto decimal es lo que provoca el error."],
    ["¿Por qué se suma antes de comparar?", [["Seguimos la tabla de prioridades: las comparaciones van después de las cuentas."], ["Comparamos las dos cadenas ya unidas.", da('"ac" < "ca"', "True")]], "Primero cuentas, luego comparaciones."],
    ["¿Cuántas letras tiene que salir?", [["Contamos: dos letras, tres veces, y una más.", r`2 \cdot 3 + 1 = 7`]], "«acacacc» tiene 7: cuadra."],
    ["¿Por qué no es 4 ** 3?", [["Agrupamos por la derecha: primero la segunda potencia.", da("2.0 ** 3", "8.0")], ["Después elevamos 2 a ese resultado.", da("2 ** 8.0", "256.0")]], "Por la izquierda saldría 64.0, que no es lo que hace Python."],
  ]),
  ejercicio(4, "cadena-numero", [
    ["¿No bastaba con que c sea un número?", [["Convertimos solo c; d sigue siendo texto.", da('float("2")', "2.0")], ["Con int(c) sí podríamos repetir.", da('2 * "dos"', '"dosdos"')]], "Falla por ser float."],
    ["¿Por qué no sale 8?", [["Miramos las comillas: c es texto.", da('2 * "2"', '"22"')], ["Repetimos otra vez.", da('"22" * 2', '"2222"')]], "Con texto, * repite; no multiplica."],
    ["¿Hay que escribir los 22 doses?", [["Podemos explicarlo con palabras: la cadena «2» repetida 22 veces."], ["Indicamos también el tipo, que es str."]], "Lo que se valora es saber que son 22 y que es texto."],
    ["¿Qué tipo tiene int(c) * a?", [["Multiplicamos dos int.", da("2 * 2", "4")], ["Dividimos entre un float.", da("4 / 2.0", "2.0")]], "El resultado final es float."],
    ["¿Qué daría c[0]?", [["Contamos las posiciones desde 0.", da('"2"[0]', '"2"')]], "La posición 1 sería la segunda letra, que no existe."],
  ]),
  ejercicio(5, "conversiones", [
    ["¿Qué hace int(987)?", [["Convertimos un entero en entero: se queda igual.", da("int(987)", "987")]], "Los dos lados valen 987."],
    ["¿Cómo sabemos que 0b1010 es 10?", [["Sumamos los pesos de los bits a 1.", r`1010_2 = 8 + 2 = 10`]], "Es el paso de binario a decimal del Tema 1."],
    ["¿No es distinto 3.0 de 3?", [["Distinguimos tipo y valor: el tipo es distinto."], ["Con == comparamos solo el valor.", da("3.0 == 3", "True")]], "Valen lo mismo, así que son iguales."],
    ["¿Se pierde algo al pasar por texto?", [["Escribimos el número y lo volvemos a leer.", da('float("3.14")', "3.14")]], "Vuelve el mismo número, así que != es falso."],
    ["¿Cuánto vale 0x987?", [["Multiplicamos cada cifra por su potencia de 16.", r`9 \cdot 256 + 8 \cdot 16 + 7 = 2439`]], "No hace falta calcularlo: basta ver que no es 987."],
  ]),
  ejercicio(6, "elif-dos-if", [
    ["¿Por qué no se mira el elif?", [["Leemos if y elif como un solo grupo: al cumplirse uno, saltamos los demás.", da("5 > 3", "True")]], "Da igual que 3 > 2 también sea verdad."],
    ["¿Con qué valor se mira el segundo if?", [["Usamos la x que hay en ese momento, ya cambiada.", r`x = 5 - 2 = 3`], ["Comprobamos la condición con ella.", da("3 > 2", "True")]], "Por eso se multiplica por 10."],
    ["¿Cuándo dan lo mismo los dos programas?", [["Vemos que si el primer if falla, x no cambia.", da("3 > 3", "False")], ["Entonces en los dos comprobamos la segunda condición con la misma x."]], "Solo se diferencian cuando se cumple la primera."],
  ]),
  ejercicio(7, "a-trozos", [
    ["¿Por qué float y no int?", [["Leemos un número que puede llevar decimales.", da('float("2.5")', "2.5")], ["Con int tendríamos un error.", da('int("2.5")', "error")]], "float admite también los enteros."],
    ["¿Podemos poner x * x?", [["Calculamos el cuadrado de las dos formas.", da("(-2) * (-2)", "4")]], "x ** 2 y x * x valen igual."],
    ["¿No falta poner x >= 0?", [["Llegamos aquí solo si x < 0 ha fallado."], ["Entonces ya sabemos que se cumple.", py("x >= 0")]], "No es un error ponerlo, pero sobra."],
    ["¿Por qué no elif x > 3?", [["Descartamos ya los menores o iguales que 3: solo quedan los mayores."]], "else lo recoge sin volver a comparar."],
    ["¿Por qué probamos justo con 3?", [["Buscamos el valor en el que es fácil confundir < con <=."], ["Vemos que cae en el tramo central.", da("2 * 3.0", "6.0")]], "Las fronteras son los mejores casos de prueba."],
  ]),
  ejercicio(8, "bisiesto", [
    ["¿Por qué int?", [["Necesitamos un número para calcular restos.", da("2024 % 4", "0")]], "Con texto, % daría un error."],
    ["¿Cómo se escribe «no múltiplo»?", [["Pedimos que el resto sea distinto de 0.", py("a % 100 != 0")]], "«Múltiplo de» es resto igual a 0."],
    ["¿Hacen falta los paréntesis?", [["Recordamos que and va antes que or, así que saldría lo mismo."], ["Los ponemos para que se lea sin dudar."]], "No son obligatorios. En Python el if se escribe en una sola línea."],
    ["¿Puede ir otra línea entre el if y el else?", [["Podemos poner más líneas dentro del bloque, sangradas."], ["Si ponemos una sin sangrar, el if termina y el else da error."]], "else tiene que ir justo después del bloque del if."],
    ["¿Hay que mirar si es múltiplo de 400?", [["Recordamos que con un or basta que se cumpla una parte.", da("True or False", "True")]], "Como la primera ya es verdadera, no hace falta."],
    ["¿Por qué 2100 no, si es múltiplo de 4?", [["Vemos que también es múltiplo de 100.", da("2100 % 100", "0")], ["Comprobamos si lo salva ser múltiplo de 400: sobran 100.", r`2100 = 400 \cdot 5 + 100`]], "Falla en las dos partes."],
  ]),
  ejercicio(9, "factorial", [
    ["¿Por qué i va una por delante?", [["Apuntamos los valores al terminar la vuelta, y la última línea ya ha sumado 1.", r`f = 1 \cdot 1,\quad i = 2`]], "La f de esa columna se ha hecho con la i de la columna anterior."],
    ["¿Con i = 4 se entra?", [["Comprobamos: el igual está incluido.", da("4 <= 4", "True")]], "Sí; se sale con i = 5."],
    ["¿Qué pasaría si f empezara en 0?", [["Multiplicaríamos siempre por 0.", r`0 \cdot 1 \cdot 2 = 0`]], "Un producto empieza en 1; una suma, en 0."],
  ]),
  ejercicio(10, "dividir", [
    ["¿Cambia b en algún momento?", [["Miramos el cuerpo del bucle: ninguna línea empieza por b =."]], "b vale 3 todo el tiempo y no necesita fila."],
    ["¿Y si a fuera 18?", [["Llegaríamos a a = 3 y entraríamos una vez más.", da("3 >= 3", "True")], ["Acabaríamos con resto 0.", r`18 = 3 \cdot 6 + 0`]], "Por eso la condición lleva el igual."],
    ["¿Cómo se ve que es una división?", [["Restamos 3 cinco veces.", r`17 - 5 \cdot 3 = 2`]], "Contar cuántas veces se puede restar es dividir."],
  ]),
  ejercicio(11, "fibonacci", [
    ["¿Por qué se escribe un 0 si no hay vueltas?", [["Vemos que print(a) está antes del while."], ["Lo ejecutamos siempre, valga lo que valga n."]], "Lo que está fuera del bucle no depende de la condición."],
    ["¿Para qué sirve aux?", [["Guardamos la b de antes de cambiarla.", codigo("aux = b", "b = a + b", "a = aux")], ["Sin aux, pondríamos en a la b nueva y perderíamos la anterior."]], "Es la forma de pasar un valor que está a punto de borrarse."],
    ["¿Cuántos números salen en total?", [["Contamos el 0 de fuera y uno por vuelta.", r`1 + 10 = 11`]], "Con n vueltas salen n + 1 números."],
  ]),
  ejercicio(12, "tablero", [
    ["¿Qué significa i % 2 == j % 2?", [["Calculamos el resto entre 2 de cada uno: 0 si es par y 1 si es impar."], ["Si coinciden, sabemos que los dos son pares o los dos impares.", da("0 % 2 == 2 % 2", "True")]], "«i y j tienen la misma paridad»."],
    ["¿Por qué se repiten las filas?", [["Vemos que de i solo se usa el resto entre 2.", da("2 % 2", "0")]], "La fila 2 es igual que la 0 y la 3, igual que la 1."],
    ["¿Qué pasa si j = 0 va fuera?", [["Al acabar la primera fila tendríamos j = 4."], ["En las filas siguientes no entraríamos en el while de j.", da("4 < 4", "False")]], "Solo saldría la primera fila."],
    ["¿Por qué j = j + 1 no va dentro del else?", [["Con un 1 no pasaríamos por el else y j no cambiaría."]], "El bucle no terminaría: la línea va a la altura del if."],
    ["¿A qué altura va print()?", [["Queremos un salto por fila, no uno por número."], ["Lo ponemos dentro del while de i y fuera del de j."]], "Un nivel de sangría."],
  ]),
  ejercicio(13, "impares", [
    ["¿Importa el orden de s = 0 e i = 1?", [["Preparamos las dos antes del bucle y ninguna usa a la otra."]], "Da igual cuál va primero."],
    ["¿Podemos poner i <= n?", [["Con enteros decimos lo mismo de las dos formas.", r`i < n + 1 \Leftrightarrow i \leq n`]], "Las dos valen; copiar el fin del range evita errores."],
    ["¿Por qué i = i + 2 va lo último?", [["Si aumentáramos antes, sumaríamos 3 en la primera vuelta y perderíamos el 1."]], "El for cambia i cuando la vuelta ha terminado."],
    ["¿Se suma el 9?", [["Comprobamos la condición con n = 7.", da("9 < 8", "False")]], "No: el bucle termina antes."],
  ]),
  ejercicio(14, "atras-delante", [
    ["¿Qué pasa si ponemos i < 0?", [["Empezamos en 14 y la condición ya falla.", da("14 < 0", "False")]], "El bucle no daría ninguna vuelta."],
    ["¿Cuántas vueltas da?", [["Restamos el fin al inicio y dividimos entre 2.", r`\tfrac{14 - 0}{2} = 7`]], "Siete números, del 14 al 2."],
    ["¿Hay que cambiar el nombre de la variable?", [["Mantenemos j, que es la que usa el cuerpo."]], "El nombre no importa, pero tiene que ser el mismo en todas las líneas."],
    ["¿Y si el fin fuera 19?", [["Comprobamos el último valor.", da("19 < 19", "False")]], "El 19 ya no saldría."],
  ]),
  ejercicio(15, "while-for", [
    ["¿Con qué condición se escribe el 0?", [["Vamos al else cuando i != j es falsa, es decir, cuando son iguales.", da("0 != 0", "False")]], "El 0 marca las posiciones con i igual a j."],
    ["¿Cómo se comprueba rápido?", [["Contamos los ceros: tenemos que ver uno por fila, uno más a la derecha cada vez."]], "Es la diagonal."],
    ["¿Podemos escribir range(n)?", [["Con un solo número empezamos en 0 y avanzamos de 1 en 1.", py("range(0, n, 1)")]], "range(n) es lo mismo, más corto."],
    ["¿Por qué se quitan esas líneas?", [["Dejamos ese trabajo al for: da el primer valor y lo aumenta en cada vuelta."], ["Si dejamos j = 0 dentro, estropeamos la fila."]], "Al pasar a for, el control del bucle queda solo en el range."],
  ]),
  ejercicio(16, "suma-n", [
    ["¿Por qué suma empieza en 0?", [["Buscamos un valor que no cambie la primera suma.", r`0 + 1 = 1`]], "Y sin prepararla, suma + i daría error: no existiría."],
    ["¿Qué pasa con range(1, n)?", [["Con n = 5 llegaríamos solo a 4.", r`1 + 2 + 3 + 4 = 10`]], "Faltaría el último."],
    ["¿Y si sangramos el print?", [["Escribiríamos la suma en cada vuelta.", r`1,\ 3,\ 6,\ 10,\ 15`]], "Se pide un solo resultado: va fuera."],
    ["¿Hay otra forma de comprobarlo?", [["Usamos la fórmula de la suma.", r`\tfrac{5 \cdot 6}{2} = 15`]], "Coincide."],
  ]),
  ejercicio(17, "cifras", [
    ["¿Por qué un contador y un acumulador?", [["Contamos sumando 1 y acumulamos sumando la cifra."]], "Son dos preguntas distintas: cuántas y cuánto."],
    ["¿Se podría con for?", [["Necesitaríamos saber antes cuántas cifras hay, y es lo que buscamos."]], "Si no se sabe el número de vueltas, while."],
    ["¿Qué hace n // 10?", [["Quitamos las unidades.", da("7249 // 10", "724")]], "Queda el número sin su última cifra."],
    ["¿Por qué no escribimos n al final?", [["Hemos ido quitando cifras hasta dejarlo en 0."]], "Si hiciera falta el original, se guardaría antes en otra variable."],
    ["¿Qué pasa si leemos un 0?", [["No entramos en el bucle.", da("0 > 0", "False")]], "Escribiría 0 0. El enunciado pide positivos, así que no hay problema."],
  ]),
  ejercicio(18, "divisores", [
    ["¿Qué contamos?", [["Contamos los divisores que van apareciendo, para decidir al final."]], "Si solo se pidieran los divisores, no haría falta."],
    ["¿Por qué no empieza en 0?", [["Al probar d = 0 dividiríamos entre 0.", da("12 % 0", "error")]], "El primer divisor es siempre 1."],
    ["¿Por qué dos niveles de sangría?", [["Entramos en el for, un nivel, y en el if, otro."]], "Solo se hacen cuando d es divisor."],
    ["¿Por qué el if final va sin sangría?", [["Necesitamos todos los divisores contados."], ["Dentro del for contestaríamos en cada vuelta."]], "Se decide una vez, al final."],
    ["¿El 1 es primo?", [["Contamos sus divisores: solo tiene uno."]], "No, y el programa lo dice bien, porque pide exactamente dos."],
  ]),
  ejercicio(19, "triangulo", [
    ["¿Por qué contamos desde 1?", [["Así usamos i directamente como número de fila y como último número."]], "Con range(n) habría que usar i + 1."],
    ["¿Cómo encontramos ese fin?", [["Miramos la fila 3: llega hasta el 3.", py("range(1, 4)")], ["Cambiamos el 3 por i.", py("range(1, i + 1)")]], "El fin del bucle de dentro depende del de fuera."],
    ["¿Por qué escribimos j y no i?", [["Con i repetiríamos el número de la fila.", py("3 3 3")]], "El que avanza dentro de la fila es j."],
    ["¿Qué pasa si falta print()?", [["Escribiríamos todo seguido.", py("1 1 2 1 2 3 1 2 3 4")]], "No habría filas."],
  ]),
  ejercicio(20, "contar-a", [
    ["¿No hay que convertir lo que se lee?", [["Recordamos que input ya devuelve texto, y aquí queremos texto."]], "Solo se convierte cuando se va a calcular."],
    ["¿Por qué != y no ==?", [["Escribimos la condición para seguir, no para parar."], ["Paramos con un punto, así que seguimos si es distinto."]], "En un while siempre se escribe cuándo se sigue."],
    ["¿Cuenta la A mayúscula?", [["Comparamos exactamente.", da('"A" == "a"', "False")]], "No. Para contar las dos se añadiría un or."],
    ["¿Y si la lectura queda dentro del if?", [["Con una letra que no fuera a, no leeríamos otra."]], "El bucle no terminaría."],
    ["¿Se cuenta el punto?", [["Al leer el punto salimos sin pasar por el cuerpo.", da('"." != "."', "False")]], "El centinela nunca se procesa."],
  ]),
  ejercicio(21, "mayor-posicion", [
    ["¿Por qué k empieza en 1?", [["Ya hemos leído un número: el que tenemos es el primero."]], "Así k siempre es el lugar de x."],
    ["¿Podríamos empezar mayor en 0?", [["Aquí sí, porque sabemos que todos son positivos."], ["Con el primer dato no dependemos de eso."]], "Es más seguro empezar con el primero."],
    ["¿Hay que poner un else?", [["Si x no es mayor, no hacemos nada."]], "Un if puede ir solo."],
    ["¿Qué pasa si k = k + 1 va antes del if?", [["Con el segundo número tendríamos k = 3."]], "La posición saldría con uno de más."],
    ["¿Y si el mayor está repetido?", [["Con > solo cambiamos si es estrictamente más grande."]], "Queda el lugar del primero que apareció."],
  ]),
  ejercicio(22, "farmacia", [
    ["¿Por qué total = 0 va después de leer el nombre?", [["En el apartado b repetiremos estas líneas con cada cliente."], ["Así ponemos a cero el total de cada uno."]], "Cada acumulador se prepara justo antes de lo que suma."],
    ["¿Por qué se multiplica por 1.04?", [["Sumamos al precio su 4 %.", r`p + 0{,}04\,p = 1{,}04\,p`]], "Da directamente el precio con IVA."],
    ["¿Por qué no redondeamos al sumar?", [["Si redondeáramos cada precio, acumularíamos pequeños errores."]], "Se suma exacto y se redondea al escribir."],
    ["¿Por qué otro = \"S\" antes de preguntar?", [["Necesitamos que la condición sea verdadera la primera vez.", da('"S" == "S"', "True")]], "Otra opción válida es preguntar también antes del bucle."],
    ["¿Se puede poner otro == \"S\" or \"s\"?", [["No obtenemos lo que queremos: una cadena no vacía cuenta como verdadera."], ["Repetimos la comparación entera en cada lado del or."]], "Así escrito, el bucle no terminaría nunca."],
    ["¿Puede clientes ser 0?", [["Entramos siempre una vez en el bucle, así que contamos al menos uno."]], "No hay peligro de dividir entre 0."],
    ["¿Por qué sale 5.2 y no 5.20?", [["Con round quitamos decimales, pero no añadimos ceros.", da("round(5.2, 2)", "5.2")]], "Es el mismo número."],
  ]),
];

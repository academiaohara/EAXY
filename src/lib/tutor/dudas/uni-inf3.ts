import { codigo, py } from "@/components/lesson/notebook/uni-inf/tema3";
import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

/**
 * illi university; Fundamentos de Informática: dudas de alumno de cada ejercicio del cuaderno `inf3-ejercicios` (Tema 3,
 * Python II; `ejercicios/uni-inf/FuncionesEjercicios.tsx`). Una duda por paso, en orden: la primera va al paso 1. Cómo
 * se escriben: `docs/tutor-dudas.md`.
 */

const r = String.raw;
const COURSE = "Ingeniería; Fundamentos de Informática";
const da = (expr: string, valor: string) => `${py(expr)} \\to ${py(valor)}`;

/** [pregunta, pasos de la explicación (frase y cuenta), conclusión] */
type D = [string, [string, string?][], string];

const ejercicio = (index: number, slug: string, dudas: D[]): ExerciseDoubts => ({
  id: `uinf3-${slug}`,
  setId: "inf3-ejercicios",
  index,
  course: COURSE,
  sections: dudas.map(([question, pasos, result], k) => {
    const doubt: Doubt = {
      id: `uinf3-${slug}-${k + 1}`,
      question,
      steps: pasos.map(([say, tex]): DoubtStep => ({ say, ...(tex ? { tex } : {}) })),
      result: { say: result },
    };
    return { at: k + 1, doubts: [doubt] };
  }),
});

export const DUDAS_UNI_INF3: ExerciseDoubts[] = [
  ejercicio(0, "lista-mixta", [
    ["¿La posición 3 no es el tercero?", [["Contamos desde 0: posiciones 0, 1, 2 y 3.", da("b[2]", "2")], ["Llegamos al cuarto elemento.", da("b[3]", '"tres"')]], "La posición 3 es el cuarto."],
    ["¿Cómo se lee b[b...] o b[a]?", [["Resolvemos primero lo de dentro del corchete.", da("a", "2")], ["Con ese número buscamos la casilla.", da("b[2]", "2")]], "b[a] es b[2]."],
    ["¿Y si quitamos el str?", [["Entonces multiplicaríamos dos números.", da("2 * 1.7", "3.4")]], "El error lo provoca el texto."],
    ["¿Por qué se repite solo «tres»?", [["Hacemos el producto antes que la suma.", da('"tres" * 2', '"trestres"')], ["Después unimos la a, una sola vez.", da('"a" + "trestres"', '"atrestres"')]], "Las prioridades son las mismas que con números."],
    ["¿Sale 4 o 4.0?", [["Miramos los tipos: a es int y b[2] también.", da("2 ** 2", "4")]], "Entre dos int, la potencia es int."],
  ]),
  ejercicio(1, "mayor-saltos", [
    ["¿Por qué no llega al 7?", [["Recordamos que el fin de range no entra.", r`1,\ 3,\ 5,\ (7)`], ["Además, contamos las posiciones desde 0: la última es una menos que la longitud.", r`7 - 1 = 6`]], "La i acaba en 5."],
    ["¿Por qué no se guarda el 9.4?", [["Comparamos con el m de ese momento, que es 9.5.", da("9.4 > 9.5", "False")]], "Solo entra si supera al mejor hasta ahora."],
    ["¿Cómo se arregla para que salga el 12?", [["Quitamos el paso 2 para pasar por todas las posiciones.", py("range(1, len(a))")], ["Llegamos a la posición 6.", da("12 > 9.5", "True")]], "Con paso 1 sí da el mayor de la lista."],
  ]),
  ejercicio(2, "mi-funcion", [
    ["¿Qué es len(lis) aquí?", [["Contamos los elementos de la lista.", da("len([1, 2, 3, 4, 5, 6, 7])", "7")]], "Las posiciones válidas van de 0 a 6."],
    ["¿Por qué lis[4] es 5?", [["Contamos desde 0 en la lista.", r`lis[0] = 1,\ \dots,\ lis[4] = 5`], ["Multiplicamos por i.", r`5 \cdot 4 = 20`]], "La posición 4 es el quinto elemento."],
    ["¿Cómo cambia la lista si no se devuelve?", [["Pasamos la misma lista, no una copia: lis y lista son dos nombres de lo mismo."], ["Lo que cambiamos dentro se ve fuera.", da("lista[4]", "20")]], "Con listas, el cambio se conserva."],
    ["¿Qué pasaría sin el if?", [["Buscaríamos la posición 7, que no existe.", da("lis[7]", "error")]], "El if evita salirse de la lista."],
    ["¿Se escribe primero la lista?", [["Seguimos el orden de los print.", codigo("print(mi_funcion(lista, x))", "print(lista)")]], "Primero lo que devuelve la función."],
  ]),
  ejercicio(3, "contar-fichero", [
    ["¿Por qué hace falta int?", [["Leemos texto, con su salto de línea.", py('"7\\n"')], ["Lo convertimos para poder compararlo con números.", da('int("7\\n")', "7")]], "De un fichero siempre se lee texto."],
    ["¿Se cuenta el 3 dos veces?", [["Sumamos 1 por cada línea que cumple, aunque se repita.", r`c = 1 + 1 + 1 = 3`]], "Se cuentan líneas, no números distintos."],
    ["¿No da error si a es mayor que b?", [["Comprobamos la condición en cada línea, y siempre es falsa.", da("5 > 4 and 5 < 3", "False")]], "No hay error: devuelve 0."],
    ["¿Y si fuera contar(6, 10)?", [["Entonces sí contaríamos el 7, porque está dentro.", da("7 > 6 and 7 < 10", "True")]], "Devolvería 1."],
  ]),
  ejercicio(4, "corregir-media", [
    ["¿El punto y coma no vale?", [["Usamos siempre dos puntos para abrir un bloque.", codigo("def media(n1, n2, n3):", "if x > 0:", "while x > 0:")]], "La línea acaba en dos puntos y la siguiente va sangrada."],
    ["¿Qué saldría sin paréntesis?", [["Dividimos solo el último número.", r`4 + 9 + \tfrac{2}{3} = 13{,}67`]], "Con 4, 9 y 2 tiene que dar 5."],
    ["¿Importan las mayúsculas?", [["Para Python son nombres distintos, así que usamos siempre el mismo.", r`M \ne m`]], "Devolver m sin haberla creado da error."],
    ["¿Por qué sale 5.0 y no 5?", [["Dividimos con /, que siempre da float.", da("15 / 3", "5.0")]], "El valor es el mismo; el tipo es float."],
  ]),
  ejercicio(5, "contar-sin-count", [
    ["¿Hay que decir que lis es una lista?", [["Escribimos solo el nombre: Python no pide el tipo.", py("def contar(lis, n):")], ["Lo podemos aclarar en el docstring."]], "El tipo lo decide lo que se pasa al llamar."],
    ["¿Qué diferencia hay con un comentario?", [["Escribimos el docstring entre tres comillas y dentro de la función."], ["Así lo podemos leer después con help.", py("help(contar)")]], "Un comentario con almohadilla no sale en la ayuda."],
    ["¿Podemos recorrer con range?", [["Sí: usamos la posición y leemos la casilla.", codigo("for i in range(len(lis)):", "    if lis[i] == n:")]], "Las dos formas valen; esta es más larga."],
    ["¿Y si el return queda dentro del for?", [["Saldríamos en la primera vuelta, sin mirar el resto.", da("contar([5, 9, 7, 7], 7)", "0")]], "La sangría del return cambia el resultado."],
    ["¿Qué devuelve si no está?", [["No sumamos nunca, así que se queda en 0.", da("contar([5, 9], 7)", "0")]], "No hace falta tratarlo aparte."],
  ]),
  ejercicio(6, "dado", [
    ["¿Por qué range(1, 7) y no range(6)?", [["Queremos las caras, y no hay cara 0.", `${py("range(1, 7)")} \\to 1,\\ 2,\\ 3,\\ 4,\\ 5,\\ 6`]], "También vale range(6) si después se usa i + 1."],
    ["¿Cómo se llaman los datos aquí?", [["Pasamos L e i; dentro de la función se llaman lista y numero.", `L \\to ${py("lista")}, \\quad i \\to ${py("numero")}`]], "Los nombres no tienen que coincidir."],
    ["¿Se puede llamar dentro del print?", [["Sí: ponemos la llamada donde iría su valor.", py('print(i, "ha salido", contar(L, i))')]], "Guardarlo en una variable solo lo hace más claro."],
    ["¿Qué pasa con las caras que no salen?", [["Contamos 0 y también lo escribimos.", da("contar([2, 6, 2], 5)", "0")]], "Salen las seis líneas."],
  ]),
  ejercicio(7, "sietes", [
    ["¿Qué pasa si llamamos a index de más?", [["Si ya no quedan sietes y lo buscamos, index da error.", da("[5, 9].index(7)", "error")]], "Por eso se cuentan antes."],
    ["¿Cambian las vueltas al ir quitando sietes?", [["No: calculamos el range una sola vez, al empezar.", da("range(contar(lis, 7))", "range(3)")]], "Se dan tres vueltas."],
    ["¿Por qué index no da siempre la misma posición?", [["Buscamos el primer 7, y el anterior ya es un 0.", r`2,\ 3,\ 6`]], "Cada vuelta encuentra el siguiente."],
    ["¿Hay otra forma sin contar?", [["Sí: podemos repetir mientras quede alguno.", codigo("while 7 in lis:", "    lis[lis.index(7)] = 0")], ["Pero el enunciado pide usar la función contar, así que la usamos."]], "En el examen, haz lo que pide el enunciado."],
    ["¿Vale con una lista sin sietes?", [["Contamos 0 y no damos ninguna vuelta.", da("range(0)", "nada")]], "La lista se queda igual, sin error."],
  ]),
  ejercicio(8, "intercambia", [
    ["¿Tenemos que comprobar los índices?", [["El enunciado no lo pide, así que suponemos que existen."], ["Si no, compararíamos con la longitud.", py("i < len(lis)")]], "Con lo pedido basta."],
    ["¿Se puede hacer en una línea?", [["Sí: en Python podemos cambiar dos a la vez.", py("lis[i], lis[j] = lis[j], lis[i]")]], "Es correcto; con aux se ve mejor lo que pasa."],
    ["¿Qué devuelve si son iguales?", [["La comparación es falsa y vamos al else.", da("7 < 7", "False")]], "Devuelve j; cualquiera de los dos valdría."],
    ["¿Por qué devuelve 0?", [["Después del cambio miramos dónde está el 7.", `v = ${py("[7, 11, 12]")}`]], "Se pide el índice ya con los valores cambiados."],
  ]),
  ejercicio(9, "temperaturas", [
    ["¿Qué hacemos con lo que devuelve la función?", [["Nada: podemos llamarla sin guardar el resultado.", py("intercambia(lis, 0, p)")]], "Aquí solo interesa que cambie la lista."],
    ["¿Y si la mínima ya está la primera?", [["Intercambiamos la posición 0 consigo misma, y no cambia nada.", py("intercambia(lis, 0, 0)")]], "No hace falta un if."],
    ["¿Por qué no buscamos las dos posiciones al principio?", [["Al mover la mínima podemos cambiar de sitio la máxima.", py("[13, 7, 9]")], ["Con esa lista, tras el primer cambio encontramos el 13 en la posición 1.", py("[7, 13, 9]")]], "Se busca la máxima después del primer cambio."],
    ["¿No queda ordenada?", [["No: solo colocamos los extremos.", py("[7, 11, 12, 10, 8, 9, 13]")]], "El enunciado pide justo eso, sin ordenar."],
  ]),
  ejercicio(10, "truncar", [
    ["¿Por qué contamos si solo hay que cambiar?", [["Leemos bien el enunciado: cambiamos la lista y devolvemos cuántos cambios."]], "Son dos encargos en una misma función."],
    ["¿No sirve for x in lis?", [["Con x solo tenemos una copia del valor.", py("x = n")], ["Para cambiar la casilla necesitamos la posición.", py("lis[i] = n")]], "Si se modifica la lista, se recorre por posiciones."],
    ["¿Y si el valor es igual a n?", [["No lo cambiamos, porque no es mayor.", da("3 > 3", "False")]], "Con >= contaría cambios que no son."],
    ["¿Está mal devolver la lista?", [["Sí: en el programa esperamos un número.", py("cambios = truncar_n(lis, 3)")]], "Lo que se devuelve es lo que dice el enunciado."],
    ["¿Cómo usamos la función?", [["Guardamos lo devuelto y después miramos la lista.", codigo("k = truncar_n(lis, 3)", "print(k, lis)")]], "Escribe 2 [3, 3, 3, 2]."],
  ]),
  ejercicio(11, "combinatorio", [
    ["¿Qué da fact(0)?", [["El range queda vacío y no multiplicamos nada.", da("range(2, 1)", "nada")], ["Devolvemos el valor inicial.", r`0! = 1`]], "Sale bien sin tratarlo aparte."],
    ["¿Por qué se lee antes del while?", [["Necesitamos n y m para poder comprobar la condición."]], "Es el mismo esquema del bucle con centinela."],
    ["¿Cómo se niega la condición?", [["Separamos la doble desigualdad.", py("n >= m and m >= 0")], ["Aplicamos De Morgan y damos la vuelta a cada relación.", py("n < m or m < 0")]], "El and pasa a or."],
    ["¿Hacen falta los paréntesis de abajo?", [["Sí: sin ellos dividiríamos entre uno y multiplicaríamos por el otro.", r`\tfrac{120}{6} \cdot 2 = 40`]], "Todo el denominador va entre paréntesis."],
    ["¿De dónde sale 6 · 2?", [["Calculamos los dos factoriales de abajo.", r`(5 - 2)! = 6, \quad 2! = 2`]], "120 entre 12 es 10."],
  ]),
  ejercicio(12, "contar-letra", [
    ["¿Por qué no se convierte?", [["Trabajamos con texto, y input ya devuelve texto.", da("input()", '"Manolo"')]], "int o float solo si el dato es un número."],
    ["¿También vale con len?", [["Sí: comprobamos si la longitud es 0.", py("len(cadena) == 0 or len(car) == 0")]], "Son dos formas de preguntar lo mismo."],
    ["¿Podemos usar count?", [["Aquí podemos, porque el enunciado no lo prohíbe.", da('"Manolo".count("o")', "2")], ["Aun así, con el bucle demostramos que sabemos hacerlo."]], "Si dice «sin usar count», solo vale el bucle."],
    ["¿Cuenta la M mayúscula como m?", [["No: comparamos caracteres exactos.", da('"M" == "m"', "False")]], "Si diera igual, se usaría lower antes."],
  ]),
  ejercicio(13, "quitar-vocales", [
    ["¿Por qué no cambiamos la letra en su sitio?", [["No podemos asignar a una posición de una cadena.", da('cadena[0] = "_"', "error")]], "Las cadenas se leen, pero no se cambian."],
    ["¿Qué hace in con una cadena?", [["Preguntamos si la letra está dentro de la otra.", da('"e" in "aeiou"', "True")]], "Ahorra cinco comparaciones con or."],
    ["¿Se devuelve o se escribe?", [["El enunciado dice «devuelva»: usamos return.", py("return nueva")]], "El print irá en el programa."],
    ["¿Se guarda la cadena vacía?", [["No: al leerla, la condición es falsa y salimos.", da('"" != ""', "False")]], "El centinela no entra en la lista."],
    ["¿Podemos hacerlo en dos líneas?", [["Sí: guardamos el resultado y luego lo añadimos.", codigo("nueva = quitar_vocales(frase)", "frases.append(nueva)")]], "Es lo mismo, con un nombre por medio."],
    ["¿Por qué sale con corchetes?", [["Escribimos la lista entera, tal como la muestra Python.", py('["_st_ _s"]')]], "Es lo que pide el enunciado."],
  ]),
  ejercicio(14, "hexadecimal", [
    ["¿Por qué un número lo leemos como texto?", [["Porque tiene letras, y queremos mirar carácter a carácter.", da('"12FA2F"[2]', '"F"')]], "No se hacen cuentas con él."],
    ["¿Por qué no ponemos correcto = True en un else?", [["Porque con un carácter bueno posterior borraríamos el fallo.", r`\text{G} \to \text{False}, \quad 1 \to \text{True}`]], "Una vez que falla, ya no hay vuelta atrás."],
    ["¿Hace falta escribir == True?", [["No: ya tenemos una variable verdadera o falsa.", py("if correcto:")]], "Así se lee mejor."],
    ["¿Dónde va el else?", [["Lo ponemos a la altura del if correcto, no del if de dentro.", codigo("if correcto:", "    n = 0", "else:")]], "La sangría dice de quién es cada else."],
    ["¿Podemos parar al primer fallo?", [["Sí: con break salimos del for.", codigo("if x not in validos:", "    correcto = False", "    break")]], "Ahorra vueltas, pero no es obligatorio."],
  ]),
  ejercicio(15, "medias-filas", [
    ["¿Por qué la lista empieza vacía?", [["Vamos a añadir una media por fila.", `${py("[]")} \\to ${py("[4.5]")} \\to ${py("[4.5, 5.5]")}`]], "append necesita una lista ya creada."],
    ["¿Y si suma = 0 va fuera?", [["Sumaríamos también las filas anteriores.", r`\tfrac{9 + 11}{2} = 10`]], "La segunda media saldría mal."],
    ["¿Podemos usar sum?", [["Si no lo prohíben, podemos.", da("sum([4, 5])", "9")]], "sum(fila) sustituye al bucle de dentro."],
    ["¿A qué altura va el append?", [["Lo hacemos una vez por fila: dentro del primer for y fuera del segundo."], ["Así añadimos tantas medias como filas."]], "Si se sangra de más, añade una por número."],
    ["¿No la escribimos?", [["Devolvemos la lista, porque lo dice el enunciado.", py("return medias")]], "Escribirla es cosa del programa."],
    ["¿Cambia algo round?", [["Aquí no, porque ya tenemos un solo decimal.", da("round(4.5, 2)", "4.5")], ["Con otras medias sí lo notamos.", da("round(3.33333, 2)", "3.33")]], "Dos decimales como mucho."],
  ]),
  ejercicio(16, "invertir-filas", [
    ["¿Por qué guardamos len(m)?", [["Lo usamos varias veces, y así escribimos menos.", py("n = len(m)")]], "También se puede poner len(m) en cada sitio."],
    ["¿De dónde sale n - 1 - i?", [["Partimos de la última posición y retrocedemos i.", r`n = 5:\quad 4,\ 3,\ 2,\ 1,\ 0`]], "La pareja de i está a la misma distancia del final."],
    ["¿Qué pasa si vamos hasta el final?", [["En la segunda mitad volveríamos a cambiar las mismas parejas.", r`0 \to 2, \quad 2 \to 0`]], "La matriz quedaría como al principio."],
    ["¿Hace falta cambiar número a número?", [["No: cada fila es una lista, y la movemos entera.", da("m[0]", "[1, 2]")]], "Con un solo bucle basta."],
    ["¿Y si el número de filas es impar?", [["Con la división entera nos quedamos con las parejas.", da("3 // 2", "1")]], "La del centro no tiene pareja y se queda en su sitio."],
  ]),
  ejercicio(17, "truncar-matriz", [
    ["¿Hay que pedir la matriz por teclado?", [["No: la dan escrita, así que la copiamos en el programa."], ["Solo leemos el nivel.", py("n = int(input())")]], "Se lee lo que diga el enunciado."],
    ["¿Cómo cambia la matriz si solo pasamos la fila?", [["Pasamos la misma lista que está dentro de la matriz, y la función la cambia.", da("truncar_n(mat[1], 3)", "1")]], "No hay que volver a guardarla."],
    ["¿Por qué len(mat[0])?", [["Contamos las columnas en una fila cualquiera.", r`3 \cdot 4 = 12`]], "Todas las filas tienen las mismas."],
    ["¿Para qué el print() vacío?", [["Con él saltamos de línea al terminar cada fila.", codigo("1 2 3 2", "2 3 3 3")]], "Sin él saldría todo seguido."],
    ["¿Por qué sale 25.0?", [["Dividimos con /, que da float.", da("300 / 12", "25.0")]], "Coincide con el ejemplo del enunciado."],
  ]),
  ejercicio(18, "medias-aprobadas", [
    ["¿Hace falta poner \"r\"?", [["Podemos ponerlo, pero sin nada ya se abre para leer.", py('open("notas.txt", "r")')]], "Las dos formas son correctas."],
    ["¿Qué hay en p?", [["Cortamos una línea de ejemplo.", da('"6,8,7\\n".split(",")', '["6", "8", "7\\n"]')]], "Tres textos, en las posiciones 0, 1 y 2."],
    ["¿Molesta el salto de línea?", [["No: al convertir con float nos lo saltamos.", da('float("7\\n")', "7.0")]], "No hay que quitarlo antes."],
    ["¿El 5 aprueba?", [["Sí, así que ponemos mayor o igual.", da("5.0 >= 5", "True")]], "Con > se quedaría fuera."],
    ["¿Qué pasa si se olvida cerrar?", [["Leyendo no solemos notar nada; escribiendo podemos perder datos."]], "Se cierra siempre, con paréntesis."],
  ]),
  ejercicio(19, "buscar-palabra", [
    ["¿El nombre va entre comillas?", [["No: usamos el parámetro, que ya guarda el texto.", py("open(nombre)")], ["Con comillas buscaríamos un fichero que se llame así.", py('open("nombre")')]], "Con el parámetro vale para cualquier fichero."],
    ["¿Podemos mirar si la palabra está en la línea?", [["Contaríamos como mucho una por línea, y también trozos.", da('"sol" in "solo"', "True")]], "Por eso se corta en palabras."],
    ["¿Y si va pegada a una coma?", [["No coincide, porque comparamos el trozo entero.", da('"sol," == "sol"', "False")]], "El enunciado dice que solo hay espacios."],
    ["¿Por qué no al revés?", [["Con return salimos de la función, y no llegaríamos a cerrar.", codigo("f.close()", "return n")]], "Lo que va detrás de return no se ejecuta."],
    ["¿Se puede escribir sin guardar el resultado?", [["Sí: escribimos directamente lo que devuelve.", py("print(cuenta(nombre, palabra))")]], "Si se usa más veces, mejor guardarlo."],
  ]),
  ejercicio(20, "guardar-precios", [
    ["¿No falta una variable?", [["No es obligatoria: devolvemos el resultado de la cuenta.", da("precio_con_iva(4)", "4.16")]], "Con total = … también está bien."],
    ["¿Cuándo usamos \"a\"?", [["Cuando queremos conservar lo que ya había en el fichero.", py('open("listado.txt", "a")')]], "Con \"w\" se empieza de cero."],
    ["¿Por qué no for x in nombres?", [["Necesitamos también el precio de ese medicamento.", py("nombres[i], precios[i]")]], "La posición une las dos listas."],
    ["¿Por qué falla sin str?", [["No podemos unir un número y un texto.", da('4.16 + "\\n"', "error")]], "write solo admite cadenas."],
    ["¿Dónde va el close?", [["Fuera del for: si lo sangramos, cerraríamos tras la primera línea."]], "La segunda escritura daría error."],
    ["¿No son 4 céntimos?", [["Calculamos el 4 % de 4 €.", r`0{,}04 \cdot 4 = 0{,}16`]], "Son 16 céntimos más."],
  ]),
  ejercicio(21, "rango-porcentaje", [
    ["¿Cómo elegimos los nombres?", [["Ponemos nombres que digan lo que guardan.", py("datos, fila, nombre")]], "El enunciado deja elegirlos si no los fija."],
    ["¿Por qué convertimos dentro de la fila?", [["Cambiamos cada texto por su número, en la misma posición.", `${py('["3", "8"]')} \\to ${py("[3, 8]")}`]], "int no admite una lista entera."],
    ["¿Qué devuelve con un fichero vacío?", [["No damos ninguna vuelta y devolvemos la lista vacía.", py("[]")]], "Después, el porcentaje daría error: no se puede dividir entre 0."],
    ["¿Se puede escribir inf <= x <= sup?", [["Sí: en Python podemos escribir la doble desigualdad.", da("3 <= 8 <= 8", "True")]], "Equivale a las dos condiciones con and."],
    ["¿Por qué un input dentro de lee?", [["Pasamos directamente lo que se teclea.", codigo('nombre = input("Fichero: ")', "datos = lee(nombre)")]], "En dos líneas hace lo mismo."],
    ["¿No vale len(datos)?", [["No: con eso contamos filas, no números.", da("len([[3, 8], [5, 1, 9]])", "2")]], "Aquí hay 2 filas y 5 datos."],
    ["¿Cómo añadimos el signo %?", [["Escribimos un texto detrás del número.", py('print(100 * n / total, "%")')]], "Es solo presentación."],
    ["¿El 8 cuenta?", [["Sí: incluimos los dos límites.", da("8 <= 8", "True")]], "Por eso se compara con <= y >=."],
  ]),
  ejercicio(22, "palindromos", [
    ["¿Qué hace strip?", [["Quitamos los espacios y el salto de línea de los extremos.", da('"La ruta natural.\\n".strip()', '"La ruta natural."')]], "Sin él, al escribir saldrían líneas en blanco."],
    ["¿Por qué no usamos \"a\" <= c <= \"z\"?", [["Sirve, pero dejamos fuera la ñ.", da('"ñ" <= "z"', "False")]], "Con la cadena de letras se incluye."],
    ["¿Hay una forma más corta?", [["Sí: recorremos la cadena con paso -1.", da('"sol"[::-1]', '"los"')]], "Es correcta, pero conviene saber hacer el bucle."],
    ["¿Limpiamos antes de guardar?", [["No: conservamos la frase original para escribirla.", py("s = limpia(frase)")]], "La limpia solo sirve para comparar."],
    ["¿Por qué no comparamos frase con invierte(frase)?", [["Nos fallaría por las mayúsculas, los espacios y el punto.", r`\text{Amigo no gima.} \ne \text{.amig on ogimA}`]], "Primero se limpia y después se invierte."],
    ["¿De dónde sale el total?", [["Contamos las frases de la lista.", py("len(frases)")]], "No hace falta otro contador."],
    ["¿Se quitan también los espacios?", [["Sí: solo dejamos pasar lo que está en la cadena de letras.", da('" " in letras', "False")]], "Quedan solo las letras, todas seguidas."],
  ]),
];

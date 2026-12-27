import { py } from "@/components/lesson/notebook/uni-inf/tema1";
import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

/**
 * illi university; Fundamentos de Informática: dudas de alumno de cada ejercicio del cuaderno `inf1-ejercicios` (Tema 1,
 * Información y lógica; `ejercicios/uni-inf/LogicaEjercicios.tsx`). Una duda por paso, en orden: la primera va al
 * paso 1. Cómo se escriben: `docs/tutor-dudas.md`.
 */

const r = String.raw;
const COURSE = "Ingeniería; Fundamentos de Informática";

/** [pregunta, pasos de la explicación (frase y cuenta), conclusión] */
type D = [string, [string, string?][], string];

const ejercicio = (index: number, slug: string, dudas: D[]): ExerciseDoubts => ({
  id: `uinf1-${slug}`,
  setId: "inf1-ejercicios",
  index,
  course: COURSE,
  sections: dudas.map(([question, pasos, result], k) => {
    const doubt: Doubt = {
      id: `uinf1-${slug}-${k + 1}`,
      question,
      steps: pasos.map(([say, tex]): DoubtStep => ({ say, ...(tex ? { tex } : {}) })),
      result: { say: result },
    };
    return { at: k + 1, doubts: [doubt] };
  }),
});

export const DUDAS_UNI_INF1: ExerciseDoubts[] = [
  ejercicio(0, "ida-vuelta", [
    ["¿Hasta cuándo seguimos dividiendo?", [["Llegamos al cociente 1 y todavía dividimos una vez más.", r`1 = 2 \cdot 0 + 1`], ["Paramos ahí, porque el cociente ya es 0."]], "Ese último 1 es siempre la primera cifra."],
    ["¿Por qué se leen al revés?", [["Vemos que el primer resto solo dice si 28 es par.", r`28 = 2 \cdot 14 + 0`], ["Colocamos ese resto en las unidades, a la derecha del todo."]], "El primer resto es el último bit."],
    ["¿Qué hacemos con los ceros?", [["Multiplicamos cada bit por su peso; los ceros no aportan nada.", r`0 \cdot 16 = 0`], ["Contamos su posición igualmente, para no equivocar el peso de los demás."]], "No suman, pero ocupan su sitio."],
  ]),
  ejercicio(1, "beca", [
    ["¿Cómo sacamos el resto sin decimales?", [["Hacemos la división entera: 16 cabe 3052 veces.", r`16 \cdot 3052 = 48832`], ["Restamos para hallar lo que sobra.", r`48842 - 48832 = 10`]], "Con calculadora: parte entera, multiplicar por 16 y restar."],
    ["¿Por qué 12 es la C?", [["Contamos desde el 10, que es la A.", r`10 \to \text{A},\ 11 \to \text{B},\ 12 \to \text{C}`], ["Seguimos igual hasta el 15, que es la F."]], "Las seis letras cubren del 10 al 15."],
    ["¿Podríamos pasar antes por binario?", [["Podemos escribir 48842 en binario, pero harían falta 16 divisiones."], ["Con base 16 terminamos en cuatro.", r`2^{16} = 16^4`]], "Las dos formas valen; esta es más corta."],
    ["¿Por qué el resultado se lee BECA y no ACEB?", [["Recordamos que el primer resto es la cifra de las unidades: la A va al final."], ["Leemos del último resto al primero.", r`\text{B, E, C, A}`]], "Se lee hacia arriba, como en binario."],
  ]),
  ejercicio(2, "98-hexa", [
    ["¿Cómo encontramos los pesos que suman 98?", [["Tomamos el mayor que cabe y lo restamos.", r`98 - 64 = 34`], ["Repetimos con lo que queda.", r`34 - 32 = 2`]], "Quedan 64, 32 y 2. Dividir entre 2 da lo mismo."],
    ["¿Por qué añadimos el 0 a la izquierda?", [["Contamos siete bits, y hacen falta grupos de cuatro."], ["Añadimos el 0 donde no cambia el valor.", r`0110 = 110`]], "A la izquierda, un 0 no suma nada."],
    ["¿No es 6 + 2 = 8?", [["Colocamos las cifras una junto a otra; no las sumamos.", r`62_{16}`], ["Comprobamos el valor con los pesos.", r`6 \cdot 16 + 2 = 98`]], "62 en base 16 vale 98 en decimal."],
  ]),
  ejercicio(3, "3afe4", [
    ["¿Qué pasa si escribimos el 3 como 11?", [["Podemos hacerlo solo porque es la primera cifra.", r`0011 \to 11`], ["En cambio, dejamos el 4 final con sus cuatro bits.", r`0100`]], "Los ceros de los grupos interiores no se pueden quitar."],
    ["¿De dónde sale 65536?", [["Contamos las posiciones desde la derecha, empezando en 0: el 3 está en la 4."], ["Elevamos la base a esa posición.", r`16^4 = 65536`]], "Los pesos son 1, 16, 256, 4096 y 65536."],
    ["¿Podemos comprobarlo con el binario?", [["Miramos la última cifra: 4 en binario acaba en 00."], ["Dividimos el resultado entre 4 y vemos que es exacto.", r`241636 = 4 \cdot 60409`]], "No es una prueba completa, pero detecta muchos errores."],
  ]),
  ejercicio(4, "menos-50", [
    ["¿Por qué hay que poner los dos ceros delante?", [["Usamos los 8 bits que pide el enunciado.", r`110010 \to 00110010`], ["Al invertir, esos ceros los convertimos en unos."]], "Sin ellos faltarían los unos que hacen negativo al número."],
    ["¿No es ya −50 al invertir?", [["Leemos 11001101 con el primer peso negativo.", r`-128 + 64 + 8 + 4 + 1 = -51`], ["Vemos que falta uno para llegar a −50."]], "Por eso se suma 1 al final."],
    ["¿Cómo lo comprobamos?", [["Sumamos los pesos, con el primero negativo.", r`-128 + 64 + 8 + 4 + 2`], ["Obtenemos el número de partida.", r`-50`]], "Es la comprobación más rápida en el examen."],
  ]),
  ejercicio(5, "f-menos-c", [
    ["¿Por qué 8 bits si F cabe en 4?", [["Leemos el enunciado: 1 byte son 8 bits.", r`1111 \to 00001111`], ["Con 4 bits y signo, leeríamos 1111 como un negativo."]], "El tamaño lo fija el enunciado, no el número."],
    ["¿Por qué no restamos directamente?", [["Buscamos lo que hace el ordenador: aprovechar el circuito de sumar."], ["Escribimos la resta como suma.", r`15 - 12 = 15 + (-12)`]], "La pregunta pide justo ese proceso."],
    ["¿Se invierten los dos números?", [["Cambiamos de signo solo el que resta, la C."], ["Dejamos la F como está.", r`00001111`]], "Solo el sustraendo se pasa a complemento a 2."],
    ["¿Está mal que sobre un bit?", [["Contamos los bits del resultado: salen nueve.", r`1\,00000011`], ["Guardamos los ocho de la derecha, que son los que caben."]], "Es normal al sumar un positivo y un negativo con resultado positivo."],
  ]),
  ejercicio(6, "entero-falta", [
    ["¿Por qué vale 32?", [["Contamos cinco ceros detrás del 1."], ["Elevamos 2 a esa posición.", r`2^5 = 32`]], "Un 1 seguido de ceros es una potencia de 2."],
    ["¿Podríamos hacerlo todo en binario?", [["Escribimos 12 en binario.", r`12 = 1100_2`], ["Restamos en binario y llegamos a lo mismo.", r`100000 - 1100 = 10100`]], "En decimal hay menos ocasiones de equivocarse."],
    ["¿Hay que completar con ceros?", [["Miramos el enunciado: no fija un número de bits."], ["Dejamos el número sin ceros delante.", r`10100_2`]], "Solo se completan si lo piden."],
  ]),
  ejercicio(7, "mismos-bits", [
    ["¿Cómo pueden ser los mismos bits?", [["Pasamos el 8 y el 2 a cuatro bits cada uno.", r`8 = 1000,\ 2 = 0010`], ["Usamos los mismos en los dos casos; solo cambia cómo se leen."]], "Los bits no llevan escrito si tienen signo."],
    ["¿Por qué este no es negativo si empieza por 1?", [["Leemos el enunciado: es sin signo."], ["Sumamos también el primer peso.", r`+128`]], "El primer bit solo resta en complemento a 2."],
    ["¿Se puede hallar invirtiendo y sumando 1?", [["Invertimos los bits y sumamos 1.", r`10000010 \to 01111101 \to 01111110`], ["Leemos el positivo que sale.", r`64 + 32 + 16 + 8 + 4 + 2 = 126`]], "Por tanto, el número era −126."],
    ["¿Y si sumamos directamente los bits?", [["Sumamos en binario los dos números.", r`10000010 + 10000010 = 1\,00000100`], ["Descartamos el noveno bit y queda lo mismo.", r`00000100 = 4`]], "Los dos caminos coinciden: 04."],
  ]),
  ejercicio(8, "evaluar", [
    ["¿Por qué no empezamos por la izquierda?", [["Recordamos el orden fijo: not, and, or."], ["Lo comparamos con 2 + 3·4: tampoco empezamos por la suma."]], "El orden lo da el operador, no la posición."],
    ["¿No habría que hacer antes p or q?", [["Miramos la q: está entre un or y un and."], ["Aplicamos primero el and, que tiene prioridad.", py("p or (q and not r)")]], "Para hacer antes el or harían falta paréntesis."],
    ["¿Cambiaría el resultado con paréntesis?", [["Evaluamos la otra condición.", py("(p or q) and not r")], ["Obtenemos V and F, que también es F."]], "Aquí coincide, pero con p y r verdaderas ya no."],
  ]),
  ejercicio(9, "equivalentes", [
    ["¿Por qué solo hay una V?", [["Pedimos dos cosas a la vez: p verdadera y q falsa."], ["Eso lo encontramos solo en la segunda fila.", r`\text{VF}`]], "Un and de dos proposiciones distintas acierta en una sola fila."],
    ["¿Hay que escribir antes la columna de not p?", [["Podemos calcularla aparte para no equivocarnos.", `${py("not p")} \\to \\text{F F V V}`], ["Después la combinamos con q fila a fila."]], "En el examen, una columna por operación da puntos aunque falle otra."],
    ["¿Qué significa F1?", [["Miramos las filas con V: la segunda y la tercera."], ["Vemos que en ellas p y q son distintas."]], "F1 es «una u otra, pero no las dos»."],
    ["¿En qué fila es falso p or q?", [["Buscamos la fila con las dos falsas.", r`\text{FF}`], ["En las demás encontramos al menos una verdadera."]], "Un or solo falla cuando fallan los dos."],
    ["¿No es lo mismo que not (p and q)?", [["Aplicamos De Morgan.", py("not (p and q) = not p or not q")], ["Comprobamos que las dos son falsas solo en la fila VV."]], "Sí, es la misma columna: F V V V."],
    ["¿Se puede demostrar sin tabla?", [["Aplicamos la distributiva a F2: salen cuatro términos."], ["Borramos los que son p and not p y q and not q, siempre falsos."]], "Queda F1. En el examen valen los dos caminos."],
  ]),
  ejercicio(10, "entre-5-10", [
    ["¿Lleva el igual?", [["Leemos «entre −5 y 10»: el enunciado no aclara si entran los extremos."], ["Elegimos incluirlos y lo mantenemos al negar."]], "Sin el igual también vale, siempre que la negación sea coherente."],
    ["¿Por qué aparece un or?", [["Pensamos en un número de fuera, por ejemplo 12.", `${py("12 >= -5")} \\to \\text{V},\\ ${py("12 <= 10")} \\to \\text{F}`], ["Vemos que falla solo una de las dos partes, y ya está fuera."]], "Para estar fuera basta con que falle una."],
    ["¿Por qué ahora va sin igual?", [["Probamos con el extremo, x = 10: está dentro."], ["Exigimos entonces que la negación sea falsa en 10.", `${py("10 > 10")} \\to \\text{F}`]], "Si la condición lleva el igual, su negación no."],
  ]),
  ejercicio(11, "par-menor-20", [
    ["¿Qué hace el signo %?", [["Calculamos el resto de una división entera.", r`13 \% 2 = 1,\ 14 \% 2 = 0`], ["Vemos que solo los pares dan 0."]], "No tiene nada que ver con un porcentaje."],
    ["¿Podríamos dejarlo así?", [["Leemos el enunciado: pide que no queden negaciones."], ["Seguimos un paso más con las relaciones complementarias."]], "Es correcto, pero no está terminado."],
    ["¿Podemos poner x % 2 == 1?", [["Dividimos entre 2: el resto solo puede ser 0 o 1."], ["Deducimos que ser distinto de 0 es ser 1."]], "Sí, para enteros vale igual que != 0."],
    ["¿Hay otra forma de saberlo?", [["Evaluamos la condición original con 12: es par y menor que 20."], ["Como es verdadera, sabemos que su negación es falsa."]], "La negación siempre da lo contrario."],
  ]),
  ejercicio(12, "impar-o-par", [
    ["¿Hacen falta los paréntesis?", [["Recordamos que el and va antes que el or, así que Python no los necesita."], ["Los ponemos para ver qué hay que negar."]], "No son obligatorios, pero evitan errores en el paso siguiente."],
    ["¿Por qué el primer trozo ya no tiene not?", [["Negamos la primera parte.", py("not (x % 2 != 0)")], ["Cambiamos != por ==."]], "Se han dado dos pasos a la vez, que también está bien."],
    ["¿Por qué hay que mantener el paréntesis?", [["Quitamos el paréntesis para probar: el and se evaluaría antes que el or."], ["Obtendríamos otra condición, que acepta el 7."]], "Los paréntesis se quedan donde estaban."],
    ["¿Qué ley usamos para simplificar?", [["Aplicamos la distributiva: salen dos casos."], ["Borramos el primero, par e impar a la vez, que es siempre falso.", py("x % 2 == 0 and x % 2 != 0")]], "Distributiva y complementarios."],
    ["¿Qué números cumplen la negación?", [["Buscamos los pares menores que 10: 8, 6, 4…"], ["Comprobamos que ninguno es impar ni par mayor o igual que 10."]], "Son justo los que no cumplen la condición original."],
  ]),
  ejercicio(13, "ni-ni-contrario", [
    ["¿Por qué «ni… ni…» es un and?", [["Leemos la frase completa: x no es negativo y, además, y no es negativo."], ["Exigimos las dos cosas a la vez."]], "«Ni A ni B» es «no A y no B»."],
    ["¿A qué afecta «sino lo contrario»?", [["Lo aplicamos a la frase entera, no solo a la última parte."], ["Ponemos un paréntesis que lo abarque todo y un not delante."]], "Se niega la frase completa."],
    ["¿Qué pasa con los dos not juntos?", [["Negamos algo que ya estaba negado.", py("not not p = p")], ["Volvemos a la condición de partida."]], "Dos negaciones seguidas se anulan."],
    ["¿Cómo se lee el resultado?", [["Leemos: x es negativo o y es negativo."], ["Lo contrario de «ninguno» lo expresamos con «alguno»."]], "Al menos uno de los dos es menor que cero."],
  ]),
  ejercicio(14, "intervalo-zt", [
    ["¿Podemos escribir x <= u <= y?", [["En Python lo podemos escribir así y significa lo mismo."], ["Preferimos la forma larga porque deja ver el and que hay que negar."]], "Las dos son correctas en el primer apartado."],
    ["¿Por qué agrupamos los dos primeros?", [["Seguimos el enunciado: el intervalo es una idea y z < t es otra."], ["Con tres and seguidos podemos agrupar como queramos."]], "También se puede aplicar De Morgan a los tres de una vez."],
    ["¿Hacen falta paréntesis entre los tres?", [["Vemos que solo queda or: no se mezcla con and."], ["Podemos quitar los que sobran."]], "Con una sola conectiva, el orden no importa."],
    ["¿Cómo sabemos que no falta nada?", [["Contamos: tres relaciones y dos conectivas, igual que al principio."], ["Comprobamos que todas han cambiado."]], "Al negar cambia todo salvo las variables."],
  ]),
  ejercicio(15, "mismo-signo", [
    ["¿Vale x*y >= 0?", [["Probamos con x = 0 e y = −3: el producto es 0.", r`0 \cdot (-3) = 0`], ["Vemos que la da por buena, aunque el 0 cuenta como positivo."]], "Falla con los ceros; por casos no hay duda."],
    ["¿Por qué no se cambian ya las relaciones?", [["Avanzamos de fuera adentro, una ley en cada línea."], ["Así dejamos a la vista qué se ha aplicado."]], "El enunciado pide usar las leyes, y conviene que se vean."],
    ["¿Es lo mismo que separar los casos de distinto signo?", [["Escribimos los dos casos.", py("(x < 0 and y >= 0) or (x >= 0 and y < 0)")], ["Aplicamos la distributiva y llegamos a la misma tabla de verdad."]], "Sí, son equivalentes."],
  ]),
  ejercicio(16, "solo-uno-10", [
    ["¿Por qué >= y no >?", [["Negamos «x es menor que cero».", py("not (x < 0)")], ["Incluimos el 0, que no es menor que cero."]], "Lo contrario de < es >=."],
    ["¿No basta con x < 10 or y < 10?", [["Probamos con x = 3 e y = 5: esa condición sería verdadera."], ["Vemos que son dos las menores que 10, no una."]], "«Solo una» obliga a decir también cómo es la otra."],
    ["¿Se pueden quitar los paréntesis de fuera?", [["Miramos el segundo bloque: tiene un or."], ["Mantenemos su paréntesis, porque el and se evaluaría antes."]], "Los del primer bloque sobran; los del segundo, no."],
    ["¿Cómo negamos tanto sin perdernos?", [["Copiamos primero el esqueleto de paréntesis."], ["Cambiamos después, de izquierda a derecha, conectivas y relaciones."]], "Es De Morgan aplicado varias veces de una pasada."],
  ]),
  ejercicio(17, "ni-par-ni-impar", [
    ["¿Y sin el «sino todo lo contrario»?", [["Quitamos el not de fuera.", py("x % 2 != 0 and x % 2 == 0")], ["Pedimos entonces que x sea impar y par a la vez."]], "Sería una contradicción: siempre falsa."],
    ["¿Cómo se llama esta ley?", [["Negamos un and: aplicamos la ley de De Morgan."], ["La citamos en la línea, porque el enunciado lo pide.", py("not (p and q) = not p or not q")]], "De Morgan."],
    ["¿Qué ley se usa aquí?", [["Tenemos dos not seguidos delante de cada parte."], ["Aplicamos la doble negación.", py("not not p = p")]], "La ley de la doble negación."],
    ["¿Por qué la primera también es tautología?", [["Pasamos de una a otra solo con leyes lógicas, que no cambian el valor."], ["Por eso obtenemos la misma columna en la tabla."]], "Dos fórmulas equivalentes son siempre del mismo tipo."],
  ]),
];

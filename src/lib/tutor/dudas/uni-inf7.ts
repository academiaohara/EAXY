import { renglones } from "@/components/lesson/notebook/uni-inf/tema7";
import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

/**
 * illi university; Fundamentos de Informática: dudas de alumno de cada ejercicio del cuaderno `inf7-ejercicios` (Tema 7,
 * hoja de cálculo; `ejercicios/uni-inf/HojaCalculoEjercicios.tsx`). Una duda por paso, en orden: la primera va al paso 1.
 * Cómo se escriben: `docs/tutor-dudas.md`.
 */

const COURSE = "Ingeniería; Fundamentos de Informática";

/** [pregunta, pasos de la explicación (frase y cuenta), conclusión] */
type D = [string, [string, string?][], string];

const ejercicio = (index: number, slug: string, dudas: D[]): ExerciseDoubts => ({
  id: `uinf7-${slug}`,
  setId: "inf7-ejercicios",
  index,
  course: COURSE,
  sections: dudas.map(([question, pasos, result], k) => {
    const doubt: Doubt = {
      id: `uinf7-${slug}-${k + 1}`,
      question,
      steps: pasos.map(([say, tex]): DoubtStep => ({ say, ...(tex ? { tex } : {}) })),
      result: { say: result },
    };
    return { at: k + 1, doubts: [doubt] };
  }),
});

export const DUDAS_UNI_INF7: ExerciseDoubts[] = [
  ejercicio(0, "copiar", [
    ["¿Por qué no cambian las letras?", [["Miramos cuánto nos movemos: de D2 a D3.", renglones("columnas: 0", "filas: 1")], ["Solo sumamos a los números.", renglones("B2: B3", "C2: C3")]], "Porque seguimos en la misma columna."],
    ["¿Hay que copiar fila a fila hasta la 6?", [["Contamos el salto de una vez.", renglones("6 - 2 = 4")], ["Sumamos 4 a cada número.", renglones("B2: B6", "C2: C6")]], "No: da igual copiar de golpe o poco a poco."],
    ["¿Tiene sentido multiplicar C2 por D2?", [["Vemos lo que hay en esas celdas.", renglones("C2: unidades", "D2: el importe ya calculado")], ["Al copiar movemos referencias, sin mirar qué significan.", renglones("=C2*D2")]], "No lo tiene: la hoja mueve las celdas, y pensar nos toca a nosotros."],
  ]),
  ejercicio(1, "comision", [
    ["¿Por qué sale 0 y no un error?", [["En una cuenta tratamos una celda vacía como un cero.", renglones("B7: vacía, vale 0")], ["Multiplicamos por cero.", renglones("3500*0 = 0")]], "Porque la multiplicación sí se puede hacer."],
    ["¿Basta con B$6?", [["Al copiar hacia abajo solo cambiamos de fila.", renglones("=B2*B$6")], ["Como la letra no se mueve, nos da lo mismo fijarla o no.", renglones("=B3*B$6")]], "Sí, para copiar hacia abajo las dos valen."],
    ["¿Por qué no escribir 0,05 en la fórmula?", [["Funcionaría, pero si sube al 6 % tendríamos que cambiar todas las fórmulas.", renglones("=B2*0,05")], ["Con la celda cambiamos un solo dato.", renglones("B6: 0,06")]], "Porque un dato que puede cambiar va en su celda."],
  ]),
  ejercicio(2, "tabla-mixta", [
    ["¿Por qué se empieza sin dólares?", [["Primero comprobamos que la cuenta es la correcta.", renglones("=A2*B1", "2*10 = 20")], ["Luego pensamos en las copias, una dirección cada vez.", renglones("abajo; derecha")]], "Para no mezclar dos problemas."],
    ["¿Y si pongo $B$1?", [["Al ir a la columna C seguiríamos usando la primera tarifa.", renglones("C2: =A2*$B$1")], ["Necesitamos que la letra pase de B a C.", renglones("C2: =A2*C$1")]], "La segunda columna saldría igual que la primera."],
    ["¿Cómo sé dónde va cada dólar?", [["Nos preguntamos qué comparten todas las horas: la columna.", renglones("A2; A3; A4: fijamos la A")], ["Buscamos también qué comparten las tarifas: la fila.", renglones("B1; C1: fijamos el 1")]], "Se fija lo que no cambia de un dato a otro."],
    ["¿Por qué miramos la última y no otra?", [["Ahí hemos bajado y también hemos ido a la derecha.", renglones("de B2 a C4: 2 filas y 1 columna")], ["Si algo está mal fijado, lo vemos en ella.", renglones("C4: =$A4*C$1")]], "Porque en ella se notan los dos tipos de fallo."],
  ]),
  ejercicio(3, "total-cit", [
    ["¿No se puede escribir B56:B72?", [["Con los dos puntos sumaríamos todo lo que hay en medio.", renglones("B56, B57, ..., B72")], ["Ahí están los grados, que ya hemos contado en los subtotales.", renglones("B57: incluido en B56")]], "No: contaría a muchos alumnos dos veces."],
    ["¿Qué son cifras decimales significativas?", [["Son los decimales que nos dicen algo.", renglones("58,06 %: sí", "350,00 alumnos: no")]], "En un número de personas no hay decimales que mostrar."],
    ["¿Hace falta fijar B8?", [["Esta fórmula no la copiamos a ningún sitio.", renglones("M10: =M9/B8")], ["No la copiamos, así que no se mueve ninguna referencia.", renglones("$B$8: también vale")]], "No, aunque ponerlo no estropea nada."],
    ["¿Y si multiplico por 100?", [["Suponemos que M9/B8 vale 0,58. Veríamos el número sin su signo.", renglones("=M9/B8*100", "58,00")], ["Si además damos formato de porcentaje, multiplicamos dos veces.", renglones("5800,00 %")]], "Elige una sola forma; con el formato queda mejor."],
  ]),
  ejercicio(4, "mas-de-cien", [
    ["¿Cómo sé que 600 es un subtotal?", [["Sumamos las dos filas de debajo.", renglones("350 + 250 = 600")], ["Además, la vemos en mayúsculas.", renglones("TÉCNICA")]], "Coincide con la suma de sus grados."],
    ["¿Siempre se nota porque pasa de 100?", [["Probamos con una rama más pequeña.", renglones("SALUD: 400 + 400 = 800", "800/1000 = 80 %")], ["Nos sale un porcentaje posible, pero está mal.", renglones("400/1000 = 40 %")]], "No: a veces parece correcto. Hay que revisar el rango."],
    ["¿Cuál de las dos fórmulas es mejor?", [["Con el subtotal escribimos menos.", renglones("=B2/B7")], ["Con los grados no dependemos de que el subtotal esté bien.", renglones("=SUMA(B3:B4)/B7")]], "Las dos valen; la primera es más corta."],
  ]),
  ejercicio(5, "decimales", [
    ["¿Dónde veo lo que vale una celda?", [["Pulsamos la celda y miramos la barra de fórmulas.", renglones("barra: 0,335")], ["En la hoja, en cambio, leemos el valor con su formato.", renglones("celda: 0,34")]], "En la barra de fórmulas."],
    ["¿Por qué 0,335 se ve 0,34?", [["Miramos la tercera cifra decimal.", renglones("0,335: es un 5")], ["Con 5 o más, subimos la anterior.", renglones("0,34")]], "Porque la última cifra visible se redondea."],
    ["¿No basta con redondear el total?", [["Redondeamos la suma, que ya tiene dos decimales.", renglones("=REDONDEAR(B2+B3;2)", "0,67")], ["Seguimos viendo 0,34 más 0,34.", renglones("0,67: no cuadra")]], "No: hay que redondear cada sumando."],
    ["¿Cuál de los dos totales pongo?", [["En una cuenta normal dejamos el valor exacto.", renglones("0,67")], ["Si es una factura con céntimos, sumamos lo que se cobra de verdad.", renglones("0,68")]], "El que pida el enunciado; si no dice nada, el exacto."],
  ]),
  ejercicio(6, "si-no", [
    ["¿Por qué no es 2*C57?", [["Probamos con 60 hombres y 30 mujeres.", renglones("60>=2*30: se cumple")], ["Si doblamos a los hombres, preguntamos otra cosa.", renglones("2*60>=30: casi siempre se cumple")]], "Porque hay que doblar el número pequeño."],
    ["¿Qué pasa si olvido las comillas?", [["Sin comillas, nos busca un rango que se llame SÍ.", renglones("=SI(C57>=2*D57;SÍ;NO)")], ["Como no lo encontramos, sale un error.", renglones("#¿NOMBRE?")]], "Sale el error #¿NOMBRE?."],
    ["¿Por qué no en los subtotales?", [["Se nos pide el valor de cada grado.", renglones("fila 69: es un apartado")], ["Si lo ponemos, luego contaremos SÍ de más.", renglones("apartado 4: cuenta los SÍ")]], "Porque un apartado no es un grado."],
    ["¿Puedo seleccionar la columna entera?", [["Veríamos en color los mismos SÍ.", renglones("E: toda la columna")], ["Pero se nos pide un rango formado solo por las celdas con valor.", renglones("E57 en adelante")]], "El color saldría igual, pero no es el rango que se pide."],
    ["¿Dónde está exactamente?", [["Vamos a la pestaña Inicio y pulsamos Formato condicional.", renglones("Reglas para resaltar celdas")], ["Elegimos la regla y el formato.", renglones("Es igual a...")]], "En la pestaña Inicio."],
  ]),
  ejercicio(7, "tres-casos", [
    ["¿Por qué dos SI para tres casos?", [["Con un SI separamos un caso del resto.", renglones("NP; los demás")], ["Con otro partimos el resto en dos.", renglones("Apto; No apto")]], "Siempre hace falta uno menos que el número de casos."],
    ["¿Qué pasa si se pregunta antes por el 5?", [["Una celda vacía la contamos como 0.", renglones("0>=5: no se cumple")], ["Pondríamos No apto a quien no se presentó.", renglones("Eva: No apto")]], "Los no presentados saldrían como No apto."],
    ["¿No es más claro usar elif?", [["En Python escribiríamos tres ramas.", renglones("if; elif; else")], ["Aquí metemos el segundo SI dentro del primero.", renglones("SI(a;x;SI(b;y;z))")]], "En la hoja se hace así: un SI dentro de otro."],
    ["¿Cuántos paréntesis cierro?", [["Contamos los que hemos abierto.", renglones("SI( ... SI(")], ["Cerramos los mismos, al final.", renglones("))")]], "Dos, uno por cada SI."],
  ]),
  ejercicio(8, "descuento", [
    ["¿«A partir de 10» incluye el 10?", [["Leemos la frase con el caso justo: 10 unidades.", renglones("10: ya empieza el descuento")], ["Por eso escribimos el signo igual.", renglones("B2>=10")]], "Sí. «Más de 10» no lo incluiría."],
    ["¿De dónde sale 0,9?", [["Al precio entero le quitamos el 10 %.", renglones("100 % - 10 % = 90 %")], ["Lo escribimos como decimal.", renglones("90 % = 0,9")]], "Es la parte que se paga."],
    ["¿Se puede escribir solo una vez B2*C2?", [["Dejamos la cuenta fuera y elegimos solo el factor.", renglones("=B2*C2*SI(B2>=10;0,9;1)")], ["Comprobamos la primera fila.", renglones("12*5*0,9 = 54")]], "Sí, y queda más corto."],
  ]),
  ejercicio(9, "contar-si", [
    ["¿No vale el rango con nombre de los grados?", [["Aquí miramos la columna E, la de los SÍ y NO.", renglones("E57:E90")], ["Además, a CONTAR.SI le damos un solo trozo seguido.", renglones("E57:E68;E70:E71: no vale")]], "No: CONTAR.SI no admite un rango partido en trozos."],
    ["¿Se puede contar sin la columna E?", [["Podríamos repetir la condición con otras funciones.", renglones("hombres y mujeres, fila a fila")], ["Pero se nos pide usar los valores ya calculados.", renglones("columna E")]], "Sí, pero no es lo que pide el enunciado."],
    ["¿Y si no suman lo que esperaba?", [["Buscamos una fila sin fórmula o con otro texto.", renglones("SI; Sí ; NO.")], ["Corregimos esa fila y volvemos a mirar.", renglones("SÍ + NO = grados")]], "Alguna celda no tiene un SÍ o un NO exacto."],
  ]),
  ejercicio(10, "aprobados", [
    ["¿Por qué va entre comillas >=5?", [["El criterio se lo damos a la función como un texto.", renglones('">=5"')], ["Con él comparamos cada celda del rango.", renglones("7>=5; 4,5>=5; ...")]], "Porque la función espera el criterio en una sola pieza."],
    ["¿CONTAR cuenta una celda vacía?", [["Suponemos que falta la nota de Sara.", renglones("B6: vacía")], ["Solo contamos las que tienen un número.", renglones("=CONTAR(B2:B6): 4")]], "No: cuenta solo las que tienen números."],
    ["¿Cambia algo con dos decimales?", [["El valor lo dejamos igual.", renglones("0,6")], ["Solo elegimos cuántas cifras vemos.", renglones("60,00 %")]], "Solo cómo se ve."],
  ]),
  ejercicio(11, "minimo-siguiente", [
    ["¿Por qué empieza en B57?", [["Sabemos que B56 es el subtotal del primer apartado.", renglones("B56: apartado 05")], ["Seguimos hasta la fila anterior al siguiente subtotal.", renglones("B57:B68; B69 fuera")]], "Porque el primer grado está justo debajo de su subtotal."],
    ["¿Un nombre puede tener tres trozos?", [["Con Ctrl hacemos una sola selección de varios trozos.", renglones("B57:B68;B70:B71;B73:B90")], ["Le ponemos nombre como a cualquier otra.", renglones("GradosCIT")]], "Sí, y MIN y K.ESIMO.MENOR lo admiten."],
    ["¿Por qué no uso MIN?", [["Con MIN encontramos solo el primero.", renglones("MIN: puesto 1")], ["Pedimos el puesto 2 para tener el límite de los dos.", renglones("K.ESIMO.MENOR(...;2)")]], "Porque MIN no da el siguiente."],
    ["¿Y si pongo solo =B57<=...?", [["Obtendríamos una respuesta, no el número.", renglones("VERDADERO; FALSO")], ["Con SI elegimos qué se ve en cada caso.", renglones('B57; ""')]], "Se vería VERDADERO o FALSO en todas las filas."],
    ["¿Hay que copiarla en las filas 69 y 72?", [["En esas filas tenemos subtotales.", renglones("B69; B72")], ["Son mayores que sus grados, y normalmente no veríamos nada.", renglones('F69: ""')]], "No hace falta: mejor saltarlas."],
  ]),
  ejercicio(12, "empate", [
    ["¿Los repetidos no cuentan como uno?", [["Damos un puesto a cada celda, aunque valgan lo mismo.", renglones("1.º: 18,5", "2.º: 18,5", "3.º: 19,9")]], "No: cada celda ocupa su puesto."],
    ["¿Para qué sirven aquí los dólares?", [["Al copiar la fórmula, bajamos una fila.", renglones("B2 pasa a B3")], ["Necesitamos que el rango siga siendo el mismo.", renglones("B$2:B$5")]], "Para que las cuatro filas miren los mismos precios."],
    ["¿Es un error de la fórmula?", [["Comparamos cada precio con el límite.", renglones("18,5<=18,5: se cumple", "19,9<=18,5: no se cumple")]], "No: hace lo que se le ha pedido, los dos primeros puestos."],
    ["¿Por qué sin comillas en MIN?", [["Le damos a la función un número, no un texto.", renglones("MIN(B2:B5) = 18,5")], ["Contamos las celdas iguales a ese número.", renglones("B3; B5")]], "Porque el criterio es un valor calculado."],
    ["¿Se puede escribir en una sola fórmula?", [["Ponemos la cuenta de repetidos en el sitio del puesto.", renglones("=K.ESIMO.MENOR(B2:B5;", "  CONTAR.SI(B2:B5;MIN(B2:B5))+1)")], ["Con estos datos pedimos el puesto 3.", renglones("2 + 1 = 3")]], "Sí, y vale para cualquier número de empates."],
  ]),
  ejercicio(13, "leyenda", [
    ["¿Puede ser al revés, tres series?", [["Contamos: si hay más filas que columnas, el programa lleva las filas al eje X.", renglones("3 filas; 2 columnas")], ["Si lo queremos al revés, lo cambiamos con un botón.", renglones("Cambiar entre filas y columnas")]], "Sí: hay un botón que las intercambia."],
    ["¿Se pueden poner los nombres después?", [["Abrimos los datos del gráfico.", renglones("Seleccionar datos")], ["Editamos cada serie y le damos su título.", renglones("Serie1: B1")]], "Sí, pero es más largo que seleccionarlos al principio."],
    ["¿No contará los títulos como datos?", [["Miramos la primera fila: tiene textos, no números.", renglones("Sol; Lluvia")], ["Por eso la usamos como nombre de cada serie.", renglones("leyenda: Sol; Lluvia")]], "No: el programa distingue los textos de los números."],
  ]),
  ejercicio(14, "grafico-3d", [
    ["¿Qué pasa si se me suelta la tecla Ctrl?", [["Perdemos lo que teníamos seleccionado.", renglones("solo queda el último trozo")], ["Volvemos a empezar, o añadimos los datos después.", renglones("Seleccionar datos")]], "Hay que repetir la selección."],
    ["¿Qué diferencia hay entre agrupada y 3D?", [["En la agrupada 3D ponemos las series una al lado de otra.", renglones("Hombres; Mujeres")], ["En la llamada Columna 3D las ponemos una detrás de otra.", renglones("la de detrás se tapa")]], "Mira el modelo; para comparar, la agrupada se lee mejor."],
    ["¿Dónde se ponen los 12 puntos?", [["Pulsamos sobre el título.", renglones("título seleccionado")], ["Cambiamos la letra como en cualquier texto.", renglones("Inicio; 12; negrita")]], "En la pestaña Inicio, con el título seleccionado."],
    ["¿Qué es una marca exterior?", [["Llamamos marca a la rayita del eje junto a cada número.", renglones("0; 5000; 10000; ...")], ["La sacamos hacia los números.", renglones("Marcas de graduación: Exterior")]], "La rayita que sale del eje hacia fuera."],
    ["¿Por qué se llaman principales?", [["Hay dos tipos de líneas, y nos piden unas.", renglones("principales: cada 5000", "secundarias: entre ellas")]], "Son las que coinciden con los números del eje."],
    ["¿Qué son los planos?", [["En 3D vemos las columnas dentro de una caja.", renglones("plano trasero", "plano lateral")], ["A cada pared le damos su relleno.", renglones("Formato de planos")]], "Las dos paredes que hay detrás y al lado de las columnas."],
  ]),
  ejercicio(15, "maximo-eje", [
    ["¿No avisa el programa?", [["Escribimos el máximo a mano y lo acepta.", renglones("máximo: 10000")], ["Vemos todas las columnas altas acabadas en el mismo sitio.", renglones("18700: se ve como 10000")]], "No, y el gráfico engaña."],
    ["¿Cuánto debería ocupar la más alta?", [["Calculamos la parte del eje que llena.", renglones("18700/25000 = 75 %")], ["Dejamos algo de sitio por encima.", renglones("25 %")]], "Entre la mitad y casi todo el alto suele quedar bien."],
    ["¿Por qué se suma 1?", [["Escribimos todas las marcas.", renglones("0; 5000; 10000;", "15000; 20000; 25000")], ["Las contamos: hay seis.", renglones("5 tramos; 6 marcas")]], "Porque los tramos tienen una marca en cada extremo."],
  ]),
];

import { renglones } from "@/components/lesson/notebook/uni-emp/tema1";
import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

/**
 * illi university; Empresa: dudas de alumno de cada ejercicio del cuaderno `emp1-ejercicios` (Tema 1, organización de la
 * actividad económica; `ejercicios/uni-emp/EconomiaEjercicios.tsx`). Una duda por paso, en orden: la primera va al paso 1.
 * Cómo se escriben: `docs/tutor-dudas.md`.
 */

const COURSE = "Ingeniería; Empresa";
const r = String.raw;

/** [pregunta, pasos de la explicación (frase y cuenta), conclusión] */
type D = [string, [string, string?][], string];

const ejercicio = (index: number, slug: string, dudas: D[]): ExerciseDoubts => ({
  id: `uemp1-${slug}`,
  setId: "emp1-ejercicios",
  index,
  course: COURSE,
  sections: dudas.map(([question, pasos, result], k) => {
    const doubt: Doubt = {
      id: `uemp1-${slug}-${k + 1}`,
      question,
      steps: pasos.map(([say, tex]): DoubtStep => ({ say, ...(tex ? { tex } : {}) })),
      result: { say: result },
    };
    return { at: k + 1, doubts: [doubt] };
  }),
});

export const DUDAS_UNI_EMP1: ExerciseDoubts[] = [
  ejercicio(0, "demanda-rentas", [
    ["¿Por qué no se sustituye el precio de A?", [["Buscamos cuánto se pide a cada precio, así que lo dejamos libre.", r`Q_d = 152 - 2P_A`], ["Lo demás lo tratamos como datos fijos.", r`3 \cdot 50 + 12 - 10 = 152`]], "Porque es la variable del eje vertical."],
    ["¿Qué significa el 76?", [["Ponemos ese precio en la curva.", r`152 - 2 \cdot 76 = 0`], ["Por encima nos saldría una cantidad negativa, que no tiene sentido.", r`P_A = 80 \Rightarrow 152 - 160 = -8`]], "Es el precio al que ya nadie compra."],
    ["¿Por qué la pendiente no cambia?", [["Miramos lo que va con el precio: sigue siendo un 2.", r`152 - 2P_A \qquad 72 - 2P_A`], ["Solo hemos cambiado el número suelto.", r`152 \ \text{y}\ 72`]], "La renta y los otros precios mueven la recta en paralelo."],
    ["¿Qué ha bajado más la demanda?", [["Separamos el efecto de cada dato. La renta quita 75.", r`3 \cdot (25 - 50) = -75`], ["Sumamos 5 por el sustitutivo, que sube, y restamos 10 por el complementario.", r`(17 - 12) - (20 - 10) = -5`], ["Juntamos todo.", r`-75 - 5 = -80`]], "Sobre todo, la caída de la renta."],
  ]),
  ejercicio(1, "oferta-salarios", [
    ["¿Por qué el salario resta?", [["Lo tratamos como un coste de quien produce.", renglones("salario más alto: producir cuesta más")], ["Al mismo precio nos compensa ofrecer menos.", r`-25 \cdot \text{salario}`]], "Un coste mayor reduce la oferta."],
    ["¿Qué pasa por debajo de 25?", [["Probamos con un precio de 20.", r`4 \cdot 20 - 100 = -20`], ["Una cantidad negativa la leemos como cero.", renglones("no se vende nada")]], "Nadie ofrece: el precio no cubre los costes."],
    ["¿Se puede saber sin hacer la cuenta?", [["Sí: miramos el signo del salario en la función.", r`-25`], ["Si sube, restamos más a cada precio.", renglones("oferta: a la izquierda")]], "El signo ya dice hacia dónde va la curva."],
    ["¿También se puede decir que sube?", [["Buscamos el precio al que se ofrecen 0 en cada caso.", r`\dfrac{100}{4} = 25 \qquad \dfrac{125}{4} = 31{,}25`], ["Vemos que ahora hace falta un precio 6,25 más alto.", r`31{,}25 - 25 = 6{,}25`]], "Sí, son dos formas de ver el mismo movimiento."],
  ]),
  ejercicio(2, "sustitutivo-caro", [
    ["¿De dónde salen el 152 y el 100?", [["Sustituimos los datos en la demanda.", r`3 \cdot 50 + 12 - 10 = 152`], ["Ponemos el salario en la oferta.", r`25 \cdot 4 = 100`]], "Son los números sueltos de cada función."],
    ["¿Cómo se pasa de una línea a la otra?", [["Llevamos los precios a un lado y los números al otro.", r`152 + 100 = 4P_A + 2P_A`], ["Sumamos y dividimos.", r`252 = 6P_A \Rightarrow P_A = 42`]], "Lo que resta en un lado pasa sumando al otro."],
    ["¿Hace falta calcularlo dos veces?", [["Con una nos basta para tener la cantidad.", r`152 - 84 = 68`], ["La otra la usamos para detectar fallos.", r`168 - 100 = 68`]], "No, pero si no coinciden, hay un error."],
    ["¿Cómo sé que B es sustitutivo?", [["Miramos el signo de su precio en la demanda de A.", r`+P_B`], ["Si B se encarece, vendemos más A.", r`P_B\ \text{sube} \Rightarrow Q_d\ \text{sube}`]], "Signo más, sustitutivo; signo menos, complementario."],
    ["¿Por qué no sube la cantidad los 18 enteros?", [["Calculamos lo que pedirían a 42 €: 18 más.", r`170 - 2 \cdot 42 = 86`], ["Pero el precio sube 3 y con eso perdemos 6.", r`2 \cdot 3 = 6 \Rightarrow 86 - 6 = 80`]], "El precio más alto frena parte del aumento."],
  ]),
  ejercicio(3, "decimales", [
    ["¿Por qué solo cambia la oferta?", [["Buscamos el salario en las dos funciones.", r`Q_o = 4P_A - 25 \cdot \text{salario}`], ["En la demanda no lo encontramos.", r`Q_d = 152 - 2P_A`]], "En este modelo, el salario solo afecta al coste de producir."],
    ["¿De dónde sale el 277?", [["Pasamos el 125 al otro lado.", r`152 + 125 = 277`], ["Y juntamos los precios.", r`4P_A + 2P_A = 6P_A`]], "Es la suma de los dos números sueltos."],
    ["¿Por qué a otros les da 59,68?", [["Si sustituimos 46,17 en la oferta, arrastramos el redondeo.", r`4 \cdot 46{,}17 - 125 = 59{,}68`], ["Con la fracción nos sale el valor exacto.", r`\dfrac{179}{3} = 59{,}666\ldots`]], "Es un error de redondeo: lo correcto es 59,67."],
    ["¿Por qué sube el precio, si no lo piden los clientes?", [["Al precio de antes ofreceríamos menos de lo que se pide.", r`4 \cdot 42 - 125 = 43 < 68`], ["Con esa escasez, subimos el precio.", r`42 \to 46{,}17`]], "La escasez empuja el precio hasta el nuevo corte."],
  ]),
  ejercicio(4, "ciudad", [
    ["¿El 0,2 multiplica a P_C?", [["Sí: calculamos ese término aparte.", r`0{,}2 \cdot 100 = 20`], ["Después lo restamos con los demás.", r`200 - 20 + 1000 + 3220 = 4400`]], "Un complementario caro resta un poco de demanda."],
    ["¿Qué son los factores productivos?", [["Son lo que usamos para producir.", renglones("materiales; salarios; energía")], ["Si cuestan más, restamos más a la oferta.", r`-2 \cdot \text{coste}`]], "Su coste desplaza la oferta."],
    ["¿Por qué se divide entre 3?", [["Juntamos los precios en un lado.", r`P_A + 2P_A = 3P_A`], ["Los números los pasamos al otro.", r`4400 + 100 = 4500`]], "Son los 2 de la demanda más el 1 de la oferta."],
    ["¿Qué puntos uso para dibujar?", [["En la demanda buscamos los dos cortes.", r`Q = 4400;\quad P = 2200`], ["En la oferta tomamos el corte y el equilibrio.", r`(0;\ 100) \qquad (1400;\ 1500)`]], "Dos puntos por recta, con la cantidad en horizontal."],
  ]),
  ejercicio(5, "tres-cambios", [
    ["¿Por qué suma 100 y no 50?", [["Miramos el número que multiplica a la renta.", r`2 \cdot \text{renta}`], ["Cada unidad de renta nos da 2 de demanda.", r`2 \cdot 50 = 100`]], "Porque la renta lleva un 2 delante."],
    ["¿Cómo se saca la cantidad?", [["Sustituimos la fracción en la oferta.", r`Q = \dfrac{4600}{3} - 100 = \dfrac{4300}{3}`], ["Dividimos al final.", r`\dfrac{4300}{3} \approx 1433{,}33`]], "Con la fracción no se pierde precisión."],
    ["¿Se parte de la renta 100 o de la 150?", [["Leemos «por separado»: cada caso empieza en los datos del principio.", r`4400 - 2P_A`]], "De la 100. Los cambios no se acumulan."],
    ["¿Qué pasaría con los dos cambios juntos?", [["Sumamos 100 por la renta y restamos 100 por P_B.", r`4400 + 100 - 100 = 4400`]], "La demanda quedaría igual que al principio."],
    ["¿Reducirse en 25 es quedarse en 25?", [["Restamos 25 al coste que había.", r`50 - 25 = 25`], ["Vemos que aquí coinciden por casualidad: con un coste de 100 no pasaría.", r`100 - 25 = 75 \ne 25`]], "«En 25» es la bajada; «a 25», el valor final."],
    ["¿Por qué el precio baja y la cantidad sube?", [["La oferta la movemos a la derecha: se ofrecen 50 más a cada precio.", r`P_A - 100 \to P_A - 50`], ["Para venderlas tenemos que bajar el precio.", r`1500 \to 1483{,}33`]], "Se resbala por la demanda, hacia abajo y a la derecha."],
  ]),
  ejercicio(6, "sobra-1600", [
    ["¿Puedo adivinarlo antes de calcular?", [["Comparamos con el precio de equilibrio.", r`1600 > 1500`], ["Por encima del equilibrio esperamos que sobre producto.", renglones("precio alto: excedente")]], "Sí, y la cuenta tiene que confirmarlo."],
    ["¿Se venden 1500?", [["Miramos cuántas quieren comprar.", r`Q_d = 1200`], ["No podemos vender más de las que se piden.", renglones("vendidas: 1200")]], "No: se venden 1200 y sobran 300."],
    ["¿Qué pasará después con el precio?", [["Tenemos producto sin vender y bajamos el precio.", r`1600 \to 1500`], ["Paramos cuando se igualan las cantidades.", r`Q_d = Q_o = 1400`]], "Baja hasta el equilibrio, si nadie lo impide."],
  ]),
  ejercicio(7, "precio-fijado", [
    ["¿El signo menos del 20 está bien?", [["Buscamos el precio desde el que se ofrece algo.", r`-20 + P = 0 \Rightarrow P = 20`], ["Por debajo de 20 no vendemos nada.", renglones("oferta: empieza en 20")]], "Sí: es una oferta que arranca a partir de 20."],
    ["¿Y si sustituyo en la oferta?", [["Ponemos el 30 en la otra curva.", r`-20 + 30 = 10`]], "Da lo mismo: en el equilibrio coinciden."],
    ["¿Por qué uso las mismas curvas?", [["El Estado nos cambia el precio, no los gustos ni los costes.", r`P = 25`], ["Así que sustituimos en las de siempre.", r`70 - 2P \qquad -20 + P`]], "Las curvas no se mueven: cambia el punto."],
    ["¿Es exceso de 15 o de 20?", [["Recordamos que 20 es todo lo que se pide.", r`Q_d = 20`], ["Le quitamos lo que sí hay.", r`20 - 5 = 15`]], "De 15: es la diferencia, no la cantidad pedida."],
  ]),
  ejercicio(8, "tabla", [
    ["¿Y si ningún precio de la tabla los iguala?", [["Buscamos entre qué dos precios cambia de faltar a sobrar.", renglones("falta; sobra")], ["Ahí en medio encontramos el equilibrio.", r`4 < P < 8`]], "Está entre esos dos precios."],
    ["¿Por qué no se vende nada a 2 €?", [["Miramos la oferta a ese precio.", r`Q_o = 0`], ["A nadie le compensa producir, aunque pidamos 8.", renglones("vendidas: 0")]], "Sin oferta no hay ventas."],
    ["¿Escasez es que se produce poco?", [["Comparamos siempre las dos cantidades al mismo precio.", r`P = 8:\ Q_o > Q_d`], ["A 8 € tenemos solo 6 unidades y aun así sobran.", r`6 - 2 = 4`]], "Depende de lo que se pida, no de si es mucho o poco."],
  ]),
  ejercicio(9, "autobus", [
    ["¿Y si fueran complementarios?", [["Pensamos en un tren que lleva al aeropuerto.", renglones("más vuelos: más viajes en ese tren")], ["Entonces moveríamos la demanda a la derecha.", renglones("P sube; Q sube")]], "El efecto sería el contrario."],
    ["¿Por qué baja también el precio?", [["Con el precio de antes nos quedarían asientos vacíos.", renglones("excedente de billetes")], ["Para llenarlos bajamos el precio.", renglones("demanda a la izquierda: P baja")]], "La empresa de autobús intenta retener viajeros."],
    ["¿Subir el precio de los combustibles no baja la demanda?", [["Pensamos en el viajero: no le afecta el precio del gasóleo, sino el del billete.", renglones("gasóleo: lo paga la empresa")], ["Por eso movemos la oferta.", renglones("coste más alto: oferta a la izquierda")]], "Es un coste de quien vende."],
    ["¿Cómo sabría si el precio sube o baja?", [["Necesitamos las funciones con números.", r`Q_d = Q_o`], ["Con un golpe grande de demanda, el precio nos baja; con uno grande de costes, sube.", renglones("P: gana el efecto mayor")]], "Sin números, se contesta que depende."],
  ]),
  ejercicio(10, "aceite", [
    ["¿Una sequía no cambia la demanda?", [["Miramos a los clientes: quieren aceite igual que antes.", renglones("demanda: quieta")], ["Lo que perdemos es cosecha.", renglones("oferta: a la izquierda")]], "Suben los precios porque hay menos aceite, no porque guste más."],
    ["¿Subirá también la cantidad?", [["Seguimos la curva de oferta hacia arriba.", renglones("demanda a la derecha: P sube; Q sube")]], "Sí: con un precio mejor se produce más."],
    ["¿Baja la demanda o la cantidad demandada?", [["Miramos qué precio cambia: no es el del aceite de oliva.", renglones("cambia otro producto: se mueve la curva")], ["Por eso hablamos de la demanda entera.", renglones("demanda: a la izquierda")]], "Baja la demanda, la curva."],
    ["¿Una máquina no es un gasto más?", [["Miramos lo que cuesta cada litro, no la compra de la máquina.", renglones("coste por litro: baja")], ["Al mismo precio nos compensa ofrecer más.", renglones("oferta: a la derecha")]], "Baja el coste de producir, y eso mueve la oferta."],
  ]),
  ejercicio(11, "master", [
    ["¿Y si pudiera hacer los dos trabajos?", [["Entonces los juntaríamos en una sola alternativa.", r`18\,000 + 15\,000 = 33\,000\ \text{€}`]], "Contaría la suma, pero el enunciado dice que elige uno."],
    ["¿Por qué no se cuenta el de 15 000 €?", [["Si no estudiase, elegiríamos el mejor sueldo.", r`18\,000 > 15\,000`], ["Al otro ya habíamos renunciado.", renglones("15 000 €: descartado de todas formas")]], "Solo se pierde la mejor alternativa."],
    ["¿Compensa entonces hacer el máster?", [["Comparamos el coste con lo que gane de más después.", r`21\,000\ \text{€}`], ["Si gana 3000 € más al año, lo recuperamos en 7 años.", r`\dfrac{21\,000}{3000} = 7`]], "Depende de lo que le aporte en los años siguientes."],
  ]),
  ejercicio(12, "tres-operaciones", [
    ["¿La tienda no compró antes la bicicleta?", [["Sí, a la fábrica: eso lo contamos como otra operación, entre empresas.", renglones("fábrica a tienda")], ["En el esquema simple solo dibujamos familias y empresas.", renglones("tienda a familia")]], "El flujo circular básico no dibuja las compras entre empresas."],
    ["¿Qué pasa con ese salario después?", [["Con él compramos bienes a otras empresas.", renglones("salario: empresa a familia", "compra: familia a empresa")]], "Vuelve a las empresas: por eso es circular."],
    ["¿Un local no es un bien?", [["Miramos para qué se usa.", renglones("local para producir: factor")], ["Si alquilamos un piso para vivir, es un servicio de consumo.", renglones("piso para vivir: mercado de bienes")]], "Lo que se usa para producir es un factor."],
  ]),
  ejercicio(13, "tipo-mercado", [
    ["¿Tres empresas no pueden competir mucho?", [["Pueden, pero cada decisión la notamos en las otras.", renglones("uno baja el precio: los demás responden")]], "Sí, y sigue siendo un oligopolio."],
    ["¿Es competencia perfecta de verdad?", [["Repasamos las condiciones.", renglones("muchos vendedores; producto igual")], ["Falta una: aquí tenemos un solo comprador, la cooperativa.", renglones("muchos compradores: no")]], "Por el lado de quien vende, sí; el ideal completo casi no existe."],
    ["¿No es lo mismo un café que otro?", [["Pagamos también el sitio, el trato y la cercanía.", renglones("producto diferenciado")], ["Por eso aceptamos precios distintos.", renglones("1,40 €; 2 €; 3 €")]], "Para el cliente no son iguales."],
    ["¿Y si se puede ir en coche?", [["Definimos el mercado: viajes en ese tren.", renglones("tren de cercanías: un vendedor")], ["El coche lo contamos como un sustitutivo.", renglones("sustitutivo: limita el precio")]], "Sigue siendo monopolio, con algo menos de poder."],
  ]),
  ejercicio(14, "vf-decidir", [
    ["¿De dónde viene la palabra?", [["En «mono» leemos uno, y en «polio», vender.", renglones("monopolio: uno vende")]], "La propia palabra habla del vendedor."],
    ["¿Un monopolio puede tener pocos compradores?", [["Pensamos en quien vende una pieza única a dos fábricas.", renglones("un vendedor; dos compradores")], ["Seguimos teniendo un solo vendedor.", renglones("monopolio")]], "Sí: el número de compradores no decide."],
    ["¿Un empresario no busca también otras cosas?", [["Sí: también valoramos la imagen o el medio ambiente.", renglones("otros objetivos: Tema 2")], ["En este modelo nos quedamos con el principal.", renglones("beneficio = ingresos - costes")]], "El modelo simplifica: maximiza el beneficio."],
    ["¿Qué coste de oportunidad tengo yo como cliente?", [["Con 20 € compramos una camiseta o dos entradas.", renglones("camiseta: se dejan dos entradas")]], "Lo mejor que dejas de comprar con ese dinero."],
  ]),
  ejercicio(15, "dos-empresas", [
    ["¿Por qué no cuento los 20 y los 18?", [["Vemos que son ventas de lo producido fuera.", renglones("fuera: no es interior")], ["En el PIB nos quedamos con las columnas del país.", r`5 - 2 \qquad 10 - 5`]], "El PIB es interior: solo lo hecho en el país."],
    ["¿Resto las cuatro depreciaciones?", [["Cogemos solo las del país.", r`1 + 1 = 2`], ["Las de fuera las dejamos para otro cálculo.", r`3 \ \text{y}\ 2`]], "No: solo las de las casillas sumadas en el PIB."],
    ["¿B no entra en nada?", [["B es extranjera, así que la quitamos del PNB.", renglones("PNB: solo A")], ["En el PIB sí la hemos contado.", r`10 - 5 = 5`]], "Entra en el PIB, pero no en el PNB."],
    ["¿Hay relación entre el PIB y el PNB?", [["Al PIB le sumamos lo de A fuera y le quitamos lo de B aquí.", r`8 + 12 - 5 = 15`]], "Sí, y sirve para comprobar el resultado."],
  ]),
  ejercicio(16, "bosque-mesa", [
    ["¿De verdad no compra nada?", [["En la realidad restaríamos gasóleo o herramientas.", renglones("VA = ventas - compras")], ["Buscamos esas compras y el enunciado no las da.", r`200 - 0`]], "Es una simplificación para poder empezar la cadena."],
    ["¿Se restan los salarios de la fábrica?", [["Los pagamos con el valor añadido, no antes.", renglones("VA: salarios + beneficio + otros")], ["Restamos solo lo comprado a otras empresas.", r`1200 - 500 = 700`]], "No: los salarios son parte de lo que añade."],
    ["¿Por qué no sumo 200, 500 y 1200?", [["Contaríamos la madera tres veces.", r`200 + 500 + 1200 = 1900`], ["Dentro de los 1200 ya tenemos el tablero y la madera.", renglones("mesa: contiene tablero y madera")]], "Saldría inflado: 1900 en vez de 1200."],
  ]),
  ejercicio(17, "paro-tres", [
    ["¿Y los ocupados?", [["Los sacamos restando.", r`10 - 1{,}5 = 8{,}5`], ["Para la tasa no los necesitamos.", r`\dfrac{1{,}5}{10}`]], "Son 8,5 millones, pero la fórmula usa los activos."],
    ["¿Cómo pueden bajar los activos?", [["Pensamos en quien se jubila, emigra o deja de buscar.", renglones("activo pasa a inactivo")], ["En la fracción nos queda un número menor abajo.", r`\dfrac{1{,}5}{8} > \dfrac{1{,}5}{10}`]], "Por eso la tasa sube sin haber más parados."],
    ["¿Da igual que haya más parados?", [["Restamos los parados de los dos años.", r`1\,875\,000 - 1\,500\,000 = 375\,000`], ["La tasa no nos lo enseña, porque también hay más activos.", r`18{,}75\,\%`]], "No: la tasa es igual, pero hay más gente sin trabajo."],
  ]),
  ejercicio(18, "desinflacion", [
    ["¿Por qué se divide entre 120?", [["Comparamos la subida con el punto de partida.", r`\dfrac{6}{120} = 0{,}05`]], "Siempre se divide entre el índice anterior."],
    ["¿Y si divido entre 120 también aquí?", [["Mediríamos la subida respecto a dos años antes.", r`\dfrac{128{,}52 - 120}{120} \cdot 100 = 7{,}1\,\%`], ["Eso lo leemos como lo acumulado en dos años.", r`1{,}05 \cdot 1{,}02 = 1{,}071`]], "Saldría la inflación de los dos años juntos."],
    ["¿Cuándo habría deflación?", [["Tendríamos que ver un IPC menor que el anterior.", r`\text{IPC}_1 < 126`], ["Con 124,74, por ejemplo, nos saldría negativa.", r`\dfrac{124{,}74 - 126}{126} \cdot 100 = -1\,\%`]], "Cuando la tasa es menor que 0."],
    ["¿Cuánto pierde exactamente?", [["Dividimos lo que sube el sueldo entre lo que suben los precios.", r`\dfrac{1{,}03}{1{,}05} \approx 0{,}981`], ["Restamos a 1.", r`1 - 0{,}981 = 0{,}019`]], "Alrededor de un 1,9 % de lo que podía comprar."],
  ]),
  ejercicio(19, "radiografia", [
    ["¿Qué hacen los otros 15 millones?", [["Restamos los activos.", r`40 - 25 = 15`], ["Los contamos como inactivos.", renglones("jubilados; estudiantes; otros")]], "Ni trabajan ni buscan trabajo."],
    ["¿Por qué no da 4 entre 40?", [["Eso nos daría la parte de toda la población.", r`\dfrac{4}{40} \cdot 100 = 10\,\%`], ["En el paro solo comparamos con quien quiere trabajar.", r`\dfrac{4}{25} \cdot 100 = 16\,\%`]], "Debajo van los activos, no la población."],
    ["¿Déficit y deuda son lo mismo?", [["El déficit lo medimos en un año.", renglones("este año: 30 mil millones")], ["La deuda la vamos acumulando.", renglones("deuda: suma de lo pedido otros años")]], "El déficit de cada año hace crecer la deuda."],
    ["¿Un negativo no es un error?", [["Hemos restado en el orden del déficit.", r`380 - 410 = -30`], ["Al revés lo leemos como superávit.", r`410 - 380 = 30`]], "No: un déficit negativo es un superávit."],
  ]),
];

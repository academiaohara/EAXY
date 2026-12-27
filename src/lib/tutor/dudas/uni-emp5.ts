import { renglones } from "@/components/lesson/notebook/uni-emp/tema5";
import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

/**
 * illi university; Empresa: dudas de alumno de cada ejercicio del cuaderno `emp5-ejercicios` (Tema 5, el sistema
 * productivo; `ejercicios/uni-emp/ProduccionEjercicios.tsx`). Una duda por paso, en orden: la primera va al paso 1.
 * Cómo se escriben: `docs/tutor-dudas.md`.
 */

const COURSE = "Ingeniería; Empresa";
const r = String.raw;

/** [pregunta, pasos de la explicación (frase y cuenta), conclusión] */
type D = [string, [string, string?][], string];

const ejercicio = (index: number, slug: string, dudas: D[]): ExerciseDoubts => ({
  id: `uemp5-${slug}`,
  setId: "emp5-ejercicios",
  index,
  course: COURSE,
  sections: dudas.map(([question, pasos, result], k) => {
    const doubt: Doubt = {
      id: `uemp5-${slug}-${k + 1}`,
      question,
      steps: pasos.map(([say, tex]): DoubtStep => ({ say, ...(tex ? { tex } : {}) })),
      result: { say: result },
    };
    return { at: k + 1, doubts: [doubt] };
  }),
});

export const DUDAS_UNI_EMP5: ExerciseDoubts[] = [
  ejercicio(0, "turnos", [
    ["¿Por qué no se pasa a euros?", [["Comparamos el mismo producto y un solo factor.", renglones("barras; horas")], ["Con las mismas unidades en los dos turnos, dividimos sin más.", renglones("barras por hora")]], "Los euros solo hacen falta cuando se suman factores distintos."],
    ["¿Por qué se multiplica 3 por 8?", [["Contamos las horas de todas las personas, no las del reloj.", r`3\ \text{operarios} \cdot 8\ \text{h} = 24\ \text{h}`]], "Tres personas durante ocho horas son 24 horas de trabajo."],
    ["¿Cómo puede producir más y ser peor?", [["En la tarde usamos más horas y por eso sacamos más barras.", r`28 > 24;\quad 504 > 480`], ["Pero de cada hora sacamos menos.", r`18 < 20`]], "Producir más y ser más productivo son cosas distintas."],
  ]),
  ejercicio(1, "indices", [
    ["¿Puedo quitar los tres ceros?", [["Quitamos lo mismo arriba y abajo de la fracción.", r`\dfrac{900\,000}{400\,000} = \dfrac{900}{400}`]], "Sí: el cociente no cambia."],
    ["¿Qué significa 2,43?", [["Lo leemos en euros: lo producido por cada euro gastado.", r`1\ \text{€} \Rightarrow 2{,}43\ \text{€}`]], "Cada euro en factores da 2,43 € de producción."],
    ["¿Cómo se pasa de 1,08 a un 8 %?", [["Restamos el 1, que es la productividad de partida.", r`1{,}08 - 1 = 0{,}08`], ["Lo multiplicamos por cien.", r`0{,}08 \cdot 100 = 8\,\%`]], "Lo que pasa de 1 es lo que ha crecido."],
    ["¿Por qué crece tanto la energía?", [["Miramos su gasto: es el mismo los dos años.", r`90\,000 = 90\,000`], ["Y con él producimos más.", r`\dfrac{1100}{900} \approx 1{,}22`]], "Se produce un 22 % más con la misma energía."],
  ]),
  ejercicio(2, "menor-que-uno", [
    ["¿Por qué se suma también el capital?", [["Usamos máquinas y locales, y también cuestan dinero.", renglones("capital: 300")], ["En la total metemos todos los factores.", r`300 + 100 + 200 + 50 = 650`]], "La productividad total no deja fuera ningún factor."],
    ["¿Por qué suben los gastos y mejora?", [["Comparamos cuánto crecen los gastos y cuánto la producción.", r`\dfrac{720}{650} \approx 1{,}11;\quad \dfrac{450}{300} = 1{,}5`], ["Por eso obtenemos un cociente mayor.", r`0{,}625 > 0{,}46`]], "Lo que cuenta es quién crece más."],
    ["¿Ser menor que 1 es perder dinero?", [["Comparamos lo que entra con lo que sale el segundo año.", r`450 - 720 = -270`], ["Vemos que faltan 270 000 €.", r`\dfrac{450}{720} < 1`]], "Sí: vale menos lo que produce que lo que consume."],
    ["¿Un índice de 1 es malo?", [["Dividimos dos productividades iguales.", r`\dfrac{3}{3} = 1`]], "Significa que no ha cambiado: ni mejora ni empeora."],
  ]),
  ejercicio(3, "botijos", [
    ["¿De dónde sale el 210?", [["Pasamos a euros cada factor.", r`10 \cdot 20 = 200;\quad 10 \cdot 1 = 10`], ["Los sumamos.", r`200 + 10 = 210\ \text{€}`]], "Es el coste de la mano de obra y la arcilla del primer mes."],
    ["¿Qué precios uso en el examen?", [["Miramos si el enunciado pide precios constantes.", renglones("no dice nada: los de cada mes")], ["La tabla nos da un precio distinto para cada mes.", r`20\ \text{€/h} \text{ y } 25\ \text{€/h}`]], "Si no se dice otra cosa, cada mes con sus precios."],
    ["¿Trabajan peor el segundo mes?", [["Miramos las horas por botijo.", r`\dfrac{10}{100} = \dfrac{20}{200} = 0{,}1\ \text{h}`], ["Gastamos el mismo tiempo y la misma arcilla en cada uno.", renglones("solo suben los precios")]], "No: hacen lo mismo con las mismas horas, pero más caras."],
    ["¿Para qué sirven los precios constantes?", [["Con ellos quitamos el efecto de las subidas.", renglones("mismos precios los dos meses")], ["Así nos queda solo el cambio en las cantidades.", r`\dfrac{2 \cdot 400}{2 \cdot 210} = \dfrac{400}{210}`]], "Para saber si se trabaja de forma más eficiente."],
  ]),
  ejercicio(4, "clasificar-costes", [
    ["¿Los salarios no crecen si se fabrica más?", [["Leemos el enunciado: son salarios fijos.", renglones("salario fijo: igual cada mes")], ["Si pagáramos por pieza, serían variables.", renglones("a destajo: variable")]], "Aquí son un coste fijo."],
    ["¿Por qué la amortización es fija?", [["Vemos que se calcula por el tiempo que pasa.", renglones("por tiempo: fija")], ["Si la calculáramos por horas de uso, crecería con la producción.", renglones("por uso: variable")]], "Porque la máquina pierde valor cada año, se use o no."],
    ["¿Y si hubiera dos productos?", [["Tendríamos que saber cuánto gasta cada uno.", renglones("materia prima: se sabe")], ["Los gastos comunes de la fábrica los repartiríamos con un criterio.", renglones("alquiler: indirecto")]], "Varios costes de la fábrica pasarían a ser indirectos."],
    ["¿Las oficinas no ayudan a producir?", [["Miramos para quién trabajan: para toda la empresa.", renglones("compras; ventas; personal")], ["No podemos decir qué parte va a cada unidad.", renglones("indirecto")]], "Son necesarias, pero no se asignan directamente al producto."],
    ["¿De dónde sale el 13?", [["Sumamos la fábrica y las oficinas.", r`(2 + 2 + 2 + 0{,}5 + 2) + (1 + 1 + 0{,}5 + 1 + 1) = 13`]], "Es el coste total del año, en millones de euros."],
  ]),
  ejercicio(5, "camas", [
    ["¿Por qué baja el precio de la madera?", [["Compramos más cantidad y nos hacen mejor precio.", r`200 > 150 > 140`], ["Por eso aquí no tenemos un coste variable constante.", r`c_v = 200;\ 150;\ 140`]], "Es un descuento por volumen."],
    ["¿Por qué baja tanto el medio?", [["Repartimos los 300 € de alquiler entre más camas.", r`\dfrac{300}{1} = 300;\quad \dfrac{300}{3} = 100`]], "Cada cama carga con menos alquiler."],
    ["¿Por qué el marginal vuelve a subir?", [["Con la segunda ahorramos también en la madera de la primera.", r`2 \cdot 150 - 200 = 100`], ["Con la tercera ahorramos menos.", r`3 \cdot 140 - 300 = 120`]], "El ahorro en la madera es más pequeño en la tercera."],
  ]),
  ejercicio(6, "libros", [
    ["¿Por qué el 2 no se divide?", [["Partimos del coste total y lo dividimos entero.", r`\dfrac{C_F + c_v\,Q}{Q} = \dfrac{C_F}{Q} + \dfrac{c_v\,Q}{Q}`], ["En el segundo trozo se nos va la cantidad.", r`\dfrac{c_v\,Q}{Q} = c_v`]], "Cada libro gasta sus 2 €, haya los que haya."],
    ["¿Cuatro veces más libros, cuatro veces más barato?", [["Dividimos entre cuatro solo la parte fija.", r`6 \Rightarrow 1{,}5`], ["Los 2 € los mantenemos.", r`8 \Rightarrow 3{,}5`]], "No: solo se abarata la parte fija."],
    ["¿Con 3000 justos cuánto sale?", [["Sustituimos en la fórmula.", r`\dfrac{3000}{3000} + 2 = 3\ \text{€}`]], "Exactamente 3 €; con uno más ya baja de ahí."],
  ]),
  ejercicio(7, "envases", [
    ["¿Con 200 ya gana?", [["Calculamos el beneficio con 200.", r`6 \cdot 200 - 1200 = 0`]], "Con 200 ni gana ni pierde; gana desde la 201."],
    ["¿Hay otra forma de sacar los 600 €?", [["Contamos las unidades que pasan del punto muerto.", r`300 - 200 = 100`], ["Cada una nos deja su margen limpio.", r`100 \cdot 6 = 600\ \text{€}`]], "Sí: las unidades que sobran por el margen."],
    ["¿Qué quiere decir ese 3?", [["Suponemos que las ventas suben un 10 %.", r`3 \cdot 10 = 30\,\%`], ["Con 330 unidades lo comprobamos.", r`6 \cdot 330 - 1200 = 780 = 600 \cdot 1{,}3`]], "El beneficio varía el triple que las ventas."],
    ["¿Por qué baja si gana más?", [["Cuanto más lejos estamos del punto muerto, menos pesan los fijos.", r`\dfrac{1200}{1800} > \dfrac{1200}{2100}`]], "Con más ventas hay más colchón y menos riesgo."],
  ]),
  ejercicio(8, "por-debajo", [
    ["¿Alguien vende así?", [["A veces lo hacemos unos días, para atraer clientes.", renglones("oferta gancho")], ["Como negocio entero no podemos mantenerlo.", r`p < c_v`]], "Solo como promoción; no como forma de ganar dinero."],
    ["¿Qué significa el −1000?", [["Si alargamos las rectas, se cortan a la izquierda del cero.", r`0{,}9 \cdot (-1000) = 100 - 1000`], ["Pero no podemos vender cantidades negativas.", r`Q \ge 0`]], "Que en la zona real no se cortan."],
    ["¿Entonces es mejor no vender?", [["Comparamos no vender nada con vender 100.", r`B(0) = -100;\quad B(100) = -110`]], "Con esos datos, sí: cada venta aumenta la pérdida."],
  ]),
  ejercicio(9, "margen-cero", [
    ["¿Y si aplico la fórmula?", [["Dividiríamos entre cero.", r`Q_0 = \dfrac{2000}{2 - 2}`], ["Esa división no la podemos hacer.", renglones("no hay resultado")]], "La fórmula avisa: no existe punto muerto."],
    ["¿Da igual vender que no vender?", [["Probamos con dos cantidades.", r`B(0) = -2000;\quad B(5000) = -2000`]], "Para el beneficio, sí: siempre son los mismos 2000 € de pérdidas."],
    ["¿Por qué son paralelas?", [["Miramos cuánto sube cada recta por unidad.", r`c_v = 2;\quad p = 2`], ["Con la misma subida, mantenemos siempre la distancia.", r`C_T - I = 2000`]], "Suben al mismo ritmo y nunca se juntan."],
  ]),
  ejercicio(10, "ingenieros", [
    ["¿No faltan datos?", [["Contamos los datos de la fórmula.", r`Q_0,\ C_F,\ p,\ c_v`], ["Tenemos tres y nos falta uno.", r`10\,000;\quad 100\,000;\quad 40`]], "Con tres de los cuatro se saca el que falta."],
    ["¿Los 10 € son el coste variable?", [["Los 10 € son el margen: lo que nos queda de cada venta.", r`p - c_v = 10`], ["Al precio le quitamos ese margen.", r`40 - 10 = 30`]], "No: son el margen. El coste variable es 30 €."],
    ["¿Se puede saber sin calcular?", [["En el punto muerto igualamos ingresos y costes.", r`p \cdot Q_0 = C_T`], ["Dividimos los dos lados entre la cantidad.", r`p = \dfrac{C_T}{Q_0} = C_{Me}`]], "Sí: en el punto muerto el coste medio es siempre el precio."],
  ]),
  ejercicio(11, "veinte-por-ciento", [
    ["¿Por qué cambiar los costes fijos?", [["Queremos que solo nos quede lo que conocemos.", r`Q_0 = 0{,}2\,Q`], ["Los fijos los escribimos con el punto muerto.", r`C_F = (p - c_v)\,Q_0`]], "Para que desaparezcan los datos que no nos dan."],
    ["¿Cómo se va el margen?", [["Lo sacamos factor común abajo.", r`(p - c_v)(Q - Q_0)`], ["Lo tenemos arriba y abajo, y lo tachamos.", r`\dfrac{(p - c_v)\,Q}{(p - c_v)(Q - Q_0)}`]], "Multiplica a todo, así que se simplifica."],
    ["¿Puedo comprobarlo con números?", [["Inventamos una empresa con ventas de 100 y punto muerto de 20.", r`m = 1 \Rightarrow C_F = 20`], ["Calculamos su apalancamiento.", r`\dfrac{100}{100 - 20} = 1{,}25`]], "Sí, y sale lo mismo con cualquier margen."],
  ]),
  ejercicio(12, "perdidas-500", [
    ["¿Por qué queda 2500 más 500?", [["Escribimos la pérdida como un beneficio negativo.", r`-500 = 2500 - C_F`], ["Al despejar sumamos los 500.", r`C_F = 2500 + 500 = 3000`]], "El margen no llega a los fijos por 500 €."],
    ["¿Hay un camino más corto?", [["Vemos cuántos márgenes faltan para cubrir la pérdida.", r`\dfrac{500}{5} = 100`], ["Los sumamos a las 500 unidades.", r`500 + 100 = 600`]], "Sí: 100 unidades más llegan justo al punto muerto."],
    ["¿Por qué en el dibujo los costes son planos?", [["No conocemos el precio ni el coste variable, solo su resta.", r`p - c_v = 5`], ["Dibujamos el margen total frente a los fijos.", r`5Q \text{ y } 3000`]], "Es el mismo dibujo restando el coste variable a las dos rectas."],
    ["¿Ese 3 es mucho?", [["Vemos cuánto pueden caer las ventas hasta el punto muerto.", r`\dfrac{900 - 600}{900} \approx 33\,\%`], ["Lo comparamos con el inverso del apalancamiento.", r`\dfrac{1}{3} \approx 33\,\%`]], "Si las ventas caen un tercio, se queda sin beneficio."],
  ]),
  ejercicio(13, "componente", [
    ["¿Con 2000 ya hay beneficio?", [["Calculamos con 2000 justos.", r`1000 \cdot 2000 - 2\,000\,000 = 0`]], "Todavía no: hay que vender más de 2000."],
    ["¿Por qué queda 4 entre 2?", [["Calculamos el margen total: 4 millones.", r`1000 \cdot 4000 = 4\,000\,000`], ["Le restamos los 2 millones de fijos.", r`4 - 2 = 2`]], "Arriba el margen total y abajo el beneficio, en millones."],
    ["¿Un −100 % es quedarse a cero?", [["Al beneficio le quitamos el 100 % de sí mismo.", r`2 - 2 = 0\ \text{millones}`]], "Sí: desaparece, pero todavía no hay pérdidas."],
    ["¿Y si bajan más de la mitad?", [["Quedaríamos a la izquierda del punto muerto.", r`Q < 2000`], ["Tendríamos pérdidas.", r`B < 0`]], "Desde ahí empieza a perder dinero."],
  ]),
  ejercicio(14, "procesos-ab", [
    ["¿Dónde está el precio?", [["Lo tenemos en los dos beneficios.", r`30Q - C_{TA} = 30Q - C_{TB}`], ["Se nos va de los dos lados.", r`C_{TA} = C_{TB}`]], "Al ser el mismo, no influye en la elección."],
    ["¿Cómo recuerdo cuál conviene?", [["Probamos con una cantidad muy pequeña, como cero.", r`5000 < 25\,000`], ["Con cero gana A, así que lo elegimos para cantidades pequeñas.", r`Q < 2000 \Rightarrow A`]], "Con poca producción gana quien tiene menos fijos."],
    ["¿Menor umbral es mejor proceso?", [["Con B necesitamos vender más para empezar a ganar.", r`1250 > 500`], ["Pero desde 2000 unidades con B ganamos más.", r`B_B > B_A`]], "Es más seguro, pero no siempre es el que más gana."],
    ["¿Qué tiene que ver con ser flexible?", [["Suponemos que las ventas caen un 10 %.", r`A: -13\,\%;\quad B: -27\,\%`], ["Con A notamos menos la caída.", r`1{,}33 < 2{,}67`]], "A menor apalancamiento, mejor se adapta a los cambios."],
  ]),
  ejercicio(15, "gerente", [
    ["¿El punto muerto decide por sí solo?", [["Con él sabemos desde cuándo se gana.", r`4000 < 5714`], ["Nos falta comparar los beneficios con la venta prevista.", r`Q = 10\,000`]], "No: hay que mirar qué pasa con 10 000 unidades."],
    ["¿De dónde salen los 30 000 €?", [["Calculamos el beneficio de cada uno.", r`7 \cdot 10\,000 - 40\,000 = 30\,000`], ["Con B nos sale lo mismo.", r`5 \cdot 10\,000 - 20\,000 = 30\,000`]], "Del margen total menos los costes fijos."],
    ["¿Por qué se prefiere el menor?", [["Si vendemos un 10 % menos, A cae más.", r`2{,}33 \cdot 10 \approx 23\,\%`], ["Con B perdemos menos.", r`1{,}67 \cdot 10 \approx 17\,\%`]], "Con el mismo beneficio, menos riesgo."],
    ["¿Puedo calcularlo sin apalancamiento?", [["Usamos la fórmula del beneficio con 11 000.", r`7 \cdot 11\,000 - 40\,000 = 37\,000`], ["Hacemos lo mismo con B.", r`5 \cdot 11\,000 - 20\,000 = 35\,000`]], "Sí, y tiene que dar lo mismo."],
    ["¿Por qué sube tanto?", [["Pasamos de 5 € de margen a 10 €.", r`25 - 15 = 10`], ["Duplicamos el margen total sin tocar los fijos.", r`100\,000 - 20\,000 = 80\,000`]], "Cada euro de precio va entero al beneficio."],
    ["¿Hasta dónde podrían bajar las ventas?", [["Igualamos el beneficio de B a los 30 000 € de A.", r`10Q - 20\,000 = 30\,000`], ["Despejamos.", r`Q = 5000`]], "Hasta 5000 unidades, B sigue sin ser peor que A."],
  ]),
  ejercicio(16, "mando", [
    ["¿Comprar no tiene costes fijos?", [["Al comprar pagamos solo lo que pedimos.", r`C_T = 9Q`], ["Si no pedimos nada, no pagamos nada.", r`9 \cdot 0 = 0`]], "No: su recta sale de cero."],
    ["¿Cuánto cuesta cada mando fabricado?", [["Dividimos el total entre los mandos.", r`\dfrac{28\,200}{8000} \approx 3{,}53\ \text{€}`]], "Unos 3,53 €, mucho menos que 9 €."],
    ["¿De dónde sale el 6?", [["Pasamos los 3Q al otro lado.", r`9Q - 3Q = 4200`], ["Es lo que ahorramos en cada mando.", r`9 - 3 = 6\ \text{€}`]], "Es el ahorro por unidad: hacen falta 700 para pagar los fijos."],
  ]),
  ejercicio(17, "astilleros", [
    ["¿Puedo trabajar en millones?", [["Dividimos todo entre un millón.", r`700\,000 = 0{,}7\ \text{millones}`], ["Obtenemos los mismos barcos.", r`\dfrac{50}{0{,}5} = \dfrac{50\,000\,000}{500\,000} = 100`]], "Sí, si se cambian todos los datos a la vez."],
    ["¿Es el corte de ingresos y costes?", [["Aquí igualamos los costes de dos empresas.", r`C_{TA} = C_{TB}`], ["En el punto muerto igualamos ingresos y costes de una.", r`I = C_T`]], "No: es otro corte distinto."],
    ["¿Por qué las dos ganan 50 millones?", [["Calculamos cada beneficio con 200 barcos.", r`0{,}5 \cdot 200 - 50 = 50`], ["Con B obtenemos lo mismo.", r`0{,}4 \cdot 200 - 30 = 50`]], "Porque con 200 tienen el mismo coste y venden al mismo precio."],
    ["¿Cuánto dinero es un 120 % más?", [["Lo aplicamos a los 50 millones.", r`50 \cdot 1{,}2 = 60`], ["Se lo sumamos.", r`50 + 60 = 110\ \text{millones}`]], "La A pasa de 50 a 110 millones de euros."],
  ]),
  ejercicio(18, "objetivos", [
    ["¿No es un problema de calidad?", [["El mueble que llega cumple lo que esperamos.", renglones("producto: bien")], ["Lo que no cumplimos es la fecha.", renglones("entrega: tarde")]], "La calidad es del producto; aquí falla la entrega."],
    ["¿Tardar un año no es plazo?", [["El plazo lo medimos desde que alguien pide el producto.", renglones("pedido a entrega")], ["Aquí hablamos de cambiar lo que se fabrica.", renglones("modelo viejo a modelo nuevo")]], "Cambiar de producto con rapidez es flexibilidad."],
    ["¿Es calidad interna o externa?", [["Comparamos la bombilla con su diseño.", renglones("diseño: que se encienda")], ["Vemos que no lo cumple: falla la interna.", renglones("y también la externa")]], "Interna, y además el cliente queda descontento."],
    ["¿Más caro no significa mejor?", [["Leemos que la pieza es la misma.", renglones("misma pieza; doble gasto")]], "Aquí no: gasta más para llegar a lo mismo."],
  ]),
  ejercicio(19, "que-sistema", [
    ["¿Por qué no es en masa?", [["En masa contamos unidades separadas.", renglones("coches; lavadoras")], ["La electricidad la medimos como un flujo.", renglones("kWh")]], "Porque no hay unidades sueltas y no se detiene."],
    ["¿Y si se construyen varios estadios?", [["Cada uno lo tratamos como una obra distinta.", renglones("otro terreno; otro diseño")]], "Serían varios proyectos."],
    ["¿Una guitarra no es un proyecto?", [["Una guitarra la encargamos a una persona en su taller.", renglones("pieza pequeña; pocas tareas")], ["En un proyecto coordinamos muchas tareas y equipos.", renglones("obra grande y larga")]], "No: es una pieza pequeña hecha con oficio."],
    ["¿Y si hay lavadoras blancas y grises?", [["La cadena y las tareas las dejamos igual.", renglones("solo cambia el color")]], "Sigue siendo producción en masa."],
    ["¿5000 carteles no son producción en masa?", [["Al terminar cambiamos las planchas y la tinta.", renglones("folletos; ajuste; carteles")], ["Después hacemos otro encargo distinto.", renglones("tanda a tanda")]], "Lo que decide es que se cambia de producto entre tandas."],
  ]),
  ejercicio(20, "jit-vf", [
    ["¿Mínimo quiere decir cero?", [["Dejamos lo justo para que el flujo no se pare.", renglones("una caja entre puestos")]], "Es la meta a la que se acerca, no siempre un cero exacto."],
    ["¿No necesita gente cualificada?", [["Sí, pero le pedimos que sepa hacer varias tareas.", renglones("máquina; calidad; mantenimiento")], ["A un especialista le daríamos solo una.", renglones("una tarea")]], "Cualificada sí; especializada en una sola tarea, no."],
    ["¿Qué tiene que ver con los lotes?", [["Suponemos que ajustar cuesta 3 horas.", renglones("10 piezas: no compensa")], ["Con 3 minutos podemos cambiar a menudo.", renglones("10 piezas: compensa")]], "Sin un ajuste rápido no hay lotes pequeños."],
    ["¿Y si de repente piden el doble?", [["Reforzamos la célula con más operarios.", renglones("más personas en la U")], ["También podemos hacer horas extra.", renglones("capacidad pico")]], "Se cambia el ritmo en vez de tirar de un almacén."],
  ]),
  ejercicio(21, "cuello-botella", [
    ["¿Por qué 60 entre el tiempo?", [["Una hora la medimos como 60 minutos.", r`1\ \text{h} = 60\ \text{min}`], ["Vemos cuántas veces cabe el tiempo de una silla.", r`\dfrac{60}{5} = 12`]], "Da las sillas que caben en una hora."],
    ["¿No se suman los tiempos?", [["Tenemos los tres puestos trabajando a la vez, con sillas distintas.", renglones("una se corta y otra se pinta")], ["La suma nos da lo que tarda una silla en salir.", r`3 + 5 + 4 = 12\ \text{min}`]], "La suma mide el tiempo de una silla, no el ritmo del taller."],
    ["¿Y si mejoro el corte?", [["Suponemos que cortar pasa a 30 sillas por hora.", renglones("30; 12; 15")], ["El mínimo nos sigue saliendo 12.", renglones("12 sillas/h")]], "No cambia nada: solo se acumulan piezas cortadas."],
    ["¿Por qué no llega a 24?", [["Al pintar solo podemos con 15 sillas por hora.", r`15 < 24`], ["Ahora buscamos ahí la siguiente mejora.", renglones("cuello: pintar")]], "Al resolver un cuello de botella aparece el siguiente."],
  ]),
  ejercicio(22, "localizacion", [
    ["¿El transporte es un coste variable?", [["Pagamos por cada unidad que se lleva.", r`2\ \text{€} \cdot Q`]], "Sí: crece con las unidades."],
    ["¿Es como elegir entre dos procesos?", [["En los dos casos igualamos dos rectas de coste.", r`C_F + c_v\,Q`], ["En uno pagamos más fijos y en el otro, más variable.", renglones("ciudad; pueblo")]], "Es el mismo problema con otro nombre."],
    ["¿De dónde sale 61 000?", [["Sustituimos 5000 en el coste del pueblo.", r`36\,000 + 5 \cdot 5000 = 61\,000`], ["Hacemos lo mismo con el de la ciudad.", r`60\,000 + 2 \cdot 5000 = 70\,000`]], "De poner 5000 en cada fórmula."],
    ["¿Solo cuentan los costes?", [["Miramos también los criterios intangibles.", renglones("formación; calidad de vida")], ["Los usamos cuando las cuentas salen parecidas.", renglones("cerca de 8000 unidades")]], "Es el primer paso; después se valoran los demás."],
  ]),
  ejercicio(23, "que-planta", [
    ["¿Qué pasa si falla la etiquetadora?", [["Las botellas las movemos en fila.", renglones("llenar; tapar; etiquetar")], ["Si un puesto se para, paramos la línea.", renglones("0 botellas/h")]], "Se detiene todo: es el punto débil de la línea."],
    ["¿Y si se fabricara por bloques?", [["Los bloques los haríamos en talleres con otra distribución.", renglones("bloques: funcional")], ["El casco lo uniríamos en el dique.", renglones("barco: posición fija")]], "Se combinan, pero el barco entero sigue quieto."],
    ["¿No se pierde tiempo moviendo piezas?", [["Sí: cada pieza la llevamos de una sección a otra.", renglones("torno; fresa; torno")], ["A cambio podemos hacer cualquier pieza.", renglones("flexibilidad")]], "Es el precio de la flexibilidad."],
    ["¿En qué se diferencia de la línea?", [["En la célula hacemos una familia de piezas, no un solo modelo.", renglones("lotes pequeños")], ["La entrada y la salida las ponemos juntas.", renglones("una persona; varias máquinas")]], "Es una línea corta, doblada y con operarios que rotan."],
  ]),
];

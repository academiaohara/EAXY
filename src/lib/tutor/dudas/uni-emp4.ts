import { renglones } from "@/components/lesson/notebook/uni-emp/tema4";
import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

/**
 * illi university; Empresa: dudas de alumno de cada ejercicio del cuaderno `emp4-ejercicios` (Tema 4, decisiones de
 * inversión y financiación; `ejercicios/uni-emp/FinanzasEjercicios.tsx`). Una duda por paso, en orden.
 * Cómo se escriben: `docs/tutor-dudas.md`.
 */

const COURSE = "Ingeniería; Empresa";
const r = String.raw;

/** [pregunta, pasos de la explicación (frase y cuenta), conclusión] */
type D = [string, [string, string?][], string];

const ejercicio = (index: number, slug: string, dudas: D[]): ExerciseDoubts => ({
  id: `uemp4-${slug}`,
  setId: "emp4-ejercicios",
  index,
  course: COURSE,
  sections: dudas.map(([question, pasos, result], k) => {
    const doubt: Doubt = {
      id: `uemp4-${slug}-${k + 1}`,
      question,
      steps: pasos.map(([say, tex]): DoubtStep => ({ say, ...(tex ? { tex } : {}) })),
      result: { say: result },
    };
    return { at: k + 1, doubts: [doubt] };
  }),
});

export const DUDAS_UNI_EMP4: ExerciseDoubts[] = [
  ejercicio(0, "afirmaciones", [
    ["¿Y si el cliente no paga nunca?", [["Mientras confiemos en cobrar, lo mantenemos en el activo.", renglones("clientes: 500 €")], ["Si lo damos por perdido, lo quitamos y apuntamos una pérdida.", renglones("clientes: 0 €; pérdida: 500 €")]], "Sigue sin ser pasivo: la empresa no debe nada."],
    ["¿Dónde está entonces ese dinero?", [["Miramos el activo: ahí vemos en qué se gastó.", renglones("máquina; existencias; caja")], ["En la derecha solo decimos de quién es.", renglones("reservas: de los socios")]], "Puede no quedar ni un euro en la caja."],
    ["¿No es un solo préstamo?", [["Lo partimos por fechas de pago.", renglones("total 6000 €; este año 1000 €")], ["Ponemos cada parte en su masa.", renglones("corriente: 1000 €", "no corriente: 5000 €")]], "Es un contrato, pero ocupa dos partidas del balance."],
    ["¿Y el coche del dueño del concesionario?", [["Si lo usamos para trabajar, dura varios años.", renglones("coche de empresa: no corriente")], ["Si lo vendemos, es mercancía.", renglones("coche en venta: existencias")]], "Depende del uso, no del objeto."],
    ["¿Y si lo compra a crédito?", [["Sumamos el ordenador al activo y la deuda al pasivo.", renglones("activo + 900 €; pasivo + 900 €")], ["Restamos y no notamos cambios.", r`PN = (A + 900) - (P + 900) = A - P`]], "El patrimonio neto tampoco cambia."],
  ]),
  ejercicio(1, "taller", [
    ["¿Un préstamo no es pasivo?", [["Miramos quién presta: es la empresa, y le deben 5000 € a ella.", renglones("trabajador debe a empresa")], ["Como tardaremos más de un año en cobrarlo, es no corriente.", renglones("activo no corriente: 5000 €")]], "Es un derecho de cobro: va en el activo."],
    ["¿Las acciones no son una inversión a largo plazo?", [["Leemos para qué las tiene: quiere venderlas pronto.", renglones("vender pronto: corriente")], ["Si las quisiéramos conservar años, irían arriba.", renglones("conservar: no corriente")]], "Por eso suman en el activo corriente."],
    ["¿La Seguridad Social pendiente es un gasto?", [["El gasto ya lo contamos al trabajar los empleados.", renglones("gasto: en el resultado")], ["Lo que queda por pagar lo ponemos como deuda.", renglones("pasivo corriente: 750 €")]], "En el balance aparece la deuda, no el gasto."],
    ["¿De dónde sale 183 750?", [["Sumamos las dos partes del activo.", r`126\,750 + 57\,000 = 183\,750\ \text{€}`]], "Es el activo total."],
    ["¿Y si hubiera reservas?", [["Las tendríamos que restar también.", r`\text{capital} = PN - \text{reservas} - \text{resultado}`], ["Aquí no nos dan ninguna: valen 0.", r`148\,000 - 0 - 6000 = 142\,000\ \text{€}`]], "Solo queda restar el beneficio."],
    ["¿Una liquidez de casi 10 es buena?", [["Tenemos de sobra para pagar.", r`57\,000 > 5750`], ["Pero vemos 34 000 € parados en el banco.", renglones("bancos: 34 000 €")]], "No hay riesgo, pero ese dinero podría rendir más."],
    ["¿Por qué no se divide entre el activo?", [["Hay autores que lo hacen, y nos sale otro número.", r`\frac{35\,750}{183\,750} \approx 0{,}19`], ["En esta asignatura comparamos el pasivo con el patrimonio neto.", r`\frac{P}{PN} \approx 0{,}24`]], "Di siempre qué ratio usas."],
  ]),
  ejercicio(2, "operaciones", [
    ["¿Por qué cambia de sitio una deuda que no se ha pagado?", [["Cada año nos acercamos a la fecha de pago.", renglones("antes: 13 meses; ahora: 11 meses")], ["Al bajar de un año, la pasamos a corto plazo.", renglones("no corriente a corriente: 1000 €")]], "La deuda total es la misma."],
    ["¿Y si hubiera estado asegurado?", [["El seguro nos pagaría y tendríamos un derecho de cobro.", renglones("edificio − 10 000; seguro + 10 000")]], "No habría pérdida, solo un cambio de activo."],
    ["¿Comprar a crédito no es un gasto?", [["Lo comprado lo tenemos en el almacén.", renglones("existencias + 5000")], ["Lo contaremos como coste al venderlo.", renglones("vender: existencias − coste")]], "Todavía no se ha consumido nada."],
    ["¿Por qué no se suma 2000 al resultado?", [["Para cobrar 2000 hemos entregado algo que costó 1000.", r`2000 - 1000 = 1000\ \text{€}`]], "Solo la diferencia es beneficio."],
    ["¿Cómo queda la caja en 3000?", [["Seguimos sus dos movimientos.", r`3000 - 2000 + 2000 = 3000\ \text{€}`]], "Sale lo de la compra y entra lo de la venta."],
    ["¿Se puede poner un número negativo?", [["Las pérdidas las restamos dentro del patrimonio neto.", r`1000 - 10\,000 = -9000`], ["Los socios tenemos menos que al empezar.", r`58\,000 - 9000 = 49\,000`]], "Sí: un resultado negativo resta."],
    ["¿Por qué son 7000 y 4000?", [["Sumamos a los proveedores la compra a crédito.", r`2000 + 5000 = 7000`], ["Y añadimos a las otras deudas la parte que ha pasado a corto.", r`3000 + 1000 = 4000`]], "Son los saldos nuevos del pasivo corriente."],
  ]),
  ejercicio(3, "salarios", [
    ["¿Y si se paga el día 5 del mes siguiente?", [["El gasto lo dejamos en noviembre, que es cuando trabajó.", renglones("noviembre: gasto")], ["El pago lo ponemos en diciembre.", renglones("diciembre: pago")]], "Ya no coincidirían."],
    ["¿Y el sueldo normal de diciembre?", [["Ese lo tratamos como en noviembre.", renglones("gasto 1000 €; pago 1000 €")], ["Sumamos el adelanto al pago.", r`1000 + 500 = 1500\ \text{€}`]], "En diciembre salen 1500 € y se gastan 1000."],
    ["¿Qué era el adelanto en el balance?", [["Hasta enero, el empleado nos debe trabajo.", renglones("activo corriente: 500 €")], ["En enero lo consumimos y desaparece.", renglones("anticipo: 0 €")]], "Era un derecho de la empresa."],
    ["¿Hay gasto aunque no pague?", [["Hemos consumido un mes de trabajo.", renglones("gasto: 1000 €")], ["Lo debido lo ponemos en el pasivo corriente.", renglones("salarios pendientes: 1000 €")]], "Sí: el gasto no espera al pago."],
    ["¿Por qué no son 2000 de gasto?", [["La mitad del pago corresponde a febrero, y ya la contamos.", renglones("febrero: 1000 €; marzo: 1000 €")], ["Contarla otra vez nos duplicaría el gasto.", r`1000 \neq 2000`]], "En marzo solo se ha trabajado un mes."],
  ]),
  ejercicio(4, "lamparas", [
    ["¿Por qué no resto directamente?", [["Si restamos, cargamos el coste de las 25.", r`3000 - 2250 = 750\ \text{€}`], ["Pero solo hemos vendido 20.", r`25 - 20 = 5\ \text{en la tienda}`]], "Faltaría contar las 5 que quedan."],
    ["¿Por qué a 90 y no a 150?", [["Todavía no las hemos vendido.", renglones("precio de venta: no es seguro")], ["Las valoramos por lo que costaron.", r`5 \cdot 90 = 450\ \text{€}`]], "El beneficio se apunta al vender, no antes."],
    ["¿Y si hubiera menos que al empezar?", [["La variación nos saldría negativa.", r`E_f - E_i < 0`], ["Habríamos consumido también lo que ya estaba.", renglones("coste mayor que las compras")]], "Restaría del beneficio."],
    ["¿Hay una forma más corta?", [["Calculamos lo que ganamos en cada lámpara.", r`150 - 90 = 60\ \text{€}`], ["Multiplicamos por las vendidas.", r`20 \cdot 60 = 1200\ \text{€}`]], "Sí, y da lo mismo: 1200 €."],
  ]),
  ejercicio(5, "resultado", [
    ["¿Las facturas por cobrar no son ingresos?", [["Ya las contamos dentro de las ventas.", renglones("ventas: cobradas y sin cobrar")], ["Si las sumamos, las contamos dos veces.", r`10\,570\,000 + 3\,200\,000`]], "Son la parte de las ventas que falta por cobrar."],
    ["¿Qué pasa si las dos fueran iguales?", [["La variación nos daría 0.", r`E_f - E_i = 0`], ["Entonces restaríamos las compras tal cual.", r`\text{consumo} = \text{compras}`]], "No habría nada que corregir."],
    ["¿El transporte no va con las compras?", [["Puede ir ahí si nos dicen que es de las compras.", renglones("transporte de compras")], ["En los dos casos lo restamos.", r`BAT\ \text{no cambia}`]], "Aquí el resultado es el mismo."],
    ["¿Por qué se suma la variación?", [["Restamos el consumo, y dentro va restando la variación.", r`-(C - \Delta E) = -C + \Delta E`]], "Menos por menos: suma."],
    ["¿Es BAIT o BAT?", [["No vemos intereses en la lista.", r`\text{intereses} = 0`], ["Entonces los dos nos dan lo mismo.", r`BAT = BAIT - 0`]], "Aquí coinciden."],
  ]),
  ejercicio(6, "saldos", [
    ["¿Los programas informáticos no son un gasto?", [["Los usamos varios años: son una inversión.", renglones("activo no corriente: 2000")], ["Solo gastaríamos su amortización.", renglones("aquí no hay amortización")]], "Van al balance."],
    ["¿Y si no me dan las iniciales?", [["Nos faltaría un dato para saber el consumo.", r`2000 + E_i - 3000`], ["Con cada valor tendríamos otro beneficio.", r`E_i = 0 \Rightarrow BAT = 4000`]], "No se puede calcular: hay que decirlo."],
    ["¿Restar los pagos a proveedores?", [["Los 3000 son lo que debemos, no un gasto.", renglones("proveedores: pasivo corriente")], ["El gasto lo tenemos ya en las compras.", renglones("compras: 2000")]], "No: sería contarlo dos veces."],
    ["¿Por qué son dos millones?", [["Los datos los tenemos en miles de euros.", r`2000 \cdot 1000 = 2\,000\,000\ \text{€}`]], "Hay que mirar siempre la unidad del enunciado."],
  ]),
  ejercicio(7, "asesoria", [
    ["¿Las existencias no entran?", [["Las vendemos dentro del año: son activo corriente.", renglones("existencias: 12 000, corriente")], ["El 20 % lo aplicamos solo a lo no corriente.", r`0{,}2 \cdot 5000`]], "No se amortizan."],
    ["¿Los intereses son sobre toda la deuda?", [["El enunciado nos dice el pasivo no corriente.", r`0{,}05 \cdot 6000 = 300`], ["Los proveedores no nos cobran intereses.", renglones("pasivo corriente: 0")]], "Solo sobre el préstamo."],
    ["¿Por qué no quito aquí los intereses?", [["En el BAIT medimos el negocio, sin mirar la deuda.", r`BAIT = 5300`], ["Los restamos en el paso siguiente.", r`5300 - 300 = 5000`]], "La «I» de BAIT son los intereses."],
    ["¿Para qué separar el BAIT y el BAT?", [["Con el BAIT calculamos la rentabilidad económica.", r`R_e = \frac{5300}{20\,000} = 26{,}5\ \%`], ["Con el BAT calculamos la de los socios.", r`R_f = \frac{BAT}{FP}`]], "Cada uno sirve para una rentabilidad."],
    ["¿El impuesto se aplica sobre las ventas?", [["Lo calculamos sobre lo ganado.", r`0{,}25 \cdot 5000 = 1250`]], "Sobre el BAT, nunca sobre las ventas."],
    ["¿Los 5000 no deberían bajar con la amortización?", [["Entendemos que 5000 es el valor que tienen al final del año.", renglones("valor a 31 de diciembre: 5000")], ["Por eso no los tocamos, y el balance nos cuadra.", r`5000 + 15\,000 = 20\,000`]], "Es la forma en que lo plantea la hoja de problemas."],
    ["¿Por qué el impuesto es pasivo?", [["Lo debemos a Hacienda y aún no lo hemos pagado.", renglones("Hacienda: 1250")], ["Lo pagaremos dentro del año.", renglones("pasivo corriente")]], "Es una deuda a corto plazo."],
    ["¿Es bueno un margen tan grande?", [["Podemos pagar sin problemas.", r`\frac{15\,000}{3250} \approx 4{,}6`], ["Pero tenemos 12 000 en existencias.", renglones("si no se venden, no hay dinero")]], "Es seguro si las existencias se venden bien."],
  ]),
  ejercicio(8, "robo", [
    ["¿Un robo es un gasto?", [["Perdemos dinero sin recibir nada a cambio.", renglones("tesorería − 500")], ["Lo contamos como pérdida del año.", renglones("resultado − 500")]], "Sí, un gasto excepcional."],
    ["¿Por qué no baja 500 el resultado?", [["Al ganar menos, pagamos menos impuesto.", r`0{,}25 \cdot 500 = 125`], ["Restamos el efecto de los dos.", r`500 - 125 = 375`]], "El beneficio neto baja 375."],
    ["¿El activo no corriente cambia?", [["Solo nos han robado dinero.", renglones("ANC: 5000, igual")], ["Restamos en la tesorería.", r`1000 - 500 = 500`]], "No: solo baja el corriente."],
    ["¿Puedo comprobar el patrimonio neto?", [["Sumamos el capital, las reservas y el resultado nuevo.", r`3000 + 4000 + 3375 = 10\,375`]], "Sí: tiene que dar lo mismo."],
    ["¿Por qué baja 375 y no 500?", [["El activo corriente nos baja 500.", r`15\,000 - 14\,500 = 500`], ["Pero también debemos 125 menos.", r`500 - 125 = 375`]], "Porque el pasivo corriente también baja."],
  ]),
  ejercicio(9, "margen-rotacion", [
    ["¿Una rotación de 0,5 es mala?", [["Tardamos dos años en vender lo que vale el activo.", r`\frac{1}{0{,}5} = 2\ \text{años}`], ["Lo compensamos con el margen.", r`20\ \%`]], "No es mala si el margen es alto."],
    ["¿Con un 2 % se puede vivir?", [["Ganamos 2 céntimos por euro, pero vendemos mucho.", r`0{,}02 \cdot 2\,000\,000 = 40\,000\ \text{€}`]], "Sí, si se vende muchas veces."],
    ["¿Lo puedo hacer de una vez?", [["Dividimos el BAIT entre el activo.", r`\frac{40\,000}{400\,000} = 10\ \%`]], "Sí, y sirve de comprobación."],
    ["¿Por qué mejora más el supermercado?", [["El punto lo ganamos en cada vuelta.", r`1\ \% \cdot 5 = 5\ \text{puntos}`], ["En la joyería solo damos media vuelta.", r`1\ \% \cdot 0{,}5 = 0{,}5\ \text{puntos}`]], "La rotación multiplica la mejora."],
  ]),
  ejercicio(10, "inversor", [
    ["¿Qué hago con i si no hay deuda?", [["Multiplicamos el paréntesis por 0.", r`(R_e - i) \cdot \frac{0}{20\,000} = 0`]], "No hace falta conocerlo."],
    ["¿Se puede calcular sin la fórmula?", [["Aplicamos el rendimiento al dinero invertido.", r`0{,}2 \cdot 20\,000 = 4000\ \text{€}`]], "Sí: sin intereses, es lo mismo."],
    ["¿De dónde salen esos 10 puntos de más?", [["El préstamo nos rinde 4000 € y nos cuesta 2000.", r`4000 - 2000 = 2000\ \text{€}`], ["Los comparamos con lo que pusimos.", r`\frac{2000}{20\,000} = 10\ \%`]], "De lo que sobra después de pagar al banco."],
    ["¿Tengo que devolver también los 20 000?", [["Sí, pero al devolverlos bajamos la deuda, no el beneficio.", renglones("devolver: pago, no gasto")]], "El beneficio solo descuenta los intereses."],
    ["¿Y si rinde menos del 5 %?", [["Probamos con el 3 %.", r`0{,}03 + (0{,}03 - 0{,}1) \cdot 1 = -0{,}04`], ["Perderíamos el 4 % de lo que pusimos.", r`-0{,}04 \cdot 20\,000 = -800\ \text{€}`]], "Habría pérdidas, aunque la inversión rinda algo."],
  ]),
  ejercicio(11, "fabrica", [
    ["¿Por qué no resto los intereses aquí?", [["En el BAIT dejamos los intereses sin restar.", r`BAIT = 1000\ \text{€}`], ["Los quitamos después.", r`BAT = 1000 - 200`]], "Se restan al pasar al BAT."],
    ["¿El margen y la rentabilidad económica son lo mismo?", [["Los unimos con la rotación.", r`R_e = \text{margen} \cdot \text{rotación}`], ["Aquí la tenemos igual a 1.", r`\frac{4000}{4000} = 1`]], "No: aquí coinciden de casualidad."],
    ["¿El 10 % es de todo el activo?", [["Solo pagamos intereses por lo prestado.", r`0{,}1 \cdot 2000 = 200\ \text{€}`]], "No: solo de los fondos ajenos."],
    ["¿Sale igual con la otra fórmula?", [["Sustituimos con FA/FP igual a 1.", r`0{,}25 + (0{,}25 - 0{,}1) \cdot 1 = 0{,}4`]], "Sí: 40 %."],
    ["¿Hasta qué interés sería positivo?", [["Comparamos con lo que rinde el activo.", r`i < 25\ \%`], ["Si fuera del 25 %, nos daría igual endeudarnos.", r`R_f = R_e = 25\ \%`]], "Mientras el interés sea menor del 25 %."],
  ]),
  ejercicio(12, "tipo-apalancamiento", [
    ["¿Por qué uso los fondos propios?", [["La rentabilidad financiera la medimos sobre lo de los socios.", r`R_f = \frac{BAT}{FP}`]], "Al despejar, el BAT sale de multiplicar por ellos."],
    ["¿No hay impuestos en esa diferencia?", [["Entre el BAIT y el BAT solo quitamos intereses.", r`BAT = BAIT - \text{intereses}`]], "Los impuestos vienen después."],
    ["¿Por qué se divide entre 0,16?", [["Escribimos cómo salen los intereses.", r`0{,}16 \cdot FA = 200`], ["Despejamos la deuda.", r`FA = \frac{200}{0{,}16}`]], "Es deshacer un porcentaje."],
    ["¿No bastaba con saber que el 24 % es alto?", [["Necesitamos compararlo con la económica.", r`24\ \%\ \text{y}\ 22{,}86\ \%`]], "Sin ella no se sabe el signo."],
    ["¿Por qué sube tan poco?", [["Tenemos muy poca deuda.", r`\frac{1250}{7500} \approx 0{,}17`], ["La diferencia nos llega multiplicada por ese número.", r`6{,}86 \cdot 0{,}17 \approx 1{,}14\ \text{puntos}`]], "La palanca es corta."],
  ]),
  ejercicio(13, "rotacion", [
    ["¿Por qué no es 0,4?", [["El 0,4 lo comparamos con el activo, no con lo propio.", r`\frac{FA}{A} = 0{,}4`], ["Dividimos entre el 60 % que es propio.", r`\frac{0{,}4}{0{,}6} = \frac{2}{3}`]], "La fórmula pide FA entre FP."],
    ["¿Qué quiere decir «supera en 6 puntos»?", [["Restamos los dos porcentajes.", r`R_e - i = 0{,}06`]], "Es justo el paréntesis de la fórmula."],
    ["¿Qué significa 0,4375?", [["Por cada 100 € de activo vendemos 43,75 € al año.", r`0{,}4375 \cdot 100 = 43{,}75\ \text{€}`]], "Es un negocio con mucha inversión."],
    ["¿Compruebo el resultado?", [["Sustituimos todo en la fórmula.", r`0{,}21 + (0{,}21 - 0{,}15) \cdot \frac{2}{3} = 0{,}25`]], "Sale el 25 % del enunciado."],
  ]),
  ejercicio(14, "negativo", [
    ["¿Por qué la deuda es el 60 %?", [["Los fondos propios son el 40 %; restamos para tener el resto.", r`100 - 40 = 60\ \%`]], "Lo que no es propio es ajeno."],
    ["¿Por qué −0,06 y no 0,06?", [["El enunciado nos dice que la económica es mayor.", r`R_e = R_f + 0{,}06`], ["Pasamos restando.", r`R_f - R_e = -0{,}06`]], "La financiera queda por debajo."],
    ["¿Podía saber ya que era negativo?", [["Sí: si la financiera es menor, la deuda nos resta.", r`R_f < R_e \Rightarrow R_e < i`]], "El dato de los 6 puntos ya lo dice."],
    ["¿Qué son u.m.?", [["Escribimos «unidades monetarias» cuando no importa la moneda.", renglones("u.m. = unidades monetarias")]], "Pueden ser euros o miles de euros."],
    ["¿Compruebo los 12?", [["Restamos los intereses al BAIT.", r`60 - 0{,}16 \cdot 300 = 60 - 48 = 12`]], "Coincide."],
  ]),
  ejercicio(15, "despejar", [
    ["¿Necesito el activo para esto?", [["No: lo tenemos arriba y abajo, y se va.", r`\frac{0{,}375 \cdot A}{0{,}625 \cdot A}`]], "Con los porcentajes basta."],
    ["¿Qué dato es el 0,242?", [["Pasamos la rentabilidad financiera a tanto por uno.", r`24{,}2\ \% = 0{,}242`]], "Es la financiera, y la incógnita es la económica."],
    ["¿De dónde sale 1,6?", [["Quitamos el paréntesis.", r`R_e + 0{,}6 \cdot R_e - 0{,}078`], ["Juntamos los dos términos.", r`1 + 0{,}6 = 1{,}6`]], "De sumar R_e y 0,6 veces R_e."],
    ["¿Por qué no uso los 120 000?", [["Calculamos la parte que pusieron los socios.", r`0{,}625 \cdot 120\,000 = 75\,000\ \text{€}`]], "La financiera se mide sobre lo propio."],
    ["¿Cómo salen los 4,2 puntos?", [["Multiplicamos la ventaja por la deuda.", r`(20 - 13) \cdot 0{,}6 = 4{,}2`]], "Es el efecto de la palanca."],
  ]),
  ejercicio(16, "operadora", [
    ["¿Cómo sé que es el BAT?", [["Leemos bien: los gastos llevan los intereses dentro.", renglones("gastos de explotación e intereses")], ["Al restarlos todos, ya hemos quitado los intereses.", r`BAT = 55\,000\ \text{€}`]], "Solo falta el impuesto."],
    ["¿La deuda es todo el pasivo?", [["El enunciado nos da un interés para la deuda, y lo aplicamos a todo el pasivo.", r`0{,}04 \cdot 250\,000`]], "Sí, porque no separa otra cosa."],
    ["¿Por qué se suman?", [["Queremos el beneficio como si no hubiera deuda.", r`BAIT = BAT + \text{intereses}`]], "Se deshace una resta ya hecha."],
    ["¿De dónde sale 950 000?", [["Sumamos los fondos propios y los ajenos.", r`700\,000 + 250\,000 = 950\,000\ \text{€}`]], "Es el activo total."],
    ["¿Por qué el efecto es pequeño?", [["Tenemos poca deuda y poca diferencia.", r`(6{,}84 - 4) \cdot \frac{250}{700} \approx 1{,}02`]], "Solo suma un punto."],
  ]),
  ejercicio(17, "minera", [
    ["¿Por qué se divide la venta entre la rotación?", [["Partimos de la definición.", r`\text{rotación} = \frac{V}{A}`], ["Despejamos el activo.", r`A = \frac{V}{\text{rotación}}`]], "Con más rotación hace falta menos activo."],
    ["¿Por qué restar sirve?", [["Todo el activo lo pagamos con fondos propios o ajenos.", r`A = FP + FA`]], "Lo que no es deuda es de los socios."],
    ["¿En qué unidad está?", [["Trabajamos en millones de principio a fin.", r`1{,}68\ \text{millones} = 1\,680\,000\ \text{€}`]], "Todo en millones de euros."],
    ["¿Cómo puede ser 14 % con un 6,44 %?", [["La diferencia es pequeña, pero la multiplicamos por mucho.", r`6{,}44 + 1{,}44 \cdot 5{,}25 = 14`]], "La deuda es más de cinco veces lo propio."],
    ["¿Más deuda haría negativa la palanca?", [["Por sí sola, no: el signo lo vemos en otra resta.", r`R_e - i = 1{,}44 > 0`], ["Pero con tanta deuda el banco nos subiría el tipo.", r`i > 6{,}44\ \% \Rightarrow \text{negativo}`]], "El peligro es que suba el interés o baje el rendimiento."],
  ]),
  ejercicio(18, "fuentes", [
    ["¿Y un préstamo pequeño cada año?", [["Tendríamos que saber la cantidad y pedirlo cada vez.", renglones("préstamo: importe fijo")], ["Con la línea sacamos y devolvemos cuando queremos.", renglones("crédito: hasta un límite")]], "Serviría, pero es menos flexible."],
    ["¿No sale más caro que comprarlo?", [["A veces sí, pero no inmovilizamos el dinero.", renglones("cuotas en vez de un gran pago")], ["Y al final podemos cambiarlo.", renglones("opción de compra")]], "Se paga por esa libertad."],
    ["¿El factor acepta cualquier cliente?", [["Antes de comprarla, el factor mira quién nos debe.", renglones("cliente dudoso: comisión alta o rechazo")]], "No: si el riesgo es alto, cobra más o no lo compra."],
    ["¿Y si no hay beneficios?", [["Sin beneficio no podemos guardar nada.", renglones("beneficio 0: reservas 0")]], "Habría que buscar socios o deuda."],
    ["¿Por qué quedaría negativo?", [["El local lo tenemos años: es activo no corriente.", renglones("activo corriente: igual")], ["La deuda la sumamos al pasivo corriente.", r`FM = AC - PC`]], "Sube lo que se debe pronto y no lo que se cobra pronto."],
  ]),
  ejercicio(19, "cuadro", [
    ["¿No se llama amortización a otra cosa?", [["Usamos la misma palabra para dos ideas.", renglones("préstamo: devolver una parte", "máquina: perder valor")]], "Aquí es devolver el préstamo."],
    ["¿Los intereses son 5 % de la cuota?", [["Los calculamos sobre lo que debemos.", r`0{,}05 \cdot 20\,000 = 1000\ \text{€}`]], "No: sobre la deuda pendiente."],
    ["¿De dónde salen los 16 000?", [["Ya hemos devuelto una parte.", r`20\,000 - 4000 = 16\,000\ \text{€}`]], "Es lo que queda por devolver."],
    ["¿No suelen ser iguales las cuotas?", [["En muchas hipotecas sí: cada mes pagamos lo mismo.", renglones("cuota constante: otro sistema")], ["Aquí repartimos igual la devolución, no la cuota.", renglones("devolución constante: 4000 €")]], "Son dos sistemas distintos. Lee cuál pide."],
    ["¿Devolver el dinero no es un gasto?", [["Baja la caja y nos baja la deuda igual.", renglones("caja − 4000; deuda − 4000")]], "No: el patrimonio neto no cambia."],
  ]),
  ejercicio(20, "maquina", [
    ["¿Por qué A no se divide?", [["Lo pagamos hoy: ya está en euros de hoy.", r`\frac{A}{(1 + i)^0} = A`]], "El momento 0 no se descuenta."],
    ["¿Por qué 1,15?", [["Sumamos 1 a la tasa en tanto por uno.", r`1 + 0{,}15 = 1{,}15`]], "Es lo que se multiplica el dinero en un año."],
    ["¿Qué son esos 3126,9 €?", [["Los ganamos después de sacar un 15 % al dinero.", r`VAN = 3126{,}9\ \text{€ de hoy}`]], "Es la ganancia extra, en euros de hoy."],
    ["¿Dónde está el límite?", [["Buscamos la tasa que anula el VAN, entre las dos.", r`15\ \% < TIR < 20\ \%`], ["Probando, nos acercamos.", r`TIR \approx 19{,}5\ \%`]], "Hacia el 19,5 %: es la TIR."],
  ]),
  ejercicio(21, "solo-devuelve", [
    ["¿El último no lleva exponente 2?", [["Contamos los años que esperamos, no los cobros.", r`\text{año 3} \Rightarrow (1 + i)^3`]], "Lleva un 3, aunque sea el segundo cobro."],
    ["¿Pierde 4899 € de verdad?", [["En dinero contante recuperamos lo mismo.", r`60\,000 + 15\,000 = 75\,000`], ["Pero dejamos de ganar el 5 % mientras tanto.", r`VAN \approx -4899{,}6\ \text{€}`]], "Es lo que se pierde frente a la alternativa."],
    ["¿Cómo se me ocurre probar con 0?", [["Sumamos los flujos sin descontar y los comparamos con A.", r`75\,000 = 75\,000`]], "Si coinciden, la TIR es 0 sin más cuentas."],
    ["¿No se recupera en el año 3?", [["Sin actualizar, sí: llegamos justo.", r`60\,000 + 0 + 15\,000 = 75\,000`], ["Actualizando, nos faltan 4899,6 €.", r`70\,100{,}5 < 75\,000`]], "Depende del método; con flujos actualizados, nunca."],
  ]),
  ejercicio(22, "opciones", [
    ["¿El desembolso va en los pagos?", [["No: lo ponemos aparte, en el momento 0.", r`A = 10\,000\ \text{€}`], ["En cada año solo contamos sus cobros y pagos.", r`7000 - 3000 = 4000`]], "Si no, se contaría dos veces."],
    ["¿Puedo sacar factor común?", [["Sí, porque los cuatro flujos los tenemos iguales.", r`4000 \cdot \left(\frac{1}{1{,}08} + \frac{1}{1{,}08^2} + \frac{1}{1{,}08^3} + \frac{1}{1{,}08^4}\right)`]], "Solo en la opción A."],
    ["¿Por qué gana B si empieza peor?", [["Sumamos lo que cobra en total.", r`3000 + 4000 + 5000 + 6000 = 18\,000`], ["Lo comparamos con A.", r`4 \cdot 4000 = 16\,000`]], "Cobra más, y el 8 % no llega a comerse la ventaja."],
    ["¿Cómo se prueba una tasa?", [["Calculamos el VAN con una y miramos el signo.", r`VAN > 0 \Rightarrow \text{subimos la tasa}`], ["Si sale negativo, la bajamos.", r`VAN < 0 \Rightarrow \text{la bajamos}`]], "En la hoja de cálculo lo hace la función TIR."],
    ["¿De dónde sale 7133,1?", [["Sumamos los dos primeros flujos actualizados.", r`3703{,}7 + 3429{,}4 = 7133{,}1`]], "Es lo recuperado en dos años."],
    ["¿Cuál se recupera antes?", [["Miramos cuánto nos sobra al tercer año.", r`308{,}4 > 176{,}3`]], "A, por poco, pero las dos en el mismo año."],
  ]),
  ejercicio(23, "fisher", [
    ["¿Por qué llamar x a 1 + i?", [["Así nos queda una ecuación más corta.", r`\frac{4800}{1 + i} = \frac{4800}{x}`]], "Al final se deshace: i = x − 1."],
    ["¿Con i = 0 solo hay que sumar?", [["Sí: dividimos entre 1 y nada cambia.", r`4800 + 4200 - 6600 = 2400`]], "Es la ganancia sin tener en cuenta el tiempo."],
    ["¿De dónde sale 3900?", [["Restamos los dos desembolsos.", r`10\,500 - 6600 = 3900`], ["Y restamos los flujos de cada año.", r`6600 - 4800 = 1800; \quad 6600 - 4200 = 2400`]], "Es el proyecto «B menos A»."],
    ["¿Y la otra solución?", [["Nos sale negativa.", r`x \approx -0{,}51`], ["Con ella tendríamos una tasa menor que −100 %.", r`i \approx -1{,}51`]], "No tiene sentido: se descarta."],
    ["¿Por qué B tiene menos TIR si gana más?", [["Comparamos lo ganado con lo invertido.", r`\frac{2700}{10\,500} < \frac{2400}{6600}`], ["Gana más euros, pero ponemos muchos más.", r`10\,500 > 6600`]], "La TIR mide porcentaje, no euros."],
    ["¿Y si la tasa es del 20 %?", [["Estamos a la derecha del corte y entre las dos TIR.", r`16{,}7\ \% < 20\ \% < 24\ \%`], ["Con B perderíamos.", r`VAN_A > 0; \quad VAN_B < 0`]], "Solo interesa A."],
  ]),
];

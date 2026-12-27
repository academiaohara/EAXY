"use client";

import { Balance, CAL, Hoja } from "../../uni-emp/dibujo";
import { FisherFigure } from "../../uni-emp/D09Tir";
import { renglones } from "../../uni-emp/tema4";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec, type ExerciseStep } from "../ExerciseSheet";

/**
 * University; Empresa; Tema 4 Decisiones de inversión y financiación: ejercicios agrupados por tipo de problema. Los que
 * llevan `source` son de la hoja de problemas o del examen final, sin decir de dónde. Dudas en
 * `src/lib/tutor/dudas/uni-emp4.ts`; las cuentas se recalculan en `notebook-uni-emp4.test.tsx`.
 */

const r = String.raw;
const s = (tex: string, say: string, part?: string): ExerciseStep => ({ tex, say, ...(part ? { part } : {}) });
const conFigura = (step: ExerciseStep): ExerciseStep => ({ ...step, fig: { from: 0 } });

const PATRIMONIO = "Patrimonio y balance";
const RESULTADO = "Gastos, pagos y resultado";
const RENTABILIDAD = "Rentabilidades y apalancamiento";
const FUENTES = "Fuentes de financiación";
const INVERSION = "VAN, TIR y plazo de recuperación";
const HOJA = "Hoja de problemas";
const EXAMEN = "Examen final";

export const EXERCISES: ExerciseSpec[] = [
  // ── Patrimonio y balance ────────────────────────────────────────────────
  {
    title: "Cinco afirmaciones sobre el patrimonio",
    level: "basico",
    lesson: 1,
    kind: PATRIMONIO,
    statement: "Verdadero o falso, y por qué: a) las facturas que nos deben los clientes son pasivo, porque son deudas; b) las reservas son el dinero que la empresa tiene guardado en el banco; c) un préstamo a 6 años del que este año vence una parte se reparte entre pasivo corriente y no corriente; d) los coches que tiene a la venta un concesionario son activo corriente; e) si una empresa compra un ordenador al contado, su patrimonio neto baja.",
    steps: [
      s(renglones("clientes: nos deben = activo corriente"), "a) Falsa: son deudas de otros con la empresa, un derecho de cobro."),
      s(renglones("reservas: de quién es; caja: dónde está"), "b) Falsa: son beneficios no repartidos. Pueden estar invertidos en máquinas o en existencias."),
      s(renglones("vence este año: corriente", "vence después: no corriente"), "c) Verdadera: cada parte va a su masa, según su vencimiento."),
      s(renglones("coche para vender: existencias"), "d) Verdadera: no se usan, se venden dentro del año."),
      s(renglones("ordenador + 900 €; caja − 900 €"), "e) Falsa: un activo se cambia por otro del mismo valor."),
    ],
    answer: "a) F; b) F; c) V; d) V; e) F",
  },
  {
    title: "El balance de un taller metálico",
    level: "medio",
    lesson: 2,
    kind: PATRIMONIO,
    source: HOJA,
    statement: "Un taller tiene a final de año, en euros: edificio, 75 000; vehículos, 40 000; mobiliario, 6750; préstamo a largo plazo concedido a un trabajador, 5000; mercancías, 10 000; clientes, 8000; acciones compradas para vender pronto, 4000; bancos, 34 000; caja, 1000; préstamo bancario a largo plazo, 30 000; proveedores, 3000; salarios pendientes de pago, 2000; cuotas pendientes a la Seguridad Social, 750. El beneficio del año es de 6000 €. Elabora el balance, calcula el capital aportado por el propietario y analiza la liquidez y el endeudamiento.",
    steps: [
      s(r`ANC = 75\,000 + 40\,000 + 6750 + 5000 = 126\,750\ \text{€}`, "Sumamos lo que se queda más de un año, también el préstamo al trabajador."),
      s(r`AC = 10\,000 + 8000 + 4000 + 34\,000 + 1000 = 57\,000\ \text{€}`, "Sumamos lo que se convierte en dinero dentro del año."),
      s(r`P = PNC + PC = 30\,000 + (3000 + 2000 + 750) = 35\,750\ \text{€}`, "Sumamos las deudas, a largo y a corto plazo."),
      conFigura(s(r`PN = A - P = 183\,750 - 35\,750 = 148\,000\ \text{€}`, "El patrimonio neto sale por diferencia.")),
      s(r`\text{capital} = PN - \text{resultado} = 148\,000 - 6000 = 142\,000\ \text{€}`, "Dentro del patrimonio neto están el capital y el beneficio del año."),
      s(r`FM = AC - PC = 57\,000 - 5750 = 51\,250\ \text{€}; \quad \frac{AC}{PC} = \frac{57\,000}{5750} \approx 9{,}91`, "El activo corriente cubre casi diez veces las deudas a corto plazo."),
      s(r`\frac{P}{PN} = \frac{35\,750}{148\,000} \approx 0{,}24`, "Por cada euro propio hay 24 céntimos prestados: poca deuda."),
    ],
    answer: "Capital: 142 000 €; fondo de maniobra: 51 250 €; liquidez 9,91; endeudamiento 0,24",
  },
  {
    title: "Cinco operaciones y un balance nuevo",
    level: "reto",
    lesson: 2,
    kind: PATRIMONIO,
    source: HOJA,
    statement: "Balance de partida, en euros. Activo: ordenadores, 29 000; edificios, 50 000; existencias, 10 000; clientes, 8000; caja, 3000. Patrimonio neto y pasivo: capital, 50 000; reservas, 8000; préstamos a largo plazo, 10 000; otras deudas a largo plazo, 27 000; proveedores, 2000; otras deudas a corto plazo, 3000. Durante el año: 1) compra existencias al contado por 2000 €; 2) 1000 € de los préstamos a largo plazo pasan a vencer en menos de un año; 3) se quema un edificio sin asegurar valorado en 10 000 €; 4) compra existencias a crédito por 5000 €; 5) vende al contado por 2000 € existencias que costaron 1000 €. Haz el balance final.",
    steps: [
      s(renglones("1) existencias + 2000; caja − 2000", "2) préstamos a largo − 1000; deudas a corto + 1000"), "Las dos primeras operaciones cambian una partida por otra: el patrimonio neto no se mueve."),
      s(renglones("3) edificios − 10 000; resultado − 10 000"), "El incendio destruye un activo y nadie lo paga: es una pérdida."),
      s(renglones("4) existencias + 5000; proveedores + 5000"), "La compra a crédito sube el activo y la deuda a la vez."),
      s(renglones("5) caja + 2000; existencias − 1000; resultado + 1000"), "En la venta entra más de lo que sale del almacén: la diferencia es beneficio."),
      s(r`A = 29\,000 + 40\,000 + 16\,000 + 8000 + 3000 = 96\,000\ \text{€}`, "Sumamos el activo con los saldos nuevos."),
      s(r`PN = 50\,000 + 8000 - 9000 = 49\,000\ \text{€}`, "En el patrimonio neto entra el resultado: 1000 de la venta menos 10 000 del incendio."),
      s(r`PN + P = 49\,000 + (9000 + 27\,000) + (7000 + 4000) = 96\,000\ \text{€}`, "Añadimos el pasivo no corriente y el corriente: el balance cuadra."),
    ],
    answer: "Total: 96 000 €; resultado: −9000 €; patrimonio neto: 49 000 €",
  },
  // ── Gastos, pagos y resultado ───────────────────────────────────────────
  {
    title: "¿Gasto, pago o las dos cosas?",
    level: "basico",
    lesson: 3,
    kind: RESULTADO,
    source: HOJA,
    statement: "Un empleado gana 1000 € al mes. Di cuánto hay de gasto y cuánto de pago por su sueldo en cada caso: a) en noviembre se le paga el sueldo a final de mes; b) en diciembre, además de lo normal, se le adelanta la mitad del sueldo de enero; c) en enero se le paga el resto; d) en febrero la empresa no le paga; e) en marzo se le paga ese mes y lo que se le debía.",
    steps: [
      s(renglones("noviembre: gasto 1000 €; pago 1000 €"), "a) Trabaja y cobra el mismo mes: coinciden."),
      s(renglones("adelanto: gasto 0 €; pago 500 €"), "b) El adelanto es dinero que sale por un trabajo que aún no ha hecho: solo es un pago."),
      s(renglones("enero: gasto 1000 €; pago 500 €"), "c) En enero se consume un mes entero de trabajo, aunque la mitad ya esté pagada."),
      s(renglones("febrero: gasto 1000 €; pago 0 €"), "d) El trabajo se ha hecho: hay gasto, y la empresa queda a deber 1000 €."),
      s(renglones("marzo: gasto 1000 €; pago 2000 €"), "e) Pagar la deuda de febrero no es un gasto nuevo."),
    ],
    answer: "Gasto: 1000 € cada mes trabajado; pagos: 1000; 500 de adelanto; 500; 0; 2000 €",
  },
  {
    title: "Las lámparas que quedan en la tienda",
    level: "basico",
    lesson: 3,
    kind: RESULTADO,
    source: HOJA,
    statement: "Una tienda abre sin existencias. Compra 25 lámparas a 90 € y vende 20 a 150 €. ¿Cuánto ha ganado con ellas?",
    steps: [
      s(r`\text{ventas} = 20 \cdot 150 = 3000\ \text{€}; \quad \text{compras} = 25 \cdot 90 = 2250\ \text{€}`, "Calculamos lo que se ha vendido y lo que se ha comprado."),
      s(r`E_f = 5 \cdot 90 = 450\ \text{€}`, "Valoramos las 5 que quedan a su precio de coste."),
      s(r`\text{beneficio} = \text{ventas} - \text{compras} + (E_f - E_i)`, "Sumamos la variación de existencias: lo que sigue en el almacén no se ha consumido."),
      s(r`\text{beneficio} = 3000 - 2250 + (450 - 0) = 1200\ \text{€}`, "Sustituimos. Es lo mismo que 20 lámparas por 60 € de ganancia en cada una."),
    ],
    answer: "1200 €",
  },
  {
    title: "El resultado antes de impuestos",
    level: "medio",
    lesson: 3,
    kind: RESULTADO,
    source: HOJA,
    statement: "Saldos de una empresa al final del año, en euros: ventas, 10 570 000; compras, 4 800 000; existencias al principio del año, 3 400 000; existencias en el inventario final, 3 750 000; cuentas bancarias, 1 400 000; nómina del personal, 1 900 000; facturas pendientes de cobro, 3 200 000; alquiler del local, 600 000; agua, gas y electricidad, 195 000; transporte, 650 000. Calcula el resultado antes de impuestos.",
    steps: [
      s(renglones("bancos; facturas por cobrar: al balance"), "Apartamos las dos partidas que son activo. No son ingresos ni gastos del año."),
      s(r`\Delta E = E_f - E_i = 3\,750\,000 - 3\,400\,000 = 350\,000\ \text{€}`, "Hay más existencias que al empezar: esa parte de las compras no se ha consumido."),
      s(r`\text{otros gastos} = 1\,900\,000 + 600\,000 + 195\,000 + 650\,000 = 3\,345\,000\ \text{€}`, "Sumamos personal, alquiler, suministros y transporte."),
      s(r`BAT = \text{ventas} - \text{compras} + \Delta E - \text{otros gastos}`, "Escribimos la cuenta en letras."),
      s(r`BAT = 10\,570\,000 - 4\,800\,000 + 350\,000 - 3\,345\,000 = 2\,775\,000\ \text{€}`, "Sustituimos y operamos."),
    ],
    answer: "2 775 000 €",
  },
  {
    title: "Beneficio a partir de una lista de saldos",
    level: "medio",
    lesson: 3,
    kind: RESULTADO,
    source: EXAMEN,
    statement: "Una empresa tiene a final de año estos saldos, en miles de euros: caja, 2000; compras, 2000; facturas pendientes de cobro, 1000; deudas con proveedores, 3000; capital social, 2000; ventas, 6000; alquileres, 1000; salarios y Seguridad Social, 2000; existencias finales, 3000; equipos y programas informáticos, 2000. Las existencias al empezar el año eran 2000. ¿Cuál es el beneficio antes de impuestos? No hay intereses ni amortización.",
    steps: [
      s(renglones("resultado: ventas; compras; alquileres; salarios", "balance: caja; clientes; proveedores; capital; equipos"), "Separamos las partidas de resultado de las de balance."),
      s(r`\text{consumo} = \text{compras} + E_i - E_f = 2000 + 2000 - 3000 = 1000`, "Se compró por 2000, pero 1000 se han quedado en el almacén."),
      s(r`BAT = \text{ventas} - \text{consumo} - \text{alquileres} - \text{salarios}`, "Restamos a las ventas todos los gastos del año."),
      s(r`BAT = 6000 - 1000 - 1000 - 2000 = 2000\ \text{miles de €}`, "Sustituimos: dos millones de euros."),
    ],
    answer: "2 000 000 €",
  },
  {
    title: "Una asesoría: resultado, balance y fondo de maniobra",
    level: "reto",
    lesson: 3,
    kind: RESULTADO,
    source: HOJA,
    statement: "Partidas de una asesoría a 31 de diciembre, en miles de euros: ventas, 24 000; compras, el 25 % de las ventas; vehículos, 200; préstamo a largo plazo, 6000; existencias, 12 000, las mismas que al empezar el año; edificios, 2200; tesorería, 1000; capital, 3000; proveedores, 1000; salarios, 5000; alquileres, 3000; maquinaria, 1400; software, 200; suministros, 2000; publicidad, 1700; equipos informáticos, 600; reservas, 4000; amortización del año, el 20 % del activo no corriente; intereses, el 5 % del pasivo no corriente; clientes, 2000; salarios pendientes de pago, 1000; mobiliario, 400. El impuesto es del 25 % y aún no se ha pagado. Calcula el resultado, el balance y el fondo de maniobra.",
    steps: [
      s(r`ANC = 200 + 2200 + 1400 + 200 + 600 + 400 = 5000`, "Sumamos el activo no corriente, que hace falta para la amortización."),
      s(r`\text{compras} = 0{,}25 \cdot 24\,000 = 6000; \quad \text{amort.} = 0{,}2 \cdot 5000 = 1000; \quad \text{intereses} = 0{,}05 \cdot 6000 = 300`, "Calculamos los tres gastos que vienen en porcentaje."),
      s(r`BAIT = 24\,000 - 6000 - 5000 - 3000 - 2000 - 1700 - 1000 = 5300`, "Restamos los gastos de explotación. Las existencias no cambian, así que no corrigen nada."),
      s(r`BAT = BAIT - \text{intereses} = 5300 - 300 = 5000`, "Restamos los intereses."),
      s(r`BN = BAT - 0{,}25 \cdot BAT = 5000 - 1250 = 3750`, "Restamos el impuesto: 1250 que se deben a Hacienda."),
      s(r`A = ANC + AC = 5000 + (12\,000 + 2000 + 1000) = 20\,000`, "Sumamos el activo."),
      conFigura(s(r`PN = 3000 + 4000 + 3750 = 10\,750; \quad PNC = 6000; \quad PC = 1000 + 1000 + 1250 = 3250`, "El resultado entra en el patrimonio neto, y el impuesto, en el pasivo corriente. Suman 20 000: cuadra.")),
      s(r`FM = AC - PC = 15\,000 - 3250 = 11\,750`, "Restamos el pasivo corriente al activo corriente: hay margen de sobra."),
    ],
    answer: "Resultado: 3750; total del balance: 20 000; fondo de maniobra: 11 750 (miles de €)",
  },
  {
    title: "Un robo justo antes de cerrar el año",
    level: "medio",
    lesson: 3,
    kind: RESULTADO,
    source: HOJA,
    statement: "Una asesoría iba a cerrar el año, en miles de euros, con un activo de 20 000, del que 15 000 es corriente; un pasivo no corriente de 6000; un pasivo corriente de 3250, con 1250 del impuesto; un BAT de 5000 y un impuesto del 25 %. El último día le roban 500 en efectivo, sin seguro. ¿Cómo quedan el resultado, el balance y el fondo de maniobra?",
    steps: [
      s(r`BAT = 5000 - 500 = 4500`, "El robo es una pérdida: baja el beneficio antes de impuestos."),
      s(r`\text{impuesto} = 0{,}25 \cdot 4500 = 1125; \quad BN = 4500 - 1125 = 3375`, "Con menos beneficio se paga menos impuesto: 125 menos."),
      s(r`A = 20\,000 - 500 = 19\,500; \quad AC = 14\,500`, "Desaparecen 500 de la tesorería."),
      s(r`PC = 3250 - 125 = 3125; \quad PN = A - P = 19\,500 - 6000 - 3125 = 10\,375`, "Baja la deuda con Hacienda, y el patrimonio neto sale por diferencia."),
      s(r`FM = AC - PC = 14\,500 - 3125 = 11\,375`, "El fondo de maniobra baja 375, lo mismo que el beneficio neto."),
    ],
    answer: "BN: 3375; activo: 19 500; patrimonio neto: 10 375; fondo de maniobra: 11 375 (miles de €)",
  },
  // ── Rentabilidades y apalancamiento ─────────────────────────────────────
  {
    title: "Una joyería y un supermercado",
    level: "basico",
    lesson: 4,
    kind: RENTABILIDAD,
    statement: "Una joyería tiene un activo de 400 000 €, vende 200 000 € al año y su BAIT es de 40 000 €. Un supermercado tiene el mismo activo, vende 2 000 000 € y su BAIT es también de 40 000 €. Calcula el margen, la rotación y la rentabilidad económica de los dos. Si cada uno sube su margen un punto, ¿quién mejora más?",
    steps: [
      s(r`\text{margen} = \frac{BAIT}{V} = \frac{40\,000}{200\,000} = 0{,}2; \quad \text{rotación} = \frac{V}{A} = \frac{200\,000}{400\,000} = 0{,}5`, "Calculamos los dos factores de la joyería: 20 % de margen y media vuelta al año."),
      s(r`\text{margen} = \frac{40\,000}{2\,000\,000} = 0{,}02; \quad \text{rotación} = \frac{2\,000\,000}{400\,000} = 5`, "Hacemos lo mismo con el supermercado: 2 % y 5 vueltas."),
      s(r`R_e = 0{,}2 \cdot 0{,}5 = 0{,}02 \cdot 5 = 0{,}1 = 10\ \%`, "Multiplicamos: rinden lo mismo por caminos opuestos."),
      s(r`0{,}21 \cdot 0{,}5 = 10{,}5\ \%; \quad 0{,}03 \cdot 5 = 15\ \%`, "Subimos un punto cada margen. Con mucha rotación, el mismo punto pesa diez veces más."),
    ],
    answer: "Los dos rinden el 10 %; mejora más el supermercado, hasta el 15 %",
  },
  {
    title: "20 000 € propios y un préstamo",
    level: "basico",
    lesson: 5,
    kind: RENTABILIDAD,
    source: HOJA,
    statement: "Una persona invierte 20 000 € propios. a) Si la inversión rinde el 20 %, ¿cuáles son la rentabilidad económica, la financiera y el beneficio? b) ¿Y si añade un préstamo de 20 000 € al 10 % y todo rinde el 20 %? c) ¿Y si, con el préstamo, la inversión solo rinde el 5 %?",
    steps: [
      s(r`R_f = R_e + (R_e - i) \cdot \frac{FA}{FP} = 0{,}2 + 0 = 20\ \%`, "Sin deuda, FA = 0 y las dos rentabilidades coinciden.", "a) Sin deuda"),
      s(r`BAT = R_f \cdot FP = 0{,}2 \cdot 20\,000 = 4000\ \text{€}`, "El beneficio es ese porcentaje de lo que puso."),
      s(r`R_f = 0{,}2 + (0{,}2 - 0{,}1) \cdot \frac{20\,000}{20\,000} = 0{,}3 = 30\ \%`, "Cada euro prestado rinde el 20 % y cuesta el 10 %: la diferencia es para el dueño.", "b) Con deuda, rinde el 20 %"),
      s(r`BAT = 0{,}3 \cdot 20\,000 = 6000\ \text{€}`, "Gana 2000 € más con el mismo dinero propio."),
      s(r`R_f = 0{,}05 + (0{,}05 - 0{,}1) \cdot 1 = 0; \quad BAT = 0\ \text{€}`, "Ahora la inversión gana 2000 € y el banco se lleva justo 2000 €: no queda nada.", "c) Con deuda, rinde el 5 %"),
    ],
    answer: "a) 20 %; 20 %; 4000 €; b) 20 %; 30 %; 6000 €; c) 5 %; 0 %; 0 €",
  },
  {
    title: "Rentabilidades y apalancamiento de una fábrica",
    level: "medio",
    lesson: 5,
    kind: RENTABILIDAD,
    source: EXAMEN,
    statement: "Una empresa tiene un activo de 4000 €, financiado a partes iguales con recursos propios y ajenos. Los ajenos cuestan el 10 % al año. Gasta 2000 € en salarios y 1000 € en el alquiler de la nave, y vende 200 unidades a 20 €. Calcula el margen, la rentabilidad económica y la financiera. ¿Cómo es el apalancamiento?",
    steps: [
      s(r`V = 200 \cdot 20 = 4000\ \text{€}; \quad BAIT = 4000 - 2000 - 1000 = 1000\ \text{€}`, "Calculamos las ventas y les restamos los gastos de explotación."),
      s(r`\text{margen} = \frac{BAIT}{V} = \frac{1000}{4000} = 25\ \%; \quad R_e = \frac{BAIT}{A} = \frac{1000}{4000} = 25\ \%`, "Coinciden porque las ventas son iguales al activo: la rotación es 1."),
      s(r`BAT = BAIT - i \cdot FA = 1000 - 0{,}1 \cdot 2000 = 800\ \text{€}`, "Restamos los intereses de los 2000 € prestados."),
      s(r`R_f = \frac{BAT}{FP} = \frac{800}{2000} = 40\ \%`, "Dividimos entre los 2000 € de los socios."),
      s(r`R_e = 25\ \% > i = 10\ \% \Rightarrow R_f > R_e`, "El activo rinde más de lo que cuesta la deuda: el apalancamiento es positivo."),
    ],
    answer: "Margen: 25 %; económica: 25 %; financiera: 40 %; apalancamiento positivo",
  },
  {
    title: "Calcular la deuda a partir de los intereses",
    level: "medio",
    lesson: 5,
    kind: RENTABILIDAD,
    source: HOJA,
    statement: "Los fondos propios de una empresa son 7500 € y su rentabilidad financiera, el 24 %. Los beneficios antes de intereses e impuestos son 2000 € y la deuda cuesta el 16 %. ¿Qué tipo de apalancamiento tiene?",
    steps: [
      s(r`BAT = R_f \cdot FP = 0{,}24 \cdot 7500 = 1800\ \text{€}`, "Despejamos el BAT de la rentabilidad financiera."),
      s(r`\text{intereses} = BAIT - BAT = 2000 - 1800 = 200\ \text{€}`, "La diferencia entre los dos beneficios es lo que se paga por la deuda."),
      s(r`FA = \frac{\text{intereses}}{i} = \frac{200}{0{,}16} = 1250\ \text{€}`, "Si 200 € son el 16 % de la deuda, la deuda es esta."),
      s(r`R_e = \frac{BAIT}{FP + FA} = \frac{2000}{8750} \approx 0{,}2286 = 22{,}86\ \%`, "Sumamos los fondos para tener el activo y calculamos la rentabilidad económica."),
      s(r`22{,}86\ \% > 16\ \% \Rightarrow R_f > R_e`, "El activo rinde más de lo que cuesta la deuda."),
    ],
    answer: "Apalancamiento positivo: la económica, 22,86 %, supera el coste del 16 %",
  },
  {
    title: "La rotación, a partir de la rentabilidad financiera",
    level: "medio",
    lesson: 5,
    kind: RENTABILIDAD,
    source: HOJA,
    statement: "La rentabilidad financiera de una empresa es del 25 %. La económica supera en 6 puntos al coste de la deuda, y el 40 % del activo se financia con fondos ajenos. El margen es del 48 %. ¿Cuál es la rotación de los activos? ¿Qué significa su apalancamiento?",
    steps: [
      s(r`\frac{FA}{FP} = \frac{0{,}4 \cdot A}{0{,}6 \cdot A} = \frac{2}{3}`, "Si el 40 % es ajeno, el 60 % es propio. El activo se simplifica."),
      s(r`R_e = R_f - (R_e - i) \cdot \frac{FA}{FP} = 0{,}25 - 0{,}06 \cdot \frac{2}{3} = 0{,}21`, "Despejamos la rentabilidad económica: el paréntesis ya lo da el enunciado."),
      s(r`\text{rotación} = \frac{R_e}{\text{margen}} = \frac{0{,}21}{0{,}48} = 0{,}4375`, "La rentabilidad económica es margen por rotación: despejamos."),
      s(r`i = R_e - 0{,}06 = 0{,}15`, "La deuda cuesta el 15 % y el activo rinde el 21 %. Endeudarse sube lo que ganan los socios."),
    ],
    answer: "Rotación: 0,4375 veces al año; apalancamiento positivo",
  },
  {
    title: "Cuando la deuda resta",
    level: "reto",
    lesson: 5,
    kind: RENTABILIDAD,
    source: HOJA,
    statement: "Una empresa tiene 300 u.m. de deuda al 16 %. Los fondos propios son el 40 % de los recursos totales. Su rentabilidad económica es 6 puntos mayor que la financiera. Calcula el beneficio antes de impuestos y, si el margen es del 25 %, las ventas.",
    steps: [
      s(r`0{,}6 \cdot A = 300 \Rightarrow A = 500; \quad FP = 0{,}4 \cdot 500 = 200`, "La deuda es el 60 % restante: de ahí salen el activo y los fondos propios."),
      s(r`R_f - R_e = (R_e - i) \cdot \frac{FA}{FP} \Rightarrow -0{,}06 = (R_e - 0{,}16) \cdot \frac{300}{200}`, "La financiera es la menor, así que la diferencia va con signo menos."),
      s(r`R_e = 0{,}16 - \frac{0{,}06}{1{,}5} = 0{,}12; \quad R_f = 0{,}12 - 0{,}06 = 0{,}06`, "Despejamos. El activo rinde el 12 % y la deuda cuesta el 16 %."),
      s(r`BAT = R_f \cdot FP = 0{,}06 \cdot 200 = 12\ \text{u.m.}`, "Calculamos lo que queda para los socios."),
      s(r`BAIT = R_e \cdot A = 60; \quad V = \frac{BAIT}{\text{margen}} = \frac{60}{0{,}25} = 240\ \text{u.m.}`, "Para las ventas usamos el BAIT, que es el que va en el margen."),
    ],
    answer: "BAT: 12 u.m.; ventas: 240 u.m.; apalancamiento negativo",
  },
  {
    title: "Despejar la rentabilidad económica",
    level: "medio",
    lesson: 5,
    kind: RENTABILIDAD,
    source: HOJA,
    statement: "El 37,5 % de los recursos de una empresa es deuda al 13 %. Su rentabilidad financiera es del 24,2 % y el total de sus recursos, 120 000 €. a) Calcula la rentabilidad económica y el beneficio antes de impuestos. b) Explica el apalancamiento.",
    steps: [
      s(r`\frac{FA}{FP} = \frac{0{,}375}{0{,}625} = 0{,}6`, "Dividimos los dos pesos: 37,5 % ajeno y 62,5 % propio."),
      s(r`0{,}242 = R_e + (R_e - 0{,}13) \cdot 0{,}6`, "Sustituimos en la fórmula de la rentabilidad financiera."),
      s(r`1{,}6 \cdot R_e = 0{,}242 + 0{,}078 = 0{,}32 \Rightarrow R_e = 0{,}2 = 20\ \%`, "Agrupamos y despejamos."),
      s(r`BAT = R_f \cdot FP = 0{,}242 \cdot (0{,}625 \cdot 120\,000) = 0{,}242 \cdot 75\,000 = 18\,150\ \text{€}`, "Multiplicamos por los fondos propios, no por el total."),
      s(r`20\ \% > 13\ \% \Rightarrow R_f - R_e = 4{,}2\ \text{puntos}`, "Cada euro prestado rinde 7 céntimos más de lo que cuesta: los socios ganan 4,2 puntos extra."),
    ],
    answer: "Económica: 20 %; BAT: 18 150 €; apalancamiento positivo",
  },
  {
    title: "Una operadora con los intereses dentro de los gastos",
    level: "medio",
    lesson: 5,
    kind: RENTABILIDAD,
    source: HOJA,
    statement: "Una operadora de telefonía tiene un patrimonio neto de 700 000 € y un pasivo de 250 000 €. Factura 300 000 € y sus gastos de explotación e intereses suman 245 000 €. El interés de la deuda es del 4 %. Calcula la rentabilidad económica y la financiera. ¿Cómo es el apalancamiento?",
    steps: [
      s(r`BAT = 300\,000 - 245\,000 = 55\,000\ \text{€}`, "En los gastos ya están los intereses: lo que sale es el BAT, no el BAIT."),
      s(r`\text{intereses} = i \cdot FA = 0{,}04 \cdot 250\,000 = 10\,000\ \text{€}`, "Calculamos los intereses de la deuda."),
      s(r`BAIT = BAT + \text{intereses} = 55\,000 + 10\,000 = 65\,000\ \text{€}`, "Los devolvemos para tener el beneficio antes de intereses."),
      s(r`R_e = \frac{65\,000}{950\,000} \approx 6{,}84\ \%; \quad R_f = \frac{55\,000}{700\,000} \approx 7{,}86\ \%`, "Dividimos cada beneficio entre lo suyo: el activo y los fondos propios."),
      s(r`6{,}84\ \% > 4\ \% \Rightarrow R_f > R_e`, "El activo rinde más que el coste de la deuda: apalancamiento positivo, aunque pequeño."),
    ],
    answer: "Económica: 6,84 %; financiera: 7,86 %; apalancamiento positivo",
  },
  {
    title: "Una minera muy endeudada",
    level: "reto",
    lesson: 5,
    kind: RENTABILIDAD,
    source: HOJA,
    statement: "Una empresa minera vende 112,5 millones de euros con una rotación del activo de 1,5. Sus recursos ajenos cuestan el 5 %, y ha pagado por ellos 3,15 millones de intereses. Su rentabilidad financiera es del 14 %. Calcula la rentabilidad económica y explica el apalancamiento. ¿Conviene que se endeude más?",
    steps: [
      s(r`A = \frac{V}{\text{rotación}} = \frac{112{,}5}{1{,}5} = 75; \quad FA = \frac{\text{intereses}}{i} = \frac{3{,}15}{0{,}05} = 63\ \text{millones}`, "Despejamos el activo de la rotación, y la deuda, de los intereses."),
      s(r`FP = A - FA = 75 - 63 = 12\ \text{millones}`, "El resto es de los socios."),
      s(r`BAT = R_f \cdot FP = 0{,}14 \cdot 12 = 1{,}68; \quad BAIT = 1{,}68 + 3{,}15 = 4{,}83\ \text{millones}`, "Calculamos el BAT y le sumamos los intereses."),
      s(r`R_e = \frac{BAIT}{A} = \frac{4{,}83}{75} = 6{,}44\ \%`, "Es mayor que el 5 %: el apalancamiento es positivo."),
      s(r`\frac{FA}{FP} = \frac{63}{12} = 5{,}25; \quad R_e - i = 1{,}44\ \text{puntos}`, "Hay 5,25 € prestados por cada euro propio y un margen muy pequeño: si el rendimiento baja 1,44 puntos, la palanca se da la vuelta."),
    ],
    answer: "Económica: 6,44 %; apalancamiento positivo, pero no conviene más deuda por el riesgo",
  },
  // ── Fuentes de financiación ─────────────────────────────────────────────
  {
    title: "¿Qué financiación le conviene?",
    level: "basico",
    lesson: 6,
    kind: FUENTES,
    statement: "Propón una fuente para cada caso y justifícala: a) una bodega necesita dinero solo en vendimia, y cada año una cantidad distinta; b) una clínica quiere un escáner que quedará anticuado en cinco años; c) una imprenta ha vendido a 90 días a un cliente nuevo del que no se fía, y necesita el dinero ya; d) una empresa sana quiere crecer sin deber nada a nadie y sin que entren socios nuevos; e) una panadería compra un local para 20 años.",
    steps: [
      s(renglones("cantidad variable, a ratos: línea de crédito"), "a) Paga intereses solo por lo que use y mientras lo use."),
      s(renglones("equipo que envejece: leasing"), "b) Lo usa pagando cuotas y, al acabar, decide si lo compra o lo cambia por otro."),
      s(renglones("cobrar ya, sin riesgo: factoring"), "c) Con un descuento también cobraría ya, pero, si el cliente no paga, tendría que devolver el dinero."),
      s(renglones("sin deuda ni socios: reservas"), "d) Es la financiación propia interna: no repartir el beneficio. Una ampliación de capital traería socios."),
      s(renglones("importe fijo a largo plazo: préstamo"), "e) El local dura años y se paga en años. Una deuda a corto plazo dejaría negativo el fondo de maniobra."),
    ],
    answer: "a) crédito; b) leasing; c) factoring; d) reservas; e) préstamo",
  },
  {
    title: "El cuadro de un préstamo",
    level: "medio",
    lesson: 6,
    kind: FUENTES,
    source: HOJA,
    statement: "Una empresa pide 20 000 € a 5 años, al 5 % anual. Cada año devuelve la misma parte del préstamo, además de los intereses de lo que deba. ¿Cuánto paga cada año y cuántos intereses paga en total?",
    steps: [
      s(r`a = \frac{20\,000}{5} = 4000\ \text{€}`, "Repartimos la devolución en cinco partes iguales. A esta parte también se la llama amortización."),
      s(r`I_1 = i \cdot 20\,000 = 0{,}05 \cdot 20\,000 = 1000\ \text{€}; \quad \text{cuota}_1 = 4000 + 1000 = 5000\ \text{€}`, "El primer año debe todo: sumamos la devolución y los intereses."),
      s(r`I_2 = 0{,}05 \cdot 16\,000 = 800\ \text{€}; \quad \text{cuota}_2 = 4800\ \text{€}`, "El segundo año ya solo debe 16 000 €, y los intereses bajan 200 €."),
      s(r`\text{cuotas} = 5000;\ 4800;\ 4600;\ 4400;\ 4200\ \text{€}`, "Seguimos igual: cada cuota baja 200 €."),
      s(r`I = 1000 + 800 + 600 + 400 + 200 = 3000\ \text{€}`, "Sumamos los intereses. Solo ellos son gasto; devolver los 20 000 € no lo es."),
    ],
    answer: "5000; 4800; 4600; 4400 y 4200 €; intereses: 3000 €",
  },
  // ── VAN, TIR y plazo de recuperación ────────────────────────────────────
  {
    title: "Una máquina con dos tasas",
    level: "basico",
    lesson: 8,
    kind: INVERSION,
    source: HOJA,
    statement: "Una máquina cuesta 35 000 € y dura 3 años, con flujos de caja de 10 500, 14 000 y 28 000 €. ¿Interesa comprarla si el coste de capital es del 15 %? ¿Y si es del 20 %?",
    steps: [
      s(r`VAN = -A + \frac{Q_1}{1 + i} + \frac{Q_2}{(1 + i)^2} + \frac{Q_3}{(1 + i)^3}`, "Escribimos el VAN en letras."),
      s(r`VAN = -35\,000 + \frac{10\,500}{1{,}15} + \frac{14\,000}{1{,}15^2} + \frac{28\,000}{1{,}15^3}`, "Sustituimos con la tasa del 15 %.", "Con el 15 %"),
      s(r`VAN = -35\,000 + 9130{,}4 + 10\,586 + 18\,410{,}5 \approx 3126{,}9\ \text{€}`, "Sale positivo: interesa comprarla."),
      s(r`VAN = -35\,000 + 8750 + 9722{,}2 + 16\,203{,}7 \approx -324{,}1\ \text{€}`, "Repetimos la cuenta con 1,2. Sale negativo: ya no interesa.", "Con el 20 %"),
    ],
    answer: "Con el 15 %, sí: 3126,9 €; con el 20 %, no: −324,1 €",
  },
  {
    title: "VAN, TIR y plazo de una inversión que solo devuelve lo puesto",
    level: "medio",
    lesson: 9,
    kind: INVERSION,
    source: EXAMEN,
    statement: "Una empresa invierte 75 000 €. El flujo de caja del primer año es de 60 000 €, el del segundo, 0, y el del tercero, 15 000 €. La tasa de descuento es del 5 %. Calcula el VAN, la TIR y el plazo de recuperación con flujos actualizados.",
    steps: [
      s(r`VAN = -A + \frac{Q_1}{1 + i} + \frac{Q_3}{(1 + i)^3} = -75\,000 + \frac{60\,000}{1{,}05} + \frac{15\,000}{1{,}05^3}`, "El año 2 no aporta nada, pero el último flujo sigue siendo del año 3."),
      s(r`VAN = -75\,000 + 57\,142{,}9 + 12\,957{,}6 \approx -4899{,}6\ \text{€}`, "Sale negativo: no interesa."),
      s(r`i = 0:\ -75\,000 + 60\,000 + 15\,000 = 0 \Rightarrow TIR = 0`, "Con una tasa del 0 % el VAN es 0. La inversión devuelve lo puesto y nada más: la TIR es menor que el 5 %."),
      s(r`57\,142{,}9 + 0 + 12\,957{,}6 = 70\,100{,}5 < 75\,000`, "Los flujos actualizados no llegan al desembolso: la inversión no se recupera nunca."),
    ],
    answer: "VAN: −4899,6 €; TIR: 0 %; no se recupera",
  },
  {
    title: "Dos formas de gestionar la misma inversión",
    level: "medio",
    lesson: 9,
    kind: INVERSION,
    source: HOJA,
    statement: "Una empresa va a invertir 10 000 € en equipos que duran 4 años. Opción A: cobros de 7000 € y pagos de 3000 € cada año. Opción B: cobros de 4000, 5000, 7000 y 7000 €, y pagos de 1000, 1000, 2000 y 1000 €. El coste de capital es del 8 %. Elige según el VAN, la TIR y el plazo de recuperación con flujos actualizados.",
    steps: [
      s(r`Q_t = \text{cobros} - \text{pagos}; \quad A:\ 4000;\ 4000;\ 4000;\ 4000 \quad B:\ 3000;\ 4000;\ 5000;\ 6000`, "Calculamos los flujos de caja de cada opción."),
      s(r`VAN_A = -10\,000 + 3703{,}7 + 3429{,}4 + 3175{,}3 + 2940{,}1 \approx 3248{,}5\ \text{€}`, "Dividimos cada flujo entre 1,08 elevado a su año y restamos el desembolso."),
      s(r`VAN_B = -10\,000 + 2777{,}8 + 3429{,}4 + 3969{,}2 + 4410{,}2 \approx 4586{,}5\ \text{€}`, "Hacemos lo mismo con B: su VAN es mayor."),
      s(r`VAN_A(21{,}9\ \%) \approx 0; \quad VAN_B(24{,}9\ \%) \approx 0`, "Probamos tasas hasta anular cada VAN. Las dos TIR superan el 8 %, y la de B es mayor."),
      s(r`A:\ -10\,000 + 7133{,}1 = -2866{,}9; \quad -2866{,}9 + 3175{,}3 = 308{,}4`, "Acumulamos los flujos actualizados de A: con dos años no basta; con tres, sí."),
      s(r`B:\ -10\,000 + 6207{,}1 = -3792{,}9; \quad -3792{,}9 + 3969{,}2 = 176{,}3`, "Con B pasa lo mismo: también se recupera en el tercer año. El plazo no decide."),
    ],
    answer: "B: mayor VAN, 4586,5 €, y mayor TIR, 24,9 %; las dos se recuperan en 3 años",
  },
  {
    title: "Dos proyectos y el corte de Fisher",
    level: "reto",
    lesson: 9,
    kind: INVERSION,
    source: HOJA,
    statement: "El proyecto A cuesta 6600 € y da 4800 € el primer año y 4200 € el segundo. El B cuesta 10 500 € y da 6600 € cada uno de los dos años. Solo se puede hacer uno. ¿Cuál conviene según el VAN, dependiendo de la tasa? ¿Y según la TIR?",
    steps: [
      s(r`VAN_A = -6600 + \frac{4800}{x} + \frac{4200}{x^2}; \quad VAN_B = -10\,500 + \frac{6600}{x} + \frac{6600}{x^2}`, "Escribimos los dos VAN llamando x a 1 + i."),
      s(r`i = 0:\ VAN_A = 2400\ \text{€}; \quad VAN_B = 2700\ \text{€}`, "Con tasas muy bajas gana B, que mueve más dinero."),
      s(r`VAN_A = VAN_B \Rightarrow 3900\,x^2 - 1800\,x - 2400 = 0 \Rightarrow x \approx 1{,}0485`, "Igualamos para saber dónde se cruzan. Es el corte de Fisher: una tasa del 4,85 %."),
      s(r`6600\,x^2 - 4800\,x - 4200 = 0 \Rightarrow x \approx 1{,}2403 \Rightarrow TIR_A \approx 24{,}0\ \%`, "Anulamos el VAN de A y tomamos la solución positiva."),
      s(r`10\,500\,x^2 - 6600\,x - 6600 = 0 \Rightarrow x \approx 1{,}1671 \Rightarrow TIR_B \approx 16{,}7\ \%`, "Hacemos lo mismo con B. Según la TIR, siempre sería A."),
      conFigura(s(renglones("i < 4,85 %: B;  4,85 % < i < 24 %: A", "i > 24 %: ninguno"), "Con el VAN, depende de la tasa. A la izquierda del corte los dos criterios se contradicen, y manda el VAN.")),
    ],
    answer: "Por VAN: B si la tasa es menor del 4,85 % y A si es mayor, hasta el 24 %; por TIR: A",
  },
];

const oculto = (n: string, peso: number) => ({ n, peso, color: CAL.muted });

function TallerFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Balance del taller: activo no corriente 126 750, corriente 57 000; patrimonio neto 148 000, pasivo no corriente 30 000 y corriente 5750">
      <Balance
        activo={[
          beat >= 1 ? { n: "No corriente", sub: "126 750 €", peso: 126.75 } : oculto("No corriente", 126.75),
          beat >= 2 ? { n: "Corriente", sub: "57 000 €", peso: 57 } : oculto("Corriente", 57),
        ]}
        financiacion={[
          beat >= 4 ? { n: "Patrimonio neto", sub: "148 000 €", peso: 136, color: CAL.ok } : oculto("Patrimonio neto: ?", 136),
          beat >= 3 ? { n: "No corriente; 30 000 €", peso: 30, color: CAL.g } : oculto("No corriente", 30),
          beat >= 3 ? { n: "Corriente; 5750 €", peso: 17.75, color: CAL.bad } : oculto("Corriente", 17.75),
        ]}
        size={18}
        subSize={17}
      />
    </Hoja>
  );
}

function AsesoriaFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Balance de la asesoría, en miles de euros: activo 5000 y 15 000; financiación 10 750, 6000 y 3250">
      <Balance
        activo={[
          beat >= 1 ? { n: "No corriente; 5000", peso: 50 } : oculto("No corriente", 50),
          beat >= 6 ? { n: "Corriente", sub: "15 000", peso: 150 } : oculto("Corriente", 150),
        ]}
        financiacion={
          beat >= 7
            ? [
                { n: "Patrimonio neto", sub: "10 750; con 3750 del resultado", peso: 107.5, color: CAL.ok },
                { n: "Pasivo no corriente", sub: "6000", peso: 60, color: CAL.g },
                { n: "Corriente; 3250", peso: 32.5, color: CAL.bad },
              ]
            : [oculto("Patrimonio neto", 107.5), oculto("Pasivo no corriente", 60), oculto("Corriente", 32.5)]
        }
        size={18}
        subSize={16}
      />
    </Hoja>
  );
}

const FisherEjercicio = ({ beat }: { beat: number }) => <FisherFigure beat={beat >= 5 ? 2 : beat >= 3 ? 1 : 0} />;

const DIBUJOS: Record<string, ExerciseFigure> = {
  "El balance de un taller metálico": TallerFigure,
  "Una asesoría: resultado, balance y fondo de maniobra": AsesoriaFigure,
  "Dos proyectos y el corte de Fisher": FisherEjercicio,
};

export const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map((e) => DIBUJOS[e.title] ?? null);

export default function FinanzasEjercicios() {
  return <ExerciseNotebook id="emp4-ejercicios" title="Decisiones de inversión y financiación" level="Empresa; Tema 4" exercises={EXERCISES} figures={FIGURES} />;
}

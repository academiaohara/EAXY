import { renglones } from "@/components/lesson/notebook/uni-emp/tema4";
import type { TestQuestion } from "../types";

const r = String.raw;

/** Tema 4. Decisiones de inversión y financiación: balance, resultado, rentabilidades, fuentes, VAN, TIR y plazo. */
export const TEMA_4: TestQuestion[] = [
  {
    id: "e4-clientes",
    lesson: "patrimonio-masas",
    q: "Una empresa ha vendido por 8000 € y cobrará dentro de 60 días. ¿En qué masa del balance están esos 8000 €?",
    options: ["Pasivo corriente", "Activo no corriente", "Activo corriente", "Patrimonio neto"],
    answer: 2,
    steps: [
      { say: "Se mira quién debe a quién:", tex: renglones("el cliente debe a la empresa: activo") },
      { say: "Después, el plazo:", tex: renglones("60 días: menos de un año") },
    ],
  },
  {
    id: "e4-reservas",
    lesson: "patrimonio-masas",
    q: "¿Qué son las reservas de una empresa?",
    options: ["Beneficios que no se han repartido", "Dinero guardado en el banco", "Mercancía guardada en el almacén", "Préstamos concedidos y sin usar"],
    answer: 0,
    steps: [
      { say: "El beneficio del año tiene dos destinos:", tex: renglones("dividendos: a los socios", "reservas: a la empresa") },
      { say: "Lo que se queda pertenece a los socios:", tex: renglones("reservas: patrimonio neto") },
    ],
  },
  {
    id: "e4-diferencia",
    lesson: "balance-fondo-maniobra",
    q: "Una empresa tiene un activo de 90 000 € y un pasivo de 50 000 €. Las reservas son 10 000 € y el resultado del año, 5000 €. ¿Cuánto capital pusieron los socios?",
    options: ["40 000 €", "35 000 €", "55 000 €", "25 000 €"],
    answer: 3,
    steps: [
      { say: "El patrimonio neto sale por diferencia:", tex: r`PN = A - P = 90\,000 - 50\,000 = 40\,000\ \text{€}` },
      { say: "Se le quitan las otras dos partes:", tex: r`\text{capital} = 40\,000 - 10\,000 - 5000 = 25\,000\ \text{€}` },
    ],
  },
  {
    id: "e4-fondo",
    lesson: "balance-fondo-maniobra",
    q: "El activo corriente de una empresa es de 30 000 € y su pasivo corriente, de 42 000 €. ¿Qué indica?",
    options: ["Que la empresa ha tenido pérdidas este año", "Que puede tener problemas para pagar a corto plazo", "Que las deudas superan a todo lo que tiene", "Que le sobra dinero para invertir a largo plazo"],
    answer: 1,
    steps: [
      { say: "Se calcula el fondo de maniobra:", tex: r`FM = AC - PC = 30\,000 - 42\,000 = -12\,000\ \text{€}` },
      { say: "Es negativo: lo que se cobra pronto no cubre lo que vence pronto.", tex: r`AC < PC` },
    ],
  },
  {
    id: "e4-nomina",
    lesson: "cuenta-resultados",
    q: "El último día del mes, una empresa paga a sus empleados el sueldo de ese mes. ¿Qué es ese movimiento?",
    options: ["Un gasto y un pago", "Un pago, pero no un gasto", "Un gasto, pero no un pago", "Ni un gasto ni un pago"],
    answer: 0,
    steps: [
      { say: "El trabajo del mes ya se ha consumido:", tex: renglones("trabajo de este mes: gasto") },
      { say: "Y el dinero sale ese mismo día:", tex: renglones("dinero que sale: pago") },
    ],
  },
  {
    id: "e4-amortizacion",
    lesson: "cuenta-resultados",
    q: "¿Cuál de estos movimientos es un gasto, pero no un pago?",
    options: ["La devolución de una parte de un préstamo", "La compra de una máquina al contado", "El cobro de una factura del año pasado", "La amortización anual de una furgoneta"],
    answer: 3,
    steps: [
      { say: "Se busca algo que se consuma este año:", tex: renglones("la furgoneta pierde valor: gasto") },
      { say: "Y que no mueva dinero este año:", tex: renglones("se pagó al comprarla") },
    ],
  },
  {
    id: "e4-beneficio",
    lesson: "cuenta-resultados",
    q: "Saldos de una empresa, en miles de euros: caja, 2000; compras, 2000; facturas por cobrar, 1000; proveedores, 3000; capital, 2000; ventas, 6000; alquileres, 1000; salarios, 2000; equipos, 2000. Las existencias eran 2000 al empezar el año y son 3000 al acabarlo. ¿Cuál es el beneficio antes de impuestos?",
    options: ["1 000 000 €", "4 000 000 €", "2 000 000 €", "0 €"],
    answer: 2,
    steps: [
      { say: "De las compras, una parte se ha quedado en el almacén:", tex: r`\text{consumo} = 2000 + 2000 - 3000 = 1000` },
      { say: "Se restan a las ventas los gastos del año. Lo demás es del balance:", tex: r`6000 - 1000 - 1000 - 2000 = 2000\ \text{miles de €}` },
    ],
  },
  {
    id: "e4-neto",
    lesson: "cuenta-resultados",
    q: "Una empresa tiene un BAIT de 50 000 €, paga 10 000 € de intereses y el impuesto es del 25 %. ¿Cuál es su beneficio neto?",
    options: ["37 500 €", "30 000 €", "27 500 €", "40 000 €"],
    answer: 1,
    steps: [
      { say: "Primero se quitan los intereses:", tex: r`BAT = 50\,000 - 10\,000 = 40\,000\ \text{€}` },
      { say: "El impuesto se calcula sobre lo que queda:", tex: r`BN = 40\,000 - 0{,}25 \cdot 40\,000 = 30\,000\ \text{€}` },
    ],
  },
  {
    id: "e4-economica",
    lesson: "rentabilidad-economica",
    q: "Un taller tiene un activo de 4000 €, la mitad con recursos propios y la mitad con ajenos, al 10 %. Gasta 2000 € en salarios y 1000 € en alquiler, y vende 200 piezas a 20 €. ¿Cuál es su rentabilidad económica?",
    options: ["20 %", "50 %", "40 %", "25 %"],
    answer: 3,
    steps: [
      { say: "Se calcula el beneficio antes de intereses e impuestos:", tex: r`BAIT = 200 \cdot 20 - 2000 - 1000 = 1000\ \text{€}` },
      { say: "Se divide entre todo el activo:", tex: r`R_e = \dfrac{BAIT}{A} = \dfrac{1000}{4000} = 25\ \%` },
    ],
  },
  {
    id: "e4-rotacion",
    lesson: "rentabilidad-economica",
    q: "Una tienda gana 5 céntimos, antes de intereses e impuestos, por cada euro que vende. Su activo es de 100 000 € y vende 400 000 € al año. ¿Cuál es su rentabilidad económica?",
    options: ["20 %", "5 %", "1,25 %", "80 %"],
    answer: 0,
    steps: [
      { say: "La rotación dice cuántas veces se vende el activo:", tex: r`\text{rotación} = \dfrac{V}{A} = \dfrac{400\,000}{100\,000} = 4` },
      { say: "Se multiplica por el margen:", tex: r`R_e = 0{,}05 \cdot 4 = 0{,}2 = 20\ \%` },
    ],
  },
  {
    id: "e4-financiera",
    lesson: "rentabilidad-financiera-apalancamiento",
    q: "Una empresa tiene un activo de 4000 €, mitad propio y mitad ajeno. Los recursos ajenos cuestan el 10 % y el BAIT es de 1000 €. ¿Cuál es su rentabilidad financiera, antes de impuestos?",
    options: ["50 %", "40 %", "25 %", "20 %"],
    answer: 1,
    steps: [
      { say: "Se restan los intereses de los 2000 € prestados:", tex: r`BAT = 1000 - 0{,}1 \cdot 2000 = 800\ \text{€}` },
      { say: "Se divide entre los recursos propios:", tex: r`R_f = \dfrac{BAT}{FP} = \dfrac{800}{2000} = 40\ \%` },
    ],
  },
  {
    id: "e4-apalancamiento",
    lesson: "rentabilidad-financiera-apalancamiento",
    q: "El activo de una empresa rinde el 13 %. Se financia en un 20 % con deuda al 4 %. ¿Cuál es su rentabilidad financiera, antes de impuestos?",
    options: ["14,8 %", "10,75 %", "15,25 %", "22 %"],
    answer: 2,
    steps: [
      { say: "Si el 20 % es ajeno, el 80 % es propio:", tex: r`\dfrac{FA}{FP} = \dfrac{0{,}2}{0{,}8} = 0{,}25` },
      { say: "Se suma a la económica el efecto de la deuda:", tex: r`R_f = 13 + (13 - 4) \cdot 0{,}25 = 15{,}25\ \%` },
    ],
  },
  {
    id: "e4-credito",
    lesson: "fuentes-financiacion",
    q: "Un banco concede a una empresa un crédito de 60 000 €, y esta solo utiliza 20 000 €. ¿Sobre qué cantidad paga los intereses?",
    options: ["Sobre los 60 000 € concedidos", "Sobre los 40 000 € sin usar", "Sobre 80 000 €, la suma de los dos", "Sobre los 20 000 € utilizados"],
    answer: 3,
    steps: [
      { say: "En un crédito, la cantidad concedida es un límite:", tex: renglones("límite: 60 000 €", "usado: 20 000 €") },
      { say: "Los intereses van con lo que se saca:", tex: renglones("crédito: lo usado; préstamo: todo") },
    ],
  },
  {
    id: "e4-factoring",
    lesson: "fuentes-financiacion",
    q: "Una empresa vende sus facturas sin cobrar a otra, que le adelanta el dinero y asume las pérdidas si los clientes no pagan. ¿Qué fuente de financiación usa?",
    options: ["Factoring", "Descuento de letras", "Leasing", "Crédito comercial"],
    answer: 0,
    steps: [
      { say: "Se adelanta el cobro de unas ventas ya hechas:", tex: renglones("descuento o factoring") },
      { say: "Los separa quién pierde si no pagan:", tex: renglones("riesgo de la empresa: descuento", "riesgo del que compra: factoring") },
    ],
  },
  {
    id: "e4-actualizar",
    lesson: "valor-dinero-tiempo",
    q: "Vas a cobrar 1210 € dentro de dos años. Con una tasa del 10 %, ¿cuánto valen hoy?",
    options: ["968 €", "1000 €", "1100 €", "1464,10 €"],
    answer: 1,
    steps: [
      { say: "Para traer dinero del futuro a hoy se divide:", tex: r`C_0 = \dfrac{C_n}{(1 + i)^n}` },
      { say: "Son dos años al 10 %:", tex: r`C_0 = \dfrac{1210}{1{,}1^2} = \dfrac{1210}{1{,}21} = 1000\ \text{€}` },
    ],
  },
  {
    id: "e4-flujo",
    lesson: "valor-dinero-tiempo",
    q: "Este año, una inversión da 9000 € de cobros y 4000 € de pagos. La máquina se amortiza en 2000 €. ¿Cuál es el flujo de caja, sin contar impuestos?",
    options: ["3000 €", "9000 €", "5000 €", "7000 €"],
    answer: 2,
    steps: [
      { say: "El flujo de caja solo cuenta dinero que entra y sale:", tex: r`Q = \text{cobros} - \text{pagos}` },
      { say: "La amortización no es un pago y no entra:", tex: r`Q = 9000 - 4000 = 5000\ \text{€}` },
    ],
  },
  {
    id: "e4-van",
    lesson: "van",
    q: "Una inversión de 75 000 € da un flujo de caja de 60 000 € el primer año, 0 € el segundo y 15 000 € el tercero. La tasa de descuento es del 5 %. ¿Qué dice el VAN?",
    options: ["Es 0 €: es indiferente", "Es de unos −4900 €: se rechaza", "Es de unos 4900 €: se acepta", "Es de unos −4252 €: se rechaza"],
    answer: 1,
    steps: [
      { say: "Cada flujo se divide según el año en que llega:", tex: r`\dfrac{60\,000}{1{,}05} + \dfrac{15\,000}{1{,}05^3} \approx 57\,143 + 12\,958` },
      { say: "Se resta el desembolso y se mira el signo:", tex: r`70\,101 - 75\,000 \approx -4900 < 0` },
    ],
  },
  {
    id: "e4-elegir-van",
    lesson: "van",
    q: "Solo se puede hacer uno de estos proyectos: A tiene un VAN de 110 000 € y una TIR del 41 %; B, 84 000 € y 82 %; C, 124 000 € y 72 %. ¿Cuál se elige por el criterio del VAN?",
    options: ["El B, porque tiene la mayor TIR", "El A, porque tiene la menor TIR", "Cualquiera, porque los tres son positivos", "El C, porque suma más euros de hoy"],
    answer: 3,
    steps: [
      { say: "Los tres interesan por separado:", tex: r`VAN_A > 0; \quad VAN_B > 0; \quad VAN_C > 0` },
      { say: "Al haber sitio para uno solo, se toma el mayor:", tex: r`124\,000 > 110\,000 > 84\,000` },
    ],
  },
  {
    id: "e4-tir",
    lesson: "tir-plazo-recuperacion",
    q: "Una inversión de 75 000 € da un flujo de caja de 60 000 € el primer año, 0 € el segundo y 15 000 € el tercero. La tasa de descuento es del 5 %. ¿Qué se puede decir de su TIR?",
    options: ["Es menor que el 5 %", "Es igual al 5 %", "Es mayor que el 5 %", "No existe, porque hay un flujo de 0 €"],
    answer: 0,
    steps: [
      { say: "Con el 5 %, el VAN es negativo:", tex: r`VAN(5\ \%) \approx -4900` },
      { say: "El VAN baja al subir la tasa, así que se anula con una menor:", tex: r`-75\,000 + 60\,000 + 15\,000 = 0 \Rightarrow TIR = 0\ \%` },
    ],
  },
  {
    id: "e4-plazo",
    lesson: "tir-plazo-recuperacion",
    q: "Una inversión de 75 000 € da un flujo de caja de 60 000 € el primer año, 0 € el segundo y 15 000 € el tercero. La tasa de descuento es del 5 %. ¿Cuándo se recupera, con flujos actualizados?",
    options: ["Al final del primer año", "Al final del segundo año", "No se recupera en los tres años", "Al final del tercer año"],
    answer: 2,
    steps: [
      { say: "Se suman los flujos en euros de hoy:", tex: r`57\,143 + 0 + 12\,958 = 70\,101\ \text{€}` },
      { say: "Al acabar la inversión todavía faltan casi 4900 €:", tex: r`70\,101 < 75\,000` },
    ],
  },
];

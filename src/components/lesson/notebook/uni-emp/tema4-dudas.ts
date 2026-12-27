import type { NotebookDoubt } from "../tutor";

/** Dudas frecuentes del tutor para las 9 lecciones del Tema 4 de Empresa, una lista por hoja. */

type Pages = readonly (readonly NotebookDoubt[])[];
const d = (id: string, label: string, message: string, detail: string): NotebookDoubt => ({ id, label, message, detail: [detail] });

export const D01_DOUBTS: Pages = [
  [
    d("neto-dinero", "¿El patrimonio neto es dinero guardado?", "No: dice de quién es lo que hay, no dónde está. El dinero de los socios puede estar metido en el local.", "El dinero que hay de verdad se ve en el activo, en caja y bancos."),
    d("neto-negativo", "¿Puede ser negativo?", "Sí, si debe más de lo que tiene. Es una situación muy grave.", "Ni vendiéndolo todo se pagarían las deudas."),
  ],
  [d("furgoneta-venta", "¿Una furgoneta es siempre no corriente?", "Depende del uso. Para repartir, sí. En un concesionario que las vende son existencias.", "Importa para qué la tiene la empresa, no el objeto.")],
  [d("capital-pasivo", "¿Por qué el capital está a la derecha?", "Porque es una fuente de dinero: dice quién lo puso. En qué se gastó está a la izquierda.", "Está al lado de las deudas, pero no es una deuda.")],
  [d("alquiler-local", "¿Y un local alquilado?", "No va en el activo: no es de la empresa. La cuota del mes es un gasto.", "Solo entran los bienes propios y los derechos de cobro.")],
  [d("software-toca", "¿Por qué el software es no corriente?", "Porque se usa varios años. Es inmovilizado intangible, como una patente.", "Que no se pueda tocar no cambia el plazo.")],
];

export const D02_DOUBTS: Pages = [
  [d("no-cuadra", "¿Y si no me cuadra?", "Repasa los lados: lo que deben los clientes es activo, y lo que se debe a proveedores, pasivo.", "También es habitual olvidar el resultado del año en el patrimonio neto o el impuesto pendiente en el pasivo.")],
  [
    d("fm-grande", "¿Cuanto mayor, mejor?", "No siempre. Mucho dinero parado en caja o en existencias no rinde.", "Conviene un margen, no todo el activo."),
    d("fm-otra", "¿Por qué es dinero a largo plazo?", "Lo que no paga el pasivo corriente lo pagan el patrimonio neto y la deuda a largo.", "FM = capitales permanentes − activo no corriente. Da el mismo número."),
  ],
  [d("ratio-uno", "¿Qué pasa si la liquidez es justo 1?", "Llega por los pelos: el fondo de maniobra es 0. Si un cliente se retrasa, falta dinero.", "Por eso se busca que pase de 1.")],
  [d("resultado-neto", "¿Dónde pongo el beneficio del año?", "En el patrimonio neto, ya sin el impuesto. El impuesto pendiente va al pasivo corriente.", "Si hay pérdidas, se pone restando.")],
  [d("dos-cond", "¿Por cuál empiezo?", "Por el fondo de maniobra: fija el pasivo corriente. Después, el patrimonio neto.", "Un ratio de 1 parte la columna en dos mitades iguales.")],
];

export const D03_DOUBTS: Pages = [
  [
    d("nomina-debe", "¿Y si la nómina se paga el mes que viene?", "Hay gasto este mes y pago el que viene. Mientras tanto, es una deuda en el pasivo corriente.", "Son las «remuneraciones pendientes de pago»."),
    d("maquina-gasto", "¿Comprar la máquina no es un gasto?", "No: se cambia dinero por un bien que vale lo mismo. El patrimonio neto no baja.", "El gasto llega cuando se desgasta."),
  ],
  [d("finales-suma", "¿Por qué unas veces suman y otras restan?", "Es lo mismo visto de dos lados: restan del coste o suman a los ingresos.", "Ventas − compras + (finales − iniciales) da el mismo resultado.")],
  [d("perdidas", "¿Y si el BAT sale negativo?", "No se paga impuesto ese año, y la pérdida resta en el patrimonio neto.", "La ley deja compensarla con beneficios de años siguientes.")],
  [d("amort-saldo", "¿La amortización acumulada es el gasto?", "No: el gasto es solo la parte de este año.", "La acumulada suma la de todos los años y está en el balance, restando del activo.")],
  [d("prestamo-gasto", "¿Devolver un préstamo no es un gasto?", "No. Baja el dinero y baja la deuda en la misma cantidad. El gasto son los intereses.", "En una cuota hay dos partes: devolución e intereses.")],
];

export const D04_DOUBTS: Pages = [
  [d("activo-cual", "¿Qué activo se usa?", "El total: corriente y no corriente. En los problemas, el del balance que den.", "Es igual que sumar fondos propios y ajenos.")],
  [d("rot-menor", "¿La rotación puede ser menor que 1?", "Sí. Con 0,5, se tarda dos años en vender el valor del activo.", "Pasa en negocios con mucha inversión, como una eléctrica o una joyería.")],
  [d("suma-int", "¿Cómo sé si los gastos incluyen intereses?", "Lo dice el enunciado: «gastos de explotación e intereses». Si solo dice «de explotación», no los incluyen.", "Resta los intereses una sola vez, y solo para pasar del BAIT al BAT.")],
  [d("porcentaje", "¿La rotación va en porcentaje?", "No: son veces al año. El margen y la rentabilidad sí se dan en porcentaje.", "10 % × 2 = 20 %.")],
  [d("area", "¿Sirve cualquier rectángulo de área 30 %?", "Tendría la misma rentabilidad, pero sería otra empresa. Aquí el margen y la rotación los fijan los datos.", "Divide 24 000 entre 120 000, y 120 000 entre 80 000.")],
];

export const D05_DOUBTS: Pages = [
  [d("bat-bn", "¿Se usa el BAT o el beneficio neto?", "Las dos existen: antes y después de impuestos. En los problemas se usa el BAT si no dicen otra cosa.", "La fórmula con el apalancamiento solo vale con el BAT.")],
  [d("signo", "¿Cómo sé el signo sin calcular R_f?", "Compara la rentabilidad económica con el coste de la deuda. Si es mayor, es positivo.", "Si te dan las dos rentabilidades, también: financiera mayor que económica, positivo.")],
  [d("limite", "¿Hasta cuándo conviene endeudarse?", "Mientras el activo rinda más que el coste y la empresa pueda pagar en un año malo.", "No hay un número fijo: depende de lo estable que sea el negocio.")],
  [d("fa-fp", "¿Y si me dan el porcentaje de deuda?", "Si el 40 % del activo es ajeno, el 60 % es propio, y FA/FP = 40/60.", "No es 0,40: ese es el peso sobre el activo.")],
  [d("cero", "¿Por qué la recta empieza en 14 %?", "Sin deuda no hay intereses, y todo lo que rinde el activo es de los socios.", "En ese punto las dos rentabilidades coinciden.")],
];

export const D06_DOUBTS: Pages = [
  [d("auto", "¿Qué es la autofinanciación?", "Financiarse con lo que la empresa genera y no reparte: las reservas.", "No tiene intereses, pero los socios renuncian a ese dividendo.")],
  [d("tipo-credito", "¿Por qué el crédito es más caro?", "El banco tiene que reservar todo el dinero sin saber cuánto usarás. A veces cobra una comisión por lo no usado.", "Aun así, si se usa poco, sale más barato que un préstamo.")],
  [d("letra", "¿Qué es una letra?", "Un documento en el que el cliente se compromete a pagar en una fecha. Se puede llevar al banco para cobrarla antes.", "Eso es descontar una letra.")],
  [d("mezcla", "¿Se pueden combinar varias?", "Sí, y es lo normal: préstamo para la nave, proveedores para la mercancía.", "Lo importante es que los plazos casen.")],
  [d("factor-desc", "¿Descuento y factoring no son lo mismo?", "En los dos se adelanta el cobro. La diferencia es quién pierde si el cliente no paga.", "Si se quiere quitar el riesgo, factoring.")],
];

export const D07_DOUBTS: Pages = [
  [d("inflacion", "¿Es por la inflación?", "No solo. Aunque los precios no subieran, el dinero de hoy se podría invertir.", "La inflación es un motivo más para preferirlo hoy.")],
  [d("resta-diez", "¿Por qué 909 y no 900?", "Porque 900 € al 10 % dan 990, no 1000. Hay que dividir entre 1,1, no quitar el 10 %.", "Comprueba: 909,09 × 1,1 = 1000.")],
  [d("amort-flujo", "¿La amortización entra en el flujo?", "No: no es un pago. El dinero salió al comprar la máquina, y ya está en A.", "El flujo solo cuenta cobros y pagos.")],
  [d("meses", "¿Y si los flujos son mensuales?", "Se usa una tasa mensual y n cuenta meses.", "La tasa y el periodo tienen que ir en la misma unidad.")],
  [d("ano-cero", "¿El cobro de hoy se descuenta?", "No: ya está en euros de hoy.", "Es dividir entre 1,1 elevado a 0, que vale 1.")],
];

export const D08_DOUBTS: Pages = [
  [d("cuarenta", "¿Solo se ganan 41 €?", "Se ganan 41 € más que colocando los 1000 € al 10 %. Ese 10 % ya está descontado.", "Por eso un VAN pequeño, pero positivo, ya es bueno.")],
  [d("cero-examen", "¿Qué pongo en el examen si VAN = 0?", "Que es indiferente: rinde justo la tasa exigida.", "Si las opciones solo dejan aceptar o rechazar, piensa que no aporta valor extra.")],
  [d("tasa-cual", "¿De dónde sale la tasa?", "Del coste del dinero para la empresa o de lo que daría otra inversión parecida. En los problemas viene dada.", "También se llama coste de capital o tasa de actualización.")],
  [d("anio-vacio", "¿Qué hago con un año sin flujo?", "Su término es 0 y desaparece, pero los años siguientes conservan su exponente.", "Un cobro del año 3 lleva exponente 3 aunque sea el segundo cobro.")],
  [d("ciento-veinte", "¿Cómo puede salir negativo?", "Porque 120 euros futuros no son 120 de hoy. El último 60 tarda tres años y vale 45,08.", "Con una tasa del 9 % el VAN ya sería positivo.")],
];

export const D09_DOUBTS: Pages = [
  [d("tir-cero", "¿Puede ser 0 la TIR?", "Sí: cuando los flujos suman justo el desembolso. Se recupera el dinero y nada más.", "Y si suman menos, es negativa.")],
  [d("porque-van", "¿Por qué manda el VAN?", "Ganar un 30 % de 1000 € son 300 €. Ganar un 25 % de 2000 € son 500 €.", "La TIR no sabe cuánto dinero hay en juego.")],
  [d("decimal-plazo", "¿Se puede dar con decimales?", "Sí, si se supone que el flujo entra poco a poco: 2 años y medio en este caso, sin actualizar.", "Aquí se da el primer año en que ya está recuperado.")],
  [d("dos-soluciones", "¿Y si salen dos soluciones?", "Con un desembolso y flujos positivos, una de las dos sale negativa y no vale.", "Si algún flujo posterior es negativo, puede haber varias TIR, y es mejor usar el VAN.")],
  [d("corte-calculo", "¿Cómo compruebo el corte?", "Iguala los VAN: 1300/x − 1000 = 2500/x − 2000. Sale 1000 = 1200/x, y x = 1,2.", "La tasa es x − 1.")],
];

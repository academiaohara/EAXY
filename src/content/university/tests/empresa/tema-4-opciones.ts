import type { OptionWhy } from "../types";

/** «¿por qué no?» de las opciones que no valen del test del tema 4 (Decisiones de inversión y financiación), en el orden de `options`. */
export const OPCIONES_TEMA_4: Record<string, OptionWhy> = {
  "e4-clientes": ["Sería pasivo si la deuda fuera de la empresa.", "Se cobra en 60 días, no en más de un año.", null, "La venta da beneficio, pero la factura por cobrar es un derecho: va en el activo."],
  "e4-reservas": [null, "Dicen de quién es el dinero, no dónde está.", "Eso son las existencias, que son activo.", "Un préstamo es pasivo, no patrimonio neto."],
  "e4-diferencia": ["Es todo el patrimonio neto, con reservas y resultado.", "Solo se ha restado el resultado: faltan las reservas.", "Se han sumado las reservas y el resultado en vez de restarlos.", null],
  "e4-fondo": ["Las pérdidas dependen de ingresos y gastos, no de estos datos.", null, "Falta el activo no corriente: no se sabe si todo el activo cubre las deudas.", "Es lo contrario: a corto plazo falta dinero."],
  "e4-nomina": [null, "El trabajo se ha consumido este mes: también es gasto.", "El dinero sale ese día: también es pago.", "Se consume trabajo y sale dinero."],
  "e4-amortizacion": ["Es un pago, pero no un gasto: baja la deuda.", "Se paga, pero es una inversión: el gasto llega poco a poco.", "Es un cobro: entra dinero.", null],
  "e4-beneficio": ["Se han restado las compras enteras, sin contar las existencias.", "Se han tomado las existencias finales sin restar las iniciales.", null, "Se ha restado la variación de existencias en lugar de sumarla."],
  "e4-neto": ["Se ha aplicado el impuesto al BAIT y faltan los intereses.", null, "Se ha calculado el impuesto sobre el BAIT, no sobre el BAT.", "Es el BAT: falta restar el impuesto."],
  "e4-economica": ["Se han restado los intereses, que no entran en el BAIT.", "Se ha dividido entre los recursos propios, no entre el activo.", "Es la rentabilidad financiera.", null],
  "e4-rotacion": [null, "Es solo el margen: falta multiplicar por la rotación.", "Se ha dividido el margen entre la rotación.", "Se ha dividido la rotación entre el margen."],
  "e4-financiera": ["No se han restado los intereses.", null, "Es la económica: se ha dividido el BAIT entre el activo.", "Se ha dividido el BAT entre todo el activo."],
  "e4-apalancamiento": ["Se ha multiplicado por 0,2, el peso de la deuda en el activo.", "Se ha restado el efecto de la deuda, y aquí suma.", null, "Se ha sumado toda la diferencia, como si hubiera tanta deuda como fondos propios."],
  "e4-credito": ["Así funciona un préstamo, no un crédito.", "Por lo no usado puede haber una comisión, pero no intereses.", "Los 20 000 € ya están dentro de los 60 000.", null],
  "e4-factoring": [null, "En el descuento, si el cliente no paga, responde la empresa.", "Es un alquiler con opción de compra.", "Es el aplazamiento que da un proveedor."],
  "e4-actualizar": ["Se ha restado el 20 % en lugar de dividir entre 1,21.", null, "Solo se ha descontado un año.", "Se ha multiplicado: eso lo lleva dos años más allá."],
  "e4-flujo": ["Se ha restado la amortización, que no es un pago.", "Faltan los pagos.", null, "Se ha restado la amortización en lugar de los pagos."],
  "e4-van": ["Eso pasaría sin descontar los flujos.", null, "Falta el signo: lo actualizado es menor que el desembolso.", "El último flujo se ha descontado dos años en vez de tres."],
  "e4-elegir-van": ["Ese es el criterio de la TIR, no el del VAN.", "Una TIR baja nunca es motivo para elegir.", "Los tres interesan, pero solo se puede hacer uno.", null],
  "e4-tir": [null, "Entonces el VAN al 5 % sería 0.", "Entonces el VAN al 5 % sería positivo.", "Un flujo de 0 € no impide calcularla."],
  "e4-plazo": ["Solo se llevan unos 57 143 € de los 75 000.", "El segundo año no entra nada.", null, "Eso pasa sin actualizar los flujos."],
};

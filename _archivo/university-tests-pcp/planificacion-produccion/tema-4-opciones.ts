import type { OptionWhy } from "../types";
import { reorder } from "./tema-7";
import { TEMA_4_RAW, TEMA_4_TARGET } from "./tema-4";

/**
 * «¿por qué no?» de las opciones que no valen del test del tema 4 (MPS y ATP), escritos en el orden original de
 * `options` (la correcta, con null) y recolocados igual que las opciones.
 */
const WHY: Record<string, OptionWhy> = {
  "p3-que-es": [
    null,
    "Eso es el plan agregado, con familias y meses.",
    "Eso lo calcula el MRP a partir del MPS.",
    "Eso es la secuenciación de cada máquina.",
  ],
  "p3-inventario": [
    null,
    "Entra un lote de 100, que deja 60 después de cubrir la demanda.",
    "Faltan 40, pero se fabrica un lote entero de 100.",
    "Eso es el lote, no el inventario que queda.",
  ],
  "p3-lote-minimo": [
    null,
    "Faltan 50, pero el lote mínimo obliga a fabricar 60.",
    "El mínimo no es un múltiplo: basta con llegar a 60.",
    "Las 20 que quedan también cuentan.",
  ],
  "p3-maximo": [
    null,
    "Los pedidos ya superan la previsión: se quedaría corto.",
    "No se suman: los pedidos son parte de lo previsto.",
    "Eso es la diferencia, no la demanda.",
  ],
  "p3-dtf": [
    null,
    "Dentro de la barrera ya no entrarán más pedidos.",
    "No se suman: los pedidos son parte de lo previsto.",
    "Eso es lo que falta por vender, que ya no se venderá.",
  ],
  "p3-dtf-que-es": [
    null,
    "Eso es la barrera de planificación (PTF).",
    "Los pedidos en firme cuentan siempre.",
    "El lote no depende de la barrera.",
  ],
  "p3-atp1": [
    null,
    "Falta restar los pedidos del periodo 2, que no tiene MPS.",
    "Falta restar los pedidos en firme.",
    "Falta sumar el inventario inicial.",
  ],
  "p3-atp-t": [
    null,
    "Falta restar los pedidos del periodo 5.",
    "Falta restar los pedidos del periodo 4.",
    "Los pedidos se restan, no se suman.",
  ],
  "p3-atp-prevision": [
    null,
    "El ATP del periodo 1 usa el inventario inicial, no la previsión.",
    "No siempre: a veces son menores que la previsión.",
    "La previsión se conoce en todo el horizonte.",
  ],
  "p3-atp-negativo": [
    null,
    "Un ATP negativo no se deja: hay que cubrirlo con lo anterior.",
    "Se resta del ATP anterior, no se suma.",
    "Está al revés: es el anterior el que baja.",
  ],
  "p3-opcion": [
    null,
    "Es el 30 % de la previsión entera; lo vendido ya tiene opción.",
    "Es el 30 % de los pedidos, que ya tienen su opción elegida.",
    "Falta aplicar el porcentaje de la opción.",
  ],
  "p3-opcion-dtf": [
    null,
    "Dentro de la barrera no se venderá nada nuevo.",
    "Los pedidos del producto ya tienen su opción elegida.",
    "La barrera sí cambia la previsión: la deja en 0.",
  ],
  "p3-ato": [
    null,
    "Los módulos se prevén con su porcentaje.",
    "En montaje a pedido el producto final se monta al recibir el pedido.",
    "El MRP calcula cualquier lista de materiales.",
  ],
  "p3-cartera": [
    null,
    "Lo producido se resta y lo que entra se suma.",
    "Falta contar lo que entra y lo que se produce.",
    "La producción se resta, no se suma.",
  ],
  "p3-nivelar": [
    null,
    "Falta bajar la cartera: hay que producir 40 h más.",
    "La cartera baja 40 h; no hay que sumar las 120 enteras.",
    "Así la cartera subiría en lugar de bajar.",
  ],
};

export const OPCIONES_TEMA_4: Record<string, OptionWhy> = Object.fromEntries(
  TEMA_4_RAW.map((q, i) => [q.id, reorder(WHY[q.id]!, q.answer, TEMA_4_TARGET[i]!)]),
);

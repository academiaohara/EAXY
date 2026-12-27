import type { OptionWhy } from "../types";
import { reorder } from "./tema-7";
import { TEMA_6_RAW, TEMA_6_TARGET } from "./tema-6";

/**
 * «¿por qué no?» de las opciones que no valen del test del tema 6 (MRP), escritos en el orden original de `options`
 * (la correcta, con null) y recolocados igual que las opciones.
 */
const WHY: Record<string, OptionWhy> = {
  "p4-dependiente": [
    null,
    "Eso vale para el producto final, no para sus componentes.",
    "Es dependiente, pero no se prevé: se calcula.",
    "El programa maestro fija los productos finales, cuya demanda es independiente.",
  ],
  "p4-nivel-bajo": [
    null,
    "En el nivel 1 aún faltarían las brutas que vienen del padre del nivel 1.",
    "Cada artículo tiene una sola tabla, para no pedir dos veces.",
    "El nivel 0 es solo para los productos finales.",
  ],
  "p4-bruta-hijo": [
    null,
    "Falta sumar la demanda externa de 5.",
    "Falta multiplicar por las 3 unidades que lleva cada P.",
    "Falta multiplicar los lanzamientos de P por 3.",
  ],
  "p4-nn": [
    null,
    "Se olvida el stock de seguridad, que hay que sumar a las brutas.",
    "Se olvida el pedido pendiente que llega en el periodo.",
    "Se olvidan las existencias del periodo anterior.",
  ],
  "p4-ex": [
    null,
    "Se olvidan las 10 unidades que quedaban.",
    "Falta restar las brutas, que se entregan en el periodo.",
    "Las brutas se restan, no se suman.",
  ],
  "p4-lp": [
    null,
    "El lanzamiento va antes de la recepción, no después.",
    "Así llegaría en la semana 7, tarde.",
    "Se adelanta el tiempo de suministro entero, 2 semanas.",
  ],
  "p4-atrasado": [
    null,
    "Lanzado en el periodo 1 llega tarde, un tiempo de suministro después.",
    "La necesidad sigue ahí: hay que cubrirla de alguna forma.",
    "El stock de seguridad puede ayudar, pero no siempre basta.",
  ],
  "p4-poq": [
    null,
    "Se ha redondeado hacia abajo, y se pedía hacia arriba.",
    "Se ha olvidado la raíz cuadrada.",
    "Se ha usado la neta total en lugar de la media δ.",
  ],
  "p4-epp": [
    null,
    "Se ha multiplicado en lugar de dividir.",
    "El EPP divide el coste de lanzar entre el de guardar.",
    "Se ha multiplicado por 2, como en el lote económico.",
  ],
  "p4-pp-grupo": [
    null,
    "El tercer periodo también cabe: pp(3) = 35 no pasa de 40.",
    "Guardar la segunda neta cuesta solo 15, por debajo de 40.",
    "No se puede saltar un periodo: el lote cubre periodos seguidos.",
  ],
  "p4-lote-min": [
    null,
    "El mínimo obliga a pedir 350 aunque falten menos.",
    "No se suman: el mínimo sustituye a la neta si es mayor.",
    "Eso es lo que sobra, no lo que se recibe.",
  ],
  "p4-l4l": [
    null,
    "Es al revés: lanza un pedido en cada periodo con neta.",
    "Eso lo hacen el POQ y el PP, no lote a lote.",
    "Los atrasos dependen del tiempo de suministro, no del lote.",
  ],
  "p4-coste": [
    null,
    "Falta el coste de guardar lo que se adelanta.",
    "El stock de seguridad es el mismo con cualquier lote.",
    "El precio de compra no cambia con el tipo de lote.",
  ],
  "p4-cascada": [
    null,
    "Las brutas del hijo salen de los lanzamientos del padre, que sí cambian.",
    "Es al revés: el POQ junta, no reparte.",
    "El hijo se sigue necesitando para cada unidad del padre.",
  ],
  "p4-poq-pp": [
    null,
    "Está al revés: el EPP es de la regla partes-período.",
    "Ninguno cambia las netas; los dos las agrupan.",
    "Los dos sirven para compras y para fabricación.",
  ],
};

export const OPCIONES_TEMA_6: Record<string, OptionWhy> = Object.fromEntries(
  TEMA_6_RAW.map((q, i) => [q.id, reorder(WHY[q.id]!, q.answer, TEMA_6_TARGET[i]!)]),
);

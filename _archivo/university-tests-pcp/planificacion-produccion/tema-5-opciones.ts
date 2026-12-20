import type { OptionWhy } from "../types";
import { reorder } from "./tema-7";
import { TEMA_5_RAW, TEMA_5_TARGET } from "./tema-5";

/**
 * «¿por qué no?» de las opciones que no valen del test del tema 5 (capacidad), escritos en el orden original de
 * `options` (la correcta, con null) y recolocados igual que las opciones.
 */
const WHY: Record<string, OptionWhy> = {
  "p5-carga": [
    null,
    "Eso es la capacidad disponible, con la que se compara la carga.",
    "Eso es la capacidad requerida de un pedido; la carga suma las de todos.",
    "Eso es la utilización, uno de los factores de la capacidad disponible.",
  ],
  "p5-ctue": [
    null,
    "Es T · U: falta multiplicar por la eficiencia.",
    "Es T · E: falta quitar el tiempo de paradas con la utilización.",
    "Sale de dividir entre la eficiencia; hay que multiplicar.",
  ],
  "p5-eficiencia": [
    null,
    "Eso sería la utilización, que no puede pasar del 100 %.",
    "Las paradas las recoge la utilización, no la eficiencia.",
    "Es al revés: rinden más que el estándar, no menos.",
  ],
  "p5-rccp-nivel": [
    null,
    "El plan agregado se comprueba con la planificación de recursos.",
    "Las órdenes del MRP se comprueban con el CRP, que tiene más detalle.",
    "La secuencia de cada máquina se controla con entradas y salidas.",
  ],
  "p5-cpof-datos": [
    null,
    "La BoL por centro la usan las listas de capacidad, no el CPOF.",
    "Rutas y lotes hacen falta para calcular la BoL, no para el CPOF.",
    "Las órdenes del MRP las usa el CRP.",
  ],
  "p5-cpof-calc": [
    null,
    "Se ha multiplicado por 0,03 en lugar de por 0,3.",
    "Es la parte de los demás centros: 100 − 30.",
    "Son las horas históricas del centro, no su parte de la carga nueva.",
  ],
  "p5-cpof-limite": [
    null,
    "Un MPS estable no afecta al reparto por porcentajes.",
    "Una capacidad constante es lo habitual; no estropea el reparto.",
    "Medir en horas estándar es lo correcto en cualquier método.",
  ],
  "p5-unitario": [
    null,
    "Se ha sumado toda la preparación a una sola pieza; hay que repartirla en el lote.",
    "Falta la parte de la preparación que toca a cada pieza.",
    "Eso es solo la preparación repartida; falta el tiempo de la pieza.",
  ],
  "p5-bol-mult": [
    null,
    "Se ha contado una sola unidad de K; el producto lleva dos.",
    "Falta sumar lo que carga R.",
    "Se ha contado dos veces R además de los dos K.",
  ],
  "p5-bol-lote": [
    null,
    "El tiempo de cada pieza no se reparte: solo baja la preparación.",
    "Cada lote tarda más, pero se reparte entre más piezas: no sube.",
    "La parte de preparación sí cambia con el tamaño del lote.",
  ],
  "p5-listas-formula": [
    null,
    "Eso es el CPOF, que reparte con el histórico.",
    "La capacidad no se multiplica: se compara con la carga.",
    "La eficiencia entra en la capacidad, no en la carga.",
  ],
  "p5-listas-calc": [
    null,
    "Se han sumado las unidades sin multiplicar por las horas.",
    "Se ha multiplicado por 2 también Q, que carga 1 h.",
    "Se han cruzado las horas: 2 · 20 + 1 · 25.",
  ],
  "p5-sobrecarga": [
    null,
    "Un turno fijo es para sobrecargas grandes o repetidas.",
    "Retrasar todo el plan entregaría tarde todo lo demás.",
    "Una inversión así no se justifica por una semana.",
  ],
  "p5-adelantar": [
    null,
    "La semana elegida tiene hueco: no hacen falta horas extra.",
    "Adelantar entrega antes, no tarde.",
    "No se subcontrata nada: se hace en casa antes.",
  ],
  "p5-perfil": [
    null,
    "La mezcla histórica es la idea del CPOF.",
    "Órdenes en curso e inventario los tiene en cuenta el CRP.",
    "La eficiencia forma parte de la capacidad, en todos los métodos.",
  ],
  "p5-finita": [
    null,
    "Eso es la carga infinita.",
    "Nada se quita: se hace más tarde.",
    "Cada operación tiene su centro; no se reparte entre otros.",
  ],
};

export const OPCIONES_TEMA_5: Record<string, OptionWhy> = Object.fromEntries(
  TEMA_5_RAW.map((q, i) => [q.id, reorder(WHY[q.id]!, q.answer, TEMA_5_TARGET[i]!)]),
);

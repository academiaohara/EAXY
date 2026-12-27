import type { OptionWhy } from "../types";

/** «¿por qué no?» de las opciones que no valen del test del tema 3 (Entorno y estrategia), en el orden de `options`. */
export const OPCIONES_TEMA_3: Record<string, OptionWhy> = {
  "e3-planta": ["Está al revés: lo que afecta a todas es general.", null, "La normativa obliga a todo tipo de empresas, no solo a su sector.", "Los competidores solo importan a las empresas de su actividad."],
  "e3-factor": ["Sería económico si cambiaran la renta, los precios o el tipo de interés.", "No hay ninguna ley por medio.", "No ha cambiado ninguna técnica.", null],
  "e3-sustitutivo": [null, "Es un competidor directo: vende lo mismo.", "Es un complementario: se usa con el reloj, no en su lugar.", "Es un cliente, o un distribuidor."],
  "e3-poder": ["Si uno se va, el vendedor apenas lo nota.", "Entonces manda el vendedor, porque no hay otro.", null, "Eso los ata al proveedor y les quita poder."],
  "e3-rivalidad": ["Si hay clientes nuevos para todas, se pelea menos.", null, "Los productos distintos no compiten solo por precio.", "Si es fácil irse, las que ganan poco se van y quedan menos."],
  "e3-concesion": ["Un sustitutivo es otro producto, como el tren.", "En esa ruta queda una sola empresa: hay menos rivalidad.", "Una barrera de salida frena a la que está dentro; estas están fuera.", null],
  "e3-especifico": [null, "Se vende bien: sirve en muchos negocios.", "El dinero vale para cualquier cosa.", "Lo puede usar cualquier empresa."],
  "e3-escala": ["Es la parte de costes fijos que carga cada unidad al principio, no lo que baja.", "El total no cambia, pero se reparte entre más unidades.", null, "Es lo que cuesta cada unidad al final, no la diferencia."],
  "e3-dafo": ["No es algo suyo: la decisión es del Estado.", null, "Ni es interno ni le perjudica.", "Viene de fuera, pero le favorece."],
  "e3-interno": [null, "Esas dos vienen del entorno.", "La amenaza viene de fuera.", "La oportunidad viene de fuera."],
  "e3-nivel": ["Sería funcional si fuera cosa de un departamento.", "La competitiva decide cómo ganar dentro de un negocio.", "Los tres niveles son corporativo, competitivo y funcional.", null],
  "e3-valor": ["Es producción: actividad primaria.", "Es logística de salida: actividad primaria.", null, "Es servicio posventa: actividad primaria."],
  "e3-atras": ["Los medicamentos no son una fase previa de la enseñanza.", "El coche usa combustible, pero no sirve para producirlo.", null, "Construir no es una fase previa de dar telefonía: es otro negocio."],
  "e3-adelante": [null, "Sería hacia atrás si comprara a quien le vende los componentes.", "Vender sus productos sigue siendo parte de la misma cadena.", "Subcontratar es encargar una fase a otra; aquí la asume ella."],
  "e3-subcontratar": ["El plazo pasa a depender de la otra empresa.", "Al revés: se depende más.", "Eso es una ventaja de integrar.", null],
  "e3-diversificar": ["Comparten el motor: sí hay relación.", null, "El cortacésped no es una fase posterior del motor de barco.", "Quien compra un motor de barco no suele buscar un cortacésped."],
  "e3-conjunta": ["En la franquicia se cede la marca y el método, sin crear una sociedad común.", "En la licencia solo se cede un derecho a cambio de dinero.", null, "En la absorción, una empresa se queda con la otra."],
  "e3-innovacion": [null, "La de proceso abarata, pero el producto sigue siendo igual que los demás.", "Un producto nuevo no baja el coste; suele subirlo.", "Sí influye: cada una refuerza una ventaja distinta."],
  "e3-riesgo": ["La gran escala es una vía del liderazgo en costes.", null, "La rigidez es el riesgo típico del liderazgo en costes.", "Quien se diferencia cobra más, no menos."],
};

import type { NotebookDoubt } from "../tutor";

/** Dudas del tutor para las lecciones del Tema 8: una lista por hoja. */
type Pages = readonly (readonly NotebookDoubt[])[];
const d = (id: string, label: string, message: string, detail: string): NotebookDoubt => ({ id, label, message, detail: [detail] });

export const H01_DOUBTS: Pages = [
  [d("para-que-capas", "¿Para qué sirven las capas?", "Para dar a cada clase de línea su color, grosor y tipo de una sola vez.", "También permiten apagar o no imprimir una clase entera.")],
  [d("que-es-iso", "¿Qué significan ISO02 e ISO04?", "Son tipos de línea normalizados: ISO02 es de trazos e ISO04 de trazo largo y punto.", "Trazos para aristas ocultas; trazo y punto para ejes.")],
  [d("por-capa", "¿Qué es «PorCapa»?", "La entidad toma el color, el tipo y el grosor de su capa.", "Si fijas un color a mano, deja de obedecer a la capa.")],
  [d("no-se-ven", "No veo los trazos ni los grosores", "Activa la visualización del grosor de línea y revisa la escala del tipo de línea (ESCALATL).", "En el papel, PSLTSCALE a 1 hace que los trazos midan lo mismo sea cual sea la ventana.")],
];
export const H02_DOUBTS: Pages = [
  [d("cota-rara", "¿Por qué me sale una cota con decimales?", "Porque algún punto se dio a ojo y la línea no mide justo.", "Usa coordenadas, ORTO y referencias a objetos.")],
  [d("arroba", "¿Qué hace la arroba?", "Indica que las cifras se cuentan desde el último punto, no desde el origen.", "Con la entrada dinámica activada, el segundo punto ya se toma como relativo.")],
  [d("simetria", "¿SIMETRIA borra el original?", "Pregunta al final si quieres borrar los objetos de origen: contesta que no.", "Se define el eje con dos puntos.")],
  [d("recorta", "RECORTA me quita lo que no era", "Se pulsa sobre el trozo que sobra, no sobre el que quieres conservar.", "Deshaz y vuelve a pulsar al otro lado del cruce.")],
];
export const H03_DOUBTS: Pages = [
  [d("por-que-no-escalar", "¿Por qué no reduzco el dibujo?", "Porque en Modelo se dibuja siempre a tamaño natural.", "Si reduces la pieza, las cotas medirán la pieza reducida.")],
  [d("que-es-ventana", "¿Qué es una ventana gráfica?", "Un recorte del papel por el que se ve el espacio Modelo.", "Puede haber varias, cada una con su escala.")],
  [d("escalas", "¿Por qué no 1:3?", "No es una escala normalizada. Se usan 1:1, 1:2, 1:5, 1:10 y 2:1, 5:1, 10:1.", "Si el enunciado impone otra, se usa la del enunciado.")],
  [d("marco", "¿Cómo oculto el marco de la ventana?", "Pon la ventana en una capa propia y márcala como no imprimible.", "El contenido se sigue imprimiendo.")],
];
export const H04_DOUBTS: Pages = [
  [d("plantilla", "¿Qué es acadiso.dwt?", "La plantilla métrica de AutoCAD: un dibujo vacío en milímetros.", "Se elige al crear el dibujo nuevo.")],
  [d("dos-archivos", "¿Por qué DWG y PDF?", "El DWG enseña cómo lo has construido; el PDF, cómo queda impreso.", "El enunciado pide subir los dos antes de que acabe el tiempo.")],
  [d("cota-mitad", "En el papel la cota me sale a la mitad", "La cota no está asociada a la pieza y mide milímetros de papel.", "Activa las cotas asociativas (DIMASSOC a 2) y engancha en los puntos de la vista.")],
  [d("orden", "¿Da igual preparar antes el papel o dibujar?", "Sí: son independientes.", "Lo que no puede ir antes es la ventana con su escala ni las cotas en el papel.")],
];

import type { NotebookDoubt } from "../tutor";

type Pages = readonly (readonly NotebookDoubt[])[];
const d = (id: string, label: string, message: string, detail: string): NotebookDoubt => ({ id, label, message, detail: [detail] });

export const F01_DOUBTS: Pages = [
  [d("familia", "¿Por qué hay tantas soluciones?", "La ecuación solo fija la pendiente en cada punto.", "Falta decir por dónde empieza la curva: eso lo hace el dato inicial.")],
  [d("sustituir", "¿Tengo que resolver la ecuación?", "No. Si te dan la función, solo se sustituye.", "Se deriva por un lado y se calcula f(t, y) por otro; deben coincidir para todo t.")],
  [d("campo", "¿Qué son esas rayitas?", "La pendiente que la ecuación manda en cada punto.", "Se calculan sin conocer ninguna solución.")],
  [d("orden", "¿Y si no coincide el dato inicial?", "La función cumple la ecuación, pero no es la solución del problema.", "Hay que escoger la constante.")],
];
export const F02_DOUBTS: Pages = [
  [d("recta", "¿Por qué una recta?", "Porque solo conocemos la pendiente en el punto de partida.", "En un tramo corto, la curva se parece a su tangente.")],
  [d("h", "¿Cuánto vale h?", "Es la longitud del intervalo dividida entre el número de pasos.", "Tres nodos son dos pasos.")],
  [d("acumula", "¿Por qué se separa cada vez más?", "Cada paso sale de un punto que ya tenía error.", "La pendiente se mide en la curva aproximada, no en la exacta.")],
  [d("redondeo", "¿Puedo redondear cada fila?", "Guarda al menos cuatro decimales.", "El redondeo de una fila pasa a todas las siguientes.")],
  [d("pista", "Dame una pista", "Empieza por el primer punto y no pases al segundo hasta tenerlo.", "En cada tramo, calcula t − y en el punto de la izquierda.")],
];
export const F03_DOUBTS: Pages = [
  [d("dos", "¿Para qué dos pendientes?", "La del principio se queda corta o larga si la curva se dobla.", "La media de las dos pendientes compensa ese giro.")],
  [d("predicho", "¿El punto predicho es la solución?", "No. Solo sirve para medir la segunda pendiente.", "El paso bueno sale siempre del punto de partida.")],
  [d("medio", "¿En qué se diferencia del punto medio?", "El punto medio avanza medio paso y usa solo la pendiente de allí.", "Heun avanza un paso entero y hace la media.")],
  [d("t2", "¿Qué t lleva k₂?", "El del final del paso, tₙ + h.", "Y la y predicha, no la del principio.")],
];
export const F04_DOUBTS: Pages = [
  [d("mitad", "¿Es exactamente la mitad?", "No: se acerca a la mitad cuanto más pequeño es h.", "Con pasos grandes la regla es solo orientativa.")],
  [d("orden", "¿Qué es el orden?", "El exponente de h en el error.", "Orden 2 quiere decir error proporcional a h².")],
  [d("exacta", "¿Por qué Heun hace de exacta?", "Su error es mucho menor que el de Euler.", "Al restar, casi todo lo que queda es error de Euler.")],
  [d("arriba", "¿Redondeo el número de pasos?", "Siempre hacia arriba.", "Con un paso menos el error todavía pasa de la tolerancia.")],
];
export const F05_DOUBTS: Pages = [
  [d("cuantas", "¿Cuántas incógnitas salen?", "Tantas como el orden de la derivada más alta.", "Una ecuación de orden 3 da un sistema de 3.")],
  [d("vez", "¿Puedo avanzar primero una incógnita?", "No: todas avanzan a la vez.", "Las pendientes se calculan con los valores viejos de todas.")],
  [d("cual", "¿Qué método uso?", "El que escriba el enunciado.", "Mira en qué tiempo y en qué punto se calcula K₂.")],
  [d("hk", "¿K lleva la h dentro?", "En esta forma sí: K = h·F.", "Por eso al final no se vuelve a multiplicar por h.")],
];

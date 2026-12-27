import type { NotebookDoubt } from "../tutor";

type Pages = readonly (readonly NotebookDoubt[])[];
const d = (id: string, label: string, message: string, detail: string): NotebookDoubt => ({ id, label, message, detail: [detail] });

export const D01_DOUBTS: Pages = [
  [d("angulo", "¿Qué ángulo es θ?", "El que forman la velocidad y el campo.", "Si v es paralela a B, sen θ = 0 y no hay fuerza.")],
  [d("orden", "¿Importa el orden v, B?", "Sí: si cambias el orden, la flecha sale al revés.", "Por eso se escribe siempre v × B.")],
  [d("electron", "¿Cambio v o F con el electrón?", "Calcula v × B y al final dale la vuelta.", "Así solo cambias una cosa y no la olvidas.")],
  [d("trabajo", "¿El campo magnético acelera?", "Cambia la dirección, no la rapidez.", "La fuerza es perpendicular a v y no hace trabajo.")],
  [d("pista", "Dame una pista", "Piensa primero hacia dónde tendría que ir v × B.", "Como la carga es negativa, va al contrario que la fuerza pedida.")],
];

export const D02_DOUBTS: Pages = [
  [d("centro", "¿Hacia dónde queda el centro?", "Hacia donde apunta la fuerza.", "Dibuja la fuerza en el punto de entrada: el centro está en esa dirección.")],
  [d("masa", "¿Por qué el pesado gira más abierto?", "Cuesta más desviarlo.", "Con la misma fuerza, más masa significa menos aceleración hacia el centro.")],
  [d("periodo", "¿El periodo depende de v?", "No: al ir más rápido el círculo es mayor en la misma proporción.", "Las dos cosas se compensan.")],
  [d("diametro", "¿Cuándo uso el diámetro?", "Cuando entra y sale tras media vuelta.", "La distancia entre entrada y salida es 2r.")],
  [d("pista", "Dame una pista", "Compara m / |q| con el del protón.", "Después decide hacia qué lado gira una carga negativa.")],
];

export const D03_DOUBTS: Pages = [
  [d("suma", "¿Se suman como números?", "No: se suman como vectores.", "Dibuja cada fuerza por separado antes de sumar.")],
  [d("carga", "¿Y si la partícula es negativa?", "Se dan la vuelta las dos fuerzas.", "Siguen anulándose: la velocidad elegida no cambia.")],
  [d("placas", "¿Hacia dónde va E entre placas?", "De la placa de más potencial a la de menos.", "Su módulo es la diferencia de potencial entre la separación.")],
  [d("m", "¿Aparecen q o m en v = E / B?", "No: se cancelan.", "Por eso el selector filtra velocidades, no partículas.")],
  [d("pista", "Dame una pista", "La fuerza eléctrica sobre el protón va hacia abajo.", "La magnética tiene que igualarla hacia arriba.")],
];

export const D04_DOUBTS: Pages = [
  [d("l", "¿Qué es el vector L?", "Tiene la longitud del tramo y el sentido de la corriente.", "La corriente va en el sentido de L, así que I se toma positiva.")],
  [d("forma", "¿Da igual la forma del cable?", "En un campo uniforme, sí.", "Las partes que van y vuelven se compensan y queda solo de un extremo al otro.")],
  [d("cero", "¿Una espira cerrada nunca tiene fuerza?", "Solo si B es uniforme.", "Junto a un hilo recto B cambia con la distancia y la fuerza total no es nula.")],
  [d("tresd", "¿Y si el cable va en 3D?", "Igual: une el primer punto con el último.", "Luego haz el producto vectorial con componentes.")],
  [d("pista", "Dame una pista", "Con B entrante, una L horizontal da una fuerza vertical.", "Piensa qué componente de AC produce cada componente de F.")],
];

export const D05_DOUBTS: Pages = [
  [d("s", "¿Hacia dónde apunta m?", "Con los dedos según la corriente, el pulgar marca m.", "Vista de frente, corriente antihoraria da m saliendo del papel.")],
  [d("fuerza", "Si la fuerza total es cero, ¿por qué gira?", "Las dos fuerzas no están en la misma línea.", "Forman un par: no desplazan, pero hacen girar.")],
  [d("equilibrio", "¿Los 180° no son equilibrio?", "Sí, pero inestable.", "Basta un pequeño empujón para que dé media vuelta.")],
  [d("eje", "¿Cuál es el eje de giro?", "El que marca la dirección del vector momento.", "Es perpendicular a m y a B.")],
  [d("pista", "Dame una pista", "El módulo del momento va con el seno del ángulo.", "Hay dos ángulos con la mitad; uno solo es obtuso.")],
];

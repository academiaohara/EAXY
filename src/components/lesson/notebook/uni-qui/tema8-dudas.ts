/** Química; Tema 8: dudas de las lecciones (teoría; cálculo; reto). */
import type { NotebookDoubt } from "../tutor";

type Pages = readonly (readonly NotebookDoubt[])[];
const d = (id: string, label: string, message: string, detail: string): NotebookDoubt => ({ id, label, message, detail: [detail] });

export const H01_DOUBTS: Pages = [
  [d("h3o", "¿H⁺ o H₃O⁺?", "Es lo mismo escrito de dos formas.", "El H⁺ suelto no existe en agua: va unido a una molécula de H₂O.")],
  [d("par", "¿Cómo reconozco un par?", "Las dos especies se diferencian en un solo H⁺.", "Al quitar el H⁺ también cambia la carga en una unidad: HCN y CN⁻.")],
  [d("anf", "¿Todo ion con H es anfótero?", "No: necesita poder ceder un H y también captar otro.", "El HCO₃⁻ hace las dos cosas; el OH⁻ en agua no cede su H.")],
  [d("orden", "¿Por dónde empiezo?", "Por el H que se mueve.", "Busca qué especie tiene un H menos al otro lado: esa era el ácido.")],
  [d("pista", "Dame una pista", "Compara cada especie de la izquierda con su pareja de la derecha.", "Pregúntate si ha ganado o ha perdido un H.")],
];
export const H02_DOUBTS: Pages = [
  [d("h2so4", "¿Y el H₂SO₄?", "Su primer H sale del todo; el segundo, solo en parte.", "Si no te dan la constante del segundo, se suelen contar los dos: [H⁺] = 2c.")],
  [d("log", "¿Por qué el signo menos?", "Para que el pH salga positivo.", "El logaritmo de un número menor que 1 es negativo.")],
  [d("diluido", "¿Cuándo cuenta el agua?", "Cuando el ácido o la base están cerca de 10⁻⁷ M o por debajo.", "Con 10⁻³ M el agua aporta tan poco que se desprecia.")],
  [d("base", "¿Puedo usar pH con una base?", "Sí, pero se llega por el pOH.", "La base te da OH⁻; con pH + pOH = 14 pasas al pH.")],
  [d("pista2", "Dame una pista", "Cuenta cuántos OH⁻ suelta cada fórmula de Ca(OH)₂.", "Después busca el pOH y por último el pH.")],
];
export const H03_DOUBTS: Pages = [
  [d("fuerte", "¿Débil es lo mismo que diluido?", "No: débil significa que se ioniza poco.", "Diluido significa que hay poca cantidad por litro.")],
  [d("aprox", "¿Cuándo puedo quitar la x de abajo?", "Cuando x es menor que el 5 % de c.", "Si al comprobarlo pasa del 5 %, resuelve la ecuación de segundo grado.")],
  [d("kakb", "¿De dónde sale Ka · Kb = Kw?", "De sumar la disociación del ácido y la de su base conjugada.", "La suma es la autoionización del agua.")],
  [d("base3", "¿Y si es una base débil?", "La x es [OH⁻], no [H⁺].", "Sacas el pOH y después restas a 14.")],
  [d("pista3", "Dame una pista", "La base se gasta y sus productos aparecen.", "Mira los coeficientes de la reacción.")],
];
export const H04_DOUBTS: Pages = [
  [d("sal", "¿Toda sal se disocia entera?", "Las solubles que salen aquí, sí.", "La duda no es si se separa, sino qué hacen luego sus iones con el agua.")],
  [d("dos", "¿Y si los dos iones son débiles?", "Compiten: se compara Ka del catión con Kb del anión.", "Si Ka es mayor, ácida; si Kb es mayor, básica.")],
  [d("kb", "¿Me dan Ka y necesito Kb?", "Se calcula con Kb = Kw / Ka.", "Ka es la del ácido del que procede el anión.")],
  [d("orden4", "¿Qué escribo en el examen?", "Disociación, hidrólisis, constante y pH, en ese orden.", "La ecuación de hidrólisis justifica si la disolución es ácida o básica.")],
  [d("pista4", "Dame una pista", "Separa cada sal en catión y anión.", "Pregúntate de qué ácido y de qué base viene cada ion.")],
];
export const H05_DOUBTS: Pages = [
  [d("dos5", "¿Y con Ca(OH)₂?", "Cada mol da dos moles de OH⁻.", "Por eso hace falta la mitad de moles de base que de un ácido monoprótico.")],
  [d("siete", "¿No es siempre pH 7?", "Solo si ácido y base son fuertes.", "Con un débil, la sal que queda reacciona con el agua.")],
  [d("vol", "¿Qué volumen uso al final?", "La suma de los dos volúmenes.", "Si la base se añade en sólido, el volumen no cambia.")],
  [d("orden5", "¿Puedo igualar M·V directamente?", "Sí, contando los H⁺ y los OH⁻ que da cada uno.", "Es la igualdad de moles escrita con concentraciones.")],
  [d("pista5", "Dame una pista", "Calcula primero los milimoles de H⁺ que hay en el vaso.", "La base tiene la mitad de concentración que el ácido.")],
];
export const H06_DOUBTS: Pages = [
  [d("salto", "¿Qué es el salto?", "La zona donde una gota cambia mucho el pH.", "Está alrededor del punto de equivalencia.")],
  [d("mitad", "¿Por qué la débil empieza más arriba?", "Porque suelta menos H⁺ a la misma concentración.", "Y en su equivalencia queda una base conjugada: pH mayor que 7.")],
  [d("viraje", "¿Punto final y equivalencia son lo mismo?", "No: el punto final es cuando ves cambiar el color.", "Con un buen indicador los dos volúmenes casi coinciden.")],
  [d("orden6", "¿Cómo sé en qué zona estoy?", "Compara los moles de base añadidos con los de ácido.", "Menos base: antes. Iguales: equivalencia. Más: después.")],
  [d("pista6", "Dame una pista", "El intervalo de color debe quedar entero en el tramo vertical.", "Mira entre qué valores de pH sube casi de golpe la curva.")],
];
export const H07_DOUBTS: Pages = [
  [d("sal", "¿Por qué añado una sal?", "Porque trae mucha base conjugada, que el ácido solo casi no produce.", "El acetato de sodio se disocia del todo.")],
  [d("gasta", "¿No se neutraliza el HA con el A⁻?", "No hay nada que ganar: saldría otra vez HA y A⁻.", "Son un par conjugado y conviven.")],
  [d("volumen", "¿Importa el volumen?", "Para el pH no, porque se cancela en el cociente.", "Sí para la capacidad: con más moles aguanta más.")],
  [d("orden7", "¿Primero reacciono o uso la fórmula?", "Primero la reacción con lo añadido.", "La fórmula se aplica con los moles que quedan.")],
  [d("pista7", "Dame una pista", "El logaritmo del cociente tiene que valer 0,30.", "Recuerda cuánto vale el logaritmo de 2.")],
];

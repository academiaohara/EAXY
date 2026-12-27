/** Dudas de las lecciones del tema 6: una lista por hoja. */
import type { NotebookDoubt } from "../tutor";

type Pages = readonly (readonly NotebookDoubt[])[];
const d = (id: string, label: string, message: string, detail: string): NotebookDoubt => ({ id, label, message, detail: [detail] });

export const F01_DOUBTS: Pages = [
  [d("para", "¿Para qué acotar si va a escala?", "Porque nadie mide sobre el papel: el papel se deforma y la regla se equivoca.", "La medida que vale es la escrita.")],
  [d("total", "¿Siempre hay que poner el total?", "Sí, salvo en extremos redondos.", "Así quien fabrica no tiene que sumar para cortar el material.")],
  [d("cadena", "¿Y cuál de la cadena dejo sin poner?", "La que menos importe: la que puede salir restando sin problema.", "Aquí el 60, porque el escalón se mide desde la cara izquierda.")],
  [d("orden", "¿Importa el orden en que acoto?", "Ayuda mucho: totales, forma y situación.", "Si sigues siempre ese orden no se te olvida ninguna.")],
  [d("pista", "No me sale", "Repasa dirección por dirección: anchos, alturas, fondo y diámetro.", "Si una medida sale sumando otras dos que ya tienes, no la pongas.")],
];
export const F02_DOUBTS: Pages = [
  [d("o", "¿Si se ve redondo hace falta Ø?", "Sí, siempre que acotes un diámetro.", "En el alzado cortado no se ve redondo: lo dice el símbolo.")],
  [d("por", "¿Por qué 4 × y no cuatro cotas?", "Porque son iguales: se escribe una vez y se dice cuántos hay.", "Repetirlas es repetir cotas.")],
  [d("rosca", "¿Qué es la M?", "Rosca métrica. M16 es una rosca de 16 mm de diámetro nominal.", "El agujero previo es menor y no hace falta acotarlo.")],
  [d("chaf", "¿2 × 45° son dos chaflanes?", "No: 2 es lo que mide el chaflán a lo largo del eje y 45° su ángulo.", "Aquí la × no cuenta elementos.")],
  [d("pista", "No me sale", "Busca en cada pareja la que lleva el símbolo completo.", "Plato, cuello, agujero, taladros y chaflán; y dos largos.")],
];
export const F03_DOUBTS: Pages = [
  [d("sitio", "¿Da igual la vista si la medida es la misma?", "No: se pone donde la forma se reconoce de un vistazo.", "Quien lee busca la medida junto a la forma.")],
  [d("ocultas", "¿Por qué no sobre ocultas?", "Porque una línea a trazos se confunde y no se sabe qué arista es.", "Con un corte pasa a ser vista.")],
  [d("dentro", "¿Nunca dentro de la pieza?", "Solo si fuera quedaría lejísimos y no hay rayado que cruzar.", "En el examen, ponlas fuera.")],
  [d("lado", "¿Izquierda o derecha?", "Las dos valen si la línea auxiliar no cruza media pieza.", "Reparte para que no se amontonen.")],
  [d("pista", "No me sale", "Diámetros de cuerpo y agujero central en el corte; taladros en la planta.", "Y de la altura del cilindro y la base, solo una además del total.")],
];
export const F04_DOUBTS: Pages = [
  [d("cuantas", "¿Cuántas vistas hago?", "Las menos que definan la pieza sin dudas.", "Una vista que no lleva ninguna cota suele sobrar.")],
  [d("simetria", "¿Por qué se corta por ese plano?", "Porque pasa por los ejes de los dos agujeros.", "Un solo corte los enseña a la vez.")],
  [d("escala", "¿1:2 o 2:1?", "1:2 reduce a la mitad; 2:1 amplía al doble.", "El primer número es el dibujo.")],
  [d("orden", "¿Por dónde empiezo a acotar?", "Por las distancias entre ejes.", "De ellas cuelga todo lo demás.")],
  [d("pista", "No me sale", "Una cota entre centros, cuatro diámetros y tres alturas.", "Los lados inclinados son tangentes: no se acotan.")],
  [d("papel", "¿Cómo hallo la escala?", "Divide lo que mide en el papel entre lo que dice la cota.", "Simplifica la fracción hasta que un número sea 1.")],
];

import type { NotebookDoubt } from "../tutor";

type Pages = readonly (readonly NotebookDoubt[])[];
const d = (id: string, label: string, message: string, detail: string): NotebookDoubt => ({ id, label, message, detail: [detail] });

export const A01_DOUBTS: Pages = [
  [d("memoria", "¿Hay que saberlas de memoria?", "Sí: son pocas y salen en casi todos los enunciados.", "Si fallas la fórmula, fallan la masa molar y todo lo que viene detrás.")],
  [d("parentesis", "¿Cuándo pongo paréntesis?", "Cuando un ion de varios átomos se repite.", "En Al₂(SO₄)₃ el 3 multiplica al azufre y a los cuatro oxígenos.")],
  [d("romano", "¿Qué es el (II) de cobre(II)?", "Es la carga del cobre en ese compuesto.", "Cobre(II) es Cu²⁺; hierro(III) es Fe³⁺.")],
  [d("orden", "¿Qué ion escribo primero?", "Primero el positivo y después el negativo.", "Al nombrar se hace al revés: sulfato de cobre.")],
  [d("pista", "¿Cómo empiezo el reto?", "Compara la carga positiva total con la negativa.", "Busca el número más pequeño que sea múltiplo de 2 y de 3.")],
];

export const A02_DOUBTS: Pages = [
  [d("particulas", "¿Para qué sirve el mol?", "Las reacciones van por partículas, pero la balanza da gramos.", "El mol permite contar partículas pesando.")],
  [d("cuales", "¿De dónde saco las masas atómicas?", "Las da el enunciado o la tabla periódica.", "Usa las del enunciado aunque recuerdes otras con más decimales.")],
  [d("cien", "¿Los porcentajes deben sumar 100?", "Sí, salvo por el redondeo.", "Si no suman 100, falta un elemento o hay un subíndice mal.")],
  [d("molecula", "¿Y si piden átomos?", "Se pasa a moles, se multiplica por el número de Avogadro y por el subíndice.", "Un mol de H₂SO₄ lleva cuatro moles de átomos de O.")],
];

export const A03_DOUBTS: Pages = [
  [d("iguales", "¿Pueden coincidir las dos fórmulas?", "Sí, si la proporción más simple ya es la molécula.", "Ocurre con el agua, H₂O.")],
  [d("decimal", "¿Y si sale 1 : 1,5?", "No se redondea: se multiplica todo por 2.", "Queda 2 : 3. Con 1,33 se multiplica por 3.")],
  [d("oxigeno", "¿Por qué el oxígeno no sale del CO₂?", "Parte del oxígeno del CO₂ y del agua viene del aire.", "Por eso el O del compuesto se calcula restando masas.")],
  [d("masa", "¿Para qué piden la masa molar?", "Para saber cuántas veces cabe la empírica en la molécula.", "La empírica sola no distingue C₂H₄ de C₄H₈.")],
  [d("pista", "¿Cómo empiezo el reto?", "Divide los tres números de moles entre el más pequeño.", "El más pequeño es el del oxígeno.")],
];

export const A04_DOUBTS: Pages = [
  [d("subindice", "¿Puedo cambiar un subíndice para ajustar?", "No: cambiarías la sustancia.", "Solo se cambian los coeficientes de delante.")],
  [d("gramos", "¿Los coeficientes valen para gramos?", "No: comparan moles.", "Primero se pasa de gramos a moles.")],
  [d("impureza", "¿Qué hago con las impurezas?", "Se quitan antes de calcular moles.", "Un 5 % de impurezas deja un 95 % de sustancia.")],
  [d("fraccion", "¿Y si un coeficiente sale fraccionario?", "Se multiplica toda la ecuación por el denominador.", "Con 13/2 se multiplica todo por 2.")],
  [d("pista", "¿Por dónde empiezo el reto?", "Por el carbono, luego el hidrógeno y al final el oxígeno.", "El O₂ se deja para el final porque solo lleva oxígeno.")],
];

export const A05_DOUBTS: Pages = [
  [d("menos", "¿El limitante es el que tiene menos gramos?", "No siempre.", "Hay que pasar a moles y dividir entre el coeficiente.")],
  [d("dividir", "¿Por qué divido entre el coeficiente?", "Así ves para cuántas veces de reacción da cada uno.", "El que da para menos veces se acaba antes.")],
  [d("mayor", "¿Puede salir un rendimiento mayor que 100 %?", "No.", "Si sale, se ha usado el reactivo en exceso o el producto no está seco.")],
  [d("sobra", "¿Cómo hallo lo que sobra?", "Moles iniciales menos moles gastados.", "Los gastados salen del limitante, con los coeficientes.")],
  [d("pista", "¿Cómo empiezo el reto?", "Cada vez gasta 1 N₂ y 3 H₂.", "Sube las veces mientras haya de los dos.")],
];

export const A06_DOUBTS: Pages = [
  [d("saturada", "¿Una disolución saturada puede admitir más soluto?", "Sí, si cambia la temperatura.", "En la mayoría de los sólidos, al calentar se disuelve más.")],
  [d("litro", "¿Por qué tomo 1 litro?", "La molaridad no depende de la cantidad que se mire.", "Con 1 L, los moles que salen ya son la molaridad.")],
  [d("agua", "¿Cuánta agua añado al diluir?", "La que haga falta hasta llegar al volumen final.", "No se restan volúmenes: se enrasa en el matraz aforado.")],
  [d("unidades", "¿Tengo que pasar a litros?", "En la dilución basta con usar la misma unidad a los dos lados.", "Para calcular moles, sí: en litros.")],
  [d("pista", "¿Cómo empiezo el reto?", "Los moles que necesitas al final salen de la disolución concentrada.", "Calcula primero cuántos mmol hay en 250 mL a 0,6 M.")],
];

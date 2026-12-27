import type { OptionWhy } from "../types";

export const OPCIONES_TEMA_6: Record<string, OptionWhy> = {
  "qca6-orden-global": ["Solo valdría si fuera una etapa elemental.", null, "Es la confusión entre coeficiente y orden.", "El número de productos no interviene en los órdenes."],
  "qca6-unidades-segundo": ["Son las de la velocidad, o de k en orden 0.", "Corresponden a orden 1.", null, "Corresponden a orden 3."],
  "qca6-duplicar": ["Solo si el orden es 1.", "Solo si el orden es 0.", null, "El coeficiente no es el orden, salvo en una etapa elemental."],
  "qca6-pareja": ["Con orden 1 la velocidad solo se triplicaría.", null, "Es el factor de la concentración, no el orden.", "Es el factor de la velocidad, no el exponente."],
  "qca6-tabla-k": ["Falta el cuadrado de A.", "Los órdenes están cambiados: se han usado los coeficientes.", "La ecuación está bien, pero k se ha calculado mal.", null],
  "qca6-tabla-cero": [null, "El número es correcto, pero son unidades de velocidad.", "Se ha dividido entre [A] sin elevarla al cuadrado.", "Se ha dividido por dos de más."],
  "qca6-catalizador-t": ["Baja la E_a, pero T sigue en la exponencial.", null, "ΔH depende de reactivos y productos, no del camino.", "Acelera igual la ida y la vuelta: K no cambia."],
  "qca6-perfil": ["Se ha medido la E_a desde el cero del eje.", "El signo de ΔH está al revés.", "Esa es la E_a de la reacción inversa.", null],
  "qca6-dos-t": [null, "Es constante frente a las concentraciones, no frente a T.", "La E_a no depende apenas de T: lo que cambia es la fracción de moléculas que la superan.", "El signo de ΔH afecta al equilibrio, no hace bajar k."],
  "qca6-elemental": ["Sería si chocaran dos moléculas de A.", "Se han usado los productos.", null, "Una etapa elemental no divide por un producto."],
  "qca6-intermedio": ["Es un reactivo: aparece en la global.", null, "Es un producto final.", "Es un producto: no se gasta después."],
  "qca6-rango": ["Predice orden 2 en NO₂ y 0 en CO.", null, "Predice orden 1 en NO₂ y 0 en CO.", "Predice orden 2 en CO."],
  "qca6-previo": ["No puede quedar un intermedio en la ecuación.", "Se ha olvidado que de cada I₂ salen dos I.", "El exponente del equilibrio se ha invertido.", null],
  "qca6-previo-nocl": ["Solo se ha contado un reactivo.", "Se ha parado en la etapa lenta, sin sustituir el intermedio.", null, "Se ha contado de más: hay dos NO y un Cl₂."],
};

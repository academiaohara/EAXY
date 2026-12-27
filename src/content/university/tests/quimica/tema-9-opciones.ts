/** Química; Tema 9: por qué falla cada opción. */
import type { OptionWhy } from "../types";
export const OPCIONES_TEMA_9: Record<string, OptionWhy> = {
  "qca9-redox-cual": ["El azufre y el hidrógeno cambian desde cero.", null, "El cinc se oxida y el cobre se reduce.", "El sodio se oxida y el cloro se reduce."],
  "qca9-numero-cr": ["Se ha tomado el número de oxígenos.", "Es la suma de los dos cromos, sin dividir.", null, "Es el valor del cromo tras reducirse."],
  "qca9-mn-hcl": [null, "En medio ácido el manganeso no se queda en +4.", "El hidrógeno no se reduce aquí.", "El manganeso no llega a metal."],
  "qca9-electrones": ["El agua va con los productos y es una reducción.", "Siete es el número del manganeso, no los electrones.", "La carga no queda igualada con tres.", null],
  "qca9-anodo": ["Eso describe el cátodo.", null, "El signo es el de la electrólisis, no el de la pila.", "Mezcla el proceso del cátodo con el signo del ánodo."],
  "qca9-puente": ["Allí van los cationes.", "Sin movimiento de iones la pila se para.", null, "Por el hilo solo viajan electrones."],
  "qca9-al-yodo": ["El yoduro no puede oxidar a un metal.", "El aluminio ya está oxidado.", "Es la reacción inversa: E° negativo.", null],
  "qca9-pb-na": [null, "Se ha multiplicado el potencial del sodio por 2.", "Se han sumado los dos valores con su signo.", "Se ha restado en orden contrario."],
  "qca9-signos": ["Es el caso de E° positivo.", null, "Se contradicen: con ΔG° positiva, K es menor que 1.", "Se contradicen: con ΔG° negativa, K es mayor que 1."],
  "qca9-nernst-sentido": ["Subiría si disminuyera un producto.", "Solo E° es independiente de las concentraciones.", null, "El potencial estándar es una constante."],
  "qca9-nernst-q": [null, "Se ha metido un sólido y falta el cuadrado.", "Está invertido.", "Faltan el gas y el exponente."],
  "qca9-electrolisis": ["En la electrólisis el ánodo es el positivo.", null, "El cátodo es el negativo.", "Los cationes huyen del polo positivo."],
  "qca9-salmuera": ["Un metal nunca se deposita en el ánodo.", "En agua gana la reducción del agua.", "El hidrógeno se forma por reducción, en el cátodo.", null],
  "qca9-sacrificio": ["El hierro se oxidaría en su lugar.", "Un sacrificio tiene que oxidarse.", null, "No habría diferencia de potencial."],
};

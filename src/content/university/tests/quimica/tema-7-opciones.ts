import type { OptionWhy } from "../types";

export const OPCIONES_TEMA_7: Record<string, OptionWhy> = {
  "qca7-depende": ["Las cantidades iniciales cambian la composición final, no K.", null, "El volumen puede desplazar el equilibrio, pero K sigue igual.", "El catalizador solo cambia la rapidez."],
  "qca7-solidos": ["Se han contado los 4 moles de H₂ y se ha olvidado el agua.", "Se ha contado el agua y se ha olvidado el H₂.", null, "Se han contado los sólidos al restar."],
  "qca7-negativa": ["La espontaneidad va con el signo de ΔG, no con una K negativa.", "El signo de K no dice nada del calor.", "Eso sería K menor que 1, que sigue siendo positiva.", null],
  "qca7-q-mayor": [null, "Eso ocurre cuando Q es menor que K.", "En equilibrio Q es igual a K.", "El sentido lo decide Q frente a K, no ΔH."],
  "qca7-calculo-q": ["Con Q menor que K no se gasta producto, se forma.", null, "Se ha multiplicado por el coeficiente en vez de elevar.", "Q no vale K solo porque haya 1 M de todo."],
  "qca7-tabla": ["Falta multiplicar por los coeficientes.", "El NH₃ tiene coeficiente 2.", null, "Los signos están cambiados."],
  "qca7-n2o4": [null, "Al reducir el volumen se va al lado con menos moles.", "Se ha multiplicado por RT en lugar de dividir.", "Están mal la conversión y el sentido."],
  "qca7-presion": ["Ese es el lado con más moles de gas.", "Hay distinto número de moles de gas a cada lado.", null, "Sin cambio de temperatura K no varía."],
  "qca7-nitrato": ["Al calentar una exotérmica se va a la izquierda.", null, "El sólido añadido no desplaza.", "Con más volumen se va hacia los gases."],
  "qca7-catalizador": ["Acelera también el sentido inverso.", "K solo cambia con la temperatura.", "No favorece ninguno de los dos sentidos.", null],
  "qca7-inerte": [null, "Eso pasa al reducir el volumen, no al añadir inerte.", "Eso pasaría a presión constante.", "Kp solo depende de la temperatura."],
  "qca7-signo-g": ["K nunca es negativa.", null, "Una exponencial no llega a cero.", "K mayor que 1 corresponde a ΔG° negativa."],
  "qca7-hoff": ["Eso ocurre en una exotérmica.", "K sí depende de la temperatura.", null, "K es siempre positiva."],
  "qca7-solido-masa": ["Se ha elevado al cuadrado la presión total.", "Se ha tomado la presión total como Kp.", "Es la presión de un gas, falta multiplicar las dos.", null],
};

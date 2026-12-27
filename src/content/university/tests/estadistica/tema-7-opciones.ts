import type { OptionWhy } from "../types";

export const OPCIONES_TEMA_7: Record<string, OptionWhy> = {
  "est7-definicion": ["El orden está al revés: saldría negativa.", null, "No son inversas: suman 1.", "La derivada de F es la densidad."],
  "est7-forma": ["Así se comporta F, la función de distribución.", "Es una probabilidad: no pasa de 1.", null, "Con el tiempo quedan menos piezas funcionando."],
  "est7-tasa": ["Haría falta una tasa decreciente.", "Depende de t: hay una potencia de t.", "Que el riesgo crezca no impide llegar.", null],
  "est7-complementario": [null, "Saldría negativo.", "Saldría mayor que 1.", "Es la probabilidad de que funcionen dos iguales."],
  "est7-serie-formula": ["La suma puede pasar de 1.", null, "El peor, no el mejor, limita la serie.", "Ese producto es el fallo de un paralelo."],
  "est7-serie-n": ["Añade un factor menor que 1 por bueno que sea.", "El producto queda por debajo del peor.", null, "La independencia permite multiplicar, no sube nada."],
  "est7-nombre": ["En serie basta un fallo para pararlo.", "Están ligados por el diagrama del sistema.", "La redundancia se monta en paralelo.", null],
  "est7-tres": [null, "Es la fiabilidad de los tres en serie.", "Es la de un solo componente.", "Se han contado fallos de más."],
  "est7-pasiva": ["En la activa todos están en marcha.", null, "En serie no hay reserva.", "La mayoría exige k de n funcionando."],
  "est7-vida": ["Es la redundancia activa.", "Es un sistema en serie.", null, "Multiplicar tiempos no da un tiempo."],
  "est7-comparar": ["La activa gasta las dos a la vez.", "Las vidas se combinan de forma distinta.", "En la activa se encienden juntas y sigue siendo menor.", null],
  "est7-paralelo-formula": [null, "Eso es la probabilidad de que falle.", "Mezcla la fórmula con las fiabilidades en vez de los fallos.", "La suma puede pasar de 1."],
  "est7-mejor": ["Más copias solo pueden ayudar.", null, "Aunque sean distintos, cada una suma un camino.", "El paralelo no empeora por las copias."],
  "est7-exponencial": ["Se suman las tasas, no se multiplican.", "Se multiplican las fiabilidades, no se suman.", null, "Es F(t), la probabilidad de haber fallado."],
  "est7-averiado": ["B no es el único camino: está C.", "Falta exigir que C funcione.", "Falta A, que está en serie.", null],
};

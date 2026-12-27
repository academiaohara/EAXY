import type { OptionWhy } from "../types";

/** Estadística; Tema 3: por qué falla cada opción. `null` solo en la correcta. */
export const OPCIONES_TEMA_3: Record<string, OptionWhy> = {
  "est3-esperanza": ["Es la media de 100, 10 y 0, como si los tres salieran igual.", null, "Es la suma de los premios, sin sus probabilidades.", "Se ha dividido 12 entre los tres premios. Las probabilidades ya hacen el promedio."],
  "est3-imposible": ["Es posible: por ejemplo, en un juego en el que se suele perder dinero.", "Es posible: ocurre con valores muy dispersos y media cercana a 0.", "Es posible: la media de un dado es 3,5.", null],
  "est3-puntos": ["No pasa: la probabilidad total de una variable siempre es 1.", null, "Sí se pueden medir. El problema es que hay infinitos.", "Una probabilidad nunca es negativa."],
  "est3-constante": ["Con ese valor el área es 0,75.", "Con ese valor el área es 1,5.", null, "Basta con que el área total valga 1."],
  "est3-menor-igual": [null, "En una discreta, el valor k puede tener probabilidad y las dos no coinciden.", "La simetría no influye en lo que vale un punto suelto.", "La normal lo cumple, pero también cualquier otra continua."],
  "est3-acumulada": ["Es obligatoria: al avanzar solo se añade probabilidad.", "Es obligatoria: sus valores son probabilidades.", "Es obligatoria: al final se acumula toda la probabilidad.", null],
  "est3-monedas": ["La Poisson no tiene máximo, y aquí no puede haber más de 10 caras.", "La exponencial mide tiempos, no recuentos.", null, "Esa cuenta éxitos en 5 pruebas, y aquí hay 10 lanzamientos."],
  "est3-al-menos": [null, "Se ha multiplicado 3 por 0,2, y las piezas pueden fallar a la vez.", "Es la probabilidad de exactamente una defectuosa.", "Es la probabilidad de que no haya ninguna."],
  "est3-tipificar": ["Se han cambiado los papeles de la media y la desviación.", "Se ha dividido entre la varianza.", "Es la operación contraria: pasa de la normal de media 0 a X.", null],
  "est3-simetria": ["Una probabilidad no puede ser negativa.", null, "Las dos áreas no son iguales: una cola es pequeña y la otra casi todo.", "Eso es el área entre 0 y 2."],
  "est3-lineal": [null, "Una desviación típica nunca es negativa.", "Se ha sumado el 20, que no cambia la dispersión.", "La media se ha sumado en vez de restarse."],
  "est3-tcl": ["No lo exige: sirve también con discretas.", "Al sumar, la forma cambia: la suma de varios dados no se reparte como un dado.", null, "La desviación de la suma crece con la raíz del número de sumandos."],
  "est3-entre": ["Es la probabilidad de no pasar de 7. Falta quitar lo que no llega a 3.", null, "Es la probabilidad de pasar de 3. Falta quitar lo que pasa de 7.", "Se ha usado la media como parámetro."],
  "est3-memoria": ["Es la probabilidad de esperar más de 20 desde el principio.", "La media no parte la exponencial en dos mitades.", "Es la probabilidad de que llame en esos 10 minutos.", null],
  "est3-proceso": [null, "La normal es simétrica y admite valores negativos, y un tiempo no.", "La binomial cuenta éxitos en un número fijo de pruebas.", "La Poisson cuenta averías, no mide tiempos."],
  "est3-forma": ["Eso pasa cuando la forma es mayor que 1.", "Eso pasa cuando la forma es exactamente 1.", null, "La forma no es la tasa, que además depende del tiempo."],
};

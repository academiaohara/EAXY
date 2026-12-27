import type { OptionWhy } from "../types";

export const OPCIONES_TEMA_6: Record<string, OptionWhy> = {
  "est6-grados": ["Es el número de casillas de la tabla.", "Se ha restado 1 al número de casillas.", null, "Se ha restado 2 a las filas y a las columnas sumadas."],
  "est6-esperada": [null, "Se ha calculado el 50 % de 80 sin usar el total.", "Se ha hecho 80 · 80 entre 200, con la columna dos veces.", "Se ha repartido 50 entre 4 y no se ha usado la columna."],
  "est6-rechazo": ["Cerca de 0 las observadas coinciden con las esperadas.", null, "Es una suma de cuadrados: no puede ser negativo.", "El tamaño de la muestra no es un valor crítico."],
  "est6-c-alto": ["Cerca de 0 indica que no hay relación.", "C sale de una raíz: no es negativo.", "C es siempre menor que 1.", null],
  "est6-distribucion": ["La t compara medias, y aquí hay categorías.", "La F compara varianzas de variables numéricas.", null, "Pearson necesita dos variables numéricas."],
  "est6-covarianza": [null, "Eso exigiría r = 1.", "La covarianza no habla de causas.", "Su tamaño depende de las unidades."],
  "est6-mas-fuerte": ["Se ha comparado con el signo.", null, "Los valores absolutos son distintos.", "r no tiene unidades: sí se comparan."],
  "est6-causa": ["El test no demuestra causa en ningún sentido.", "Tampoco se puede asegurar la causa inversa.", "No demostrar causa no es demostrar que no la hay.", null],
  "est6-pendiente": ["La pendiente tiene el signo de r.", "Pendiente nula corresponde a r = 0.", null, "r no fija el signo de la ordenada."],
  "est6-r2": ["Ese es el ajustado, que penaliza las variables.", null, "R² no cuenta aciertos.", "Con una predictora, r sería la raíz de 0,70."],
  "est6-prediccion": [null, "Ese es para la media de Y, no para un individuo.", "Ese habla de cuánto cambia Y por unidad de X.", "No hay ninguna proporción que estimar."],
  "est6-qq": ["Eso se ve frente a los valores predichos.", "El Q-Q ordena los datos y pierde su orden.", "Eso lo mide R².", null],
  "est6-por-que": ["Mirar los residuos no cambia el modelo.", "Con término independiente ya suman 0.", null, "La pendiente sale de la covarianza."],
  "est6-recta-exacta": ["Es la pendiente, no la correlación.", null, "No hay ningún punto fuera de la recta.", "r no es la inversa de la pendiente."],
};

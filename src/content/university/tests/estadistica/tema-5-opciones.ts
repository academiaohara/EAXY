import type { OptionWhy } from "../types";

export const OPCIONES_TEMA_5: Record<string, OptionWhy> = {
  "est5-alfa": ["Eso es la probabilidad del error de tipo II.", null, "Una hipótesis no tiene probabilidad en este planteamiento.", "Acertar al rechazar no es lo que se fija con α."],
  "est5-elegir-h": ["El igual ha quedado en la alternativa y los papeles están cambiados.", "Se han usado datos de la muestra en lugar del parámetro.", null, "Se ha planteado el sentido contrario."],
  "est5-pvalor": ["Se ha comparado al revés.", "Nunca se acepta la nula, y menos con un porcentaje sacado del p-valor.", "El p-valor ya resume el estadístico.", null],
  "est5-contrario": [null, "La muestra no puede ir en contra de las dos nulas.", "Para decidir basta saber que la muestra supera 0,2.", "Se puede plantear sin problema."],
  "est5-shapiro": ["Se ha leído el p-valor al revés.", null, "El test no dice nada de la media.", "El p-valor no mide si la muestra es suficiente."],
  "est5-wilcoxon-una": ["La t necesita normalidad.", "La F compara varianzas.", null, "Solo hay una muestra."],
  "est5-estadistico": ["Se ha dividido entre S sin usar la raíz de n.", "Se ha dividido S entre la diferencia, 10 entre 2: está al revés y sin la raíz de n.", "Se ha dividido entre n y entre S.", null],
  "est5-cola": [null, "Ese es el lado de «mayor que».", "Dos colas son para «distinto».", "La región de rechazo son los valores extremos."],
  "est5-proporcion": ["La t es para medias.", null, "No hay dos poblaciones.", "Wilcoxon es para promedios, no porcentajes."],
  "est5-dos-prop": ["No hay parejas ni medias.", "No se compara con un valor fijo.", null, "No se pregunta por la dispersión."],
  "est5-levene": ["La F exige las dos normales.", "La t de Welch compara medias.", "Shapiro solo comprueba la normalidad.", null],
  "est5-paises": [null, "No hay parejas entre los dos países.", "Wilcoxon se reserva para cuando falla la normalidad.", "La F no compara medias."],
  "est5-acero": ["Lo que se quiere probar se ha puesto en la nula.", null, "La alternativa dice lo contrario de lo que se quiere probar.", "Es el planteamiento para probar que el 1 es mayor."],
  "est5-antes": ["Las medidas van en parejas.", "Wilcoxon se usa si la diferencia no es normal.", null, "Se miden cantidades, no porcentajes."],
};

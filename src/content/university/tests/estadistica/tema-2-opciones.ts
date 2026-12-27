import type { OptionWhy } from "../types";

export const OPCIONES_TEMA_2: Record<string, OptionWhy> = {
  "est2-contrario": ["Es un caso de «al menos una», no su contrario.", null, "Admite una defectuosa, y entonces la frase original es cierta.", "Con exactamente una, la frase original es cierta."],
  "est2-union": ["Cuenta dos veces el trozo común.", "Es la intersección de sucesos independientes.", null, "Es el contrario de la intersección."],
  "est2-ninguno": ["Has restado a 1 la suma sin quitar el trozo común.", null, "Es el contrario de la intersección: «no los dos».", "Es la unión: falta restarla a 1."],
  "est2-rock": ["Sería la proporción entre todas las personas.", "Sería la parte de todas las personas que es hombre y prefiere rock.", "Sería la proporción de hombres entre quienes prefieren rock.", null],
  "est2-complemento": ["Las condicionadas al revés no tienen por qué coincidir.", "Cambia el grupo de referencia: no son contrarios.", null, "Ni siquiera con independencia: entonces valdría P(A)."],
  "est2-calculo": [null, "Has multiplicado en vez de dividir.", "Has sumado en vez de dividir.", "Has restado en vez de dividir."],
  "est2-indep-cond": ["Solo coinciden si P(A) = P(B).", null, "Eso es incompatibilidad.", "La independencia no obliga a que sumen 1."],
  "est2-union-indep": ["Has sumado sin restar la intersección.", "Es la intersección, no la unión.", "Has restado dos veces la intersección.", null],
  "est2-union-cotas": [null, "Solo si fueran independientes.", "Solo si fueran incompatibles.", "La unión no puede ser menor que P(A) = 0,4."],
  "est2-contrarios": ["Puede que no ocurra ni A ni B: los dos contrarios a la vez.", "Es justo lo contrario.", null, "Nada obliga a que sumen 1."],
  "est2-tres": ["La definición exige una condición más.", null, "Tener la misma probabilidad no lo garantiza.", "Sucesos incompatibles con probabilidad positiva no son independientes."],
  "est2-total": ["Faltan los pesos de A y de su contrario.", "Mezcla las condicionadas al revés.", "Los pesos deben ser las probabilidades de A, no de B.", null],
  "est2-bayes": [null, "Sirve para la unión, no para invertir una condicionada.", "No se puede suponer independencia.", "Solo relaciona un suceso con su contrario."],
  "est2-votos": ["Es la media sin tener en cuenta el tamaño de cada país.", "Has cambiado los pesos entre los dos países.", null, "No corresponde a la proporción tres a uno."],
};

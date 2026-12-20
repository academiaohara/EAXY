import type { OptionWhy } from "../types";
import { reorder } from "./tema-7";
import { TEMA_2_RAW, TEMA_2_TARGET } from "./tema-2";

/**
 * «¿por qué no?» de las opciones que no valen del test del tema 2 (Previsión de la demanda), escritos en el orden
 * original de `options` (la correcta, con null) y recolocados igual que las opciones.
 */
const WHY: Record<string, OptionWhy> = {
  "p1-componentes": [
    null,
    "La tendencia es la subida o bajada de fondo, no un trimestre que se repite.",
    "El ruido no sigue ningún patrón, y esto se repite cada año.",
    "Un ciclo dura varios años; esto se repite dentro de cada año.",
  ],
  "p1-objetivo": [
    null,
    "No: mezclar lo que se quiere con lo que se espera da planes demasiado optimistas.",
    "Se prevé a corto, medio y largo plazo, cada plan con su horizonte.",
    "Es la previsión la que sale de los datos pasados.",
  ],
  "p1-metodo": [
    null,
    "No hay temporada que recoger: sobraría.",
    "Se transforma cuando las oscilaciones crecen con el nivel, y aquí no crecen.",
    "Eso es un plan agregado, no una previsión.",
  ],
  "p1-ingenua": [
    null,
    "Eso es una media de todo el histórico, no la ingenua.",
    "Repetir el mismo periodo del año anterior es otra previsión, la ingenua estacional.",
    "Eso es una media móvil de tres periodos.",
  ],
  "p1-media-movil": [
    null,
    "Eso es la previsión ingenua: solo la última semana.",
    "Esa es la media de las cuatro semanas, no de las tres últimas.",
    "Esa es la media de las tres primeras semanas, no de las tres últimas.",
  ],
  "p1-alisado": [
    null,
    "Así se le da al error un peso de 0,8, el de la previsión anterior.",
    "Eso sería con α = 1: la previsión ingenua.",
    "Eso sería con α = 0: la previsión no se corrige nunca.",
  ],
  "p1-alfa": [
    null,
    "Eso pasa al bajar α, no al subirlo.",
    "Al contrario: depende más del último dato.",
    "El alisado simple no recoge la tendencia con ningún α: siempre va por detrás.",
  ],
  "p1-dma": [
    null,
    "Eso es el sesgo: la media de los errores con su signo.",
    "Eso es el ECM: la media de los errores al cuadrado.",
    "Se ha dividido entre 3 en vez de entre los 4 periodos.",
  ],
  "p1-senal": [
    null,
    "Si se compensaran, la suma con signo se quedaría cerca de 0.",
    "La señal no mide si hay error, sino hacia qué lado va.",
    "El límite se fija antes; lo que hay que revisar es el modelo.",
  ],
  "p1-senal-calculo": [
    null,
    "Eso es la media de los errores: se ha dividido entre los 5 periodos.",
    "Se ha dividido al revés: la DMA entre la suma.",
    "Se ha multiplicado en vez de dividir.",
  ],
  "p1-theil": [
    null,
    "La U no es un tanto por ciento de mejora; por encima de 1 indica que no mejora.",
    "La U no mide el error en tanto por ciento.",
    "La previsión perfecta da U = 0, no 1,2.",
  ],
  "p1-ficticias": [
    null,
    "La cuarta repetiría el término independiente: las cuatro suman siempre 1.",
    "Una variable de 1 a 4 haría que el trimestre 4 vendiera cuatro veces el efecto del 1.",
    "Los trimestres no se agrupan de dos en dos: cada uno tiene su efecto.",
  ],
  "p1-prever-trim": [
    null,
    "Se ha sumado el coeficiente de T₃ en vez de restarlo.",
    "Se ha reiniciado t cada año: t = 3 en vez de 15.",
    "Falta el efecto del trimestre 3, que resta 12.",
  ],
  "p1-deshacer": [
    null,
    "Se ha multiplicado por λ en vez de deshacer la potencia.",
    "Se ha sacado la raíz: eso es transformar otra vez, no deshacer.",
    "Se ha dividido entre λ en vez de elevar a 1/λ.",
  ],
  "p1-logaritmo": [
    null,
    "El coeficiente ya es un tanto por uno: 0,04 son un 4 %.",
    "Se ha multiplicado por 1000 en vez de por 100.",
    "En un modelo logarítmico el coeficiente es un cambio relativo, no unidades.",
  ],
  "p1-holt-por-que": [
    null,
    "Iría por encima si la serie bajara; aquí sube.",
    "Con tendencia los errores no se compensan: salen casi todos del mismo signo.",
    "Al revés: va con retraso, porque solo corrige con lo que ya ha pasado.",
  ],
  "p1-holt-prevision": [
    null,
    "Eso es solo el periodo siguiente: falta sumar la tendencia de los otros dos.",
    "Eso olvida la tendencia: sería un alisado simple.",
    "Sería con cuatro periodos, no con tres.",
  ],
  "p1-winters-indice": [
    null,
    "Sin el índice no se tiene en cuenta que ese trimestre vende menos.",
    "Eso es dividir por el índice: se divide para quitar la temporada a un dato, no para prever.",
    "El índice no se resta: es un factor que multiplica.",
  ],
  "p1-causal-dw": [
    null,
    "Con residuos independientes, d sale cerca de 2.",
    "La autocorrelación negativa da d cerca de 4.",
    "Durbin-Watson mira si un residuo arrastra al siguiente, no su dispersión.",
  ],
  "p1-causal-residuos": [
    null,
    "Una falta de linealidad se ve como una curva, no como un abanico.",
    "La independencia se mira con los residuos en orden de tiempo.",
    "La normalidad se ve con un gráfico de probabilidad normal.",
  ],
  "p1-causal-vif": [
    null,
    "El VIF es el inverso de 1 − R², no 1 − R².",
    "Eso es sumar 1 a 1 − R²; el VIF es 1 entre 1 − R².",
    "El VIF mide la relación entre regresores, no la de los residuos en el tiempo.",
  ],
};

/** «¿por qué no?» de cada pregunta, en el orden en que se muestran las opciones. */
export const OPCIONES_TEMA_2: Record<string, OptionWhy> = Object.fromEntries(
  TEMA_2_RAW.map((q, i) => [q.id, reorder(WHY[q.id]!, q.answer, TEMA_2_TARGET[i]!)]),
);

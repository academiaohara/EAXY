import type { OptionWhy } from "../types";

export const OPCIONES_TEMA_2: Record<string, OptionWhy> = {
  "qca2-neutrones": ["Se ha tomado A como número de neutrones.", null, "Se ha restado la carga a los protones y sumado a los neutrones.", "Se han sumado electrones; la carga positiva los quita."],
  "qca2-subcapa": ["d corresponde a l = 2.", "El 5 es la capa, no el número de orbitales.", null, "s corresponde a l = 0."],
  "qca2-energia": ["m no fija la energía del orbital.", null, "Los dos son p, pero de capas distintas.", "l = 1 es menor que n = 2 y m = 1 es válido."],
  "qca2-estano": ["Falta contar los dos electrones 5s.", "La 4d está llena y no es de valencia.", "Se ha confundido la capa y el recuento.", null],
  "qca2-isoelectronicos": ["Son átomos neutros con 11, 12 y 10 electrones.", null, "El O²⁻ tiene 10 electrones y los otros 18.", "Neutros, tienen 9, 10 y 11."],
  "qca2-radio": ["Es la tendencia de la energía de ionización.", "Hacia la derecha el núcleo tira más y el átomo encoge.", null, "Al subir hay menos capas."],
  "qca2-fluoruro": [null, "Más electrones con la misma carga nuclear ensanchan la nube.", "El tamaño depende también de los electrones.", "Ser neutro no lo hace mayor."],
  "qca2-ionizacion": ["Es el orden del radio atómico.", null, "Se ha cambiado el orden dentro de cada grupo y entre grupos.", "No sigue ni la tendencia del grupo ni la del periodo."],
  "qca2-tamano": ["Los cationes quedan por debajo de sus aniones isoelectrónicos.", "El ion sodio, con solo dos capas, es el menor.", null, "El ion sodio tiene una capa menos que el de potasio."],
  "qca2-metalico": ["Está intercambiado.", "Eso es un enlace covalente.", "Eso es un compuesto iónico.", null],
  "qca2-mismo-enlace": ["El CaCl₂ une un metal y un no metal.", null, "CO₂ y H₂S no tienen metal.", "C y O son no metales."],
  "qca2-octeto": ["El C tiene cuatro enlaces: 8.", "El P tiene tres enlaces y un par: 8.", null, "El N tiene cuatro enlaces: 8."],
  "qca2-polar": ["CO₂ y CCl₄ tienen enlaces polares y son apolares.", null, "El par libre suele romper la simetría.", "Un enlace polar sigue siendo covalente."],
  "qca2-so2": ["El C del CO₂ no tiene par libre.", "Esa sería con tres átomos unidos.", null, "Se necesitan cuatro átomos unidos."],
};

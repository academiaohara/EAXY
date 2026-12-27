import type { OptionWhy } from "../types";

export const OPCIONES_TEMA_1: Record<string, OptionWhy> = {
  "est1-caja-media": ["Es la línea gruesa de la caja.",null,"Es la altura de la caja.","Es el lado inferior de la caja."],
  "est1-imposible": ["Ocurre si la desviación es menor que 1.","Ocurre con datos muy bajos que arrastran la media.",null,"Ocurre si todos los datos son iguales."],
  "est1-absolutas": ["Salen restando acumuladas consecutivas.","Es el primer valor que supera 0,5.","Es el valor con mayor salto entre acumuladas.",null],
  "est1-varianza-k": ["Eso le pasa a la media y a la desviación.",null,"Quedaría igual si se sumara una constante.","Multiplicar no suma nada."],
  "est1-sin-orden": ["Es discreta y sus valores van en orden.",null,"Es cuantitativa: se puede acumular.","Es ordinal: hay un orden."],
  "est1-de-relativa": [null,"Se ha despejado al revés.","Así se obtiene la acumulada.","Eso interviene en la media."],
  "est1-suma-acumuladas": ["Eso suman las relativas sin acumular.","La última acumulada ya vale 1.",null,"Las relativas no cuentan datos."],
  "est1-puesto": ["No se mide nada entre el 1.º y el 2.º.",null,"Los puestos sí tienen un orden.","No hay intervalos: son puestos sueltos."],
  "est1-no-cualitativa": ["Es el más usado con categorías.","Vale con pocas categorías.",null,"Son barras ordenadas por frecuencia."],
  "est1-sectores": ["Tiene pocas categorías.",null,"Son categorías, cabe en sectores.","Son cuatro categorías."],
  "est1-maximo": ["Solo mira la posición central.","Depende del valor más repetido.",null,"Depende del orden de los datos bajos."],
  "est1-sobre-q1": ["Ese es el porcentaje que queda por debajo.","Eso ocurre con la mediana.",null,"El mínimo sí deja casi todo por encima."],
  "est1-percentil": [null,"Se ha invertido el sentido.","El percentil no mide cuánto se completa.","No todos ellos tardaron lo mismo."],
  "est1-ventaja-cv": [null,"Usa la media y la desviación, sensibles ambas.","Es la desviación dividida entre la media.","Necesita hacer cuentas con los datos."],
  "est1-sin-bigote": ["Puede haber atípicos más abajo.","La mediana no decide el bigote.",null,"No falta ningún dato en la muestra."],
  "est1-mitades": ["Los atípicos pueden desplazarla a un lado.",null,"Es solo el valor más repetido.","Mide dispersión, no posición."],
};

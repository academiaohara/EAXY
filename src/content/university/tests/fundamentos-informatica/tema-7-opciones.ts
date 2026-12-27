import type { OptionWhy } from "../types";

/** «¿por qué no?» de las opciones que no valen del test del tema 7 (Hoja de cálculo), en el orden de `options`. */
export const OPCIONES_TEMA_7: Record<string, OptionWhy> = {
  "i7-copiar": ["Sería así si las dos referencias llevaran dólar.", "Las letras solo cambian al copiar hacia los lados.", null, "C2 también es relativa: baja igual que B2."],
  "i7-dolar": ["Al copiar pasaría a B7, que no es el IVA.", null, "Fija la columna, y lo que cambia al bajar es la fila.", "Los paréntesis no fijan nada."],
  "i7-mixta": [null, "Mueve justo lo que está fijado con el dólar.", "Sería así si todo estuviera fijado.", "En la segunda referencia la B no lleva dólar: tiene que pasar a C."],
  "i7-igual": ["Para calcular hace falta el signo igual.", "No hay ninguna cuenta que pueda dar cero.", "Un texto no da error.", null],
  "i7-suma": ["Son las que habría con dos puntos: de B2 a B5.", null, "No hay ninguna forma de contar tres: solo se nombran B2 y B5.", "Es la suma de los números de fila, no de celdas."],
  "i7-porcentaje": ["Al valor 0,25 le falta multiplicar por 100, y eso lo hace el formato.", "Es el total entre la parte, al revés.", "Se ha multiplicado por 100 dos veces.", null],
  "i7-div0": [null, "Dividir un número pequeño no da error.", "El formato solo cambia cómo se ve.", "En C2 se ha dividido entre el total sin problema."],
  "i7-visible": ["Es 0,33 por 3, y A1 no vale 0,33.", "Es lo que se ve en A1, sin multiplicar.", null, "Es una suma, y la fórmula multiplica."],
  "i7-al-menos": ["Deja fuera el caso de justo el doble.", "Dobla a los hombres, no a las mujeres.", null, "Dice que son como mucho el doble."],
  "i7-redondeado": [null, "Se ve un 5, pero la celda vale 4,9.", "Saldría si faltara la tercera parte de la función.", "La fórmula está bien escrita y B2 es un número."],
  "i7-comillas": ["Sin comillas, la hoja busca rangos con esos nombres y da un error.", "Entre comillas, la condición es un texto y no se calcula.", "Los dos puntos sirven para los rangos, no para separar.", null],
  "i7-regla": ["El color depende de lo que contiene la celda en cada momento.", null, "La regla sigue activa.", "Las demás celdas con SÍ siguen cumpliéndola."],
  "i7-contar": [null, "Cuenta también los dos 5, y «mayor que 5» no los incluye.", "Es la suma de 7 y 9, y la función cuenta.", "Es el número de celdas del rango."],
  "i7-contar-texto": ["Cuenta celdas con números, y aquí hay textos.", "Los dos datos están cambiados de orden.", "Los textos no se pueden sumar: da 0.", null],
  "i7-kesimo": ["Es el más pequeño, el que se obtiene con 1.", null, "Es el tercero.", "El 2 es el puesto, no el resultado."],
  "i7-vacio": ["Se vería un 0 en cada fila.", "Se vería el texto 0.", null, "Se vería la palabra o, sin comillas, un error."],
  "i7-nombre": [null, "Un nombre no se mueve al copiar.", "Un nombre se puede usar tantas veces como haga falta.", "Al copiar no se crean nombres nuevos."],
  "i7-series": ["Es el número de ciudades, que son las categorías.", "Es el número de filas, contando los títulos.", "Es el número de columnas dibujadas: 2 por cada ciudad.", null],
  "i7-serie1": ["El total no da nombre a las series.", null, "Ctrl sirve para elegir trozos separados, no para dar nombres.", "Es otra parte del gráfico, y se escribe aparte."],
  "i7-total": ["La leyenda muestra las series, y siguen ahí.", "Un gráfico de columnas no convierte los datos en porcentajes.", null, "El eje empieza en 0; lo que cambia es su máximo."],
};

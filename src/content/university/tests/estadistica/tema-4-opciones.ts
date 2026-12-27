import type { OptionWhy } from "../types";

export const OPCIONES_TEMA_4: Record<string, OptionWhy> = {
  "est4-insesgado": ["Varianza cero sería un estimador que no cambia, aunque falle.", null, "Cada muestra puede fallar; lo que acierta es el promedio.", "Todo estimador usa la muestra; no es eso lo que lo define."],
  "est4-media-vale-5": ["Es solo una estimación: otra muestra daría otro número.", "No hay razón para que quede por debajo.", null, "La media muestral es justamente la mejor pista sobre ella."],
  "est4-mejores-notas": [null, "La cuenta se podría hacer, pero estimaría la media de los mejores.", "Ni el tamaño ni la fórmula arreglan una muestra sesgada.", "El problema es cómo se eligió la muestra, no el parámetro."],
  "est4-error-tipico": ["Es la desviación de un dato suelto.", "Se ha dividido 12 entre 36, sin la raíz.", "Se ha usado la mitad, no la raíz de 36.", null],
  "est4-z-o-t": ["La normal es para σ conocida.", null, "Los grados de libertad son n − 1, no n.", "La chi cuadrado no sirve para una media."],
  "est4-significado": ["El parámetro no cambia.", "El intervalo habla de la media, no de los datos sueltos.", null, "Las medias muestrales cambian de una muestra a otra."],
  "est4-sube-confianza": [null, "Sería menos confianza.", "El valor crítico sí cambia.", "La media solo mueve el centro, no la longitud."],
  "est4-sube-alfa": ["Eso ocurre al subir la confianza, no α.", null, "El centro sigue siendo la media muestral.", "El valor crítico depende de α."],
  "est4-sube-n": ["Falta la raíz: n va dentro de ella.", "Más datos acortan, no alargan.", "La longitud depende de n.", null],
  "est4-dos-extremos": ["No compartirían centro.", "Están cambiados: el de más confianza es el ancho.", null, "Tendrían centros distintos."],
  "est4-veinte-encuestados": ["La cuenta sale, pero la aproximación normal no es válida.", null, "Además de no valer, al error le falta multiplicar por 1,96.", "La t es para medias, no para proporciones."],
  "est4-juntar-muestras": ["Es el promedio de 0,30 y 0,50, que ignora los tamaños.", "Solo usa la primera muestra.", "Solo usa la segunda muestra.", null],
  "est4-caso-peor": ["Daría tamaño cero.", "También anula el producto.", null, "Es el valor habitual de α, no de p."],
  "est4-redondeo": ["Redondear hacia abajo deja el error por encima.", null, "El número de datos es entero.", "No hay que redondear a centenas."],
};

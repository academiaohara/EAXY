import { renglones } from "@/components/lesson/notebook/uni-inf/tema7";
import type { DoubtSection } from "@/lib/tutor/doubts";
import { duda, type TestDoubts } from "../maquinas-electricas/duda";

const r = String.raw;
const en = (at: number, id: string, question: string, pasos: [string, string][], result: string): DoubtSection => ({
  at,
  doubts: [duda(id, question, pasos.map(([say, tex]) => ({ say, tex })), result)],
});

/** Tema 7. Hoja de cálculo: «¿por qué?» de los pasos, por id de pregunta. */
export const DUDAS_TEMA_7: TestDoubts = {
  "i7-copiar": [en(2, "i7-co-derecha", "¿Y si se copia en E2?", [["Nos movemos una columna a la derecha, sin cambiar de fila.", renglones("fila: 0; columna: +1")], ["Avanzamos una letra en cada referencia.", renglones("=C2*D2")]], "Cambian las letras y no los números.")],
  "i7-dolar": [en(2, "i7-do-dos", "¿Vale también con dos dólares?", [["Fijamos la letra y el número.", renglones("$B$6")], ["Al bajar, la letra no cambiaba de todos modos: nos queda la misma celda.", renglones("$B$6; $B$6; $B$6")]], "Sí: copiando solo hacia abajo, las dos formas sirven.")],
  "i7-mixta": [en(2, "i7-mi-lee", "¿Cómo se lee una referencia mixta?", [["Miramos qué hay justo detrás del dólar.", renglones("$A2: la A, fija")], ["Lo que no lleva dólar delante lo movemos.", renglones("el 2, libre")]], "El dólar fija lo que tiene a su derecha.")],
  "i7-igual": [en(2, "i7-ig-numero", "¿Y si se escribe 3*4?", [["Tampoco ponemos el signo igual.", renglones("3*4: texto")], ["Con él sí obtenemos la cuenta.", renglones("=3*4: 12")]], "Pasa lo mismo: sin el igual no hay cuenta.")],
  "i7-suma": [en(1, "i7-su-mezcla", "¿Se pueden mezclar los dos signos?", [["Juntamos un rango y una celda suelta.", renglones("=SUMA(B2:B4;B7)")], ["Contamos las celdas.", renglones("3 + 1 = 4")]], "Sí: el rango lleva dos puntos y los trozos se separan con punto y coma.")],
  "i7-porcentaje": [en(2, "i7-po-numero", "¿Y con formato de número?", [["Dejamos dos decimales, sin porcentaje.", renglones("0,25")], ["Guardamos el mismo valor en los dos casos.", renglones("0,25 y 25,00 %")]], "Se vería 0,25, que es lo mismo escrito de otra forma.")],
  "i7-div0": [en(1, "i7-di-arregla", "¿Cómo se arregla?", [["Fijamos la fila del total en la primera fórmula.", renglones("C2: =B2/B$6")], ["Volvemos a copiarla.", renglones("C3: =B3/B$6")]], "Con un dólar delante del 6.")],
  "i7-visible": [en(1, "i7-vi-redondear", "¿Y con REDONDEAR en A1?", [["Cambiamos el valor guardado.", renglones("=REDONDEAR(1/3;2): 0,33")], ["Ahora sí multiplicamos 0,33.", r`0{,}33 \cdot 3 = 0{,}99`]], "Entonces A2 daría 0,99.")],
  "i7-al-menos": [en(2, "i7-al-prueba", "¿Cómo lo compruebo?", [["Probamos con justo el doble: 60 y 30.", renglones("60>=2*30: se cumple")], ["Con uno menos ya no debe cumplirse. Lo vemos con 59.", renglones("59>=2*30: no se cumple")]], "Con un caso igual y otro que se quede corto por uno.")],
  "i7-redondeado": [en(1, "i7-re-cinco", "¿Y si quiero que cuente como 5?", [["Redondeamos el valor dentro de la condición.", renglones("REDONDEAR(B2;0)>=5")], ["Entonces comparamos 5 con 5.", renglones("5>=5: se cumple")]], "Hay que usar REDONDEAR: el formato no basta.")],
  "i7-comillas": [en(2, "i7-cm-numeros", "¿Y si quiero que escriba un número?", [["Los números los ponemos sin comillas.", renglones("=SI(B2>10;1;0)")], ["Así luego podemos sumarlos.", renglones("=SUMA(C2:C9)")]], "Sin comillas, para que siga siendo un número.")],
  "i7-regla": [en(1, "i7-rg-mano", "¿Y si lo hubiera pintado a mano?", [["Habríamos dado un color fijo a la celda.", renglones("SÍ: rojo; NO: rojo")], ["Al cambiar el dato tendríamos que quitarlo nosotros.", renglones("celda a celda")]], "Se quedaría en rojo: por eso se pide una regla.")],
  "i7-contar": [en(1, "i7-cn-igual", "¿Cómo se incluye el 5?", [["Añadimos el igual al criterio.", renglones('">=5"')], ["Ahora contamos también los dos 5.", renglones("5; 7; 5; 9: 4 celdas")]], "Con el criterio de mayor o igual saldrían 4.")],
  "i7-contar-texto": [en(2, "i7-ct-minusculas", "¿Cuenta también un «sí» en minúsculas?", [["Comparamos los textos sin mirar las mayúsculas.", renglones("sí; SÍ: iguales")], ["En cambio, si añadimos un punto ya es otro texto.", renglones("SÍ.: distinto")]], "Sí: las mayúsculas no importan, pero el resto tiene que ser igual.")],
  "i7-kesimo": [en(2, "i7-ke-mayor", "¿Y el segundo más grande?", [["Usamos la función hermana.", renglones("K.ESIMO.MAYOR(B2:B5;2)")], ["Ordenamos al revés y miramos el segundo.", renglones("15; 12; 9; 8")]], "Con K.ESIMO.MAYOR sale 12.")],
  "i7-vacio": [en(2, "i7-va-omitir", "¿Y si no pongo la última parte?", [["Dejamos la función con solo dos partes.", renglones("=SI(B2<10;B2)")], ["Cuando no se cumple, nos responde que no.", renglones("FALSO")]], "Se vería la palabra FALSO.")],
  "i7-nombre": [en(2, "i7-no-dolar", "¿Es como ponerle dólares?", [["Escribimos el rango fijado.", renglones("=MIN($B$3:$B$9)")], ["Obtenemos lo mismo, pero se lee peor.", renglones("=MIN(GradosCIT)")]], "Sí: un nombre se comporta como una referencia absoluta.")],
  "i7-series": [en(1, "i7-se-cuantas", "¿Cuántas columnas se dibujan?", [["En cada ciudad ponemos una columna por serie.", renglones("3 ciudades; 2 series")], ["Multiplicamos.", r`3 \cdot 2 = 6`]], "Seis: tres grupos de dos.")],
  "i7-serie1": [en(2, "i7-s1-arreglar", "¿Hay que borrar el gráfico?", [["Abrimos la selección de datos del gráfico.", renglones("botón derecho; Seleccionar datos")], ["Ampliamos el rango hasta la fila 1.", renglones("A1:C4")]], "No: basta con corregir el rango.")],
  "i7-total": [en(2, "i7-to-cuanto", "¿Cuánto se encogen?", [["Con el eje hasta 20000, la rama de 8600 ocupa casi la mitad.", renglones("8600/20000 = 43 %")], ["Con el eje hasta 40000 nos queda en la mitad de eso.", renglones("8600/40000 = 21,5 %")]], "En este caso, a la mitad.")],
};

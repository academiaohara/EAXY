import { py } from "@/components/lesson/notebook/uni-inf/tema3";
import type { DoubtSection } from "@/lib/tutor/doubts";
import { duda, type TestDoubts } from "../maquinas-electricas/duda";

const r = String.raw;
const da = (expr: string, valor: string) => `${py(expr)} \\to ${py(valor)}`;

const en = (at: number, id: string, question: string, pasos: [string, string][], result: string): DoubtSection => ({
  at,
  doubts: [duda(id, question, pasos.map(([say, tex]) => ({ say, tex })), result)],
});

/** Tema 3. Python II: «¿por qué?» de los pasos, por id de pregunta. */
export const DUDAS_TEMA_3: TestDoubts = {
  "i3-return": [en(1, "i3-re-orden", "¿Cómo haríamos que escribiera también el 3?", [["Ponemos el print antes del return.", da("print(3)", "3")], ["Después devolvemos el valor, y el programa lo escribe.", da("print(f(3))", "4")]], "Entonces saldrían 3 y 4.")],
  "i3-none": [en(1, "i3-no-arreglo", "¿Cómo se arregla la función?", [["Cambiamos print por return.", py("return 2 * x")], ["Ahora la llamada vale 8 y ya podemos sumar.", da("8 + 1", "9")]], "Con return, y guarda 9.")],
  "i3-ultimo": [en(1, "i3-ul-menos", "¿Qué elemento es lis[-1]?", [["Contamos desde el final: el último.", da("lis[-1]", "lis[5]")], ["Con -6 llegamos al primero.", da("lis[-6]", "lis[0]")]], "Los negativos van de -1 a -6.")],
  "i3-append": [en(1, "i3-ap-orden", "¿Y si la última línea fuera la segunda?", [["La lista tendría solo dos elementos en ese momento.", py("[3, 1]")], ["Buscaríamos una posición que aún no existe.", da("lis[2]", "error")]], "El orden de las líneas importa.")],
  "i3-suma-posiciones": [en(1, "i3-su-range", "¿Y con for i in range(len(lis))?", [["Entonces i toma las posiciones.", r`i = 0,\ 1,\ 2`], ["Para sumar los valores escribimos la casilla.", py("s = s + lis[i]")]], "Con s + i saldría 3.")],
  "i3-return-for": [en(2, "i3-rf-sitio", "¿Dónde tendría que ir el return?", [["Lo ponemos a la altura del for, para que se haga al terminar.", py("return c")], ["Así contamos los dos sietes.", r`c = 1 + 1 = 2`]], "Un nivel menos de sangría.")],
  "i3-cambia-lista": [en(1, "i3-cl-return", "¿Cómo cambiaríamos también k?", [["Devolvemos el valor nuevo.", py("return n")], ["Y lo guardamos en el programa.", py("k = f(v, k)")]], "Un número solo cambia fuera si se devuelve y se guarda.")],
  "i3-aux": [en(1, "i3-au-bien", "¿Cómo se hace bien?", [["Guardamos el 5 antes de pisarlo.", py("aux = lis[0]")], ["Al final lo ponemos en la posición 1.", da("lis[1] = aux", "[8, 5]")]], "Hacen falta tres líneas.")],
  "i3-lower": [en(1, "i3-lo-guardar", "¿Cómo se guarda el cambio?", [["Asignamos el resultado a la misma variable.", py("s = s.upper()")], ["Ahora s ya es la cadena nueva.", da("print(s)", "HOLA")]], "Las cadenas no se cambian solas.")],
  "i3-invertir": [en(1, "i3-in-detras", "¿Qué saldría con t + x?", [["Pondríamos cada letra detrás.", `${py('"s"')} \\to ${py('"so"')}`], ["Al acabar tendríamos la misma palabra.", py('"sol"')]], "Es una copia, sin invertir.")],
  "i3-matriz-indices": [en(1, "i3-mi-cambiados", "¿Qué daría m[0][1]?", [["Elegimos la fila 0.", da("m[0]", "[1, 2, 3]")], ["Dentro de ella, leemos la columna 1.", da("[1, 2, 3][1]", "2")]], "No es lo mismo cambiar el orden de los índices.")],
  "i3-matriz-len": [en(2, "i3-ml-total", "¿Cómo se cuentan todos los datos?", [["Contamos filas y columnas.", r`2,\quad 5`], ["Las multiplicamos.", r`2 \cdot 5 = 10`]], "Se escribe len(m) * len(m[0]).")],
  "i3-fichero-texto": [en(2, "i3-ft-arreglo", "¿Cómo se arregla?", [["Convertimos la línea antes de sumar.", py("s = s + int(lin)")], ["Ahora sumamos números.", r`0 + 4 + 6 = 10`]], "Con int escribe 10.")],
  "i3-split": [en(1, "i3-sp-espacio", "¿Y con split() sin nada?", [["Cortamos por los espacios.", da('"3,5 8".split()', '["3,5", "8"]')], ["La coma se queda dentro del primer trozo.", py('"3,5"')]], "El separador decide dónde se corta.")],
  "i3-modo": [en(1, "i3-mo-salto", "¿Qué hay que escribir para que sea otra línea?", [["Unimos el salto de línea al final del texto.", py('"pan" + "\\n"')], ["Lo escribimos con write.", py('f.write("pan" + "\\n")')]], "write no salta de línea por su cuenta.")],
  "i3-llamar": [en(2, "i3-ll-datos", "¿Por qué no se le pasa datos?", [["La lista datos tiene listas dentro.", py("[[6.0, 8.0, 7.0], [4.0, 3.0, 5.0]]")], ["Al sumar, mezclaríamos un número y una lista.", da("0 + [6.0, 8.0, 7.0]", "error")]], "La función espera una lista de números.")],
};

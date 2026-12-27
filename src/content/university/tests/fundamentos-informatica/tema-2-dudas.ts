import { py } from "@/components/lesson/notebook/uni-inf/tema2";
import type { DoubtSection } from "@/lib/tutor/doubts";
import { duda, type TestDoubts } from "../maquinas-electricas/duda";

const r = String.raw;
const da = (expr: string, valor: string) => `${py(expr)} \\to ${py(valor)}`;

const en = (at: number, id: string, question: string, pasos: [string, string][], result: string): DoubtSection => ({
  at,
  doubts: [duda(id, question, pasos.map(([say, tex]) => ({ say, tex })), result)],
});

/** Tema 2. Python I: «¿por qué?» de los pasos, por id de pregunta. */
export const DUDAS_TEMA_2: TestDoubts = {
  "i2-division": [en(1, "i2-di-entera", "¿Cómo obtenemos un entero?", [["Usamos la división entera, con dos barras.", da("8 // 4", "2")], ["Entonces sumamos dos int.", da("2 + 1", "3")]], "El operador decide el tipo.")],
  "i2-prioridad": [en(1, "i2-pr-orden", "¿Por qué el resto va antes que el producto?", [["Tienen la misma prioridad, así que empezamos por la izquierda.", da("14 % 4", "2")], ["Después multiplicamos.", da("2 * 3", "6")]], "Si el producto fuera primero, saldría 14 % 12 = 2.")],
  "i2-repetir": [en(2, "i2-re-numero", "¿Y si queremos 15?", [["Convertimos la cadena en número.", da('int("5")', "5")], ["Ahora sí multiplicamos.", da("5 * 3", "15")]], "Las comillas cambian lo que hace el *.")],
  "i2-convertir": [en(1, "i2-co-pasos", "¿Cómo leemos «7.9» como entero?", [["Convertimos primero en float, que admite el punto.", da('float("7.9")', "7.9")], ["Después cortamos los decimales.", da("int(7.9)", "7")]], "Se necesitan dos conversiones.")],
  "i2-mezcla": [en(1, "i2-me-print", "¿Y con print(t, a)?", [["Ahí no unimos nada: escribimos dos cosas separadas por un espacio.", py("ab 3")], ["Para tener una sola cadena, convertimos y unimos.", da("t + str(a)", '"ab3"')]], "Con comas, print admite tipos distintos.")],
  "i2-elif": [en(1, "i2-el-b", "¿Cuándo sale B?", [["Tendría que fallar x > 5 y cumplirse x > 7, y eso no puede pasar.", `${da("8 > 5", "True")}; \\quad ${da("4 > 7", "False")}`], ["Lo arreglamos poniendo primero la condición más exigente.", py("if x > 7:")]], "Tal como está, B no sale nunca.")],
  "i2-dos-if": [en(2, "i2-do-elif", "¿Qué pasaría con elif?", [["Entramos en la primera rama.", r`x = 4 - 2 = 2`], ["Saltamos la segunda sin mirarla, aunque se cumpla.", da("2 < 3", "True")]], "Quedaría 2.")],
  "i2-while-vueltas": [en(1, "i2-wv-contar", "¿Cómo contamos sin equivocarnos?", [["Contamos los valores escritos al final de cada vuelta, sin el inicial.", r`16,\ 12,\ 8,\ 4 \to 4`], ["Lo comprobamos restando las cuatro vueltas.", r`20 - 4 \cdot 4 = 4`]], "El 20 es el valor antes del bucle.")],
  "i2-while-infinito": [en(1, "i2-wi-arreglo", "¿Cómo se arregla?", [["Sangramos la última línea para que se haga en cada vuelta.", r`i = 1,\ 2,\ 3,\ 4`], ["Con i = 4 salimos del bucle.", da("4 < 4", "False")]], "Entonces escribe 1, 2 y 3.")],
  "i2-range": [en(2, "i2-ra-incluir", "¿Cómo incluimos el 12?", [["Ponemos un fin mayor que 12.", py("range(3, 13, 3)")], ["Comprobamos que el 12 ya entra.", da("12 < 13", "True")]], "Vale cualquier fin de 13 a 15.")],
  "i2-range-atras": [en(1, "i2-rt-paso", "¿Qué pasa si falta el paso?", [["Python usa paso 1, y contamos hacia delante.", py("range(5, 0, 1)")], ["Vemos que 5 ya no es menor que 0.", da("5 < 0", "False")]], "El bucle no da ninguna vuelta.")],
  "i2-for-while": [en(2, "i2-fw-valores", "¿Qué valores recorre?", [["Restamos 3 hasta llegar al fin.", r`20,\ 17,\ 14,\ 11,\ 8`], ["El siguiente es 5, y lo dejamos fuera.", da("5 > 5", "False")]], "Cinco vueltas.")],
  "i2-anidados": [en(1, "i2-an-j", "¿Por qué j da cuatro vueltas?", [["Restamos el inicio al fin.", r`5 - 1 = 4`], ["Lo comprobamos escribiendo los valores.", r`1,\ 2,\ 3,\ 4`]], "Con paso 1, las vueltas son fin menos inicio.")],
  "i2-patron": [en(1, "i2-pa-dibujo", "¿Qué dibujo sale completo?", [["Con i = 0 solo se cumple j = 0, y con i = 1 añadimos una columna.", `${py("1 0 0")}, \\quad ${py("1 1 0")}`], ["Con i = 2 llenamos la fila.", py("1 1 1")]], "La diagonal y lo que queda debajo.")],
  "i2-input": [en(1, "i2-in-arreglo", "¿Cómo se suma de verdad?", [["Convertimos al leer.", py("n = int(input())")], ["Ahora sumamos números.", da("4 + 4", "8")]], "La conversión se pone alrededor del input.")],
  "i2-centinela": [en(1, "i2-ce-suma", "¿Cómo sabemos que cuenta y no suma?", [["Miramos lo que se añade: siempre 1.", py("c = c + 1")], ["Para sumar añadiríamos el dato.", py("c = c + x")]], "Un contador añade 1; un acumulador, el valor.")],
};

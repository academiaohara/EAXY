import { py } from "@/components/lesson/notebook/uni-inf/tema1";
import type { DoubtSection } from "@/lib/tutor/doubts";
import { duda, type TestDoubts } from "../maquinas-electricas/duda";

const r = String.raw;

const en = (at: number, id: string, question: string, pasos: [string, string][], result: string): DoubtSection => ({
  at,
  doubts: [duda(id, question, pasos.map(([say, tex]) => ({ say, tex })), result)],
});

/** Tema 1. Información y lógica: «¿por qué?» de los pasos, por id de pregunta. */
export const DUDAS_TEMA_1: TestDoubts = {
  "i1-bin-dec": [en(1, "i1-bd-pesos", "¿Cómo sabemos que el primer peso es 64?", [["Contamos los bits: son siete, así que el primero está en la posición 6.", r`2^6 = 64`], ["Dividimos entre 2 al avanzar hacia la derecha.", r`64,\ 32,\ 16`]], "El último siempre pesa 1.")],
  "i1-dec-bin": [en(1, "i1-db-restos", "¿Cómo salen esos restos?", [["Dividimos 77 y seguimos con cada cociente.", r`77,\ 38,\ 19,\ 9,\ 4,\ 2,\ 1`], ["Apuntamos 1 en los impares y 0 en los pares.", r`1,\ 0,\ 1,\ 1,\ 0,\ 0,\ 1`]], "El resto entre 2 solo dice si el número es impar.")],
  "i1-rango": [en(2, "i1-ra-cero", "¿Por qué restamos 1?", [["Probamos con 2 bits: hay cuatro combinaciones.", r`2^2 = 4`], ["Las escribimos en decimal.", r`0,\ 1,\ 2,\ 3`]], "El 0 ocupa una de ellas.")],
  "i1-hex-bin": [en(2, "i1-hb-cero", "¿Por qué no se puede quitar el 0 del 5?", [["Quitamos el 0 para ver qué pasa.", r`1010\ 101 = 1010101_2`], ["Agrupamos de nuevo desde la derecha: sale otro número.", r`0101\ 0101_2 = 55_{16}`]], "Cada cifra necesita sus cuatro bits.")],
  "i1-hex-dec": [en(2, "i1-hd-pesos", "¿Por qué el 2 se multiplica por 16?", [["Está en la posición 1, y la base es 16.", r`16^1 = 16`], ["En decimal hacemos lo mismo con la base 10.", r`47 = 4 \cdot 10 + 7`]], "Cada posición vale 16 veces la de su derecha.")],
  "i1-grupos": [en(1, "i1-gr-derecha", "¿Por qué se empieza por la derecha?", [["Los cuatro últimos bits pesan 8, 4, 2 y 1: forman la cifra de las unidades.", r`1010_2 = 10`], ["Los siguientes pesan 16 veces más.", r`0111_2 = 7 \to 7 \cdot 16`]], "Desde la izquierda, los pesos de los grupos no cuadran.")],
  "i1-c2-leer": [en(1, "i1-cl-otra", "¿Se puede leer de otra forma?", [["Invertimos los bits y sumamos 1.", r`11110110 \to 00001001 \to 00001010`], ["Leemos el positivo.", r`8 + 2 = 10`]], "Como el original era negativo, es −10.")],
  "i1-c2-rango": [en(2, "i1-cr-mas", "¿Por qué no llega a 128?", [["Escribimos 128 en binario: ocupa los 8 bits.", r`10000000`], ["Al leerlo con signo, el primer bit resta.", r`10000000 = -128`]], "Haría falta un noveno bit para el signo.")],
  "i1-c2-escribir": [en(2, "i1-ce-comprobar", "¿Cómo comprobamos el resultado?", [["Sumamos los pesos, con el primero negativo.", r`-128 + 64 + 32 + 16 + 4`], ["Llegamos al número de partida.", r`-128 + 116 = -12`]], "Si no sale −12, se ha perdido algún bit por el camino.")],
  "i1-prioridad": [en(2, "i1-pr-ejemplo", "¿Con qué valores se nota la diferencia?", [["Tomamos p y r verdaderas en la forma correcta.", `${py("p or (q and not r)")} \\to \\text{V}`], ["Evaluamos la otra forma con los mismos valores.", `${py("(p or q) and not r")} \\to \\text{F}`]], "Un solo caso distinto basta para que no sean equivalentes.")],
  "i1-tabla": [en(1, "i1-ta-filas", "¿De dónde salen las 8 filas?", [["Contamos los valores de cada proposición: dos.", r`\text{V, F}`], ["Multiplicamos por cada una de las tres.", r`2 \cdot 2 \cdot 2 = 8`]], "Con n proposiciones, 2 elevado a n filas.")],
  "i1-morgan": [en(2, "i1-mo-extremos", "¿Cómo comprobamos los extremos?", [["Probamos con x = 2: no cumple la original.", `${py("2 > 2")} \\to \\text{F}`], ["Tiene que cumplir la negación, y la cumple.", `${py("2 <= 2")} \\to \\text{V}`]], "Cada número cumple una de las dos, nunca ambas.")],
  "i1-contradiccion": [en(2, "i1-co-or", "¿Y si las unimos con or?", [["Escribimos una condición o su contraria.", py("x > 5 or x <= 5")], ["Vemos que siempre se cumple alguna.", r`\text{V}`]], "Sería una tautología.")],
  "i1-ni-ni": [en(1, "i1-nn-or", "¿Por qué no vale not (x < 0 and y < 0)?", [["Aplicamos De Morgan a esa expresión.", py("x >= 0 or y >= 0")], ["Probamos con x = 1 e y = −1: es verdadera.", r`\text{V or F} \to \text{V}`]], "Esa expresión dice «no los dos a la vez», que es menos exigente.")],
  "i1-impar-multiplo": [en(1, "i1-im-resto", "¿Qué diferencia hay entre / y %?", [["Dividimos 7 entre 2 con la barra: da el cociente con decimales.", r`7/2 = 3.5`], ["Con el otro operador obtenemos el resto.", r`7 \% 2 = 1`]], "Para saber si es múltiplo interesa el resto.")],
};

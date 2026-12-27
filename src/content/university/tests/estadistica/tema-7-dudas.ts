import type { DoubtSection } from "@/lib/tutor/doubts";
import { duda, type TestDoubts } from "../maquinas-electricas/duda";

const r = String.raw;
const en = (id: string, question: string, pasos: [string, string][], result: string): DoubtSection[] => [
  { at: 2, doubts: [duda(id, question, pasos.map(([say, tex]) => ({ say, tex })), result)] },
];

export const DUDAS_TEMA_7: TestDoubts = {
  "est7-definicion": en("est7-d-def", "¿Y en t = 0?", [["Al empezar nadie ha fallado, así que tenemos:", r`F(0) = 0`], ["Restamos a 1 y nos queda:", r`R(0) = 1`]], "La fiabilidad empieza en 1."),
  "est7-forma": en("est7-d-for", "¿Puede quedarse plana un rato?", [["Si en un intervalo no fallamos nunca, no baja:", r`R(a) = R(b)`], ["Lo que no vemos nunca es que suba:", r`a < b \Rightarrow R(a) \ge R(b)`]], "Puede ser constante a ratos, pero no crecer."),
  "est7-tasa": en("est7-d-tas", "¿Qué exponente daría riesgo constante?", [["Buscamos que desaparezca t:", r`t^0 = 1`], ["En la Weibull lo conseguimos con:", r`k = 1`]], "Con k = 1, la exponencial, el riesgo no cambia."),
  "est7-complementario": en("est7-d-com", "¿Vale también para un sistema?", [["Calculamos primero su fiabilidad:", r`R_S`], ["Y restamos a 1:", r`P(\bar S) = 1 - R_S`]], "Sirve para una pieza o para el sistema entero."),
  "est7-serie-formula": en("est7-d-ser", "¿Y si no son independientes?", [["Tendríamos que usar la probabilidad condicionada:", r`P(A \cap B) = P(A) P(B \mid A)`], ["Solo con independencia nos queda:", r`P(A) P(B)`]], "El producto simple exige independencia."),
  "est7-serie-n": en("est7-d-sen", "¿Cuándo no cambia?", [["Si añadimos una pieza perfecta:", r`p = 1`], ["El producto nos queda igual:", r`R_n \cdot 1 = R_n`]], "Solo con una pieza que no falla nunca."),
  "est7-nombre": en("est7-d-nom", "¿Cómo falla una serie de dos?", [["Nos basta un fallo cualquiera:", r`P(\text{fallo}) = 1 - R_1 R_2`], ["En paralelo necesitamos los dos:", r`F_1 F_2`]], "La serie cae con un solo fallo."),
  "est7-tres": en("est7-d-tre", "¿Qué es 0,512?", [["Es que funcionemos con los tres a la vez:", r`0{,}8^3 = 0{,}512`], ["Eso lo pediríamos en una serie:", r`R_S = 0{,}512`]], "0,512 es la serie, no el paralelo."),
  "est7-pasiva": en("est7-d-pas", "¿Cuál usamos en la fórmula del paralelo?", [["Multiplicamos los fallos de piezas encendidas a la vez:", r`1 - F_1 F_2`], ["Si la reserva espera, sumamos vidas:", r`T_1 + T_2`]], "La fórmula del paralelo es la de la activa."),
  "est7-vida": en("est7-d-vid", "¿Qué dura la activa?", [["Seguimos mientras viva alguno:", r`T = \max(T_1, T_2)`], ["Una serie la paramos con el primero:", r`T = \min(T_1, T_2)`]], "Activa: máximo. Serie: mínimo."),
  "est7-comparar": en("est7-d-cmp", "¿Y si el conmutador puede fallar?", [["Tendríamos un componente más en el camino:", r`R_{sw} < 1`], ["Lo ganado nos puede salir perdido si es malo:", r`R_{sw} \to 0`]], "La ventaja supone un cambio perfecto."),
  "est7-paralelo-formula": en("est7-d-par", "¿Se puede escribir con las R?", [["Cambiamos cada F por su complementario:", r`F_i = 1 - R_i`], ["Nos queda:", r`R = 1 - \prod (1 - R_i)`]], "Es la misma fórmula."),
  "est7-mejor": en("est7-d-mej", "¿Y comparado con el mejor de ellos?", [["Comparamos los fallos:", r`F_1 F_2 \le F_1`], ["Restamos a 1 y vemos:", r`R_P \ge R_1`]], "Nunca es peor que su mejor componente."),
  "est7-exponencial": en("est7-d-exp", "¿Cuál es la vida media de la serie?", [["Tenemos una exponencial de tasa:", r`\lambda_1 + \lambda_2`], ["Su media es la inversa; la escribimos así:", r`\dfrac{1}{\lambda_1 + \lambda_2}`]], "La serie dura de media menos que cada pieza."),
  "est7-averiado": en("est7-d-ave", "¿Y si fallara A?", [["Cortaríamos el único paso por A:", r`R_A = 0`], ["El producto nos queda:", r`0 \cdot R_{BC} = 0`]], "Sin A el sistema no funciona."),
};

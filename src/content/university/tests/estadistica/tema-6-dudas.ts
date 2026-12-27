import type { DoubtSection } from "@/lib/tutor/doubts";
import { duda, type TestDoubts } from "../maquinas-electricas/duda";

const r = String.raw;
const en = (at: number, id: string, question: string, pasos: [string, string?][], result: string): DoubtSection => ({
  at, doubts: [duda(id, question, pasos.map(([say, tex]) => ({ say, ...(tex ? { tex } : {}) })), result)],
});

export const DUDAS_TEMA_6: TestDoubts = {
  "est6-grados": [en(1, "est6-gr-menos", "¿Por qué se resta 1?", [["Con el total fijo, la última casilla de cada fila queda determinada.", r`c - 1`], ["Lo mismo pasa con las columnas.", r`f - 1`]], "Solo cuentan las casillas que se pueden elegir libremente.")],
  "est6-esperada": [en(1, "est6-es-formula", "¿De dónde sale la fórmula?", [["La fila tiene una cuarta parte de los datos.", r`50 / 200 = 0{,}25`], ["Sin relación, le toca esa parte de la columna.", r`0{,}25 \cdot 80 = 20`]], "Es repartir la columna en proporción a las filas.")],
  "est6-rechazo": [en(2, "est6-re-cero", "¿Y si sale casi 0?", [["Las observadas se parecen a las esperadas.", r`O \approx E`], ["No hay nada contra la independencia.", r`p \approx 1`]], "No se rechaza.")],
  "est6-c-alto": [en(2, "est6-ca-uno", "¿Puede valer 1 exacto?", [["El denominador siempre es mayor que el numerador.", r`\chi^2 + n > \chi^2`], ["La fracción no llega a 1."]], "No: su máximo es menor que 1; en una tabla 2×2, 0,707.")],
  "est6-distribucion": [en(2, "est6-di-t", "¿Por qué no una t?", [["La t compara medias de una variable numérica."], ["Aquí solo hay recuentos por categoría."]], "Con categorías no hay media que comparar.")],
  "est6-covarianza": [en(2, "est6-co-grande", "¿Una covarianza grande es relación fuerte?", [["La covarianza cambia al cambiar de unidades."], ["Pasar de metros a centímetros la multiplica por 100."]], "Para medir la fuerza se usa r.")],
  "est6-mas-fuerte": [en(2, "est6-mf-signo", "¿Qué indica entonces el signo?", [["Con signo menos, Y baja al subir Z."], ["Con signo más, Y sube al subir X."]], "El sentido, no la fuerza.")],
  "est6-causa": [en(2, "est6-cs-nula", "¿Puedo decir que no hay causa?", [["El test tampoco prueba lo contrario."], ["Para hablar de causa hace falta un experimento controlado."]], "No: ni se afirma ni se niega.")],
  "est6-pendiente": [en(2, "est6-pe-orden", "¿Y el signo de la ordenada?", [["La ordenada depende de las medias.", r`\beta_0 = \bar y - \beta_1 \bar x`], ["Puede salir de cualquier signo."]], "r no decide el signo de la ordenada.")],
  "est6-r2": [en(1, "est6-r2-r", "¿Cuánto vale r entonces?", [["Con una sola predictora, R² es r al cuadrado.", r`R^2 = r^2`], ["Sacamos la raíz y queda en valor absoluto.", r`|r| = \sqrt{0{,}70} \approx 0{,}84`]], "No es 0,70: ese número es el de R².")],
  "est6-prediccion": [en(2, "est6-pr-ancho", "¿Cuál es más ancho?", [["El de predicción suma la dispersión de los individuos."], ["El de la media solo recoge la duda sobre la recta."]], "El de predicción, siempre.")],
  "est6-qq": [en(2, "est6-qq-var", "¿Y la varianza constante?", [["Para eso se usa el gráfico de residuos frente a predichos."], ["Ahí se mira si la anchura de la nube cambia."]], "Es otro gráfico.")],
  "est6-por-que": [en(1, "est6-pq-suma", "¿No se mira que sumen 0?", [["Con término independiente, mínimos cuadrados hace que la suma sea 0.", r`\sum e_i = 0`], ["Ocurre igual en un modelo bueno que en uno malo."]], "Por eso no sirve para comprobar nada.")],
  "est6-recta-exacta": [en(2, "est6-rx-pend", "¿Y si fuera Y = 30X?", [["Cambia la pendiente de la recta.", r`Y = 30X`], ["Los puntos siguen alineados y creciendo.", r`r = 1`]], "Daría el mismo r.")],
};

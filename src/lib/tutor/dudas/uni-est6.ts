import { dudasExtra } from "@/components/lesson/notebook/uni-extra/ejercicios";
import { EJ_EST } from "@/components/lesson/notebook/uni-extra/ej-est";
import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

const COURSE = "Ingeniería; Estadística";
const r = String.raw;
/** [pregunta, frase, cuenta, conclusión] */
type D = [string, string, string, string];
const ejercicio = (index: number, slug: string, dudas: D[]): ExerciseDoubts => ({
  id: `uest6-${slug}`, setId: "est6-ejercicios", index, course: COURSE,
  sections: dudas.map(([question, say, tex, result], k) => {
    const step: DoubtStep = { say, ...(tex ? { tex } : {}) };
    const doubt: Doubt = { id: `uest6-${slug}-${k + 1}`, question, steps: [step], result: { say: result } };
    return { at: k + 1, doubts: [doubt] };
  }),
});

export const DUDAS_UNI_EST6: ExerciseDoubts[] = [
  ejercicio(0, "fallos", [
    ["¿Por qué nominales y no ordinales?", "Probamos a ordenar E1, E2 y E3 y no hay un orden con sentido.", "", "Los números de las empresas son solo nombres."],
    ["¿Por dónde empiezo a rellenar?", "Buscamos filas o columnas con un solo hueco.", r`100 - 77 = 23`, "Con un hueco, basta restar."],
    ["¿Cómo sé que está bien?", "Sumamos las dos columnas y deben dar 200.", r`154 + 46 = 200`, "Cuadran los márgenes."],
    ["¿Por qué E_11 coincide con lo observado?", "Vemos que E1 tiene justo la proporción global de cortes.", r`77 / 100 = 154 / 200`, "Es casualidad de los datos y apunta a que no hay relación."],
    ["¿Puedo poner 50 en vez de 50,05?", "Mantenemos los decimales porque es un promedio teórico.", "", "Redondear cambiaría el χ² y los totales."],
  ]),
  ejercicio(1, "asistentes", [
    ["¿De dónde sale el 62?", "Sumamos las cuatro casillas de la IA 1.", r`3 + 20 + 23 + 16 = 62`, "Es su total de fila."],
    ["¿Para qué sumar las columnas?", "Las necesitamos para la fórmula de cada esperada.", r`3 + 5 + 2 = 10`, "Sin ellas no hay reparto."],
    ["¿Qué significa el 31 %?", "Dividimos el total de la IA 1 entre todos.", r`62 / 200 = 0{,}31`, "Sin relación, recibiría ese 31 % de cada valoración."],
    ["¿Una esperada puede ser 3,75?", "Sí: la leemos como una media, no como personas.", "", "Se deja con decimales."],
    ["¿Cómo compruebo la tabla?", "Sumamos una columna esperada.", r`3{,}1 + 3{,}75 + 3{,}15 = 10`, "Da el mismo total que la observada."],
  ]),
  ejercicio(2, "influye", [
    ["¿Por qué las dos primeras casillas aportan 0?", "Restamos observada y esperada y no queda nada.", r`77 - 77 = 0`, "Coinciden exactamente."],
    ["¿Tan pequeño puede ser χ²?", "Sí: en las otras casillas nos separamos solo 0,05.", "", "Los datos son casi los de la independencia."],
    ["¿Para qué C si χ² ya es casi 0?", "Usamos C porque no depende del tamaño de la muestra.", "", "Permite decir cuánta relación hay."],
    ["¿Esto prueba que son independientes?", "Solo describimos la muestra.", "", "Para la población hace falta el contraste."],
  ]),
  ejercicio(3, "contraste", [
    ["¿Por qué no es Pearson?", "Tenemos nombres, no medidas numéricas.", "", "Con cualitativas se usa χ²."],
    ["¿Por qué H_0 es la independencia?", "Ponemos en H_1 lo que queremos probar.", "", "La relación necesita pruebas para aceptarse."],
    ["¿De dónde salen los 2 grados?", "Multiplicamos filas menos una por columnas menos una.", r`2 \cdot 1 = 2`, "Fijados los márgenes, solo dos casillas son libres."],
    ["¿Un p tan alto no es raro?", "Lo entendemos así: los datos casi calcan lo esperado.", "", "No hay ningún indicio contra H_0."],
    ["¿Puedo escribir que acepto H_0?", "Escribimos que no se rechaza.", "", "No rechazar no demuestra que sea cierta."],
  ]),
  ejercicio(4, "igual", [
    ["¿Qué tiene que ver «igual de buenos» con independencia?", "Si fueran iguales, veríamos el mismo reparto de notas en los tres.", "", "Eso es que la nota no depende del asistente."],
    ["¿Por qué 25 %?", "Contamos tres casillas pequeñas de doce.", r`3 / 12 = 0{,}25`, "Supera el 20 % permitido."],
    ["¿Por qué unir esas columnas?", "Juntamos las dos valoraciones malas, que son parecidas y vecinas.", "", "La unión tiene que tener sentido."],
    ["¿Qué casilla pesa más?", "Miramos la IA 2 con malas notas.", r`\dfrac{(58 - 35{,}625)^2}{35{,}625} \approx 14{,}05`, "Tiene muchas más de las esperadas."],
    ["¿Por qué 9,488 y no 12,592?", "Contamos los grados de la tabla ya unida.", r`(3 - 1)(3 - 1) = 4`, "El dato de 6 grados es para la tabla sin unir."],
    ["¿Dice cuál es el mejor?", "El contraste solo nos dice que hay diferencias.", "", "Para ver cuál, se miran las casillas."],
    ["¿0,43 es mucho o poco?", "Lo comparamos con el máximo de una 3×3.", r`\sqrt{2/3} \approx 0{,}816`, "Está hacia la mitad."],
  ]),
  ejercicio(5, "estudios", [
    ["¿Por qué empiezo por Primarios?", "Miramos la fila con menos gente, donde salen esperadas pequeñas.", "", "Ahí se ve si la condición falla."],
    ["¿Por qué con Secundarios?", "Juntamos niveles de estudios contiguos.", "", "Unir Primarios con Graduado no tendría sentido."],
    ["¿De dónde sale 99?", "Sumamos las dos filas unidas.", r`9 + 90 = 99`, "Es el total de la nueva fila."],
    ["¿Cambian las otras filas?", "No: conservamos sus totales y los de las columnas.", "", "Unir filas solo toca las filas unidas."],
    ["¿Hace falta cada sumando?", "Calculamos uno por casilla.", r`\dfrac{(53 - 36{,}828)^2}{36{,}828} \approx 7{,}10`, "Este es el mayor."],
    ["¿No eran 6 grados de libertad?", "Contamos la tabla unida, de tres filas.", r`2 \cdot 2 = 4`, "Con la unión bajan de 6 a 4."],
    ["¿Puedo decir que estudiar evita accidentes?", "Solo afirmamos que hay relación.", "", "El contraste no prueba causa."],
  ]),
  ejercicio(6, "explica", [
    ["¿Miro toda la matriz?", "Solo usamos la fila de la variable que queremos explicar.", "", "Las demás parejas no responden."],
    ["¿No gana el 0,62 porque es positivo?", "Comparamos sin el signo.", r`0{,}78 > 0{,}62`, "La fuerza es el valor absoluto."],
    ["¿Por qué el cuadrado?", "Con una predictora, obtenemos así la variabilidad explicada.", "", "Solo vale en regresión simple."],
    ["¿Y el 39,16 % que falta?", "Se lo asignamos al error: otras causas.", r`1 - 0{,}6084 = 0{,}3916`, "El modelo no lo explica."],
  ]),
  ejercicio(7, "sectores", [
    ["¿Por qué ρ y no r?", "Preguntamos por la población, no por los 20 pilotos.", "", "r solo describe la muestra."],
    ["¿Cómo leo 1,367 · 10⁻⁵?", "Corremos la coma cinco lugares.", r`0{,}00001367`, "Mucho menor que 0,05."],
    ["¿No son independientes en ningún sentido?", "Si hay relación lineal, descartamos la independencia.", "", "Al revés no vale: sin relación lineal puede haber dependencia."],
    ["¿Qué es normal bivariante?", "Pedimos que la pareja siga una normal en dos dimensiones.", "", "Se revisa al menos cada variable por separado."],
  ]),
  ejercicio(8, "nuclear", [
    ["¿Cómo sé que es Pearson?", "Tenemos dos variables numéricas, normales y buscamos relación lineal.", "", "Es su test."],
    ["¿No pongo ρ < 0?", "Planteamos dos colas si no se pide un sentido.", "", "Se pregunta si hay relación."],
    ["¿Con qué comparo 0,23?", "Lo comparamos con α.", r`0{,}23 > 0{,}05`, "No es significativo."],
    ["¿Cómo no hay relación con r = −0,78?", "Con pocos datos, vemos valores altos por azar.", "", "Falta evidencia; no se ha probado que ρ sea 0."],
  ]),
  ejercicio(9, "vuelta", [
    ["¿Por qué no cuento el 1 de V?", "Descartamos la correlación de V consigo misma.", "", "Solo se comparan las predictoras."],
    ["¿Por qué el sector 2 si el 3 está cerca?", "Elegimos la mayor, aunque sea por poco.", r`0{,}986 > 0{,}975`, "Explica algo más."],
    ["¿Puedo usar los otros sectores también?", "Aquí trabajamos con un modelo de una variable.", "", "Con varias sería regresión múltiple."],
    ["¿En qué unidades sale?", "Damos la respuesta en las de Y.", "", "Segundos de vuelta."],
  ]),
  ejercicio(10, "hogares", [
    ["¿Cuál divide a cuál?", "Dividimos la covarianza entre la varianza de X.", "", "X es la predictora."],
    ["¿Por qué uso más decimales?", "Multiplicamos por 2470 y el redondeo se nota.", r`0{,}0177 \cdot 2470 = 43{,}72`, "Conviene redondear al final."],
    ["¿Sale igual que r al cuadrado?", "Sí: calculamos r y lo elevamos.", r`0{,}780^2 \approx 0{,}608`, "Es lo mismo."],
    ["¿Por qué el ajustado es menor?", "Multiplicamos lo no explicado por un factor mayor que 1.", r`9 / 8`, "Penaliza."],
    ["¿Cuánto es un R² bueno?", "No tenemos un corte fijo.", "", "Se valora con el problema y los residuos."],
  ]),
  ejercicio(11, "teoria", [
    ["¿Qué es ε?", "Recogemos en él lo que X no explica.", "", "Es el error del modelo."],
    ["¿Por qué al cuadrado?", "Así evitamos que los errores se compensen.", "", "Pesan más los grandes."],
    ["¿Explicar y predecir no es lo mismo?", "Al explicar miramos la pendiente; al predecir, el valor de Y.", "", "Son dos usos del mismo modelo."],
    ["¿Y si la nube es curva?", "No ajustamos una recta: probamos otro modelo.", "", "La linealidad es un requisito."],
    ["¿Cómo se comprueban?", "Dibujamos los residuos.", "", "Gráfico Q-Q y residuos frente a predichos."],
  ]),
  ejercicio(12, "qq", [
    ["¿Qué es la recta discontinua?", "Es donde esperamos los puntos si fueran normales.", "", "Sirve de referencia."],
    ["¿Ese punto estropea la normalidad?", "Con 20 datos, admitimos un punto apartado.", "", "Se menciona y se sigue."],
    ["¿Y si opino que no son normales?", "Tendríamos que ver una curva o varios puntos lejos.", "", "Aquí no se ven."],
  ]),
  ejercicio(13, "embudo", [
    ["¿Están bien centrados?", "Vemos puntos por encima y por debajo de 0 en todo el recorrido.", "", "La media no falla."],
    ["¿Qué importa la anchura?", "Suponemos la misma varianza para todos los errores.", "", "Aquí cambia con el valor predicho."],
    ["¿Qué se podría hacer?", "Podemos probar a transformar Y o cambiar de modelo.", "", "El modelo actual no cumple la hipótesis."],
  ]),
  ...dudasExtra(EJ_EST, "est6-ejercicios", 14, "Ingeniería; Estadística"),
];

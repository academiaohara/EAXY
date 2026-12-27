import type { TestQuestion } from "../types";

const r = String.raw;

export const TEMA_6: TestQuestion[] = [
  {
    id: "est6-grados", lesson: "test-de-independencia",
    q: r`En un test de independencia con una tabla de 3 filas y 5 columnas, ¿cuántos grados de libertad tiene la $\chi^2$?`,
    options: ["15", "14", "8", "6"], answer: 2,
    steps: [
      { say: "Se resta 1 a las filas y a las columnas:", tex: r`f - 1 = 2; \quad c - 1 = 4` },
      { say: "Se multiplican los dos resultados:", tex: r`2 \cdot 4 = 8` },
    ],
  },
  {
    id: "est6-esperada", lesson: "tablas-de-contingencia",
    q: "En una tabla de 200 datos, una fila suma 50 y una columna suma 80. ¿Qué frecuencia esperada tiene la casilla donde se cruzan?",
    options: ["20", "40", "32", "12,5"], answer: 0,
    steps: [
      { say: "Se multiplica el total de fila por el de columna:", tex: r`50 \cdot 80 = 4000` },
      { say: "Se divide entre el número de datos:", tex: r`4000 / 200 = 20` },
    ],
  },
  {
    id: "est6-rechazo", lesson: "chi-cuadrado",
    q: r`¿Cuándo lleva el estadístico $\chi^2$ a rechazar la independencia?`,
    options: ["Cuando toma un valor cercano a 0", "Cuando toma un valor grande", "Cuando toma un valor negativo", "Cuando coincide con n"], answer: 1,
    steps: [
      { say: "El estadístico suma diferencias al cuadrado:", tex: r`\chi^2 = \sum \dfrac{(O - E)^2}{E} \ge 0` },
      { say: "Solo las diferencias grandes contradicen la independencia.", tex: r`\chi^2 > \chi^2_{1 - \alpha}` },
    ],
  },
  {
    id: "est6-c-alto", lesson: "chi-cuadrado",
    q: "Si dos variables cualitativas están muy relacionadas, el coeficiente de contingencia C estará…",
    options: ["cerca de 0", "cerca de −1", "por encima de 1", "cerca de su máximo"], answer: 3,
    steps: [
      { say: "C sale de una raíz de una fracción menor que 1:", tex: r`C = \sqrt{\dfrac{\chi^2}{\chi^2 + n}}` },
      { say: "Cuanta más relación, mayor es χ² y más se acerca C a su máximo; k es el menor entre filas y columnas.", tex: r`C_{max} = \sqrt{\dfrac{k - 1}{k}} < 1` },
    ],
  },
  {
    id: "est6-distribucion", lesson: "test-de-independencia",
    q: "Se quiere saber si el nivel de renta (bajo, medio o alto) se reparte igual en dos regiones. ¿Qué contraste conviene?",
    options: ["t para dos muestras", "F de dos varianzas", r`$\chi^2$ de independencia`, "Correlación de Pearson"], answer: 2,
    steps: [
      { say: "Las dos variables son cualitativas: región y nivel de renta." },
      { say: "Repartirse igual equivale a que la renta no dependa de la región, con una tabla de recuentos." },
    ],
  },
  {
    id: "est6-covarianza", lesson: "covarianza-y-correlacion",
    q: "Dos variables tienen covarianza positiva. ¿Qué se puede afirmar?",
    options: ["Que al crecer una, la otra tiende a crecer", "Que sus datos caen sobre una recta creciente", "Que una es causa del aumento de la otra", "Que su relación lineal es muy intensa"], answer: 0,
    steps: [
      { say: "El signo de la covarianza es el de r:", tex: r`r = \dfrac{S_{XY}}{S_X \, S_Y}` },
      { say: "Solo indica el sentido; la fuerza depende de las unidades y no se lee en ella." },
    ],
  },
  {
    id: "est6-mas-fuerte", lesson: "covarianza-y-correlacion",
    q: "La correlación de Y con X es 0,5 y con Z es −0,7. ¿Con cuál tiene una relación lineal más fuerte?",
    options: ["Con X", "Con Z", "Con las dos igual", "No se puede comparar"], answer: 1,
    steps: [
      { say: "La fuerza es el valor absoluto:", tex: r`|0{,}5| = 0{,}5; \quad |-0{,}7| = 0{,}7` },
      { say: "Se comparan sin el signo:", tex: r`0{,}7 > 0{,}5` },
    ],
  },
  {
    id: "est6-causa", lesson: "test-de-pearson",
    q: "El test muestra una correlación significativa entre las horas de entrenamiento y las notas. ¿Qué se puede decir sobre la causa?",
    options: ["Que entrenar sube las notas", "Que las notas hacen entrenar", "Que no hay ninguna causalidad", "Que no se puede asegurar causa"], answer: 3,
    steps: [
      { say: "El test contrasta una relación lineal:", tex: r`H_0: \rho = 0` },
      { say: "Rechazarlo no dice por qué van juntas: puede haber una tercera variable." },
    ],
  },
  {
    id: "est6-pendiente", lesson: "recta-de-regresion",
    q: "Si el coeficiente de correlación de Pearson es negativo, ¿cómo es la recta de regresión de Y sobre X?",
    options: ["De pendiente positiva", "De pendiente nula", "De pendiente negativa", "De ordenada negativa"], answer: 2,
    steps: [
      { say: "La pendiente se escribe a partir de r:", tex: r`\beta_1 = r \, \dfrac{S_Y}{S_X}` },
      { say: "Las desviaciones son positivas, así que manda el signo de r.", tex: r`r < 0 \Rightarrow \beta_1 < 0` },
    ],
  },
  {
    id: "est6-r2", lesson: "recta-de-regresion",
    q: "Un modelo tiene $R^2 = 0{,}70$ y $R^2$ ajustado $0{,}65$. ¿Qué indica el 0,70?",
    options: ["Explica el 65 % de la variabilidad de Y", "Explica el 70 % de la variabilidad de Y", "Acierta el 70 % de las predicciones de Y", "La correlación entre X e Y vale 0,70"], answer: 1,
    steps: [
      { say: "R² compara lo no explicado con la variación total:", tex: r`R^2 = 1 - \dfrac{\sum e_i^2}{\sum (y_i - \bar y)^2}` },
      { say: "El ajustado sirve para comparar modelos con distinto número de variables." },
    ],
  },
  {
    id: "est6-prediccion", lesson: "recta-de-regresion",
    q: "¿Qué intervalo se usa para el valor de Y de un individuo concreto con un x dado?",
    options: ["El de predicción", "El de confianza de la media", "El de confianza de la pendiente", "El de la proporción"], answer: 0,
    steps: [
      { say: "Un individuo tiene, además del error de la recta, su propio error:", tex: r`Y = \beta_0 + \beta_1 x + \varepsilon` },
      { say: "Por eso su intervalo es más ancho que el de la media y lo contiene." },
    ],
  },
  {
    id: "est6-qq", lesson: "analisis-de-residuos",
    q: "¿Para qué se mira el gráfico Q-Q de los residuos de una regresión?",
    options: ["Para ver si la varianza es constante", "Para ver si los datos son independientes", "Para medir cuánto explica el modelo", "Para comprobar si son normales"], answer: 3,
    steps: [
      { say: "El gráfico compara cuantiles de los residuos con los de una normal." },
      { say: "Si los puntos siguen la recta, las dos distribuciones tienen la misma forma." },
    ],
  },
  {
    id: "est6-por-que", lesson: "analisis-de-residuos",
    q: "Un modelo tiene un $R^2$ muy alto. ¿Por qué conviene analizar además sus residuos?",
    options: ["Para subir el valor de $R^2$", "Para que sumen exactamente 0", "$R^2$ no basta para ver si el modelo es adecuado", "Para calcular la pendiente de la recta"], answer: 2,
    steps: [
      { say: "R² resume cuánta variación se explica, no la forma de los errores." },
      { say: "Una curva o un embudo en los residuos puede convivir con un R² alto." },
    ],
  },
  {
    id: "est6-recta-exacta", lesson: "covarianza-y-correlacion",
    q: "Todos los datos cumplen Y = 3X. ¿Cuánto vale el coeficiente de correlación?",
    options: ["3", "1", "0,9", "0,3"], answer: 1,
    steps: [
      { say: "Todos los puntos están sobre una recta creciente:", tex: r`Y = 3X` },
      { say: "r no depende de la pendiente, solo de lo alineados que estén y del signo:", tex: r`-1 \le r \le 1` },
    ],
  },
];

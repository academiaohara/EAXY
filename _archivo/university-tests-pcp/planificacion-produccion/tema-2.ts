import type { TestQuestion } from "../types";
import { reorder } from "./tema-7";

const r = String.raw;

/** Posición final de la respuesta correcta en cada pregunta, para que no quede siempre en el mismo sitio. */
const TARGET: (0 | 1 | 2 | 3)[] = [1, 3, 0, 2, 3, 1, 0, 2, 1, 3, 2, 2, 0, 3, 0, 3, 1, 2, 0, 0, 1];

/** Tema 2. Previsión de la demanda. Preguntas propias sobre la teoría del tema, como las cuestiones cortas de examen. */
export const TEMA_2_RAW: TestQuestion[] = [
  {
    id: "p1-componentes",
    lesson: "series-temporales",
    q: "En una serie de ventas trimestrales, el cuarto trimestre de cada año vende más que los demás. ¿Qué componente es?",
    options: ["La estacionalidad", "La tendencia", "El ruido", "El ciclo"],
    answer: 0,
    steps: [
      { say: "Un patrón que se repite cada año, siempre en el mismo trimestre, es estacionalidad." },
      { say: "La tendencia es la subida o bajada de fondo, y el ruido lo que no sigue ningún patrón." },
    ],
  },
  {
    id: "p1-objetivo",
    lesson: "series-temporales",
    q: "¿Qué diferencia una previsión de ventas de un objetivo de ventas?",
    options: ["Una es lo esperado; el otro, lo deseado", "Son lo mismo con distinto nombre", "La previsión solo sirve a largo plazo", "El objetivo sale de los datos pasados"],
    answer: 0,
    steps: [
      { say: "La previsión estima lo que se va a vender si todo sigue como hasta ahora." },
      { say: "El objetivo es lo que la empresa quiere vender; usarlo como previsión lleva a planes demasiado optimistas." },
    ],
  },
  {
    id: "p1-metodo",
    lesson: "series-temporales",
    q: "Una serie oscila alrededor de un nivel estable, sin tendencia ni temporada. ¿Qué método basta para preverla?",
    options: ["Una media móvil o un alisado exponencial", "Una regresión con variables de temporada", "Una transformación logarítmica previa", "Un modelo lineal de plantilla y stock"],
    answer: 0,
    steps: [
      { say: "Si no hay patrón que recoger, basta con promediar los últimos datos para quitar el ruido." },
      { say: "La regresión con temporada y las transformaciones son para series con tendencia, estacionalidad u oscilaciones que crecen." },
    ],
  },
  {
    id: "p1-ingenua",
    lesson: "alisado-exponencial",
    q: "¿Qué prevé la previsión ingenua para el periodo $t + 1$?",
    options: ["Lo vendido en el periodo $t$", "La media de todos los periodos", "Lo vendido el año anterior", "La media de los tres últimos periodos"],
    answer: 0,
    steps: [
      { say: "La previsión ingenua repite el último dato conocido:", tex: r`\hat{Y}_{t+1} = Y_t` },
      { say: "Es la referencia más simple: un método solo merece la pena si la mejora." },
    ],
  },
  {
    id: "p1-media-movil",
    lesson: "alisado-exponencial",
    q: "Las ventas de las cuatro últimas semanas fueron $40$; $45$; $52$; $47$. ¿Qué prevé una media móvil de tres semanas para la siguiente?",
    options: ["$48$ unidades", "$47$ unidades", "$46$ unidades", "$45{,}67$ unidades"],
    answer: 0,
    steps: [
      { say: "La media móvil de tres usa solo las tres últimas semanas." },
      { say: "Con los datos:", tex: r`\tfrac{45 + 52 + 47}{3} = \tfrac{144}{3} = 48` },
    ],
  },
  {
    id: "p1-alisado",
    lesson: "alisado-exponencial",
    q: "Con $\\alpha = 0{,}2$, la previsión de esta semana era $100$ y se vendieron $110$. ¿Qué se prevé para la semana que viene?",
    options: ["$102$ unidades", "$108$ unidades", "$110$ unidades", "$100$ unidades"],
    answer: 0,
    steps: [
      { say: "La nueva previsión corrige la anterior con una parte $\\alpha$ de su error:", tex: r`\hat{Y}_{t+1} = \hat{Y}_t + \alpha\,(Y_t - \hat{Y}_t)` },
      { say: "Con los datos:", tex: r`100 + 0{,}2 \cdot (110 - 100) = 102` },
    ],
  },
  {
    id: "p1-alfa",
    lesson: "alisado-exponencial",
    q: "¿Qué pasa al subir $\\alpha$ en un alisado exponencial?",
    options: [
      "Reacciona antes a los cambios, pero sigue más el ruido",
      "Filtra mejor el ruido, pero tarda más en reaccionar",
      "La previsión deja de depender del último dato",
      "La previsión pasa a recoger la tendencia",
    ],
    answer: 0,
    steps: [
      { say: "Con $\\alpha$ grande, el último dato pesa mucho en la previsión siguiente." },
      { say: "Por eso sigue enseguida un cambio de nivel, pero también cada subida o bajada casual." },
    ],
  },
  {
    id: "p1-dma",
    lesson: "error-prevision",
    q: "Los errores de cuatro periodos fueron $3$; $-5$; $2$; $-4$. ¿Cuánto vale la desviación media absoluta?",
    options: ["$3{,}5$ unidades", "$-1$ unidades", "$13{,}5$ unidades", "$4{,}67$ unidades"],
    answer: 0,
    steps: [
      { say: "La DMA es la media de los errores sin signo:", tex: r`\text{DMA} = \tfrac{1}{n}\textstyle\sum |e_t|` },
      { say: "Con los datos:", tex: r`\tfrac{3 + 5 + 2 + 4}{4} = \tfrac{14}{4} = 3{,}5` },
    ],
  },
  {
    id: "p1-senal",
    lesson: "error-prevision",
    q: "La señal de seguimiento de una previsión crece periodo a periodo hasta pasar del límite. ¿Qué indica?",
    options: [
      "Que se equivoca siempre hacia el mismo lado",
      "Que los errores son grandes pero se compensan",
      "Que la previsión ya no tiene ningún error",
      "Que hay que bajar el límite de la señal",
    ],
    answer: 0,
    steps: [
      { say: "La señal suma los errores con su signo: si se compensan, se queda cerca de 0." },
      { say: "Si crece sin parar, los errores van todos hacia el mismo lado: la previsión tiene sesgo y hay que revisar el modelo." },
    ],
  },
  {
    id: "p1-senal-calculo",
    lesson: "error-prevision",
    q: "Hasta el periodo $5$ los errores suman $12$ y la DMA de esos periodos es $2{,}5$. Con un límite de $4$, ¿qué vale la señal?",
    options: ["$4{,}8$; fuera del límite", "$2{,}4$; dentro del límite", "$0{,}21$; dentro del límite", "$30$; fuera del límite"],
    answer: 0,
    steps: [
      { say: "La señal es la suma de errores entre la DMA:", tex: r`ST = \tfrac{\sum e_t}{\text{DMA}}` },
      { say: "Con los datos:", tex: r`\tfrac{12}{2{,}5} = 4{,}8 > 4` },
    ],
  },
  {
    id: "p1-theil",
    lesson: "error-prevision",
    q: "La U de Theil de un modelo de previsión vale $1{,}2$. ¿Qué se concluye?",
    options: [
      "Repetir el último dato habría acertado más",
      "El modelo mejora un 20 % a la ingenua",
      "El modelo falla un 1,2 % de media",
      "La previsión del modelo es perfecta",
    ],
    answer: 0,
    steps: [
      { say: "La U compara el error del modelo con el de la previsión ingenua:", tex: r`U = \sqrt{\text{ECM} / \text{ECM}_{\text{ingenua}}}` },
      { say: "Si pasa de 1, el modelo se equivoca más que repetir el último dato: no aporta nada." },
    ],
  },
  {
    id: "p1-holt-por-que",
    lesson: "holt-winters",
    q: "Una serie crece de forma regular y se prevé con un alisado exponencial simple. ¿Qué le pasa a la previsión?",
    options: ["Va casi siempre por debajo de los datos", "Va casi siempre por encima de los datos", "Acierta de media, con errores de los dos signos", "Se adelanta un periodo a los datos"],
    answer: 0,
    steps: [
      { say: "El alisado simple prevé un nivel plano, que solo se corrige con el último error:", tex: r`\hat{Y}_{t+1} = \hat{Y}_t + \alpha\,(Y_t - \hat{Y}_t)` },
      { say: "Si cada dato es mayor que el anterior, la corrección siempre llega tarde y el error sale casi siempre positivo." },
    ],
  },
  {
    id: "p1-holt-prevision",
    lesson: "holt-winters",
    q: "Con el método de Holt, el último nivel alisado es $\hat{X}_n = 120$ y la tendencia, $T_n = 4$. ¿Qué se prevé para dentro de tres periodos?",
    options: ["$132$", "$124$", "$120$", "$136$"],
    answer: 0,
    steps: [
      { say: "Hacia delante, la tendencia se suma una vez por periodo:", tex: r`\hat{Y}_{n+k} = \hat{X}_n + k\,T_n` },
      { say: "Con k = 3:", tex: r`\hat{Y}_{n+3} = 120 + 3\cdot 4 = 132` },
    ],
  },
  {
    id: "p1-winters-indice",
    lesson: "holt-winters",
    q: "En el método de Winters con datos trimestrales, el índice del tercer trimestre vale $0{,}8$. Si el nivel más la tendencia dan $200$, ¿qué se prevé para ese trimestre?",
    options: ["$160$", "$200$", "$250$", "$199{,}2$"],
    answer: 0,
    steps: [
      { say: "Winters multiplica el nivel más la tendencia por el índice de la temporada:", tex: r`\hat{Y} = (\hat{X}_n + T_n)\cdot S` },
      { say: "Un índice de 0,8 dice que ese trimestre vende un 20 % menos que el nivel:", tex: r`200\cdot 0{,}8 = 160` },
    ],
  },
  {
    id: "p1-ficticias",
    lesson: "regresion-estacional",
    q: "En una regresión trimestral con variables de temporada, ¿cuántas variables ficticias se ponen?",
    options: ["Tres; el cuarto trimestre es la referencia", "Cuatro; una por cada trimestre", "Una; que vale del uno al cuatro", "Dos; una por cada semestre"],
    answer: 0,
    steps: [
      { say: "El trimestre de referencia es el que tiene todas las variables a 0." },
      { say: "Con una cuarta variable, las cuatro sumarían siempre 1 y repetirían el término independiente." },
    ],
  },
  {
    id: "p1-prever-trim",
    lesson: "regresion-estacional",
    q: "Un modelo da $\\hat{Y} = 100 + 8T_1 - 6T_2 - 12T_3 + 2t$, con $t = 1$ en el primer trimestre del año 1. ¿Qué prevé para el trimestre 3 del año 4?",
    options: ["$118$ unidades", "$142$ unidades", "$94$ unidades", "$130$ unidades"],
    answer: 0,
    steps: [
      { say: "El periodo sigue contando de un año al siguiente:", tex: r`t = 3 \cdot 4 + 3 = 15;\ T_3 = 1` },
      { say: "Con los datos:", tex: r`100 - 12 + 2 \cdot 15 = 118` },
    ],
  },
  {
    id: "p1-causal-dw",
    lesson: "modelos-causales",
    q: "Una regresión sobre una serie temporal da un estadístico de Durbin-Watson $d = 0{,}6$. ¿Qué indica?",
    options: ["Autocorrelación positiva de los residuos", "Residuos independientes", "Autocorrelación negativa de los residuos", "Varianza de los residuos que crece con el tiempo"],
    answer: 0,
    steps: [
      { say: "d va de 0 a 4 y vale cerca de 2 cuando los residuos no están autocorrelados:", tex: r`d = \tfrac{\sum (e_t - e_{t-1})^2}{\sum e_t^2}` },
      { say: "Un d pequeño quiere decir que cada residuo se parece al anterior: rachas del mismo signo, autocorrelación positiva." },
    ],
  },
  {
    id: "p1-causal-residuos",
    lesson: "modelos-causales",
    q: "Los residuos de una regresión, frente al valor previsto, se abren en abanico: pequeños a la izquierda y grandes a la derecha. ¿Qué hipótesis falla?",
    options: ["La varianza constante", "La linealidad del modelo", "La independencia de los residuos", "La normalidad de los residuos"],
    answer: 0,
    steps: [
      { say: "Si los residuos crecen con el valor previsto, su dispersión no es la misma en todo el rango." },
      { say: "Eso es heterocedasticidad: los intervalos de previsión dejan de ser fiables. Se suele arreglar transformando la variable, por ejemplo con Box-Cox." },
    ],
  },
  {
    id: "p1-causal-vif",
    lesson: "modelos-causales",
    q: "Al hacer la regresión de un regresor con los demás sale $R_j^2 = 0{,}95$. ¿Cuánto vale su factor de inflación de la varianza y qué indica?",
    options: [
      "$\text{VIF} = 20$: hay multicolinealidad",
      "$\text{VIF} = 0{,}05$: no hay ningún problema",
      "$\text{VIF} = 1{,}05$: no hay ningún problema",
      "$\text{VIF} = 20$: residuos autocorrelados",
    ],
    answer: 0,
    steps: [
      { say: "El VIF se calcula con el R² de ese regresor frente a los demás:", tex: r`\text{VIF} = \tfrac{1}{1 - R_j^2} = \tfrac{1}{1 - 0{,}95} = 20` },
      { say: "Pasa de 10: los demás regresores explican casi todo ese regresor. Hay multicolinealidad y se quita uno de los afectados." },
    ],
  },
  {
    id: "p1-deshacer",
    lesson: "box-cox",
    q: "Con $\\lambda = 0{,}5$, el modelo da una previsión transformada $\\hat{y}^* = 12$. ¿Cuántas unidades se prevén?",
    options: ["$144$ unidades", "$6$ unidades", "$3{,}46$ unidades", "$24$ unidades"],
    answer: 0,
    steps: [
      { say: "Se deshace la transformación elevando a $1/\\lambda$:", tex: r`\hat{y} = (\hat{y}^*)^{1/\lambda}` },
      { say: "Con los datos:", tex: r`12^{1/0{,}5} = 12^2 = 144` },
    ],
  },
  {
    id: "p1-logaritmo",
    lesson: "box-cox",
    q: "En el modelo $\\ln y = b_0 + 0{,}04\\,x$, ¿cuánto suben las ventas si $x$ sube una unidad?",
    options: ["Un $4\\ \\%$ aproximadamente", "Un $0{,}04\\ \\%$ aproximadamente", "Un $40\\ \\%$ aproximadamente", "Unas $4$ unidades"],
    answer: 0,
    steps: [
      { say: "Al subir x una unidad, el logaritmo sube el coeficiente:", tex: r`\ln y' - \ln y = 0{,}04` },
      { say: "Para valores pequeños, el logaritmo del cociente es casi el aumento relativo:", tex: r`\tfrac{y' - y}{y} \approx 0{,}04 = 4\ \%` },
    ],
  },
];

/** Preguntas con la correcta en su sitio definitivo. */
export const TEMA_2_TARGET = TARGET;
export const TEMA_2: TestQuestion[] = TEMA_2_RAW.map((q, i) => ({ ...q, options: reorder(q.options, q.answer, TARGET[i]!), answer: TARGET[i]! }));

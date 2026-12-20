import type { ExerciseDoubts } from "../doubts";
import { pcpDoubts, paso } from "./uni-pcp-comun";

/**
 * illi university; Planificación y Control de la Producción: dudas de alumno de cada ejercicio del cuaderno
 * `pcp1-ejercicios` (Tema 2, Previsión de la demanda; `ejercicios/uni-pcp/PrevisionApuntes.tsx`). Una entrada por
 * ejercicio, con `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */

const r = String.raw;
const { ejercicio, duda } = pcpDoubts("pcp1");

export const DUDAS_UNI_PCP1: ExerciseDoubts[] = [
  // ── Señal de seguimiento de un alisado exponencial ─────────────────────
  ejercicio(0, "senal", [
    [1, duda("senal-alisado", "¿De dónde sale el 369?", [
      paso("Restamos la previsión del periodo 1 a sus ventas: es el error de ese periodo.", r`e_1 = 19\,500 - 19\,131 = 369`),
      paso("Sumamos a la previsión el 30 % de ese error.", r`19\,131 + 0{,}3 \cdot 369 = 19\,241{,}70`),
    ], "El 369 es el primer error; el alisado corrige la previsión con una parte de él.")],
    [2, duda("senal-signo", "¿Por qué el numerador suma los errores con signo y la DMA sin él?", [
      paso("Miramos el numerador: si los errores se compensan, la suma queda cerca de 0.", r`\textstyle\sum e_t`),
      paso("Miramos la DMA: mide cuánto nos equivocamos de media, sin importar el lado.", r`\text{DMA}_n = \tfrac{1}{n}\textstyle\sum |e_t|`),
    ], "La señal compara el sesgo acumulado con el tamaño típico del error: si crece, el modelo se equivoca siempre hacia el mismo lado.")],
    [3, duda("senal-rango", "¿Por qué solo lleva dólares la primera E4?", [
      paso("Pensamos en la fila 5: la suma debe ir de la fila 4 a la 5.", r`\text{=SUMA(\$E\$4:E5)/G5}`),
      paso("Vemos que el inicio no se mueve y el final baja con la fórmula.", r`\text{\$E\$4 fijo};\ \text{E4} \to \text{E5}`),
    ], "Así cada fila suma los errores desde el primer periodo hasta el suyo.")],
    [4, duda("senal-st1", "¿Por qué la primera señal es exactamente 1?", [
      paso("Con un solo periodo, sumamos un único error.", r`\textstyle\sum e = 369`),
      paso("Calculamos la DMA de ese periodo: su error en valor absoluto.", r`\text{DMA}_1 = |369| = 369`),
    ], "Con un error positivo, la primera señal siempre vale 1; con uno negativo, −1.")],
    [5, duda("senal-negativa", "¿Qué indica que la señal salga negativa?", [
      paso("Vemos que la suma de errores es negativa en esos periodos.", r`\textstyle\sum e_t = -1205{,}89`),
      paso("Recordamos que el error es ventas menos previsión: hemos previsto de más.", r`e_t = Y_t - \hat{Y}_t < 0`),
    ], "Una señal negativa indica que el modelo prevé por encima de lo vendido.")],
    [6, duda("senal-dentro", "¿Cómo sabemos que sigue dentro de los límites?", [
      paso("Comparamos el valor absoluto de cada señal con el límite.", r`|0{,}318| < 3{,}5;\quad |1{,}338| < 3{,}5`),
      paso("Recordamos que el límite vale por arriba y por abajo.", r`-3{,}5 < ST < 3{,}5`),
    ], "Las dos señales quedan lejos de ±3,5: el modelo va bien.")],
    [7, duda("senal-sube", "¿Por qué la señal sube tan deprisa al final?", [
      paso("Miramos los errores de los periodos 7 y 8: son grandes y positivos.", r`e_7 \approx 4242;\quad e_8 \approx 3013`),
      paso("Vemos que la suma crece mucho más que la DMA, que es una media.", r`\tfrac{8971{,}99}{1869{,}04} = 4{,}800`),
    ], "Varios errores seguidos del mismo signo hacen crecer la suma y disparan la señal.")],
    [8, duda("senal-que-hacer", "¿Qué hacemos al pasar del límite?", [
      paso("Interpretamos la señal: el modelo prevé de menos de forma sistemática.", r`ST_8 = 4{,}800 > 3{,}5`),
      paso("Buscamos un α mayor, que siga antes el cambio de nivel, o cambiamos de modelo.", r`\alpha = 0{,}3 \to \alpha > 0{,}3`),
    ], "Hay que revisar el modelo antes de prever el periodo 9.")],
  ]),
  // ── U de Theil ─────────────────────────────────────────────────────────
  ejercicio(1, "theil", [
    [1, duda("theil-ecm", "¿Por qué elevamos los errores al cuadrado?", [
      paso("Vemos que, sin cuadrado, los errores positivos y negativos se anularían.", r`4 - 3 + 3 + 2 - 3 - 1 + 3 = 5`),
      paso("Al cuadrarlos, todos suman y vemos que pesan más los grandes.", r`16 + 9 + 9 + 4 + 9 + 1 + 9 = 57`),
    ], "El ECM mide el tamaño del error y castiga los errores grandes.")],
    [2, duda("theil-sumaxmenos2", "¿Qué hace SUMAXMENOS2?", [
      paso("Restamos, fila a fila, los dos rangos.", r`B_t - C_t`),
      paso("Elevamos cada diferencia al cuadrado y las sumamos.", r`\textstyle\sum (B_t - C_t)^2 = 57`),
    ], "Es la suma de los errores al cuadrado en una sola función.")],
    [3, duda("theil-seis", "¿Por qué la ingenua solo tiene seis errores?", [
      paso("Recordamos que la ingenua prevé con el dato anterior.", r`\hat{Y}_t = Y_{t-1}`),
      paso("Vemos que el periodo 1 no tiene dato anterior: empezamos en el 2.", r`t = 2, \ldots, 7`),
    ], "Con siete datos solo hay seis previsiones ingenuas.")],
    [4, duda("theil-cambios", "¿De dónde salen los cambios −3; 4; 1…?", [
      paso("Restamos a cada venta la del periodo anterior.", r`107 - 110 = -3;\quad 111 - 107 = 4`),
      paso("Elevamos al cuadrado y sumamos los seis.", r`9 + 16 + 1 + 4 + 1 + 16 = 47`),
    ], "Son los errores que habría tenido repetir el último dato.")],
    [5, duda("theil-raiz", "¿Por qué se hace la raíz del cociente?", [
      paso("Vemos que cada ECM está en unidades al cuadrado.", r`\text{ECM} \sim \text{unidades}^2`),
      paso("Hacemos la raíz para comparar errores en unidades normales.", r`U = \sqrt{\tfrac{\text{ECM}}{\text{ECM}_{\text{ingenua}}}}`),
    ], "La U compara los errores típicos de los dos métodos.")],
    [6, duda("theil-umbral", "¿Qué habría significado una U menor que 1?", [
      paso("Leemos el cociente: el error del modelo entre el de la ingenua.", r`U < 1 \Rightarrow \text{ECM} < \text{ECM}_{\text{ingenua}}`),
      paso("Concluimos que el modelo mejoraría a repetir el último dato.", r`U = 1{,}02 > 1`),
    ], "Con U menor que 1 el modelo merece la pena; aquí no.")],
  ]),
  // ── Previsión trimestral con Box-Cox ───────────────────────────────────
  ejercicio(2, "boxcox", [
    [1, duda("boxcox-p", "¿Cómo vemos que un regresor es significativo?", [
      paso("Miramos su valor p en la salida de la regresión.", r`p < 0{,}05`),
      paso("Si es pequeño, descartamos que su coeficiente sea 0.", r`b_j \neq 0`),
    ], "Con todos los p por debajo de 0,05 y un R² de 0,909, el modelo es útil.")],
    [2, duda("boxcox-19", "¿Por qué el periodo es 19?", [
      paso("Contamos los trimestres de los cuatro primeros años.", r`4 \cdot 4 = 16`),
      paso("Sumamos los tres trimestres del año 5 hasta el que se pide.", r`16 + 3 = 19`),
    ], "La tendencia cuenta trimestres seguidos desde el primero.")],
    [3, duda("boxcox-dummies", "¿Por qué desaparecen los coeficientes de los trimestres 1 y 2?", [
      paso("Vemos que en el trimestre 3 solo vale 1 su variable.", r`T_1 = 0;\ T_2 = 0;\ T_3 = 1`),
      paso("Multiplicamos: los términos con 0 se anulan.", r`b_1 \cdot 0 + b_2 \cdot 0 + b_3 \cdot 1 = b_3`),
    ], "Cada trimestre suma solo su propio coeficiente; el cuarto es la referencia.")],
    [4, duda("boxcox-cuenta", "¿Por qué sale un número tan pequeño, 6,5?", [
      paso("Recordamos que el modelo trabaja con las ventas elevadas a 0,4.", r`y^* = y^{0{,}4}`),
      paso("Comprobamos el orden de magnitud con unas ventas de 108.", r`108^{0{,}4} \approx 6{,}51`),
    ], "Es la previsión en la escala transformada, no en unidades.")],
    [5, duda("boxcox-deshacer", "¿Por qué elevamos a 2,5?", [
      paso("Despejamos y de la transformación.", r`y^* = y^{0{,}4} \Rightarrow y = (y^*)^{1/0{,}4}`),
      paso("Calculamos el exponente.", r`1/0{,}4 = 2{,}5`),
    ], "Deshacer una potencia es elevar a su inversa.")],
  ]),
  // ── Modelo logarítmico ─────────────────────────────────────────────────
  ejercicio(3, "log", [
    [1, duda("log-constante", "¿Por qué agrupamos todo lo demás en C?", [
      paso("Vemos que el resto de variables no cambia al subir la publicidad.", r`C = b_0 + b_2\,x_2 + \ldots`),
      paso("Así nos quedamos solo con lo que cambia.", r`\ln v = C + b_1\,x`),
    ], "La pregunta es qué pasa al cambiar x con todo lo demás igual.")],
    [2, duda("log-restar", "¿Qué conseguimos al restar las dos ecuaciones?", [
      paso("Restamos término a término.", r`(C + b_1 x + b_1) - (C + b_1 x)`),
      paso("Nos queda solo el coeficiente.", r`= b_1`),
    ], "Una unidad más de x sube el logaritmo de las ventas en b₁.")],
    [3, duda("log-aprox", "¿Por qué el logaritmo es casi el aumento relativo?", [
      paso("Probamos con un aumento del 3 %.", r`\ln 1{,}03 = 0{,}0296`),
      paso("Vemos que, para valores pequeños, casi coinciden.", r`\ln(1 + a) \approx a`),
    ], "Con aumentos de pocos puntos, el logaritmo y el tanto por uno son casi iguales.")],
    [4, duda("log-cien", "¿Por qué multiplicamos por 100?", [
      paso("Tenemos el aumento en tanto por uno.", r`b_1 = 0{,}031`),
      paso("Lo pasamos a tanto por ciento.", r`0{,}031 \cdot 100 = 3{,}1\ \%`),
    ], "Es el mismo aumento escrito en porcentaje.")],
    [5, duda("log-exacto", "¿Cómo sale el valor exacto?", [
      paso("Deshacemos el logaritmo de la diferencia.", r`\ln \tfrac{v'}{v} = 0{,}031 \Rightarrow \tfrac{v'}{v} = e^{0{,}031}`),
      paso("Restamos 1 para quedarnos con el aumento.", r`e^{0{,}031} - 1 = 0{,}0315`),
    ], "Un 3,15 %, frente al 3,1 % aproximado.")],
  ]),
];

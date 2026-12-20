import type { Doubt, DoubtAnchor, DoubtNote, DoubtStep, ExerciseDoubts } from "../doubts";

/**
 * illi university; Máquinas Eléctricas: dudas de alumno de cada ejercicio del cuaderno `me5-ejercicios`, que son los problemas
 * de Motores II de los apuntes de la asignatura (`src/components/lesson/notebook/ejercicios/uni-me/MotoresIIApuntes.tsx`).
 * Una entrada por ejercicio, con `index` desde 0 en el orden del cuaderno y los pasos contados desde 1. Cómo se escriben:
 * `docs/tutor-dudas.md`.
 */

const r = String.raw;
const COURSE = "Grado en Ingeniería; Máquinas Eléctricas";

function paso(say: string, tex?: string, note?: DoubtNote): DoubtStep {
  return { say, ...(tex ? { tex } : {}), ...(note ? { note } : {}) };
}

function duda(id: string, question: string, steps: DoubtStep[], result: string, resultTex?: string): Doubt {
  return { id: `me5-${id}`, question, steps, result: { say: result, ...(resultTex ? { tex: resultTex } : {}) } };
}

function ejercicio(index: number, slug: string, sections: [DoubtAnchor, Doubt][]): ExerciseDoubts {
  return {
    id: `me5-${slug}`,
    setId: "me5-ejercicios",
    index,
    course: COURSE,
    sections: sections.map(([at, doubt]) => ({ at, doubts: [doubt] })),
  };
}

const N1 = r`n_1 = \frac{60f}{p}`;
const RECTA = r`M = k\,U^2\,n_2,\quad I = k'\,U\,n_2`;
const FLUJO = r`\frac{U}{f} = \text{cte}`;
const PARALELAS = r`M = k\,n_2\quad (\text{flujo nominal})`;
const PCU2 = r`P_{cu2} = P_{mi}\,\frac{n_2}{n}`;
const MOTOR = r`\underline{E}_0 = \underline{U} - jX_s\,\underline{I}`;
const PDELTA = r`P = \frac{E_0\,U}{X_s}\sin\delta`;

export const DUDAS_UNI_ME5: ExerciseDoubts[] = [
  // ── Propuesto E.2 ─────────────────────────────────────────────────────
  ejercicio(0, "ap-prop-e2", [
    ["enunciado", duda("ap-pe2-flujo", "¿Qué significa funcionar con el flujo nominal?", [
      paso("Recordamos que el flujo es proporcional a la tensión entre la frecuencia.", FLUJO),
      paso("Vemos que, con esa relación fija, la recta del motor se desplaza paralela.", PARALELAS),
    ], "El variador cambia la velocidad de sincronismo sin cambiar la pendiente.")],
    [1, duda("ap-pe2-pcu", "¿Por qué dividimos las pérdidas entre dos?", [
      paso("Restamos la útil a la absorbida: quedan solo las pérdidas eléctricas.", r`P_1 - P_u = P_{cu1} + P_{cu2}`),
      paso("Leemos que las del estátor y las del rotor son iguales.", r`P_{cu1} = P_{cu2}`),
    ], "Cada una vale 1,385 kW.")],
    [2, duda("ap-pe2-n", "¿De dónde sale la relación con n2?", [
      paso("Recordamos que las pérdidas del rotor son la potencia de entrehierro por s.", PCU2),
      paso("Despejamos la velocidad con el sincronismo de seis polos.", r`1{,}385\,n = 45\,(1\,000 - n)`),
    ], "Sale 970 rpm.")],
    [3, duda("ap-pe2-mn", "¿Para qué calculamos el par nominal?", [
      paso("Comparamos el par pedido con el nominal para saber cuánto desliza.", r`\frac{M}{M_n} = \frac{n_2'}{n_{2n}}`),
      paso("Dividimos la potencia útil entre la velocidad angular.", r`M_n = \frac{P_u}{\Omega_n}`),
    ], "Sale 443 N·m.")],
    [4, duda("ap-pe2-n2", "¿Por qué el par es proporcional a n2 y no a s?", [
      paso("Escribimos la recta con el deslizamiento en rpm.", RECTA),
      paso("Mantenemos la tensión entre la frecuencia: las rectas no cambian de pendiente.", PARALELAS),
    ], "Con flujo constante, mismo par es mismo deslizamiento en rpm.")],
    [5, duda("ap-pe2-f", "¿Por qué sumamos 15 a 785?", [
      paso("Recordamos que el motor gira por debajo del sincronismo.", r`n_1 = n + n_2`),
      paso("Sacamos la frecuencia con tres pares de polos.", N1),
    ], "El nuevo sincronismo está en 800 rpm.")],
    [6, duda("ap-pe2-u", "¿Por qué la tensión baja con la frecuencia?", [
      paso("Mantenemos el flujo nominal.", r`\frac{400}{50} = \frac{U}{40}`),
      paso("Despejamos la tensión.", r`U = 8\cdot 40`),
    ], "Salen 320 V.")],
    [7, duda("ap-pe2-i", "¿Por qué la corriente también va con n2?", [
      paso("Recordamos la recta de la corriente con flujo constante.", r`I = k''\,n_2`),
      paso("Hacemos la proporción con el punto nominal.", r`\frac{80}{I'} = \frac{30}{15}`),
    ], "Salen unos 40 A.")],
    ["resultado", duda("ap-pe2-res", "¿Por qué la corriente es la mitad?", [
      paso("Comparamos el par pedido con el nominal.", r`\frac{220}{443} \approx 0{,}5`),
      paso("Vemos que con flujo constante corriente y par van juntos.", r`I \sim M`),
    ], "Medio par, media corriente.")],
  ]),

  // ── Propuesto E.4 ─────────────────────────────────────────────────────
  ejercicio(1, "ap-prop-e4", [
    ["enunciado", duda("ap-pe4-carga", "¿Qué supone una carga de par constante?", [
      paso("Vemos que el par resistente no depende de la velocidad.", r`M_r = \text{cte}`),
      paso("Buscamos el punto donde la recta del motor corta esa horizontal.", r`M = M_r`),
    ], "Cambiar la tensión o la frecuencia mueve la recta, no la carga.")],
    [1, duda("ap-pe4-m", "¿Por qué el par del motor es el de la carga?", [
      paso("Despreciamos las pérdidas rotacionales.", r`M_u = M_i`),
      paso("Dividimos la potencia entre la velocidad angular.", r`M = \frac{P}{\Omega}`),
    ], "Sale 26 N·m.")],
    [2, duda("ap-pe4-u2", "¿Por qué la tensión va al cuadrado?", [
      paso("Recordamos que el par va con el flujo y con la corriente, y los dos van con la tensión.", RECTA),
      paso("Igualamos el par en los dos puntos.", r`400^2\cdot 30 = 300^2\,n_2'`),
    ], "Con menos tensión desliza más.")],
    [3, duda("ap-pe4-n", "¿Por qué el sincronismo no cambia?", [
      paso("Vemos que la frecuencia sigue siendo 50 Hz.", N1),
      paso("Restamos el nuevo deslizamiento.", r`1\,500 - 53{,}3`),
    ], "Solo cambia la pendiente de la recta.")],
    [4, duda("ap-pe4-pcu", "¿Por qué las pérdidas del rotor dependen solo de n2?", [
      paso("Escribimos las pérdidas como par por la velocidad de deslizamiento.", r`P_{cu2} = M\,\Omega_1\,s = M\,\frac{2\pi}{60}\,n_2`),
      paso("Vemos que con el mismo par solo queda n2.", r`n_2 = 30\ \text{rpm}`),
    ], "Hay que deslizar lo mismo que en el punto nominal.")],
    [5, duda("ap-pe4-f", "¿Por qué mantenemos la relación tensión entre frecuencia?", [
      paso("Buscamos la recta de la misma pendiente que la nominal.", FLUJO),
      paso("Despejamos la frecuencia para 300 V.", r`f = \frac{300}{8}`),
    ], "Salen 37,5 Hz.")],
    [6, duda("ap-pe4-2m", "¿Qué es el mínimo necesario?", [
      paso("Identificamos el par de la carga, que el motor tiene que vencer.", r`M_{min} = M_r = 26\ \text{N}\cdot\text{m}`),
      paso("Doblamos el deslizamiento para doblar el par.", r`n_2' = 2\cdot 30`),
    ], "Con el doble acelera con holgura.")],
    [7, duda("ap-pe4-arranque", "¿Por qué el sincronismo es igual al deslizamiento?", [
      paso("Ponemos el motor parado.", r`n = 0`),
      paso("Escribimos el sincronismo como velocidad más deslizamiento.", r`n_1 = 0 + 60`),
    ], "Con dos pares de polos salen 2 Hz.")],
    ["resultado", duda("ap-pe4-res", "¿Por qué el variador arranca a tan poca frecuencia?", [
      paso("Comparamos el arranque a 50 Hz con el de 2 Hz.", r`n_2 = 1\,500\ \text{frente a}\ 60`),
      paso("Vemos que a 2 Hz el motor arranca en la zona recta, con poca corriente.", r`I \sim n_2`),
    ], "Así se arranca con par alto y sin picos de corriente.")],
  ]),

  // ── Propuesto E.1 ─────────────────────────────────────────────────────
  ejercicio(2, "ap-prop-e1", [
    ["enunciado", duda("ap-pe1-grupo", "¿Cómo se relacionan el motor y el alternador?", [
      paso("Vemos que van en el mismo eje: giran a la misma velocidad.", r`n_{motor} = n_{alt}`),
      paso("Recordamos que el alternador gira al sincronismo de su frecuencia.", N1),
    ], "La frecuencia del alternador fija la velocidad del grupo.")],
    [1, duda("ap-pe1-n", "¿Por qué el alternador gira a 1 650 rpm?", [
      paso("Contamos los pares de polos del tetrapolar.", r`p = 2`),
      paso("Calculamos el sincronismo a 55 Hz.", r`\frac{60\cdot 55}{2}`),
    ], "Un síncrono siempre gira a su sincronismo.")],
    [2, duda("ap-pe1-p", "¿Por qué usamos el coseno de la carga?", [
      paso("Separamos la aparente que entrega el alternador en activa y reactiva.", r`P = S\cos\varphi`),
      paso("Vemos que solo la activa sale del eje.", r`P_{eje} = P`),
    ], "La reactiva la pone la excitación.")],
    [3, duda("ap-pe1-eta", "¿Por qué no usamos el rendimiento?", [
      paso("Vemos que el par sale de la potencia del eje, que da el alternador.", r`M = \frac{P_{eje}}{\Omega}`),
      paso("Recordamos que el rendimiento relaciona el eje con lo que el motor toma de la red.", r`P_1 = \frac{P_{eje}}{\eta}`),
    ], "Para la velocidad no hace falta.")],
    [4, duda("ap-pe1-n2", "¿Por qué hay un deslizamiento de 60 rpm en el punto nominal?", [
      paso("Calculamos el sincronismo del motor a 60 Hz con cuatro polos.", r`n_1 = 1\,800`),
      paso("Restamos la velocidad nominal.", r`1\,800 - 1\,740 = 60`),
    ], "Con la mitad de par, desliza unos 30 rpm.")],
    [5, duda("ap-pe1-f", "¿Por qué el motor tiene que ir a 56 Hz y no a 55?", [
      paso("Vemos que el motor de inducción gira por debajo de su sincronismo.", r`n_1 = n + n_2`),
      paso("Sumamos el deslizamiento a la velocidad del grupo.", r`1\,650 + 30 = 1\,680`),
    ], "Su sincronismo tiene que estar un poco por encima.")],
    [6, duda("ap-pe1-u", "¿Por qué 7,33?", [
      paso("Calculamos la relación nominal del motor.", r`\frac{440}{60}`),
      paso("Multiplicamos por la nueva frecuencia.", r`7{,}33\cdot 56`),
    ], "Salen 410,7 V.")],
    [7, duda("ap-pe1-b", "¿Por qué no cambia nada en el motor?", [
      paso("Leemos que el motor consume la misma activa y reactiva.", r`P_1,\ Q_1\ \text{iguales}`),
      paso("Vemos que eso solo ocurre en el mismo punto: misma tensión, frecuencia y deslizamiento.", r`f = 56\ \text{Hz}`),
    ], "La excitación del alternador solo cambia la reactiva de la carga.")],
    ["resultado", duda("ap-pe1-res", "¿Cuánto toma el motor de la red?", [
      paso("Dividimos la potencia del eje entre el rendimiento.", r`\frac{14{,}2}{0{,}85}`),
      paso("Obtenemos la absorbida.", r`\approx 16{,}7\ \text{kW}`),
    ], "Aquí sí interviene el rendimiento.")],
  ]),

  // ── Propuesto E.3 ─────────────────────────────────────────────────────
  ejercicio(4, "ap-prop-e3", [
    ["enunciado", duda("ap-pe3-placa", "¿Qué quiere decir 400/230 V?", [
      paso("Leemos que en estrella va a 400 V y en triángulo a 230 V.", r`U_Y = \sqrt3\,U_\Delta`),
      paso("Vemos que en las dos conexiones cada devanado recibe 230 V.", r`\frac{400}{\sqrt3} = 230`),
    ], "Con 230 V en estrella, cada devanado recibe solo 133 V.")],
    [1, duda("ap-pe3-i", "¿Por qué la corriente da la velocidad?", [
      paso("Recordamos que en la zona recta la corriente es proporcional a n2.", RECTA),
      paso("Hacemos la proporción con el punto nominal.", r`\frac{40}{87} = \frac{n_2'}{50}`),
    ], "Sale 1 477 rpm.")],
    [2, duda("ap-pe3-ecs", "¿Por qué escribimos dos ecuaciones de par?", [
      paso("Escribimos el par del motor, que depende de la tensión.", r`M = k\,U^2\,n_2`),
      paso("Escribimos el de la carga, que depende de la velocidad.", r`M = k'\,n^2`),
    ], "En cada punto los dos pares coinciden.")],
    [3, duda("ap-pe3-400", "¿Por qué ponemos 400 si el motor está a 230?", [
      paso("Vemos que triángulo a 230 V equivale a estrella a 400 V.", r`230\ \Delta \ \text{equivale a}\ 400\ Y`),
      paso("Comparamos las dos situaciones en estrella: 400 V y 230 V.", r`\left(\frac{230}{400}\right)^2`),
    ], "Así las dos tensiones están en la misma conexión.")],
    [4, duda("ap-pe3-div", "¿Por qué dividimos las ecuaciones?", [
      paso("Dividimos para quitar k y k', que no conocemos.", r`\frac{230^2\,(1\,500 - n')}{400^2\cdot 23} = \frac{n'^2}{1\,477^2}`),
      paso("Resolvemos la ecuación de segundo grado y descartamos la raíz negativa.", r`n' \approx 1\,434{,}4`),
    ], "Con menos tensión, gira más despacio.")],
    ["resultado", duda("ap-pe3-res", "¿Por qué baja poco la velocidad?", [
      paso("Vemos que al bajar la velocidad el par cuadrático también baja.", r`M = k'\,n^2`),
      paso("Comparamos con una carga de par constante, que pediría mucho más deslizamiento.", r`n_2\ \text{mayor}`),
    ], "Por eso así se regulan ventiladores.")],
  ]),

  // ── Propuesto E.5 ─────────────────────────────────────────────────────
  ejercicio(5, "ap-prop-e5", [
    ["enunciado", duda("ap-pe5-carga", "¿Qué es un par cuadrático?", [
      paso("Escribimos el par de la carga.", r`M_r = k\,n^2`),
      paso("Reconocemos bombas y ventiladores.", r`M \sim n^2`),
    ], "Al bajar la velocidad el par cae mucho.")],
    [1, duda("ap-pe5-a", "¿Por qué la corriente da el deslizamiento?", [
      paso("Recordamos la recta de la corriente en su conexión nominal.", r`I = k\,n_2`),
      paso("Hacemos la proporción con 240 A y 60 rpm.", r`\frac{240}{180} = \frac{60}{n_2'}`),
    ], "Sale 1 455 rpm.")],
    [2, duda("ap-pe5-b", "¿Por qué la corriente es raíz de tres veces menor?", [
      paso("Vemos que cada devanado tiene la misma tensión y la misma corriente.", r`I_{fase} = \frac{I_\Delta}{\sqrt3}`),
      paso("Recordamos que en estrella la corriente de línea es la de fase.", r`I_Y = I_{fase}`),
    ], "Salen 103,9 A.")],
    [3, duda("ap-pe5-flujo", "¿Por qué 414 V a 30 Hz mantiene el flujo?", [
      paso("Calculamos la relación nominal en estrella.", r`\frac{690}{50} = 13{,}8`),
      paso("Calculamos la nueva.", r`\frac{414}{30} = 13{,}8`),
    ], "La recta se desplaza paralela hasta 900 rpm.")],
    [4, duda("ap-pe5-ecs", "¿Por qué el motor lleva n2 y la carga n al cuadrado?", [
      paso("Escribimos el par del motor con flujo constante.", PARALELAS),
      paso("Escribimos el de la carga.", r`M = k\,n^2`),
    ], "Igualamos los dos en cada punto.")],
    [5, duda("ap-pe5-n", "¿Cómo se resuelve la ecuación?", [
      paso("Dividimos para quitar las constantes.", r`\frac{n'^2}{1\,455^2} = \frac{900 - n'}{45}`),
      paso("Resolvemos la de segundo grado y tomamos la raíz positiva.", r`n' \approx 883{,}4`),
    ], "Desliza unos 16,6 rpm.")],
    [6, duda("ap-pe5-i", "¿Por qué partimos de 103,9 A?", [
      paso("Tomamos como referencia el punto en estrella, la misma conexión.", r`I = 103{,}9\ \text{A con}\ n_2 = 45`),
      paso("Hacemos la proporción con el nuevo deslizamiento.", r`103{,}9\cdot\frac{16{,}6}{45}`),
    ], "Salen 38,3 A.")],
    ["resultado", duda("ap-pe5-res", "¿Por qué la corriente baja tanto?", [
      paso("Comparamos el par a 883 rpm con el de 1 455 rpm.", r`\left(\frac{883}{1\,455}\right)^2 \approx 0{,}37`),
      paso("Vemos que la corriente sigue al par con flujo constante.", r`I \sim M`),
    ], "Un ventilador a 30 Hz pide poco par.")],
  ]),

  // ── Propuesto E.6 ─────────────────────────────────────────────────────
  ejercicio(6, "ap-prop-e6", [
    ["enunciado", duda("ap-pe6-placa", "¿Qué corriente es de cada conexión?", [
      paso("Leemos 690/400 V y 112/194 A en el mismo orden.", r`690\ \text{V Y: 112 A};\ 400\ \text{V}\ \Delta:\ 194\ \text{A}`),
      paso("Comprobamos que la potencia es la misma.", r`\sqrt3\cdot 690\cdot 112 \approx \sqrt3\cdot 400\cdot 194`),
    ], "Las dos conexiones dan el mismo motor.")],
    [1, duda("ap-pe6-pmi", "¿Por qué sumamos 3 kW?", [
      paso("Recordamos que la útil es la interna menos las rotacionales.", r`P_u = P_{mi} - P_{rot}`),
      paso("Calculamos las pérdidas del rotor con la interna.", PCU2),
    ], "Salen 1,53 kW en cada devanado.")],
    [2, duda("ap-pe6-eta", "¿Por qué sumamos dos veces las pérdidas del cobre?", [
      paso("Sumamos las del estátor y las del rotor, iguales.", r`P_1 = P_u + P_{rot} + P_{cu1} + P_{cu2}`),
      paso("Dividimos la útil entre la absorbida.", r`\eta = \frac{P_u}{P_1}`),
    ], "Sale 94,8 %.")],
    [3, duda("ap-pe6-cos", "¿Por qué usamos 690 V y 112 A?", [
      paso("Tomamos una pareja de la misma conexión, estrella.", r`P_1 = \sqrt3\,U\,I\cos\varphi`),
      paso("Despejamos el coseno.", r`\cos\varphi = \frac{116\,060}{\sqrt3\cdot 690\cdot 112}`),
    ], "Con 400 V y 194 A sale lo mismo.")],
    [4, duda("ap-pe6-mitad", "¿Por qué medio par es medio deslizamiento?", [
      paso("Recordamos la recta en su conexión nominal.", PARALELAS),
      paso("Hacemos la proporción.", r`\frac{M_n}{M_n/2} = \frac{20}{n_2'}`),
    ], "Y la corriente también se reduce a la mitad.")],
    [5, duda("ap-pe6-y", "¿Por qué 400 V en estrella a 29 Hz es flujo nominal?", [
      paso("Calculamos la tensión de cada devanado en estrella.", r`\frac{400}{\sqrt3} \approx 231\ \text{V}`),
      paso("Comparamos con la relación nominal de cada devanado.", r`\frac{231}{29} \approx \frac{400}{50}`),
    ], "La recta se desplaza paralela.")],
    [6, duda("ap-pe6-n", "¿Por qué el deslizamiento sigue siendo 10?", [
      paso("Vemos que el par es el mismo y la pendiente también.", PARALELAS),
      paso("Calculamos el nuevo sincronismo y restamos.", r`\frac{60\cdot 29}{2} - 10`),
    ], "Sale 860 rpm.")],
    [7, duda("ap-pe6-i", "¿Por qué dividimos 97 entre raíz de tres?", [
      paso("Calculamos la corriente por devanado en triángulo.", r`I_{fase} = \frac{97}{\sqrt3}`),
      paso("Vemos que en estrella la de línea es la de devanado.", r`I_Y = I_{fase}`),
    ], "Con el mismo par, cada devanado lleva la misma corriente.")],
    ["resultado", duda("ap-pe6-res", "¿Para qué sirve conectar en estrella aquí?", [
      paso("Vemos que con 400 V en estrella se alcanza el flujo nominal a 29 Hz.", r`\frac{231}{29}`),
      paso("Comparamos la corriente de línea con la de triángulo.", r`56\ \text{frente a}\ 97\ \text{A}`),
    ], "Se gira despacio con flujo nominal y menos corriente en la línea.")],
  ]),

  // ── Propuesto E.7 ─────────────────────────────────────────────────────
  ejercicio(7, "ap-prop-e7", [
    ["enunciado", duda("ap-pe7-motor", "¿En qué cambia un síncrono funcionando como motor?", [
      paso("Vemos que la corriente entra desde la red.", MOTOR),
      paso("Recordamos que E0 va retrasada respecto a la red.", r`\delta < 0`),
    ], "Las fórmulas de P y Q son las mismas, con los signos del motor.")],
    [1, duda("ap-pe7-p1", "¿Por qué dividimos entre el rendimiento?", [
      paso("Vemos que la carga recibe la potencia útil.", r`P_u = 16\ \text{MW}`),
      paso("Calculamos lo que entra.", r`P_1 = \frac{P_u}{\eta}`),
    ], "Salen 16,3 MW.")],
    [2, duda("ap-pe7-delta", "¿Por qué dividimos entre 20?", [
      paso("Pasamos la potencia a por unidad con la base de 20 MVA.", r`p = \frac{16{,}3}{20}`),
      paso("Despejamos el ángulo.", PDELTA),
    ], "Sale 33 grados.")],
    [3, duda("ap-pe7-q", "¿Por qué la reactiva sale positiva?", [
      paso("Comparamos E0 por el coseno con la tensión de la red.", r`1{,}5\cos 33^\circ \approx 1{,}26 > 1`),
      paso("Vemos que está sobreexcitado: da reactiva a la red.", r`Q > 0\ \text{cedida}`),
    ], "Un motor sobreexcitado compensa reactiva.")],
    [4, duda("ap-pe7-i", "¿Por qué la corriente es la aparente?", [
      paso("Calculamos la aparente.", r`S = \sqrt{P^2 + Q^2}`),
      paso("Dividimos entre la tensión de la red, que vale 1.", r`I = S`),
    ], "Con la corriente base, 1,5 kA.")],
    [5, duda("ap-pe7-cos", "¿Por qué es capacitivo?", [
      paso("Vemos que absorbe activa y entrega reactiva.", r`P > 0,\ Q < 0\ \text{absorbida}`),
      paso("Recordamos que una carga que da reactiva es capacitiva.", r`\cos\varphi\ \text{cap.}`),
    ], "La corriente va adelantada respecto a la tensión.")],
    [6, duda("ap-pe7-signo", "¿Por qué el resultado es negativo?", [
      paso("Leemos que piden la reactiva absorbida.", r`Q_{abs} = -Q_{cedida}`),
      paso("Multiplicamos por la base.", r`-0{,}258\cdot 20`),
    ], "Absorber menos 5,17 Mvar es ceder 5,17 Mvar.")],
    ["resultado", duda("ap-pe7-res", "¿Qué pasaría con menos excitación?", [
      paso("Bajamos E0 hasta que su proyección iguale la red.", r`E_0\cos\delta = U`),
      paso("Vemos que la reactiva se anula y luego cambia de signo.", r`Q = 0`),
    ], "Por debajo, el motor consumiría reactiva como uno de inducción.")],
  ]),

  // ── Propuesto E.8 ─────────────────────────────────────────────────────
  ejercicio(8, "ap-prop-e8", [
    ["enunciado", duda("ap-pe8-idea", "¿Cómo mejora un motor el factor de potencia?", [
      paso("Sobreexcitamos el motor síncrono para que dé reactiva.", r`Q_M < 0`),
      paso("Restamos esa reactiva a la que consume la instalación.", r`Q_T = Q_I + Q_M`),
    ], "Mueve su carga y a la vez compensa.")],
    [1, duda("ap-pe8-qt", "¿De dónde sale la reactiva total?", [
      paso("Sumamos la activa de la instalación y la del motor.", r`P_T = 4\,800`),
      paso("Usamos el factor de potencia que queremos.", r`Q_T = P_T\tan\varphi_T`),
    ], "Salen 2 324,7 kvar.")],
    [2, duda("ap-pe8-qm", "¿Por qué la del motor sale negativa?", [
      paso("Calculamos la reactiva de la instalación sola.", r`Q_I = 4\,000\cdot 0{,}75`),
      paso("Restamos: el total es menor que lo que ya consumía.", r`Q_M = 2\,324{,}7 - 3\,000`),
    ], "El motor tiene que dar 675 kvar.")],
    [3, duda("ap-pe8-i", "¿Cómo se pasa a amperios?", [
      paso("Dividimos la aparente entre la base del motor.", r`\frac{1\,046{,}9}{1\,200} \approx 0{,}872`),
      paso("Multiplicamos por la corriente nominal.", r`\frac{1\,200\cdot 10^3}{\sqrt3\cdot 6\,000} \approx 115{,}5\ \text{A}`),
    ], "Salen 100,7 A.")],
    [4, duda("ap-pe8-e0", "¿Por qué restamos la caída?", [
      paso("Escribimos la malla con la corriente entrando en la máquina.", MOTOR),
      paso("Ponemos la corriente adelantada, porque da reactiva.", r`\underline{I} = 0{,}872\angle 40{,}2^\circ`),
    ], "E0 queda retrasada respecto a la red.")],
    [5, duda("ap-pe8-delta", "¿Por qué la potencia se mantiene?", [
      paso("Vemos que la excitación no cambia la carga mecánica.", r`P = 0{,}667`),
      paso("Despejamos el nuevo ángulo con la excitación más baja.", PDELTA),
    ], "Con menos excitación el ángulo de par crece.")],
    [6, duda("ap-pe8-i2", "¿Cómo se despeja la corriente?", [
      paso("Pasamos E0 al otro lado de la ecuación de la malla.", r`\underline{I} = \frac{\underline{U} - \underline{E}_0}{jX_s}`),
      paso("Sustituimos E0 con su ángulo.", r`\frac{1 - 1{,}6\angle{-27{,}3^\circ}}{j\,1{,}1}`),
    ], "Sale 0,77 por unidad.")],
    [7, duda("ap-pe8-qt2", "¿Por qué empeora el factor de potencia?", [
      paso("Calculamos la reactiva que da ahora el motor.", r`Q_M' = -0{,}383\cdot 1\,200 \approx -460`),
      paso("Vemos que compensa menos y la instalación consume más.", r`Q_T' = 3\,000 - 460`),
    ], "Sale 0,884, por debajo del 0,9 que se buscaba.")],
    ["resultado", duda("ap-pe8-res", "¿Por qué baja la corriente del motor?", [
      paso("Separamos la corriente en activa y reactiva.", r`I = \sqrt{I_p^2 + I_q^2}`),
      paso("Vemos que la activa no cambia y la reactiva disminuye.", r`I_q:\ 0{,}563 \to 0{,}383`),
    ], "Menos excitación, menos reactiva y menos corriente.")],
  ]),

  // ── Clase E.4 ─────────────────────────────────────────────────────────
  ejercicio(9, "ap-clase-e4", [
    ["enunciado", duda("ap-e4-pasos", "¿En qué orden se resuelve?", [
      paso("Calculamos primero la reactiva que tiene que dar el motor.", r`Q_M = Q_T - Q_I`),
      paso("Seguimos con su corriente, su excitación y luego el cambio de excitación.", MOTOR),
    ], "Es el mismo camino que en el propuesto E.8.")],
    [1, duda("ap-e4-qi", "¿Por qué la tangente?", [
      paso("Relacionamos la reactiva con la activa en el triángulo de potencias.", r`Q = P\tan\varphi`),
      paso("Calculamos el ángulo a partir del coseno.", r`\varphi = \arccos 0{,}86`),
    ], "Igual para la instalación y para el total.")],
    [2, duda("ap-e4-sm", "¿Por qué la aparente lleva la reactiva del motor?", [
      paso("Usamos la activa y la reactiva del motor solo.", r`S_M = \sqrt{P_M^2 + Q_M^2}`),
      paso("Dividimos entre su potencia nominal.", r`\frac{1\,005{,}3}{1\,250}`),
    ], "Sale 0,804 por unidad.")],
    [3, duda("ap-e4-in", "¿Por qué la corriente nominal es 109,3 A?", [
      paso("Dividimos la potencia nominal entre la tensión de línea.", r`I_n = \frac{S_n}{\sqrt3\,U_n}`),
      paso("Multiplicamos por la corriente en por unidad.", r`0{,}804\cdot 109{,}3`),
    ], "Salen 87,9 A.")],
    [4, duda("ap-e4-e0", "¿Por qué el ángulo de la corriente es positivo?", [
      paso("Vemos que el motor da reactiva: la corriente va adelantada.", r`\varphi = \arccos 0{,}771`),
      paso("Restamos la caída en la síncrona.", MOTOR),
    ], "Sale 1,78 por unidad.")],
    [5, duda("ap-e4-delta", "¿Por qué el ángulo de par baja?", [
      paso("Mantenemos la misma potencia.", r`p = \frac{775}{1\,250} = 0{,}62`),
      paso("Despejamos con la excitación mayor.", PDELTA),
    ], "Más excitación, menos ángulo para la misma potencia.")],
    [6, duda("ap-e4-i2", "¿Por qué crece la corriente?", [
      paso("Despejamos la corriente de la malla.", r`\underline{I} = \frac{\underline{U} - \underline{E}_0}{jX_s}`),
      paso("Vemos que la parte reactiva crece con la excitación.", r`I_q = I\sin\varphi`),
    ], "Sale 100,1 A con 0,677 capacitivo.")],
    [7, duda("ap-e4-qt2", "¿Por qué mejora el factor de potencia de la instalación?", [
      paso("Calculamos la reactiva que da ahora el motor.", r`Q_M' \approx -842`),
      paso("Restamos de la instalación.", r`Q_T' = 2\,373{,}5 - 842`),
    ], "Sale 0,952, algo mejor que 0,94.")],
    ["resultado", duda("ap-e4-res", "¿Interesa subir la excitación?", [
      paso("Comparamos la mejora de la instalación con la corriente extra del motor.", r`0{,}94 \to 0{,}952,\quad 87{,}9 \to 100{,}1\ \text{A}`),
      paso("Vemos que el motor se acerca a su corriente nominal.", r`I_n \approx 109{,}3\ \text{A}`),
    ], "Mejora poco a costa de cargar más el motor.")],
  ]),

  // ── Problemas de repaso; 1 ────────────────────────────────────────────
  ejercicio(3, "rep-1", [
    ["enunciado", duda("rep1-vel", "¿Quién fija la velocidad del grupo?", [
      paso("Conectamos el generador síncrono a la red de 50 Hz.", N1),
      paso("Unimos los ejes.", r`n = 1\,500\ \text{rpm}`),
    ], "La velocidad la fija la red a través del generador.")],
    [1, duda("rep1-mn", "¿Con qué velocidad calculamos el par nominal?", [
      paso("Usamos el punto nominal del motor.", r`n_n = 1\,475\ \text{rpm}`),
      paso("Dividimos la potencia entre la velocidad angular.", r`M_n = \frac{P_n}{\Omega_n}`),
    ], "Salen unos 356 N·m.")],
    [2, duda("rep1-pcu2", "¿Por qué la mecánica interna es la útil?", [
      paso("Despreciamos las pérdidas rotacionales.", r`P_{mi} = P_u`),
      paso("Calculamos las del rotor.", PCU2),
    ], "Salen 0,93 kW.")],
    [3, duda("rep1-in", "¿Para qué calculamos la corriente nominal?", [
      paso("Usamos el punto nominal como referencia de la recta.", PARALELAS),
      paso("Sumamos las pérdidas del rotor a la útil.", r`P_1 = 55 + 0{,}93`),
    ], "Salen unos 96,1 A.")],
    [4, duda("rep1-m", "¿Por qué el par es el 80 % del nominal?", [
      paso("Dividimos la potencia entre la velocidad de 1500 rpm.", r`M = \frac{44\,750}{157{,}1}`),
      paso("Comparamos con el par nominal.", r`\frac{284{,}9}{356}`),
    ], "Sale 0,8.")],
    [5, duda("rep1-i", "¿Por qué la corriente es el 80 % de la nominal?", [
      paso("Mantenemos el flujo: par y corriente van juntos.", r`\frac{I}{I_n} = \frac{M}{M_n}`),
      paso("Multiplicamos por la nominal.", r`0{,}8\cdot 96{,}1`),
    ], "Salen 76,9 A.")],
    [6, duda("rep1-p1", "¿Por qué sumamos n2 entre n?", [
      paso("Escribimos las pérdidas del rotor.", PCU2),
      paso("Sumamos a la útil.", r`P_1 = P_u\left(1 + \frac{n_2}{n}\right)`),
    ], "Salen 45,35 kW.")],
    [7, duda("rep1-u", "¿Por qué el eje sigue a 1500 rpm?", [
      paso("Mantenemos el generador conectado a la red de 50 Hz.", r`n = 1\,500`),
      paso("Calculamos el nuevo sincronismo del motor.", r`n_1 = \frac{60\cdot 50{,}5}{2}`),
    ], "El motor desliza solo 15 rpm.")],
    [8, duda("rep1-p", "¿Por qué el par es el 60 % del nominal?", [
      paso("Comparamos los deslizamientos.", r`\frac{15}{25} = 0{,}6`),
      paso("Usamos que con flujo constante el par va con n2.", PARALELAS),
    ], "Salen 213,6 N·m y 33,9 kW absorbidos.")],
    [9, duda("rep1-cos", "¿Por qué el factor de potencia no cambia?", [
      paso("Vemos que la corriente y la tensión crecen en la misma proporción que la potencia.", r`\frac{I}{I_n} = 0{,}6`),
      paso("Calculamos con la nueva tensión.", r`\cos\varphi = \frac{P_1}{\sqrt3\,U\,I}`),
    ], "Sale el mismo 0,84.")],
    ["resultado", duda("rep1-res", "¿Cómo controla el variador la potencia que va a la red?", [
      paso("Subimos la frecuencia: el sincronismo del motor se aleja del eje.", r`n_2 = n_1 - 1\,500`),
      paso("Recordamos que más deslizamiento es más par.", r`M = k\,n_2`),
    ], "Con la frecuencia del variador se ajusta la potencia entregada.")],
  ]),
];

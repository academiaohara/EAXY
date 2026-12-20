import type { Doubt, DoubtAnchor, DoubtNote, DoubtStep, ExerciseDoubts } from "../doubts";

/**
 * illi university; Máquinas Eléctricas: dudas de alumno de cada ejercicio del cuaderno `me3-ejercicios`, que son los problemas
 * de Motores I de los apuntes de la asignatura (`src/components/lesson/notebook/ejercicios/uni-me/MotoresApuntes.tsx`).
 * Una entrada por ejercicio, con `index` desde 0 en el orden del cuaderno y los pasos contados desde 1. Cómo se escriben:
 * `docs/tutor-dudas.md`.
 */

const r = String.raw;
const COURSE = "Grado en Ingeniería; Máquinas Eléctricas";

function paso(say: string, tex?: string, note?: DoubtNote): DoubtStep {
  return { say, ...(tex ? { tex } : {}), ...(note ? { note } : {}) };
}

function duda(id: string, question: string, steps: DoubtStep[], result: string, resultTex?: string): Doubt {
  return { id: `me3-${id}`, question, steps, result: { say: result, ...(resultTex ? { tex: resultTex } : {}) } };
}

function ejercicio(index: number, slug: string, sections: [DoubtAnchor, Doubt][]): ExerciseDoubts {
  return {
    id: `me3-${slug}`,
    setId: "me3-ejercicios",
    index,
    course: COURSE,
    sections: sections.map(([at, doubt]) => ({ at, doubts: [doubt] })),
  };
}

const PCU2 = r`P_{cu2} = P_{mi}\,\frac{s}{1 - s} = P_{mi}\,\frac{n_2}{n}`;
const RECTA = r`M = k\,U^2\,n_2,\quad I = k'\,U\,n_2`;
const N1 = r`n_1 = \frac{60f}{p}`;

export const DUDAS_UNI_ME3: ExerciseDoubts[] = [
  // ── Clase C.1 ─────────────────────────────────────────────────────────
  ejercicio(0, "ap-clase-c1", [
    ["enunciado", duda("ap-c1-circuito", "¿Qué representa cada elemento del circuito equivalente?", [
      paso("Vemos que R1 y X1 son el devanado del estátor.", r`\underline{Z}_1 = R_1 + jX_1`),
      paso("Recordamos que Xm magnetiza y que el rotor queda reducido al estátor con R2'/s.", r`\frac{R_2'}{s} = R_2' + R_2'\,\frac{1 - s}{s}`),
    ], "La parte R2'(1 − s)/s representa la carga mecánica.")],
    [1, duda("ap-c1-thevenin", "¿Para qué sirve el equivalente de Thévenin?", [
      paso("Vemos que el rotor está detrás de una rama en paralelo.", r`jX_m\ \text{en paralelo con}\ \underline{Z}_1`),
      paso("Juntamos la red, el estátor y Xm en una fuente con una impedancia en serie.", r`U_{th},\ \underline{Z}_{th}`),
    ], "Así la corriente del rotor sale con una sola división.")],
    [2, duda("ap-c1-zth", "¿Por qué Z_th es un paralelo?", [
      paso("Cortocircuitamos la fuente y miramos desde los bornes del rotor.", r`\underline{Z}_1\ \text{en paralelo con}\ jX_m`),
      paso("Calculamos el paralelo de las dos impedancias.", r`\frac{\underline{Z}_1\cdot jX_m}{\underline{Z}_1 + jX_m}`),
    ], "Sale casi igual que Z1, porque Xm es grande.")],
    [3, duda("ap-c1-polos", "¿Por qué dividimos entre 2?", [
      paso("Recordamos que tetrapolar son cuatro polos, dos pares.", N1),
      paso("Calculamos el sincronismo y quitamos el deslizamiento.", r`n_1 = 1\,500,\ n = 1\,500\cdot 0{,}98`),
    ], "En la fórmula va el número de pares de polos.")],
    [4, duda("ap-c1-i2", "¿Por qué R2' va dividida entre s?", [
      paso("Recordamos que en el rotor la tensión y la reactancia dependen de s.", r`\frac{s\,E_1}{\sqrt{R_2'^2 + (s\,X_2')^2}}`),
      paso("Dividimos arriba y abajo entre s.", r`\frac{E_1}{\sqrt{(R_2'/s)^2 + X_2'^2}}`),
    ], "Con 0,02 de deslizamiento, R2'/s vale 12,5 ohmios.")],
    [5, duda("ap-c1-pmi", "¿Por qué la potencia mecánica usa (1 − s)/s?", [
      paso("Separamos R2'/s en la resistencia real y la de carga.", r`\frac{R_2'}{s} = R_2' + R_2'\,\frac{1 - s}{s}`),
      paso("Multiplicamos la de carga por el cuadrado de la corriente y por tres fases.", r`P_{mi} = 3R_2'\,\frac{1 - s}{s}\,I_2'^2`),
    ], "La parte R2' son las pérdidas del cobre del rotor.")],
    [6, duda("ap-c1-par", "¿Por qué dividimos entre la velocidad del rotor?", [
      paso("Recordamos que la potencia mecánica es par por velocidad angular.", r`P_{mi} = M_i\,\Omega`),
      paso("Pasamos 1 470 rpm a radianes por segundo.", r`\Omega = \frac{2\pi\cdot 1\,470}{60}`),
    ], "Con la potencia del entrehierro y el sincronismo sale el mismo par.")],
    [7, duda("ap-c1-e1", "¿Por qué la corriente del rotor va de referencia?", [
      paso("Vemos que con Thévenin conocemos su módulo, no su ángulo.", r`I_2' = 17\ \text{A}`),
      paso("Elegimos su ángulo como cero y calculamos lo demás respecto a ella.", r`\underline{I}_2' = 17\angle 0^\circ`),
    ], "Las corrientes salen igual; solo cambia la referencia de ángulos.")],
    [8, duda("ap-c1-im", "¿Por qué Im va casi noventa grados retrasada?", [
      paso("Dividimos E1 entre una reactancia pura.", r`\frac{213{,}2\angle 4{,}6^\circ}{20\angle 90^\circ}`),
      paso("Restamos los ángulos.", r`4{,}6^\circ - 90^\circ = -85{,}4^\circ`),
    ], "La magnetizante es casi toda reactiva: empeora el factor de potencia.")],
    [9, duda("ap-c1-arranque", "¿Por qué en el arranque s vale 1?", [
      paso("Recordamos que el rotor está parado al arrancar.", r`n = 0`),
      paso("Sustituimos en el deslizamiento.", r`s = \frac{n_1 - 0}{n_1} = 1`),
    ], "Sin la resistencia de carga, solo queda la impedancia de las bobinas.")],
    [10, duda("ap-c1-ma", "¿Por qué ahora dividimos entre Omega1?", [
      paso("Vemos que con el rotor parado la potencia mecánica es cero.", r`P_{mi} = 0,\ \Omega = 0`),
      paso("Usamos la potencia del entrehierro, que es par por velocidad de sincronismo.", r`P_a = M\,\Omega_1 = 3\,\frac{R_2'}{s}\,I_2'^2`),
    ], "Así el par sale aunque el rotor no gire.")],
    [11, duda("ap-c1-im-a", "¿Por qué Im es menor en el arranque?", [
      paso("Comparamos la tensión de la rama magnetizante.", r`E_1: 213{,}2 \to 112\ \text{V}`),
      paso("Vemos que la gran corriente del arranque baja la tensión en el estátor.", r`I_m = \frac{E_1}{X_m}`),
    ], "Con menos tensión, menos corriente magnetizante.")],
    [12, duda("ap-c1-ia", "¿Es normal tanta corriente de arranque?", [
      paso("Comparamos con la de funcionamiento.", r`\frac{114}{20{,}8} \approx 5{,}5`),
      paso("Recordamos que en los motores de jaula suele estar entre 5 y 8 veces la nominal.", r`I_a \approx 5\ \text{a}\ 8\,I_n`),
    ], "Por eso los motores grandes no arrancan en directo.")],
    ["resultado", duda("ap-c1-par-bajo", "¿Por qué el par de arranque es menor que el de funcionamiento?", [
      paso("Comparamos los dos pares.", r`56{,}3 < 69{,}2\ \text{N}\cdot\text{m}`),
      paso("Vemos que en el arranque la corriente es grande pero casi toda reactiva.", r`\cos\varphi_2 = 0{,}24`),
    ], "Mucha corriente, poco par: el rotor parado es muy inductivo.")],
  ]),

  // ── Clase C.2 ─────────────────────────────────────────────────────────
  ejercicio(1, "ap-clase-c2", [
    ["enunciado", duda("ap-c2-entrehierro", "¿Por qué sube la corriente magnetizante?", [
      paso("Recordamos que el entrehierro es la parte del circuito magnético que más reluctancia tiene.", r`R_{mag}\ \text{va con}\ \text{entrehierro}`),
      paso("Con más entrehierro necesitamos más corriente para el mismo flujo.", r`I_m: 38{,}8 \to 52{,}6\ \text{A}`),
    ], "La tensión no cambia, así que el flujo es el mismo.")],
    [1, duda("ap-c2-separar", "¿Por qué Im va en la parte imaginaria?", [
      paso("Tomamos la tensión como referencia.", r`\underline{U} = U\angle 0^\circ`),
      paso("Recordamos que la magnetizante es reactiva pura: va a menos noventa grados.", r`\underline{I}_m = -j\,38{,}8`),
    ], "La corriente del rotor lleva casi toda la parte activa.")],
    [2, duda("ap-c2-i2", "¿Cómo despejamos I2'?", [
      paso("Escribimos la corriente nominal en binómica.", r`82\,(0{,}86 - j\,0{,}51) = 70{,}52 - j\,41{,}82`),
      paso("Le sumamos la magnetizante con el signo cambiado.", r`-j\,41{,}82 + j\,38{,}8 = -j\,3{,}02`),
    ], "El rotor es casi resistivo: su corriente apenas tiene parte reactiva.")],
    [3, duda("ap-c2-mismo-s", "¿Por qué no cambia el deslizamiento?", [
      paso("Vemos que la potencia solo depende de R2', de s y de I2'.", r`P_{mi} = 3R_2'\,\frac{1 - s}{s}\,I_2'^2`),
      paso("Mantenemos la tensión del rotor: I2' depende solo de s.", r`I_2' = \frac{E_1}{\sqrt{(R_2'/s)^2 + X_2'^2}}`),
    ], "Misma potencia, mismo s: el entrehierro solo afecta a la rama magnetizante.")],
    [4, duda("ap-c2-n", "¿Entonces la reparación no afecta a la velocidad?", [
      paso("Recordamos que la velocidad sale del deslizamiento.", r`n = n_1(1 - s)`),
      paso("Vemos que s no cambia.", r`s_d = s_a`),
    ], "Gira igual; lo que empeora es el consumo de reactiva.")],
    [5, duda("ap-c2-suma", "¿Por qué solo cambia la parte imaginaria?", [
      paso("Mantenemos la corriente del rotor.", r`\underline{I}_2' = 70{,}52 - j\,3{,}02`),
      paso("Sumamos la nueva magnetizante, que es reactiva pura.", r`-j\,52{,}6`),
    ], "La parte activa sigue siendo 70,52 A.")],
    [6, duda("ap-c2-cos", "¿Por qué baja el factor de potencia?", [
      paso("Dividimos la parte activa entre el módulo.", r`\cos\varphi = \frac{70{,}52}{90}`),
      paso("Comparamos con el de antes.", r`0{,}785 < 0{,}86`),
    ], "Más reactiva con la misma activa: peor factor de potencia.")],
    ["resultado", duda("ap-c2-practica", "¿Qué consecuencia práctica tiene?", [
      paso("Comparamos la corriente con la nominal.", r`90 > 82\ \text{A}`),
      paso("Vemos que a plena potencia el motor supera su corriente de placa.", r`I_1^* \approx 1{,}1\,I_n`),
    ], "El motor reparado se calienta más: conviene no darle toda su potencia.")],
  ]),

  // ── Clase C.3 ─────────────────────────────────────────────────────────
  ejercicio(2, "ap-clase-c3", [
    ["enunciado", duda("ap-c3-placa", "¿Qué fila de la placa usamos?", [
      paso("Buscamos la fila de 690 V, que es la de la alimentación del enunciado.", r`690\ \text{V Y}`),
      paso("Leemos su corriente y su factor de potencia.", r`203\ \text{A},\ \cos\varphi = 0{,}86`),
    ], "Las otras filas son para otras tensiones y frecuencias.")],
    [1, duda("ap-c3-hipotesis", "¿Por qué la potencia es proporcional al deslizamiento?", [
      paso("Despreciamos el estátor: la tensión del rotor es la de la red.", r`U_1 = E_1`),
      paso("Comprobamos que con deslizamientos pequeños R2'/s es mucho mayor que X2'.", r`I_2' \approx \frac{E_1\,s}{R_2'}\ \text{va con}\ s`),
    ], "Y la potencia, con tensión fija, también.")],
    [2, duda("ap-c3-p1", "¿Por qué dos formas de calcular P1?", [
      paso("Calculamos con el rendimiento de placa.", r`\frac{200}{0{,}96} = 208{,}3`),
      paso("Calculamos con los datos eléctricos.", r`\sqrt3\cdot 690\cdot 203\cdot 0{,}86 = 208{,}6`),
    ], "Coinciden: los datos de la placa son coherentes.")],
    [3, duda("ap-c3-separar", "¿Por qué separamos la corriente nominal?", [
      paso("Recordamos que la corriente es la del rotor más la magnetizante.", r`\underline{I}_1 = \underline{I}_2' + \underline{I}_m`),
      paso("Vemos que la magnetizante no cambia con la carga y la del rotor sí.", r`I_m = \text{cte},\ I_2'\ \text{va con}\ s`),
    ], "Así podemos calcular la corriente con otra carga.")],
    [4, duda("ap-c3-partes", "¿Por qué la parte activa es toda del rotor?", [
      paso("Tomamos el rotor como resistivo.", r`\cos\varphi_2 = 1`),
      paso("Recordamos que la magnetizante es reactiva pura.", r`\underline{I}_m = -j\,I_m`),
    ], "Cada una se lleva una parte de la corriente.")],
    [5, duda("ap-c3-media", "¿Por qué a media carga es la mitad del deslizamiento?", [
      paso("Usamos la hipótesis de potencia proporcional al deslizamiento.", r`P = k\,s`),
      paso("Dividimos la potencia entre dos.", r`P = \frac{P_n}{2} \;\Rightarrow\; s = \frac{s_n}{2}`),
    ], "Y con la tensión fija, la corriente del rotor también se reduce a la mitad.")],
    [6, duda("ap-c3-i1", "¿Por qué la corriente no se reduce a la mitad?", [
      paso("Vemos que solo se reduce la parte activa.", r`\frac{174{,}6}{2} = 87{,}3`),
      paso("Mantenemos la magnetizante entera.", r`\sqrt{87{,}3^2 + 103{,}6^2} \approx 135{,}5`),
    ], "A media carga el motor consume dos tercios de la corriente nominal.")],
    [7, duda("ap-c3-cos", "¿Por qué el factor de potencia baja tanto?", [
      paso("Comparamos la parte activa con la reactiva.", r`87{,}3 < 103{,}6`),
      paso("Calculamos el coseno.", r`\cos 50^\circ \approx 0{,}644`),
    ], "Los motores con poca carga tienen mal factor de potencia.")],
    ["resultado", duda("ap-c3-sobredimensionar", "¿Qué enseña este resultado?", [
      paso("Comparamos el factor de potencia a plena y a media carga.", r`0{,}86 \to 0{,}644`),
      paso("Vemos que la magnetizante pesa más cuanto menos carga hay.", r`I_m = \text{cte}`),
    ], "Por eso no conviene elegir motores mucho más grandes de lo necesario.")],
  ]),

  // ── Propuestos C.1 ────────────────────────────────────────────────────
  ejercicio(3, "ap-prop-c1", [
    ["enunciado", duda("ap-p1-nominal", "¿Qué es la potencia nominal de un motor?", [
      paso("Leemos la placa: 45 kW es la potencia en el eje.", r`P_u = 45\ \text{kW}`),
      paso("Recordamos que en condiciones nominales el motor da justo esa potencia.", r`P_u = P_n`),
    ], "La potencia de placa de un motor es la mecánica útil, no la absorbida.")],
    [1, duda("ap-p1-hipotesis", "¿Por qué las pérdidas del cobre son iguales?", [
      paso("Lo tomamos como hipótesis del enunciado.", r`P_{cu1} = P_{cu2}`),
      paso("Escribimos las pérdidas totales del cobre.", r`P_{cu1} + P_{cu2} = 2P_{cu}`),
    ], "Simplifica el balance de potencias.")],
    [2, duda("ap-p1-n1", "¿Cuántos pares de polos tiene?", [
      paso("Recordamos que hexapolar son seis polos.", r`2p = 6 \;\Rightarrow\; p = 3`),
      paso("Calculamos el sincronismo.", N1),
    ], "1 000 rpm a 50 Hz.")],
    [3, duda("ap-p1-pcu", "¿Cómo despejamos las pérdidas del cobre?", [
      paso("Calculamos la potencia absorbida.", r`P_1 = \frac{45}{0{,}942} \approx 47{,}77\ \text{kW}`),
      paso("Restamos la útil y dividimos entre dos.", r`P_{cu} = \frac{47{,}77 - 45}{2}`),
    ], "Unos 1,385 kW en cada devanado.")],
    [4, duda("ap-p1-s", "¿De dónde sale s/(1 − s)?", [
      paso("Recordamos que la potencia del entrehierro se reparte en cobre del rotor y mecánica.", r`P_{cu2} = s\,P_a,\quad P_{mi} = (1 - s)\,P_a`),
      paso("Dividimos una entre otra.", r`\frac{P_{cu2}}{P_{mi}} = \frac{s}{1 - s}`),
    ], "Sale s ≈ 0,03.")],
    [5, duda("ap-p1-n", "¿Cómo pasamos del deslizamiento a la velocidad?", [
      paso("Usamos la definición del deslizamiento.", r`s = \frac{n_1 - n}{n_1}`),
      paso("Despejamos n.", r`n = n_1(1 - s)`),
    ], "970 rpm.")],
    ["resultado", duda("ap-p1-tipico", "¿Es un deslizamiento normal?", [
      paso("Comparamos con los motores de jaula de esta potencia.", r`s \approx 2\ \text{a}\ 4\,\%`),
      paso("Vemos que un rendimiento alto va con poco deslizamiento.", r`P_{cu2} = s\,P_a`),
    ], "Sí: los motores grandes trabajan muy cerca del sincronismo.")],
  ]),

  // ── Clase C.4 ─────────────────────────────────────────────────────────
  ejercicio(4, "ap-clase-c4", [
    ["enunciado", duda("ap-c4-idea", "¿Qué significa que no se sature?", [
      paso("Recordamos que el flujo depende del cociente entre tensión y frecuencia.", r`\Phi\ \text{va con}\ \frac{U}{f}`),
      paso("Si bajamos la frecuencia sin bajar la tensión, el flujo sube y el hierro se satura.", r`f\ \text{baja},\ U = \text{cte} \;\Rightarrow\; \Phi\ \text{sube}`),
    ], "Hay que bajar la tensión con la frecuencia.")],
    [1, duda("ap-c4-polos", "¿Cómo sabemos que tiene cuatro polos?", [
      paso("Buscamos el sincronismo más cercano por encima de 1 710 rpm a 60 Hz.", r`\frac{60\cdot 60}{2} = 1\,800`),
      paso("Comprobamos que con un par de polos daría 3 600 rpm, demasiado lejos.", r`\frac{60\cdot 60}{1} = 3\,600`),
    ], "Dos pares de polos.")],
    [2, duda("ap-c4-pcu2", "¿Por qué s/(1 − s) es n2/n?", [
      paso("Escribimos el deslizamiento con velocidades.", r`s = \frac{n_2}{n_1},\quad 1 - s = \frac{n}{n_1}`),
      paso("Dividimos.", r`\frac{s}{1 - s} = \frac{n_2}{n}`),
    ], "Es lo mismo escrito con las velocidades.")],
    [3, duda("ap-c4-p1", "¿Por qué no hay pérdidas en el estátor?", [
      paso("Leemos que se desprecia la impedancia estatórica.", r`\underline{Z}_1 = 0`),
      paso("Deducimos que sin resistencia en el estátor no hay pérdidas del cobre en él.", r`P_{cu1} = 0`),
    ], "Las de hierro van dentro de las rotacionales.")],
    [4, duda("ap-c4-cos", "¿Por qué usamos los valores de línea?", [
      paso("Recordamos la potencia trifásica.", r`P_1 = \sqrt3\,U_L\,I_L\cos\varphi`),
      paso("Usamos los 220 V y 16,75 A de la placa, que son de línea.", r`\cos\varphi = \frac{5\,684{,}2}{\sqrt3\cdot 220\cdot 16{,}75}`),
    ], "Sale 0,89.")],
    [5, duda("ap-c4-u", "¿Por qué la tensión baja con la frecuencia?", [
      paso("Recordamos que la tensión inducida es proporcional al flujo y a la frecuencia.", r`E = 4{,}44\,f\,N\,\Phi`),
      paso("Mantenemos el flujo y despejamos.", r`U^* = U\,\frac{f^*}{f}`),
    ], "183,3 V a 50 Hz.")],
    [6, duda("ap-c4-i2", "¿Por qué la corriente del rotor solo depende de n2?", [
      paso("Escribimos la reactancia y la tensión en función de la pulsación.", r`X_2' = \omega_1 L_2,\quad U_1\ \text{va con}\ \omega_1`),
      paso("Dividimos arriba y abajo entre la pulsación: queda R2' por n1/n2, que va con n2.", r`\frac{R_2'}{s} = R_2'\,\frac{n_1}{n_2}`),
    ], "Misma corriente nominal, misma velocidad relativa.")],
    [7, duda("ap-c4-n", "¿Por qué no se mantiene la velocidad?", [
      paso("Calculamos el nuevo sincronismo.", r`n_1^* = 1\,500\ \text{rpm}`),
      paso("Restamos la misma velocidad relativa.", r`n^* = 1\,500 - 90`),
    ], "La velocidad baja casi en proporción a la frecuencia.")],
    [8, duda("ap-c4-par", "¿Por qué el par es el mismo?", [
      paso("Escribimos el par con la potencia del entrehierro.", r`M = \frac{3}{\Omega_1}\,R_2'\,\frac{n_1}{n_2}\,I_2'^2`),
      paso("Vemos que Omega1 y n1 se compensan: queda I2' y n2.", r`\Omega_1\ \text{va con}\ n_1`),
    ], "Con el mismo flujo, el motor da el mismo par.")],
    [9, duda("ap-c4-eta", "¿Por qué baja el rendimiento?", [
      paso("Vemos que la potencia útil baja con la velocidad.", r`P_u^* \approx 4{,}05\ \text{kW}`),
      paso("Mantenemos las pérdidas rotacionales en 400 W.", r`P_{rot} = 400\ \text{W}`),
    ], "Pesan más las pérdidas fijas sobre una potencia menor.")],
    [10, duda("ap-c4-cos2", "¿Por qué el factor de potencia no cambia?", [
      paso("Bajamos la potencia y la tensión en la misma proporción.", r`\frac{4\,734{,}2}{5\,684{,}2} \approx \frac{183{,}3}{220}`),
      paso("Mantenemos la corriente.", r`I = 16{,}75\ \text{A}`),
    ], "Sale el mismo 0,89.")],
    ["resultado", duda("ap-c4-resumen", "¿Qué cambia al pasar a 50 Hz?", [
      paso("Comparamos la potencia con la frecuencia.", r`\frac{4{,}05}{5} \approx \frac{50}{60}`),
      paso("Comprobamos que el par y la corriente se mantienen.", r`M^* = M,\ I^* = I`),
    ], "Mismo par, menos velocidad: menos potencia.")],
  ]),

  // ── Propuestos C.2 ────────────────────────────────────────────────────
  ejercicio(6, "ap-prop-c2", [
    ["enunciado", duda("ap-p2-tensiones", "¿Qué significa 400/230 V?", [
      paso("Leemos que la bobina está hecha para 230 V.", r`U_{bobina} = 230\ \text{V}`),
      paso("Recordamos que en estrella a 400 V cada bobina tiene 400 entre raíz de tres.", r`\frac{400}{\sqrt3} = 230`),
    ], "400 V en estrella o 230 V en triángulo.")],
    [1, duda("ap-p2-polos", "¿Por qué 1 500 rpm de sincronismo?", [
      paso("Buscamos el sincronismo más cercano por encima de 1 440 rpm.", r`\frac{60\cdot 50}{2} = 1\,500`),
      paso("Calculamos la velocidad relativa.", r`n_2 = 60\ \text{rpm}`),
    ], "Dos pares de polos.")],
    [2, duda("ap-p2-pcu", "¿Por qué dividimos entre n y no entre n1?", [
      paso("Escribimos la relación entre las pérdidas del rotor y la potencia mecánica.", PCU2),
      paso("Comprobamos que dividir entre n1 sería multiplicar por s, que vale para la del entrehierro.", r`P_{cu2} = s\,P_a`),
    ], "Con la mecánica interna, n2/n; con la del entrehierro, n2/n1.")],
    [3, duda("ap-p2-eta", "¿Por qué sumamos dos veces las pérdidas?", [
      paso("Usamos la hipótesis: estátor y rotor pierden lo mismo.", r`P_{cu1} = P_{cu2}`),
      paso("Escribimos la absorbida.", r`P_1 = P_u + 2P_{cu}`),
    ], "Sin pérdidas rotacionales, son las únicas.")],
    [4, duda("ap-p2-i", "¿Por qué usamos 400 V para la corriente?", [
      paso("Vemos que está en estrella a 400 V de línea.", r`U_L = 400\ \text{V}`),
      paso("Despejamos de la potencia trifásica.", r`I = \frac{P_1}{\sqrt3\,U_L\cos\varphi}`),
    ], "Unos 81 A.")],
    [5, duda("ap-p2-bobina", "¿Por qué comparamos la tensión de cada bobina?", [
      paso("Recordamos que el motor solo nota la tensión de sus bobinas.", r`U_{bobina}`),
      paso("Comparamos las dos conexiones.", r`230\ \text{V} \to 200\ \text{V}`),
    ], "Triángulo a 200 V es como estrella a 346 V.")],
    [6, duda("ap-p2-u2", "¿Por qué el par va con el cuadrado de la tensión?", [
      paso("Recordamos que el flujo es proporcional a la tensión y la corriente del rotor también.", r`\Phi\ \text{va con}\ U,\ I_2\ \text{va con}\ U\,s`),
      paso("Multiplicamos: el par es flujo por corriente.", RECTA),
    ], "Con par constante, menos tensión pide más deslizamiento.")],
    [7, duda("ap-p2-pu", "¿Por qué la potencia baja tan poco?", [
      paso("Mantenemos el par constante.", r`M = \text{cte}`),
      paso("Vemos que la velocidad apenas baja.", r`\frac{1\,420{,}6}{1\,440} \approx 0{,}987`),
    ], "Cae un 1,3 %.")],
    [8, duda("ap-p2-s", "¿Por qué ahora usamos s/(1 − s) con la útil?", [
      paso("Recordamos que sin pérdidas rotacionales la útil es la mecánica interna.", r`P_u = P_{mi}`),
      paso("Aplicamos la relación con el nuevo deslizamiento.", PCU2),
    ], "Las pérdidas del rotor casi se duplican.")],
    [9, duda("ap-p2-eta2", "¿Por qué empeora el rendimiento?", [
      paso("Comparamos las pérdidas del cobre.", r`1{,}875 \to 2{,}48\ \text{kW}`),
      paso("Vemos que la útil apenas cambia.", r`45 \to 44{,}4\ \text{kW}`),
    ], "Con menos tensión el motor desliza más y pierde más en el rotor.")],
    ["resultado", duda("ap-p2-leccion", "¿Qué enseña el problema?", [
      paso("Comparamos los dos rendimientos.", r`92{,}3\,\% \to 89{,}95\,\%`),
      paso("Recordamos que bajar la tensión con par constante sube el deslizamiento.", r`n_2: 60 \to 79{,}35\ \text{rpm}`),
    ], "Alimentar un motor por debajo de su tensión lo hace trabajar peor.")],
  ]),

  // ── Propuestos C.3 ────────────────────────────────────────────────────
  ejercicio(7, "ap-prop-c3", [
    ["enunciado", duda("ap-p3-placa", "¿Cómo leemos 400/230 V y 50/87 A?", [
      paso("Emparejamos cada tensión con su corriente.", r`400\ \text{V Y}: 50\ \text{A};\quad 230\ \text{V}\ \Delta: 87\ \text{A}`),
      paso("Comprobamos que la corriente de triángulo es raíz de tres veces la de estrella.", r`50\sqrt3 \approx 87`),
    ], "Es la misma corriente por bobina.")],
    [1, duda("ap-p3-n2", "¿Qué es n2?", [
      paso("Definimos la velocidad relativa del campo respecto al rotor.", r`n_2 = n_1 - n`),
      paso("Calculamos la nominal.", r`n_{2n} = 50\ \text{rpm}`),
    ], "Es el deslizamiento en rpm.")],
    [2, duda("ap-p3-recta", "¿Por qué la corriente es proporcional a n2?", [
      paso("Recordamos que con deslizamientos pequeños el rotor es casi resistivo.", r`I_2' \approx \frac{E_1\,s}{R_2'}`),
      paso("Despreciamos la magnetizante frente a la del rotor.", r`I \approx I_2'\ \text{va con}\ n_2`),
    ], "Es la misma aproximación que la característica recta.")],
    [3, duda("ap-p3-nominal", "¿Por qué la corriente nominal es 87 A?", [
      paso("Vemos que la conexión es triángulo a 230 V.", r`230\ \text{V}\ \Delta`),
      paso("Leemos en la placa la corriente de esa conexión.", r`I_n = 87\ \text{A}`),
    ], "Es la tensión nominal: la recta es la nominal.")],
    [4, duda("ap-p3-regla", "¿Por qué podemos hacer una regla de tres?", [
      paso("Usamos que la corriente es proporcional a n2 sobre la misma recta.", r`I = k'\,n_2`),
      paso("Dividimos los dos puntos.", r`\frac{I'}{I_n} = \frac{n_2'}{n_{2n}}`),
    ], "Sale n2' ≈ 23 rpm.")],
    [5, duda("ap-p3-carga", "¿Por qué no usamos el par cuadrático?", [
      paso("Vemos que la corriente ya nos da el punto sobre la recta.", r`I' = 40\ \text{A}`),
      paso("Recordamos que el par de la carga serviría si no supiéramos la corriente.", r`M = k\,n^2`),
    ], "El dato de 40 A sustituye a la ecuación de la carga.")],
    ["resultado", duda("ap-p3-poca-carga", "¿Por qué gira tan cerca del sincronismo?", [
      paso("Comparamos la corriente con la nominal.", r`\frac{40}{87} \approx 0{,}46`),
      paso("Vemos que con menos de la mitad de corriente, el deslizamiento es menos de la mitad.", r`23 < 50\ \text{rpm}`),
    ], "La carga es pequeña: el motor casi no desliza.")],
  ]),

  // ── Propuestos C.4 ────────────────────────────────────────────────────
  ejercicio(8, "ap-prop-c4", [
    ["enunciado", duda("ap-p4-idea", "¿Qué pasa al bajar la tensión?", [
      paso("Recordamos que la recta del motor se inclina con el cuadrado de la tensión.", RECTA),
      paso("Mantenemos el par de la carga.", r`M = \text{cte}`),
    ], "El nuevo punto está a más deslizamiento.")],
    [1, duda("ap-p4-pmi", "¿Por qué la mecánica interna es la útil?", [
      paso("Leemos que se desprecian las pérdidas rotacionales.", r`P_{rot} = 0`),
      paso("Escribimos el balance.", r`P_{mi} = P_u + P_{rot}`),
    ], "4 kW.")],
    [2, duda("ap-p4-par", "¿Por qué el par del motor es el de la carga?", [
      paso("Recordamos que en régimen permanente los pares se igualan.", r`M_{motor} = M_{carga}`),
      paso("Calculamos el par con la potencia y la velocidad.", r`M = \frac{4\,000}{153{,}9}`),
    ], "Unos 26 N·m.")],
    [3, duda("ap-p4-igualar", "¿Por qué igualamos U² n2 en los dos casos?", [
      paso("Escribimos el par en los dos puntos.", r`M = k\,400^2\cdot 30 = k\,300^2\cdot n_2'`),
      paso("Simplificamos k.", r`400^2\cdot 30 = 300^2\cdot n_2'`),
    ], "Con par constante, U² n2 se mantiene.")],
    [4, duda("ap-p4-n", "¿Por qué n2 crece tanto?", [
      paso("Calculamos el cociente de tensiones al cuadrado.", r`\left(\frac{400}{300}\right)^2 \approx 1{,}78`),
      paso("Multiplicamos la velocidad relativa.", r`30\cdot 1{,}78 \approx 53{,}3\ \text{rpm}`),
    ], "Una caída del 25 % de tensión casi duplica el deslizamiento.")],
    ["resultado", duda("ap-p4-velocidad", "¿Por qué la velocidad casi no cambia?", [
      paso("Comparamos las velocidades.", r`1\,470 \to 1\,447\ \text{rpm}`),
      paso("Vemos que el deslizamiento sigue siendo pequeño frente al sincronismo.", r`\frac{53}{1\,500} \approx 3{,}6\,\%`),
    ], "Regular la velocidad con la tensión da poco margen.")],
  ]),

  // ── Propuestos C.5 ────────────────────────────────────────────────────
  ejercicio(9, "ap-prop-c5", [
    ["enunciado", duda("ap-p5-placa", "¿Qué significa 690/400 V?", [
      paso("Leemos que la bobina está hecha para 400 V.", r`U_{bobina} = 400\ \text{V}`),
      paso("Recordamos las dos conexiones posibles.", r`690\ \text{V Y} = 400\ \text{V}\ \Delta\ \text{(por bobina)}`),
    ], "Las dos dan 400 V a cada bobina.")],
    [1, duda("ap-p5-n2", "¿Por qué 60 rpm?", [
      paso("Calculamos el sincronismo con dos pares de polos.", r`n_1 = 1\,500`),
      paso("Restamos la velocidad nominal.", r`1\,500 - 1\,440`),
    ], "Es la velocidad relativa nominal.")],
    [2, duda("ap-p5-regla", "¿Por qué usamos la corriente y no el par?", [
      paso("Vemos que la corriente proporcional a n2 da el punto directamente.", r`I = k'\,n_2`),
      paso("Comprobamos que con el par cuadrático harían falta más datos.", r`M_r = k\,n^2`),
    ], "La corriente es el dato que fija el punto.")],
    [3, duda("ap-p5-n", "¿Por qué la velocidad sube?", [
      paso("Comparamos la corriente con la nominal.", r`180 < 240\ \text{A}`),
      paso("Vemos que menos corriente es menos deslizamiento.", r`n_2: 60 \to 45`),
    ], "El motor va menos cargado: gira más rápido.")],
    [4, duda("ap-p5-mismo", "¿Por qué es el mismo punto de funcionamiento?", [
      paso("Calculamos la tensión de bobina en estrella a 690 V.", r`\frac{690}{\sqrt3} = 400`),
      paso("Vemos que coincide con la de triángulo a 400 V.", r`U_{bobina} = 400\ \text{V}`),
    ], "Mismo flujo, misma recta, misma carga.")],
    [5, duda("ap-p5-linea", "¿Por qué dividimos entre raíz de tres?", [
      paso("Recordamos que en triángulo la de línea es raíz de tres veces la de bobina.", r`I_{bobina} = \frac{180}{\sqrt3}`),
      paso("Vemos que en estrella la de línea es la de bobina.", r`I_L = I_{bobina}`),
    ], "Unos 103,9 A.")],
    ["resultado", duda("ap-p5-potencia", "¿Consume la misma potencia en las dos conexiones?", [
      paso("Calculamos la aparente en triángulo.", r`\sqrt3\cdot 400\cdot 180 \approx 124{,}7\ \text{kVA}`),
      paso("Calculamos la aparente en estrella.", r`\sqrt3\cdot 690\cdot 103{,}9 \approx 124{,}2\ \text{kVA}`),
    ], "Sí: el motor funciona exactamente igual.")],
  ]),

  // ── Propuestos C.6 ────────────────────────────────────────────────────
  ejercicio(10, "ap-prop-c6", [
    ["enunciado", duda("ap-p6-placa", "¿Cómo leemos 690/400 V y 112/194 A?", [
      paso("Emparejamos cada tensión con su corriente.", r`690\ \text{V Y}: 112\ \text{A};\quad 400\ \text{V}\ \Delta: 194\ \text{A}`),
      paso("Comprobamos que la corriente por bobina es la misma.", r`\frac{194}{\sqrt3} \approx 112`),
    ], "Son dos formas de conectar el mismo motor.")],
    [1, duda("ap-p6-pmi", "¿Por qué sumamos las rotacionales a la útil?", [
      paso("Escribimos el balance en el eje.", r`P_{mi} = P_u + P_{rot}`),
      paso("Sumamos.", r`110 + 3 = 113\ \text{kW}`),
    ], "La potencia mecánica interna es lo que entrega el rotor antes de rozamientos.")],
    [2, duda("ap-p6-pcu", "¿Por qué n2/n?", [
      paso("Escribimos la relación con el deslizamiento.", PCU2),
      paso("Sustituimos.", r`113\cdot\frac{20}{1\,480}`),
    ], "Unos 1,53 kW.")],
    [3, duda("ap-p6-p1", "¿Qué pérdidas sumamos?", [
      paso("Sumamos las rotacionales.", r`3\ \text{kW}`),
      paso("Sumamos las del cobre del estátor y del rotor.", r`2\cdot 1{,}53\ \text{kW}`),
    ], "La absorbida es unos 116,06 kW.")],
    [4, duda("ap-p6-cos", "¿Da igual usar estrella o triángulo?", [
      paso("Calculamos con triángulo.", r`\frac{116{,}06}{\sqrt3\cdot 0{,}4\cdot 194} \approx 0{,}863`),
      paso("Calculamos con estrella.", r`\frac{116{,}06}{\sqrt3\cdot 0{,}69\cdot 112} \approx 0{,}867`),
    ], "Casi igual: la diferencia viene del redondeo de la placa.")],
    [5, duda("ap-p6-mitad", "¿Por qué la mitad de par es la mitad de n2?", [
      paso("Usamos la característica recta con la tensión nominal.", r`M = k\,n_2`),
      paso("Dividimos el par entre dos.", r`n_2' = \frac{20}{2} = 10`),
    ], "1 490 rpm.")],
    [6, duda("ap-p6-i", "¿Por qué la corriente es la mitad?", [
      paso("Usamos que la corriente también es proporcional a n2.", r`I = k'\,n_2`),
      paso("Tomamos la nominal en triángulo a 400 V.", r`\frac{194}{2} = 97\ \text{A}`),
    ], "Es una aproximación: desprecia la corriente magnetizante.")],
    ["resultado", duda("ap-p6-aprox", "¿Es exacta la corriente de 97 A?", [
      paso("Recordamos que la magnetizante no baja con la carga.", r`I_m = \text{cte}`),
      paso("Vemos que la corriente real a media carga es algo mayor.", r`I' > \frac{I_n}{2}`),
    ], "Es una aproximación válida para estimar.")],
  ]),

  // ── Propuestos C.7 ────────────────────────────────────────────────────
  ejercicio(11, "ap-prop-c7", [
    ["enunciado", duda("ap-p7-datos", "¿Qué datos nominales tenemos?", [
      paso("Leemos la potencia útil, el rendimiento y el factor de potencia.", r`45\ \text{kW},\ \eta = 94{,}2\,\%,\ \cos\varphi = 0{,}86`),
      paso("Calculamos el sincronismo de un motor hexapolar.", r`n_1 = 1\,000\ \text{rpm}`),
    ], "Con eso salen corriente y velocidad.")],
    [1, duda("ap-p7-hip", "¿Por qué la útil es la mecánica interna?", [
      paso("Leemos que las rotacionales son despreciables.", r`P_{rot} = 0`),
      paso("Escribimos el balance en el eje.", r`P_{mi} = P_u + P_{rot}`),
    ], "45 kW.")],
    [2, duda("ap-p7-i", "¿Por qué usamos la potencia absorbida?", [
      paso("Recordamos que la corriente se calcula con la potencia eléctrica, no con la del eje.", r`P_1 = \sqrt3\,U\,I\cos\varphi`),
      paso("Calculamos la absorbida con el rendimiento.", r`P_1 = \frac{45}{0{,}942}`),
    ], "Unos 80 A.")],
    [3, duda("ap-p7-pcu", "¿Por qué la absorbida es 45 más 2 Pcu?", [
      paso("Sumamos todas las pérdidas a la útil.", r`P_1 = P_u + P_{rot} + P_{cu1} + P_{cu2}`),
      paso("Usamos las hipótesis.", r`P_{rot} = 0,\ P_{cu1} = P_{cu2}`),
    ], "Sale 1,385 kW en cada devanado.")],
    [4, duda("ap-p7-n", "¿Cómo despejamos n?", [
      paso("Escribimos n2 como 1 000 menos n.", r`1{,}385\,n = 45\,(1\,000 - n)`),
      paso("Agrupamos.", r`n = \frac{45\,000}{46{,}385}`),
    ], "970 rpm.")],
    [5, duda("ap-p7-n2", "¿Por qué comparamos velocidades relativas?", [
      paso("Recordamos que en la recta todo es proporcional a n2.", RECTA),
      paso("Calculamos el cociente.", r`\frac{15}{30} = \frac{1}{2}`),
    ], "Mitad de par y mitad de corriente.")],
    [6, duda("ap-p7-prop", "¿Por qué también la corriente es la mitad?", [
      paso("Usamos que la tensión y la frecuencia no cambian: la recta es la misma.", r`I = k'\,n_2`),
      paso("Aplicamos el cociente a la nominal.", r`80\cdot\frac{1}{2} = 40\ \text{A}`),
    ], "Es la aproximación de despreciar la magnetizante.")],
    [7, duda("ap-p7-pu", "¿Por qué no es justo la mitad de la potencia?", [
      paso("Recordamos que la potencia es par por velocidad.", r`P = M\,\Omega`),
      paso("Vemos que el par es la mitad, pero la velocidad sube un poco.", r`\frac{985}{970} \approx 1{,}015`),
    ], "Sale 22,85 kW, algo más de la mitad.")],
    [8, duda("ap-p7-pcu2", "¿Por qué tan pocas pérdidas en el rotor?", [
      paso("Calculamos el deslizamiento.", r`s' = \frac{15}{1\,000} = 0{,}015`),
      paso("Recordamos que las pérdidas van con el deslizamiento.", r`P_{cu2} = P_{mi}\,\frac{s}{1 - s}`),
    ], "Con la mitad de deslizamiento y la mitad de potencia, una cuarta parte.")],
    [9, duda("ap-p7-cos", "¿Por qué el factor de potencia apenas cambia?", [
      paso("Calculamos la potencia absorbida.", r`P_1 \approx 23{,}54\ \text{kW}`),
      paso("Calculamos el factor de potencia con la nueva corriente.", r`\cos\varphi = \frac{23\,540}{\sqrt3\cdot 400\cdot 40}`),
    ], "Al suponer la corriente proporcional a la carga, el factor de potencia casi no cambia.")],
    ["resultado", duda("ap-p7-real", "¿Bajaría más en un motor real?", [
      paso("Recordamos que la magnetizante no baja con la carga.", r`I_m = \text{cte}`),
      paso("Vemos que la corriente real sería mayor que 40 A.", r`I' > 40\ \text{A}`),
    ], "Sí: el factor de potencia real a media carga es peor.")],
  ]),

  // ── Clase C.5 ─────────────────────────────────────────────────────────
  ejercicio(14, "ap-clase-c5", [
    ["enunciado", duda("ap-c5-hoja", "¿Qué datos da la hoja de características?", [
      paso("Leemos los cocientes de arranque.", r`\frac{I_a}{I_n} = 7{,}7,\quad \frac{M_a}{M_n} = 2{,}7`),
      paso("Leemos el par nominal.", r`M_n = 14{,}5\ \text{N}\cdot\text{m}`),
    ], "Son para el motor a su tensión nominal.")],
    [1, duda("ap-c5-mn", "¿Por qué comprobamos el par nominal?", [
      paso("Calculamos el par con la potencia y la velocidad.", r`M_n = \frac{2\,200}{2\pi\cdot 1\,450/60}`),
      paso("Comparamos con la hoja.", r`14{,}5\ \text{N}\cdot\text{m}`),
    ], "Coincide: los datos son del mismo motor.")],
    [2, duda("ap-c5-y690", "¿Por qué usamos 2,75 A?", [
      paso("Leemos la corriente de la fila de 690 V en estrella.", r`I_n = 2{,}75\ \text{A}`),
      paso("Multiplicamos por el cociente de arranque.", r`7{,}7\cdot 2{,}75`),
    ], "21,2 A.")],
    [3, duda("ap-c5-d400", "¿Por qué el par es el mismo en triángulo a 400 V?", [
      paso("Calculamos la tensión de bobina en las dos conexiones.", r`\frac{690}{\sqrt3} = 400`),
      paso("Vemos que es la misma: el motor no nota la diferencia.", r`U_{bobina} = 400\ \text{V}`),
    ], "Cambia la corriente de línea, no la de bobina.")],
    [4, duda("ap-c5-y400", "¿Qué tensión tiene la bobina en estrella a 400 V?", [
      paso("Dividimos la de línea entre raíz de tres.", r`\frac{400}{\sqrt3} \approx 230\ \text{V}`),
      paso("Comparamos con la nominal de bobina.", r`\frac{230}{400} = \frac{1}{\sqrt3}`),
    ], "La bobina recibe menos tensión de la que necesita.")],
    [5, duda("ap-c5-tercio", "¿Por qué un tercio y no uno entre raíz de tres?", [
      paso("Calculamos el par, que va con el cuadrado de la tensión.", r`\left(\frac{1}{\sqrt3}\right)^2 = \frac{1}{3}`),
      paso("Calculamos la de línea: la de bobina baja raíz de tres y en estrella ya no se multiplica por raíz de tres.", r`\frac{1}{\sqrt3}\cdot\frac{1}{\sqrt3} = \frac{1}{3}`),
    ], "Por eso el arranque estrella–triángulo divide entre tres par y corriente.")],
    ["resultado", duda("ap-c5-arranque", "¿Para qué sirve el arranque en estrella?", [
      paso("Comparamos la corriente de arranque en triángulo y en estrella a 400 V.", r`36{,}2 \to 12{,}1\ \text{A}`),
      paso("Vemos que el par también baja a un tercio.", r`39{,}1 \to 13\ \text{N}\cdot\text{m}`),
    ], "Arranca con menos corriente, si la carga lo permite con un tercio del par.")],
  ]),

  // ── Problemas de repaso; 1 ────────────────────────────────────────────
  ejercicio(5, "rep-1", [
    ["enunciado", duda("rep1-n2", "¿Cuánto desliza en el punto nominal?", [
      paso("Sacamos el sincronismo de un motor de cuatro polos a 50 Hz.", N1),
      paso("Restamos la velocidad nominal.", r`n_2 = 1\,500 - 1\,480 = 20\ \text{rpm}`),
    ], "Desliza 20 rpm.")],
    [1, duda("rep1-p1", "¿Por qué dividimos entre el rendimiento?", [
      paso("Recordamos la definición de rendimiento.", r`\eta = \frac{P_u}{P_1}`),
      paso("Despejamos la absorbida.", r`P_1 = \frac{75}{0{,}9496}`),
    ], "Salen 78,98 kW.")],
    [2, duda("rep1-pmi", "¿De dónde sale el factor de la mecánica interna?", [
      paso("Escribimos las pérdidas del rotor con la mecánica interna.", PCU2),
      paso("Sumamos las del estátor, que son iguales.", r`P_1 = P_{mi} + 2\,P_{cu2}`),
    ], "Sale una mecánica interna de 76,9 kW.")],
    [3, duda("rep1-prot", "¿Por qué la diferencia son las rotacionales?", [
      paso("Seguimos el balance del motor.", r`P_{mi} = P_u + P_{rot}`),
      paso("Restamos la útil.", r`76{,}9 - 75`),
    ], "Quedan unos 1,9 kW.")],
    [4, duda("rep1-in", "¿Por qué calculamos la corriente nominal?", [
      paso("Usamos el punto nominal como referencia de la recta.", RECTA),
      paso("Dividimos la absorbida entre tensión y factor de potencia.", r`I_n = \frac{P_1}{\sqrt3\,U\cos\varphi}`),
    ], "Salen unos 131 A.")],
    [5, duda("rep1-i", "¿Por qué la corriente baja a la mitad?", [
      paso("Calculamos el nuevo deslizamiento.", r`n_2' = 1\,500 - 1\,490 = 10`),
      paso("Hacemos la proporción con el nominal.", r`\frac{I'}{I_n} = \frac{10}{20}`),
    ], "Salen 65,5 A.")],
    ["resultado", duda("rep1-res", "¿Vale la proporción para cualquier carga?", [
      paso("Recordamos que la recta solo vale con deslizamientos pequeños.", r`s < 0{,}05`),
      paso("Comprobamos que estamos cerca del sincronismo.", r`s = \frac{10}{1\,500}`),
    ], "Aquí sí vale: el motor está casi en vacío.")],
  ]),

  // ── Problemas de repaso; 2 ────────────────────────────────────────────
  ejercicio(12, "rep-2", [
    ["enunciado", duda("rep2-grupo", "¿Cómo se relacionan las dos máquinas?", [
      paso("Unimos los ejes: giran a la misma velocidad.", r`n_M = n_G`),
      paso("Despreciamos pérdidas: el motor da al eje lo que entrega el generador.", r`P_u = P_G`),
    ], "La velocidad la marca el motor y la potencia, el generador.")],
    [1, duda("rep2-n2", "¿Por qué la corriente da el deslizamiento?", [
      paso("Usamos la recta de la corriente.", RECTA),
      paso("Hacemos la proporción con el punto nominal.", r`\frac{n_2}{75} = \frac{72}{108}`),
    ], "Desliza 50 rpm y gira a 1 450 rpm.")],
    [2, duda("rep2-m", "¿Por qué el par baja en la misma proporción?", [
      paso("Mantenemos la tensión y la frecuencia de la red.", r`M = k\,n_2`),
      paso("Calculamos el par nominal con la potencia y la velocidad.", r`M_n = \frac{P_n}{\Omega_n}`),
    ], "Queda un par de 268 N·m.")],
    [3, duda("rep2-pu", "¿Por qué usamos 1450 rpm en la potencia?", [
      paso("Multiplicamos el par por la velocidad a la que gira ahora.", r`P_u = M\,\Omega`),
      paso("Pasamos las rpm a radianes por segundo.", r`\Omega = \frac{2\pi n}{60}`),
    ], "Salen 40,7 kW.")],
    [4, duda("rep2-p1", "¿Por qué dividimos entre 1 menos s?", [
      paso("Recordamos que solo hay pérdidas en el rotor.", r`P_1 = P_a = P_{mi} + P_{cu2}`),
      paso("Escribimos la mecánica interna con el deslizamiento.", r`P_{mi} = (1 - s)\,P_a`),
    ], "Salen 42,1 kW absorbidos.")],
    [5, duda("rep2-cos", "¿Por qué sale un factor de potencia tan concreto?", [
      paso("Usamos la potencia y la corriente que toma de la red.", r`\cos\varphi = \frac{P_1}{\sqrt3\,U\,I}`),
      paso("Ponemos la tensión de la red.", r`U = 400\ \text{V}`),
    ], "Sale 0,844 inductivo.")],
    [6, duda("rep2-i", "¿Por qué la potencia es 0,8 por unidad?", [
      paso("Tomamos los 60 kW del motor a su velocidad nominal.", r`P_G = 60\ \text{kW}`),
      paso("Dividimos entre la base del generador.", r`p = \frac{60}{75}`),
    ], "Con 1,025 de tensión salen 0,976 por unidad de corriente.")],
    [7, duda("rep2-f", "¿Por qué baja la reactancia?", [
      paso("Calculamos la frecuencia con la velocidad del eje.", r`f = \frac{p\,n}{60}`),
      paso("Recordamos que la reactancia es proporcional a la frecuencia.", r`X = 2\pi f L`),
    ], "Queda en 0,95 por unidad.")],
    [8, duda("rep2-e0", "¿Por qué el resultado no coincide con los apuntes?", [
      paso("Sumamos la caída en la síncrona a la tensión de bornes.", r`\underline{E}_0 = \underline{U}_b + jX_s'\,\underline{I}`),
      paso("Pasamos a voltios por fase.", r`1{,}746\cdot\frac{400}{\sqrt3}`),
    ], "Salen unos 403 V; los apuntes copian mal el módulo.")],
    ["resultado", duda("rep2-res", "¿Por qué no pedimos la frecuencia de 50 Hz?", [
      paso("Vemos que el generador gira por debajo de su sincronismo.", r`1\,425 < 1\,500`),
      paso("Calculamos la frecuencia que genera.", r`f = 50\cdot\frac{1\,425}{1\,500}`),
    ], "Alimenta su carga aislada a 47,5 Hz.")],
  ]),

  // ── Problemas de repaso; 3 ────────────────────────────────────────────
  ejercicio(13, "rep-3", [
    ["enunciado", duda("rep3-cuad", "¿Qué significa par resistente cuadrático?", [
      paso("Escribimos el par de la carga.", r`M_r = k\,n^2`),
      paso("Vemos que si la velocidad baja, el par baja mucho más.", r`\frac{M'}{M} = \left(\frac{n'}{n}\right)^2`),
    ], "Es el par típico de bombas y ventiladores.")],
    [1, duda("rep3-pcu2", "¿Por qué dividimos entre 1440 y no entre 1500?", [
      paso("Escribimos las pérdidas del rotor con la mecánica interna.", PCU2),
      paso("Ponemos la velocidad del rotor.", r`n = 1\,440\ \text{rpm}`),
    ], "Salen 2,71 kW.")],
    [2, duda("rep3-pcu1", "¿Por qué la diferencia son las del estátor?", [
      paso("Seguimos el balance sin pérdidas rotacionales.", r`P_1 = P_{cu1} + P_{cu2} + P_u`),
      paso("Restamos la útil y las del rotor.", r`70{,}42 - 65 - 2{,}71`),
    ], "Salen 2,71 kW.")],
    [3, duda("rep3-cos", "¿Con qué corriente calculamos el factor de potencia?", [
      paso("Usamos la corriente nominal de la placa.", r`I_n = 114\ \text{A}`),
      paso("Dividimos la absorbida.", r`\cos\varphi = \frac{P_1}{\sqrt3\,U\,I}`),
    ], "Sale 0,89.")],
    [4, duda("rep3-n2", "¿Por qué no usamos la carga para la velocidad?", [
      paso("Tenemos ya la corriente, que fija el deslizamiento.", RECTA),
      paso("Hacemos la proporción.", r`n_2' = 60\cdot\frac{76}{114}`),
    ], "Gira a 1 460 rpm.")],
    [5, duda("rep3-p", "¿Por qué el par es dos tercios del nominal?", [
      paso("Usamos que el par también va con el deslizamiento.", r`\frac{M'}{M_n} = \frac{40}{60}`),
      paso("Multiplicamos por la nueva velocidad.", r`P' = M'\,\Omega'`),
    ], "Desarrolla 43,9 kW.")],
    [6, duda("rep3-u", "¿Por qué la tensión baja a 320 V?", [
      paso("Mantenemos el flujo: tensión y frecuencia en proporción.", r`\frac{U}{f} = \frac{400}{50}`),
      paso("Calculamos el nuevo sincronismo.", N1),
    ], "La recta se desplaza paralela hasta 1 200 rpm.")],
    [7, duda("rep3-n", "¿De dónde sale la ecuación de la velocidad?", [
      paso("Igualamos el par del motor y el de la carga en el punto de b.", r`k\cdot 40 = k'\cdot 1\,460^2`),
      paso("Hacemos lo mismo en el punto nuevo y dividimos.", r`k\,(1\,200 - n'') = k'\,n''^2`),
    ], "Sale una ecuación de segundo grado con 1 174 rpm.")],
    [8, duda("rep3-i", "¿Por qué la corriente sigue al deslizamiento?", [
      paso("Mantenemos el flujo: la recta de la corriente no cambia de pendiente.", r`I = k'\,n_2`),
      paso("Hacemos la proporción con el punto de b.", r`I'' = 76\cdot\frac{25{,}9}{40}`),
    ], "Salen unos 49,2 A.")],
    [9, duda("rep3-p2", "¿Por qué la potencia cae casi a la mitad?", [
      paso("Calculamos el par con el cuadrado de la velocidad.", r`M'' = 287{,}4\cdot\left(\frac{1\,174}{1\,460}\right)^2`),
      paso("Multiplicamos por la velocidad.", r`P'' = M''\,\Omega''`),
    ], "Salen 22,85 kW: la potencia va con el cubo de la velocidad.")],
    ["resultado", duda("rep3-res", "¿Por qué interesa el variador con esta carga?", [
      paso("Comparamos la potencia a las dos frecuencias.", r`\frac{22{,}85}{43{,}9} \approx 0{,}52`),
      paso("Comparamos las velocidades.", r`\frac{1\,174}{1\,460} \approx 0{,}80`),
    ], "Bajando un 20 % la velocidad, la potencia baja casi a la mitad.")],
  ]),
];

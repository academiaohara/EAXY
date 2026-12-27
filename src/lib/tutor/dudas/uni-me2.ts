import type { Doubt, DoubtAnchor, DoubtNote, DoubtStep, ExerciseDoubts } from "../doubts";

/**
 * illi university; Máquinas Eléctricas: dudas de alumno de cada ejercicio del cuaderno `me2-ejercicios`, que son los problemas
 * de Generadores I de los apuntes de la asignatura (`src/components/lesson/notebook/ejercicios/uni-me/GeneradoresApuntes.tsx`).
 * Una entrada por ejercicio, con `index` desde 0 en el orden del cuaderno. Cómo se escriben: `docs/tutor-dudas.md`.
 */

const r = String.raw;
const COURSE = "Grado en Ingeniería; Máquinas Eléctricas";

function paso(say: string, tex?: string, note?: DoubtNote): DoubtStep {
  return { say, ...(tex ? { tex } : {}), ...(note ? { note } : {}) };
}

function duda(id: string, question: string, steps: DoubtStep[], result: string, resultTex?: string): Doubt {
  return { id: `me2-${id}`, question, steps, result: { say: result, ...(resultTex ? { tex: resultTex } : {}) } };
}

function ejercicio(index: number, slug: string, sections: [DoubtAnchor, Doubt][]): ExerciseDoubts {
  return {
    id: `me2-${slug}`,
    setId: "me2-ejercicios",
    index,
    course: COURSE,
    sections: sections.map(([at, doubt]) => ({ at, doubts: [doubt] })),
  };
}

const PSIN = r`P = \frac{E_0\,U}{X}\sin\delta`;
const QCOS = r`Q = \frac{E_0\,U\cos\delta - U^2}{X}`;
const FASOR = r`\underline{E}_0 = \underline{U} + jX\,\underline{I}`;

export const DUDAS_UNI_ME2: ExerciseDoubts[] = [
  // ── Propuestos B.2 ────────────────────────────────────────────────────
  ejercicio(0, "ap-prop-b2", [
    ["enunciado", duda("ap-p2-ohmios", "¿Por qué aquí no usamos por unidad?", [
      paso("Vemos que la reactancia viene en ohmios por fase y la corriente en amperios.", r`X_s = 3\ \Omega,\quad I = 1\,000\ \text{A}`),
      paso("Trabajamos con el circuito de una fase, en voltios y amperios.", FASOR),
    ], "Con los datos en ohmios es más directo calcular por fase.")],
    [1, duda("ap-p2-fase", "¿Por qué dividimos la potencia entre tres?", [
      paso("Recordamos que las tres fases reparten la potencia por igual.", r`P = 3\,U\,I\cos\varphi`),
      paso("Despejamos la tensión de una fase.", r`U = \frac{6\cdot 10^6}{1\,000} = 6\ \text{kV}`),
    ], "La tensión de la red es de 6 kV por fase, unos 10,4 kV de línea.")],
    [2, duda("ap-p2-noventa", "¿Por qué la caída va en la parte imaginaria?", [
      paso("Recordamos que en una reactancia la tensión adelanta noventa grados a la corriente.", r`jX_s\,\underline{I}`),
      paso("Ponemos la corriente sobre el eje real: la caída queda en el eje imaginario.", r`j\,3\cdot 1\,000 = j\,3\,000\ \text{V}`),
    ], "Por eso E0 tiene parte real 6 000 y parte imaginaria 3 000.")],
    [3, duda("ap-p2-delta", "¿Por qué el ángulo de E0 es el ángulo de potencia?", [
      paso("Tomamos la tensión de la red como referencia, con ángulo cero.", r`\underline{U} = 6\,000\angle 0^\circ`),
      paso("Medimos el ángulo de E0 respecto a ella: es el ángulo de carga.", r`\delta = \arctan\frac{3\,000}{6\,000}`),
    ], "δ es el ángulo entre E0 y la tensión de la red.")],
    [4, duda("ap-p2-cte", "¿Por qué no cambia E0 sen δ?", [
      paso("Escribimos la potencia con E0 y el ángulo.", r`P = 3\,\frac{E_0\,U}{X_s}\sin\delta`),
      paso("Dejamos fijos P, U y X_s: también queda fijo el producto.", r`E_0\sin\delta = X_s\,I\cos\varphi = 3\,000`),
    ], "La turbina fija la altura de la punta de E0.")],
    [5, duda("ap-p2-en-fase", "¿Qué significa que E0 y la corriente estén en fase?", [
      paso("Vemos que los dos fasores tienen el mismo ángulo.", r`\delta = \varphi`),
      paso("Separamos la ecuación de fasores en parte real e imaginaria.", r`E_0\cos\varphi = U - X_s\,I\sin\varphi`),
    ], "Para que E0 y la corriente vayan juntos, la corriente tiene que adelantar a U.")],
    [6, duda("ap-p2-tangente", "¿Cómo sale la ecuación de la tangente?", [
      paso("Sustituimos E0 de la segunda ecuación en la primera.", r`E_0 = \frac{3\,000}{\sin\varphi}`),
      paso("Usamos I sen φ = 1 000 tg φ y dividimos.", r`\frac{3\,000}{\tan\varphi} = 6\,000 - 3\,000\tan\varphi`),
    ], "Queda (tg φ − 1)² = 0: tg φ = 1 y φ = 45°.")],
    [7, duda("ap-p2-i", "¿Por qué la corriente sube a 1 414 A?", [
      paso("Mantenemos la parte activa de la corriente en 1 000 A.", r`I\cos\varphi = 1\,000`),
      paso("Sumamos ahora una parte reactiva igual de grande.", r`I = \sqrt{1\,000^2 + 1\,000^2} \approx 1\,414\ \text{A}`),
    ], "La parte reactiva añade corriente sin añadir potencia.")],
    [8, duda("ap-p2-consumida", "¿Por qué es consumida y no generada?", [
      paso("Recordamos que la corriente va adelantada respecto a la tensión.", r`\varphi = 45^\circ\ \text{adelantada}`),
      paso("Vemos que con corriente adelantada el generador absorbe reactiva.", r`Q = -18\ \text{Mvar}`),
    ], "Está subexcitado: la red le da la reactiva.")],
    ["resultado", duda("ap-p2-comparar", "¿Qué ha pasado con la excitación?", [
      paso("Calculamos E0 en el apartado b.", r`E_0 = \frac{3\,000}{\sin 45^\circ} \approx 4\,243\ \text{V}`),
      paso("Comparamos con el apartado a.", r`4\,243 < 6\,708\ \text{V}`),
    ], "Se ha bajado la excitación: por eso la máquina pasa a absorber reactiva.")],
  ]),

  // ── Clase B.3 ─────────────────────────────────────────────────────────
  ejercicio(1, "ap-clase-b3", [
    ["enunciado", duda("ap-c3-tres", "¿Qué cambia en cada apartado?", [
      paso("Vemos que en a la excitación es fija y buscamos la reactiva.", r`E_0 = 4\,500\ \text{V}`),
      paso("En b y c fijamos la reactiva y buscamos la excitación.", r`Q = -0{,}78\ \text{Mvar};\quad Q = 0{,}78\ \text{Mvar}`),
    ], "La turbina fija P y la excitación fija Q.")],
    [1, duda("ap-c3-linea", "¿Por qué la tensión en vacío dada es de línea?", [
      paso("Vemos que 4 500·√3 es una tensión de línea, como los 6 600 V.", r`E_{0,L} = 4\,500\sqrt3\ \text{V}`),
      paso("Dividimos entre raíz de tres para tener la de fase.", r`E_0 = 4\,500\ \text{V}`),
    ], "El enunciado lo da así para que la de fase salga redonda.")],
    [2, duda("ap-c3-delta", "¿Por qué aparece un 3 en la fórmula de la potencia?", [
      paso("Escribimos la potencia de una fase con valores de fase.", PSIN),
      paso("Multiplicamos por tres para tener la de la máquina.", r`P = 3\,\frac{E_0\,U}{X_s}\sin\delta`),
    ], "Con valores de fase hay que multiplicar por tres.")],
    [3, duda("ap-c3-q", "¿Por qué la reactiva sale positiva?", [
      paso("Comparamos E0 cos δ con la tensión de la red.", r`4\,500\cos 18{,}71^\circ \approx 4\,262 > 3\,810{,}5`),
      paso("Vemos que la diferencia es positiva: el generador cede reactiva.", QCOS),
    ], "Está sobreexcitado.")],
    [4, duda("ap-c3-s", "¿Por qué usamos la tensión de línea para la corriente?", [
      paso("Recordamos la potencia trifásica con valores de línea.", r`S = \sqrt3\,U_L\,I`),
      paso("Despejamos la corriente.", r`I = \frac{2\,618{,}9\cdot 10^3}{\sqrt3\cdot 6\,600} \approx 229{,}1\ \text{A}`),
    ], "En estrella la corriente de línea es la de fase.")],
    [5, duda("ap-c3-adelanto", "¿Por qué ponemos la corriente adelantada?", [
      paso("Vemos que la máquina absorbe reactiva.", r`Q < 0`),
      paso("Usamos el criterio de generador: absorber reactiva es corriente adelantada.", r`\underline{I} = 229{,}1\angle 17{,}3^\circ`),
    ], "Adelantada absorbe; retrasada cede.")],
    [6, duda("ap-c3-e0b", "¿Por qué E0 sale menor que en el apartado a?", [
      paso("Comparamos las dos excitaciones de fase.", r`3\,657 < 4\,500\ \text{V}`),
      paso("Recordamos que menos excitación da menos reactiva cedida.", QCOS),
    ], "Para pasar de ceder a absorber hay que bajar la excitación.")],
    [7, duda("ap-c3-signos", "¿Por qué P es negativa como motor?", [
      paso("Mantenemos el criterio de generador: potencia positiva es la que sale.", r`P > 0\ \text{sale}`),
      paso("Como motor la potencia entra, así que la escribimos negativa.", r`P = -2\,500\ \text{kW}`),
    ], "La reactiva cedida sigue siendo positiva.")],
    [8, duda("ap-c3-seno", "¿Por qué despejamos E0 sen δ y no δ directamente?", [
      paso("Vemos que no conocemos ni E0 ni δ.", r`E_0,\ \delta`),
      paso("Despejamos de cada ecuación una parte de E0.", r`E_0\sin\delta = \frac{P\,X_s}{3\,U}`),
    ], "Con dos ecuaciones sacamos las dos partes del fasor.")],
    [9, duda("ap-c3-coseno", "¿Cómo despejamos E0 cos δ?", [
      paso("Multiplicamos la ecuación de la reactiva por X_s/3.", r`\frac{Q\,X_s}{3} = E_0\,U\cos\delta - U^2`),
      paso("Sumamos U² y dividimos entre U.", r`E_0\cos\delta = \frac{Q\,X_s/3 + U^2}{U}`),
    ], "Es la parte de E0 en la dirección de U.")],
    [10, duda("ap-c3-igual", "¿Por qué sale la misma excitación que en a?", [
      paso("Comparamos los dos casos: misma potencia y misma reactiva cedida, con la activa cambiada de signo.", r`P = \pm 2\,500\ \text{kW},\quad Q = 780\ \text{kvar}`),
      paso("Vemos que el fasor E0 es el simétrico respecto al eje de U.", r`\delta = \pm 18{,}71^\circ`),
    ], "Como motor, la misma excitación da el ángulo negativo.")],
    ["resultado", duda("ap-c3-motor", "¿Cómo se sabe si la máquina hace de motor o de generador?", [
      paso("Miramos el signo del ángulo de carga.", r`\delta > 0:\ \text{generador};\quad \delta < 0:\ \text{motor}`),
      paso("Recordamos que la excitación decide la reactiva en los dos casos.", QCOS),
    ], "El ángulo dice quién mueve a quién; la excitación, quién da la reactiva.")],
  ]),

  // ── Propuestos B.3 ────────────────────────────────────────────────────
  ejercicio(2, "ap-prop-b3", [
    ["enunciado", duda("ap-p3-pu", "¿Por qué conviene trabajar por unidad?", [
      paso("Vemos que la reactancia viene en por unidad.", r`X_s = 1{,}5\ \text{pu}`),
      paso("Pasamos las potencias con la base de 400 MVA.", r`P = 0{,}6,\quad Q = 0{,}45`),
    ], "Con todo por unidad la tensión de la red vale 1.")],
    [1, duda("ap-p3-base", "¿Por qué dividimos entre 400?", [
      paso("Tomamos la potencia del generador como base.", r`S_b = 400\ \text{MVA}`),
      paso("Dividimos cada potencia entre la base.", r`P = \frac{240}{400} = 0{,}6`),
    ], "Por unidad es dividir entre la base.")],
    [2, duda("ap-p3-i", "¿Por qué la corriente es igual a la aparente?", [
      paso("Recordamos que la tensión de la red es 1 por unidad.", r`S = U\,I = 1\cdot I`),
      paso("Calculamos la corriente nominal para pasar a amperios.", r`I_n = \frac{400\cdot 10^6}{\sqrt3\cdot 20\cdot 10^3} \approx 11\,547\ \text{A}`),
    ], "0,75 pu son unos 8,66 kA.")],
    [3, duda("ap-p3-ind", "¿Por qué es inductivo?", [
      paso("Vemos que la máquina cede reactiva.", r`Q = 0{,}45 > 0`),
      paso("Recordamos que ceder reactiva es ir con la corriente retrasada.", r`\cos\varphi = 0{,}8\ \text{ind.}`),
    ], "Cede reactiva: está sobreexcitado.")],
    [4, duda("ap-p3-e0", "¿Por qué el ángulo de la corriente es −36,9°?", [
      paso("Calculamos el ángulo del factor de potencia.", r`\varphi = \arccos 0{,}8 \approx 36{,}9^\circ`),
      paso("Lo ponemos negativo porque la corriente va retrasada.", r`\underline{I} = 0{,}75\angle{-36{,}9^\circ}`),
    ], "Retrasada cede reactiva.")],
    [5, duda("ap-p3-delta", "¿Por qué crece tanto el ángulo?", [
      paso("Mantenemos E0 sen δ constante.", r`1{,}9\sin 28{,}2^\circ = 0{,}95\sin\delta'`),
      paso("Vemos que con la mitad de E0 el seno tiene que doblarse.", r`\sin\delta' \approx 0{,}947`),
    ], "δ pasa de 28° a 71°: se acerca al límite de 90°.")],
    [6, duda("ap-p3-q", "¿Por qué ahora absorbe reactiva?", [
      paso("Comparamos E0 cos δ con la tensión de la red.", r`0{,}95\cos 71{,}2^\circ \approx 0{,}31 < 1`),
      paso("Vemos que la diferencia es negativa.", QCOS),
    ], "Con poca excitación la red le da la reactiva.")],
    [7, duda("ap-p3-cap", "¿Por qué el factor de potencia pasa a capacitivo?", [
      paso("Vemos que la reactiva sale negativa.", r`Q \approx -0{,}46`),
      paso("Recordamos que con corriente adelantada el factor de potencia es capacitivo.", r`\cos\varphi \approx 0{,}792\ \text{cap.}`),
    ], "Absorber reactiva es ser capacitivo visto desde la red.")],
    [8, duda("ap-p3-90", "¿Por qué el límite está en 90 grados?", [
      paso("Miramos la curva de potencia: el máximo está en sen δ = 1.", r`P_{\max} = \frac{E_0\,U}{X_s}`),
      paso("Vemos que si la turbina pide más que ese máximo, la máquina pierde el sincronismo.", r`P = P_{\max} \;\Rightarrow\; E_0 = \frac{P\,X_s}{U}`),
    ], "Por debajo de 0,9 pu de excitación no puede entregar 0,6 pu.")],
    [9, duda("ap-p3-fase", "¿Por qué 10,4 kV y no 18 kV?", [
      paso("Multiplicamos por la tensión base de línea.", r`0{,}9\cdot 20 = 18\ \text{kV}`),
      paso("Dividimos entre raíz de tres para tener la de fase.", r`\frac{18}{\sqrt3} \approx 10{,}4\ \text{kV}`),
    ], "Los apuntes dan el valor de fase.")],
    ["resultado", duda("ap-p3-margen", "¿Es buena idea bajar tanto la excitación?", [
      paso("Comparamos el ángulo con el límite.", r`\delta' \approx 71^\circ\ \text{frente a}\ 90^\circ`),
      paso("Vemos que queda poco margen ante un aumento de potencia.", r`E_0' = 0{,}95 > 0{,}9`),
    ], "Funciona, pero cerca del límite de estabilidad.")],
  ]),

  // ── Propuestos B.4 ────────────────────────────────────────────────────
  ejercicio(3, "ap-prop-b4", [
    ["enunciado", duda("ap-p4-idea", "¿Qué dato nos falta para saber si cede o absorbe?", [
      paso("Vemos que conocemos el tamaño de la reactiva, no su signo.", r`|Q| = 0{,}45`),
      paso("Usamos lo que pasa al subir la excitación.", r`E_0\ \text{sube} \;\Rightarrow\; Q\ \text{sube}`),
    ], "La pista es que al subir E0 la reactiva baja de tamaño.")],
    [1, duda("ap-p4-q", "¿Por qué sacamos Q del triángulo de potencias?", [
      paso("Conocemos la aparente por la corriente y la activa por la turbina.", r`S = 0{,}75,\quad P = 0{,}6`),
      paso("Aplicamos Pitágoras.", r`|Q| = \sqrt{0{,}75^2 - 0{,}6^2} = 0{,}45`),
    ], "El signo lo decidimos después.")],
    [2, duda("ap-p4-p", "¿Por qué la activa no cambia?", [
      paso("Leemos el enunciado: no se varía la potencia de la turbina.", r`P' = P = 0{,}6`),
      paso("Pasamos la nueva reactiva a por unidad.", r`|Q'| = \frac{132}{400} = 0{,}33`),
    ], "Solo cambia la excitación.")],
    [3, duda("ap-p4-signo", "¿Por qué partía absorbiendo?", [
      paso("Recordamos que más excitación siempre da más reactiva cedida.", QCOS),
      paso("Comprobamos que si partiera cediendo 0,45, al subir E0 cedería más, nunca 0,33.", r`Q_1 = -0{,}45 \to Q_2 = \pm 0{,}33`),
    ], "Absorbía: al subir E0 absorbe menos o pasa a ceder.")],
    [4, duda("ap-p4-e0", "¿Por qué la corriente va a +36,9°?", [
      paso("Vemos que al principio absorbe reactiva.", r`Q_1 < 0`),
      paso("Ponemos la corriente adelantada.", r`\underline{I} = 0{,}75\angle 36{,}9^\circ`),
    ], "Con corriente adelantada, E0 sale pequeña: 0,854.")],
    [5, duda("ap-p4-i2", "¿Por qué sirve el mismo ángulo para los dos casos?", [
      paso("Vemos que los dos casos tienen la misma P y el mismo tamaño de Q.", r`P = 0{,}6,\quad |Q| = 0{,}33`),
      paso("Cambiamos solo el signo del ángulo.", r`\varphi' = \pm 28{,}8^\circ`),
    ], "Capacitivo con +28,8° e inductivo con −28,8°.")],
    [6, duda("ap-p4-cap", "¿Por qué sube tan poco en el caso capacitivo?", [
      paso("Vemos que sigue absorbiendo, aunque menos.", r`Q_2 = -0{,}33`),
      paso("Calculamos E0 con la corriente adelantada.", r`E_0' \approx 0{,}94`),
    ], "Absorber un poco menos pide poca excitación extra.")],
    [7, duda("ap-p4-ind", "¿Por qué sube tanto en el caso inductivo?", [
      paso("Vemos que pasa de absorber a ceder reactiva.", r`Q: -0{,}45 \to +0{,}33`),
      paso("Calculamos E0 con la corriente retrasada.", r`E_0'' \approx 1{,}571`),
    ], "Cruzar de absorber a ceder exige casi el doble de excitación.")],
    ["resultado", duda("ap-p4-resumen", "¿Qué relación hay entre los dos resultados?", [
      paso("Comparamos las tres excitaciones.", r`0{,}854 < 0{,}94 < 1{,}571`),
      paso("Recordamos que la reactiva cedida crece con la excitación.", QCOS),
    ], "Cuanto más reactiva cede, más excitación necesita.")],
  ]),

  // ── Propuestos B.5 ────────────────────────────────────────────────────
  ejercicio(4, "ap-prop-b5", [
    ["enunciado", duda("ap-p5-par", "¿Qué significa mantener el par en el eje?", [
      paso("Recordamos que la velocidad es la de sincronismo, fija.", r`P = M\,\Omega`),
      paso("Dejamos fijos el par y la velocidad: la potencia no cambia.", r`P = \text{cte}`),
    ], "Par constante es potencia activa constante.")],
    [1, duda("ap-p5-in", "¿Por qué calculamos la corriente nominal?", [
      paso("La usamos como base de corrientes.", r`I_n = \frac{12\cdot 10^6}{\sqrt3\cdot 20\cdot 10^3} \approx 346{,}4\ \text{A}`),
      paso("Dividimos cada corriente entre ella.", r`I = \frac{240}{346{,}4} \approx 0{,}693`),
    ], "Así trabajamos en por unidad.")],
    [2, duda("ap-p5-p", "¿Por qué la potencia es igual a la corriente?", [
      paso("Usamos U = 1 y factor de potencia 1.", r`P = 1\cdot 0{,}693\cdot 1`),
      paso("Pasamos a megavatios con la base.", r`0{,}693\cdot 12 \approx 8{,}3\ \text{MW}`),
    ], "Con todo unitario, P = I.")],
    [3, duda("ap-p5-cos", "¿Por qué baja el factor de potencia?", [
      paso("Mantenemos la potencia con más corriente.", r`0{,}693 = 0{,}866\cos\varphi'`),
      paso("Dividimos.", r`\cos\varphi' = 0{,}8`),
    ], "La corriente extra es reactiva.")],
    [4, duda("ap-p5-signo", "¿Por qué ponemos el signo menos a Q?", [
      paso("Recordamos que se ha disminuido la excitación.", r`E_0\ \text{baja}`),
      paso("Vemos que con menos excitación que la de factor de potencia 1 absorbe reactiva.", r`Q \approx -0{,}52`),
    ], "Se cede −6,2 Mvar, es decir, se absorben 6,2 Mvar.")],
    [5, duda("ap-p5-i", "¿Por qué la corriente coincide con la potencia?", [
      paso("Bajamos la potencia un 20 %.", r`P'' = 0{,}8\cdot 0{,}693 \approx 0{,}554`),
      paso("Usamos factor de potencia 1 y U = 1: I = P.", r`I'' = 0{,}554\cdot 346{,}4 \approx 192\ \text{A}`),
    ], "192 A.")],
    [6, duda("ap-p5-e0", "¿Por qué la caída va a noventa grados?", [
      paso("Vemos que la corriente está en fase con U.", r`\underline{I} = 0{,}554\angle 0^\circ`),
      paso("Dibujamos la caída en la reactancia en el eje imaginario.", r`1 + j\,0{,}665`),
    ], "E0 sale 1,2 pu con 33,6°.")],
    ["resultado", duda("ap-p5-fase", "¿Por qué 13,87 kV y no 24 kV?", [
      paso("Multiplicamos por la tensión base.", r`1{,}2\cdot 20 = 24\ \text{kV}`),
      paso("Dividimos entre raíz de tres para tener la de fase.", r`\frac{24}{\sqrt3} \approx 13{,}87\ \text{kV}`),
    ], "Los apuntes dan el valor de fase.")],
  ]),

  // ── Clase B.1 ─────────────────────────────────────────────────────────
  ejercicio(5, "ap-clase-b1", [
    ["enunciado", duda("ap-c1-bornes", "¿Qué son los bornes del alternador?", [
      paso("Dibujamos el circuito: E0, la reactancia síncrona, los bornes y la línea.", r`E_0 \to X_s \to U_b \to X_L \to U`),
      paso("Vemos que los bornes están entre la máquina y la línea.", r`\underline{U}_b = \underline{U} + jX_L\,\underline{I}`),
    ], "Es donde se medirían la tensión y la reactiva de la máquina.")],
    [1, duda("ap-c1-e01", "¿Por qué E0 vale 1?", [
      paso("Leemos el enunciado: la excitación daría la tensión nominal en vacío.", r`E_0 = U_n`),
      paso("Pasamos a por unidad: la tensión nominal es 1.", r`E_0 = 1\ \text{pu}`),
    ], "Excitación de vacío nominal: E0 = 1.")],
    [2, duda("ap-c1-xt", "¿Por qué usamos la reactancia total?", [
      paso("Vemos que entre E0 y la red están las dos reactancias en serie.", r`X_T = X_s + X_L = 2`),
      paso("Aplicamos la fórmula de la potencia entre E0 y la red.", PSIN),
    ], "Para la potencia cuenta todo lo que hay entre E0 y U.")],
    [3, duda("ap-c1-q", "¿Por qué la reactiva sale negativa?", [
      paso("Comparamos E0 cos δ con U.", r`1\cdot\cos 60^\circ = 0{,}5 < 1`),
      paso("Calculamos.", r`Q = \frac{0{,}5 - 1}{2} = -0{,}25`),
    ], "Con el ángulo tan grande, absorbe reactiva.")],
    [4, duda("ap-c1-i", "¿Por qué la corriente va adelantada 30 grados?", [
      paso("Calculamos el ángulo del factor de potencia.", r`\cos\varphi = 0{,}866 \;\Rightarrow\; 30^\circ`),
      paso("Como absorbe reactiva, ponemos la corriente adelantada.", r`\underline{I} = 0{,}5\angle 30^\circ`),
    ], "Los apuntes lo escriben φ = −30°.")],
    [5, duda("ap-c1-qb", "¿Por qué sumamos X_L I² a la reactiva?", [
      paso("Vemos que la línea consume reactiva en su reactancia.", r`Q_L = X_L\,I^2 = 0{,}05`),
      paso("Sumamos esa reactiva, que el generador también tiene que dar en bornes.", r`Q_b = -0{,}25 + 0{,}05 = -0{,}2`),
    ], "Absorbe 4 Mvar en bornes en vez de 5.")],
    [6, duda("ap-c1-ub", "¿Por qué la tensión en bornes sale menor que 1?", [
      paso("Calculamos la caída en la línea con la corriente adelantada.", r`j\,0{,}2\cdot 0{,}5\angle 30^\circ = 0{,}1\angle 120^\circ`),
      paso("Sumamos a la red: la parte real baja.", r`1 - 0{,}05 + j\,0{,}087`),
    ], "Con corriente adelantada la tensión en bornes baja: 12,6 kV.")],
    [7, duda("ap-c1-b", "¿Por qué ahora solo usamos la línea?", [
      paso("Vemos que conocemos la tensión en bornes.", r`U_b = 1{,}1`),
      paso("Vemos que entre bornes y red solo está la línea.", r`\underline{U}_b = \underline{U} + jX_L\,\underline{I}`),
    ], "No necesitamos E0 para este apartado.")],
    [8, duda("ap-c1-modulo", "¿Cómo despejamos el seno?", [
      paso("Desarrollamos los cuadrados.", r`1 + 0{,}4\sin\varphi + 0{,}04\sin^2\varphi + 0{,}04\cos^2\varphi`),
      paso("Usamos sen² + cos² = 1.", r`1{,}21 = 1{,}04 + 0{,}4\sin\varphi`),
    ], "sen φ = 0,425.")],
    [9, duda("ap-c1-p", "¿Por qué P es igual al coseno?", [
      paso("Usamos U = 1 e I = 1.", r`P = 1\cdot 1\cdot\cos\varphi`),
      paso("Pasamos a megavatios con la base de 20 MVA.", r`0{,}905\cdot 20 \approx 18{,}1\ \text{MW}`),
    ], "Con todo unitario, P = cos φ y Q = sen φ.")],
    [10, duda("ap-c1-qb2", "¿Por qué ahora la reactiva en bornes es mayor que en la red?", [
      paso("Sumamos la reactiva de la línea con corriente nominal.", r`X_L\,I^2 = 0{,}2`),
      paso("Calculamos.", r`Q_b = 0{,}425 + 0{,}2 = 0{,}625`),
    ], "El generador cede la de la red más la de la línea.")],
    ["resultado", duda("ap-c1-resumen", "¿Qué enseña comparar los dos apartados?", [
      paso("Comparamos la tensión en bornes.", r`0{,}954\ \text{frente a}\ 1{,}1`),
      paso("Recordamos que ceder reactiva sube la tensión en bornes.", r`Q > 0 \;\Rightarrow\; U_b > U`),
    ], "Absorbiendo reactiva la tensión en bornes baja; cediendo, sube.")],
  ]),

  // ── Clase B.2 ─────────────────────────────────────────────────────────
  ejercicio(6, "ap-clase-b2", [
    ["enunciado", duda("ap-c2-red", "¿Qué significa la potencia de cortocircuito de la red?", [
      paso("Recordamos que es la potencia que daría la red en un corto en ese punto.", r`S_{cc} = \frac{U^2}{X_{eq}}`),
      paso("Vemos que cuanto mayor es, más se parece la red a una de potencia infinita.", r`S_{cc} \to \infty \;\Rightarrow\; X_{eq} \to 0`),
    ], "La red no es infinita: tiene una reactancia pequeña.")],
    [1, duda("ap-c2-xeq", "¿Por qué X_eq es S_b entre S_cc?", [
      paso("Escribimos la fórmula por unidad con U = 1.", r`s_{cc} = \frac{1}{x_{eq}}`),
      paso("Pasamos S_cc a por unidad y dividimos.", r`x_{eq} = \frac{300}{30\,000} = 0{,}01`),
    ], "Es una reactancia muy pequeña.")],
    [2, duda("ap-c2-icos", "¿Por qué U vale 1?", [
      paso("Vemos que detrás de X_eq está la fuente ideal de la red.", r`U = 1\ \text{pu}`),
      paso("Despreciamos las pérdidas: la activa es igual en todos los puntos.", r`P = 0{,}64 = I\cos\varphi`),
    ], "Así tenemos la parte activa de la corriente.")],
    [3, duda("ap-c2-serie", "¿Por qué sumamos x_cc y X_eq?", [
      paso("Vemos que entre bornes y red están el transformador y la red equivalente.", r`x_{cc} + X_{eq} = 0{,}13 + 0{,}01`),
      paso("Escribimos la tensión en bornes.", r`\underline{U}_b = 1 + j\,0{,}14\,\underline{I}`),
    ], "X_s no interviene: queda detrás de los bornes.")],
    [4, duda("ap-c2-despejar", "¿Cómo despejamos I sen φ?", [
      paso("Restamos el cuadrado de la parte imaginaria.", r`1{,}0708^2 - 0{,}0896^2 \approx 1{,}1386`),
      paso("Hacemos la raíz y despejamos.", r`1 + 0{,}14\,I\sin\varphi = 1{,}067`),
    ], "I sen φ ≈ 0,48.")],
    [5, duda("ap-c2-i", "¿Por qué la corriente es 0,8 pu?", [
      paso("Juntamos la parte activa y la reactiva.", r`\sqrt{0{,}64^2 + 0{,}48^2} = 0{,}8`),
      paso("Pasamos a amperios con la corriente base del generador.", r`I_b = \frac{300\cdot 10^6}{\sqrt3\cdot 24\cdot 10^3} \approx 7\,217\ \text{A}`),
    ], "0,8 pu son unos 5,77 kA.")],
    [6, duda("ap-c2-bornes", "¿Por qué el factor de potencia en bornes es distinto?", [
      paso("Vemos que en bornes la tensión es 1,07, no 1.", r`U_b = 1{,}0708`),
      paso("Comparamos: la activa es la misma y la aparente es mayor.", r`\cos\varphi_b = \frac{0{,}64}{1{,}0708\cdot 0{,}8}`),
    ], "El transformador consume reactiva y empeora el factor de potencia en bornes.")],
    ["resultado", duda("ap-c2-tension", "¿Por qué la tensión en bornes es mayor que la nominal?", [
      paso("Vemos que el generador cede reactiva.", r`I\sin\varphi = 0{,}48 > 0`),
      paso("Recordamos que ceder reactiva a través de una reactancia sube la tensión aguas arriba.", r`U_b = 1 + 0{,}14\cdot 0{,}48 + \ldots`),
    ], "25,7 kV en bornes para tener 400 kV en la red.")],
  ]),

  // ── Propuestos B.1 ────────────────────────────────────────────────────
  ejercicio(7, "ap-prop-b1", [
    ["enunciado", duda("ap-p1-base", "¿Qué significa referida a la base del alternador?", [
      paso("Vemos que la reactancia del transformador ya está en la base de 60 MVA.", r`x_{cc} = 0{,}14\ \text{pu}`),
      paso("No necesitamos cambiar de base.", r`X_T = X_s + x_{cc}`),
    ], "Se puede sumar directamente a la del alternador.")],
    [1, duda("ap-p1-nominal", "¿Por qué la corriente nominal es 1?", [
      paso("Recordamos que la corriente nominal es la base.", r`I = I_n = 1\ \text{pu}`),
      paso("Tomamos la red a 1: la aparente también vale 1.", r`S = U\,I = 1`),
    ], "Así P sale del triángulo con S = 1.")],
    [2, duda("ap-p1-ub", "¿Por qué no usamos X_s?", [
      paso("Vemos que entre bornes y red solo está el transformador.", r`\underline{U}_b = \underline{U} + jx_{cc}\,\underline{I}`),
      paso("Dejamos fuera la reactancia síncrona, que queda entre E0 y los bornes.", r`E_0 \to X_s \to U_b`),
    ], "Para la tensión en bornes solo cuenta x_cc.")],
    [3, duda("ap-p1-turbina", "¿Por qué la activa no cambia?", [
      paso("Leemos el enunciado: no se actúa sobre la turbina.", r`P = 0{,}8`),
      paso("Con factor de potencia 1, tomamos toda la corriente como activa.", r`I = 0{,}8`),
    ], "Solo cambia la excitación.")],
    [4, duda("ap-p1-in", "¿Para qué la corriente nominal en amperios?", [
      paso("Calculamos la corriente base.", r`I_n \approx 2\,309{,}4\ \text{A}`),
      paso("Multiplicamos por 0,8.", r`0{,}8\cdot 2\,309{,}4 \approx 1\,847{,}5\ \text{A}`),
    ], "Para dar el resultado en amperios.")],
    [5, duda("ap-p1-errata", "¿Por qué no coincide con el ángulo de los apuntes?", [
      paso("Calculamos el ángulo del fasor.", r`\arctan\frac{0{,}112}{1} \approx 6{,}4^\circ`),
      paso("Calculamos el módulo.", r`\sqrt{1 + 0{,}112^2} \approx 1{,}006`),
    ], "Los apuntes tienen una errata en el ángulo; el resultado final, 15,1 kV, sí cuadra.")],
    ["resultado", duda("ap-p1-comparar", "¿Por qué baja la tensión en bornes?", [
      paso("Comparamos las dos situaciones.", r`16{,}35\ \text{kV}\ \text{frente a}\ 15{,}1\ \text{kV}`),
      paso("Vemos que en b ya no cede reactiva.", r`Q = 0`),
    ], "Sin reactiva cedida, la tensión en bornes casi no sube respecto a la red.")],
  ]),

  // ── Problemas de repaso; 1 ────────────────────────────────────────────
  ejercicio(8, "rep-1", [
    ["enunciado", duda("rep1-pu", "¿Por qué trabajamos en por unidad?", [
      paso("Tomamos la base del generador para las dos máquinas, que tienen la misma potencia.", r`S_b = 200\ \text{MVA}`),
      paso("Ponemos la reactancia del transformador en por unidad.", r`x_{cc} = 0{,}15`),
    ], "Así la red vale 1 y las cuentas son directas.")],
    [1, duda("rep1-qb", "¿Por qué el generador no da reactiva?", [
      paso("Usamos el factor de potencia en sus bornes.", r`\cos\varphi_b = 1`),
      paso("Escribimos la reactiva en bornes.", r`Q_b = U_b\,I\sin\varphi_b = 0`),
    ], "En bornes solo hay activa.")],
    [2, duda("rep1-q", "¿Por qué la reactiva de la red es negativa?", [
      paso("Recordamos que el transformador consume reactiva.", r`Q_{cc} = x_{cc}\,I^2`),
      paso("Restamos de lo que da el generador.", r`Q = 0 - 0{,}15\cdot 0{,}64`),
    ], "La red le entrega la reactiva del transformador.")],
    [3, duda("rep1-p", "¿Por qué la aparente es 0,8?", [
      paso("Tomamos la tensión de la red igual a 1.", r`S = U\,I = 1\cdot 0{,}8`),
      paso("Restamos la reactiva al cuadrado.", r`P = \sqrt{S^2 - Q^2}`),
    ], "La activa sale 0,794, unos 158,8 MW.")],
    ["resultado", duda("rep1-res", "¿Por qué la activa es casi la aparente?", [
      paso("Comparamos la reactiva con la aparente.", r`\frac{0{,}096}{0{,}8} = 0{,}12`),
      paso("Calculamos el factor de potencia en la red.", r`\cos\varphi = \frac{0{,}794}{0{,}8} \approx 0{,}99`),
    ], "La reactiva del transformador es pequeña.")],
  ]),

  // ── Problemas de repaso; 2 ────────────────────────────────────────────
  ejercicio(9, "rep-2", [
    ["enunciado", duda("rep2-tension", "¿Qué hacemos con los 18 kV y el transformador de 20 kV?", [
      paso("Trabajamos en por unidad con la potencia común.", r`S_b = 200\ \text{MVA}`),
      paso("Pasamos la corriente medida con la nominal del generador a 18 kV.", r`I_n = \frac{S_n}{\sqrt3\,U_n}`),
    ], "Damos las tensiones en por unidad.")],
    [1, duda("rep2-p", "¿Por qué la aparente vale 1?", [
      paso("Tomamos corriente nominal con la red a 1.", r`S = U\,I = 1`),
      paso("Pasamos la reactiva a por unidad.", r`Q = \frac{120}{200}`),
    ], "Queda P = 0,8 con factor de potencia 0,8.")],
    [2, duda("rep2-ub", "¿Por qué sumamos la caída del transformador?", [
      paso("Recorremos la malla desde la red hasta los bornes.", r`\underline{U}_b = \underline{U} + jx_{cc}\,\underline{I}`),
      paso("Ponemos la corriente retrasada, porque cede reactiva.", r`\underline{I} = 1\angle{-36{,}9^\circ}`),
    ], "Sale 1,089 por unidad.")],
    [3, duda("rep2-phib", "¿Por qué sumamos los dos ángulos?", [
      paso("Medimos el desfase entre la corriente y la tensión de bornes.", r`\varphi_b = 5{,}9^\circ + 36{,}9^\circ`),
      paso("Sumamos 5,9 y 36,9 grados.", r`\cos\varphi_b = \cos 42{,}8^\circ`),
    ], "El factor de potencia en bornes es 0,734.")],
    [4, duda("rep2-in", "¿Por qué usamos 18 kV para la corriente nominal?", [
      paso("Usamos la tensión nominal del generador, donde se mide la corriente.", r`I_n = \frac{200\cdot 10^6}{\sqrt3\cdot 18\,000}`),
      paso("Dividimos la corriente medida.", r`I = \frac{5{,}9}{6{,}4}`),
    ], "Sale 0,92 por unidad.")],
    [5, duda("rep2-q0", "¿Por qué la reactiva en la red es cero?", [
      paso("Calculamos lo que consume el transformador.", r`x_{cc}\,I^2 = 0{,}14\cdot 0{,}92^2`),
      paso("Restamos de la reactiva en bornes.", r`Q = Q_b - x_{cc}\,I^2`),
    ], "Se compensan: factor de potencia 1 en la red.")],
    [6, duda("rep2-pt", "¿Por qué la turbina da la activa de la red?", [
      paso("Despreciamos todas las pérdidas.", r`P_T = P_b = P`),
      paso("Usamos que toda la aparente es activa.", r`P = S = 0{,}92`),
    ], "Salen unos 184 MW.")],
    [7, duda("rep2-e0", "¿Por qué sumamos las dos reactancias?", [
      paso("Recorremos la malla desde la red hasta la fem.", FASOR),
      paso("Sumamos la síncrona y la del transformador.", r`X = 1{,}5 + 0{,}14`),
    ], "Sale 1,81 por unidad con 56,5 grados.")],
    ["resultado", duda("rep2-res", "¿Por qué hace falta tanta excitación?", [
      paso("Vemos que la caída en la reactancia es grande.", r`1{,}64\cdot 0{,}92 \approx 1{,}51`),
      paso("Sumamos en cuadratura con la red.", r`\sqrt{1 + 1{,}51^2}`),
    ], "La fem queda en 1,81 por unidad.")],
  ]),
];
